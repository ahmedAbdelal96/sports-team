-- CreateTable
CREATE TABLE "RegulationsAndLaws" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "documents" TEXT[],
    "sportId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "RegulationsAndLaws_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "RegulationsAndLaws" ADD CONSTRAINT "RegulationsAndLaws_sportId_fkey" FOREIGN KEY ("sportId") REFERENCES "Sport"("id") ON DELETE CASCADE ON UPDATE CASCADE;
