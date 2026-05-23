/*
  Warnings:

  - You are about to drop the column `contractEndDate` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `contractImage` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `contractReceiptAmount` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `contractStartDate` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Player" ALTER COLUMN "availabilityStatus" SET DEFAULT 'NOTFREE';

-- AlterTable
ALTER TABLE "User" DROP COLUMN "contractEndDate",
DROP COLUMN "contractImage",
DROP COLUMN "contractReceiptAmount",
DROP COLUMN "contractStartDate";
