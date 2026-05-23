/*
  Warnings:

  - You are about to drop the column `hallName` on the `Penalty` table. All the data in the column will be lost.
  - Added the required column `playground` to the `Penalty` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Penalty" DROP COLUMN "hallName",
ADD COLUMN     "playground" TEXT NOT NULL;
