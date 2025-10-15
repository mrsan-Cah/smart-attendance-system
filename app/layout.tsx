import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Smart Attendance System",
  description: "MERN + Next.js + TypeScript powered Smart Attendance System",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 min-h-screen">
        <main className="container mx-auto p-4">{children}</main>

        <footer className="bg-gray-200 text-center py-3 mt-8 text-sm text-gray-600">
          © {new Date().getFullYear()} Smart Attendance System | Built by Santa 💙
        </footer>
      </body>
    </html>
  );
}
