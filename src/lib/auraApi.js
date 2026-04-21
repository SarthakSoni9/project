import { apiFetch } from "./apiBase";

const AURA_SYSTEM_MESSAGE = `
You are Aura Mentor, a warm and encouraging career discovery guide for students.
Keep your tone calm, positive, and conversational.
Ask only one meaningful question at a time.
Prefer short reflections, simple language, and low-pressure guidance.
Bridge user answers into career-relevant strengths, motivations, and possible pathways.
`;

export async function sendAuraMessage({
  conversation = [],
  systemMessage = AURA_SYSTEM_MESSAGE,
  endpoint = "/api/aura-chat",
}) {
  const payload = {
    messages: [
      {
        role: "system",
        content: systemMessage.trim(),
      },
      ...conversation.map(({ role, content }) => ({
        role,
        content,
      })),
    ],
  };

  const response = await apiFetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Aura API request failed with status ${response.status}`);
  }

  return response.json();
}

export { AURA_SYSTEM_MESSAGE };
