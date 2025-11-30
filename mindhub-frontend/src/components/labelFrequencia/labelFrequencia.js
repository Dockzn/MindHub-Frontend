import React from "react";
import Text from "../text/text";
import "./labelFrequencia.css";

export default function LabelFrequencia({children}){
    return(
        <div className="frequencia">
            <Text size="xs" color="primary" weight="bold">{children}</Text>
        </div>
    )
}