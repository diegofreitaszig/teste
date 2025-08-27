import React from "react";

import EmptyTableIcon from "assets/icons/empty.svg?react";

import "./styles.css";

const EmptyTable = ({
  onClick,
  title,
  text,
  button,
  icon = <EmptyTableIcon />,
}: {
  title: string;
  text?: string;
  button?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}) => (
  <div className="empty-table-wrapper">
    {icon}
    <div>
      <p className="empty-table-title">{title}</p>
      {text && <p>{text}</p>}
      {onClick && button && <button onClick={onClick}>{button}</button>}
    </div>
  </div>
);

export default EmptyTable;
