"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export function Navbar() {
  const [role, setRole] = useState<string | null>(null);
  const [user, setUser] = useState<string | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setRole(localStorage.getItem("role"));
    setUser(localStorage.getItem("user"));
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    setRole(null);
    router.push("/");
  };

  return (
    <nav className="w-full bg-surface-bright/90 backdrop-blur-md border-b border-primary/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-manrope font-bold text-primary flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-secondary shadow-sm flex items-center justify-center">
            <span className="text-primary text-sm font-black">E</span>
          </div>
          EduConnect
        </Link>
        <div className="hidden md:flex gap-8 text-sm font-medium text-surface-tint">
          {(!role || role === 'student') && <Link href="/student/search" className="hover:text-primary transition-colors">Find a Tutor</Link>}
        </div>
        <div className="flex gap-4 items-center">
          {!role ? (
            <>
              <Link href="/login" className="text-sm font-medium text-surface-tint hover:text-primary transition-colors">Sign In</Link>
              <Link href="/signup" className="btn-primary text-sm px-4 py-2">Get Started</Link>
            </>
          ) : (
            <>
              <div className="flex items-center gap-3 mr-2">
                <Link href="/profile" className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm uppercase hover:scale-105 transition-transform cursor-pointer shadow-sm">
                  {user ? user.charAt(0).toUpperCase() : role?.charAt(0).toUpperCase()}
                </Link>
                <Link href="/profile" className="text-base font-bold text-primary hidden md:block max-w-[150px] truncate hover:text-primary/70 transition-colors">
                  {user ? user : role}
                </Link>
              </div>
              <Link href={`/${role}/dashboard`} className="btn-outline text-sm px-4 py-2">Dashboard</Link>
              <button onClick={handleLogout} className="text-surface-tint hover:bg-surface-low p-2 rounded-full transition-colors flex items-center ml-2" title="Log Out">
                 <LogOut className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
