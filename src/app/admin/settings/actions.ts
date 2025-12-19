"use server";

import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";

export type ActionResult = {
    success: boolean;
    message: string;
};

export async function updateSocialLinks(formData: FormData): Promise<ActionResult> {
    const email = formData.get("email") as string;
    const github = formData.get("github") as string;
    const linkedin = formData.get("linkedin") as string;
    const instagram = formData.get("instagram") as string;

    // Validation
    if (!email || !github || !linkedin || !instagram) {
        return { success: false, message: "All fields are required" };
    }

    // Use admin client to bypass RLS
    const supabase = createAdminSupabaseClient();

    const socialLinks = {
        email,
        github,
        linkedin,
        instagram
    };

    // Upsert the settings
    const { error } = await supabase
        .from("site_metadata")
        .upsert({
            key: "social_links",
            value: socialLinks
        }, { onConflict: "key" });

    if (error) {
        console.error("Error updating settings:", error);
        return { success: false, message: `Failed to save: ${error.message}` };
    }

    // Comprehensive revalidation for all affected routes
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/admin/settings");
    revalidatePath("/", "layout"); // Revalidate root layout

    return { success: true, message: "Social links updated successfully!" };
}
