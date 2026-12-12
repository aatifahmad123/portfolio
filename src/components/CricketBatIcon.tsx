import type { SVGProps } from "react";

/** Cricket bat in lucide line style; viewBox is cropped so it renders slightly larger than neighbouring icons, with stroke reduced to keep line weight matched. */
const CricketBatIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="2 2 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <g transform="rotate(45 12 12)">
      {/* handle */}
      <path d="M12 1v6.5" />
      {/* blade */}
      <rect x="9.5" y="7.5" width="5" height="15" rx="1.5" />
    </g>
  </svg>
);

export default CricketBatIcon;
