"use server";

import { createServerSupabaseClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { serialize } from "next-mdx-remote/serialize";
import rehypeHighlight from "rehype-highlight";

async function requireAdmin() {
    const supabase = await createServerSupabaseClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) {
        throw new Error("Unauthorized: You must be logged in to perform this action.");
    }
    
    // Optional: Check specific email if needed
    // if (user.email !== process.env.ADMIN_EMAIL) throw new Error("Forbidden");
    
    return supabase;
}

export async function verifyMDX(content: string) {
    try {
        const mdxSource = await serialize(content, {
            mdxOptions: {
                rehypePlugins: [rehypeHighlight],
            },
        });
        return { mdxSource, error: null };
    } catch (error) {
        return { mdxSource: null, error: (error as Error).message };
    }
}

// --- Projects ---

export async function createProject(formData: FormData) {
    const supabase = await requireAdmin();

    const data = {
        title: formData.get("title") as string,
        slug: formData.get("slug") as string,
        subtitle: formData.get("subtitle") as string,
        description: formData.get("description") as string,
        content: formData.get("content") as string,
        skills: (formData.get("skills") as string).split(",").map((s) => s.trim()).filter(Boolean),
        year: formData.get("year") as string,
        is_published: formData.get("is_published") === "on",
        // image_url: formData.get("image_url") as string, // To be implemented
        live_url: formData.get("live_url") as string,
        github_url: formData.get("github_url") as string,
        developers: formData.get("developers") ? JSON.parse(formData.get("developers") as string) : null,
    };

    const { error } = await supabase.from("projects").insert(data);

    if (error) {
        console.error("Error creating project:", error);
        throw new Error("Failed to create project");
    }

    // Comprehensive revalidation
    revalidatePath("/admin");
    revalidatePath("/work");
    revalidatePath("/work/[slug]", "page");
    revalidatePath("/");
    revalidatePath("/", "layout");
    redirect("/admin/projects");
}

export async function updateProject(id: string, formData: FormData) {
    const supabase = await requireAdmin();

    const data = {
        title: formData.get("title") as string,
        slug: formData.get("slug") as string,
        subtitle: formData.get("subtitle") as string,
        description: formData.get("description") as string,
        content: formData.get("content") as string,
        skills: (formData.get("skills") as string).split(",").map((s) => s.trim()).filter(Boolean),
        year: formData.get("year") as string,
        is_published: formData.get("is_published") === "on",
        live_url: formData.get("live_url") as string,
        github_url: formData.get("github_url") as string,
        developers: formData.get("developers") ? JSON.parse(formData.get("developers") as string) : null,
    };

    const { error } = await supabase
        .from("projects")
        .update(data)
        .eq("id", id);

    if (error) {
        console.error("Error updating project:", error);
        throw new Error("Failed to update project");
    }

    // Comprehensive revalidation
    revalidatePath("/admin");
    revalidatePath("/work");
    revalidatePath("/work/[slug]", "page");
    revalidatePath("/");
    revalidatePath("/", "layout");
    redirect("/admin/projects");
}

export async function deleteProject(id: string) {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) {
        console.error("Error deleting project:", error);
        throw new Error("Failed to delete project");
    }

    // Comprehensive revalidation
    revalidatePath("/admin");
    revalidatePath("/work");
    revalidatePath("/work/[slug]", "page");
    revalidatePath("/");
    revalidatePath("/", "layout");
}

// --- Posts ---

export async function createPost(formData: FormData) {
    const supabase = await requireAdmin();

    // Create simplified date string YYYY-MM-DD or use specific date
    const now = new Date().toISOString();

    const data = {
        title: formData.get("title") as string,
        slug: formData.get("slug") as string,
        excerpt: formData.get("excerpt") as string,
        content: formData.get("content") as string,
        tags: (formData.get("tags") as string).split(",").map((s) => s.trim()).filter(Boolean),
        read_time: formData.get("read_time") as string,
        is_published: formData.get("is_published") === "on",
        published_at: formData.get("is_published") === "on" ? now : null,
    };

    const { error } = await supabase.from("posts").insert(data);

    if (error) {
        console.error("Error creating post:", error);
        throw new Error("Failed to create post");
    }

    // Comprehensive revalidation
    revalidatePath("/admin");
    revalidatePath("/thoughts");
    revalidatePath("/thoughts/[slug]", "page");
    revalidatePath("/");
    revalidatePath("/", "layout");
    redirect("/admin/posts");
}

export async function updatePost(id: string, formData: FormData) {
    const supabase = await requireAdmin();

    const isPublished = formData.get("is_published") === "on";

    // Logic to handle published_at: 
    // If publishing now (and wasn't before? We don't know easily without fetching, 
    // but simpler logic: if publishing and published_at is null, set it? 
    // For now, let's update published_at to NOW if is_published is true, 
    // or maybe better to leave it alone if it's already set?
    // Let's rely on what's in the DB usually, but for update simplifiction:

    const updateData: any = {
        title: formData.get("title") as string,
        slug: formData.get("slug") as string,
        excerpt: formData.get("excerpt") as string,
        content: formData.get("content") as string,
        tags: (formData.get("tags") as string).split(",").map((s) => s.trim()).filter(Boolean),
        read_time: formData.get("read_time") as string,
        is_published: isPublished,
    };

    if (isPublished) {
        // Small optimization: check if we should update published_at
        // For now, simpler: update updated_at automatically by Supabase (if trigger exists) 
        // or we just trust the user changes.
    }

    const { error } = await supabase
        .from("posts")
        .update(updateData)
        .eq("id", id);

    if (error) {
        console.error("Error updating post:", error);
        throw new Error("Failed to update post");
    }

    // Comprehensive revalidation
    revalidatePath("/admin");
    revalidatePath("/thoughts");
    revalidatePath("/thoughts/[slug]", "page");
    revalidatePath("/");
    revalidatePath("/", "layout");
    redirect("/admin/posts");
}

export async function deletePost(id: string) {
    const supabase = await requireAdmin();
    const { error } = await supabase.from("posts").delete().eq("id", id);

    if (error) {
        console.error("Error deleting post:", error);
        throw new Error("Failed to delete post");
    }

    // Comprehensive revalidation
    revalidatePath("/admin");
    revalidatePath("/thoughts");
    revalidatePath("/thoughts/[slug]", "page");
    revalidatePath("/");
    revalidatePath("/", "layout");
}
