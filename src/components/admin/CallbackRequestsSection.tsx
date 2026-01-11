"use client";

import { useState, useEffect } from "react";
import { FiPhone, FiClock, FiCheck, FiX, FiRefreshCw, FiMessageSquare, FiActivity } from "react-icons/fi";

interface CallbackRequest {
    id: string;
    name: string;
    phone: string;
    preferred_time: string;
    message: string | null;
    status: string;
    created_at: string;
}

export function CallbackRequestsSection() {
    const [requests, setRequests] = useState<CallbackRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchRequests = async () => {
        try {
            setLoading(true);
            const response = await fetch("/api/callback");
            if (!response.ok) throw new Error("Failed to fetch");
            const data = await response.json();
            setRequests(data);
            setError(null);
        } catch (err) {
            setError("Failed to load callback requests");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const updateStatus = async (id: string, status: string) => {
        // Optimistic update
        setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));

        try {
            const response = await fetch("/api/callback", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, status }),
            });
            if (!response.ok) {
                // Revert on failure
                fetchRequests();
                throw new Error("Failed to update");
            }
        } catch (err) {
            console.error("Failed to update status:", err);
            fetchRequests();
        }
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "pending": return "text-yellow-400";
            case "contacted": return "text-blue-400";
            case "completed": return "text-green-400";
            case "cancelled": return "text-red-400";
            default: return "text-white/40";
        }
    };

    // Filter lists
    const pendingRequests = requests.filter(r => r.status === "pending");
    const processedRequests = requests.filter(r => ["contacted", "completed"].includes(r.status));
    const rejectedRequests = requests.filter(r => r.status === "cancelled");

    const RequestCard = ({ request }: { request: CallbackRequest }) => (
        <div className="bg-white/5 border border-white/10 p-4 mb-2 hover:border-accent/30 transition-colors group relative overflow-hidden">
            <div className="flex items-start justify-between gap-3 relative z-10">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[10px] uppercase font-mono tracking-wider ${getStatusColor(request.status)}`}>
                            [{request.status.toUpperCase()}]
                        </span>
                        <span className="text-white font-mono text-sm truncate">{request.name}</span>
                    </div>

                    <div className="space-y-1 pl-4 border-l border-white/10">
                        <a href={`tel:${request.phone}`} className="flex items-center gap-2 text-xs font-mono text-white/60 hover:text-accent transition-colors w-fit">
                            <FiPhone className="w-3 h-3" />
                            {request.phone}
                        </a>
                        <div className="flex items-center gap-2 text-xs font-mono text-white/40">
                            <FiClock className="w-3 h-3" />
                            <span>{request.preferred_time || "ANYTIME"}</span>
                            <span className="w-px h-3 bg-white/20 mx-1" />
                            <span>{formatTime(request.created_at)}</span>
                        </div>
                    </div>

                    {request.message && (
                        <div className="mt-3 text-xs text-white/70 font-mono bg-black/20 p-2 border border-white/5">
                            "{request.message}"
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {request.status === "pending" && (
                        <>
                            <button onClick={() => updateStatus(request.id, "contacted")} className="p-1.5 text-blue-400 hover:bg-blue-500/20 transition-colors" title="Mark Contacted"><FiPhone /></button>
                            <button onClick={() => updateStatus(request.id, "completed")} className="p-1.5 text-green-400 hover:bg-green-500/20 transition-colors" title="Mark Completed"><FiCheck /></button>
                            <button onClick={() => updateStatus(request.id, "cancelled")} className="p-1.5 text-red-400 hover:bg-red-500/20 transition-colors" title="Reject"><FiX /></button>
                        </>
                    )}
                    {request.status === "contacted" && (
                        <button onClick={() => updateStatus(request.id, "completed")} className="p-1.5 text-green-400 hover:bg-green-500/20 transition-colors" title="Complete"><FiCheck /></button>
                    )}
                    {request.status !== "pending" && (
                        <button onClick={() => updateStatus(request.id, "pending")} className="p-1.5 text-yellow-400 hover:bg-yellow-500/20 transition-colors" title="Reopen"><FiRefreshCw /></button>
                    )}
                </div>
            </div>
            
             {/* Scanline hover effect */}
            <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none z-0" />
        </div>
    );

    return (
        <div className="bg-black/20 border-t border-white/10 pt-8">
            <div className="flex items-center justify-between mb-6">
                 {/* This header is handled by parent usually, but good to have title here if standalone */}
                 {/* <h2 className="text-lg text-white font-mono uppercase tracking-widest hidden">Callback Requests</h2> */}
                <div /> 
                <button
                    onClick={fetchRequests}
                    className="flex items-center gap-2 px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-white/50 hover:text-accent hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
                >
                    <FiRefreshCw className={`w-3 h-3 ${loading ? "animate-spin" : ""}`} />
                    SYNC_DATA
                </button>
            </div>

            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono mb-4">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Pending Column */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                        <h3 className="text-xs font-mono text-yellow-500 uppercase tracking-widest">
                            Pending
                        </h3>
                        <span className="text-[10px] font-mono text-white/30">
                            {pendingRequests.length}
                        </span>
                    </div>
                    <div>
                        {pendingRequests.length > 0 ? (
                            pendingRequests.map(r => <RequestCard key={r.id} request={r} />)
                        ) : (
                            <div className="py-8 text-center text-white/20 text-[10px] font-mono uppercase tracking-widest border border-dashed border-white/10">
                                No Pending Actions
                            </div>
                        )}
                    </div>
                </div>

                {/* Processed Column */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                        <h3 className="text-xs font-mono text-blue-500 uppercase tracking-widest">
                            Processed
                        </h3>
                        <span className="text-[10px] font-mono text-white/30">
                            {processedRequests.length}
                        </span>
                    </div>
                    <div>
                        {processedRequests.length > 0 ? (
                            processedRequests.map(r => <RequestCard key={r.id} request={r} />)
                        ) : (
                            <div className="py-8 text-center text-white/20 text-[10px] font-mono uppercase tracking-widest border border-dashed border-white/10">
                                No History
                            </div>
                        )}
                    </div>
                </div>

                {/* Rejected Column */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                        <h3 className="text-xs font-mono text-red-500 uppercase tracking-widest">
                            Archived
                        </h3>
                        <span className="text-[10px] font-mono text-white/30">
                            {rejectedRequests.length}
                        </span>
                    </div>
                    <div>
                        {rejectedRequests.length > 0 ? (
                            rejectedRequests.map(r => <RequestCard key={r.id} request={r} />)
                        ) : (
                            <div className="py-8 text-center text-white/20 text-[10px] font-mono uppercase tracking-widest border border-dashed border-white/10">
                                Cycle Clear
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
