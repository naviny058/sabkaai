import React from "react";
import { cn } from "../../lib/utils";
interface HeadingProps {
  children: React.ReactNode;
  className?: string;
  tag?: "h1" | "h2";
}
function Heading({ children, className, tag = "h2" }: HeadingProps) {
  const Tag = tag;
  return (
    <Tag
      className={cn(
        "text-2xl font-[1000] tracking-wide text-gray-50  md:text-3xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export default Heading;
