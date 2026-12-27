export function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" style={{ rotate: angle + "deg" }}>
      <path d="M4 12h16m-7-7 7 7-7 7" />
    </svg>
  );
}
