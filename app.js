let categoriaAtual = "Todas";
let carrinho = [];

const CATEGORIAS = [
  "Todas",
  "Plantas Naturais",
  "Vasos & Jardinagem",
  "Decoração",
  "Utilidades Domésticas",
  "Kits & Presentes"
];

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function renderizarMenu() {
  const nav = document.getElementById("menu-categorias");
  nav.innerHTML = CATEGORIAS.map(cat => {
    const ativo = cat === categoriaAtual ? "ativo" : "";
    return `<button onclick="filtrarCategoria('${cat}')" class="cat-btn ${ativo}">${cat}</button>`;
  }).join("");
}

function filtrarCategoria(cat) {
  categoriaAtual = cat;
  document.getElementById("titulo-categoria").innerText = cat === "Todas" ? "Todos os Produtos" : cat;
  renderizarMenu();
  renderizarProdutos();
}

function renderizarProdutos() {
  const grid = document.getElementById("grid-produtos");
  const filtrados = categoriaAtual === "Todas"
    ? PRODUTOS
    : PRODUTOS.filter(p => p.categoria === categoriaAtual);

  document.getElementById("total-itens").innerText = `${filtrados.length} produto(s) encontrado(s)`;

  grid.innerHTML = filtrados.map(p => {
    const blocoPlanta = p.planta ? `
      <div class="box-planta">
        <div class="box-planta-linha">
          <span>☀️ <strong>Luz:</strong> ${p.planta.luz}</span>
          <span>💧 <strong>Rega:</strong> ${p.planta.rega}</span>
        </div>
        <div class="box-planta-linha">
          <span>📏 <strong>Altura:</strong> ${p.planta.altura}</span>
          <span>🐾 <strong>Pet Friendly:</strong> ${p.planta.petFriendly ? "Sim ✅" : "Não ⚠️"}</span>
        </div>
        <p class="aviso-vivo">*Produto vivo: cada planta é única e pode ter pequenas variações naturais.</p>
      </div>
    ` : "";

    return `
      <div class="card-produto">
        <div class="card-capa">${p.icone}</div>
        <div class="card-corpo">
          <div>
            <span class="card-cat">${p.categoria}</span>
            <h4 class="card-nome">${p.nome}</h4>
            <p class="card-desc">${p.descricao}</p>
            ${blocoPlanta}
          </div>
          <div class="card-rodape">
            <span class="card-preco">${formatarMoeda(p.preco)}</span>
            <button onclick="adicionarAoCarrinho(${p.id})" class="btn-add">+ Adicionar</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function adicionarAoCarrinho(id) {
  const produto = PRODUTOS.find(p => p.id === id);
  const existente = carrinho.find(item => item.id === id);
  if (existente) {
    existente.qtd += 1;
  } else {
    carrinho.push({ ...produto, qtd: 1 });
  }
  atualizarCarrinho();
  abrirCarrinho();
}

function alterarQtd(id, delta) {
  const item = carrinho.find(i => i.id === id);
  if (!item) return;
  item.qtd += delta;
  if (item.qtd <= 0) {
    carrinho = carrinho.filter(i => i.id !== id);
  }
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const contador = document.getElementById("contador-carrinho");
  const tipoEntrega = document.getElementById("tipo-entrega").value;
  const avisoFrete = document.getElementById("aviso-frete");
  const btnFinalizar = document.getElementById("btn-finalizar");

  contador.innerText = carrinho.reduce((acc, i) => acc + i.qtd, 0);

  if (carrinho.length === 0) {
    lista.innerHTML = `<p style="text-align: center; color: #78716C; padding: 40px 0;">Seu carrinho está vazio.</p>`;
    document.getElementById("valor-subtotal").innerText = "R$ 0,00";
    document.getElementById("valor-frete").innerText = "R$ 0,00";
    document.getElementById("valor-total").innerText = "R$ 0,00";
    btnFinalizar.disabled = true;
    avisoFrete.innerText = "";
    return;
  }

  lista.innerHTML = carrinho.map(item => `
    <div class="item-carrinho">
      <div style="display: flex; align-items: center; gap: 10px;">
        <span style="font-size: 28px;">${item.icone}</span>
        <div>
          <strong style="font-size: 14px; display: block;">${item.nome}</strong>
          <span style="font-size: 12px; color: #2E5A44; font-weight: 700;">${formatarMoeda(item.preco)}</span>
        </div>
      </div>
      <div class="qtd-controles">
        <button onclick="alterarQtd(${item.id}, -1)" class="qtd-btn">-</button>
        <strong style="font-size: 14px;">${item.qtd}</strong>
        <button onclick="alterarQtd(${item.id}, 1)" class="qtd-btn">+</button>
      </div>
    </div>
  `).join("");

  const subtotal = carrinho.reduce((acc, i) => acc + i.preco * i.qtd, 0);
  const temPlanta = carrinho.some(i => Boolean(i.planta));
  let valorFrete = 0;
  let bloqueado = false;

  if (tipoEntrega === "fora-macapa") {
    if (temPlanta) {
      bloqueado = true;
      avisoFrete.style.color = "#DC2626";
      avisoFrete.style.fontWeight = "600";
      avisoFrete.innerText = "⚠️ Seu carrinho contém plantas naturais. Não enviamos plantas vivas para fora de Macapá. Selecione Retirada na Loja ou Entrega Local.";
    } else {
      valorFrete = 38.90;
      avisoFrete.style.color = "#57534E";
      avisoFrete.innerText = "Envio nacional via transportadora (prazo médio: 7 a 12 dias úteis).";
    }
  } else if (tipoEntrega === "retirada") {
    valorFrete = 0;
    avisoFrete.style.color = "#2E5A44";
    avisoFrete.innerText = "Retirada grátis na Av. Lourenço Araújo de Sá, 1852 — Novo Horizonte.";
  } else {
    if (subtotal >= LOJA_CONFIG.freteGratisMinimo) {
      valorFrete = 0;
      avisoFrete.style.color = "#2E5A44";
      avisoFrete.style.fontWeight = "600";
      avisoFrete.innerText = "🎉 Você ganhou Frete Grátis para Macapá!";
    } else {
      valorFrete = tipoEntrega === "zona-norte" ? 10.00 : 15.00;
      avisoFrete.style.color = "#57534E";
      avisoFrete.innerText = `Faltam ${formatarMoeda(LOJA_CONFIG.freteGratisMinimo - subtotal)} para ganhar Frete Grátis em Macapá.`;
    }
  }

  document.getElementById("valor-subtotal").innerText = formatarMoeda(subtotal);
  document.getElementById("valor-frete").innerText = bloqueado ? "Indisponível" : (valorFrete === 0 ? "Grátis" : formatarMoeda(valorFrete));
  document.getElementById("valor-total").innerText = bloqueado ? "---" : formatarMoeda(subtotal + valorFrete);
  btnFinalizar.disabled = bloqueado;
}

function abrirCarrinho() {
  document.getElementById("modal-carrinho").classList.remove("oculto");
  atualizarCarrinho();
}

function fecharCarrinho() {
  document.getElementById("modal-carrinho").classList.add("oculto");
}

function finalizarPedidoWhatsApp() {
  const selectEntrega = document.getElementById("tipo-entrega");
  const textoEntrega = selectEntrega.options[selectEntrega.selectedIndex].text;
  const total = document.getElementById("valor-total").innerText;

  const itensTexto = carrinho
    .map(i => `• ${i.qtd}x ${i.nome} (${formatarMoeda(i.preco * i.qtd)})`)
    .join("\n");

  const mensagem = encodeURIComponent(
    `Olá! Gostaria de finalizar meu pedido no site *${LOJA_CONFIG.nome}*:\n\n` +
    `${itensTexto}\n\n` +
    `*Entrega:* ${textoEntrega}\n` +
    `*Total:* ${total}\n\n` +
    `Como faço o pagamento via Pix ou Cartão?`
  );

  window.open(`https://wa.me{LOJA_CONFIG.whatsapp}?text=${mensagem}`, "_blank");
}

renderizarMenu();
renderizarProdutos();
