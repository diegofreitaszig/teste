import cn from "classnames";
import React from "react";

interface NewTableRowProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  textAlign?: "left" | "center" | "right";
  dataTestId?: string;
  checked?: boolean;
}

const NewTableRow: React.FC<NewTableRowProps> = ({
  children,
  onClick = null,
  className = "",
  textAlign = "left",
  dataTestId = "table-row",
  checked = false,
}) => (
  <tr
    onClick={onClick ? onClick : null}
    className={cn("new-table-row", `text-align-${textAlign}`, className, {
      checked,
    })}
    data-testid={dataTestId}
  >
    {children}
  </tr>
);

export default NewTableRow;
