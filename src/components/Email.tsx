import { useRef, useState } from "react";
import { person } from "../data/content";
import { Arrow } from "./Arrow";

export function Email({ className, onOpen }: { className: string; onOpen?: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [result, setResult] = useState<"idle" | "copied" | "manual">("idle");
  const to = encodeURIComponent(person.email);
  const providers = [
    ["Gmail", "https://mail.google.com/mail/?view=cm&fs=1&to=" + to],
    ["Outlook", "https://outlook.live.com/mail/0/deeplink/compose?to=" + to],
    ["Outlook for work", "https://outlook.office.com/mail/deeplink/compose?to=" + to],
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setResult("copied");
    } catch {
      setResult("manual");
    }
  }

  return (
    <>
      <button className={className} aria-haspopup="dialog" onClick={() => {
        onOpen?.();
        setResult("idle");
        dialog.current?.showModal();
      }}>Email me <Arrow angle={-45}/></button>
      <dialog ref={dialog} className="compose" aria-label="Email Saad W." onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}>
        <div>
          <button className="close" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
          <h2>Email me<em>.</em></h2>
          <p>{person.email}</p>
          {providers.map(([label, url]) => (
            <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}<Arrow angle={-45}/></a>
          ))}
          <button onClick={copy} className="copy-address">
            Copy email address
            <span className={result === "copied" ? "confirmed" : ""} aria-hidden="true">
              {result === "copied" ? "✓" : "⧉"}
            </span>
          </button>
          <small role="status">
            {result === "copied" && "Email address copied"}
            {result === "manual" && "Select the address above to copy it."}
          </small>
        </div>
      </dialog>
    </>
  );
}
