import type { PathInfo } from "roughjs/bin/core";

type RoughPathsProps = {
  readonly paths: readonly PathInfo[];
  readonly dash?: string;
};

export function RoughPaths({ paths, dash }: RoughPathsProps) {
  return (
    <>
      {paths.map((path, index) => (
        <path
          key={index}
          d={path.d}
          stroke={path.stroke}
          strokeWidth={path.strokeWidth}
          fill={path.fill ?? "none"}
          strokeDasharray={path.fill && path.fill !== "none" ? undefined : dash}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </>
  );
}
