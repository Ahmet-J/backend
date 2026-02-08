/*
  Warnings:

  - A unique constraint covering the columns `[full_name]` on the table `detention` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "detention" DROP CONSTRAINT "detention_reporting_id_fkey";

-- AlterTable
ALTER TABLE "detention" ALTER COLUMN "reporting_id" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "detention_full_name_key" ON "detention"("full_name");

-- AddForeignKey
ALTER TABLE "detention" ADD CONSTRAINT "detention_reporting_id_fkey" FOREIGN KEY ("reporting_id") REFERENCES "reporting"("id") ON DELETE SET NULL ON UPDATE CASCADE;
