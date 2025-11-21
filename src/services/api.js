import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

export const api = async (pergunta) => {
    try {
        const response = await axios.post(`${API_URL}receita/perguntar`, { pergunta });
        return response.data.resposta;
    } catch (error) {
        console.error('Error fetching data from API:', error);
        throw error;
    }
}

export const apiAudio = async (audioBlob, pergunta = '') => {
    try {
        const formData = new FormData();
        // garantir que temos um File (com nome) — alguns backends precisam do filename
        const audioFile = audioBlob instanceof File
          ? audioBlob
          : new File([audioBlob], 'audio.webm', { type: audioBlob?.type || 'audio/webm' });

        // ajuste o nome do campo para o que o backend espera: 'audio' ou 'file'
        formData.append('pergunta', pergunta);
        formData.append('audio', audioFile); // troque 'audio' por 'file' se o backend requerer

        const response = await axios.post(`${API_URL}receita/perguntar-audio`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
        return response.data.resposta;
    } catch (error) {
        console.error('Error sending audio:', error);
        throw error;
    }
}