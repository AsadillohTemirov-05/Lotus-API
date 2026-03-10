export const LIMITED_REGION_IDS = [86118093, 86696489, 88186467];

export const DEFAULT_PAGE_LIMIT = 1000;

export enum UserRole {
  ADMIN = 'admin',
  NORMAL = 'normal',
  LIMITED = 'limited',
}

export enum SideloadOption {
  LOCUS_MEMBERS = 'locusMembers',
}

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export enum LocusSortField {
  ID = 'id',
  ASSEMBLY_ID = 'assemblyId',
  LOCUS_START = 'locusStart',
  LOCUS_STOP = 'locusStop',
  MEMBER_COUNT = 'memberCount',
  CHROMOSOME = 'chromosome',
}