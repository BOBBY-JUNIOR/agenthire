import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgentHire | Private AI Recruitment Agent",
  description:
    "A full-stack AI recruitment agent that applies to jobs with selective disclosure credentials.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000")
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
