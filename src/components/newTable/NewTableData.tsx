import cn from "classnames";
import React from "react";

interface NewTableDataProps {
  children: React.ReactNode;
  className?: string;
  textAlign?: "left" | "center" | "right";
  width?: string;
}

const NewTableData: React.FC<NewTableDataProps> = ({
  children,
  className,
  textAlign = "left",
  width,
}) => (
  <td
    className={cn("new-table-data", `text-align-${textAlign}`, className)}
    style={{ width }}
  >
    {children}
  </td>
);

export default NewTableData;
