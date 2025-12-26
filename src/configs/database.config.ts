import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export default registerAs(
  'database',
  (): TypeOrmModuleOptions => ({
    type: 'oracle',
    host: process.env.DB_HOST,
    port: Number.parseInt(process.env.DB_PORT ?? '1521'),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    sid: process.env.DB_SID,
    autoLoadEntities: true,
    synchronize: false,
    logging: true,
  }),
);
