export type DashboardStatistics = {
	counts: Record<"publications" | "articles" | "contentFilters" | "crawlers" | "trainingData" | "learners", number>;
}