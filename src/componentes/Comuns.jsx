import { useEffect, useRef, useState } from 'react'
import { clinica, linkWhatsapp, textos } from '../dados.js'
import Icone, { MarcaDente } from './Icones.jsx'

export function Marca({ rotulo = `${clinica.nome} ${clinica.complemento}, início` }) {
  return (
    <a className="marca" href="#inicio" aria-label={rotulo}>
      <span className="marca-icone"><MarcaDente /></span>
      <span className="marca-nome">
        {clinica.nome.toLowerCase()}
        <span>{clinica.complemento}</span>
      </span>
    </a>
  )
}

export function Chamada({ children }) {
  return (
    <p className="chamada">
      <span aria-hidden="true" />
      {children}
    </p>
  )
}

// Botão de agendar. Com número configurado, abre o WhatsApp com a mensagem pronta;
// sem número (esta demonstração), abre a janela com a mensagem para copiar.
export function BotaoAgendar({ className = '', children = 'Agendar avaliação', aoAbrir }) {
  if (clinica.whatsapp) {
    return (
      <a className={`botao ${className}`} href={linkWhatsapp()} target="_blank" rel="noopener noreferrer">
        <span className="botao-icone"><Icone nome="whatsapp" /></span>
        {children}
        <span className="visualmente-oculto"> (abre o WhatsApp em nova aba)</span>
      </a>
    )
  }
  return (
    <button type="button" className={`botao ${className}`} onClick={aoAbrir} aria-haspopup="dialog">
      <span className="botao-icone"><Icone nome="mensagem" /></span>
      {children}
    </button>
  )
}

// Janela nativa (<dialog>): prende o foco, fecha com Esc e devolve o foco ao botão que abriu.
export function JanelaAgendamento({ aberta, aoFechar }) {
  const ref = useRef(null)
  const texto = useRef(null)
  const [copiado, setCopiado] = useState('')

  useEffect(() => {
    const janela = ref.current
    if (aberta && !janela.open) janela.showModal()
    if (!aberta && janela.open) janela.close()
    if (aberta) setCopiado('')
  }, [aberta])

  async function copiar() {
    try {
      await navigator.clipboard.writeText(clinica.mensagemWhatsapp)
      setCopiado('Mensagem copiada.')
    } catch {
      texto.current.focus()
      texto.current.select()
      setCopiado('Texto selecionado: copie pelo menu ou com Ctrl+C.')
    }
  }

  return (
    <dialog ref={ref} className="janela" aria-labelledby="janela-titulo" onClose={aoFechar}>
      <div className="janela-topo">
        <h2 id="janela-titulo">{textos.agendamento.janela}</h2>
        <button type="button" className="janela-fechar" onClick={aoFechar} aria-label="Fechar">×</button>
      </div>
      <label className="visualmente-oculto" htmlFor="janela-mensagem">Mensagem</label>
      <textarea id="janela-mensagem" ref={texto} readOnly rows={3} value={clinica.mensagemWhatsapp} />
      <div className="janela-acoes">
        <button type="button" className="botao botao-escuro" onClick={copiar}>Copiar mensagem</button>
        <p role="status" className="janela-status">{copiado}</p>
      </div>
      <p className="janela-nota">{textos.agendamento.semNumero}</p>
    </dialog>
  )
}
