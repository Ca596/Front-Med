const ListaMensagens = ({messages}) =>{


    return (
        <div>
             {messages.map((message) => (
                <div key={message.id} className={`mb-4 p-4 rounded-lg ${message.remetente === "Bot" ? 'bg-blue-100 self-start' : 'bg-green-100 self-end'}`}>
                    {message.text}
                </div>
        
            ))}
        </div>
    )
}

export default ListaMensagens;