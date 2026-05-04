"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
    if (profileOpen) setProfileOpen(false);
  };

  const toggleProfileMenu = () => {
    setProfileOpen(!profileOpen);
    if (isOpen) setIsOpen(false);
  };

  const closeAll = () => {
    setIsOpen(false);
    setProfileOpen(false);
  };

  return (
    <nav className="bg-orange-500 text-white px-4 py-3 relative shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        <div className="flex items-center gap-4">
          <button 
            className="md:hidden block focus:outline-none"
            onClick={toggleMobileMenu}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
          <Link href="/" onClick={closeAll} className="text-2xl font-bold italic tracking-tight">SunCart</Link>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium">
          <Link href="/" className="hover:text-orange-100 transition">Home</Link>
          <Link href="/products" className="hover:text-orange-100 transition">Products</Link>
        </div>

        <div className="hidden md:flex items-center gap-4 relative">
          {session ? (
            <div className="relative">
              <button 
                onClick={toggleProfileMenu}
                className="flex items-center gap-2 focus:outline-none"
              >
                {session.user?.image ? (
                  <img 
                    src={session.user.image} 
                    alt="Profile" 
                    className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm"
                  />
                ) : (
                  <div className="w-10 h-10 bg-white text-orange-500 rounded-full flex items-center justify-center font-bold shadow-sm border-2 border-white">
                    {session.user?.name?.charAt(0).toUpperCase() || "U"}
                  </div>
                )}
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-50 text-gray-800 border border-gray-100">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-sm font-bold truncate">{session.user?.name}</p>
                    <p className="text-xs text-gray-500 truncate">{session.user?.email}</p>
                  </div>
                  <Link href="/profile" onClick={closeAll} className="block px-4 py-2 text-sm hover:bg-gray-50">My Profile</Link>
                  <button 
                    onClick={() => { signOut({ callbackUrl: "/login" }); closeAll(); }}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" onClick={closeAll} className="bg-white text-orange-500 px-6 py-2 rounded-full font-bold hover:bg-orange-50 transition shadow-sm">
              Login
            </Link>
          )}
        </div>
      </div>

      <div className={`${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} md:hidden overflow-hidden transition-all duration-300 ease-in-out absolute top-full left-0 w-full bg-orange-600 z-50`}>
        <div className="flex flex-col p-5 space-y-4 shadow-xl">
          <Link href="/" onClick={closeAll} className="hover:bg-orange-700 p-2 rounded transition">Home</Link>
          <Link href="/products" onClick={closeAll} className="hover:bg-orange-700 p-2 rounded transition">Products</Link>
          <hr className="border-orange-400" />
          {session ? (
            <div className="flex flex-col gap-3">
              <Link href="/profile" onClick={closeAll} className="hover:bg-orange-700 p-2 rounded">My Profile</Link>
              <button onClick={() => { signOut({ callbackUrl: "/login" }); closeAll(); }} className="text-left p-2 text-red-300">Sign Out</button>
            </div>
          ) : (
            <Link href="/login" onClick={closeAll} className="text-center py-2 bg-white text-orange-600 rounded-lg font-bold">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}