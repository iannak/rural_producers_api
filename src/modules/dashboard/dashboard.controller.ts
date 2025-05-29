import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('total-farms')
  @ApiOperation({ summary: 'Get total number of farms' })
  @ApiResponse({ status: 200, description: 'Returns the total number of farms' })
  async getTotalFarms() {
    return this.dashboardService.getTotalFarms();
  }

  @Get('total-hectares')
  @ApiOperation({ summary: 'Get total hectares' })
  @ApiResponse({ status: 200, description: 'Returns the total hectares' })
  async getTotalHectares() {
    return this.dashboardService.getTotalHectares();
  }

  @Get('farms-by-state')
  @ApiOperation({ summary: 'Get distribution of farms by state' })
  @ApiResponse({
    status: 200,
    description: 'Returns the distribution of farms by state',
  })
  async getFarmsByState() {
    return this.dashboardService.getFarmsByState();
  }

  @Get('crops-by-type')
  @ApiOperation({ summary: 'Get distribution of crops by type' })
  @ApiResponse({
    status: 200,
    description: 'Returns the distribution of crops by type',
  })
  async getCropsByType() {
    return this.dashboardService.getCropsByType();
  }

  @Get('land-use')
  @ApiOperation({ summary: 'Get land use distribution' })
  @ApiResponse({
    status: 200,
    description: 'Returns the land use distribution',
  })
  async getLandUse() {
    return this.dashboardService.getLandUse();
  }
} 