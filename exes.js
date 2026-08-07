// exercício 1
 produtos = [
    { id: 1, nome: 'Caneta', preco: 2.5 }, 
    { id: 2, nome: 'Caderno', preco: 25 }, 
    { id: 3, nome: 'Lápis', preco: 1.2 }
]

// let produNome =  produtos.map(u => u.nome)

// console.log(produNome)

// exercício 2
// let maiorqcinco = produtos.filter(u => u.preco > 5)

// console.log(maiorqcinco)

// exercício 3
// let lista = produtos
// .filter(u => u.preco <= 5)
// .map(u => u.nome)

// console.log(lista)

// exercício 4
function buscarProduto(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(produtos.find(u => u.id === id))
        }, 300)
    })
}

async function mostrarProduto() {
    console.log("Buscando produto... >-<")
    const produencontrado = await buscarProduto(2)
    console.log("Produto encontrado! ^-^ \n", produencontrado)
}

mostrarProduto()
