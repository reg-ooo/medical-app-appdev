import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Medical App",
  description: "Medical Tests Management Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900 font-sans">
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-8">
              <Link href="/" className="text-xl font-bold text-blue-600">
                MedApp
              </Link>
              <div className="hidden md:flex gap-6 text-sm font-medium text-gray-600">
                <Link
                  href="/unitsofmeasure"
                  className="hover:text-blue-600 transition-colors"
                >
                  Units of Measure
                </Link>
                <Link
                  href="/testcategories"
                  className="hover:text-blue-600 transition-colors"
                >
                  Test Categories
                </Link>
                <Link
                  href="/medicaltests"
                  className="hover:text-blue-600 transition-colors"
                >
                  Medical Tests
                </Link>
              </div>
            </div>
          </nav>
        </header>

        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Medical App. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
