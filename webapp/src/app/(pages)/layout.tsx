import { ArticleProvider } from "../providers/ArticleProvider";
import { AuthProvider } from "../providers/AuthProvider";
import { ContentFilterProvider } from "../providers/ContentFilterProvider";
import { CrawlerProvider } from "../providers/CrawlerProvider";
import { PublicationProvider } from "../providers/PublicationProvider";
import { TrainingDataProvider } from "../providers/TrainingDataProvider";
import { TrainingDataContext } from "../state/TrainingDataContext";

export default function PageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <ContentFilterProvider>
        <TrainingDataProvider>
          <CrawlerProvider>
            <PublicationProvider>
              <ArticleProvider>{children}</ArticleProvider>
            </PublicationProvider>
          </CrawlerProvider>
        </TrainingDataProvider>
      </ContentFilterProvider>
    </AuthProvider>
  );
}
