/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/rules-of-hooks */
import { useState } from "react";
import ListaMensagens from "../compomets/ListaMessagens";
import ChatBox from "../compomets/chatBox";
import {api, apiAudio} from "../services/api";


const chatReceitas = () => {
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      "id": 1,
      "text": "Olá! Como posso ajudar você com receitas médicas hoje?",
      "remetente": "Bot"
    },
  ]);

  const onEnviarMensagem = async (mensagem) => {
    let textoMensagem = "";
    let isBlobAudio = false;
    let audioBlob = null;
    let perguntaTexto = "";

    // suporte para objeto { audio, pergunta }
    if (mensagem && mensagem.audio instanceof Blob) {
      audioBlob = mensagem.audio;
      perguntaTexto = mensagem.pergunta || "";
      textoMensagem = "🎙 Áudio recebido...";
      isBlobAudio = true;
    } else if (mensagem instanceof Blob) {
      audioBlob = mensagem;
      textoMensagem = "🎙 Áudio recebido...";
      isBlobAudio = true;
    } else {
      textoMensagem = mensagem;
    }

    const novaMensagem = {
      id: Date.now(),
      text: textoMensagem,
      remetente: "Usuario"
    };

    setMessages(prev => [...prev, novaMensagem]);
    setLoading(true);

    try {
      const resposta = isBlobAudio 
        ? await apiAudio(audioBlob, perguntaTexto) 
        : await api(mensagem);

      const mensagemBot = {
        id: Date.now() + 1,
        text: resposta,
        remetente: "Bot"
      };
      setMessages(prev => [...prev, mensagemBot]);

    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-gray-50 to-emerald-200 p-4">
        <div className="container mx-auto max-w-4xl"> 
            <header className="text-center mb-8 text-white">
            <h1 className=" text-5xl font-bold bg-gradient-to-r from-purple-600 to-emerald-600 text-transparent bg-clip-text">Chat Receitas</h1>
            <p className="text-gray-600 text-lg"> seu assistente virtual para receitas medicas</p>
            </header>
        </div>

        <div className="container mx-auto max-w-4xl bg-white rounded-lg shadow-lg p-6 overflow-auto shadow-xl h-[700px] border border-gray-100 flex flex-col">
          <ListaMensagens messages={messages} />
          <ChatBox onEnviarMensagem={onEnviarMensagem} Desabilitado={loading} />
        </div>

     </div>
  );
}

export default chatReceitas;