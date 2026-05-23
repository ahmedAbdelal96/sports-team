/*
  Warnings:

  - You are about to drop the `HallOnSport` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "HallOnSport" DROP CONSTRAINT "HallOnSport_hallId_fkey";

-- DropForeignKey
ALTER TABLE "HallOnSport" DROP CONSTRAINT "HallOnSport_sportId_fkey";

-- DropTable
DROP TABLE "HallOnSport";

-- CreateTable
CREATE TABLE "_HallSports" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_HallSports_AB_unique" ON "_HallSports"("A", "B");

-- CreateIndex
CREATE INDEX "_HallSports_B_index" ON "_HallSports"("B");

-- AddForeignKey
ALTER TABLE "_HallSports" ADD CONSTRAINT "_HallSports_A_fkey" FOREIGN KEY ("A") REFERENCES "Hall"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_HallSports" ADD CONSTRAINT "_HallSports_B_fkey" FOREIGN KEY ("B") REFERENCES "Sport"("id") ON DELETE CASCADE ON UPDATE CASCADE;
