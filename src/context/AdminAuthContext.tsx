"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const ADMIN_PASSWORD = "admin123";

import { AdminAuthContextType } from "@/types/flow";

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(undefined);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const savedAuth = localStorage.getItem("flowfix_admin_auth");
    if (savedAuth === "true") {
      setIsAuthenticated(true);
    }
    setMounted(true);
  }, []);

  // Save to localStorage when auth changes
  useEffect(() => {
    if (mounted) {
      if (isAuthenticated) {
        localStorage.setItem("flowfix_admin_auth", "true");
      } else {
        localStorage.removeItem("flowfix_admin_auth");
      }
    }
  }, [isAuthenticated, mounted]);

  const authenticate = (password: string): boolean => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, authenticate, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);
  if (context === undefined) {
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  }
  return context;
}
