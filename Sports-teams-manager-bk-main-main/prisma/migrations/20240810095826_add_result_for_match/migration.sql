-- CreateEnum
CREATE TYPE "ResultType" AS ENUM ('WIN', 'LOSE', 'DRAW');

-- AlterTable
ALTER TABLE "Match" ADD COLUMN     "result" TEXT,
ADD COLUMN     "resultType" "ResultType";
