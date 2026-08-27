import express from "express";

const produtoRotas = express.Router();
const controller = new ProdutoController();

produtoRotas.post("/produtos", controller.cadastrar);