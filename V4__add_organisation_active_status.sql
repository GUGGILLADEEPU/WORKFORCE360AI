-- Add organisation activation status.
-- Existing organisations remain active by default.

ALTER TABLE organisations
ADD COLUMN active BOOLEAN NOT NULL DEFAULT TRUE;