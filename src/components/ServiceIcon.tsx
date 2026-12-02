// Line icons for the three services (video, podcast, studio rental).
export function ServiceIcon({ kind }: { kind: "video" | "podcast" | "studio" }) {
  return (
    <svg aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24">
      {kind === "video" ? (
        <>
          <rect height="12" rx="2.5" width="14" x="2" y="6" />
          <path d="m16 10.5 5-3v9l-5-3" />
        </>
      ) : kind === "podcast" ? (
        <>
          <rect height="11" rx="3.5" width="7" x="8.5" y="2.5" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3.5M8.5 21.5h7" />
        </>
      ) : (
        <>
          <path d="M3 21h18M6 21V10l6-6 6 6v11" />
          <path d="M10 21v-5h4v5M9.5 11.5h5" />
        </>
      )}
    </svg>
  );
}
