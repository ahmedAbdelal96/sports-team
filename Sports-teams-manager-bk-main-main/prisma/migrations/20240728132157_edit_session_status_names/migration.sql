/*
  Warnings:

  - The values [scheduled,completed,canceled] on the enum `SessionStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "SessionStatus_new" AS ENUM ('SCHEDULED', 'COMPLETED', 'CANCELED');
ALTER TABLE "TrainingSession" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "TrainingSession" ALTER COLUMN "status" TYPE "SessionStatus_new" USING ("status"::text::"SessionStatus_new");
ALTER TYPE "SessionStatus" RENAME TO "SessionStatus_old";
ALTER TYPE "SessionStatus_new" RENAME TO "SessionStatus";
DROP TYPE "SessionStatus_old";
ALTER TABLE "TrainingSession" ALTER COLUMN "status" SET DEFAULT 'SCHEDULED';
COMMIT;

-- AlterTable
ALTER TABLE "TrainingSession" ALTER COLUMN "status" SET DEFAULT 'SCHEDULED';
