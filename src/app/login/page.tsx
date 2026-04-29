"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("student");
  const router = useRouter();

  useEffect(() => {
     if (localStorage.getItem("role")) {
        router.push(`/${localStorage.getItem("role")}/dashboard`);
     }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const rootDb = JSON.parse(localStorage.getItem('usersDB') || '{}');
    const userRecord = rootDb[email];

    if (!userRecord) {
       alert("This email is not registered in our database. Please sign up first.");
       return;
    }

    if (userRecord.role !== role) {
       alert(`This email is registered as a ${userRecord.role.toUpperCase()}. Please change the role dropdown.`);
       return;
    }
    
    localStorage.setItem("user", userRecord.name);
    localStorage.setItem("role", userRecord.role);
    router.push(`/${userRecord.role}/dashboard`);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 glass-panel p-10">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-primary">Sign in to EduConnect</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="rounded-md shadow-sm space-y-4">
            <input
              type="email" required placeholder="Email Address"
              className="w-full px-3 py-2 border border-primary/20 bg-surface-bright text-primary rounded-md"
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password" required placeholder="Password"
              className="w-full px-3 py-2 border border-primary/20 bg-surface-bright text-primary rounded-md"
            />
            <select 
              className="w-full px-3 py-2 border border-primary/20 bg-surface-bright text-primary rounded-md"
              value={role} onChange={(e) => setRole(e.target.value)}
            >
              <option value="student">Login as Student</option>
              <option value="tutor">Login as Tutor</option>
              <option value="parent">Login as Parent</option>
            </select>
          </div>
          <button type="submit" className="w-full py-2 px-4 btn-primary font-medium">Log In</button>
          
          <div className="text-sm text-center">
             <Link href="/signup" className="font-medium text-primary hover:underline">Create account</Link>
          </div>
        </form>
      </div>
    </div>
  );
}
