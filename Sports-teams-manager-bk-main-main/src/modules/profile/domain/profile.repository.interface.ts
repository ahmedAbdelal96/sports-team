import { Profile } from './profile.entity';

export interface IProfileRepository {
  update(id: string, profile: Partial<Profile>): Promise<Profile>;
  findById(id: string): Promise<Profile | null>;
  findByUserId(userId: string): Promise<Profile | null>;
  findByIds(ids: string[]): Promise<Profile[]>;
  deleteAttachment(id: string, partialProfile: Profile): Promise<Profile>;
}

export const PROFILE_REPOSITORY = Symbol('IProfileRepository');
