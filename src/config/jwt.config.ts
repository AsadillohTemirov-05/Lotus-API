import { JwtModuleOptions } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

export const getJwtConfig = (configService: ConfigService): JwtModuleOptions => ({
  secret: 'Jwt1234567890',
  signOptions: {
    expiresIn: '1h'
  },
});