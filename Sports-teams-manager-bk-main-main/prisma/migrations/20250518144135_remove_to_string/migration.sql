/*
  Warnings:

  - The `resultType` column on the `Match` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `matchLocation` column on the `Match` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Match" DROP COLUMN "resultType",
ADD COLUMN     "resultType" TEXT,
DROP COLUMN "matchLocation",
ADD COLUMN     "matchLocation" TEXT;
