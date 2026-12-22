/*
  Warnings:

  - You are about to drop the `voice_pair` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "voice_pair" DROP CONSTRAINT "voice_pair_userId_fkey";

-- DropTable
DROP TABLE "voice_pair";

-- CreateTable
CREATE TABLE "voice_set" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "voices" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "voice_set_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "voice_set_userId_idx" ON "voice_set"("userId");

-- AddForeignKey
ALTER TABLE "voice_set" ADD CONSTRAINT "voice_set_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
