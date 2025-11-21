
const Menssagem = ({ message }) => {
    return (
        <div className={`mb-4 p-4 rounded-lg ${message.remetente === "Bot" ? 'bg-blue-100 self-start' : 'bg-green-100 self-end'}`}>
            {message.text}
        </div>
    );
}

export default Menssagem;