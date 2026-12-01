import type { SVGProps } from "react";

const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
type P = SVGProps<SVGSVGElement>;

export const IconBag = (p: P) => (
  <svg {...base} {...p}><path d="M5 8h14l1 12.5H4L5 8Z" /><path d="M8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5" /></svg>
);
export const IconSearch = (p: P) => (
  <svg {...base} {...p}><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
);
export const IconHeart = ({ on, ...p }: P & { on?: boolean }) => (
  <svg {...base} {...p} fill={on ? "currentColor" : "none"}><path d="M12 20.3C5.6 15.9 3.2 12.6 3.2 9.3A4.6 4.6 0 0 1 12 7.2a4.6 4.6 0 0 1 8.8 2.1c0 3.3-2.4 6.6-8.8 11Z" /></svg>
);
export const IconClose = (p: P) => (
  <svg {...base} {...p}><path d="M5 5l14 14M19 5 5 19" /></svg>
);
export const IconArrow = (p: P) => (
  <svg {...base} {...p}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);
export const IconPlus = (p: P) => (
  <svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconMinus = (p: P) => (
  <svg {...base} {...p}><path d="M5 12h14" /></svg>
);
export const IconWhatsApp = (p: P) => (
  <svg {...base} {...p} fill="currentColor" stroke="none"><path d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.6 21.4l4.8-1.25A9.4 9.4 0 1 0 12 2.5Zm0 1.7a7.7 7.7 0 1 1-3.95 14.3l-.3-.17-2.8.73.75-2.7-.2-.3A7.7 7.7 0 0 1 12 4.2Zm-3.2 3.6c-.17 0-.45.06-.69.32-.24.26-.9.88-.9 2.15 0 1.26.92 2.49 1.05 2.66.13.17 1.8 2.86 4.44 3.9 2.2.87 2.64.7 3.12.65.48-.04 1.54-.63 1.76-1.24.22-.6.22-1.12.15-1.23-.06-.1-.23-.17-.49-.3-.26-.13-1.54-.76-1.78-.84-.24-.09-.41-.13-.58.13-.17.26-.67.84-.82 1.01-.15.17-.3.2-.56.07-.26-.13-1.1-.4-2.09-1.29-.77-.69-1.3-1.54-1.45-1.8-.15-.26-.01-.4.12-.53.12-.12.26-.3.39-.45.13-.15.17-.26.26-.43.09-.17.04-.32-.02-.45-.07-.13-.58-1.4-.8-1.92-.2-.5-.41-.43-.56-.44h-.5Z" /></svg>
);
export const IconInstagram = (p: P) => (
  <svg {...base} {...p}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></svg>
);
export const IconFacebook = (p: P) => (
  <svg {...base} {...p}><path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.3h2.5V21H14v-6.7h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5Z" /></svg>
);
