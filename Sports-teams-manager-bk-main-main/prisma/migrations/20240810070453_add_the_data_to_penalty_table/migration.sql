/*
  Warnings:

  - You are about to drop the column `description` on the `Penalty` table. All the data in the column will be lost.
  - Added the required column `hallName` to the `Penalty` table without a default value. This is not possible if the table is not empty.
  - Added the required column `penaltyNumber` to the `Penalty` table without a default value. This is not possible if the table is not empty.
  - Added the required column `reason` to the `Penalty` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Penalty" DROP COLUMN "description",
ADD COLUMN     "fromDate" TIMESTAMP(3),
ADD COLUMN     "hallName" TEXT NOT NULL,
ADD COLUMN     "penaltyNumber" TEXT NOT NULL,
ADD COLUMN     "reason" TEXT NOT NULL,
ADD COLUMN     "toDate" TIMESTAMP(3);
