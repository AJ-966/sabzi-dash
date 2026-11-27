import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sabzi Dash | Fresh groceries delivered in 30 minutes",
    template: "%s | Sabzi Dash",
  },
  description:
    "Sabzi Dash brings fresh fruit, vegetables, dairy and pantry staples from the mandi to your door.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
