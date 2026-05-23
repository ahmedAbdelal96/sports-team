-- DropForeignKey
ALTER TABLE "HallOnSport" DROP CONSTRAINT "HallOnSport_hallId_fkey";

-- DropForeignKey
ALTER TABLE "HallOnSport" DROP CONSTRAINT "HallOnSport_sportId_fkey";

-- AlterTable
ALTER TABLE "Hall" ADD COLUMN     "images" TEXT[],
ALTER COLUMN "location" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "HallOnSport" ADD CONSTRAINT "HallOnSport_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "Sport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HallOnSport" ADD CONSTRAINT "HallOnSport_hallId_fkey" FOREIGN KEY ("hallId") REFERENCES "Hall"("id") ON DELETE CASCADE ON UPDATE CASCADE;
