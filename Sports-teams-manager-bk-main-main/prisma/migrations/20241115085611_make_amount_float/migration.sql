/*
  Warnings:

  - Changed the type of `amountRecieved` on the `Contract` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Contract" DROP COLUMN "amountRecieved",
ADD COLUMN     "amountRecieved" DOUBLE PRECISION NOT NULL;
