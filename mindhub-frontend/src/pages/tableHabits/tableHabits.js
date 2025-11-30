import "./tableHabits.css";
import Text from "../../components/text/text";
import ButtonMore from "../../components/buttonMore/buttonMore";
import ButtonDelete from "../../components/buttonDelete/buttonDelete";
import ButtonEdit from "../../components/buttonEdit/buttonEdit";
import Label from "../../components/label/label";
import LabelFrequencia from "../../components/labelFrequencia/labelFrequencia";
import Ponto from "../../components/ponto/ponto";
import TextOfensiva from "../../components/textOfensiva/textOfensiva";
import Table from "../../components/table/table";
import LineTable from "../../components/lineTable/lineTable";
import ModalHabito from "../../components/modalHabito/modalHabito";
import ModalDelete from "../../components/modalDelete/modalDelete";
import { useState } from "react";

function TableHabits() {
    const [isModalMoreOpen, setIsModalMoreOpen] = useState(false);
    const [isModalEditOpen, setIsModalEditOpen] = useState(false);
    const [isModalDeleteOpen, setIsModalDeleteOpen] = useState(false);

    function openMoreModal() {
        setIsModalMoreOpen(true);
    }

    function closeMoreModal() {
        setIsModalMoreOpen(false);
    }

    function openEditModal() {
        setIsModalEditOpen(true);
    }

    function closeEditModal() {
        setIsModalEditOpen(false);
    }

    function openModalDelete() {
        setIsModalDeleteOpen(true);
    }

    function closeModalDelete() {
        setIsModalDeleteOpen(false);
    }

    return (
        <div className='container'>
            <div className='header'>
                <div className='head-txt'>
                    <Text size='2xl' color='primary' weight='bolder'>Gerenciar Hábitos</Text>
                    <Text size='md' color='secondary' weight='regular'>Visualize e organize todos os seus hábitos</Text>
                </div>
                <div className='head-btn'>
                    <ButtonMore onClick={openMoreModal}>Novo Hábito</ButtonMore>
                </div>
            </div>
            <div className="div-table">
                <Text size="xl" weight="bold" color="primary">Todos os Hábitos (5)</Text>
                <Table>
                    <LineTable cor='verde' habito='Meditar 10 minutos' frequencia='Diária' ofensiva='15' classTaxa='sucess' taxa='87%' onEdit={openEditModal} onDelete={openModalDelete}></LineTable>
                    <LineTable cor='verdeClaro' habito='Ler 20 páginas' frequencia='Diária' ofensiva='8' classTaxa='default' taxa='75%' onEdit={openEditModal} onDelete={openModalDelete}></LineTable>
                    <LineTable cor='laranja' habito='Exercício físico' frequencia='Seg, Qua, Sex' ofensiva='22' classTaxa='sucess' taxa='92%'  onEdit={openEditModal} onDelete={openModalDelete}></LineTable>
                    <LineTable cor='verde' habito='Beber 2L de água' frequencia='Diária' ofensiva='30' classTaxa='sucess' taxa='95%' onEdit={openEditModal} onDelete={openModalDelete}></LineTable><LineTable cor='amarelo' habito='Estudar programação' frequencia='5x/semana' ofensiva='12' classTaxa='default' taxa='68%' onEdit={openEditModal} onDelete={openModalDelete}></LineTable>
                </Table>
            </div>
            <ModalHabito typeModal='Novo Hábito' typeSave='Criar Hábito' isOpen={isModalMoreOpen} onClose={closeMoreModal}></ModalHabito>
            <ModalHabito typeModal='Editar Hábito' typeSave='Salvar Alterações' isOpen={isModalEditOpen} onClose={closeEditModal}></ModalHabito>
            <ModalDelete isOpen={isModalDeleteOpen} onClose={closeModalDelete}></ModalDelete>
        </div>
    );
}

export default TableHabits;
