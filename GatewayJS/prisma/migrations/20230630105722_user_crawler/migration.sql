/*
  Warnings:

  - Added the required column `userId` to the `Crawler` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Crawler" ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "userId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "Crawler" ADD CONSTRAINT "Crawler_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
