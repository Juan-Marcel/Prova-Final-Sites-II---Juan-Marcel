/* O QUE/COMO/POR QUE: Define atalhos para manipular o DOM e formatar moedas. Utilizando funções de seta curtas ($ e fmtMoeda), simplifica-se o acesso a elementos por ID e a transformação de números em reais (R$), reduzindo repetição de código e deixando o arquivo mais limpo para leitura e manutenção. */
const $ = id => document.getElementById(id);
const fmtMoeda = v => `R$ ${v.toLocaleString('pt-BR', {minimumFractionDigits:2})}`;

/* O QUE/COMO/POR QUE: Armazena o banco de dados local da loja e o estado atual da aplicação. A constante 'db' contém todos os objetos dos produtos tecnológicos e suas propriedades. Variáveis como 'car', 'user' e 'selCat' guardam escolhas do usuário em memória, evitando chamadas a servidores e permitindo uma interface de resposta imediata. */
const db = [
  { id: 1, nome: "Smartphone Galaxy S26 Ultra", cat: "Smartphones", p: 4999.9, img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400", imgs: ["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400", "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400"], desc: "Processador Snapdragon 8 Elite, tela AMOLED 144Hz.", cores: ["Titânio Preto", "Azul Cobalto", "Prata"], mods: ["256GB", "512GB"] },
  { id: 2, nome: "Headset Gamer Cloud 7.1", cat: "Áudio", p: 349.9, img: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400", imgs: ["https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400"], desc: "Áudio espacial 7.1, iluminação RGB e 40h de bateria.", cores: ["Preto Matte", "Branco"], mods: ["Wireless"] },
  { id: 3, nome: "Notebook ProBook M3", cat: "Notebooks", p: 8499, img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400", imgs: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400"], desc: "Tela OLED 16', 32GB RAM para máxima produtividade.", cores: ["Cinza Espacial", "Prateado"], mods: ["1TB", "2TB"] },
  { id: 4, nome: "Smartwatch Pulse GPS", cat: "Wearables", p: 699, img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400", imgs: ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"], desc: "Monitoramento cardíaco avançado, oxímetro e GPS.", cores: ["Preto", "Azul Marinho"], mods: ["41mm", "45mm"] },
  { id: 5, nome: "Teclado Mecânico Nova 75%", cat: "Periféricos", p: 289.9, img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400", imgs: ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400"], desc: "Switches lineares Hot-Swap e keycaps PBT.", cores: ["Grafite", "Branco Ice"], mods: ["Switch Red", "Switch Brown"] },
  { id: 6, nome: "Mouse Gamer UltraLight 30K", cat: "Periféricos", p: 229, img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400", imgs: ["https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400"], desc: "Peso ultraleve de 49g e sensor óptico de 30.000 DPI.", cores: ["Preto", "Branco"], mods: ["Wireless 8K"] }
];

let car = [], user = null, cProd = null, selC = '', selM = '', selCat = 'Todos';

/* O QUE/COMO/POR QUE: Controla a navegação estilo Single Page Application (SPA) e alertas na tela. A função 'nav' altera as classes 'oculto' das seções e 'alternaModal' controla pop-ups, permitindo transitar entre início, carrinho e checkout sem recarregar a página, garantindo fluidez na experiência do usuário. */
const alternaModal = (id, show) => $(`m-${id}`).classList.toggle('oculto', !show);
const nav = p => {
  if (p === 'perfil' && !user) return alternaModal('auth', true);
  if (p === 'checkout' && !car.length) return aviso('Seu carrinho está vazio!');
  ['inicio', 'produto', 'perfil', 'checkout'].forEach(x => $(x).classList.toggle('oculto', x !== p));
  window.scrollTo(0, 0);
  if (p === 'checkout') { alternaModal('carrinho', false); renderCheck(); }
};
const aviso = msg => {
  const t = document.createElement('div');
  t.className = 'msg-aviso';
  t.innerHTML = `<i class="fa-solid fa-bolt texto-primario"></i> ${msg}`;
  document.body.appendChild(t); setTimeout(() => t.remove(), 3000);
};

/* O QUE/COMO/POR QUE: Gerencia a autenticação visual do usuário. Intercala abas de login/cadastro e manipula o objeto 'user' para simular a criação de sessão preenchendo os dados do perfil dinamicamente, permitindo testar o fluxo completo de compra e o preenchimento automático do formulário de checkout. */
const setAba = isLog => {
  $('f-log').classList.toggle('oculto', !isLog); $('f-cad').classList.toggle('oculto', isLog);
  $('b-log').className = `btn-aba ${isLog ? 'ativo' : ''}`;
  $('b-cad').className = `btn-aba ${!isLog ? 'ativo' : ''}`;
};
const entrar = (e, isCad) => {
  e.preventDefault();
  user = { nome: isCad ? $('cad-nome').value : 'Lucas Mendes', email: $(isCad ? 'cad-email' : 'log-email').value };
  $('lbl-user').innerText = user.nome.split(' ')[0]; $('p-nome').innerText = user.nome; $('p-email').innerText = user.email;
  $('p-ini').innerText = user.nome.split(' ').map(n=>n[0]).join('').substring(0,2).toUpperCase();
  if($('c-nome')) $('c-nome').value = user.nome; if($('c-email')) $('c-email').value = user.email;
  alternaModal('auth', false); aviso(`Bem-vindo de volta, ${user.nome}!`);
};
const sair = () => { user = null; $('lbl-user').innerText = 'Entrar'; nav('inicio'); aviso('Sessão encerrada.'); };

/* O QUE/COMO/POR QUE: Constrói dinamicamente a grade de produtos e os filtros baseados no array de itens, inserindo Template Strings no innerHTML. Essa técnica separa o conteúdo estrutural do DOM lógico, permitindo atualizar totalmente a vitrine de forma reativa a cada digitação no campo de busca ou clique na categoria. */
const renderUI = (itens = db) => {
  const cats = ['Todos', ...new Set(db.map(p => p.cat))];
  $('categorias').innerHTML = cats.map(c => `<button onclick="selCat='${c}'; renderUI(db.filter(x=>'${c}'==='Todos'||x.cat==='${c}'))" class="btn-categoria ${selCat===c?'ativo':''}">${c}</button>`).join('');
  
  $('grade-prods').innerHTML = itens.length ? itens.map(p => `
    <div class="cartao-produto">
      <div class="envolve-img" onclick="abrirProd(${p.id})"><img src="${p.img}"><span class="etiqueta-img">${p.cat}</span></div>
      <div class="corpo-cartao">
        <h3 class="titulo-produto" onclick="abrirProd(${p.id})">${p.nome}</h3>
        <p class="desc-produto">${p.desc}</p>
        <div class="rodape-cartao">
          <p class="preco-produto">${fmtMoeda(p.p)}</p>
          <button onclick="addCar(${p.id})" class="btn-add"><i class="fa-solid fa-cart-plus"></i></button>
        </div>
      </div>
    </div>`).join('') : '<p class="texto-suave coluna-toda pt-custom texto-centro">Nenhum produto encontrado.</p>';
  $('txt-total').innerText = `${itens.length} itens`;
};
const filtrar = () => { const t = ($('busca').value || $('busca-mob').value).toLowerCase(); renderUI(db.filter(p => p.nome.toLowerCase().includes(t) || p.cat.toLowerCase().includes(t))); };

/* O QUE/COMO/POR QUE: Injeta a página completa de detalhes do produto no HTML quando selecionado, utilizando o ID para resgatar informações específicas do objeto. É feito assim para recriar layouts complexos com seletores de variantes sem precisar criar dezenas de páginas estáticas isoladas. */
const setOp = (t, v) => { t==='c' ? selC=v : selM=v; document.querySelectorAll(`.op-${t}`).forEach(b => b.className = `btn-op op-${t} ${b.innerText.trim()===v?'ativo':''}`); };
const abrirProd = id => {
  cProd = db.find(p => p.id === id); selC = cProd.cores[0]; selM = cProd.mods[0];
  $('conteudo-produto').innerHTML = `
    <div class="grade-detalhes-prod">
      <div><img id="img-prin" src="${cProd.img}" class="img-prin-prod"><div class="lista-miniatura">${cProd.imgs.map(i=>`<img src="${i}" onclick="$('img-prin').src='${i}'" class="img-miniatura">`).join('')}</div></div>
      <div><span class="etiqueta-prod">${cProd.cat}</span>
        <h1 class="titulo-prod-detalhe">${cProd.nome}</h1>
        <p class="preco-prod-detalhe">${fmtMoeda(cProd.p)}</p><p class="desc-completa-prod">${cProd.desc}</p>
        <span class="rotulo-op">Cor</span><div class="lista-op">${cProd.cores.map((c,i)=>`<button onclick="setOp('c','${c}')" class="btn-op op-c ${i===0?'ativo':''}">${c}</button>`).join('')}</div>
        <span class="rotulo-op">Modelo</span><div class="lista-op">${cProd.mods.map((m,i)=>`<button onclick="setOp('m','${m}')" class="btn-op op-m ${i===0?'ativo':''}">${m}</button>`).join('')}</div>
        <button onclick="addCar(${id}, true)" class="btn-primario btn-grande btn-bloco mt-custom">Adicionar ao Carrinho</button>
      </div>
    </div>`;
  nav('produto');
};

/* O QUE/COMO/POR QUE: Executa toda a lógica operacional do carrinho e finalização de compras (cálculos, adição/remoção e seleção de pagamento). Ao centralizar essas operações, o app calcula a matemática automaticamente em tempo real e entrega ao usuário um fluxo limpo e preciso. */
const atuCar = () => {
  $('qtd-car').innerText = car.reduce((a, b) => a + b.q, 0);
  const t = car.reduce((a, b) => a + (b.p * b.q), 0); $('total-car').innerText = fmtMoeda(t);
  $('lista-carrinho').innerHTML = car.length ? car.map(i => `
    <div class="item-carrinho"><img src="${i.img}" class="img-carrinho">
      <div class="info-carrinho"><p class="titulo-item-carrinho">${i.nome}</p><p class="op-carrinho">${i.c} | ${i.m}</p>
      <div class="controles-carrinho"><p class="preco-item-carrinho">${fmtMoeda(i.p*i.q)}</p>
      <div class="caixa-qtd"><button onclick="altQtd('${i.idU}', -1)" class="btn-qtd">-</button><span class="texto-pequeno fonte-negrito">${i.q}</span><button onclick="altQtd('${i.idU}', 1)" class="btn-qtd">+</button></div></div></div>
    </div>`).join('') : '<p class="texto-suave texto-centro pt-custom texto-pequeno">Carrinho vazio</p>';
};
const addCar = (id, prod=false) => {
  const p = db.find(x => x.id === id); const c = prod?selC:p.cores[0], m = prod?selM:p.mods[0], idU = `${id}-${c}-${m}`;
  const f = car.find(x => x.idU === idU); f ? f.q++ : car.push({...p, idU, c, m, q:1});
  atuCar(); prod ? alternaModal('carrinho', true) : aviso('Produto adicionado ao carrinho!');
};
const altQtd = (idU, v) => { const i = car.find(x => x.idU === idU); i.q+=v; if(i.q<=0) car=car.filter(x=>x.idU!==idU); atuCar(); };

const setPag = m => { 
  $('pnl-pix').classList.toggle('oculto', m!=='pix'); $('pnl-credito').classList.toggle('oculto', m!=='credito');
  $('btn-pix').className = `btn-pagamento ${m==='pix'?'ativo':''}`; $('btn-credito').className = `btn-pagamento ${m==='credito'?'ativo':''}`;
};
const renderCheck = () => {
  const t = car.reduce((a, b) => a + (b.p * b.q), 0); $('check-total').innerText = fmtMoeda(t);
  $('check-itens').innerHTML = car.map(i => `<div class="linha-resumo"><p class="texto-suave">${i.q}x ${i.nome} <span class="texto-pequeno bloco">${i.c}</span></p><p class="fonte-negrito">${fmtMoeda(i.p*i.q)}</p></div>`).join('');
  $('sel-parc').innerHTML = [...Array(12)].map((_,i) => `<option>${i+1}x de ${fmtMoeda(t/(i+1))} sem juros</option>`).join('');
};
const finalizar = e => { e.preventDefault(); $('ok-id').innerText = Math.floor(Math.random()*9000); alternaModal('ok', true); };
const reseta = () => { car=[]; atuCar(); $('f-check').reset(); alternaModal('ok', false); nav('inicio'); };

/* O QUE/COMO/POR QUE: Alimenta componentes estáticos ao carregar a janela. Insere pedidos simulados no histórico do perfil e chama a primeira renderização da interface, garantindo que tudo esteja funcional no momento em que o usuário interagir com a loja. */
$('hist-pedidos').innerHTML += `<div class="item-hist"><div class="cabecalho-hist"><b class="texto-pequeno">#TNX-8942</b><span class="etiqueta-sucesso">Entregue</span></div><div class="centro-flex" style="justify-content: flex-start"><img src="${db[1].img}" style="width:2.5rem;height:2.5rem;border-radius:0.25rem;object-fit:cover;"><div><p class="fonte-negrito texto-pequeno">${db[1].nome}</p><p class="texto-destaque texto-pequeno fonte-negrito">${fmtMoeda(db[1].p)}</p></div></div></div>`;
window.onload = () => renderUI();