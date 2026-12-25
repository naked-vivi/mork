-- AlterTable
ALTER TABLE "testimonial" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "userId" TEXT;

-- AlterTable
ALTER TABLE "user_settings" ADD COLUMN     "feedbackPromptDismissedAt" TIMESTAMP(3);

-- CreateIndex
CREATE UNIQUE INDEX "testimonial_userId_key" ON "testimonial"("userId");

-- AddForeignKey
ALTER TABLE "testimonial" ADD CONSTRAINT "testimonial_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;

