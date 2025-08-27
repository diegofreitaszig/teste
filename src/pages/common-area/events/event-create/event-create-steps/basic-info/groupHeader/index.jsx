import PropTypes from "prop-types";
import React from "react";
import "./styles.css";

GroupHeader.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  hr: PropTypes.bool,
  tclass: PropTypes.string,
  dclass: PropTypes.string,
  clickableText: PropTypes.string,
  isWhitelabel: PropTypes.bool,
};

export function GroupHeader({ title, description, hr, tclass, dclass }) {
  return (
    <div className="d-flex flex-column">
      <p className={tclass}>{title}</p>
      <p className={dclass}>{description}</p>
      {hr && <hr className="hr"></hr>}
    </div>
  );
}
