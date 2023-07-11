-- CreateTable
CREATE TABLE "CrawlerConfig" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "cralwerId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CrawlerConfig_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "CrawlerConfig" ADD CONSTRAINT "CrawlerConfig_cralwerId_fkey" FOREIGN KEY ("cralwerId") REFERENCES "Crawler"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
