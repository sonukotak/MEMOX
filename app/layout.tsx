import React from "react";
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Memox Dashboard",
  description: "Frontend Technical Assessment"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 font-sans">
        <nav className="bg-white shadow p-4 flex gap-6">
          <Link
          href="/dashboard"
          className="text-black hover:text-blue-600 transition duration-200 font-medium"
          >
            Dashboard
          </Link>

          <Link
          href="/agents"
          className="text-black hover:text-blue-600 transition duration-200 font-medium"
          >
            Agents
          </Link>

          <Link
          href="/calls"
          className="text-black hover:text-blue-600 transition duration-200 font-medium"
          >
            Calls
          </Link>
        </nav>

        <main className="p-6 max-w-6xl mx-auto">{children}</main>
        
      </body>
    </html>
  );
}