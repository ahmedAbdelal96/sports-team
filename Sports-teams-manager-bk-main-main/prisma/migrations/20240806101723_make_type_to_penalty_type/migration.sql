/*
  Warnings:

  - You are about to drop the column `type` on the `Penalty` table. All the data in the column will be lost.
  - Added the required column `penaltyType` to the `Penalty` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Penalty" DROP COLUMN "type",
ADD COLUMN     "penaltyType" "PenaltyType" NOT NULL;
