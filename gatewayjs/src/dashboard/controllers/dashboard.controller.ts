import { Controller, Inject, Post } from '@nestjs/common';
import { IDashboardController } from './dashboard.controller.interface';
import { DashboardStatistics } from '../dto/dashboard-stats.dto';
import { DashboardService } from '../services/dashboard.service';
import { IDashboardService } from '../services/dashboard.service.interface';
import { ApiOkResponse } from '@nestjs/swagger';
import { BasicSwaggerController } from '../../generics/controllers/basic-swagger-controller-decorators';

@Controller('dashboard')
@BasicSwaggerController()
export class DashboardController implements IDashboardController {
	constructor(
		@Inject(DashboardService)
		private readonly dashboardService: IDashboardService
	) {

	}
	@Post()
	@ApiOkResponse({
		schema: {
			type: "object",
			properties: {
				publications: { type: "number" },
				articles: { type: "number" },
				contentFilters: { type: "number" },
				crawlers: { type: "number" },
				trainingData: { type: "number" },
				learners: { type: "number" },
			}
		}
	})
	getStatistics(): Promise<DashboardStatistics> {
		return this.dashboardService.getStatistics();
	}

}
