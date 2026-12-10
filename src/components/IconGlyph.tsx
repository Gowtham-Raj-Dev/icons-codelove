import { useId } from "react";
import type { CustomPackIconAsset, DesignStyleLevel, SvgNodeTuple } from "@/lib/catalog/types";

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
  styleLevel = "outline",
  className = "",
}: {
  nodes: SvgNodeTuple[];
  size?: number;
  strokeWidth?: number;
  color?: string;
  styleLevel?: DesignStyleLevel;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");

  if (styleLevel === "outline" || styleLevel === "duotone") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={styleLevel === "duotone" ? color : "none"}
        fillOpacity={styleLevel === "duotone" ? 0.16 : undefined}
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

  if (styleLevel === "brutal") {
    return (
      <svg width={size} height={size} viewBox="0 0 38 38" fill="none" className={className} aria-hidden="true">
        <rect x="5" y="5" width="31" height="31" rx="7" fill={color} />
        <rect x="2" y="2" width="31" height="31" rx="7" fill="#ffffff" stroke={color} strokeWidth="2" />
        <g transform="translate(5.5 5.5)" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <SvgNodes nodes={nodes} />
        </g>
      </svg>
    );
  }

  if (styleLevel === "terminal") {
    return (
      <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="2" width="32" height="32" rx="8" fill="#09090b" stroke={color} strokeWidth="1.5" />
        <g transform="translate(6 6)" stroke="#38bdf8" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <SvgNodes nodes={nodes} />
        </g>
      </svg>
    );
  }

  const gradId = `sq_${uid}`;
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      {styleLevel === "squircle" && (
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
      )}
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="10"
        fill={styleLevel === "squircle" ? `url(#${gradId})` : color}
      />
      <g
        transform="translate(6 6)"
        stroke="#ffffff"
        strokeWidth={Math.max(1.75, strokeWidth)}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <SvgNodes nodes={nodes} />
      </g>
    </svg>
  );
}

export function PackIconGlyph({
  item,
  size = 38,
  className = "",
}: {
  item: CustomPackIconAsset;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={item.viewBox}
      fill="none"
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: item.svgBody }}
    />
  );
}
