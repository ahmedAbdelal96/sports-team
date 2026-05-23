import { CurrentUser } from 'src/types/current-user.interface';
import { FitnessSchedule } from './fitness-schedule.entity';

export interface IFitnessScheduleRepository {
  create(fitnessSchedule: FitnessSchedule): Promise<FitnessSchedule>;
  update(
    id: string,
    fitnessSchedule: Partial<FitnessSchedule>,
  ): Promise<FitnessSchedule>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: FitnessSchedule[];
    pageCount: number;
    activeSchedules: number;
    completedSchedules: number;
    upcomingSchedules: number;
    uniqueUsers: number;
  }>;
  findById(id: string): Promise<FitnessSchedule | null>;
  findByIds(ids: string[]): Promise<FitnessSchedule[]>;
  findByUserId(userId: string): Promise<FitnessSchedule[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
  deleteFitnessScheduleDocuments(
    id: string,
    documents: string[],
  ): Promise<void>;
}

export const FITNESS_SCHEDULE_REPOSITORY = Symbol('IFitnessScheduleRepository');
