import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
} from 'typeorm';
import { RncLocusMember } from './rnc-locus-member.entity';

@Entity({ name: 'rnc_locus', schema: 'rnacen' })
export class RncLocus {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'assembly_id', type: 'varchar' })
  assemblyId: string;

  @Column({ name: 'locus_name', type: 'varchar' })
  locusName: string;

  @Column({ name: 'public_locus_name', type: 'varchar' })
  publicLocusName: string;

  @Column({ name: 'chromosome', type: 'varchar' })
  chromosome: string;

  @Column({ name: 'strand', type: 'varchar' })
  strand: string;

  @Column({ name: 'locus_start', type: 'bigint' })
  locusStart: number;

  @Column({ name: 'locus_stop', type: 'bigint' })
  locusStop: number;

  @Column({ name: 'member_count', type: 'int' })
  memberCount: number;

  @OneToMany(() => RncLocusMember, (member) => member.locus)
  locusMembers: RncLocusMember[];
}