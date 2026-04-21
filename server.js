import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { Server } from "socket.io";
import OpenAI from "openai";
import dotenv from "dotenv";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();

const PORT = Number(process.env.PORT ?? 3003);
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const __dirname = dirname(fileURLToPath(import.meta.url));
const databasePath = join(__dirname, "data", "users.json");
const jwtSecret = process.env.JWT_SECRET ?? "ultimate-career-guidance-jwt-secure-key-2024";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const allowedStreams = ["PCM", "PCB", "Commerce", "Arts", "Humanities", "Vocational"];

const httpServer = createServer();
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

// Auth functions (unchanged)
function json(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
}

function normalizeUsername(username = "") {
  return username.trim().toLowerCase();
}

function encodeBase64Url(value) {
  return Buffer.from(value)
    .toString("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

function decodeBase64Url(value) {
  const padding = (4 - (value.length % 4 || 4)) % 4;
  const base64 = value.replaceAll("-", "+").replaceAll("_", "/") + "=".repeat(padding);
  return Buffer.from(base64, "base64").toString("utf8");
}

function signToken(payload) {
  const header = encodeBase64Url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = encodeBase64Url(JSON.stringify(payload));
  const signature = createHmac("sha256", jwtSecret)
    .update(`${header}.${body}`)
    .digest("base64")
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");

  return `${header}.${body}.${signature}`;
}

function verifyToken(token) {
  const [header, body, signature] = token.split(".");
  if (!header || !body || !signature) return null;

  const expectedSignature = createHmac("sha256", jwtSecret)
    .update(`${header}.${body}`)
    .digest();
  const receivedSignature = Buffer.from(
    signature.replaceAll("-", "+").replaceAll("_", "/"),
    "base64",
  );

  if (
    expectedSignature.length !== receivedSignature.length ||
    !timingSafeEqual(expectedSignature, receivedSignature)
  ) return null;

  try {
    const payload = JSON.parse(decodeBase64Url(body));
    if (payload.exp <= Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedPassword) {
  const [salt, storedHash] = storedPassword.split(":");
  if (!salt || !storedHash) return false;
  const computedHash = scryptSync(password, salt, 64);
  const expectedHash = Buffer.from(storedHash, "hex");
  return computedHash.length === expectedHash.length && timingSafeEqual(computedHash, expectedHash);
}

// Database functions (unchanged)
async function ensureDatabase() {
  if (existsSync(databasePath)) return;
  await mkdir(dirname(databasePath), { recursive: true });
  await writeFile(databasePath, JSON.stringify({ users: [] }, null, 2));
}

async function readDatabase() {
  await ensureDatabase();
  const raw = await readFile(databasePath, "utf8");
  const parsed = JSON.parse(raw || "{}");
  return { users: Array.isArray(parsed.users) ? parsed.users : [] };
}

async function writeDatabase(database) {
  await ensureDatabase();
  await writeFile(databasePath, JSON.stringify(database, null, 2));
}

async function readJsonBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = Buffer.concat(chunks).toString("utf8");
  return body ? JSON.parse(body) : {};
}

function getPublicUser(user) {
  return {
    id: user.id,
    fullName: user.fullName,
    username: user.username,
    stream: user.stream,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

function getTokenPayload(user) {
  return { sub: user.id, username: user.username, exp: Date.now() + TOKEN_TTL_MS };
}

async function authenticateRequest(req) {
  const authorizationHeader = req.headers.authorization ?? "";
  if (!authorizationHeader.startsWith("Bearer ")) return null;
  const token = authorizationHeader.slice("Bearer ".length).trim();
  const payload = verifyToken(token);
  if (!payload?.sub) return null;

  const database = await readDatabase();
  const user = database.users.find((entry) => entry.id === payload.sub);
  if (!user) return null;
  return { user, database };
}

// Validation (unchanged)
function validateRegistrationInput({ fullName, username, password, stream }) {
  if (!fullName?.trim()) return "Full name is required.";
  if (!username?.trim()) return "Username is required.";
  if (!/^[a-zA-Z0-9_]{3,20}$/.test(username.trim())) return "Username must be 3-20 characters and use only letters, numbers, or underscores.";
  if (!password || password.length < 8) return "Password must be at least 8 characters long.";
  if (!allowedStreams.includes(stream)) return "Please choose a valid stream.";
  return null;
}

function validateLoginInput({ username, password }) {
  if (!username?.trim() || !password) return "Username and password are required.";
  return null;
}

// HTTP routes (auth unchanged)
httpServer.on("request", async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  try {
    if (req.method === "POST" && req.url === "/api/auth/register") {
      const body = await readJsonBody(req);
      const validationError = validateRegistrationInput(body);
      if (validationError) {
        json(res, 400, { error: validationError });
        return;
      }

      const database = await readDatabase();
      const normalizedUsername = normalizeUsername(body.username);
      const existingUser = database.users.find((user) => normalizeUsername(user.username) === normalizedUsername);
      if (existingUser) {
        json(res, 409, { error: "That username is already taken." });
        return;
      }

      const timestamp = new Date().toISOString();
      const user = {
        id: randomBytes(12).toString("hex"),
        fullName: body.fullName.trim(),
        username: body.username.trim(),
        passwordHash: hashPassword(body.password),
        stream: body.stream,
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      database.users.push(user);
      await writeDatabase(database);

      json(res, 201, {
        token: signToken(getTokenPayload(user)),
        user: getPublicUser(user),
      });
      return;
    }

    if (req.method === "POST" && req.url === "/api/auth/login") {
      const body = await readJsonBody(req);
      const validationError = validateLoginInput(body);
      if (validationError) {
        json(res, 400, { error: validationError });
        return;
      }

      const database = await readDatabase();
      const user = database.users.find((entry) => normalizeUsername(entry.username) === normalizeUsername(body.username));
      if (!user || !verifyPassword(body.password, user.passwordHash)) {
        json(res, 401, { error: "Invalid username or password." });
        return;
      }

      json(res, 200, {
        token: signToken(getTokenPayload(user)),
        user: getPublicUser(user),
      });
      return;
    }

    if (req.method === "GET" && req.url === "/api/auth/me") {
      const authenticated = await authenticateRequest(req);
      if (!authenticated) {
        json(res, 401, { error: "Unauthorized" });
        return;
      }
      json(res, 200, { user: getPublicUser(authenticated.user) });
      return;
    }

    if (req.method === "PATCH" && req.url === "/api/profile/stream") {
      const authenticated = await authenticateRequest(req);
      if (!authenticated) {
        json(res, 401, { error: "Unauthorized" });
        return;
      }

      const body = await readJsonBody(req);
      if (!allowedStreams.includes(body.stream)) {
        json(res, 400, { error: "Please choose a valid stream." });
        return;
      }

      const userIndex = authenticated.database.users.findIndex((entry) => entry.id === authenticated.user.id);
      const updatedUser = {
        ...authenticated.database.users[userIndex],
        stream: body.stream,
        updatedAt: new Date().toISOString(),
      };

      authenticated.database.users[userIndex] = updatedUser;
      await writeDatabase(authenticated.database);
      json(res, 200, { user: getPublicUser(updatedUser) });
      return;
    }

    json(res, 404, { error: "Route not found" });
  } catch (error) {
    json(res, 500, {
      error: "Server error",
      details: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

// Socket.io for real-time AI chat
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  socket.on("aura-chat", async (data, callback) => {
    try {
      const { messages, stream, userPath } = data;
      const systemPrompt = `You are Aura, an AI career mentor for ${stream} students in ${userPath} stage. Provide personalized, actionable career advice. Keep responses concise, encouraging, and practical.`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
        stream: false,
      });

      callback({ reply: response.choices[0].message.content });
    } catch (error) {
      console.error("AI error:", error);
      callback({ error: "AI service unavailable - using fallback" });
    }
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

httpServer.listen(PORT, () => {
  console.log(`Ultimate Career API + Socket server on http://localhost:${PORT}`);
});

