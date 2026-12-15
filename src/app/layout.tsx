import "./globals.css";
import { brand } from "@/lib/config";
export const metadata = { title: brand.name, description: brand.tagline };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
