// Configuração do app Pedidos CEASA (GitHub Pages)
// Depois de editar, salve (Commit changes). Em 1 ou 2 minutos os celulares pegam a mudança.
window.CONFIG = {
  // Link do Apps Script: Implantar > Gerenciar implantações > "App da Web" (termina em /exec)
  api: "https://script.google.com/macros/s/AKfycbwLtK6Jxy9ONLVRx9FVLL_1r5V42a-gy1ZMI1pcBUjzMlAmcwAoK1WKwUiIf6hP5jw/exec",

  // Endereço do Firebase Realtime Database (aviso instantâneo entre os celulares).
  // Fica no painel do Firebase > Realtime Database, em cima da lista de dados.
  // Exemplo: "https://pedidos-ceasa-default-rtdb.firebaseio.com"
  // Deixe "" para não usar: o app pergunta a cada 5 segundos.
  firebase: "https://pedidos-ceasa-default-rtdb.firebaseio.com/",
};
