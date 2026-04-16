export const ArrowRight = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ChevronDown = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const BRODIE_B_DARK = "https://cdn.prod.website-files.com/6921d2c2bd3b56136200df40/6921d2c2bd3b56136200e036_Brodie_Icon.svg";
const BRODIE_B_WHITE = "https://cdn.prod.website-files.com/6921d2c2bd3b56136200df40/69a89a46fa2d0409248fc26f_brodie-b-white.svg";

export const BMark = ({
  className = "",
  invert = false,
  size = 34,
}: {
  className?: string;
  invert?: boolean;
  size?: number;
}) => (
  /* eslint-disable-next-line @next/next/no-img-element */
  <img
    className={className}
    src={invert ? BRODIE_B_WHITE : BRODIE_B_DARK}
    alt="Brodie"
    width={size}
    height={size}
    style={{ display: "block", width: size, height: size }}
  />
);
