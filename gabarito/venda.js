/* Venda do Gabarito FotoGrude: edite só os valores entre aspas.
   checkout: link de pagamento da Hotmart/Kiwify. Enquanto estiver vazio,
   o botão "Comprar" abre o WhatsApp com a mensagem pronta. */
var GABARITO_VENDA = {
  preco: "R$ 29,99",
  precoAntigo: "",          // opcional, ex.: "R$ 97,00" (aparece riscado)
  checkout: "https://pay.kiwify.com.br/SD1ucBV",  // link de pagamento da Kiwify (vazio = compra pelo WhatsApp)
  whatsapp: "5531982598701",
  pagina: "/gabarito-de-imas.html"
};

function gabaritoLinkCompra(origem) {
  if (GABARITO_VENDA.checkout) return GABARITO_VENDA.checkout;
  var msg = 'Olá! Quero comprar o Gabarito FotoGrude' + (origem ? ' (' + origem + ')' : '') + '.';
  return 'https://wa.me/' + GABARITO_VENDA.whatsapp + '?text=' + encodeURIComponent(msg);
}
