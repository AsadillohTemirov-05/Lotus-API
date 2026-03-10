import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
} from 'class-validator';
import {
  LocusSortField,
  SideloadOption,
  SortOrder,
} from '../../common/constants';
import { PaginationDto } from '../../common/pagination.dto';

export class LocusQueryDto extends PaginationDto {

  @ApiPropertyOptional({ type: [Number], description: 'Filter by locus id(s) — rl table' })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  @Type(() => Number)
  id?: number[];

  @ApiPropertyOptional({ type: Number, description: 'Filter by assemblyId — rl table' })
  @IsOptional()
  @IsInt()
  @Type(() => Number)
  assemblyId?: number;

  @ApiPropertyOptional({ type: [Number], description: 'Filter by regionId(s) — rld table' })
  @IsOptional()
  @IsArray()
  @IsInt({ each: true })
  @Type(() => Number)
  regionId?: number[];

  @ApiPropertyOptional({ type: String, description: 'Filter by membershipStatus — rld table' })
  @IsOptional()
  @IsString()
  membershipStatus?: string;

  
  @ApiPropertyOptional({
    enum: SideloadOption,
    isArray: true,
    description: 'Sideload related data. Admin only for locusMembers.',
  })
  @IsOptional()
  @Transform(({ value }) => (Array.isArray(value) ? value : [value]))
  @IsArray()
  @IsEnum(SideloadOption, { each: true })
  include?: SideloadOption[];

  // --- Sorting ---
  @ApiPropertyOptional({
    enum: LocusSortField,
    default: LocusSortField.ID,
    description: 'Field to sort by',
  })
  @IsOptional()
  @IsEnum(LocusSortField)
  sortBy?: LocusSortField = LocusSortField.ID;

  @ApiPropertyOptional({
    enum: SortOrder,
    default: SortOrder.ASC,
    description: 'Sort direction',
  })
  @IsOptional()
  @IsEnum(SortOrder)
  sortOrder?: SortOrder = SortOrder.ASC;
}