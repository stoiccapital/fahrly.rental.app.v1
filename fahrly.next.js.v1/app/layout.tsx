import "@/styles/globals.css";
import { Navbar } from "@/app/components/shared/layout";

export const metadata = {
  title: "Fahrly",
  description: "Fleet Management OS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-neutral-50 text-neutral-900">
        <Navbar />
        <main className="pt-2">{children}</main>
      </body>
    </html>
  );
}
