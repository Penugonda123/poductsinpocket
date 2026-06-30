"use client";

import Link from "next/link";
import { Eye, EyeOff, Facebook, KeyRound, Mail, Phone, ShieldCheck, UserRound } from "lucide-react";
import { FormEvent, useState } from "react";
import { useAppDispatch } from "@/store/hooks";
import { addToast } from "@/store/uiSlice";

function SocialButtons() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button type="button" className="btn-secondary w-full">
        <Mail className="h-4 w-4" />
        Google
      </button>
      <button type="button" className="btn-secondary w-full">
        <Facebook className="h-4 w-4" />
        Facebook
      </button>
    </div>
  );
}

function PasswordInput({
  id,
  label,
  name = id
}: {
  id: string;
  label: string;
  name?: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <div className="relative mt-2">
        <input
          id={id}
          name={name}
          type={visible ? "text" : "password"}
          required
          className="focus-ring w-full rounded-md border bg-transparent px-4 py-3 pr-12 text-sm"
          style={{ borderColor: "var(--border)" }}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          className="focus-ring absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-muted"
          onClick={() => setVisible((value) => !value)}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}

export function LoginForm() {
  const dispatch = useAppDispatch();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(addToast({ title: "Login API ready", description: "POST /api/auth/login returns a mock JWT.", type: "success" }));
  }

  return (
    <form onSubmit={submit} className="surface mx-auto max-w-md rounded-md border p-6 shadow-soft">
      <SocialButtons />
      <div className="my-6 flex items-center gap-3 text-xs font-bold uppercase text-muted">
        <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
        or login with email
        <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
      </div>
      <label className="text-sm font-semibold" htmlFor="identifier">Email or Username</label>
      <input id="identifier" name="identifier" required className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
      <div className="mt-4">
        <PasswordInput id="password" label="Password" />
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="rememberMe" className="h-4 w-4 accent-leaf-700" />
          Remember me
        </label>
        <Link href="/forgot-password" className="font-bold text-leaf-700 dark:text-leaf-300">Forgot password?</Link>
      </div>
      <button type="submit" className="btn-primary mt-6 w-full">Login</button>
      <p className="mt-4 text-center text-sm text-muted">New customer? <Link href="/register" className="font-bold text-leaf-700 dark:text-leaf-300">Create account</Link></p>
    </form>
  );
}

export function RegisterForm() {
  const dispatch = useAppDispatch();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(addToast({ title: "OTP sent", description: "Use code 123456 on the OTP page.", type: "success" }));
  }

  return (
    <form onSubmit={submit} className="surface mx-auto max-w-2xl rounded-md border p-6 shadow-soft">
      <SocialButtons />
      <div className="my-6 flex items-center gap-3 text-xs font-bold uppercase text-muted">
        <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
        or register manually
        <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Full Name
          <span className="relative mt-2 block">
            <UserRound className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input name="fullName" required className="focus-ring w-full rounded-md border bg-transparent py-3 pl-10 pr-4 text-sm" style={{ borderColor: "var(--border)" }} />
          </span>
        </label>
        <label className="text-sm font-semibold">
          Phone Number
          <span className="relative mt-2 block">
            <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input name="phone" required className="focus-ring w-full rounded-md border bg-transparent py-3 pl-10 pr-4 text-sm" style={{ borderColor: "var(--border)" }} />
          </span>
        </label>
        <label className="text-sm font-semibold sm:col-span-2">
          Email
          <span className="relative mt-2 block">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input name="email" type="email" required className="focus-ring w-full rounded-md border bg-transparent py-3 pl-10 pr-4 text-sm" style={{ borderColor: "var(--border)" }} />
          </span>
        </label>
        <PasswordInput id="register-password" name="password" label="Password" />
        <PasswordInput id="confirm-password" name="confirmPassword" label="Confirm Password" />
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm text-muted">
        <input type="checkbox" required className="mt-1 h-4 w-4 accent-leaf-700" />
        <span>I agree to the <Link href="/terms" className="font-bold text-leaf-700 dark:text-leaf-300">Terms & Conditions</Link> and <Link href="/privacy" className="font-bold text-leaf-700 dark:text-leaf-300">Privacy Policy</Link>.</span>
      </label>
      <button type="submit" className="btn-primary mt-6 w-full">
        <ShieldCheck className="h-4 w-4" />
        Register & Send OTP
      </button>
      <Link href="/verify-otp" className="btn-secondary mt-3 w-full">Open OTP Verification</Link>
    </form>
  );
}

export function ForgotPasswordForm() {
  const dispatch = useAppDispatch();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(addToast({ title: "Password reset OTP sent", description: "POST /api/auth/forgot-password is ready.", type: "success" }));
  }

  return (
    <form onSubmit={submit} className="surface mx-auto max-w-md rounded-md border p-6 shadow-soft">
      <KeyRound className="h-8 w-8 text-leaf-700 dark:text-leaf-300" />
      <h2 className="mt-4 text-2xl font-black">Reset password</h2>
      <p className="mt-2 text-sm leading-6 text-muted">Enter your email and receive an OTP for password reset.</p>
      <label className="mt-5 block text-sm font-semibold" htmlFor="reset-email">Email</label>
      <input id="reset-email" name="email" type="email" required className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
      <button type="submit" className="btn-primary mt-6 w-full">Send Reset OTP</button>
    </form>
  );
}

export function OtpForm() {
  const dispatch = useAppDispatch();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(addToast({ title: "OTP verified", description: "Account verification flow is ready.", type: "success" }));
  }

  return (
    <form onSubmit={submit} className="surface mx-auto max-w-md rounded-md border p-6 shadow-soft">
      <ShieldCheck className="h-8 w-8 text-leaf-700 dark:text-leaf-300" />
      <h2 className="mt-4 text-2xl font-black">OTP Verification</h2>
      <p className="mt-2 text-sm leading-6 text-muted">Use demo OTP <strong>123456</strong> to verify the registration or password-reset flow.</p>
      <label className="mt-5 block text-sm font-semibold" htmlFor="otp-email">Email</label>
      <input id="otp-email" name="email" type="email" required className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-sm" style={{ borderColor: "var(--border)" }} />
      <label className="mt-4 block text-sm font-semibold" htmlFor="otp">OTP Code</label>
      <input id="otp" name="otp" inputMode="numeric" maxLength={6} required className="focus-ring mt-2 w-full rounded-md border bg-transparent px-4 py-3 text-center text-2xl font-black tracking-[0.4em]" style={{ borderColor: "var(--border)" }} />
      <button type="submit" className="btn-primary mt-6 w-full">Verify OTP</button>
    </form>
  );
}
