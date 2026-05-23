-- CreateTable
CREATE TABLE "_clubs_sports" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_clubs_sports_AB_unique" ON "_clubs_sports"("A", "B");

-- CreateIndex
CREATE INDEX "_clubs_sports_B_index" ON "_clubs_sports"("B");

-- AddForeignKey
ALTER TABLE "_clubs_sports" ADD CONSTRAINT "_clubs_sports_A_fkey" FOREIGN KEY ("A") REFERENCES "Club"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_clubs_sports" ADD CONSTRAINT "_clubs_sports_B_fkey" FOREIGN KEY ("B") REFERENCES "Sport"("id") ON DELETE CASCADE ON UPDATE CASCADE;
