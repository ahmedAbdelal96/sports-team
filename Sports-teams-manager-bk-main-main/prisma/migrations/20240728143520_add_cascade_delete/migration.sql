-- DropForeignKey
ALTER TABLE "Sport" DROP CONSTRAINT "Sport_clubId_fkey";

-- AddForeignKey
ALTER TABLE "Sport" ADD CONSTRAINT "Sport_clubId_fkey" FOREIGN KEY ("clubId") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;
