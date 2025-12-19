-- Optimizing RLS Policies and Database Performance

-- 1. DROP EXISTING POLICIES
DROP POLICY IF EXISTS "Admins can delete posts" ON public.posts;
DROP POLICY IF EXISTS "Admins can insert posts" ON public.posts;
DROP POLICY IF EXISTS "Admins can update posts" ON public.posts;
DROP POLICY IF EXISTS "Public can view published posts" ON public.posts;

DROP POLICY IF EXISTS "Admins can delete projects" ON public.projects;
DROP POLICY IF EXISTS "Admins can insert projects" ON public.projects;
DROP POLICY IF EXISTS "Admins can update projects" ON public.projects;
DROP POLICY IF EXISTS "Public can view published projects" ON public.projects;

-- 2. RECREATE OPTIMIZED POLICIES
-- NOTE: Replacing `auth.uid()` with `(select auth.uid())` prevents re-evaluation per row.
-- Since 'profiles' table does not exist, we check specific admin email.

-- PROJECTS

-- Public View Policy:
-- Optimization: We use (SELECT ...) to ensure the auth check runs only once/initplan.
CREATE POLICY "Public can view published projects" ON public.projects FOR SELECT USING (
  is_published = true 
  OR 
  (
    (SELECT (auth.jwt() ->> 'email')) = 'shreesh.exe22@gmail.com'
  )
);

CREATE POLICY "Admins can delete projects" ON public.projects FOR DELETE TO authenticated USING (
  (SELECT (auth.jwt() ->> 'email')) = 'shreesh.exe22@gmail.com'
);

CREATE POLICY "Admins can insert projects" ON public.projects FOR INSERT TO authenticated WITH CHECK (
  (SELECT (auth.jwt() ->> 'email')) = 'shreesh.exe22@gmail.com'
);

CREATE POLICY "Admins can update projects" ON public.projects FOR UPDATE TO authenticated USING (
  (SELECT (auth.jwt() ->> 'email')) = 'shreesh.exe22@gmail.com'
);

-- POSTS

CREATE POLICY "Public can view published posts" ON public.posts FOR SELECT USING (
  is_published = true 
  OR 
  (
    (SELECT (auth.jwt() ->> 'email')) = 'shreesh.exe22@gmail.com'
  )
);

CREATE POLICY "Admins can delete posts" ON public.posts FOR DELETE TO authenticated USING (
  (SELECT (auth.jwt() ->> 'email')) = 'shreesh.exe22@gmail.com'
);

CREATE POLICY "Admins can insert posts" ON public.posts FOR INSERT TO authenticated WITH CHECK (
  (SELECT (auth.jwt() ->> 'email')) = 'shreesh.exe22@gmail.com'
);

CREATE POLICY "Admins can update posts" ON public.posts FOR UPDATE TO authenticated USING (
  (SELECT (auth.jwt() ->> 'email')) = 'shreesh.exe22@gmail.com'
);

-- 3. REMOVE UNUSED INDEXES
DROP INDEX IF EXISTS idx_callback_requests_status;

-- 4. ADD PERFORMANCE INDEXES (Fixes slow query warnings)
-- Optimizes: .from("projects").select("*").eq("is_published", true).order("order_index", { ascending: true })
CREATE INDEX IF NOT EXISTS idx_projects_published_order ON public.projects(is_published, order_index);

-- Optimizes: .from("posts").select("*").eq("is_published", true).order("published_at", { ascending: false })
CREATE INDEX IF NOT EXISTS idx_posts_published_at ON public.posts(is_published, published_at DESC);

