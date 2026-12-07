/* Site da Sirino · versão 4 (07/12/2026)
   1) Diagnóstico grátis: 12 perguntas em 4 áreas, nota de 0 a 10 por área.
      O plano indicado é sempre um dos mensais, pelo critério da escada (quem registra decide):
      - não registra e não tem quem registre → SGP Financeiro;
      - tem sistema que exporta ou alguém para lançar → SGP Gestão Assistida.
      A Precificação nunca é indicada sozinha: aparece como complemento quando "Preço e margem"
      é a área mais fraca (nota até 5). O Sob medida é citado em todos os resultados.
   2) Agendar conversa: nome, empresa, assunto e período, enviados pelo WhatsApp.
   Nada é salvo: sem cookies, sem armazenamento, sem envio a servidor. Os dados só saem do aparelho
   quando a pessoa marca o aceite e toca no botão, que abre o wa.me com a mensagem pronta. */
(function () {
  'use strict';
  var WHATS = '5574999994751';
  var $ = function (id) { return document.getElementById(id); };

  function abrirWhats(texto) {
    var a = document.createElement('a');
    a.href = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent(texto);
    a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  }
  var suave = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'; };

  /* ---------------- Diagnóstico ---------------- */
  var AREAS = [
    { id: 'reg', nome: 'Registro e controle' },
    { id: 'cx', nome: 'Caixa' },
    { id: 'pre', nome: 'Preço e margem' },
    { id: 'dec', nome: 'Resultado e decisão' }
  ];

  // Cada opção vale de 0 a 3 pontos. Nota da área = pontos ÷ 9 × 10.
  var PERGUNTAS = [
    { a: 'reg', t: 'Como as vendas e as contas pagas são registradas hoje?', o: [
      'Não registro', 'Anoto às vezes, no caderno ou no celular', 'Registro tudo numa planilha ou caderno', 'Uso um sistema de vendas ou de gestão que gera relatórios'] },
    { a: 'reg', t: 'Quem cuida desses registros?', o: [
      'Ninguém, falta tempo', 'Eu mesmo, quando sobra tempo', 'Eu ou alguém da equipe, toda semana', 'Alguém da equipe, todo dia'] },
    { a: 'reg', t: 'O dinheiro da empresa e o seu dinheiro pessoal ficam separados?', o: [
      'Ficam na mesma conta', 'Tenho contas separadas, mas misturo bastante', 'Separo quase sempre', 'Totalmente separados, com uma retirada definida para mim'] },
    { a: 'cx', t: 'Você sabe quanto tem para pagar e para receber nos próximos 30 dias?', o: [
      'Não sei', 'Tenho uma ideia de cabeça', 'Sei as contas a pagar, mas não o que vou receber', 'Sei os dois, anotados'] },
    { a: 'cx', t: 'Com que frequência falta dinheiro para pagar as contas em dia?', o: [
      'Quase todo mês', 'Algumas vezes por ano', 'Raramente', 'Nunca'] },
    { a: 'cx', t: 'A empresa tem uma reserva para imprevistos?', o: [
      'Nenhuma', 'Menos de 1 mês de despesas', 'De 1 a 3 meses de despesas', 'Mais de 3 meses de despesas'] },
    { a: 'pre', t: 'Como você define o preço do que vende?', o: [
      'Pelo preço do concorrente ou no olho', 'Custo do produto mais uma margem', 'Somo os custos e as despesas da empresa', 'Calculo custos, despesas, impostos, taxas e margem de cada item'] },
    { a: 'pre', t: 'Você sabe quais produtos ou serviços dão mais lucro?', o: [
      'Não sei', 'Tenho uma ideia', 'Sei dos principais', 'Sei de todos, com a margem calculada'] },
    { a: 'pre', t: 'Você sabe quanto precisa vender por mês para pagar todas as contas?', o: [
      'Não sei', 'Tenho uma ideia', 'Sei o valor, mas não acompanho', 'Sei e acompanho durante o mês'] },
    { a: 'dec', t: 'Você sabe se a empresa teve lucro ou prejuízo no mês passado?', o: [
      'Não sei', 'Acho que teve lucro, mas não fiz a conta', 'Sei o valor aproximado', 'Sei o valor exato'] },
    { a: 'dec', t: 'Com que frequência você olha os números para tomar decisões?', o: [
      'Quase nunca', 'Só quando aperta', 'Todo mês', 'Toda semana'] },
    { a: 'dec', t: 'A empresa tem metas de vendas e de despesas para os próximos meses?', o: [
      'Não tem', 'Tenho na cabeça', 'Tenho por escrito, mas não acompanho', 'Tenho por escrito e acompanho'] }
  ];

  var PLANOS = {
    fin: { nome: 'SGP Financeiro', frase: 'A Sirino cuida do financeiro do dia a dia.',
      porque: 'Hoje ninguém consegue registrar as vendas e as contas com regularidade. Nesta solução, você manda comprovantes e boletos pelo WhatsApp, e a Sirino registra tudo, avisa o que vence na semana e mostra quanto sobrou no mês.',
      preco: 'A partir de R$ 590 por mês' },
    ga: { nome: 'SGP Gestão Assistida', frase: 'Você registra. A Sirino organiza, analisa e orienta.',
      porque: 'Sua empresa já tem quem registre ou um sistema que gera relatórios. Falta transformar esses dados em decisão: todo mês, os números no sistema, um relatório com três decisões novas e uma conversa por vídeo.',
      preco: 'A partir de R$ 300 por mês' }
  };
  var COMPLEMENTO = 'Seu ponto mais fraco é o preço. Junto com essa solução, vale calcular o custo e o preço certo de cada produto com a Precificação (projeto a partir de R$ 290).';

  var LEITURA = {
    reg: ['Sem registro, nenhum outro número é confiável. É por aqui que se começa.', 'Os registros existem, mas falham. Isso esconde para onde o dinheiro vai.', 'Os registros estão em dia. Agora é usar esses dados.'],
    cx: ['O caixa está no escuro: as contas chegam sem aviso.', 'O caixa aperta de vez em quando. Uma previsão de 30 dias evita surpresas.', 'O caixa está sob controle.'],
    pre: ['O preço não cobre a conta inteira. Pode haver venda com prejuízo.', 'O preço considera parte dos custos. Falta saber a margem real de cada item.', 'O preço está calculado com base nos custos.'],
    dec: ['As decisões saem sem números. Lucro ou prejuízo só aparece no fim do ano.', 'Os números aparecem, mas tarde demais para decidir.', 'Os números orientam as decisões.']
  };

  var resp = new Array(PERGUNTAS.length);
  var atual = 0;
  var resultado = null;

  function nomeArea(id) { for (var i = 0; i < AREAS.length; i++) if (AREAS[i].id === id) return AREAS[i].nome; return id; }

  function mostrar(qual) {
    // No resultado, o quadro usa a largura toda (no computador, o texto da seção some para caber na tela).
    $('diag-grade').classList.toggle('cheio', qual === 'r');
    $('q-inicio').hidden = qual !== 'inicio';
    $('q-tela').hidden = qual !== 'q';
    $('r-tela').hidden = qual !== 'r';
  }

  function pergunta(i) {
    atual = i;
    var p = PERGUNTAS[i];
    $('q-area').textContent = nomeArea(p.a);
    $('q-n').textContent = i + 1;
    $('q-texto').textContent = p.t;
    document.querySelector('#q-tela [role=progressbar]').setAttribute('aria-valuenow', i);
    $('q-barra').style.width = (i / PERGUNTAS.length * 100) + '%';
    var box = $('q-opcoes');
    box.textContent = '';
    p.o.forEach(function (txt, v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = txt;
      b.setAttribute('aria-pressed', resp[i] === v ? 'true' : 'false');
      if (resp[i] === v) b.className = 'on';
      b.addEventListener('click', function () { responder(v); });
      box.appendChild(b);
    });
    $('q-voltar').style.visibility = i === 0 ? 'hidden' : 'visible';
    mostrar('q');
    $('q-texto').focus({ preventScroll: true });
  }

  function responder(v) {
    resp[atual] = v;
    if (atual < PERGUNTAS.length - 1) pergunta(atual + 1);
    else calcular();
  }

  function calcular() {
    var soma = {};
    AREAS.forEach(function (a) { soma[a.id] = 0; });
    PERGUNTAS.forEach(function (p, i) { soma[p.a] += resp[i]; });
    var notas = {};
    AREAS.forEach(function (a) { notas[a.id] = Math.round(soma[a.id] / 9 * 10); });

    // Quem registra decide o plano mensal.
    var registra = resp[0], quem = resp[1];
    var chave;
    if (registra <= 1 && quem <= 1) chave = 'fin';
    else if (registra === 3 || quem >= 2) chave = 'ga';
    else chave = notas.reg <= 4 ? 'fin' : 'ga';

    // Precificação só como complemento, quando o preço é a área mais fraca.
    var complemento = notas.pre <= 5 && notas.pre <= Math.min(notas.reg, notas.cx, notas.dec);

    resultado = { notas: notas, plano: chave, complemento: complemento };
    desenhar();
  }

  function cor(n) { return n <= 4 ? 'var(--neg)' : n <= 7 ? 'var(--voo)' : 'var(--pos)'; }
  function faixa(n) { return n <= 4 ? 0 : n <= 7 ? 1 : 2; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }

  function desenhar() {
    var n = resultado.notas;
    var barras = $('r-barras'); barras.textContent = '';
    var leit = $('r-leituras'); leit.textContent = '';
    AREAS.forEach(function (a) {
      var row = el('div', 'barra');
      var t = el('span', 't');
      var f = el('i'); f.style.width = Math.max(n[a.id], 0.4) * 10 + '%'; f.style.background = cor(n[a.id]);
      t.appendChild(f);
      var b = el('b', '', n[a.id] + '/10'); b.style.color = cor(n[a.id]);
      row.appendChild(el('span', '', a.nome)); row.appendChild(t); row.appendChild(b);
      row.setAttribute('aria-label', a.nome + ': nota ' + n[a.id] + ' de 10');
      barras.appendChild(row);
      var p = el('p');
      p.appendChild(el('b', '', a.nome + ': '));
      p.appendChild(document.createTextNode(LEITURA[a.id][faixa(n[a.id])]));
      leit.appendChild(p);
    });
    var pl = PLANOS[resultado.plano];
    var box = $('r-indica'); box.textContent = '';
    box.appendChild(el('span', 'r', 'Solução indicada para o seu caso'));
    box.appendChild(el('h3', '', pl.nome));
    box.appendChild(el('p', 'frase', pl.frase));
    box.appendChild(el('p', '', pl.porque));
    box.appendChild(el('p', 'preco-i', pl.preco));
    if (resultado.complemento) {
      var s = el('div', 'soma');
      s.appendChild(el('b', '', 'Para somar'));
      s.appendChild(el('p', '', COMPLEMENTO)).style.margin = '4px 0 0';
      box.appendChild(s);
    }
    box.appendChild(el('p', 'pe', 'A indicação é um ponto de partida. A solução e a faixa de preço são confirmadas no diagnóstico por vídeo. Se a sua situação for muito específica, existe o Sob medida.'));
    mostrar('r');
    $('r-titulo').focus({ preventScroll: true });
    $('diagnostico').scrollIntoView({ behavior: suave(), block: 'start' });
  }

  function mensagemDiag() {
    var n = resultado.notas, pl = PLANOS[resultado.plano];
    var seg = $('f-segmento').value;
    var l = ['Olá, Sirino! Fiz o diagnóstico grátis no site.', ''];
    l.push('Nome: ' + $('f-nome').value.trim());
    l.push('Empresa: ' + $('f-empresa').value.trim() + (seg ? ' (' + seg + ')' : ''));
    l.push('', 'Notas de 0 a 10:');
    AREAS.forEach(function (a) { l.push('- ' + a.nome + ': ' + n[a.id]); });
    l.push('', 'Solução indicada: ' + pl.nome);
    if (resultado.complemento) l.push('Complemento: Precificação');
    l.push('', 'Quero agendar o diagnóstico por vídeo.');
    return l.join('\n');
  }

  $('q-comecar').addEventListener('click', function () { pergunta(0); });
  $('q-voltar').addEventListener('click', function () { if (atual > 0) pergunta(atual - 1); });
  $('r-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var erro = $('f-erro');
    if (!$('f-nome').value.trim() || !$('f-empresa').value.trim()) { erro.textContent = 'Preencha o seu nome e o nome da empresa.'; return; }
    if (!$('f-aceite').checked) { erro.textContent = 'Para enviar, marque que leu a política de privacidade e concorda com o envio.'; return; }
    erro.textContent = '';
    abrirWhats(mensagemDiag());
  });
  $('r-refazer').addEventListener('click', function () {
    for (var i = 0; i < resp.length; i++) resp[i] = undefined;
    resultado = null;
    $('r-form').reset(); $('f-erro').textContent = '';
    pergunta(0);
  });

  /* ---------------- Telas do sistema (abas) ---------------- */
  var TELAS = { indicadores: 'Tela Indicadores do Sistema Sirino', dre: 'Tela DRE gerencial do Sistema Sirino, com o resultado do mês',
    fluxo: 'Tela Fluxo de caixa do Sistema Sirino, com a previsão dos próximos 30 dias', inicio: 'Tela Início do Sistema Sirino' };
  var abas = document.querySelectorAll('[data-tela]');
  abas.forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-tela'), img = $('tela-pc');
      img.src = 'img/telas/pc-' + t + '.jpg'; img.alt = TELAS[t];
      abas.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
    });
  });

  /* ---------------- Agendar conversa ---------------- */
  // Botões "Quero entender" e "Pedir uma demonstração" levam ao formulário com o assunto escolhido.
  document.querySelectorAll('[data-assunto]').forEach(function (b) {
    b.addEventListener('click', function () {
      var sel = $('a-assunto'), alvo = b.getAttribute('data-assunto');
      for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === alvo) sel.selectedIndex = i;
      $('conversa').scrollIntoView({ behavior: suave(), block: 'start' });
      setTimeout(function () { $('a-nome').focus({ preventScroll: true }); }, 450);
    });
  });

  $('a-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var erro = $('a-erro');
    var nome = $('a-nome').value.trim(), emp = $('a-empresa').value.trim();
    if (!nome || !emp) { erro.textContent = 'Preencha o seu nome e o nome da empresa.'; return; }
    if (!$('a-aceite').checked) { erro.textContent = 'Para enviar, marque que leu a política de privacidade e concorda com o envio.'; return; }
    erro.textContent = '';
    abrirWhats([
      'Olá, Sirino! Vim pelo site e quero agendar uma conversa por vídeo.', '',
      'Nome: ' + nome,
      'Empresa: ' + emp,
      'Assunto: ' + $('a-assunto').value,
      'Melhor período: ' + $('a-periodo').value
    ].join('\n'));
  });
})();
