import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Standup Scheduler – Async Standups for Remote Teams",
  description: "Schedule recurring standup prompts in Discord, collect responses, generate summaries, and track participation with gentle reminders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="16022059-d8d5-4f15-9a0b-7b3b656249d8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
