-- AlterTable
ALTER TABLE "User" ADD COLUMN     "emailverified" TIMESTAMP(3),
ADD COLUMN     "tempPassword" BOOLEAN NOT NULL DEFAULT false;
