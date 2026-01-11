import Link from "next/link";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { deleteProject } from "../actions";
import { DeleteButton } from "../components/delete-button";
import { FiFolder, FiPlus, FiEdit3 } from "react-icons/fi";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
    const supabase = await createServerSupabaseClient();

    const { data: projects } = await supabase
        .from("projects")
        .select("id, title, slug, is_published, year")
        .order("created_at", { ascending: false });

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/10 pb-6">
                <div>
                    <div className="flex items-center gap-2 text-accent text-xs font-mono mb-2 tracking-widest uppercase">
                        <FiFolder />
                        <span>Database__Projects</span>
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
                        PROJECT MODULES
                    </h1>
                </div>
                <Link
                    href="/admin/projects/new"
                    className="group flex items-center gap-2 px-6 py-3 bg-white text-black hover:bg-accent hover:text-white transition-all duration-300 font-mono text-xs uppercase tracking-widest font-bold"
                >
                    <FiPlus className="group-hover:rotate-90 transition-transform duration-300" />
                    <span>Initialize Module</span>
                </Link>
            </div>

            <div className="bg-black/20 border border-white/10">
                {/* Header Row */}
                <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 border-b border-white/10 text-[10px] uppercase tracking-widest text-white/40 font-mono">
                    <div className="col-span-6">Project Name / ID</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-2">Year</div>
                    <div className="col-span-2 text-right">Operations</div>
                </div>

                {/* Data Rows */}
                <div className="divide-y divide-white/5">
                    {projects && projects.length > 0 ? (
                        projects.map((project) => (
                            <div key={project.id} className="group grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-4 hover:bg-white/5 transition-colors items-center relative overflow-hidden">
                                {/* Scanline effect */}
                                <div className="absolute inset-0 bg-accent/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out pointer-events-none" />

                                <div className="col-span-6 relative z-10">
                                    <h3 className="text-white font-mono font-bold truncate pr-4 group-hover:text-accent transition-colors">{project.title}</h3>
                                    <div className="text-white/30 text-xs font-mono truncate">{project.slug}</div>
                                </div>

                                <div className="col-span-2 relative z-10">
                                    {project.is_published ? (
                                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-green-500/10 border border-green-500/20 text-green-500 text-[10px] font-mono uppercase tracking-wider">
                                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                                            Deployed
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-[10px] font-mono uppercase tracking-wider">
                                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                                            In Prog
                                        </span>
                                    )}
                                </div>

                                <div className="col-span-2 relative z-10 font-mono text-xs text-white/50">
                                    {project.year || "---"}
                                </div>

                                <div className="col-span-2 relative z-10 flex items-center justify-end gap-3">
                                    <Link
                                        href={`/admin/projects/${project.id}`}
                                        className="p-2 text-white/50 hover:text-white hover:bg-white/10 transition-all border border-transparent hover:border-white/20"
                                        title="Configure"
                                    >
                                        <FiEdit3 className="w-4 h-4" />
                                    </Link>
                                    <DeleteButton
                                        onDelete={deleteProject.bind(null, project.id)}
                                        resourceName="project"
                                    />
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="px-6 py-12 text-center text-white/30 font-mono text-xs uppercase tracking-widest">
                            // NO MODULES DETECTED
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
