const tracado = { stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

const DENTE =
  'M24 6c-3.8 0-6.2 2.3-9.5 2.3-2.7 0-5.1-1.1-7.4 1.1-2.8 2.7-2 8.3-.4 12.3 2.4 6.1 4.3 15.8 7.8 23.8 1.5 3.3 4.2 4.3 6 .5 1.4-2.7 1.7-9 3.5-9s2.1 6.3 3.5 9c1.8 3.8 4.5 2.8 6-.5 3.5-8 5.4-17.7 7.8-23.8 1.6-4 2.4-9.6-.4-12.3-2.3-2.2-4.7-1.1-7.4-1.1C30.2 8.3 27.8 6 24 6Z'

const desenhos = {
  dente: (
    <>
      <path d={DENTE} {...tracado} />
      <path d="M24 15v11m-5.5-5.5h11" {...tracado} />
    </>
  ),
  sorriso: (
    <>
      <path d="M8 27c3.5-2.7 7-4 10.5-4 2.2 0 3.8 1.3 5.5 1.3s3.3-1.3 5.5-1.3c3.5 0 7 1.3 10.5 4M10 29c2.2 6.3 6.8 10 14 10s11.8-3.7 14-10M16 13c2.2-3 4.8-4.5 8-4.5s5.8 1.5 8 4.5" {...tracado} />
      <path d="M17 30v3m7-3v4m7-4v3" {...tracado} />
    </>
  ),
  prancheta: (
    <>
      <path d="M13 9h22a4 4 0 0 1 4 4v22a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4Z" {...tracado} />
      <path d="M16 19h16M16 25h16M16 31h9m4 3 3 3 6-7" {...tracado} />
    </>
  ),
  coracao: (
    <>
      <path d="M24 39s-14-8.1-14-19.1A8.4 8.4 0 0 1 24 15a8.4 8.4 0 0 1 14 4.9C38 30.9 24 39 24 39Z" {...tracado} />
      <path d="M17 25h4l2-5 3 10 2-5h4" {...tracado} />
    </>
  ),
  mensagem: (
    <>
      <path d="M9 11h30a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H21l-8 7v-7H9a3 3 0 0 1-3-3V14a3 3 0 0 1 3-3Z" {...tracado} strokeWidth="3" />
      <path d="M15 20h18M15 26h11" {...tracado} strokeWidth="3" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M41 23.4a16.6 16.6 0 0 1-24.6 14.4L7 40l2.4-9A16.6 16.6 0 1 1 41 23.4Z" {...tracado} strokeWidth="3" />
      <path d="M16.6 16.4c.8-1 1.6-.8 2.2.2l1.6 3.2c.4.8.2 1.2-.4 1.8l-1 1c1.4 2.6 3.2 4.4 5.8 5.8l1-1c.6-.6 1-.8 1.8-.4l3.2 1.6c1 .6 1.2 1.4.2 2.2-1.2 1.4-2.8 2-4.6 1.6-5.8-1.4-11-6.6-12.4-12.4-.4-1.8.2-3.4 1.6-4.6Z" fill="currentColor" />
    </>
  ),
}

export default function Icone({ nome }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      {desenhos[nome]}
    </svg>
  )
}

export function MarcaDente() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" focusable="false">
      <path d={DENTE} fill="currentColor" />
      <path d="M24 15v11m-5.5-5.5h11" stroke="#f8f8f3" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}
