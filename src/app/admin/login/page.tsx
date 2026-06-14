import { ShieldCheck } from "lucide-react";
import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Admin Login | getgofer.ai",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl border border-border bg-background p-6 shadow-sm lg:p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">
            getgofer.ai admin
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-normal">
            Sign in to tickets
          </h1>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
