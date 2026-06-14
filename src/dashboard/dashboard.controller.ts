import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiForbiddenResponse, ApiOkResponse, ApiOperation, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { AuthGuard } from 'src/auth/auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Roles } from 'src/auth/roles.decorator';
import { Role } from 'src/enum/role';
import { DashboardResponseDto } from './dto/dashboard-response.dto';

@ApiTags('Dashboard')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {

  }

  @ApiOperation({ summary: 'Get dashboard stats', description: 'Requires EDITOR or ADMIN role' })
  @ApiOkResponse({ type: DashboardResponseDto, description: 'Dashboard stats' })
  @ApiUnauthorizedResponse({ description: 'Missing or invalid token' })
  @ApiForbiddenResponse({ description: 'Requires EDITOR or ADMIN role' })
  @Roles(Role.ADMIN, Role.EDITOR)
  @Get()
  getDashboard() {
    return this.dashboardService.getDashboard();
  }
}