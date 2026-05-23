/*
  Warnings:

  - You are about to drop the column `result` on the `Match` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Match" DROP COLUMN "result",
ADD COLUMN     "score" TEXT;
