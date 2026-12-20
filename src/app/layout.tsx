
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://imcloudengineer.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default:
      "Pradeep Raj | Senior Cloud & DevOps Engineer | Platform & AI Infrastructure",
    template: "%s | Pradeep Raj",
  },

  description:
    "Pradeep Raj is a Senior Cloud & DevOps Engineer with 10 years of experience in AWS, Azure, Kubernetes, Terraform, CI/CD, Platform Engineering and cloud infrastructure. Open to international opportunities across UAE, Saudi Arabia and Europe.",

  keywords: [
    "Pradeep Raj",
    "Senior DevOps Engineer",
    "Senior Cloud Engineer",
    "Platform Engineer",
    "AI Infrastructure Engineer",
    "AI Platform Engineer",
    "AWS",
    "Microsoft Azure",
    "Kubernetes",
    "Amazon EKS",
    "Terraform",
    "Infrastructure as Code",
    "CI/CD",
    "DevSecOps",
    "MLOps",
    "LLMOps",
    "Dubai DevOps Engineer",
    "UAE Cloud Engineer",
  ],

  authors: [{ name: "Pradeep Raj" }],
  creator: "Pradeep Raj",

  openGraph: {
    type: "website",
    locale: "en_US",
    title:
      "Pradeep Raj | Senior Cloud, DevOps & Platform Engineer",
    description:
      "Cloud infrastructure, Kubernetes, automation, Platform Engineering and AI Infrastructure.",
    siteName: "Pradeep Raj Portfolio",
    url: siteUrl,
  },

  twitter: {
    card: "summary_large_image",
    title: "Pradeep Raj | Cloud & DevOps Engineer",
    description:
      "Senior Cloud & DevOps Engineer | AWS | Azure | Kubernetes | Platform Engineering | AI Infrastructure",
  },

  robots: {
    index: true,
    follow: true,
  },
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
