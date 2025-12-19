import { createServerSupabaseClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import ProjectForm from "../project-form";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function EditProjectPage(props: PageProps) {
    const params = await props.params;
    const { id } = params;

    const supabase = await createServerSupabaseClient();

    const { data: project, error } = await supabase
        .from("projects")
        .select("*")
        .eq("id", id)
        .single();

    if (error || !project) {
        notFound();
    }

    return <ProjectForm project={project} />;
}
