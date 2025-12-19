-- Run this in your Supabase SQL Editor to add the missing columns

ALTER TABLE projects ADD COLUMN IF NOT EXISTS live_url text;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS github_url text;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS developers jsonb;

-- Optional: Update RLS policies if necessary, but usually adding columns inherits existing select/insert/update policies if they are "ALL" or specific to rows.
-- If you have specific column-level privileges, you might need to grant usage, but default Supabase setups usually just work with new columns for the Service Role/Authenticated users.
