/*
  Warnings:

  - You are about to drop the `crime` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `detention` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `reporting` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[badgeNumber]` on the table `officers` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `badgeNumber` to the `officers` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "crime" DROP CONSTRAINT "crime_case_id_fkey";

-- DropForeignKey
ALTER TABLE "crime" DROP CONSTRAINT "crime_officer_id_fkey";

-- DropForeignKey
ALTER TABLE "crime" DROP CONSTRAINT "crime_reporting_id_fkey";

-- DropForeignKey
ALTER TABLE "detention" DROP CONSTRAINT "detention_case_id_fkey";

-- DropForeignKey
ALTER TABLE "detention" DROP CONSTRAINT "detention_reporting_id_fkey";

-- DropForeignKey
ALTER TABLE "reporting" DROP CONSTRAINT "reporting_case_id_fkey";

-- AlterTable
ALTER TABLE "cases" ADD COLUMN     "address" TEXT,
ADD COLUMN     "closed_at" TIMESTAMP(3),
ADD COLUMN     "evidence" TEXT,
ADD COLUMN     "gender" TEXT,
ADD COLUMN     "id_number" TEXT,
ADD COLUMN     "location" TEXT,
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "phone" TEXT;

-- AlterTable
ALTER TABLE "officers" ADD COLUMN     "badgeNumber" TEXT NOT NULL,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "phone" TEXT;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "phone" TEXT;

-- DropTable
DROP TABLE "crime";

-- DropTable
DROP TABLE "detention";

-- DropTable
DROP TABLE "reporting";

-- CreateTable
CREATE TABLE "crimes" (
    "id" SERIAL NOT NULL,
    "crime_type" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "crime_date" TIMESTAMP(3) NOT NULL,
    "reported_at" TIMESTAMP(3) NOT NULL,
    "full_name" TEXT NOT NULL,
    "age" INTEGER,
    "gender" TEXT,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,
    "case_id" INTEGER NOT NULL,
    "officer_id" INTEGER NOT NULL,
    "reporting_id" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "crimes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "detentions" (
    "id" SERIAL NOT NULL,
    "detention_number" TEXT,
    "full_name" TEXT NOT NULL,
    "mothers_name" TEXT NOT NULL,
    "fathers_name" TEXT,
    "age" INTEGER NOT NULL,
    "gender" TEXT,
    "id_number" TEXT,
    "address" TEXT,
    "arrested_day" TIMESTAMP(3) NOT NULL,
    "release_day" TIMESTAMP(3),
    "detention_reason" TEXT NOT NULL,
    "detention_location" TEXT NOT NULL,
    "cell_number" TEXT,
    "description" TEXT NOT NULL,
    "medical_condition" TEXT,
    "lawyer_name" TEXT,
    "lawyer_contact" TEXT,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,
    "case_id" INTEGER NOT NULL,
    "reporting_id" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "detentions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Report" (
    "id" SERIAL NOT NULL,
    "report_number" TEXT,
    "title" TEXT NOT NULL,
    "details" TEXT NOT NULL,
    "is_deleted" BOOLEAN NOT NULL DEFAULT false,
    "report_type" TEXT NOT NULL DEFAULT 'INCIDENT',
    "full_name" TEXT NOT NULL,
    "reporter_type" TEXT NOT NULL,
    "case_id" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Report_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Report_report_number_key" ON "Report"("report_number");

-- CreateIndex
CREATE UNIQUE INDEX "officers_badgeNumber_key" ON "officers"("badgeNumber");

-- AddForeignKey
ALTER TABLE "crimes" ADD CONSTRAINT "crimes_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "cases"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crimes" ADD CONSTRAINT "crimes_officer_id_fkey" FOREIGN KEY ("officer_id") REFERENCES "officers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "crimes" ADD CONSTRAINT "crimes_reporting_id_fkey" FOREIGN KEY ("reporting_id") REFERENCES "Report"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detentions" ADD CONSTRAINT "detentions_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "cases"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "detentions" ADD CONSTRAINT "detentions_reporting_id_fkey" FOREIGN KEY ("reporting_id") REFERENCES "Report"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Report" ADD CONSTRAINT "Report_case_id_fkey" FOREIGN KEY ("case_id") REFERENCES "cases"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
