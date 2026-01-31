import React from "react";
import { cn } from "../../lib/utils";

/**
 * @typedef {Object} PulsatingButtonProps
 * @property {string} [pulseColor="#808080"] - Color of the pulse effect
 * @property {string} [duration="1.5s"] - Duration of the pulse animation
 * @extends {React.ButtonHTMLAttributes<HTMLButtonElement>}
 */

export const PulsatingButton = React.forwardRef(
  (
    {
      className,
      children,
      pulseColor = "#808080",
      duration = "1.5s",
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative flex cursor-pointer items-center justify-center rounded-lg bg-primary px-4 py-2 text-center text-primary-foreground",
          className,
        )}
        style={
          {
            "--pulse-color": pulseColor,
            "--duration": duration,
          }
        }
        {...props}
      >
        <div className="relative z-10">{children}</div>
        <div className="absolute left-1/2 top-1/2 size-full -translate-x-1/2 -translate-y-1/2 animate-custom-pulse rounded-lg bg-inherit" />
      </button>
    );
  },
);

PulsatingButton.displayName = "PulsatingButton";