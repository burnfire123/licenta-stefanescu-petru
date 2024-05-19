import { ArticleProvider } from "../providers/ArticleProvider";
import { AuthProvider } from "../providers/AuthProvider";
import { ContentFilterProvider } from "../providers/ContentFilterProvider";
import { CrawlerProvider } from "../providers/CrawlerProvider";
import { PublicationProvider } from "../providers/PublicationProvider";

export default function PageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <ContentFilterProvider>
        <CrawlerProvider>
          <PublicationProvider>
            <ArticleProvider>{children}</ArticleProvider>
          </PublicationProvider>
        </CrawlerProvider>
      </ContentFilterProvider>
    </AuthProvider>
  );
}
