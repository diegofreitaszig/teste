import React from "react";
import { useDynamicIconImport } from "../../hooks/useDynamicIconImport.jsx";

export const DynamicIcon = ({ name, className, style }) => {
    const { Icon } = useDynamicIconImport({ name });

    return Icon ? <img src={Icon} alt={name} style={style} className={className} /> : null;
};
