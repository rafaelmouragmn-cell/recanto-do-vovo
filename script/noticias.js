/* ==========================================
   NOTÍCIAS - FILTROS E PAGINAÇÃO
========================================== */

// ELEMENTOS DA PÁGINA

const formulario = document.getElementById('form-filtros');

const campoCategoria = document.getElementById('filtro-categoria');
const campoPeriodo = document.getElementById('filtro-periodo');
const campoTitulo = document.getElementById('filtro-titulo');

const todasNoticias = Array.from(
    document.querySelectorAll('.noticia-card')
);

const contador = document.getElementById('quantidade-noticias');
const mensagemVazia = document.getElementById('noticias-vazio');
const paginacao = document.querySelector('.noticias-paginacao');

const botaoAnterior = document.getElementById('pagina-anterior');
const botaoProximo = document.getElementById('proxima-pagina');
const botaoAtual = document.getElementById('pagina-atual');


// ==========================================
// CONFIGURAÇÕES
// ==========================================

const noticiasPorPagina = 3;

let paginaAtual = 1;
let noticiasFiltradas = [...todasNoticias];


// ==========================================
// NORMALIZAR TEXTO
// ==========================================

function normalizarTexto(texto) {

    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

}


// ==========================================
// MOSTRAR NOTÍCIAS DA PÁGINA ATUAL
// ==========================================

function mostrarNoticias() {

    const totalPaginas = Math.ceil(
        noticiasFiltradas.length / noticiasPorPagina
    );

    paginaAtual = Math.min(
        Math.max(paginaAtual, 1),
        Math.max(totalPaginas, 1)
    );

    const inicio = (paginaAtual - 1) * noticiasPorPagina;
    const fim = inicio + noticiasPorPagina;


    // ESCONDER TODAS AS NOTÍCIAS

    todasNoticias.forEach(noticia => {

        noticia.hidden = true;

    });


    // MOSTRAR APENAS AS NOTÍCIAS DA PÁGINA ATUAL

    noticiasFiltradas.slice(inicio, fim).forEach(noticia => {

        noticia.hidden = false;

    });


    // ATUALIZAR CONTADOR

    contador.textContent = noticiasFiltradas.length;


    // MENSAGEM SEM RESULTADOS

    mensagemVazia.hidden = noticiasFiltradas.length > 0;


    // ATUALIZAR PAGINAÇÃO

    botaoAtual.textContent = paginaAtual;

    botaoAtual.setAttribute(
        'aria-label',
        `Página ${paginaAtual}`
    );

    botaoAnterior.disabled = paginaAtual <= 1;

    botaoProximo.disabled = paginaAtual >= totalPaginas;


    // ESCONDER PAGINAÇÃO QUANDO NÃO HOUVER OUTRA PÁGINA

    paginacao.style.display =
        totalPaginas <= 1 ? 'none' : '';

}


// ==========================================
// FILTRAR NOTÍCIAS
// ==========================================

function filtrarNoticias() {

    const categoria = campoCategoria.value;

    const periodo = Number(campoPeriodo.value);

    const titulo = normalizarTexto(campoTitulo.value);


    // DATA ATUAL

    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);


    // DATA LIMITE DO FILTRO

    const limite = new Date(hoje);

    limite.setDate(limite.getDate() - periodo);


    // FILTRAR NOTÍCIAS

    noticiasFiltradas = todasNoticias.filter(noticia => {

        const categoriaNoticia = noticia.dataset.categoria;

        const tituloNoticia = normalizarTexto(
            noticia.dataset.titulo
        );

        const dataNoticia = new Date(
            noticia.dataset.data + 'T00:00:00'
        );


        // FILTRO POR CATEGORIA

        const categoriaValida =
            !categoria || categoriaNoticia === categoria;


        // FILTRO POR TÍTULO

        const tituloValido =
            tituloNoticia.includes(titulo);


        // FILTRO POR PERÍODO

        const periodoValido =
            periodo === 0 ||
            (dataNoticia >= limite && dataNoticia <= hoje);


        // COMBINAR TODOS OS FILTROS

        return categoriaValida &&
               tituloValido &&
               periodoValido;

    });


    // VOLTAR PARA A PRIMEIRA PÁGINA

    paginaAtual = 1;

    mostrarNoticias();

}


// ==========================================
// EVENTOS DOS FILTROS
// ==========================================

// BOTÃO BUSCAR

formulario.addEventListener('submit', evento => {

    evento.preventDefault();

    filtrarNoticias();

});


// FILTRAR AO ALTERAR A CATEGORIA

campoCategoria.addEventListener(
    'change',
    filtrarNoticias
);


// FILTRAR AO ALTERAR O PERÍODO

campoPeriodo.addEventListener(
    'change',
    filtrarNoticias
);


// PESQUISAR ENQUANTO O USUÁRIO DIGITA

campoTitulo.addEventListener(
    'input',
    filtrarNoticias
);


// ==========================================
// PAGINAÇÃO DAS NOTÍCIAS
// ==========================================

// VOLTAR PÁGINA

botaoAnterior.addEventListener('click', () => {

    if (paginaAtual > 1) {

        paginaAtual--;

        mostrarNoticias();

    }

});


// AVANÇAR PÁGINA

botaoProximo.addEventListener('click', () => {

    const totalPaginas = Math.ceil(
        noticiasFiltradas.length / noticiasPorPagina
    );

    if (paginaAtual < totalPaginas) {

        paginaAtual++;

        mostrarNoticias();

    }

});


// ==========================================
// INICIAR A PÁGINA
// ==========================================

filtrarNoticias();



/* ==========================================
   MODAL DE NOTÍCIAS
========================================== */

// ELEMENTOS DO MODAL

const modalNoticia = document.getElementById('noticia-modal');

const modalImagem = document.getElementById('modal-imagem');
const modalCategoria = document.getElementById('modal-categoria');
const modalData = document.getElementById('modal-data');
const modalTitulo = document.getElementById('modal-titulo');
const modalTexto = document.getElementById('modal-texto');

const modalFechar = document.getElementById('modal-fechar');
const modalVoltar = document.getElementById('modal-voltar');


// ACESSIBILIDADE

modalNoticia.setAttribute(
    'aria-labelledby',
    'modal-titulo'
);


// ==========================================
// FUNÇÃO PARA ABRIR O MODAL
// ==========================================

function abrirModalNoticia(card) {

    // CAPTURAR INFORMAÇÕES DA NOTÍCIA

    const imagem = card.querySelector('.noticia-imagem img');

    const categoria = card.querySelector('.noticia-categoria');

    const data = card.querySelector('time');

    const titulo = card.querySelector('h3');

    const descricao = card.querySelector('.noticia-descricao');

    const textoCompleto = card.querySelector('.noticia-texto-completo');


    // PREENCHER INFORMAÇÕES DO MODAL

    modalImagem.src = imagem.src;

    modalImagem.alt = imagem.alt;

    modalCategoria.textContent = categoria.textContent.trim();

    modalData.textContent = data.textContent.trim();

    modalTitulo.textContent = titulo.textContent.trim();


    // LIMPAR O CONTEÚDO ANTERIOR

    modalTexto.replaceChildren();


    // VERIFICAR SE EXISTE TEXTO COMPLETO

    if (textoCompleto) {

        textoCompleto.childNodes.forEach(node => {

            modalTexto.appendChild(node.cloneNode(true));

        });

    } else {

        // MOSTRAR DESCRIÇÃO RESUMIDA

        const paragrafo = document.createElement('p');

        paragrafo.textContent = descricao.textContent.trim();

        modalTexto.appendChild(paragrafo);

    }


    // ABRIR MODAL

    modalNoticia.showModal();


    // VOLTAR AO TOPO DO MODAL

    modalNoticia.scrollTop = 0;


    // BLOQUEAR ROLAGEM DA PÁGINA

    document.body.classList.add('modal-aberto');

}


// ==========================================
// EVENTOS PARA ABRIR O MODAL
// ==========================================

todasNoticias.forEach(card => {

    card.querySelectorAll(
        '.noticia-imagem, h3 a, .noticia-ler-mais'
    ).forEach(link => {

        link.addEventListener('click', evento => {

            evento.preventDefault();

            abrirModalNoticia(card);

        });

    });

});


// ==========================================
// FUNÇÃO PARA FECHAR O MODAL
// ==========================================

function fecharModalNoticia() {

    modalNoticia.close();

}


// FECHAR PELO BOTÃO X

modalFechar.addEventListener(
    'click',
    fecharModalNoticia
);


// FECHAR PELO BOTÃO INFERIOR

modalVoltar.addEventListener(
    'click',
    fecharModalNoticia
);


// FECHAR CLICANDO FORA DO MODAL

modalNoticia.addEventListener('click', evento => {

    if (evento.target === modalNoticia) {

        fecharModalNoticia();

    }

});


// ==========================================
// RESTAURAR ROLAGEM DA PÁGINA
// ==========================================

modalNoticia.addEventListener('close', () => {

    document.body.classList.remove('modal-aberto');

});