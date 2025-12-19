-- Callback Requests Table
-- Run this in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS callback_requests (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  preferred_time TEXT DEFAULT 'anytime',
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'contacted', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_callback_requests_status ON callback_requests(status);
CREATE INDEX IF NOT EXISTS idx_callback_requests_created_at ON callback_requests(created_at DESC);

-- Enable Row Level Security
ALTER TABLE callback_requests ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert (public form submission)
CREATE POLICY "Allow public insert" ON callback_requests
  FOR INSERT TO anon
  WITH CHECK (true);

-- Policy: Only authenticated users can read (admin view)
CREATE POLICY "Allow authenticated read" ON callback_requests
  FOR SELECT TO authenticated
  USING (true);

-- Policy: Only authenticated users can update (admin actions)
CREATE POLICY "Allow authenticated update" ON callback_requests
  FOR UPDATE TO authenticated
  USING (true);

-- Add comment to table
COMMENT ON TABLE callback_requests IS 'Stores callback requests from website visitors';
