/*
  Warnings:

  - You are about to drop the `VerifyEmailToken` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "VerifyEmailToken" DROP CONSTRAINT "VerifyEmailToken_userId_fkey";

-- DropTable
DROP TABLE "VerifyEmailToken";
