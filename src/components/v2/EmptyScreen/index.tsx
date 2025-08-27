import React from "react";
import cn from "classnames";

import NoTickets from "assets/icons/NoTickets.svg?react";
import "./styles.css";

interface Props {
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

const EmptyScreen = ({
  icon = <NoTickets />,
  title,
  description,
  actionButton,
  className,
}: Props) => (
  <div className={cn("empty-screen-container", className)}>
    {icon}
    <div>
      <p>
        <span>{title}</span>
        <span>{description}</span>
      </p>
      {actionButton && (
        <button onClick={actionButton.onClick} type="button">
          {actionButton.label}
        </button>
      )}
    </div>
  </div>
);

export default EmptyScreen;
