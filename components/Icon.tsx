import type { IconName } from "@/types";
import type { ReactNode } from "react";

const paths: Record<IconName, ReactNode> = {
  arrow: <><path d="M4.5 12h14" /><path d="m13 6.5 5.5 5.5-5.5 5.5" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  close: <><path d="m6 6 12 12" /><path d="M18 6 6 18" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.3" /><path d="m16 16 4.3 4.3" /></>,
  pin: <><path d="M20 10c0 5.5-8 11-8 11S4 15.5 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.3" /></>,
  phone: <path d="M7.2 3.8 4.5 5.2c-.7.4-.9 1.3-.6 2 2.7 6.3 7.6 11.2 13.9 13.9.8.3 1.6.1 2-.6l1.4-2.7c.4-.7.1-1.7-.7-2l-3.3-1.4c-.7-.3-1.5-.1-1.9.5l-1.1 1.4a15 15 0 0 1-4.6-4.6l1.4-1.1c.6-.5.8-1.2.5-1.9L9.2 4.5c-.3-.8-1.3-1.1-2-.7Z" />,
  mail: <><rect x="3.2" y="5" width="17.6" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  instagram: <><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.8" r=".8" fill="currentColor" stroke="none" /></>,
  facebook: <path d="M13.7 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5H17V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V13h2.8v8h3.4Z" />,
  youtube: <><path d="M20.4 7.4a2.5 2.5 0 0 0-1.7-1.8C17.2 5.2 12 5.2 12 5.2s-5.2 0-6.7.4a2.5 2.5 0 0 0-1.7 1.8 26 26 0 0 0-.4 4.6 26 26 0 0 0 .4 4.6 2.5 2.5 0 0 0 1.7 1.8c1.5.4 6.7.4 6.7.4s5.2 0 6.7-.4a2.5 2.5 0 0 0 1.7-1.8 26 26 0 0 0 .4-4.6 26 26 0 0 0-.4-4.6Z" /><path d="m10 15 5-3-5-3v6Z" fill="currentColor" stroke="none" /></>,
  movement: <><circle cx="12" cy="4.3" r="1.6" /><path d="m12 7 2.5 4 4 .7M12 8l-2.5 3-3.4 1.4M12 8v5l-3 3 1 4M12 13l3 2.6 3 .5M7.4 12.3l-2 4.2" /></>,
  hands: <><path d="M8.5 12.2V5.5a1.4 1.4 0 0 1 2.8 0v4.1-5.4a1.4 1.4 0 0 1 2.8 0v5.4-4.2a1.4 1.4 0 0 1 2.8 0v5.1-2.2a1.4 1.4 0 0 1 2.8 0v5.3c0 4-2.8 6.9-6.8 6.9h-1c-2.3 0-3.5-1.1-4.7-2.8L4 13.6a1.5 1.5 0 0 1 2.3-1.9l2.2 2.4" /></>,
  speech: <><path d="M4 17.8 2.8 21l4.1-1.3a10 10 0 0 0 4.1.8c5.2 0 9.5-3.4 9.5-7.7S16.2 5 11 5 1.5 8.5 1.5 12.8c0 1.8.9 3.6 2.5 5Z" /><path d="M15.5 4.3c1.2-.8 2.7-1.2 4.3-1.2 4.1 0 7.5 2.6 7.5 5.8 0 1.4-.6 2.7-1.6 3.7l.7 2.5-3.1-1a9 9 0 0 1-2.8.6" transform="translate(-2 -1) scale(.88)" /></>,
  brain: <><path d="M12 4.1a3.3 3.3 0 0 0-6.1 1.8A3.6 3.6 0 0 0 4.4 12a3.6 3.6 0 0 0 1.5 6.1A3.3 3.3 0 0 0 12 20" /><path d="M12 4.1a3.3 3.3 0 0 1 6.1 1.8 3.6 3.6 0 0 1 1.5 6.1 3.6 3.6 0 0 1-1.5 6.1A3.3 3.3 0 0 1 12 20M12 4v16M8 8.5c1.4 0 2 .8 2 2M16 8.5c-1.4 0-2 .8-2 2M8.5 15.5c1.2-.2 1.8-.8 1.8-1.8M15.5 15.5c-1.2-.2-1.8-.8-1.8-1.8" /></>,
  sun: <><circle cx="12" cy="12" r="3.6" /><path d="M12 2v3m0 14v3M4.9 4.9 7 7m10 10 2.1 2.1M2 12h3m14 0h3M4.9 19.1 7 17m10-10 2.1-2.1" /></>,
  person: <><circle cx="12" cy="4.4" r="1.8" /><path d="m12 7 2.5 4.1 3.8.8M12 7l-2.5 4.1-4 .8M12 7v6m0 0-2.8 3.2.9 4.1m1.9-7.3 2.8 3.2-.9 4.1" /></>,
  leaf: <><path d="M19.5 4.5C11 4.5 5 7.2 5 13.4c0 3.5 2.4 5.8 5.5 5.8 5.7 0 8.9-6.4 9-14.7Z" /><path d="M4 21c3.7-5.5 7.4-8.7 13-11" /></>,
  gym: <><path d="M4 8v8m3-11v14m10-14v14m3-11v8M7 12h10" /></>,
  group: <><circle cx="12" cy="7" r="2.8" /><circle cx="4.5" cy="9" r="2.1" /><circle cx="19.5" cy="9" r="2.1" /><path d="M5.8 20v-1.7a6.2 6.2 0 0 1 12.4 0V20M1.7 19v-1.2a3 3 0 0 1 3-3h.9m16.7 4.2v-1.2a3 3 0 0 0-3-3h-.9" /></>,
  door: <><path d="M5 21V3.5h14V21M5 21h14M9 21v-8h6v8" /><circle cx="16.3" cy="10.5" r=".6" fill="currentColor" stroke="none" /></>,
  spark: <><path d="m12 2 1.6 6.4L20 10l-6.4 1.6L12 18l-1.6-6.4L4 10l6.4-1.6L12 2Z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" /></>,
  check: <><circle cx="12" cy="12" r="9" /><path d="m8 12.2 2.6 2.5 5.5-5.4" /></>,
  heart: <path d="M20.5 8.7c0 5-8.5 11-8.5 11s-8.5-6-8.5-11A4.5 4.5 0 0 1 12 6.8a4.5 4.5 0 0 1 8.5 1.9Z" />,
};

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}
