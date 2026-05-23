/*
  Warnings:

  - Added the required column `dateOfReceipt` to the `ContractPayment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ContractPayment" ADD COLUMN     "dateOfReceipt" TIMESTAMP(3) NOT NULL;
