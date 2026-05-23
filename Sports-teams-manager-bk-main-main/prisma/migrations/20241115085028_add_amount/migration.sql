/*
  Warnings:

  - Added the required column `amount` to the `ContractPayment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "ContractPayment" ADD COLUMN     "amount" DOUBLE PRECISION NOT NULL;
