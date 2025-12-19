
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { SocialLinks } from "@/components/home/LandingPageContent";
import SettingsForm from "./SettingsForm";

export default async function SettingsPage() {
    const supabase = await createServerSupabaseClient();

    // Fetch existing settings
    let initialData: SocialLinks = {
        email: "mailto:shreesh.exe22@gmail.com",
        github: "https://github.com/Shreesh-Sree",
        linkedin: "https://www.linkedin.com/in/sreesanth-sree",
        instagram: "https://www.instagram.com/shreesh.java/"
    };

    const { data } = await supabase
        .from("site_metadata")
        .select("value")
        .eq("key", "social_links")
        .single();

    if (data && data.value) {
        initialData = data.value as unknown as SocialLinks;
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl text-bone font-light">Settings</h1>
                <p className="text-smoke text-sm mt-1">
                    Manage global site configuration
                </p>
            </div>

            <div className="glass-card p-8">
                <h2 className="text-xl text-bone mb-6 flex items-center gap-2">
                    <span className="text-accent">Social Links</span>
                </h2>

                <SettingsForm initialData={initialData} />
            </div>
        </div>
    );
}
