import React from "react";
import Text from "../text/text";
import "./label.css";

export default function Label({children, className = "default"}){
    const classe = `label label-${className}`.trim();
    return(
        <div className={classe}>
            <Text size="xs" color="primary" weight="bold">{children}</Text>
        </div>
    )
}