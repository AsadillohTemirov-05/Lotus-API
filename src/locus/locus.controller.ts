import { Controller, Get, Query, Request, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { LocusService } from './locus.service';
import { LocusQueryDto } from './dto/locus-query.dto';
import { PaginatedLocusResponseDto } from './dto/locus-response.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { UserRole } from '../common/constants';

@ApiTags('locus')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('locus')
export class LocusController {
  constructor(private readonly locusService: LocusService) {}

  @Get()
  @ApiOperation({
    summary: 'Get locus data',
    description: `Permissions:\n
- **admin**: all columns + sideloading allowed\n
- **normal**: rl table only, no sideloading\n
- **limited**: only regionId in (86118093, 86696489, 88186467), no sideloading`,
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated locus data',
    type: PaginatedLocusResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @ApiResponse({ status: 403, description: 'Forbidden' })
  async findAll(
    @Query() query: LocusQueryDto,
    @Request() req: any,
  ): Promise<PaginatedLocusResponseDto> {
    const userRole: UserRole = req.user.role;
    return this.locusService.findAll(query, userRole);
  }
}