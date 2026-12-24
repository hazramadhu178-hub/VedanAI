-- Migration: 002_contact_inquiries_read_starred
-- Description: Add is_read and is_starred columns to contact_inquiries

USE vedanai;

ALTER TABLE contact_inquiries
  ADD COLUMN IF NOT EXISTS is_read    TINYINT(1) NOT NULL DEFAULT 0 AFTER form_source,
  ADD COLUMN IF NOT EXISTS is_starred TINYINT(1) NOT NULL DEFAULT 0 AFTER is_read;
