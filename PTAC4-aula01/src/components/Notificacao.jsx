// Notificacao.jsx
export default function Notificacao({mensagens}){
  if (mensagens.length === 0){
    return (
      <p>Nenhuma notificação nova.</p>
    )
  }else{
    return (
      <p>{mensagens.length > 1 ? `Você tem ${mensagens.length} mensagens novas!` : `você tem uma mensagem nova!`}</p>
    )   
  }
}