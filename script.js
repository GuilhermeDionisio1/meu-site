
// Função para alternar o menu hamburguer
const hamMenu = document.querySelector('.ham-menu');
const offScreenMenu = document.querySelector('.off-screen-menu');

hamMenu.addEventListener('click', () => {
  hamMenu.classList.toggle('active');
  offScreenMenu.classList.toggle('active');
});




  // Função para alternar o modo claro e escuro
  // Função para alternar o modo claro e escuro com toggle switch
function toggleTheme() {
  const isDark = document.getElementById('themeToggle').checked;
  document.body.classList.toggle('dark-mode', isDark);
  document.body.classList.toggle('light-mode', !isDark);
}

// Inicializa com modo claro
window.onload = () => {
  document.body.classList.add('light-mode');
};

  