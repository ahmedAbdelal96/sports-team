-- CreateEnum
CREATE TYPE "AvailabilityStatus" AS ENUM ('FREE', 'NOTFREE');

-- CreateEnum
CREATE TYPE "HealthStatus" AS ENUM ('ACTIVE', 'INJURED');

-- CreateEnum
CREATE TYPE "SuspensionStatus" AS ENUM ('SUSPENDED', 'NOTSUSPENDED');

-- AlterTable
ALTER TABLE "Player" ADD COLUMN     "availabilityStatus" "AvailabilityStatus" NOT NULL DEFAULT 'FREE',
ADD COLUMN     "healthStatus" "HealthStatus" NOT NULL DEFAULT 'ACTIVE',
ADD COLUMN     "suspensionStatus" "SuspensionStatus" NOT NULL DEFAULT 'NOTSUSPENDED';
