import { registerAs } from "@nestjs/config";
import { TypeOrmModuleOptions } from "@nestjs/typeorm";



export default registerAs("database", (): TypeOrmModuleOptions  => ({
  type: "oracle",
  host: process.env.DATABASE_HOST,
  port: Number.parseInt(process.env.DATABASE_PORT ?? "1521"),
  username: process.env.DATABASE_USERNAME,
  password: process.env.DATABASE_PASSWORD,
  sid: process.env.DB_SID,
  autoLoadEntities: true,
  synchronize: false,
  logging: true,
}));