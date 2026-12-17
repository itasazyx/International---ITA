"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import {
  GlassActionButton,
  GlassActionLink,
  GlassFlipCard,
  GlassFlipStage,
} from "./GlassControls";
import { AuraFrameOverlay, Reveal } from "./MotionPrimitives";

function getPasswordStrength(pw: string): {
  score: number;
  label: string;
  color: string;
} {
  if (!pw) return { score: 0, label: "", color: "bg-zinc-700" };
  let score = 1;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  if (score <= 1) return { score: 1, label: "Weak", color: "bg-rose-400" };
  if (score === 2) return { score: 2, label: "Fair", color: "bg-amber-400" };
  if (score === 3) return { score: 3, label: "Good", color: "bg-sky-400" };
  return { score: 4, label: "Strong", color: "bg-emerald-400" };
}

export function AuthFlipClient() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [recoveryMode, setRecoveryMode] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  // Recovery state
  const [recoveryEmail, setRecoveryEmail] = useState("");
  const [recoverySent, setRecoverySent] = useState(false);

  // Signup state
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupPurpose, setSignupPurpose] = useState<"ready-made" | "custom-build">(
    "ready-made"
  );
  const [showSignupPw, setShowSignupPw] = useState(false);
  const [signupLoading, setSignupLoading] = useState(false);
  const [signupError, setSignupError] = useState("");

  const strength = getPasswordStrength(signupPassword);

  function switchMode(next: "login" | "signup") {
    setMode(next);
    setRecoveryMode(false);
    setLoginError("");
    setSignupError("");
  }

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
          remember,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Sign in failed.");
      router.push("/portal");
      router.refresh();
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : "Sign in failed.");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setSignupLoading(true);
    setSignupError("");
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: signupName,
          email: signupEmail,
          password: signupPassword,
          purpose: signupPurpose,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not create account.");
      router.push("/portal");
      router.refresh();
    } catch (err) {
      setSignupError(err instanceof Error ? err.message : "Could not create account.");
    } finally {
      setSignupLoading(false);
    }
  }

  function handleRecovery(e: React.FormEvent) {
    e.preventDefault();
    if (!recoveryEmail.trim()) return;
    setRecoverySent(true);
  }

  return (
    <main
      data-text-fx="portal-orbit"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-8">
        <GlassActionLink
          href="/"
          className="optical-glass-pill btn-glass-back group inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-zinc-200 transition hover:text-white"
        >
          <ArrowLeft className="relative z-10 h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1" />
          <span className="relative z-10">Back to ITA Home</span>
        </GlassActionLink>
      </div>

      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Client Portal Value & Trust Column */}
        <Reveal variant="left" className="lg:col-span-5">
          <div className="optical-glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-sky-200">
            <ShieldCheck className="relative z-10 h-3.5 w-3.5 text-emerald-400" />
            <span className="relative z-10">ITA Client Access</span>
          </div>

          <h1 className="bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
            One Portal for Your Templates &amp; Custom Builds.
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-zinc-300/85">
            Sign in to download Ready-Made template licenses, track live staging links on your
            Custom Build, and reach our team directly.
          </p>

          <ul className="mt-7 space-y-3.5">
            {[
              "Instant access to Ready-Made Next.js source deliveries",
              "Live staging milestone tracking for Custom Builds",
              "Direct 12-hour support channel with ITA engineers",
              "Encrypted HttpOnly session protection",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-sky-400/35 bg-sky-400/15">
                  <Check className="h-3 w-3 text-sky-300" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Right: Signature 180° 3D Liquid Glass Flip Card (Log In <-> Sign Up) */}
        <Reveal variant="right" delayMs={110} className="lg:col-span-7">
          <GlassFlipCard
            flipped={mode === "signup"}
            front={
              <div
                data-aura="section"
                className="liquid-glass aura-host rounded-3xl p-6 sm:p-8"
              >
                <AuraFrameOverlay />
                <div className="relative z-10">
                  {/* 2-Tab Liquid Glass Flip Switcher (Front: Log In active) */}
                  <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl border border-white/12 bg-black/35 p-1.5 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      data-active="true"
                      data-cursor-zone="button"
                      className="btn-glass-track rounded-lg py-2.5 text-xs font-semibold text-zinc-300 hover:text-white sm:text-sm"
                    >
                      Log In
                    </button>
                    <button
                      type="button"
                      onClick={() => switchMode("signup")}
                      data-active="false"
                      data-cursor-zone="button"
                      className="btn-glass-track rounded-lg py-2.5 text-xs font-semibold text-zinc-300 hover:text-white sm:text-sm"
                    >
                      Sign Up
                    </button>
                  </div>

                  {/* Inner 3rd-state flip between Sign In & Reset Password */}
                  <GlassFlipStage
                    activeKey={recoveryMode ? "recovery" : "signin"}
                    direction={recoveryMode ? "next" : "prev"}
                  >
                    {!recoveryMode ? (
                      <form onSubmit={handleLogin}>
                        <div className="mb-5 flex items-center justify-between">
                          <div>
                            <h2 className="text-xl font-bold text-white">Welcome back</h2>
                            <p className="mt-0.5 text-xs text-zinc-400">
                              Enter your credentials to open your ITA portal.
                            </p>
                          </div>
                          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-200">
                            CLIENT LOGIN
                          </span>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                              Email Address
                            </label>
                            <div className="relative">
                              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                              <input
                                required
                                type="email"
                                autoComplete="email"
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                placeholder="you@company.com"
                                className="w-full rounded-xl border border-white/12 bg-black/40 py-2.5 pl-10 pr-3.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-sky-400/70"
                              />
                            </div>
                          </div>

                          <div>
                            <div className="mb-1.5 flex items-center justify-between">
                              <label className="text-xs font-medium text-zinc-300">
                                Password
                              </label>
                              <button
                                type="button"
                                onClick={() => {
                                  setRecoveryMode(true);
                                  setRecoveryEmail(loginEmail);
                                  setRecoverySent(false);
                                }}
                                data-cursor-zone="button"
                                className="text-xs font-medium text-sky-300 transition hover:text-sky-200"
                              >
                                Forgot password?
                              </button>
                            </div>
                            <div className="relative">
                              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                              <input
                                required
                                type={showLoginPw ? "text" : "password"}
                                autoComplete="current-password"
                                value={loginPassword}
                                onChange={(e) => setLoginPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full rounded-xl border border-white/12 bg-black/40 py-2.5 pl-10 pr-11 text-sm text-white backdrop-blur-md outline-none transition focus:border-sky-400/70"
                              />
                              <button
                                type="button"
                                onClick={() => setShowLoginPw((v) => !v)}
                                aria-label={showLoginPw ? "Hide password" : "Show password"}
                                data-cursor-zone="button"
                                className="btn-glass-faq-orb absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-zinc-300 hover:text-white"
                              >
                                {showLoginPw ? (
                                  <EyeOff className="h-3.5 w-3.5" />
                                ) : (
                                  <Eye className="h-3.5 w-3.5" />
                                )}
                              </button>
                            </div>
                          </div>

                          <label className="inline-flex items-center gap-2.5 text-xs text-zinc-300">
                            <input
                              type="checkbox"
                              checked={remember}
                              onChange={(e) => setRemember(e.target.checked)}
                              className="h-4 w-4 rounded border-white/20 bg-black/40 accent-sky-400"
                            />
                            Keep me signed in for 14 days
                          </label>
                        </div>

                        {loginError && (
                          <div className="mt-4 rounded-xl border border-rose-400/35 bg-rose-500/15 p-3 text-xs text-rose-200 backdrop-blur-md">
                            {loginError}
                          </div>
                        )}

                        <GlassActionButton
                          type="submit"
                          disabled={loginLoading}
                          className="btn-glass-hero-primary btn-sheen group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-black disabled:opacity-60"
                        >
                          <span className="relative z-10">
                            {loginLoading ? "Signing In..." : "Sign In to Portal"}
                          </span>
                          <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </GlassActionButton>

                        <p className="mt-5 text-center text-xs text-zinc-400">
                          New to ITA?{" "}
                          <button
                            type="button"
                            onClick={() => switchMode("signup")}
                            data-cursor-zone="button"
                            className="font-semibold text-sky-300 transition hover:text-sky-200"
                          >
                            Flip to create an account →
                          </button>
                        </p>
                      </form>
                    ) : (
                      <form onSubmit={handleRecovery}>
                        <div className="mb-5 flex items-center justify-between">
                          <div>
                            <h2 className="text-xl font-bold text-white">Reset Password</h2>
                            <p className="mt-0.5 text-xs text-zinc-400">
                              We&apos;ll help verify your account and restore access.
                            </p>
                          </div>
                          <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-200">
                            RECOVERY
                          </span>
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                            Account Email
                          </label>
                          <div className="relative">
                            <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                            <input
                              required
                              type="email"
                              value={recoveryEmail}
                              onChange={(e) => setRecoveryEmail(e.target.value)}
                              placeholder="you@company.com"
                              className="w-full rounded-xl border border-white/12 bg-black/40 py-2.5 pl-10 pr-3.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-amber-400/70"
                            />
                          </div>
                        </div>

                        {recoverySent && (
                          <div className="mt-4 rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-3.5 text-xs text-emerald-200 backdrop-blur-md">
                            Recovery request noted for <strong>{recoveryEmail}</strong>. For
                            instant manual reset, message Discord{" "}
                            <span className="font-mono">itasa_zyx</span> or email{" "}
                            <span className="font-mono">kioitasa@gmail.com</span>.
                          </div>
                        )}

                        <GlassActionButton
                          type="submit"
                          className="btn-glass-hero-primary btn-sheen mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-black"
                        >
                          <span className="relative z-10">Request Reset Link</span>
                        </GlassActionButton>

                        <button
                          type="button"
                          onClick={() => setRecoveryMode(false)}
                          data-cursor-zone="button"
                          className="btn-glass-tab mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-semibold text-zinc-200 hover:text-white"
                        >
                          <ArrowLeft className="relative z-10 h-3.5 w-3.5" />
                          <span className="relative z-10">Back to Log In</span>
                        </button>
                      </form>
                    )}
                  </GlassFlipStage>
                </div>
              </div>
            }
            back={
              <form
                onSubmit={handleSignup}
                data-aura="package"
                className="liquid-glass aura-host rounded-3xl bg-gradient-to-br from-purple-500/[0.09] via-transparent to-emerald-500/[0.08] p-6 sm:p-8"
              >
                <AuraFrameOverlay />
                <div className="relative z-10">
                  {/* 2-Tab Liquid Glass Flip Switcher (Back: Sign Up active) */}
                  <div className="mb-6 grid grid-cols-2 gap-2 rounded-xl border border-white/12 bg-black/35 p-1.5 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      data-active="false"
                      data-cursor-zone="button"
                      className="btn-glass-track rounded-lg py-2.5 text-xs font-semibold text-zinc-300 hover:text-white sm:text-sm"
                    >
                      Log In
                    </button>
                    <button
                      type="button"
                      onClick={() => switchMode("signup")}
                      data-active="true"
                      data-cursor-zone="button"
                      className="btn-glass-track rounded-lg py-2.5 text-xs font-semibold text-zinc-300 hover:text-white sm:text-sm"
                    >
                      Sign Up
                    </button>
                  </div>

                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-white">Create your account</h2>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        Unlock instant template downloads &amp; project tracking.
                      </p>
                    </div>
                    <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-200">
                      NEW CLIENT
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                          Full Name
                        </label>
                        <div className="relative">
                          <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                          <input
                            required
                            value={signupName}
                            onChange={(e) => setSignupName(e.target.value)}
                            placeholder="Alex Chen"
                            className="w-full rounded-xl border border-white/12 bg-black/40 py-2.5 pl-10 pr-3.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-purple-400/70"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                          Work Email
                        </label>
                        <div className="relative">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                          <input
                            required
                            type="email"
                            autoComplete="email"
                            value={signupEmail}
                            onChange={(e) => setSignupEmail(e.target.value)}
                            placeholder="alex@company.com"
                            className="w-full rounded-xl border border-white/12 bg-black/40 py-2.5 pl-10 pr-3.5 text-sm text-white backdrop-blur-md outline-none transition focus:border-purple-400/70"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                        Password (min. 6 characters)
                      </label>
                      <div className="relative">
                        <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input
                          required
                          minLength={6}
                          type={showSignupPw ? "text" : "password"}
                          autoComplete="new-password"
                          value={signupPassword}
                          onChange={(e) => setSignupPassword(e.target.value)}
                          placeholder="Create a strong password"
                          className="w-full rounded-xl border border-white/12 bg-black/40 py-2.5 pl-10 pr-11 text-sm text-white backdrop-blur-md outline-none transition focus:border-purple-400/70"
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignupPw((v) => !v)}
                          aria-label={showSignupPw ? "Hide password" : "Show password"}
                          data-cursor-zone="button"
                          className="btn-glass-faq-orb absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-zinc-300 hover:text-white"
                        >
                          {showSignupPw ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>

                      {/* Live Password Strength Bar */}
                      {signupPassword.length > 0 && (
                        <div className="mt-2 flex items-center gap-2">
                          <div className="grid flex-1 grid-cols-4 gap-1">
                            {[1, 2, 3, 4].map((level) => (
                              <span
                                key={level}
                                className={`h-1 rounded-full transition-colors ${
                                  strength.score >= level ? strength.color : "bg-white/10"
                                }`}
                              />
                            ))}
                          </div>
                          <span className="font-mono text-[10px] text-zinc-300">
                            {strength.label}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Primary Interest Pill Switcher */}
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                        What brings you to ITA?
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSignupPurpose("ready-made")}
                          data-active={signupPurpose === "ready-made" ? "true" : "false"}
                          data-cursor-zone="button"
                          className="btn-glass-tab rounded-xl px-3 py-2 text-xs font-medium text-zinc-200 hover:text-white"
                        >
                          <span className="relative z-10">Ready-Made Templates</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setSignupPurpose("custom-build")}
                          data-active={signupPurpose === "custom-build" ? "true" : "false"}
                          data-cursor-zone="button"
                          className="btn-glass-tab rounded-xl px-3 py-2 text-xs font-medium text-zinc-200 hover:text-white"
                        >
                          <span className="relative z-10">Custom Agency Build</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {signupError && (
                    <div className="mt-4 rounded-xl border border-rose-400/35 bg-rose-500/15 p-3 text-xs text-rose-200 backdrop-blur-md">
                      {signupError}
                    </div>
                  )}

                  <GlassActionButton
                    type="submit"
                    disabled={signupLoading}
                    className="btn-glass-package-featured btn-sheen group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold text-black disabled:opacity-60"
                  >
                    <Sparkles className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
                    <span className="relative z-10">
                      {signupLoading ? "Creating Account..." : "Create ITA Account"}
                    </span>
                  </GlassActionButton>

                  <p className="mt-5 text-center text-xs text-zinc-400">
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => switchMode("login")}
                      data-cursor-zone="button"
                      className="font-semibold text-purple-300 transition hover:text-purple-200"
                    >
                      ← Flip back to Log In
                    </button>
                  </p>
                </div>
              </form>
            }
          />
        </Reveal>
      </div>
    </main>
  );
}
