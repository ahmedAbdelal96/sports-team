/*
  Warnings:

  - You are about to drop the column `PassportNumber` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[passportNumber]` on the table `User` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "User_PassportNumber_key";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "PassportNumber",
ADD COLUMN     "passportNumber" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "User_passportNumber_key" ON "User"("passportNumber");
