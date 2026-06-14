-- Step 1 admin ticket queue setup for getgofer.ai webportal.
-- Run this in the Supabase SQL editor for project:
-- https://isvriqydzotzferchdwl.supabase.co

ALTER TABLE gofer_tbls.tickets
ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'open';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'tickets_status_check'
  ) THEN
    ALTER TABLE gofer_tbls.tickets
    ADD CONSTRAINT tickets_status_check
    CHECK (status IN ('open', 'in_progress', 'resolved', 'closed'));
  END IF;
END $$;

ALTER TABLE gofer_tbls.tickets
ADD COLUMN IF NOT EXISTS ai_draft TEXT;

CREATE TABLE IF NOT EXISTS gofer_tbls.ticket_replies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id uuid REFERENCES gofer_tbls.tickets(id) ON DELETE CASCADE,
  body text NOT NULL,
  author_id uuid,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE gofer_tbls.ticket_replies ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'gofer_tbls'
      AND tablename = 'tickets'
      AND policyname = 'admins can read tickets'
  ) THEN
    CREATE POLICY "admins can read tickets"
    ON gofer_tbls.tickets
    FOR SELECT
    TO authenticated
    USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'gofer_tbls'
      AND tablename = 'tickets'
      AND policyname = 'admins can update tickets'
  ) THEN
    CREATE POLICY "admins can update tickets"
    ON gofer_tbls.tickets
    FOR UPDATE
    TO authenticated
    USING (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM pg_policies
    WHERE schemaname = 'gofer_tbls'
      AND tablename = 'ticket_replies'
      AND policyname = 'admins can manage replies'
  ) THEN
    CREATE POLICY "admins can manage replies"
    ON gofer_tbls.ticket_replies
    FOR ALL
    TO authenticated
    USING (true);
  END IF;
END $$;
