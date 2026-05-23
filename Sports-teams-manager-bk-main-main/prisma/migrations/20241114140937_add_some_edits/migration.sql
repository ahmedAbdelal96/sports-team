-- CreateEnum
CREATE TYPE "PlayerStatus" AS ENUM ('AMATEUR', 'PROFESSIONAL', 'LOAN');

-- CreateEnum
CREATE TYPE "leftOrRight" AS ENUM ('LEFT', 'RIGHT');

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "birthCertificateImage" TEXT,
ADD COLUMN     "birthLocation" TEXT,
ADD COLUMN     "civilNumberExpireDate" TIMESTAMP(3),
ADD COLUMN     "civilNumberImage" TEXT,
ADD COLUMN     "clubJoinDate" TIMESTAMP(3),
ADD COLUMN     "contractEndDate" TIMESTAMP(3),
ADD COLUMN     "contractImage" TEXT,
ADD COLUMN     "contractReceiptAmount" DOUBLE PRECISION,
ADD COLUMN     "contractStartDate" TIMESTAMP(3),
ADD COLUMN     "leftOrRight" "leftOrRight",
ADD COLUMN     "loanContractImage" TEXT,
ADD COLUMN     "loanEndDate" TIMESTAMP(3),
ADD COLUMN     "loanStartDate" TIMESTAMP(3),
ADD COLUMN     "loanedFromClub" TEXT,
ADD COLUMN     "loanedToClub" TEXT,
ADD COLUMN     "passportImage" TEXT,
ADD COLUMN     "passportNumberExpireDate" TIMESTAMP(3),
ADD COLUMN     "passportNumberStartDate" TIMESTAMP(3),
ADD COLUMN     "playerStatus" "PlayerStatus",
ADD COLUMN     "position" TEXT,
ADD COLUMN     "previousClub" TEXT,
ADD COLUMN     "tall" DOUBLE PRECISION,
ADD COLUMN     "tshirtNumber" INTEGER,
ADD COLUMN     "weight" DOUBLE PRECISION;

-- CreateTable
CREATE TABLE "Certificates" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "details" TEXT,
    "attachments" TEXT[],
    "userId" TEXT NOT NULL,

    CONSTRAINT "Certificates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Due" (
    "id" TEXT NOT NULL,
    "totalDues" DOUBLE PRECISION NOT NULL,
    "AmountRecieved" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Due_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DuePayment" (
    "id" TEXT NOT NULL,
    "number" INTEGER NOT NULL,
    "paymentDate" TIMESTAMP(3) NOT NULL,
    "dueId" TEXT NOT NULL,
    "attachments" TEXT[],

    CONSTRAINT "DuePayment_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Certificates" ADD CONSTRAINT "Certificates_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DuePayment" ADD CONSTRAINT "DuePayment_dueId_fkey" FOREIGN KEY ("dueId") REFERENCES "Due"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
