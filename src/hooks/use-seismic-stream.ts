"use client";

import { WSSeismicMessage } from "@/types/api";
import { useEffect, useState, useRef } from "react";
import SockJS from "sockjs-client";

export function useSeismicFeed() {
  const [events, setEvents] = useState<WSSeismicMessage[]>([]);
  const [connected, setConnected] = useState(false);

  const sockRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const sock = new SockJS("https://www.seismicportal.eu/standing_order");
    sockRef.current = sock;

    sock.onopen = () => {
      setConnected(true);
      console.log("[Seismic WS] connected");
    };

    sock.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setEvents((prev) => [data, ...prev]);
      } catch (err) {
        console.error("[Seismic WS] invalid JSON:", err);
      }
    };

    sock.onclose = () => {
      setConnected(false);
      console.log("[Seismic WS] disconnected");
    };

    return () => {
      sock.close();
    };
  }, []);

  return { events, connected };
}
