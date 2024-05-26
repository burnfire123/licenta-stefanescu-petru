import { ArticleProvider } from "../providers/ArticleProvider";
import { AuthProvider } from "../providers/AuthProvider";
import { ContentFilterProvider } from "../providers/ContentFilterProvider";
import { CrawlerProvider } from "../providers/CrawlerProvider";
import { LearnerProvider } from "../providers/LearnerProvider";
import { NotificationProvider } from "../providers/NotificationProvider";
import { PublicationProvider } from "../providers/PublicationProvider";
import { TrainingDataProvider } from "../providers/TrainingDataProvider";

export default function PageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <NotificationProvider>
      <AuthProvider>
        <ContentFilterProvider>
          <TrainingDataProvider>
            <LearnerProvider>
              <CrawlerProvider>
                <PublicationProvider>
                  <ArticleProvider>{children}</ArticleProvider>
                </PublicationProvider>
              </CrawlerProvider>
            </LearnerProvider>
          </TrainingDataProvider>
        </ContentFilterProvider>
      </AuthProvider>
    </NotificationProvider>
  );
}
