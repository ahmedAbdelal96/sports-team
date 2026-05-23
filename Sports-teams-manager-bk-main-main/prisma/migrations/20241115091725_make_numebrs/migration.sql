/*
  Warnings:

  - Changed the type of `totalDues` on the `Contract` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Contract" DROP COLUMN "totalDues",
ADD COLUMN     "totalDues" DOUBLE PRECISION NOT NULL;
