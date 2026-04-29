"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "STUDENT" });
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Mock signup logic (stores name so it can be re-used in platform)
      const rootDb = JSON.parse(localStorage.getItem('usersDB') || '{}');
      rootDb[form.email] = { name: form.name, role: form.role.toLowerCase() };
      localStorage.setItem('usersDB', JSON.stringify(rootDb));

      localStorage.setItem("user", form.name);
      localStorage.setItem("role", form.role.toLowerCase());
      
      router.push(`/${form.role.toLowerCase()}/dashboard`);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 glass-panel p-10">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-primary">
            Create an Account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSignup}>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <input
                type="text" required placeholder="Full Name"
                className="w-full px-3 py-2 border border-primary/20 bg-surface-bright placeholder-surface-tint/50 text-primary rounded-md"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div>
              <input
                type="email" required placeholder="Email address"
                className="w-full px-3 py-2 border border-primary/20 bg-surface-bright placeholder-surface-tint/50 text-primary rounded-md"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <input
                type="password" required placeholder="Password"
                className="w-full px-3 py-2 border border-primary/20 bg-surface-bright placeholder-surface-tint/50 text-primary rounded-md"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>
            <div>
              <select 
                className="w-full px-3 py-2 border border-primary/20 bg-surface-bright text-primary rounded-md"
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                value={form.role}
              >
                <option value="STUDENT">I am a Student</option>
                <option value="TUTOR">I am a Tutor</option>
                <option value="PARENT">I am a Parent</option>
              </select>
            </div>
          </div>

          <div>
            <button type="submit" className="group relative w-full flex justify-center py-2 px-4 btn-primary text-sm font-medium">
              Sign Up
            </button>
          </div>
          
          <div className="text-sm text-center">
             <span className="text-surface-tint">Already have an account? </span>
             <Link href="/login" className="font-medium text-primary hover:underline">
               Sign in
             </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
