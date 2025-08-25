-- CreateTable
CREATE TABLE "public"."MainUrl" (
    "id" SERIAL NOT NULL,
    "shortUrl" TEXT NOT NULL,
    "longUrl" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "clicks" INTEGER NOT NULL,

    CONSTRAINT "MainUrl_pkey" PRIMARY KEY ("id")
);
