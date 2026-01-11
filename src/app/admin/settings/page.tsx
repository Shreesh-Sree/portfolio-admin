
import { createServerSupabaseClient } from "@/lib/supabase/server";
import SettingsForm, { SocialLinks } from "./SettingsForm";
import { FiSettings } from "react-icons/fi";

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
            <div className="border-b border-white/10 pb-6">
                <div className="flex items-center gap-2 text-accent text-xs font-mono mb-2 tracking-widest uppercase">
                    <FiSettings />
                    <span>Global_Configuration</span>
                </div>
                <h1 className="text-3xl font-black text-white tracking-tight">
                    SYSTEM SETTINGS
                </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 <div className="lg:col-span-1">
                    <h2 className="text-white font-mono text-sm uppercase tracking-widest mb-2">Social_Relays</h2>
                    <p className="text-white/40 text-xs font-mono leading-relaxed">
                        Configure outbound communication channels and social network coordinate mappings.
                    </p>
                </div>

                <div className="lg:col-span-2">
                    <div className="bg-white/5 border border-white/10 p-8 relative overflow-hidden">
                        {/* Decorative corner */}
                        <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white/20" />
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-white/20" />
                        
                        <SettingsForm initialData={initialData} />
                    </div>
                </div>
            </div>
        </div>
    );
}
