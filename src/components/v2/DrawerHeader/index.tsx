import React from "react";
import cn from "classnames";

import CloseIcon from "../../../assets/icons/close.svg?react";

import "./styles.css";

interface Props {
  title: string;
  onClose: () => void;
  removeSidePadding?: boolean;
}

const DrawerHeader: React.FC<Props> = ({
  title,
  onClose,
  removeSidePadding,
}) => (
  <div
    className={cn("drawer-header", {
      "remove-side-padding": removeSidePadding,
    })}
  >
    {title}
    <button onClick={onClose}>
      <CloseIcon />
    </button>
  </div>
);

export default DrawerHeader;
