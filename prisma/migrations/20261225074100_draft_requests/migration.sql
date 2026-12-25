-- CreateTable
CREATE TABLE "draft_request" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "draft_request_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "draft_request_userId_createdAt_idx" ON "draft_request"("userId", "createdAt");

-- AddForeignKey
ALTER TABLE "draft_request" ADD CONSTRAINT "draft_request_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
