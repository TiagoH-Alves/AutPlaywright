import { getEnvironmentConfig } from '../environments';

export function getBaseUrl(): string {
  return getEnvironmentConfig().baseUrl;
}
