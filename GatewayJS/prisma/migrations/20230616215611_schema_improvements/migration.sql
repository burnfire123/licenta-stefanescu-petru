/*
  Warnings:

  - Changed the type of `type` on the `ContentFilterRule` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `matchAction` on the `ContentFilterRule` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `type` on the `Crawler` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "CrawlerType" AS ENUM ('programatic', 'robots_file', 'visual', 'manual');

-- CreateEnum
CREATE TYPE "ContentFilterRuleType" AS ENUM ('exact', 'regex');

-- CreateEnum
CREATE TYPE "ContentFilterRuleMatchAction" AS ENUM ('delete', 'reject');

-- AlterTable
ALTER TABLE "ContentFilterRule" DROP COLUMN "type",
ADD COLUMN     "type" "ContentFilterRuleType" NOT NULL,
DROP COLUMN "matchAction",
ADD COLUMN     "matchAction" "ContentFilterRuleMatchAction" NOT NULL;

-- AlterTable
ALTER TABLE "Crawler" DROP COLUMN "type",
ADD COLUMN     "type" "CrawlerType" NOT NULL;

-- AlterTable
ALTER TABLE "UserPassword" ALTER COLUMN "active" SET DEFAULT true;

-- AlterTable
ALTER TABLE "UserRole" ALTER COLUMN "active" SET DEFAULT true;
