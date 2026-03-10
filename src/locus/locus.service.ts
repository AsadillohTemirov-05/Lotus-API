import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RncLocus } from './entities/rnc-locus.entity';
import { LocusQueryDto } from './dto/locus-query.dto';
import { PaginatedLocusResponseDto } from './dto/locus-response.dto';
import {
  LIMITED_REGION_IDS,
  SideloadOption,
  UserRole,
} from '../common/constants';

@Injectable()
export class LocusService {
  constructor(
    @InjectRepository(RncLocus)
    private readonly locusRepository: Repository<RncLocus>,
  ) {}

  async findAll(
    query: LocusQueryDto,
    userRole: UserRole,
  ): Promise<PaginatedLocusResponseDto> {
    const {
      id,
      assemblyId,
      regionId,
      membershipStatus,
      include,
      page = 1,
      limit = 1000,
      sortBy = 'id',
      sortOrder = 'ASC',
    } = query;

    const sideloadMembers = include?.includes(SideloadOption.LOCUS_MEMBERS);

    // Permission: normal user cannot sideload
    if (sideloadMembers && userRole === UserRole.NORMAL) {
      throw new ForbiddenException('Normal users cannot use sideloading');
    }

    // Permission: limited user cannot sideload
    if (sideloadMembers && userRole === UserRole.LIMITED) {
      throw new ForbiddenException('Limited users cannot use sideloading');
    }

    const qb = this.locusRepository
      .createQueryBuilder('rl')
      .skip((page - 1) * limit)
      .take(limit)
      .orderBy(`rl.${sortBy}`, sortOrder as 'ASC' | 'DESC');

    // Join members if sideloading or filtering by rld fields
    const needsJoin =
      sideloadMembers || regionId?.length || membershipStatus;

    if (needsJoin) {
      qb.leftJoinAndSelect('rl.locusMembers', 'rlm');
    }

    // Filter: id enum
    if (id?.length) {
      qb.andWhere('rl.id IN (:...ids)', { ids: id });
    }

    // Filter: assemblyId
    if (assemblyId !== undefined) {
      qb.andWhere('rl.assemblyId = :assemblyId', { assemblyId });
    }

    // Filter: regionId enum
    if (regionId?.length) {
      qb.andWhere('rlm.regionId IN (:...regionIds)', { regionIds: regionId });
    }

    // Filter: membershipStatus
    if (membershipStatus) {
      qb.andWhere('rlm.membershipStatus = :membershipStatus', {
        membershipStatus,
      });
    }

    // Permission: limited user — force regionId restriction
    if (userRole === UserRole.LIMITED) {
      // If user provided regionIds, intersect with allowed ones
      const allowedIds = regionId?.length
        ? regionId.filter((r) => LIMITED_REGION_IDS.includes(r))
        : LIMITED_REGION_IDS;

      if (!needsJoin) {
        qb.leftJoinAndSelect('rl.locusMembers', 'rlm');
      }
      qb.andWhere('rlm.regionId IN (:...limitedIds)', {
        limitedIds: allowedIds,
      });
    }

    const [data, total] = await qb.getManyAndCount();

    const result = data.map((locus) => {
      if (!sideloadMembers) {
        const { locusMembers, ...rest } = locus;
        return rest;
      }
      return locus;
    });

    return {
      data: result as any,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}