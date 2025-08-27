import React from "react";
import cn from "classnames";

import "./styles.css";

interface ButtonContainedProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "content"> {
  content: React.ReactNode;
  tooltipText?: string;
  wrapperClassname?: string;
}

const ButtonContained: React.FC<ButtonContainedProps> = ({
  className,
  wrapperClassname,
  content,
  tooltipText,
  id,
  type = "button",
  ...restProps
}) => {
  return (
    <div
      className={cn(
        restProps.disabled ? "button-container" : "button-contained-3",
        wrapperClassname
      )}
      id={id}
    >
      <button
        className={cn("button-contained", className)}
        type={type}
        {...restProps}
      >
        {content}
      </button>

      {tooltipText && <div className="tooltip-text">{tooltipText}</div>}
    </div>
  );
};

export default ButtonContained;
