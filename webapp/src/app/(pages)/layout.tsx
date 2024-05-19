import { AuthProvider } from "../providers/AuthProvider";
import { PublicationProvider } from "../providers/PublicationProvider";

export default function PageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <PublicationProvider>{children}</PublicationProvider>
    </AuthProvider>
  );
}
