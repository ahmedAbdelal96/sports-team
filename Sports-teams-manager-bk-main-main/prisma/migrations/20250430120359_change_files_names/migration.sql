/*
  Warnings:

  - You are about to drop the column `birthCertificateImage` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `civilNumberImage` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `loanContractImage` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `passportImage` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `userContractImage` on the `Profile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "birthCertificateImage",
DROP COLUMN "civilNumberImage",
DROP COLUMN "loanContractImage",
DROP COLUMN "passportImage",
DROP COLUMN "userContractImage",
ADD COLUMN     "birthCertificateFiles" TEXT[],
ADD COLUMN     "civilNumberFiles" TEXT[],
ADD COLUMN     "loanContractFiles" TEXT[],
ADD COLUMN     "passportFiles" TEXT[],
ADD COLUMN     "userContractFiles" TEXT[];
