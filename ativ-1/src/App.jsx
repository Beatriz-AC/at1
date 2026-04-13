import { useState } from 'react'
import './App.css'

function App() {
  const [dados, setDados] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState(null)

  const buscarDados = async () => {
    setLoading(true)
    setErro(null)
    setDados(null)

    try {
      const resposta = await fetch('https://jsonplaceholder.typicode.com/users/1')
      
      if (!resposta.ok) {
        throw new Error('Erro ao conectar com o servidor')
      }

      const resultado = await resposta.json()
      setDados(resultado)
    } catch (erro) {
      setErro(erro.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>🌐 Comunicação Web: Atividade SENAI</h1>

      <div className="info">
        <strong>Conceito Cliente-Servidor:</strong> 
        <p>O navegador (Cliente) faz um pedido via HTTP. O servidor processa esse pedido e 
        devolve uma resposta (Dados), que o React exibe na tela.</p>
      </div>

      <button onClick={buscarDados} disabled={loading}>
        {loading ? 'Carregando...' : 'Disparar Requisição HTTP'}
      </button>

      <div className="resultado">
        {loading && <em>Buscando informações no servidor...</em>}

        {erro && (
          <div className="erro-msg">
            <h3>⚠️ Erro:</h3>
            <p>{erro}</p>
          </div>
        )}

        {dados && !loading && (
          <>
            <h3>✅ Dados Recebidos</h3>
            <p><strong>Nome:</strong> {dados.name}</p>
            <p><strong>Email:</strong> {dados.email}</p>
            <p><strong>Cidade:</strong> {dados.address.city}</p>
            <p><strong>Empresa:</strong> {dados.company.name}</p>
          </>
        )}

        {!dados && !loading && !erro && (
          <em>Aguardando ação. Clique no botão acima.</em>
        )}
      </div>
    </div>
  )
}

export default App