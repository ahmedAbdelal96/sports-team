/*
  Warnings:

  - You are about to drop the column `userContract` on the `Profile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "userContract",
ADD COLUMN     "userContractImage" TEXT[];
