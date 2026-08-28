import express from 'express';
import { testConnection, pool }  from './config/connection.js'
import mysql2 from 'mysql2';
const app = express();
const port = 3000;

//http://localhost:3000/produtos

app.use(express.json());

const dbConfig = {
    host: "localhost",
    user: "root",
    database: "api"
}

//Rotas
app.get("/", (request, response) => {
    response.json({
        message: "Bem vindo à minha API"
    });
})

//Create Read Update Delete

//read
app.get("/produtos", async (request, response) => {
  const sql = "SELECT * FROM produtos";

  const [produtos] = await pool.execute(sql);

  response.status(200).json({
    mensagem: "Lista de produtos",
    produtos: produtos,
  });
});

// update
app.put("/produtos/:index", async (request, response) => {
  const index = parseInt(request.params.index);

  const { nome, preco, categoria, descricao } = request.body;

  const sql = `UPDATE produtos SET nome = ?, preco = ?, categoria = ?, descricao = ? WHERE id = ?`;

  const [result] = await pool.execute(sql, [nome, preco, categoria, descricao, index,]);

  if (result.affectedRows > 0) {
    response.json({
      mensagem: "Produto alterado com sucesso",
    });
  } else {
    response.status(404).json({
      mensagem: "Produto não encontrado",
    });
  }
});

//delete
app.delete("/produtos/:index", async (request, response) => {
  const index = parseInt(request.params.index);

  const sql = "DELETE FROM produtos WHERE id = ?";

  const [result] = await pool.execute(sql, [index]);

  if (result.affectedRows > 0) {
    response.status(200).json({
      mensagem: "produto removido",
    });
  } else {
    response.status(404).json({
      mensagem: "produto não existe",
    });
  }
});

//http://localhost:3000/produtos?preco=50
app.get("/produtos", (request, response ) => {
    const preco = request.query.preco;

    if(preco){
        let produtosFiltrados = []
        for (let i = 0; i < produtos.length; i++) {
            const produto = produtos[i];            
            if(produto.preco >= preco)
                produtosFiltrados.push(produto);
        }
        response.json(produtosFiltrados);
    }
    else {
        response.json(produtos);
    }
})

app.get("/produtos/:index", (request, response) => {
    const index = parseInt(request.params.index);
    if (index < produtos.length){
        response.json(produtos[index])
    }
    else {
        response.status(404).json({
            "mensagem":"O produto solicitado não existe"
        });
    }
})

//Cadastro de um novo Produto
app.post("/produtos", async (request, response)=> {
   const {nome, preco, categoria, descricao} = request.body;
   
   if(!nome){
    response.status(400).json({
        "mensagem": "Nome é obrigatório"
    })
    return;
   }

   
    const sql = "INSERT INTO produtos (nome, preco, categoria, descricao) VALUES (?,?,?,?)"

    const connection = pool.getConnection(dbConfig);

    const [result] = await pool.execute(sql, [nome, preco, categoria, descricao]);

    response.status(201).json({
        "mensagem": "produto cadastrado"
    })
});

// Alterar um produto cadastrado    -> put
// /produtos/1 -> 1 é o índice do produto no array
app.put("/produtos/:index", (request, response) => {
    const index = parseInt(request.params.index);
    const { nome, preco, categoria } = request.body;
    if(index >= 0 && index <= produtos.length){
        produtos[index] = {
            nome,
            preco,
            categoria
        }
        response.json({"mensagem": "Produto alterado com sucesso"})
    }
    else {
        response.status(404).json({"mensagem": "produto não encontrado"})
    }
});


//Remover um produto       -> delete
// /produto/1   -> 1 é o índice do produto no array
app.delete("/produtos/:index", (request, response) =>{
    const index = parseInt(request.params.index);
    if(index >= 0 && index < produtos.length){
        produtos.splice(index, 1);
        response.json({
            "mensagem": "Produto removido"
        })
    }
    else {
        response.status(404).json({
            "mensagem": "Produto inexistente"
        })
    }
})

//http://localhost:3000/testConnection
app.get("/testConnection", (request, response) => {
    testConnection();
})


app.listen(port, () => {
    console.log("Servidor está no ar!!!");
})



//https://www.invertexto.com/rtmi25
