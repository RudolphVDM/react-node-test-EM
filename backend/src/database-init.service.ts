import { Injectable, OnModuleInit } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DatabaseInitService implements OnModuleInit {
  constructor(private config: ConfigService) {}

  async onModuleInit() {
  const host: string = this.config.get<string>('POSTGRES_HOST') || 'localhost';
  const port: string = this.config.get<string>('POSTGRES_PORT') || '5432';
  const user: string = this.config.get<string>('POSTGRES_USER') || 'postgres';
  const pass: string = this.config.get<string>('POSTGRES_PASSWORD') || 'postgres';
  const db: string = this.config.get<string>('POSTGRES_DB') || 'ReactChallenge';

    // Connect to default 'postgres' DB to check/create target DB
    const tmpDataSource = new DataSource({
      type: 'postgres',
      host: host,
      port: Number(port),
      username: user,
      password: pass,
      database: 'postgres',
    });
    await tmpDataSource.initialize();
    const dbExists: any[] = await tmpDataSource.query(
      `SELECT 1 FROM pg_database WHERE datname = $1`,
      [db]
    );
    if (dbExists.length === 0) {
      await tmpDataSource.query(`CREATE DATABASE "${db}"`);
    }
    await tmpDataSource.destroy();
  }
}
