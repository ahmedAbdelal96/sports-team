export class FirebaseDevice {
  constructor(
    public readonly title: string,
    public readonly body: string,
    public readonly FCMToken: string,
    public readonly data?: string,
    public readonly readOrNot?: boolean,
    public readonly eventDate?: Date,
  ) {}
}
