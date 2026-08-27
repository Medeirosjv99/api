let produtos = [{
    nome: "Tênis",
    preco: 25.0,
    categoria: "Vestuario"
},
{
    nome: "Fone de ouvido",
    preco: 50,
    categoria: "Eletrônico"
}];

class ProdutoController {
    cadastrar(request, response) {
        const nome = request.body.nome;
        const preco = request.body.preco;
        const categoria = request.body.categoria;

        produtos.push({
            "nome": nome,
            "preco": preco,
            "categoria": categoria
        })

    response.status(201).json({"mensagem": "Produto cadastrado com sucesso"});
    }
}