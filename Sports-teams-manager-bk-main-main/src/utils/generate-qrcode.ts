import * as crypto from 'crypto';

export async function generateQRCode(): Promise<string> {
  // Generate a random 15-byte string
  return crypto.randomBytes(15).toString('hex');
}
