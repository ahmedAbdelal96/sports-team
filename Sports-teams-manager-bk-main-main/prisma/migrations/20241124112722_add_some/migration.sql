-- AlterTable
ALTER TABLE "notifications" ADD COLUMN     "eventDate" TIMESTAMP(3),
ADD COLUMN     "readOrNot" BOOLEAN NOT NULL DEFAULT false;
