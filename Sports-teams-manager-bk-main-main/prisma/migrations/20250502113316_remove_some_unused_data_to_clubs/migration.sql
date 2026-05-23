/*
  Warnings:

  - You are about to drop the column `clubId` on the `Contract` table. All the data in the column will be lost.
  - You are about to drop the column `clubId` on the `FitnessSchedule` table. All the data in the column will be lost.
  - You are about to drop the column `clubId` on the `Injury` table. All the data in the column will be lost.
  - You are about to drop the column `clubId` on the `Penalty` table. All the data in the column will be lost.
  - You are about to drop the column `clubId` on the `User` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Contract" DROP CONSTRAINT "Contract_clubId_fkey";

-- DropForeignKey
ALTER TABLE "FitnessSchedule" DROP CONSTRAINT "FitnessSchedule_clubId_fkey";

-- DropForeignKey
ALTER TABLE "Injury" DROP CONSTRAINT "Injury_clubId_fkey";

-- DropForeignKey
ALTER TABLE "Penalty" DROP CONSTRAINT "Penalty_clubId_fkey";

-- DropForeignKey
ALTER TABLE "User" DROP CONSTRAINT "User_clubId_fkey";

-- DropIndex
DROP INDEX "User_clubId_idx";

-- AlterTable
ALTER TABLE "Contract" DROP COLUMN "clubId";

-- AlterTable
ALTER TABLE "FitnessSchedule" DROP COLUMN "clubId";

-- AlterTable
ALTER TABLE "Injury" DROP COLUMN "clubId";

-- AlterTable
ALTER TABLE "Penalty" DROP COLUMN "clubId";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "clubId";
