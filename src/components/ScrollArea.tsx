import React from "react";

interface ScrollAreaProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxHeight?: string | number;
}

export const ScrollArea: React.FC<ScrollAreaProps> = ({ children, className = "", style = {}, maxHeight = "60vh" }) => {
  return (
    <div
      className={`overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-300 scrollbar-track-gray-100 ${className}`}
      style={{ maxHeight, ...style }}
    >
      {children}
    </div>
  );
};
