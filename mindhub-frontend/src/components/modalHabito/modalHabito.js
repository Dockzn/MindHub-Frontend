import "./modalHabito.css";
import Text from "../text/text";
import { useState } from "react";

export default function ModalHabito({ typeModal, typeSave, isOpen, onClose }) {
    const [opcao, setOpcao] = useState("");

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box"  onClick={(e) => e.stopPropagation()}>
                <div className="modal-top">
                    <Text size="lg" weight="bold" color="primary">{typeModal}</Text>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x h-4 w-4" onClick={onClose}><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                </div>
                <Text size="sm" weight="regular" color="secondary">Configure seu hábito e comece a construir sua rotina</Text>

                <form className="modal-form">
                    <label>
                        <div className="obrigatorio">
                            <Text size="sm" weight="bold" color="primary">Título:</Text>
                            <span>*</span>
                        </div>
                        <input type="text" name="title" placeholder="Ex: Meditar 10 minutos" required />
                    </label>

                    <label>
                        <Text size="sm" weight="bold" color="primary">Descrição (opcional): </Text>
                        <textarea name="description" required placeholder="Adicione notas ou detalhes sobre o hábito..." rows={3} />
                    </label>

                    <label>
                        <div className="obrigatorio">
                            <Text size="sm" weight="bold" color="primary">Frequência:</Text>
                            <span>*</span>
                        </div>
                        <div className="selectWrap">
                            <select name="frequencia" required onChange={(e) => setOpcao(e.target.value)}> 
                                <option value='Diaria' id="optionVal">Diária (todos os dias)</option>
                                <option value='Dias especificos' id="optionVal">Dias específicos da semana</option>
                                <option value='X vezes' id="optionVal">X vezes por semana</option>
                            </select>
                        </div>
                    </label>
                    {opcao === 'Dias especificos' && (
                        <>
                        <label>
                            <Text size="sm" weight="bold" color="primary">Selecione os dias: </Text>
                            <div className="diasSemana">
                                <button type='button' className="btn-dias" value='Domingo'>
                                    <Text size="sm" weight="bold">Dom</Text>
                                </button>
                                <button type='button' className="btn-dias" value='Segunda'>
                                    <Text size="sm" weight="bold">Seg</Text>
                                </button>
                                <button type='button' className="btn-dias" value='Terça'>
                                    <Text size="sm" weight="bold">Ter</Text>
                                </button> 
                                <button type='button' className="btn-dias" value='Quarta'>
                                    <Text size="sm" weight="bold">Qua</Text>
                                </button>
                                <button type='button' className="btn-dias" value='Quinta'>
                                    <Text size="sm" weight="bold">Qui</Text>
                                </button>
                                <button type='button' className="btn-dias" value='Sexta'>
                                    <Text size="sm" weight="bold">Sex</Text>
                                </button>
                                <button type='button' className="btn-dias" value='Sábado'>
                                    <Text size="sm" weight="bold">Sáb</Text>
                                </button>
                            </div>
                        </label>
                        </>
                    )}

                    {opcao === 'X vezes' && (
                        <>
                        <label>
                            <Text size="sm" weight="bold" color="primary">Quantas vezes por semana? </Text>
                            <input type="number" name="vezesPorSemana" min={1} max={7} required />
                        </label>
                        </>
                    )}

                    <label>
                        <Text size="sm" weight="bold" color="primary">Horário do lembrete (opcional):</Text>
                        <input type="time" name="horario"></input>
                    </label>

                    <label>
                        <Text size="sm" weight="bold" color="primary">Cor do hábito:</Text>
                        <div className="coresHabito">
                            <button type="button" className="verde" value='verde'></button>
                            <button type="button" className="verdeClaro" value='verdeClaro'></button>
                            <button type="button" className="laranja" value="laranja"></button>
                            <button type="button" className="amarelo" value="amarelo"></button>
                            <button type="button" className="vermelho" value="vermelho"></button>
                        </div>
                    </label>

                    <div className="buttonsModal">
                        <button className="btn-cancel"><Text size="sm" weight="bold" color="primary" onClick={onClose}>Cancelar</Text></button>
                        <button type="submit" className="btn-submit">{typeSave}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
