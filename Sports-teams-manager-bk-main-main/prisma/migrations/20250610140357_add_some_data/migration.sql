-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "dateLoanedFromClub" TIMESTAMP(3),
ADD COLUMN     "dateLoanedToClub" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "_mainPlayers" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_mainPlayers_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_subPlayers" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_subPlayers_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_administratives" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_administratives_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_mainPlayers_B_index" ON "_mainPlayers"("B");

-- CreateIndex
CREATE INDEX "_subPlayers_B_index" ON "_subPlayers"("B");

-- CreateIndex
CREATE INDEX "_administratives_B_index" ON "_administratives"("B");

-- AddForeignKey
ALTER TABLE "_mainPlayers" ADD CONSTRAINT "_mainPlayers_A_fkey" FOREIGN KEY ("A") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_mainPlayers" ADD CONSTRAINT "_mainPlayers_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_subPlayers" ADD CONSTRAINT "_subPlayers_A_fkey" FOREIGN KEY ("A") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_subPlayers" ADD CONSTRAINT "_subPlayers_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_administratives" ADD CONSTRAINT "_administratives_A_fkey" FOREIGN KEY ("A") REFERENCES "Match"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_administratives" ADD CONSTRAINT "_administratives_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
