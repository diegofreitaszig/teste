import React from "react";
import cn from "classnames";

import "./styles.css";

interface Props {
  title: string;
  description: string;
  icon: React.ReactNode;
  fill?: boolean;
}

const FormHeader = ({ title, description, icon, fill = false }: Props) => (
  <div className="form-header">
    <div className={cn("form-header-icon", { "form-header-icon--fill": fill })}>
      {icon}
    </div>

    <div className="form-header-content">
      <span className="form-header-title">{title}</span>
      <span className="form-header-description">{description}</span>
    </div>
  </div>
);

export default FormHeader;
