-- AlterTable
ALTER TABLE "public"."MainUrl" ALTER COLUMN "clicks" DROP NOT NULL,
ALTER COLUMN "clicks" SET DEFAULT 0;
