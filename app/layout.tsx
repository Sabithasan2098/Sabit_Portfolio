import type { Metadata } from "next";
import "./globals.css";
import Providers from "./ThemeProviders";
import Navbar from "./components/navbar/Navbar";

export const metadata: Metadata = {
  title: "Sabit Hasan | Web Developer",
  description: "Junior web developer portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-gray-900 dark:bg-[#0a0a0f] dark:text-gray-100 transition-colors duration-300">
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
