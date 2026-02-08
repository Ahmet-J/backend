/*
  Warnings:

  - A unique constraint covering the columns `[mothers_name]` on the table `detention` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "detention_mothers_name_key" ON "detention"("mothers_name");
