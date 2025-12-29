"use client";

import { useEffect, useState } from "react";
import LoadingScreen from "./LoadingScreen";

export default function AppLoader({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Wait for client-side hydration and minimum loading time for better UX
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  // Show loading screen until app is ready
  if (isLoading) {
    return <LoadingScreen />;
  }

  return <>{children}</>;
}

