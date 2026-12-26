# Aurora Odontologia (projeto demonstrativo)

Landing page de uma clínica odontológica fictícia, feita com React e Vite. Requer Node.js 22.12 ou mais novo.

**No ar:** https://aurora-odontologia.netlify.app/ · O sistema de agendamentos da mesma clínica: [demonstração](https://painel-aurora-j5mq.onrender.com/) e [código](https://github.com/IrlanmirandaDev/painel-aurora).

![Início da página no computador: título, botão de agendar avaliação e foto do atendimento](docs/capturas/inicio.png)

<img src="docs/capturas/celular.png" width="300" alt="Início da página no celular">

```
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/, que pode ser publicada em qualquer hospedagem estática
```

## Adaptar para outro negócio
- `src/dados.js`: nome, número do WhatsApp (vazio nesta demonstração: a clínica é fictícia, então o botão mostra a mensagem pronta para copiar, sem link nem número), mensagem pronta, textos de cada seção, serviços, equipe e dúvidas.
  O número pode ir com ou sem formatação, sempre com DDI e DDD (ex.: `5511999999999`).
- `index.html`: descrição usada por buscadores e redes sociais.
- `src/assets/atendimento.jpg` e `public/favicon.svg`: foto principal e ícone da aba.

## Publicação
Site estático: `npm run build` gera a pasta `dist`. O `netlify.toml` já configura o Netlify (build, Node 24, cache longo dos arquivos com hash) e os cabeçalhos de segurança: CSP sem script nem estilo inline, nada carregado de outros sites, bloqueio de iframe e HTTPS obrigatório.

## Créditos
Foto principal: TDG Philippines no Unsplash, licença Unsplash
(https://unsplash.com/photos/dentist-talking-to-patient-in-a-modern-dental-office-Bg81yWKZlMg).
Equipe representada por ilustrações com iniciais.
