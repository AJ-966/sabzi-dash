import type { Metadata } from "next";
import { CartProvider } from "@/components/CartProvider";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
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
      <body className="flex min-h-full flex-col">
        <CartProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
