-- CreateTable
CREATE TABLE "IntakeFile" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "storagePath" TEXT NOT NULL,
    "sha256" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "sizeBytes" INTEGER NOT NULL,
    "originalName" TEXT NOT NULL,
    "isSample" BOOLEAN NOT NULL DEFAULT false,
    "deletedAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "IntakeInvoice" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "status" TEXT NOT NULL DEFAULT 'uploaded',
    "supplierName" TEXT,
    "supplierAbn" TEXT,
    "invoiceNumber" TEXT,
    "invoiceDate" DATETIME,
    "dueDate" DATETIME,
    "currency" TEXT DEFAULT 'AUD',
    "lineItems" TEXT NOT NULL DEFAULT '[]',
    "subtotal" REAL,
    "gstAmount" REAL,
    "total" REAL,
    "notes" TEXT,
    "fieldConfidence" TEXT NOT NULL DEFAULT '{}',
    "flags" TEXT NOT NULL DEFAULT '[]',
    "fileId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "IntakeInvoice_fileId_fkey" FOREIGN KEY ("fileId") REFERENCES "IntakeFile" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "IntakeExportBatch" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "rowCount" INTEGER NOT NULL
);

-- CreateTable
CREATE TABLE "IntakeInvoiceExport" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "invoiceId" TEXT NOT NULL,
    "batchId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "IntakeInvoiceExport_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "IntakeInvoice" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "IntakeInvoiceExport_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "IntakeExportBatch" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "IntakeAuditLog" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "invoiceId" TEXT,
    "actor" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "field" TEXT,
    "oldValue" TEXT,
    "newValue" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "IntakeAuditLog_invoiceId_fkey" FOREIGN KEY ("invoiceId") REFERENCES "IntakeInvoice" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "IntakeSetting" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT DEFAULT 1,
    "defaultAccountCode" TEXT NOT NULL DEFAULT '400',
    "defaultTaxType" TEXT NOT NULL DEFAULT 'GST on Expenses',
    "gstRate" REAL NOT NULL DEFAULT 0.1,
    "confidenceThreshold" REAL NOT NULL DEFAULT 0.8,
    "csvPreset" TEXT NOT NULL DEFAULT 'generic',
    "csvDateFormat" TEXT NOT NULL DEFAULT 'YYYY-MM-DD',
    "csvColumnMap" TEXT NOT NULL DEFAULT '{}',
    "retentionDays" INTEGER NOT NULL DEFAULT 90
);

-- CreateIndex
CREATE UNIQUE INDEX "IntakeFile_sha256_key" ON "IntakeFile"("sha256");

-- CreateIndex
CREATE INDEX "IntakeInvoice_status_idx" ON "IntakeInvoice"("status");

-- CreateIndex
CREATE INDEX "IntakeInvoice_supplierName_invoiceNumber_idx" ON "IntakeInvoice"("supplierName", "invoiceNumber");

-- CreateIndex
CREATE INDEX "IntakeInvoice_invoiceDate_idx" ON "IntakeInvoice"("invoiceDate");

-- CreateIndex
CREATE INDEX "IntakeInvoiceExport_invoiceId_idx" ON "IntakeInvoiceExport"("invoiceId");

-- CreateIndex
CREATE INDEX "IntakeInvoiceExport_batchId_idx" ON "IntakeInvoiceExport"("batchId");

-- CreateIndex
CREATE INDEX "IntakeAuditLog_invoiceId_idx" ON "IntakeAuditLog"("invoiceId");

-- CreateIndex
CREATE INDEX "IntakeAuditLog_createdAt_idx" ON "IntakeAuditLog"("createdAt");
