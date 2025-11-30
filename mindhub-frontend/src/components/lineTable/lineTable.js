import React from "react";
import Text from "../text/text";
import TextOfensiva from "../textOfensiva/textOfensiva";
import LabelFrequencia from "../labelFrequencia/labelFrequencia";
import ButtonDelete from "../buttonDelete/buttonDelete";
import ButtonEdit from "../buttonEdit/buttonEdit";
import Ponto from "../ponto/ponto";
import Label from "../label/label";
import "./lineTable.css";

export default function LineTable({ cor, habito, ofensiva, frequencia, classTaxa, taxa, onEdit, onDelete }){
    return(
        <div className="lineTable">
            <div className="habitoTable">
                <Ponto color={cor}></Ponto>
                <Text size="sm" weight="bold" color="primary">{habito}</Text>
            </div>
            <LabelFrequencia>{frequencia}</LabelFrequencia>
            <TextOfensiva className="primary">{ofensiva}</TextOfensiva>
            <Label className={classTaxa}>{taxa}</Label>
            <div className="botoesTable">
                <ButtonEdit onClick={onEdit}></ButtonEdit>
                <ButtonDelete onClick={onDelete}></ButtonDelete>
            </div>
        </div>
    )
}