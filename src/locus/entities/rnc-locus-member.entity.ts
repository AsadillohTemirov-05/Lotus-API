import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { RncLocus } from './rnc-locus.entity';

@Entity({ name: 'rnc_locus_members', schema: 'rnacen' })
export class RncLocusMember {
  @PrimaryGeneratedColumn({ name: 'id' })
  locusMemeberId: number;

  @Column({ name: 'region_id', type: 'bigint' })
  regionId: number;

  @Column({ name: 'locus_id', type: 'int' })
  locusId: number;

  @Column({ name: 'membership_status', type: 'varchar' })
  membershipStatus: string;

  @ManyToOne(() => RncLocus, (locus) => locus.locusMembers)
  @JoinColumn({ name: 'locus_id' })
  locus: RncLocus;
}