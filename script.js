const arquivosSecoes = [
  'historia.html',
  'variaveis.html',
  'entrada-saida.html',
  'operadores.html',
  'operadores-relacionais.html',
  'operadores-logicos.html',
  'operadores-atribuicao.html',
  'operadores-relacionais-2.html',
  'operadores-logicos-2.html',
  'operadores-atribuicao-2.html',
  'condicionais.html',
];

async function carregarSecoes() {
  const conteudos = await Promise.all(
    arquivosSecoes.map(async (arquivo) => {
      const resposta = await fetch(`sections/${arquivo}`);

      if (!resposta.ok) {
        throw new Error(`Falha ao carregar sections/${arquivo}: ${resposta.status}`);
      }

      return resposta.text();
    })
  );

  document.querySelector('.conteudo').innerHTML = conteudos.join('\n');
  inicializarConteudo();
}

function inicializarConteudo() {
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
      copiarCodigo(button.previousElementSibling.textContent);
    });
  });

  menu[0].classList.add('marcado');

  menu.forEach((item) => {
    item.addEventListener('click', () => {
      itemMarcado(item);
      sectionAtiva(item.dataset.section);
    });
  });

  function itemMarcado(itemSelecionado) {
    menu.forEach((item) => item.classList.remove('marcado'));
    itemSelecionado.classList.add('marcado');
  }

  function sectionAtiva(sectionId) {
    const section = document.getElementById(sectionId);

    if (!section) {
      console.error(`Seção não encontrada: ${sectionId}`);
      return;
    }

    sections.forEach((section) => section.classList.remove('ativo'));
    section.classList.add('ativo');
  }
}

async function copiarCodigo(text) {
  try {
    await navigator.clipboard.writeText(text);
    alert('codigo copiado: \n' + text);
  } catch (error) {
    console.error(error.message);
  }
}

carregarSecoes().catch((error) => {
  console.error('Não foi possível carregar as seções HTML.', error);
});
