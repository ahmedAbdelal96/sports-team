// src/config/env/environment-variables.ts
import { Transform } from 'class-transformer';
import { IsEnum, IsNumber, IsString, MinLength } from 'class-validator';

export enum NodeEnv {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

export class EnvironmentVariables {
  @IsString()
  DATABASE_URL: string;

  @IsEnum(NodeEnv)
  NODE_ENV: NodeEnv;

  @Transform(({ value }) => Number(value))
  @IsNumber()
  PORT: number;

  @IsString()
  @MinLength(10)
  ACCESS_TOKEN_KEY: string;

  @IsString()
  JWT_EXPIRES_IN: string;

  @IsString()
  CLIENT_URL: string;

  @IsString()
  SERVER_URL: string;

  @IsString()
  MAILGUN_DOMAIN: string;

  @IsString()
  MAILGUN_API_KEY: string;

  @IsString()
  MAILGUN_EMAIL: string;
  @IsString()
  PROJECT_ID: string;

  @IsString()
  PRIVATE_KEY: string;

  @IsString()
  CLIENT_EMAIL: string;
}
