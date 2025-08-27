import React from "react";
import "./styles.css";

const EmptyData = ({ title, text }) => (
  <div id="empty-data" className="card-content text-center">
    <div>{title}</div>
    <div>{text}</div>
  </div>
);

export default EmptyData;
