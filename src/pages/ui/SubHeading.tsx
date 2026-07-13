import React from "react";
import { cn } from "../../lib/utils";
interface HeadingProps {
  children: React.ReactNode;
  className?: string;
  tag?: "p";
}
function SubHeading({ children, className, tag = "p" }: HeadingProps) {
  const Tag = tag;
  return (
    <Tag
      className={cn(
        "text-sm tracking-tight max-w-sm my-2 text-neutral-500",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

export default SubHeading;
