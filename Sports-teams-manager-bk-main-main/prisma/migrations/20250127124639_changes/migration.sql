-- DropForeignKey
ALTER TABLE "Penalty" DROP CONSTRAINT "Penalty_issuedById_fkey";

-- AddForeignKey
ALTER TABLE "Penalty" ADD CONSTRAINT "Penalty_issuedById_fkey" FOREIGN KEY ("issuedById") REFERENCES "AdministrativePerson"("id") ON DELETE NO ACTION ON UPDATE CASCADE;
