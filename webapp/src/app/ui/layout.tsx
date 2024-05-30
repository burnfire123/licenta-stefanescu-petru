"use client";
import AppBar from "../sections/AppBar";

export default function UiLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppBar username={"Mock"} handleLogout={async () => {}}>
      {children}
    </AppBar>
  );
}
