/*
  Warnings:

  - You are about to drop the column `teamId` on the `Role` table. All the data in the column will be lost.
  - You are about to drop the `_RoleToTeam` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[name]` on the table `Role` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "_RoleToTeam" DROP CONSTRAINT "_RoleToTeam_A_fkey";

-- DropForeignKey
ALTER TABLE "_RoleToTeam" DROP CONSTRAINT "_RoleToTeam_B_fkey";

-- DropIndex
DROP INDEX "Role_teamId_name_key";

-- AlterTable
ALTER TABLE "Role" DROP COLUMN "teamId";

-- DropTable
DROP TABLE "_RoleToTeam";

-- CreateIndex
CREATE UNIQUE INDEX "Role_name_key" ON "Role"("name");
