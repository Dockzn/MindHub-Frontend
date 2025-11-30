import "../modalHabito/modalHabito";
import Text from "../text/text";

export default function ModalMeta({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box"  onClick={(e) => e.stopPropagation()}>
                <div className="modal-top">
                    <Text size="lg" weight="bold" color="primary">Criar Nova Meta</Text>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x h-4 w-4" onClick={onClose}><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                </div>
                <Text size="sm" weight="regular" color="secondary">Configure uma nova meta e supere seus limites</Text>

                <form className="modal-form">
                    <label>
                        <div className="obrigatorio">
                            <Text size="sm" weight="bold" color="primary">Título:</Text>
                            <span>*</span>
                        </div>
                        <input type="text" name="title" placeholder="Ex: Completar 30 dias de meditação" required />
                    </label>

                    <label>
                        <Text size="sm" weight="bold" color="primary">Descrição (opcional): </Text>
                        <textarea name="description" required placeholder="Adicione notas ou detalhes sobre a meta..." rows={3} />
                    </label>

                    <label>
                        <div className="obrigatorio">
                            <Text size="sm" weight="bold" color="primary">Ligada ao hábito:</Text>
                            <span>*</span>
                        </div>
                        <div className="selectWrap">
                            <select name="habitoMeta"> 
                                <option value='Meditar 10 minutos' id="optionVal">Meditar 10 minutos</option>
                                <option value='Ler 20 páginas' id="optionVal">Ler 20 páginas</option>
                                <option value='Exercício físico' id="optionVal">Exercício físico</option>
                                <option value='Beber 2L de água' id="optionVal">Beber 2L de água</option>
                                <option value='Estudar programação' id="optionVal">Estudar programação</option>
                            </select>
                        </div>
                    </label>

                    <label>
                        <div className="obrigatorio">
                            <Text size="sm" weight="bold" color="primary">Área da Meta:</Text>
                            <span>*</span>
                        </div>
                        <input type="text" name="areaHabito" placeholder="Ex: Saúde, Fitness, Educação, ..." required />
                    </label>   

                    <label>
                        <div className="obrigatorio">
                            <Text size="sm" weight="bold" color="primary">Quantidade de dias:</Text>
                            <span>*</span>
                        </div>
                        <input type="text" name="qtdDias" placeholder="Quantos dias pretende manter esse hábito?" required />
                    </label>                     

                    <div className="buttonsModal">
                        <button className="btn-cancel"><Text size="sm" weight="bold" color="primary" onClick={onClose}>Cancelar</Text></button>
                        <button type="submit" className="btn-submit">Criar Meta</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
