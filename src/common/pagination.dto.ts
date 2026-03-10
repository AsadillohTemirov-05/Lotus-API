import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';
import { DEFAULT_PAGE_LIMIT } from './constants';

export class PaginationDto {
  @ApiPropertyOptional({
    type: Number,
    default: 1,
    description: 'Page number (starts from 1)',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  page?: number = 1;

  @ApiPropertyOptional({
    type: Number,
    default: DEFAULT_PAGE_LIMIT,
    description: `Items per page (default: ${DEFAULT_PAGE_LIMIT})`,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Type(() => Number)
  limit?: number = DEFAULT_PAGE_LIMIT;
}