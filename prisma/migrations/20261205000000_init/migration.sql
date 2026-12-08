CREATE TYPE "PurchaseType" AS ENUM ('SHAREHOLDER', 'INSTALLMENT');
CREATE TYPE "LeadStatus" AS ENUM ('PENDING', 'CONTACTED', 'VERIFIED', 'CLOSED');

CREATE TABLE "Vehicle" (
  "id" TEXT NOT NULL, "slug" TEXT NOT NULL, "name" TEXT NOT NULL, "edition" TEXT NOT NULL,
  "description" TEXT NOT NULL, "price" INTEGER NOT NULL, "deposit" INTEGER NOT NULL, "image" TEXT NOT NULL,
  "sortOrder" INTEGER NOT NULL DEFAULT 0, "active" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Vehicle_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Wallet" (
  "id" TEXT NOT NULL, "network" TEXT NOT NULL, "address" TEXT NOT NULL, "asset" TEXT NOT NULL,
  "updatedAt" TIMESTAMP(3) NOT NULL, CONSTRAINT "Wallet_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Lead" (
  "id" TEXT NOT NULL, "firstName" TEXT NOT NULL, "lastName" TEXT NOT NULL, "email" TEXT NOT NULL,
  "phone" TEXT NOT NULL, "country" TEXT NOT NULL, "vehicleSlug" TEXT NOT NULL, "purchaseType" "PurchaseType" NOT NULL,
  "deposit" INTEGER NOT NULL, "status" "LeadStatus" NOT NULL DEFAULT 'PENDING', "referrer" TEXT,
  "source" TEXT, "medium" TEXT, "campaign" TEXT, "countryCode" TEXT, "userAgent" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Lead_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "Visit" (
  "id" TEXT NOT NULL, "path" TEXT NOT NULL, "referrer" TEXT, "source" TEXT, "medium" TEXT, "campaign" TEXT,
  "countryCode" TEXT, "userAgent" TEXT, "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "Visit_pkey" PRIMARY KEY ("id")
);
CREATE TABLE "SiteSetting" (
  "key" TEXT NOT NULL, "value" TEXT NOT NULL, "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "SiteSetting_pkey" PRIMARY KEY ("key")
);

CREATE UNIQUE INDEX "Vehicle_slug_key" ON "Vehicle"("slug");
CREATE UNIQUE INDEX "Wallet_network_key" ON "Wallet"("network");
CREATE INDEX "Lead_createdAt_idx" ON "Lead"("createdAt");
CREATE INDEX "Lead_email_idx" ON "Lead"("email");
CREATE INDEX "Lead_vehicleSlug_idx" ON "Lead"("vehicleSlug");
CREATE INDEX "Visit_createdAt_idx" ON "Visit"("createdAt");
CREATE INDEX "Visit_source_idx" ON "Visit"("source");
