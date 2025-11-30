import React from "react";
import Text from "../text/text";
import Label from "../label/label";
import ProgressBar from '../../components/progressBar/progressBar';
import "./card.css";

export default function Card({ value, title, subtitle, label, typeLabel='default', fraction, diasRestantes, dataConclusao }){
    const classe = `card card-${typeLabel}`.trim();
    return(
        <>
            <div className={classe}>
                <div className="top">
                    <Text size="lg" weight="bold" color="primary">{title}</Text> 
                    <Label className={typeLabel}>{label}</Label>
                </div>
                <Text size="sm" weight="regular" color="secondary">{subtitle}</Text> 
                {typeLabel==='default' && (
                    <>
                        <div className="progress">
                            <Text size="sm" weight="regular" color="secondary">Progresso</Text> 
                            <Text size="md" weight="bold" color="primary">{fraction}</Text> 
                        </div>
                        <ProgressBar valor={value}></ProgressBar>
                        <div className="top">
                            <Text size="xs" weight="regular" color="secondary">{value}% completo</Text> 
                            <div className="diasRestantes">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar h-3 w-3"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
                                <Text size="xs" weight="regular" color="secondary" className="textDias">{diasRestantes} dias restantes</Text> 
                            </div>
                        </div>
                    </>
                )}
                {typeLabel==='done' && (
                    <>
                        <div className="dataConclusao">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar h-3 w-3"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path></svg>
                            <Text size="xs" weight="regular" color="secondary" className="textDias">Concluída em {dataConclusao}</Text> 
                        </div>
                    </>
                )}
            </div>
        </>
    )
}