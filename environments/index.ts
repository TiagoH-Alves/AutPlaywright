import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

export enum EnvironmentName {
  DEV = 'DEV',
  QA = 'QA',
  HML = 'HML',
  PROD = 'PROD'
}

export interface EnvironmentConfig {
  name: EnvironmentName;
  baseUrl: string;
}

const environmentName = (process.env.ENVIRONMENT ?? 'DEV') as EnvironmentName;

export function getEnvironmentConfig(): EnvironmentConfig {
  switch (environmentName) {
    case EnvironmentName.QA:
      return {
        name: EnvironmentName.QA,
        baseUrl: process.env.BASE_URL_QA ?? ''
      };
    case EnvironmentName.HML:
      return {
        name: EnvironmentName.HML,
        baseUrl: process.env.BASE_URL_HML ?? ''
      };
    case EnvironmentName.PROD:
      return {
        name: EnvironmentName.PROD,
        baseUrl: process.env.BASE_URL_PROD ?? ''
      };
    case EnvironmentName.DEV:
    default:
      return {
        name: EnvironmentName.DEV,
        baseUrl: process.env.BASE_URL_DEV ?? ''
      };
  }
}
