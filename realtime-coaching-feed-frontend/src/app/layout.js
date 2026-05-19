import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "CoachingFeed Wall - Realtime Fitness Insights",
  description: "Get real-time training alerts and blueprints from certified coaches.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans">
        {/* Dynamic Live Navbar containing global Notification Box */}
        <Navbar />

        {/* Global Toaster Alerts */}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#0f172a",
              color: "#f8fafc",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              backdropFilter: "blur(12px)",
              borderRadius: "1rem",
              padding: "0.75rem 1.25rem",
              fontSize: "0.875rem",
            },
            success: {
              iconTheme: {
                primary: "#f97316",
                secondary: "#fff",
              },
            },
          }}
        />

        {/* Main Content Area */}
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
