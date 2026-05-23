import { CurrentUser } from 'src/types/current-user.interface';
import { Team } from './team.entity';

export interface ITeamRepository {
  create(team: Team): Promise<Team>;
  update(id: string, team: Partial<Team>): Promise<Team>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: Team[];
    pageCount: number;
  }>;
  findById(id: string): Promise<Team | null>;
  findByName(name: string, clubId: string): Promise<Team | null>;
  findByIds(ids: string[]): Promise<Team[]>;
  canDeleteTeam(id: string): Promise<boolean>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteTeamLogo(id: string): Promise<void>;
}

export const TEAM_REPOSITORY = Symbol('ITeamRepository');
