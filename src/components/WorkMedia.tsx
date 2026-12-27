import { useEffect, useRef, useState } from "react";
import type { Project } from "../data/content";

export function WorkMedia({ project }: { project: Project }) {
  const [started, setStarted] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const player = video.current;
    if (!player) return;

    player.focus({ preventScroll: true });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.pause();
    });
    observer.observe(player);
    return () => observer.disconnect();
  }, [started]);

  const preview = (
    <img src={project.plate} loading="lazy" decoding="async"
      alt={project.demo ? "" : project.title + " interface"} />
  );
  if (!project.demo) return preview;

  // Keep the video element and its decoder off the page until a visitor asks to play it.
  if (!started) {
    return (
      <button className="demo-preview" aria-label={"Play " + project.title + " demo"}
        onClick={() => setStarted(true)}>
        {preview}
        <span className="play">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M4 1v14l10-7z"/>
          </svg>
          Play demo
        </span>
      </button>
    );
  }

  return (
    <video ref={video} src={project.demo} poster={project.plate}
      aria-label={project.title + " demo"} controls autoPlay muted playsInline />
  );
}
