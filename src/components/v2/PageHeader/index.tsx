import React from "react";
import cn from "classnames";
import "./styles.css";

interface Props {
  title: string;
  subtitle: string;
  children?: React.ReactNode;
  className?: string;
}

// TODO: add action button
const PageHeader = ({ title, subtitle, children, className }: Props) => (
  <div className={cn("page-header-container", className)}>
    <div className="page-header-titles-container">
      <span className="page-header-title">{title}</span>
      <span className="page-header-subtitle">{subtitle}</span>
    </div>
    {children}
  </div>
);

export default PageHeader;
