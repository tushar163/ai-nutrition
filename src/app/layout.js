import ToastProvider from "@/components/ToastProvider";
import "./globals.css";

export const metadata = {
  title: "AI Nutrition Dashboard",
  description: "Generate editable AI-powered nutrition plans from fitness metrics.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#f7f7f2]">
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
