
-- Add update timestamp to departments
ALTER TABLE departments
ADD COLUMN updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();
