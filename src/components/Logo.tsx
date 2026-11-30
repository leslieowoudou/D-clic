import { brand } from "@/config";

export function Logo({ size = 30, label = true }: { size?: number; label?: boolean }) {
  return (
    <>
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="32" fill="#6366F1" />
        <path d="M32 12c-8 0-14 6-14 13 0 5 3 8 5 11 1 2 1 3 1 5h16c0-2 0-3 1-5 2-3 5-6 5-11 0-7-6-13-14-13z" fill="#fff" />
        <rect x="25" y="44" width="14" height="4" rx="2" fill="#fff" />
        <rect x="27" y="50" width="10" height="4" rx="2" fill="#fff" />
      </svg>
      {label && <b>{brand.name}</b>}
    </>
  );
}
