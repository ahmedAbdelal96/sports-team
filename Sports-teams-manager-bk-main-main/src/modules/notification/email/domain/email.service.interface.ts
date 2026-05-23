export interface IEmailService {
  sendSignUpEmail(to: string, tempPassword: string): Promise<void>;
  sendForgotPasswordEmail(
    to: string,
    resetToken: string,
    userId: string,
  ): Promise<void>;
}

export const EMAIL_SERVICE = Symbol('IEmailService');
