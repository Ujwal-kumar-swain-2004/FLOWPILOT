import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight, Check, Eye, EyeOff, Layers3, Sparkles } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { useAuth } from "./auth-context";

const schema = z.object({
  displayName: z.string().min(2, "Enter your name").optional(),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(10, "Use at least 10 characters"),
});
type FormValues = z.infer<typeof schema>;

export function AuthPage() {
  const { login, register: createAccount, enterDemo } = useAuth();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: FormValues) {
    setServerError("");
    try {
      if (mode === "register") await createAccount(values.displayName ?? "", values.email, values.password);
      else await login(values.email, values.password);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Unable to continue");
    }
  }

  return (
    <main className="noise grid min-h-screen lg:grid-cols-[1.08fr_.92fr]">
      <section className="relative hidden overflow-hidden border-r border-white/[.07] p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -left-32 top-1/3 size-[34rem] rounded-full bg-brand-600/10 blur-[100px]" />
        <Brand />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .55 }} className="relative max-w-2xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/20 bg-brand-500/10 px-3 py-1.5 text-xs font-medium text-brand-400">
            <Sparkles className="size-3.5" /> Your work, finally in one system
          </span>
          <h1 className="max-w-xl text-5xl font-semibold leading-[1.08] tracking-[-.045em] text-white xl:text-6xl">
            Turn focused days into <span className="text-brand-400">finished projects.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-400">
            Plan your day, run your sprints, and see the momentum behind your best work.
          </p>
          <div className="mt-10 grid max-w-lg gap-4 sm:grid-cols-3">
            {["Daily clarity", "Project velocity", "Honest insights"].map((item) => (
              <div key={item} className="flex items-center gap-2 text-sm text-zinc-300">
                <span className="grid size-5 place-items-center rounded-full bg-emerald-400/10 text-emerald-400">
                  <Check className="size-3" />
                </span>{item}
              </div>
            ))}
          </div>
        </motion.div>
        <div className="relative flex items-center gap-3 text-xs text-zinc-600">
          <span>Built for people who ship</span><span className="h-px w-10 bg-white/10" />
          <span>Private by default</span>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center p-6 sm:p-10">
        <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-[420px]">
          <div className="mb-12 lg:hidden"><Brand /></div>
          <p className="text-sm font-medium text-brand-400">Welcome to FlowPilot</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white">
            {mode === "login" ? "Pick up where you left off" : "Create your workspace"}
          </h2>
          <p className="mt-3 text-sm leading-6 text-zinc-500">
            {mode === "login" ? "Enter your details to access your workspace." : "A calm home for the work that matters."}
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
            {mode === "register" && (
              <Field label="Full name" error={errors.displayName?.message}>
                <input {...register("displayName")} placeholder="Alex Morgan" className="field" />
              </Field>
            )}
            <Field label="Email address" error={errors.email?.message}>
              <input {...register("email")} type="email" placeholder="you@example.com" className="field" />
            </Field>
            <Field label="Password" error={errors.password?.message}>
              <div className="relative">
                <input {...register("password")} type={showPassword ? "text" : "password"}
                  placeholder="At least 10 characters" className="field pr-11" />
                <button type="button" onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-200">
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </Field>
            {serverError && <p role="alert" className="text-sm text-rose-400">{serverError}</p>}
            <Button className="w-full" size="lg" disabled={isSubmitting}>
              {isSubmitting ? "One moment..." : mode === "login" ? "Sign in" : "Create account"}
              {!isSubmitting && <ArrowRight className="size-4" />}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs text-zinc-600">
            <span className="h-px flex-1 bg-white/[.07]" />or<span className="h-px flex-1 bg-white/[.07]" />
          </div>
          <Button variant="secondary" size="lg" className="w-full" onClick={enterDemo}>
            Explore demo workspace
          </Button>
          <p className="mt-7 text-center text-sm text-zinc-500">
            {mode === "login" ? "New to FlowPilot?" : "Already have an account?"}{" "}
            <button onClick={() => setMode(mode === "login" ? "register" : "login")}
              className="font-medium text-zinc-200 hover:text-white">
              {mode === "login" ? "Create an account" : "Sign in"}
            </button>
          </p>
        </motion.div>
      </section>
      <style>{`.field{width:100%;height:46px;border-radius:12px;border:1px solid rgba(255,255,255,.09);background:rgba(255,255,255,.035);padding:0 14px;color:#f4f4f5;outline:none;transition:.2s}.field::placeholder{color:#52525b}.field:focus{border-color:rgba(139,133,255,.65);box-shadow:0 0 0 3px rgba(139,133,255,.1)}`}</style>
    </main>
  );
}

function Brand() {
  return (
    <div className="relative flex items-center gap-3">
      <span className="grid size-9 place-items-center rounded-xl bg-brand-500 text-white shadow-[0_0_28px_rgba(139,133,255,.25)]">
        <Layers3 className="size-5" />
      </span>
      <span className="text-sm font-bold tracking-[.16em] text-white">FLOWPILOT</span>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-zinc-300">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-rose-400">{error}</span>}
    </label>
  );
}

