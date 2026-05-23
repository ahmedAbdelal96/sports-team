/*
  Warnings:

  - The `birthCertificateImage` column on the `User` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `civilNumberImage` column on the `User` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `loanContractImage` column on the `User` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `passportImage` column on the `User` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "birthCertificateImage",
ADD COLUMN     "birthCertificateImage" TEXT[],
DROP COLUMN "civilNumberImage",
ADD COLUMN     "civilNumberImage" TEXT[],
DROP COLUMN "loanContractImage",
ADD COLUMN     "loanContractImage" TEXT[],
DROP COLUMN "passportImage",
ADD COLUMN     "passportImage" TEXT[];
