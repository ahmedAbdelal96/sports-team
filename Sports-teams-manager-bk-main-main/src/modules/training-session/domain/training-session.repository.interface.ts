import { CurrentUser } from 'src/types/current-user.interface';
import { TrainingSession } from './training-session.entity';

export interface ITrainingSessionRepository {
  create(trainingSession: TrainingSession): Promise<TrainingSession>;
  update(
    id: string,
    trainingSession: Partial<TrainingSession>,
  ): Promise<TrainingSession>;
  findAll(
    query: any,
    currentUser: CurrentUser,
  ): Promise<{
    data: TrainingSession[];
    pageCount: number;
  }>;
  findById(id: string): Promise<TrainingSession | null>;
  findByIds(ids: string[]): Promise<TrainingSession[]>;
  delete(id: string): Promise<void>;
  deleteByIds(ids: string[]): Promise<void>;
}

export const TRAINING_SESSION_REPOSITORY = Symbol('ITrainingSessionRepository');
