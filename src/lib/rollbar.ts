import Rollbar from 'rollbar';

// Server-side Rollbar instance
// Check if we are on the server and if the token is available
const serverToken = process.env.shreesh_ROLLBAR_SHREESH_SERVER_TOKEN_1766160334;

export const rollbar = serverToken
  ? new Rollbar({
      accessToken: serverToken,
      captureUncaught: true,
      captureUnhandledRejections: true,
      environment: process.env.NODE_ENV || 'development',
    })
  : null;

export const logError = (error: any, request?: Request) => {
  if (rollbar) {
    rollbar.error(error, request);
  } else {
    console.error("Rollbar not configured (Server):", error);
  }
};
