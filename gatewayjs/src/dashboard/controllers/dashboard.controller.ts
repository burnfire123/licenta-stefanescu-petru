import { Controller, Inject, Post } from '@nestjs/common';
import { IDashboardController } from './dashboard.controller.interface';
import { DashboardStatistics } from '../dto/dashboard-stats.dto';
import { DashboardService } from '../services/dashboard.service';
import { IDashboardService } from '../services/dashboard.service.interface';

@Controller('dashboard')
export class DashboardController implements IDashboardController {
	constructor(
		@Inject(DashboardService)
		private readonly dashboardService: IDashboardService
	) {

	}
	@Post()
	getStatistics(): Promise<DashboardStatistics> {
		return this.dashboardService.getStatistics();
	}

}
