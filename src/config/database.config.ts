import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { RncLocus } from 'src/locus/entities/rnc-locus.entity';
import { RncLocusMember } from 'src/locus/entities/rnc-locus-member.entity';

export const getDatabaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get<string>('DB_HOST'),
  port: configService.get<number>('DB_PORT'),
  database: configService.get<string>('DB_NAME'),
  username: configService.get<string>('DB_USER'),
  password: configService.get<string>('DB_PASSWORD'),
  entities: [RncLocus, RncLocusMember],
  synchronize: false,   
  logging: false,
  ssl: false,
  connectTimeoutMS: 10000,
  extra: {
    connectionTimeoutMillis: 10000,
  },
});