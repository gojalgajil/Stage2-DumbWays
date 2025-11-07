/*
  Warnings:

  - Made the column `role` on table `Supplier` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Supplier" ALTER COLUMN "role" SET NOT NULL;
