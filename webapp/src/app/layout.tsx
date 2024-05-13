import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CTP Virtual",
  description: "The future of Romanian news",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
