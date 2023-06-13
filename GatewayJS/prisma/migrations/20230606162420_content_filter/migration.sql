-- CreateTable
CREATE TABLE "ContentFilterRule" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "type" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "matchAction" TEXT NOT NULL,

    CONSTRAINT "ContentFilterRule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RejectedContent" (
    "id" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "articleId" TEXT NOT NULL,
    "rejectionRuleId" TEXT,

    CONSTRAINT "RejectedContent_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "RejectedContent" ADD CONSTRAINT "RejectedContent_articleId_fkey" FOREIGN KEY ("articleId") REFERENCES "Article"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RejectedContent" ADD CONSTRAINT "RejectedContent_rejectionRuleId_fkey" FOREIGN KEY ("rejectionRuleId") REFERENCES "ContentFilterRule"("id") ON DELETE SET NULL ON UPDATE SET NULL;
