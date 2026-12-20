// Configuração do funil Mi Casa por Etapas
// pixel: ID do Pixel da Meta (só números). Vazio = pixel desligado.
// Links de checkout da Cakto: cole cada link quando o produto estiver criado.
window.MC = {
  pixel: '1755206149592181',
  backRedirect: true,
  checkout: {
    main: 'https://pay.cakto.com.br/3dx47tg_1513331',      // Mi Casa por Etapas · US$ 9,90 (com os 4 order bumps no checkout)
    esencial: 'https://pay.cakto.com.br/38pw9r4_1513382',  // Mi Casa por Etapas – Esencial · US$ 6,90 (back redirect)
    up1: 'https://pay.cakto.com.br/ntp5ypb_1513363',       // Acabados por Etapas · US$ 17
    down1: 'https://pay.cakto.com.br/ecuqf9q_1513367',     // Baño y Cocina sin Errores · US$ 9,90
    up2: 'https://pay.cakto.com.br/oc8vnco_1513371',       // Instalaciones que Crecen Contigo · US$ 14
    down2: 'https://pay.cakto.com.br/obenshn_1513377'      // Instalaciones: Lo Esencial · US$ 7,90
  }
};
