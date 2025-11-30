import React from "react";
import "./table.css";
import Text from "../text/text";
import TextOfensiva from "../textOfensiva/textOfensiva";

export default function Table({children}){
    return(
        <div className="table">
            <div className="titleTable">
                <Text size="sm" weight="bold" color='secondary' className="habito">Hábito</Text>
                <Text size="sm" weight="bold" color='secondary'>Frequência</Text>
                <TextOfensiva className="secondary">Ofensiva</TextOfensiva>
                <Text size="sm" weight="bold" color='secondary'>Taxa de Conclusão</Text>
                <Text size="sm" weight="bold" color='secondary'>Ações</Text>
            </div>
            {children}
        </div>
    ) 
}