import { Controller, Get, Logger } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('dashboard')
@Controller('dashboard')
export class DashboardController {
  private readonly logger = new Logger(DashboardController.name);

  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  @ApiOperation({ summary: 'Obter dados do dashboard' })
  @ApiResponse({ status: 200, description: 'Dados do dashboard' })
  async getDashboardData() {
    this.logger.log('GET /dashboard');
    return this.dashboardService.getDashboardData();
  }
}
