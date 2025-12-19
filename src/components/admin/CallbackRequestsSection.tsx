"use client";

import { useState, useEffect } from "react";
import { FiPhone, FiClock, FiCheck, FiX, FiRefreshCw, FiMessageSquare } from "react-icons/fi";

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
            case "pending": return "bg-yellow-500/10 text-yellow-400 border-yellow-500/30";
            case "contacted": return "bg-blue-500/10 text-blue-400 border-blue-500/30";
            case "completed": return "bg-green-500/10 text-green-400 border-green-500/30";
            case "cancelled": return "bg-red-500/10 text-red-400 border-red-500/30";
            default: return "bg-gray-500/10 text-gray-400 border-gray-500/30";
        }
    };

    // Filter lists
    const pendingRequests = requests.filter(r => r.status === "pending");
    const processedRequests = requests.filter(r => ["contacted", "completed"].includes(r.status));
    const rejectedRequests = requests.filter(r => r.status === "cancelled");

    const RequestCard = ({ request }: { request: CallbackRequest }) => (
        <div className="p-4 bg-ink/40 border border-ash/10 rounded-xl hover:bg-white/5 transition-all mb-3 last:mb-0 group">
            <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-bone font-medium truncate">{request.name}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full border uppercase tracking-wider ${getStatusColor(request.status)}`}>
                            {request.status}
                        </span>
                    </div>

                    <div className="space-y-1">
                        <a href={`tel:${request.phone}`} className="flex items-center gap-2 text-xs text-fog hover:text-accent transition-colors w-fit">
                            <FiPhone className="w-3 h-3" />
                            {request.phone}
                        </a>
                        <div className="flex items-center gap-2 text-xs text-stone">
                            <FiClock className="w-3 h-3" />
                            <span>{request.preferred_time || "Anytime"}</span>
                            <span className="w-1 h-1 rounded-full bg-ash" />
                            <span>{formatTime(request.created_at)}</span>
                        </div>
                    </div>

                    {request.message && (
                        <div className="mt-2 text-xs text-stone bg-white/5 p-2 rounded-lg italic line-clamp-2">
                            "{request.message}"
                        </div>
                    )}
                </div>

                <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {request.status === "pending" && (
                        <>
                            <button
                                onClick={() => updateStatus(request.id, "contacted")}
                                className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-md transition-colors"
                                title="Mark Contacted"
                            >
                                <FiPhone className="w-3.5 h-3.5" />
                            </button>
                            <button
                                onClick={() => updateStatus(request.id, "completed")}
                                className="p-1.5 text-green-400 hover:bg-green-500/10 rounded-md transition-colors"
                                title="Mark Completed"
                            >
                                <FiCheck className="w-3.5 h-3.5" />
                            </button>
                            <button
                                onClick={() => updateStatus(request.id, "cancelled")}
                                className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
                                title="Reject"
                            >
                                <FiX className="w-3.5 h-3.5" />
                            </button>
                        </>
                    )}
                    {request.status === "contacted" && (
                        <button
                            onClick={() => updateStatus(request.id, "completed")}
                            className="p-1.5 text-green-400 hover:bg-green-500/10 rounded-md transition-colors"
                            title="Complete"
                        >
                            <FiCheck className="w-3.5 h-3.5" />
                        </button>
                    )}
                    {request.status !== "pending" && (
                        <button
                            onClick={() => updateStatus(request.id, "pending")}
                            className="p-1.5 text-yellow-400 hover:bg-yellow-500/10 rounded-md transition-colors"
                            title="Move to Pending"
                        >
                            <FiRefreshCw className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <div className="pt-8 border-t border-ash/30">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg text-bone font-light flex items-center gap-2">
                    <span className="text-accent"><FiPhone /></span>
                    Callback Requests
                </h2>
                <button
                    onClick={fetchRequests}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs text-fog 
                             hover:text-accent hover:bg-accent/10 rounded-lg transition-colors"
                >
                    <FiRefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm mb-4">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Pending Column */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-sm font-medium text-yellow-400/80 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                            Pending
                        </h3>
                        <span className="text-xs text-stone bg-white/5 px-2 py-0.5 rounded-full">
                            {pendingRequests.length}
                        </span>
                    </div>
                    <div className="min-h-[200px] bg-ink/20 rounded-2xl border border-ash/10 p-2">
                        {pendingRequests.length > 0 ? (
                            pendingRequests.map(r => <RequestCard key={r.id} request={r} />)
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-stone opacity-50 py-8">
                                <FiCheck className="w-6 h-6 mb-2" />
                                <span className="text-xs">All caught up</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Processed Column */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-sm font-medium text-blue-400/80 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                            Processed
                        </h3>
                        <span className="text-xs text-stone bg-white/5 px-2 py-0.5 rounded-full">
                            {processedRequests.length}
                        </span>
                    </div>
                    <div className="min-h-[200px] bg-ink/20 rounded-2xl border border-ash/10 p-2">
                        {processedRequests.length > 0 ? (
                            processedRequests.map(r => <RequestCard key={r.id} request={r} />)
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-stone opacity-50 py-8">
                                <FiClock className="w-6 h-6 mb-2" />
                                <span className="text-xs">No history</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Rejected Column */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between px-1">
                        <h3 className="text-sm font-medium text-red-400/80 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                            Rejected
                        </h3>
                        <span className="text-xs text-stone bg-white/5 px-2 py-0.5 rounded-full">
                            {rejectedRequests.length}
                        </span>
                    </div>
                    <div className="min-h-[200px] bg-ink/20 rounded-2xl border border-ash/10 p-2">
                        {rejectedRequests.length > 0 ? (
                            rejectedRequests.map(r => <RequestCard key={r.id} request={r} />)
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-stone opacity-50 py-8">
                                <FiX className="w-6 h-6 mb-2" />
                                <span className="text-xs">Empty</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
