export default function rotuloDoStatus(status){
    const rotulo = {
        entregue: "já foi entregue o seu pedido ;)",
        atrasado: "O seu pedido está atrasado!",
        andamento: "O seu pedido ainda está em andamento"
    };

    return rotulo[status] ?? "Status atual desconhecido(?)"
}