const paths = {
  arrow: "M4 12h16M14 6l6 6-6 6", left: "M20 12H4M10 6l-6 6 6 6", down: "M6 9l6 6 6-6", close: "M5 5l14 14M19 5L5 19",
  menu: "M3 8h18M3 16h18", pause: "M9 5v14M15 5v14", play: "M8 5l11 7-11 7z", plus: "M12 5v14M5 12h14",
  phone: "M5 3h4l2 5-2.5 1.6a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2.2 2A16 16 0 013 5.200 2 2 0 015 3z",
  chat: "M3.500 20.500l1.300-4.500a8.500 8.500 0 113.300 3.200zM9 8.500c0 3.500 3 6.500 6.500 6.500l.8-1.700-2.200-1.100-.9.900a5 5 0 01-2.300-2.300l.9-.9L10.700 7.700z",
};
export default function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
