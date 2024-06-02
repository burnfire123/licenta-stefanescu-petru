import { ApiProperty } from "@nestjs/swagger";

export class DashboardStatistics {
	@ApiProperty()
	counts: Record<"publications" | "articles" | "contentFilters" | "crawlers" | "trainingData" | "learners", number>;
}