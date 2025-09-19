'use client';
import { useEffect, useState } from "react";

export default function Home() {
  const [produto, setProduto] = useState<Produto>({ nome:"", descricao:"", preco:0});
  type Produto = {
    id?: number;
    nome: string;
    preco: number;
    descricao?: string;
  };

  const [produtos, setProdutos] = useState<Produto[]>([]);

  async function obterProdutos() {
    const resp = await fetch("http://localhost:3001/produtos")
      const produtos = await resp.json()
      setProdutos(produtos)
    }

  async function criarProdutos() {
    await fetch("http://localhost:3001/produtos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(produto)
    })
    setProduto({ nome:"", descricao:"", preco:0});
      await obterProdutos();
    }

    async function excluirProduto(produto: Produto) {
      await fetch(`http://localhost:3001/produtos/${produto.id}`, {
        method: "DELETE",
      });
      await obterProdutos();
    }

    async function obterProduto(produto:Produto) {
      const resp = await fetch(`http://localhost:3001/produtos/${produto.id}`);
      const produtoObtido = await resp.json();
      setProduto(produtoObtido);
    }

    async function editarProduto(produto: Produto) {
      await fetch(`http://localhost:3001/produtos/${produto.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(produto)
      });
      await obterProdutos();  
    } 

    useEffect(() => {
      obterProdutos();
    }, []);

  function renderizarFormProduto() {
    return <div className="flex flex-col items-center p-4">
      <h1 className="py-2">Cadastro de Produtos</h1>
      <form className="flex  gap-2 bg-zinc-800 p-4 rounded-md">
        <div className="flex flex-col ">
          <label htmlFor="nome">Nome do Produto</label>
          <input type="text" id="nome" className="p-1 rounded-md bg-zinc-900" 
         value={produto.nome} onChange={e => setProduto({...produto, nome:e.target.value})}/>
        </div>
        <div className="flex flex-col">
          <label htmlFor="descricao">Descrição do Produto</label>
          <input type="text" id="descricao" className="p-1 rounded-md bg-zinc-900"
         value={produto.descricao} onChange={e => setProduto({...produto, descricao:e.target.value})}/>
        </div>
        <div className="flex flex-col">
          <label htmlFor="preco">Preço do Produto</label>
          <input type="number" id="preco" className="p-1 rounded-md bg-zinc-900"
          value={produto.preco} onChange={e => setProduto({...produto, preco:Number(e.target.value)})}/>
        </div>
        <div className=" flex items-end flexDirection:'row'">
        {produto.id ? (
          <button type="submit" className="bg-green-500 px-4 py-2 rounded-md hover:bg-yellow-600" onClick={() => editarProduto(produto)}>Salvar</button>
        ) : (
          <button type="submit" className="bg-blue-500 px-4 py-2 rounded-md hover:bg-blue-600" onClick={criarProdutos}>Adicionar</button>)}
        </div>
      </form>
    </div>
  }


  function renderizarProdutos() {
    return<div className="flex flex-col gap-2 items-center">
      <h1>Lista de Produtos</h1>
      
      <ul className="flex flex-col  gap-4 bg-zinc-800 p-2 rounded-md">
        {produtos.map((produto: Produto) => (
          <li className="flex flex-row justify-between " key={produto.id}>{produto.nome}  - {produto.descricao} - {produto.preco} - <div className="flex flex-row justify-between "><div className="pl-2"><button className="bg-red-500 px-2 py-1 rounded-md hover:bg-red-600 " 
          onClick={() => excluirProduto(produto)}>Excluir</button></div>
          <div className="pl-2"><button className="bg-green-500 px-2 py-1 rounded-md hover:bg-green-600 " 
          onClick={() => obterProduto(produto)}>Editar</button></div></div>
          </li>
          
        ))}
      </ul>
    </div>
  }
  return (
      <div className="flex flex-col items-center justify-center min-h-screen py-2 ">
        {renderizarFormProduto()}
        <br/>
        {renderizarProdutos()}
      </div>
  );
}
  