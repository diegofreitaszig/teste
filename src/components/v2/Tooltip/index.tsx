import React from "react";
import cn from "classnames";

import TooltipSvg from "assets/icons/tooltip.svg?react";

import "./styles.css";

interface TooltipProps {
  icon?: string | React.ReactNode;
  content: string | React.ReactNode;
  position?: "center" | "right";
  className?: string;
  contentClassName?: string;
  hideTooltip?: boolean;
}

// TODO: make icon come as children
const Tooltip: React.FC<TooltipProps> = ({
  content,
  icon = <TooltipSvg />,
  position = "center",
  className,
  contentClassName,
  hideTooltip = false,
}) => (
  <div className={cn("v2-tooltip", className)}>
    {icon}
    <div
      className={cn(
        "v2-tooltip-content",
        `v2-tooltip-content-${position}`,
        contentClassName,
        {
          "v2-tooltip-content-hidden": hideTooltip,
        }
      )}
    >
      {typeof content === "string" ? <span>{content}</span> : content}
    </div>
  </div>
);

export default Tooltip;
