/*
  Warnings:

  - You are about to drop the `WarningPenalty` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "WarningPenalty" DROP CONSTRAINT "WarningPenalty_administrativePersonId_fkey";

-- DropForeignKey
ALTER TABLE "WarningPenalty" DROP CONSTRAINT "WarningPenalty_playerId_fkey";

-- DropForeignKey
ALTER TABLE "WarningPenalty" DROP CONSTRAINT "WarningPenalty_supervisorId_fkey";

-- DropTable
DROP TABLE "WarningPenalty";

-- CreateTable
CREATE TABLE "Penalty" (
    "id" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "resolutionDate" TIMESTAMP(3) NOT NULL,
    "documents" TEXT[],
    "playerId" TEXT,
    "administrativePersonId" TEXT,
    "issuedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Penalty_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_playerId_fkey" FOREIGN KEY ("playerId") REFERENCES "Player"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_administrativePersonId_fkey" FOREIGN KEY ("administrativePersonId") REFERENCES "AdministrativePerson"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_issuedById_fkey" FOREIGN KEY ("issuedById") REFERENCES "Supervisor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
