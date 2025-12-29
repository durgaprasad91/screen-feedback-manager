import type { Metadata } from "next";
import { FeedbackProvider } from "@/context/FeedbackContext";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import "./globals.css";
import Navbar from "@/components/Navbar";
import AppLoader from "@/components/AppLoader";



export const metadata: Metadata = {
  title: "FlowFix - Feedback Tool",
  description: "An internal feedback tool to collect and manage user feedback across application screens.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AdminAuthProvider>
          <FeedbackProvider>
            <AppLoader>
              <Navbar/>
              {children}
            </AppLoader>
          </FeedbackProvider>
        </AdminAuthProvider>
      </body>
    </html>
  );
}
