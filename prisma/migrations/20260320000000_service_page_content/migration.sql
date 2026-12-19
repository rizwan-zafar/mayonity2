-- AlterTable
ALTER TABLE `Service`
  ADD COLUMN `useCustomPageLayout` BOOLEAN NOT NULL DEFAULT false AFTER `faqs`,
  ADD COLUMN `pageContent` JSON NULL AFTER `useCustomPageLayout`;