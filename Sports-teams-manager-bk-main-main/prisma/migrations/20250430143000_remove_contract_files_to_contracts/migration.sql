/*
  Warnings:

  - You are about to drop the column `userContractFiles` on the `Profile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Contract" ADD COLUMN     "contractFiles" TEXT[];

-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "userContractFiles";
