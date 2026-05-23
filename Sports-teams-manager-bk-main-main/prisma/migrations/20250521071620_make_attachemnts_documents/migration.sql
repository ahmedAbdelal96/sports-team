/*
  Warnings:

  - You are about to drop the column `attachments` on the `Certificates` table. All the data in the column will be lost.
  - You are about to drop the column `contractFiles` on the `Contract` table. All the data in the column will be lost.
  - You are about to drop the column `attachments` on the `ContractPayment` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Certificates" DROP COLUMN "attachments",
ADD COLUMN     "documents" TEXT[];

-- AlterTable
ALTER TABLE "Contract" DROP COLUMN "contractFiles",
ADD COLUMN     "documents" TEXT[];

-- AlterTable
ALTER TABLE "ContractPayment" DROP COLUMN "attachments",
ADD COLUMN     "documents" TEXT[];
