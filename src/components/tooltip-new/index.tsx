import React, { HTMLAttributes, ReactNode } from "react";
import ReactTooltip, { TooltipProps } from "react-tooltip";
import "./styles.css";

type Props = TooltipProps & {
  children: ReactNode;
  text: string;
  wrapperClassName?: HTMLAttributes<HTMLDivElement>["className"];
  hideTooltip?: boolean;
  backgroundColor?: string;
};

export const Tooltip: React.FC<Props> = ({
  children,
  text,
  wrapperClassName,
  hideTooltip = false,
  backgroundColor = "#2F2E33",
  ...rest
}) => {
  return hideTooltip ? (
    children
  ) : (
    <div className={wrapperClassName}>
      <ReactTooltip
        place="top"
        type="dark"
        effect="solid"
        backgroundColor={backgroundColor}
        {...rest}
        className="ttip"
      />
      <div data-tip={text} className="tip-text">
        {children}
      </div>
    </div>
  );
};
