-- AlterTable
ALTER TABLE "Injury" ALTER COLUMN "injuryNumber" DROP NOT NULL;

-- AlterTable
ALTER TABLE "_Administratives" ADD CONSTRAINT "_Administratives_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "_Administratives_AB_unique";

-- AlterTable
ALTER TABLE "_MainPlayers" ADD CONSTRAINT "_MainPlayers_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "_MainPlayers_AB_unique";

-- AlterTable
ALTER TABLE "_SubPlayers" ADD CONSTRAINT "_SubPlayers_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "_SubPlayers_AB_unique";

-- AlterTable
ALTER TABLE "_clubs_sports" ADD CONSTRAINT "_clubs_sports_AB_pkey" PRIMARY KEY ("A", "B");

-- DropIndex
DROP INDEX "_clubs_sports_AB_unique";
