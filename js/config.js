// Configuração do funil Mi Casa por Etapas
// pixel: ID do Pixel da Meta (só números). Vazio = pixel desligado.
// Links de checkout da Cakto: cole cada link quando o produto estiver criado.
window.MC = {
  pixel: '1755206149592181',
  backRedirect: true,
  checkout: {
    main: '',      // Mi Casa por Etapas · US$ 9,90 (com os 4 order bumps no checkout)
    esencial: '',  // Mi Casa por Etapas – Esencial · US$ 6,90 (back redirect)
    up1: '',       // Acabados por Etapas · US$ 17
    down1: '',     // Baño y Cocina sin Errores · US$ 9,90
    up2: '',       // Instalaciones que Crecen Contigo · US$ 14
    down2: ''      // Instalaciones: Lo Esencial · US$ 7,90
  }
};
