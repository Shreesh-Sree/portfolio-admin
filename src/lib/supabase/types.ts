// Types for database schema

export interface Project {
    id: string;
    title: string;
    slug: string;
    subtitle: string | null;
    description: string | null;
    content: string | null; // MDX content
    skills: string[];
    image_url: string | null;
    is_published: boolean;
    order_index: number | null;
    year: string | null;
    live_url: string | null;
    github_url: string | null;
    developers: { name: string; linkedin: string }[] | null; // stored as JSONB
    created_at: string;
    updated_at: string;
}

export interface Post {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string | null; // MDX content
    tags: string[];
    is_published: boolean;
    read_time: string | null;
    published_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface SiteMetadata {
    key: string;
    value: Record<string, unknown>;
}

// Insert types
export type ProjectInsert = Omit<Project, "id" | "created_at" | "updated_at">;
export type ProjectUpdate = Partial<ProjectInsert>;

export type PostInsert = Omit<Post, "id" | "created_at" | "updated_at">;
export type PostUpdate = Partial<PostInsert>;
