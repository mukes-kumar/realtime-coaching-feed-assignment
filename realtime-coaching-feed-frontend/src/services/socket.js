import { io } from "socket.io-client";

const SOCKET_URL =
  process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:8000";

// Safely initialize Socket.IO only on the client side to prevent SSR errors
export const socket =
  typeof window !== "undefined"
    ? io(SOCKET_URL, {
        autoConnect: true,
        reconnection: true,
        reconnectionAttempts: 15,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        timeout: 20000,
      })
    : null;

/**
 * Expose helper to register standard Feed subscription
 * Clears any previous bindings to prevent duplicate handlers
 */
export const subscribeToFeeds = (onNewFeed) => {
  if (!socket) return;
  socket.off("new_feed");
  socket.on("new_feed", (feed) => {
    onNewFeed(feed);
  });
};

/**
 * Expose helper to unsubscribe from Feed events
 */
export const unsubscribeFromFeeds = () => {
  if (!socket) return;
  socket.off("new_feed");
};
