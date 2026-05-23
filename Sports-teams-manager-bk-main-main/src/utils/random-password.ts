import { randomBytes } from 'crypto';

const ALPHABET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export function generateRandomPassword(length: number = 8): string {
  const bytes = randomBytes(length);
  let password = '';

  for (let i = 0; i < length; i++) {
    password += ALPHABET[bytes[i] % ALPHABET.length]; // Ensures uniform randomness
  }

  return password;
}
