let carrinho = [];
let desconto = 0;
const chavePix = "46988306624"; // Chave PIX sem espaços

// Adiciona um item ao carrinho
function adicionarAoCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

// Atualiza a exibição do carrinho
function atualizarCarrinho() {
    const cartItemsElement = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const subtotalElement = document.getElementById("subtotal-price");
    const totalElement = document.getElementById("total-price");
    const btnPay = document.getElementById("btn-pay");

    cartCount.innerText = carrinho.length;
    cartItemsElement.innerHTML = "";

    if (carrinho.length === 0) {
        cartItemsElement.innerHTML = '<li class="empty-cart">O carrinho está vazio.</li>';
        btnPay.disabled = true;
        subtotalElement.innerText = "0.00";
        totalElement.innerText = "0.00";
        return;
    }

    let subtotal = 0;
    carrinho.forEach((item, index) => {
        subtotal += item.preco;
        cartItemsElement.innerHTML += `
            <li>
                ${item.nome} - R$ ${item.preco.toFixed(2)}
                <button style="padding: 2px 6px; background: red;" onclick="removerDoCarrinho(${index})">X</button>
            </li>
        `;
    });

    let total = subtotal - desconto;
    if (total < 0) total = 0;

    subtotalElement.innerText = subtotal.toFixed(2);
    totalElement.innerText = total.toFixed(2);
    btnPay.disabled = false;
}

// Remove um item do carrinho
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// Aplica o cupom de desconto
function aplicarCupom() {
    const couponInput = document.getElementById("coupon-code").value.trim().toUpperCase();
    const couponMessage = document.getElementById("coupon-message");
    const discountElement = document.getElementById("discount-price");

    if (couponInput === "DESCONTO10") {
        desconto = 0.10; // Exemplo de cupom de R$ 0,10 de desconto
        couponMessage.style.color = "green";
        couponMessage.innerText = "Cupom de R$ 0,10 aplicado com sucesso!";
    } else {
        desconto = 0;
        couponMessage.style.color = "red";
        couponMessage.innerText = "Cupom inválido!";
    }

    discountElement.innerText = desconto.toFixed(2);
    atualizarCarrinho();
}

// Gera o QR Code PIX na tela
function gerarPix() {
    const total = document.getElementById("total-price").innerText;
    const pixArea = document.getElementById("pix-area");
    const qrcodeContainer = document.getElementById("qrcode");

    qrcodeContainer.innerHTML = ""; // Limpa QR Code anterior

    // Texto simulado para o QR Code (payload com chave PIX e valor)
    const pixPayload = `PIX CHAVE: ${chavePix} | VALOR: R$ ${total}`;

    new QRCode(qrcodeContainer, {
        text: pixPayload,
        width: 150,
        height: 150
    });

    pixArea.classList.remove("hidden");
}

// Copiar chave PIX para a área de transferência
function copiarPix() {
    navigator.clipboard.writeText(chavePix).then(() => {
        alert("Chave PIX copiada para a área de transferência!");
    });
}