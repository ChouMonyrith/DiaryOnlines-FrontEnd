import "./globals.css";
import Header from "@/components/layout/Header";

export const metadata = {
  title: "DiaryBook",
  description: "Share your stories",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="container mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
