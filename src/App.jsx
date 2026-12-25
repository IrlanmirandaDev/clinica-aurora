import { clinica, textos, menu, valores, servicos, equipe, duvidas } from './dados.js'
import { useState } from 'react'
import { Marca, Chamada, BotaoAgendar, JanelaAgendamento } from './componentes/Comuns.jsx'
import Icone from './componentes/Icones.jsx'
import fotoAtendimento from './assets/atendimento.jpg'

const iniciais = (nome) =>
  nome.trim().split(/\s+/).map((parte) => parte[0]).slice(0, 2).join('')

// Título de seção: texto normal + trecho em destaque.
function Titulo({ como: Tag = 'h2', dados }) {
  return <Tag>{dados.titulo} <em>{dados.destaque}</em></Tag>
}

function CabecalhoSecao({ dados }) {
  return (
    <div className="titulo-secao">
      <div>
        <Chamada>{dados.chamada}</Chamada>
        <Titulo dados={dados} />
      </div>
      <p>{dados.texto}</p>
    </div>
  )
}

export default function App() {
  const { hero, sobre, agendamento } = textos
  const [janela, setJanela] = useState(false)
  const abrir = () => setJanela(true)

  return (
    <>
      <p className="aviso-demo">
        <span aria-hidden="true" />
        {textos.aviso}
      </p>

      <header className="cabecalho container">
        <Marca />
        <nav className="menu" aria-label="Seções da página">
          {menu.map((item) => (
            <a key={item.href} href={item.href}>{item.texto}</a>
          ))}
        </nav>
        <a className="botao botao-escuro botao-pequeno" href="#agendamento">Agendar</a>
      </header>

      <main>
        <section className="hero container" id="inicio">
          <div className="hero-texto">
            <Chamada>{hero.chamada}</Chamada>
            <Titulo como="h1" dados={hero} />
            <p className="hero-descricao">{hero.texto}</p>
            <div className="hero-acoes">
              <BotaoAgendar className="botao-escuro" aoAbrir={abrir} />
              <a className="link-seta" href="#servicos">Ver tratamentos <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-imagem">
            <img src={fotoAtendimento} alt={hero.foto} width="1400" height="1050" />
          </div>
        </section>

        <section className="sobre container" id="sobre">
          <Chamada>{sobre.chamada}</Chamada>
          <div className="sobre-conteudo">
            <Titulo dados={sobre} />
            <p>{sobre.texto}</p>
          </div>
          <ol className="valores">
            {valores.map((valor) => <li key={valor}>{valor}</li>)}
          </ol>
        </section>

        <section className="faixa" id="servicos">
          <div className="container">
            <CabecalhoSecao dados={textos.servicos} />
            <ul className="servicos">
              {servicos.map((servico) => (
                <li key={servico.titulo} className="servico">
                  <span className="servico-icone"><Icone nome={servico.icone} /></span>
                  <h3>{servico.titulo}</h3>
                  <p>{servico.texto}</p>
                </li>
              ))}
            </ul>
            <p className="observacao">{textos.servicos.observacao}</p>
          </div>
        </section>

        <section className="equipe-secao container" id="equipe">
          <CabecalhoSecao dados={textos.equipe} />
          <ul className="equipe">
            {equipe.map((pessoa) => (
              <li key={pessoa.nome} className="pessoa">
                <div className={`pessoa-arte pessoa-${pessoa.cor}`} aria-hidden="true">
                  <span>{iniciais(pessoa.nome)}</span>
                </div>
                <h3>{pessoa.nome}</h3>
                <p>{pessoa.area}</p>
              </li>
            ))}
          </ul>
          <p className="observacao">{textos.equipe.observacao}</p>
        </section>

        <section className="faixa" id="duvidas">
          <div className="container duvidas-layout">
            <div>
              <Chamada>{textos.duvidas.chamada}</Chamada>
              <Titulo dados={textos.duvidas} />
              <p>{textos.duvidas.texto}</p>
            </div>
            <div className="duvidas">
              {duvidas.map((item) => (
                <details key={item.pergunta}>
                  <summary>{item.pergunta}</summary>
                  <p>{item.resposta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="container" id="agendamento">
          <div className="agendamento">
            <Chamada>{agendamento.chamada}</Chamada>
            <Titulo dados={agendamento} />
            <p>{agendamento.texto}</p>
            <BotaoAgendar className="botao-claro" aoAbrir={abrir} />
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="container rodape-topo">
          <Marca rotulo={`${clinica.nome} ${clinica.complemento}, voltar ao início`} />
          <p>{clinica.frase}</p>
        </div>
        <div className="container rodape-base">
          {textos.rodape.map((linha) => <span key={linha}>{linha}</span>)}
        </div>
      </footer>

      <BotaoAgendar className="agendar-flutuante" aoAbrir={abrir}>
        <span className="visualmente-oculto">Agendar avaliação</span>
      </BotaoAgendar>
      <JanelaAgendamento aberta={janela} aoFechar={() => setJanela(false)} />
    </>
  )
}
