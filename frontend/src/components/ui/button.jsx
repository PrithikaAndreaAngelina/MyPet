import React from "react";

export function Button({ asChild = false, className = "", children, ...props }) {
  const classes = `inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-black disabled:pointer-events-none disabled:opacity-50 bg-[var(--primary)] text-[var(--primary-foreground)] shadow hover:opacity-90 h-10 px-4 py-2 ${className}`;

  if (asChild) {
    return React.cloneElement(children, { className: `${children.props.className || ""} ${classes}`.trim(), ...props });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
