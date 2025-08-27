import React, { useState } from "react";

import Copy from "assets/icons/copy_btn.svg?react";
import Check from "assets/icons/Check.svg?react";

import "./styles.css";

const CopyToClipboard = ({ copy }: { copy: string }) => {
  const [icon, setIcon] = useState("initialIcon");

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    copyToClipboard();

    setIcon("clickedIcon");

    setTimeout(() => {
      setIcon("initialIcon");
    }, 2000);
  };

  const copyToClipboard = () => navigator.clipboard.writeText(copy);

  return (
    <button
      onClick={handleClick}
      className="copy-button"
      data-testid="promoCode-copyCode-button"
    >
      {icon === "initialIcon" ? (
        <Copy />
      ) : (
        <span className="check-icon">
          <span className="custom-tooltip">Código copiado!</span>
          <Check />
        </span>
      )}
    </button>
  );
};

export default CopyToClipboard;
