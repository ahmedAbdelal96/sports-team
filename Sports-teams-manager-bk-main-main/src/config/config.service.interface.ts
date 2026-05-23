export interface IConfigService {
  // SERVER FUNCTIONS
  getPort(): number;
  getClientUrl(): string;
  getServerUrl(): string;
  getDBUrl(): string;
  getNodeENV(): string;

  // JWT FUNCTIONS
  getJWTAccessSecret(): string;
  getJWTExpireTime(): string;

  // MAILGUN FUNCTIONS
  getMailgunAPIKey(): string;
  getMailgunDomain(): string;
  getMailgunEmail(): string;

  // FIREBASE FUNCTIONS
  getFirebaseProjectId(): string;
  getFirebasePrivateKey(): string;
  getFirebaseClientEmail(): string;
}

export const CONFIG_SERVICE = Symbol('IConfigService');
