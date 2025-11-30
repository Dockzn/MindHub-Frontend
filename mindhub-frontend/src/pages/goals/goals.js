import './goals.css';
import Text from "../../components/text/text";
import ButtonMore from "../../components/buttonMore/buttonMore";
import Card from '../../components/card/card';
import ModalMeta from '../../components/modalMeta/modalMeta';
import { useState } from "react";

function Goals() {
    const [isModalMoreOpen, setIsModalMoreOpen] = useState(false);

    function openMoreModal() {
        setIsModalMoreOpen(true);
    }

    function closeMoreModal() {
        setIsModalMoreOpen(false);
    }

    return (
        <div className='container'>
            <div className='header'>
                <div className='head-txt'>
                    <Text size='2xl' color='primary' weight='bolder'>Metas & Desafios</Text>
                    <Text size='md' color='secondary' weight='regular'>Estabeleça objetivos e acompanhe seu progresso 🎯</Text>
                </div>
                <div className='head-btn'>
                    <ButtonMore onClick={openMoreModal}>Nova Meta</ButtonMore>
                </div>
            </div>
            <div className='section-active'>
                <div className='title'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-target h-5 w-5 text-primary"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                    <Text size='xl' weight='bold' color='primary'>Metas Ativas</Text>
                </div>
                <div className='cards'>
                    <Card title="Completar 30 dias de meditação" subtitle="Meditar todos os dias por um mês completo" label="Saúde Mental" typeLabel='default' value={60}  fraction={"18/30"} diasRestantes={15}></Card>
                    <Card title="Ler 5 livros" subtitle="Terminar a leitura de 5 livros este mês" label="Educação" typeLabel='default' value={40} fraction={"2/5"} diasRestantes={20}></Card>
                    <Card title="Exercícios 20 vezes" subtitle="Treinar pelo menos 20 vezes neste mês" label="Fitness" typeLabel='default' value={75} fraction={"15/20"} diasRestantes={10}></Card>
                </div>
            </div>
            <div className='section-done'>
                <div className='title'>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up h-5 w-5 text-success"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                    <Text size='xl' weight='bold' color='primary'>Metas Concluídas</Text>
                </div>
                <div className='cards'>
                    <Card title="Semana Perfeita de Hábitos" subtitle="Completar todos os hábitos por 7 dias seguidos" label="Completa" typeLabel='done' dataConclusao="10 Jan 2025"></Card>
                </div>
                <ModalMeta isOpen={isModalMoreOpen} onClose={closeMoreModal}></ModalMeta>
            </div>
        </div>
    );
}

export default Goals;
