export class FirebaseTopic {
  constructor(
    public readonly title: string,
    public readonly body: string,
    public readonly topic: string,
    public readonly data?: string,
    public readonly readOrNot?: boolean,
    public readonly eventDate?: Date,
  ) {}
}
