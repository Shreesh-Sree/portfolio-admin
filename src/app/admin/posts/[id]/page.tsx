import { createServerSupabaseClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import PostForm from "../post-form";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditPostPage(props: PageProps) {
    const params = await props.params;
    const { id } = params;

    const supabase = await createServerSupabaseClient();

    const { data: post, error } = await supabase
        .from("posts")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !post) {
        notFound();
    }

    return <PostForm post={post} />;
}
