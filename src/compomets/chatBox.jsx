import { useState, useRef } from "react";

const ChatBox = ({ onEnviarMensagem, Desabilitado }) => {
  const [mensagem, setMensagem] = useState('');
  const [recording, setRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (mensagem.trim()) {
      onEnviarMensagem(mensagem);
      setMensagem("");
    }
  }

  const handleAudioRecord = async () => {
    if (!recording) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorderRef.current = new MediaRecorder(stream);
        audioChunksRef.current = [];

        mediaRecorderRef.current.ondataavailable = (e) => {
          audioChunksRef.current.push(e.data);
        };

        mediaRecorderRef.current.onstop = () => {
          const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });

          // envie um objeto com audio e a pergunta atual (se houver)
          onEnviarMensagem({ audio: audioBlob, pergunta: mensagem.trim() });

          // opcional: limpar o input de texto após gravar
          setMensagem("");
        };

        mediaRecorderRef.current.start();
        setRecording(true);
      } catch (error) {
        console.error("Erro ao acessar microfone:", error);
      }
    } else {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mt-auto">
      <input 
        type="text" 
        value={mensagem} 
        onChange={(e) => setMensagem(e.target.value)} 
        disabled={Desabilitado} 
        placeholder="Digite sua mensagem..." 
        className="flex-1 p-2 border border-gray-300 rounded-lg"
      />
      <button 
        type="submit" 
        disabled={Desabilitado} 
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
      >
        Enviar
      </button>  
      <button 
        type="button"
        onClick={handleAudioRecord}
        disabled={Desabilitado}
        className={`px-4 py-2 text-white rounded-lg ${recording ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'}`}
      >
        {recording ? '⏹' : '🎙'}
      </button>
    </form>
  );
}

export default ChatBox;