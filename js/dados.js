/* Página de links · DADOS PUBLICADOS (Leilane Scherma)
   Tudo o que aparece na página sai daqui. O painel edita uma cópia destes dados; publicar gera de novo o HTML.
   - Os blocos do meio aparecem na ordem da lista "blocos". Um bloco com visivel em false some da página, mas o
     texto dele continua neste arquivo: o que não pode ir ao ar sai daqui, não se esconde.
   - Nos títulos, a palavra entre asteriscos sai em itálico: "Onde eu *atuo.*".
   - Imagens: caminho relativo à página, com largura e altura reais.
   - Blocos disponíveis: frentes, sobre, cursos, videos, escritorio, servicos, agenda e redes.
   - Só o que é público e conferido: bio do Instagram, botões do Linktree e o canal do YouTube.
   - Página da mentoria: sem promessa de ganho e sem chamada com data vencida; a advocacia fica fora desta página. */
window.LK_DADOS = {
  versao: 1,
  chaves: { modo: 'l05-modo', vinheta: 'l05-vinheta', rascunho: 'l05-rascunho', entrou: 'l05-painel' },
  conselho: {"sigla":"NENHUM","simbolo":"","aviso":"","rotuloRegistro":"","dicaRegistro":"","nomeCartao":"Cartão do espaço"},
  meta: { descricao: 'Leilane Scherma, mentora de corretores de imóveis em São José dos Campos (SP): Mentoria SDI, Método IAV, contato pelo WhatsApp e redes.' },
  perfil: {
    nome: 'Leilane Scherma',
    profissao: 'Mentora de corretores de imóveis',
    linha: 'Mentoria para corretores de imóveis',
    local: 'São José dos Campos · SP',
    retrato: { enquadramento: 'meio-corpo', src: 'assets/retrato.webp', largura: 871, altura: 1212, alt: 'Leilane Scherma de blusa branca, com as mãos unidas, em retrato de estúdio.' }
  },
  principal: {
    visivel: true,
    texto: 'Falar sobre a mentoria',
    numero: '5512997146817',
    mensagem: 'Olá, Leilane! Vim pela sua página e quero saber da mentoria.'
  },
  blocos: [
    {
      // a frase é dela, do post de 02/12/2026 sobre a mentoria; sem promessa de ganho
      id: 'sobre', tipo: 'sobre', visivel: true, indice: 'Sobre',
      etiqueta: 'Sobre a mentoria', titulo: 'Além do *conteúdo.*',
      paragrafos: ['A mentoria precisa deixar algo que vai além do conteúdo: a capacidade de pensar, analisar, argumentar e construir os próprios caminhos.'],
      atendimento: 'Em São José dos Campos (SP).'
    },
    {
      id: 'mentoria', tipo: 'servicos', visivel: true, indice: 'Mentoria',
      etiqueta: 'Mentoria', titulo: 'Para *corretores.*',
      mensagem: 'Olá, Leilane! Vim pela sua página e quero saber sobre: {servico}.',
      acao: 'Saber pelo WhatsApp',
      itens: [
        { nome: 'Mentoria SDI', texto: '' },
        { nome: 'Método IAV', texto: 'Imóvel Além da Vista.' }
      ]
    },
    {
      // vídeos do canal dela, com a capa pública do próprio vídeo, inteira (1280 × 720, em WebP)
      id: 'videos', tipo: 'videos', visivel: true, indice: 'Vídeos',
      etiqueta: 'No YouTube', titulo: 'Aulas e *conversas.*',
      itens: [
        { titulo: 'Os segredos por trás de uma venda de sucesso · Schermacast, episódio 2', origem: 'YouTube · Schermacast', link: 'https://www.youtube.com/watch?v=3O1B-KnZSbc', capa: { src: 'assets/video-3O1B-KnZSbc.webp', largura: 1280, altura: 720 } },
        { titulo: 'Leilão judicial ou extrajudicial? Entenda a diferença · Aula 2', origem: 'YouTube · Aula', link: 'https://www.youtube.com/watch?v=WGgr7jGwsys', capa: { src: 'assets/video-WGgr7jGwsys.webp', largura: 1280, altura: 720 } },
        { titulo: 'Como comprar imóveis de leilão da Caixa Econômica Federal · Aula 3', origem: 'YouTube · Aula', link: 'https://www.youtube.com/watch?v=R9CeOu5QzgA', capa: { src: 'assets/video-R9CeOu5QzgA.webp', largura: 1280, altura: 720 } }
      ]
    },
    {
      id: 'redes', tipo: 'redes', visivel: true,
      etiqueta: 'Redes', titulo: 'Onde me *acompanhar.*',
      itens: [
        { rede: 'Instagram', endereco: '@leilaneadvogada', seguidores: '', link: 'https://www.instagram.com/leilaneadvogada/' },
        { rede: 'YouTube', endereco: '@LeilaneSchermaAdv', seguidores: '', link: 'https://www.youtube.com/@LeilaneSchermaAdv' }
      ]
    }
  ],
  chamada: {
    visivel: true,
    titulo: 'Fale *comigo.*',
    botao: 'Enviar mensagem'
  },
  rodape: { nota: 'Página de apresentação. Só vira oficial com a aprovação da Leilane.' }
};
