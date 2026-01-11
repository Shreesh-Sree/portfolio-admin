"use client";

import { useEffect } from "react";
import Rollbar from "rollbar";

export function RollbarProvider() {
  useEffect(() => {
    const clientToken = process.env.NEXT_PUBLIC_shreesh_ROLLBAR_SHREESH_CLIENT_TOKEN_1766160334;
    
    if (clientToken && typeof window !== 'undefined') {
      const rollbarConfig = {
        accessToken: clientToken,
        captureUncaught: true,
        captureUnhandledRejections: true,
        payload: {
          environment: process.env.NODE_ENV || "development",
          client: {
            javascript: {
              source_map_enabled: true,
              code_version: "1.0.0",
              guess_uncaught_frames: true
            }
          }
        }
      };

      const rollbar = new Rollbar(rollbarConfig);

      // Optional: Expose on window for manual logging if needed
      // (window as any).rollbar = rollbar;

      return () => {
        // Cleanup if necessary, though Rollbar usually persists
      };
    }
  }, []);

  return null; // This component doesn't render anything visually
}
