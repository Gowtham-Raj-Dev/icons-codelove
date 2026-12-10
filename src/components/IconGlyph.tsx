import type { IconFrameMode } from "@/lib/catalog";
import type { SvgNodeTuple } from "@/lib/catalog/types";

export function SvgNodes({ nodes }: { nodes: SvgNodeTuple[] }) {
  return (
    <>
      {nodes.map(([Tag, attrs], idx) => {
        const Element = Tag as React.ElementType;
        return <Element key={idx} {...attrs} />;
      })}
    </>
  );
}

export function IconGlyph({
  nodes,
  size = 24,
  strokeWidth = 2,
  color = "#0f172a",
  frame = "bare",
  className = "",
}: {
  nodes: SvgNodeTuple[];
  size?: number;
  strokeWidth?: number;
  color?: string;
  frame?: IconFrameMode;
  className?: string;
}) {
  if (frame === "bare") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <SvgNodes nodes={nodes} />
      </svg>
    );
  }

  const fillBg = frame === "tinted" ? `${color}18` : "#ffffff";
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {frame === "circle" ? (
        <circle cx="18" cy="18" r="17" fill={fillBg} stroke={color} strokeOpacity="0.22" strokeWidth="1.2" />
      ) : (
        <rect x="1" y="1" width="34" height="34" rx="9" fill={fillBg} stroke={color} strokeOpacity="0.22" strokeWidth="1.2" />
      )}
      <g
        transform="translate(6 6)"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <SvgNodes nodes={nodes} />
      </g>
    </svg>
  );
}
