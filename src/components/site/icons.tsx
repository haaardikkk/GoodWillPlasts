const base = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, viewBox: "0 0 24 24", width: 22, height: 22, style: { flex: "none" } } as const;

export const PhoneIcon = () => <svg {...base}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" /></svg>;
export const WhatsAppIcon = () => <svg {...base}><path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3z" /><path d="M9 8.5c0 4 2.5 6.5 6.5 6.5l.5-2-2.2-.8-.9.9c-1.2-.5-1.9-1.3-2.4-2.4l.9-.9L10.8 8z" /></svg>;
export const PinIcon = () => <svg {...base}><path d="M12 21s7-6.5 7-11.5a7 7 0 0 0-14 0C5 14.5 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
export const MailIcon = () => <svg {...base}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>;
export const ArrowIcon = () => <svg {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const DownloadIcon = () => <svg {...base}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>;
