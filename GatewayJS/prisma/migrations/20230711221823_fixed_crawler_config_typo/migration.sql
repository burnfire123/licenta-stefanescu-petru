/*
  Warnings:

  - You are about to drop the column `cralwerId` on the `CrawlerConfig` table. All the data in the column will be lost.
  - Added the required column `crawlerId` to the `CrawlerConfig` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "CrawlerConfig" DROP CONSTRAINT "CrawlerConfig_cralwerId_fkey";

-- AlterTable
ALTER TABLE "CrawlerConfig" DROP COLUMN "cralwerId",
ADD COLUMN     "crawlerId" TEXT NOT NULL;

-- AddForeignKey
ALTER TABLE "CrawlerConfig" ADD CONSTRAINT "CrawlerConfig_crawlerId_fkey" FOREIGN KEY ("crawlerId") REFERENCES "Crawler"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
