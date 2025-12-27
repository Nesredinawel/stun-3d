import { ThemeProvider } from "@/hooks/useTheme";
import "./globals.css";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "3D Landing Page",
  description: "Modern 3D landing page powered by Three.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-[#EE4423] text-black antialiased">
        <ThemeProvider>
          {children}
          {/* Client-only Analytics */}
      
        </ThemeProvider>
      </body>
    </html>
  );
}
