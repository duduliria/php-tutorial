const menu = document.querySelectorAll('.item-menu');
const sections = document.querySelectorAll('section');
const codigos = document.querySelectorAll('pre');


sections[0].classList.add('ativo');


codigos.forEach((codigo) => {
  const botaoCopiar = document.createElement('button');
  botaoCopiar.textContent = 'Copiar';

  codigo.appendChild(botaoCopiar);
});

const buttons = document.querySelectorAll('button');

buttons.forEach((button) => {
  button.addEventListener('click', () => { 
    copiarCodigo(button.previousElementSibling.textContent)
  });
});

async function copiarCodigo(text) {
  try {
    await navigator.clipboard.writeText(text);
    alert('codigo copiado: \n' + text)
  } catch (error) {
    console.error(error.message);
  }
}

menu[0].classList.add('marcado');

menu.forEach((item, index) => {
  item.addEventListener('click', () => {
    itemMarcado(index)
    sectionAtiva(index)
  });
})

function itemMarcado(index) {
  menu.forEach((item) => item.classList.remove('marcado'));
  menu[index].classList.add('marcado');
}

function sectionAtiva(index) {
  sections.forEach((section) => section.classList.remove('ativo'));
  sections[index].classList.add('ativo');
}
