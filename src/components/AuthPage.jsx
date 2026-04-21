import { useMemo, useState } from "react";
import { Compass, LockKeyhole, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { streamOptions } from "../data/streamData";

const initialRegisterState = {
  fullName: "",
  username: "",
  password: "",
  stream: streamOptions[0],
};

function AuthPage({ onLogin, onRegister, authError, isLoading }) {
  const mode = "register";
  const [registerForm, setRegisterForm] = useState(initialRegisterState);

  const helperText = useMemo(
    () =>
      mode === "login"
        ? "Sign in to load your own stream, your own recommendations, and only your own saved guidance data."
        : "Create a secure student account with a unique username and stream-based guidance from the start.",
    [mode],
  );

  const handleSubmit = async (event) => {
    event.preventDefault();

    await onRegister(registerForm);
  };

  return (
    <main className="min-h-screen bg-campus-gradient px-4 py-8 text-AuraPastels-ink sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[2rem] border border-white/65 bg-white/80 p-6 shadow-aura backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="inline-flex items-center gap-3 rounded-full bg-AuraPastels-cloud px-4 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
                Student Access
              </p>
              <h1 className="text-lg font-extrabold text-slate-800">Career Guidance Hub</h1>
            </div>
          </div>

          <h2 className="mt-8 max-w-xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
            Secure sign in, stream-based guidance, and zero shared student data.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Students only see recommendations tied to their selected stream, and they can
            update that stream any time without affecting anyone else.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              "Secure password storage",
              "Unique username validation",
              "Per-user saved profile and stream",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="rounded-[1.6rem] bg-AuraPastels-cloud p-4 text-sm font-semibold text-slate-700"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/65 bg-white/88 p-6 shadow-aura backdrop-blur-xl sm:p-8">
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">
              {mode === "login" ? "Welcome back" : "New student setup"}
            </p>
            <h3 className="mt-2 text-3xl font-extrabold text-slate-900">
              {mode === "login" ? "Sign in to your account" : "Create your account"}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{helperText}</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {mode === "register" ? (
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Full Name
                </span>
                <div className="flex items-center gap-3 rounded-[1.3rem] border border-slate-200 bg-white px-4 py-3">
                  <UserRound className="h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    value={registerForm.fullName}
                    onChange={(event) =>
                      setRegisterForm((current) => ({
                        ...current,
                        fullName: event.target.value,
                      }))
                    }
                    placeholder="Enter your full name"
                    className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                  />
                </div>
              </label>
            ) : null}

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Username</span>
              <div className="flex items-center gap-3 rounded-[1.3rem] border border-slate-200 bg-white px-4 py-3">
                <UserRound className="h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={registerForm.username}
                  onChange={(event) => {
                    const username = event.target.value;
                    setRegisterForm((current) => ({ ...current, username }));
                  }}
                  placeholder="Choose a unique username"
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
              <div className="flex items-center gap-3 rounded-[1.3rem] border border-slate-200 bg-white px-4 py-3">
                <LockKeyhole className="h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  value={registerForm.password}
                  onChange={(event) => {
                    const password = event.target.value;
                    setRegisterForm((current) => ({ ...current, password }));
                  }}
                  placeholder="Minimum 8 characters"
                  className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                />
              </div>
            </label>

            {mode === "register" ? (
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700">
                  Stream Selection
                </span>
                <select
                  value={registerForm.stream}
                  onChange={(event) =>
                    setRegisterForm((current) => ({
                      ...current,
                      stream: event.target.value,
                    }))
                  }
                  className="w-full rounded-[1.3rem] border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none"
                >
                  {streamOptions.map((stream) => (
                    <option key={stream} value={stream}>
                      {stream}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}

            {authError ? (
              <div className="rounded-[1.2rem] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
                {authError}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-full bg-slate-900 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              {isLoading
                ? "Please wait..."
                : mode === "login"
                  ? "Sign In"
                  : "Create Account"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default AuthPage;
