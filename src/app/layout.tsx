
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pradeep Raj | Senior Cloud DevOps Engineer",
  description:
    "Senior Cloud DevOps Engineer specializing in AWS, Kubernetes, Terraform, Platform Engineering, SRE and AI/LLMOps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
