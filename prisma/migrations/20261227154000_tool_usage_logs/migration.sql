-- CreateEnum
CREATE TYPE "ToolUsageEvent" AS ENUM ('VIEW', 'USE');

-- CreateTable
CREATE TABLE "tool_usage_logs" (
    "id" TEXT NOT NULL,
    "toolSlug" TEXT NOT NULL,
    "toolCategory" TEXT NOT NULL,
    "eventType" "ToolUsageEvent" NOT NULL DEFAULT 'VIEW',
    "userId" TEXT,
    "visitorId" TEXT NOT NULL,
    "ip" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tool_usage_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "tool_usage_logs_toolSlug_createdAt_idx" ON "tool_usage_logs"("toolSlug", "createdAt");

-- CreateIndex
CREATE INDEX "tool_usage_logs_toolCategory_createdAt_idx" ON "tool_usage_logs"("toolCategory", "createdAt");

-- CreateIndex
CREATE INDEX "tool_usage_logs_userId_createdAt_idx" ON "tool_usage_logs"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "tool_usage_logs_visitorId_createdAt_idx" ON "tool_usage_logs"("visitorId", "createdAt");

-- CreateIndex
CREATE INDEX "tool_usage_logs_createdAt_idx" ON "tool_usage_logs"("createdAt");

-- AddForeignKey
ALTER TABLE "tool_usage_logs" ADD CONSTRAINT "tool_usage_logs_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;
