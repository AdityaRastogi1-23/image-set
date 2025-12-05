import React, { useEffect, useRef, useState } from "react";


const SIZE = 38; 
const RETRY_DELAY = 5000;
const MAX_ATTEMPTS = 3;

export default function ImageItem({ data }) {
  const isPlaceholder = !data || !data.url;
  const [status, setStatus] = useState(() => {
    if (isPlaceholder) return "empty";
    if (data.ready) return "ready";
    if (data.error) return "failed";
    return "pending";
  });
  const [attempts, setAttempts] = useState(0);
  const mountedRef = useRef(true);
  const retryTimerRef = useRef(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (retryTimerRef.current) clearTimeout(retryTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (isPlaceholder) return;
    if (data.ready) {
      setStatus("ready");
      return;
    }
    if (data.error) {
      setStatus("failed");
      return;
    }


    if (status === "pending") tryLoad(1);

   
  }, []);

  const tryLoad = (attemptNumber) => {
    if (!mountedRef.current) return;
    setAttempts(attemptNumber);
    setStatus("loading");

    const img = new Image();
    let finished = false;

    img.onload = () => {
      if (!mountedRef.current || finished) return;
      finished = true;
      setStatus("ready");
      setAttempts(attemptNumber);
    };

    img.onerror = () => {
      if (!mountedRef.current || finished) return;
      finished = true;

      if (attemptNumber >= MAX_ATTEMPTS) {
        setStatus("failed");
        setAttempts(attemptNumber);
        return;
      }

      retryTimerRef.current = setTimeout(() => {
        if (!mountedRef.current) return;
        tryLoad(attemptNumber + 1);
      }, RETRY_DELAY);
    };

    img.src = data.url;
  };

  const tooltipText =
    status === "empty"
      ? "Empty slot"
      : status === "ready"
      ? `Ready (Attempts: ${attempts})`
      : status === "failed"
      ? `Failed after ${attempts} attempt${attempts === 1 ? "" : "s"}`
      : `Loading (Attempts: ${attempts})`;

  return (
    <div
      className="image-item"
      style={{ width: SIZE, height: SIZE }}
      aria-label={tooltipText}
      title={tooltipText}
    >
      
      <div className="tooltip">{tooltipText}</div>

      
      {status === "empty" && <div className="circle placeholder" />}

      
      {(status === "loading" || status === "pending") && data && (
        <div className="circle loading">
          <span className="spinner" aria-hidden="true" />
        </div>
      )}

      
      {status === "failed" && data && (
        <div className="circle error">!</div>
      )}

      
      {status === "ready" && data && (
        <img src={data.url} alt="" className="circle img" width={SIZE} height={SIZE} />
      )}
    </div>
  );
}
