"use client";

import { useEffect, useState } from "react";

export default function BackendTest() {
  const [message, setMessage] = useState("Checking backend...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkBackend() {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/v1/health`
        );

        if (!response.ok) {
          throw new Error("Backend request failed");
        }

        const data = await response.json();

        setMessage(data.status);
      } catch (error) {
        setMessage("Could not connect to backend");
        console.error(error);
        
      } finally {
        setLoading(false);
      }
    }

    checkBackend();
  }, []);

  return (
    <main>
      <h1>FastAPI Connection Test</h1>
      <p>{loading ? "Connecting..." : message}</p>
    </main>
  );
}