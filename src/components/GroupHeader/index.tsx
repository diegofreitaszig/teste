import React, { CSSProperties, useState } from "react";
import cn from "classnames";
import "./styles.css";
import ImageInstructionsModal from "components/imageInstructionsModal";

interface Props {
  title: string;
  hr?: boolean;
  tclass: string;
  dclass?: string;
  clickableText?: string;
  description?: string;
  isWhitelabel?: boolean;
  style?: CSSProperties;
  hrStyle?: CSSProperties;
  descriptionGray?: boolean;
}

export function GroupHeader({
  title,
  description,
  hr,
  tclass,
  dclass,
  clickableText,
  isWhitelabel,
  style,
  hrStyle,
  descriptionGray = false,
}: Props) {
  const [showModal, setShowModal] = useState(false);
  const toggleModal = () => setShowModal((prevShowModal) => !prevShowModal);
  return (
    <div className={cn("d-flex flex-column")} style={style}>
      <p className={tclass}>{title}</p>
      {description && (
        <p className={cn(dclass, { "description-gray": descriptionGray })}>
          {description}{" "}
          {clickableText && (
            <span className="clickable-text" onClick={toggleModal}>
              {clickableText}
            </span>
          )}
        </p>
      )}
      {hr && <hr style={hrStyle} className="hr"></hr>}
      {!isWhitelabel && (
        <ImageInstructionsModal show={showModal} handleClose={toggleModal} />
      )}
    </div>
  );
}
