/* eslint-disable @next/next/no-img-element */

import Link from "next/link";

const inputBaseClass =
  "mt-2 h-12 w-full rounded-lg border border-white/14 bg-black/35 px-4 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-[var(--accent)]/80";

function Brand() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-yellow-400 text-[13px] font-black text-black">
        G
      </span>
      <span className="text-3xl font-bold uppercase tracking-wide text-white">
        <span className="text-[var(--accent)]">Gym</span>io
      </span>
    </Link>
  );
}

function InputField({ id, label, type = "text", placeholder, required = true }) {
  return (
    <label htmlFor={id} className="block text-sm font-semibold text-zinc-100">
      {label} {required ? <span className="text-red-400">*</span> : null}
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder}
        className={inputBaseClass}
      />
    </label>
  );
}

function PasswordField({ id, label, placeholder }) {
  return (
    <label htmlFor={id} className="block text-sm font-semibold text-zinc-100">
      {label} <span className="text-red-400">*</span>
      <div className="relative">
        <input id={id} name={id} type="password" required placeholder={placeholder} className={`${inputBaseClass} pr-10`} />
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-zinc-500">◌</span>
      </div>
    </label>
  );
}

export function AuthPage({ mode }) {
  const isLogin = mode === "login";

  return (
    <section className="min-h-screen bg-black text-zinc-100">
      <div className="mx-auto grid min-h-screen max-w-[1800px] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative hidden overflow-hidden border-r border-white/10 lg:block">
          <img
            src="https://images.unsplash.com/photo-1597076545399-91a3ff0e71b3?auto=format&fit=crop&w=1400&q=80"
            alt="Athlete in gym"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-[#0a173f]/30 to-black/20" />
          <div className="absolute inset-x-10 bottom-12 rounded-2xl border border-white/20 bg-black/45 p-6 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">Train Hard. Recover Smart.</p>
            <p className="mt-3 text-lg leading-7 text-zinc-200">
              Structured coaching, measurable progress, and a gym system designed for consistent results.
            </p>
          </div>
        </div>

        <div className="relative flex items-center justify-center px-5 py-10 sm:px-8 lg:px-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(242,209,61,0.12),transparent_45%),radial-gradient(circle_at_83%_85%,rgba(28,78,216,0.2),transparent_40%)]" />
          <div className="relative w-full max-w-xl">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Brand />
              <p className="text-sm text-zinc-300">
                {isLogin ? "Don't Have An Account?" : "Already Have An Account?"}{" "}
                <Link
                  href={isLogin ? "/register" : "/login"}
                  className="font-semibold text-[var(--accent)] transition hover:text-[var(--accent-strong)]"
                >
                  {isLogin ? "Create Account" : "Login"}
                </Link>
              </p>
            </div>

            <div className="mt-12">
              <span className="eyebrow">{isLogin ? "Welcome Back" : "Join Gymio"}</span>
              <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl">
                {isLogin ? "Login to Your Account" : "Create Your Account"}
              </h1>
              <p className="mt-3 text-sm text-zinc-400">
                {isLogin
                  ? "Use your credentials to continue your training journey."
                  : "Register now and unlock classes, coaching, and progress tracking."}
              </p>
            </div>

            <form className="mt-10 space-y-5">
              {isLogin ? (
                <>
                  <InputField id="email" label="Username or Email" placeholder="your@email.com" />
                  <PasswordField id="password" label="Password" placeholder="Enter your password" />
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="remember" className="inline-flex items-center gap-2 text-sm text-zinc-300">
                      <input id="remember" type="checkbox" className="h-4 w-4 rounded border-white/30 bg-transparent" />
                      Remember me
                    </label>
                    <Link href="#" className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-strong)]">
                      Forgot Password?
                    </Link>
                  </div>
                  <button type="submit" className="btn-accent h-12 w-full text-lg">
                    Login
                  </button>
                </>
              ) : (
                <>
                  <InputField id="name" label="Full Name" placeholder="Your name" />
                  <InputField id="registerEmail" label="Email" type="email" placeholder="your@email.com" />
                  <InputField id="phone" label="Phone Number" placeholder="+880 1XXXXXXXXX" required={false} />
                  <PasswordField id="registerPassword" label="Password" placeholder="Create password" />
                  <PasswordField id="confirmPassword" label="Confirm Password" placeholder="Repeat password" />
                  <label htmlFor="terms" className="inline-flex items-start gap-2 text-sm text-zinc-300">
                    <input id="terms" type="checkbox" required className="mt-1 h-4 w-4 rounded border-white/30 bg-transparent" />
                    I agree to the terms and privacy policy.
                  </label>
                  <button type="submit" className="btn-accent h-12 w-full text-lg">
                    Create Account
                  </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
