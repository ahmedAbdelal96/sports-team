import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AttendanceModule } from './modules/attendance/attendance.module';
import { AuthModule } from './modules/auth/auth.module';
import { CampModule } from './modules/camp/camp.module';
import { CertificatesModule } from './modules/certificates/certificates.module';
import { ClubModule } from './modules/club/club.module';
import { ContractsModule } from './modules/contracts/contracts.module';
import { DatabaseModule } from './modules/database/database.module';
import { FitnessScheduleModule } from './modules/fitness-schedule/fitness-schedule.module';
import { HallModule } from './modules/hall/hall.module';
import { InjuryModule } from './modules/injury/injury.module';
import { LeagueModule } from './modules/league/league.module';
import { MatchModule } from './modules/match/match.module';
import { NotificationModule } from './modules/notification/notification.module';
import { PenaltyModule } from './modules/penalty/penalty.module';
import { ProfileModule } from './modules/profile/profile.module';
import { RegulationsAndLawsModule } from './modules/regulations-laws/regulations.module';
import { AuthorityModule } from './modules/roles & permissions/authority.module';
import { SeasonModule } from './modules/season/season.module';
import { SportModule } from './modules/sport/sport.module';
import { StorageModule } from './modules/storage/storage.module';
import { TeamModule } from './modules/team/team.module';
import { TimeTableModule } from './modules/time-table/time-table.module';
import { TrainingSessionModule } from './modules/training-session/training-session.module';
import { UserModule } from './modules/user/user.module';
import { SharedModule } from './shared/shared.module';
@Module({
  imports: [
    CacheModule.register({ ttl: 86400, max: 100, isGlobal: true }),
    DatabaseModule,
    SharedModule,
    AuthModule,
    StorageModule,
    NotificationModule,
    UserModule,
    ProfileModule,
    AuthorityModule,
    SeasonModule,
    SportModule,
    ClubModule,
    TeamModule,
    HallModule,
    PenaltyModule,
    InjuryModule,
    TimeTableModule,
    CampModule,
    TrainingSessionModule,
    RegulationsAndLawsModule,
    LeagueModule,
    MatchModule,
    FitnessScheduleModule,
    CertificatesModule,
    ContractsModule,
    AttendanceModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
