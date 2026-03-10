import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class LocusMemberResponseDto {
  @ApiProperty() locusMemeberId: number;
  @ApiProperty() regionId: number;
  @ApiProperty() locusId: number;
  @ApiProperty() membershipStatus: string;
}

export class LocusResponseDto {
  @ApiProperty() id: number;
  @ApiProperty() assemblyId: string;
  @ApiProperty() locusName: string;
  @ApiProperty() publicLocusName: string;
  @ApiProperty() chromosome: string;
  @ApiProperty() strand: string;
  @ApiProperty() locusStart: number;
  @ApiProperty() locusStop: number;
  @ApiProperty() memberCount: number;

  @ApiPropertyOptional({ type: [LocusMemberResponseDto] })
  locusMembers?: LocusMemberResponseDto[];
}

export class PaginatedLocusResponseDto {
  @ApiProperty({ type: [LocusResponseDto] }) data: LocusResponseDto[];
  @ApiProperty() total: number;
  @ApiProperty() page: number;
  @ApiProperty() limit: number;
  @ApiProperty() totalPages: number;
}