import "./modalDelete.css";
import Text from "../text/text";

export default function ModalDelete({ isOpen, onClose }) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-box"  onClick={(e) => e.stopPropagation()}>
                <Text size="lg" weight="bold" color="primary" className="titleDelete">Excluir Hábito?</Text>
                <Text size="sm" weight="regular" color="secondary">Esta ação não pode ser desfeita. O hábito e todo seu histórico serão permanentemente removidos.</Text>
                <div className="buttonsModal">
                    <button className="btn-cancel" onClick={onClose}><Text size="sm" weight="bold" color="primary">Cancelar</Text></button>
                    <button type="submit" className="button-delete">Excluir</button>
                </div>
            </div>
        </div>
    );
}