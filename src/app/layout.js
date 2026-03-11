import { Manrope, Oswald } from "next/font/google";
import "./globals.css";

const display = Oswald({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: {
    default: "Gymio | Elite Fitness",
    template: "%s | Gymio",
  },
  description: "Frontend-only gym website inspired by the provided references.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable} bg-[#050505] text-zinc-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
