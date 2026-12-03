/* ==========================================
   FORMULÁRIO DE CONTATO
========================================== */

// CAPTURAR ELEMENTOS

const formContato = document.getElementById('form-contato');

const modalContato = document.getElementById('modal-contato');

const fecharContato = document.getElementById('modal-contato-fechar');

const confirmarContato = document.getElementById('modal-contato-confirmar');


// MODO DEMONSTRAÇÃO

formContato.addEventListener('submit', function(evento) {

    evento.preventDefault();

    // VALIDAR FORMULÁRIO

    if (!formContato.reportValidity()) {
        return;
    }

    // SIMULAR CONFIRMAÇÃO PARA TESTAR O LAYOUT

    modalContato.querySelector('h2').textContent =
        'Mensagem enviada com sucesso!';

    modalContato.querySelector('p').textContent =
        'Muito Obrigado pelo contato.';

    // ABRIR MODAL

    modalContato.showModal();

    // BLOQUEAR ROLAGEM

    document.body.style.overflow = 'hidden';

});


// FUNÇÃO PARA FECHAR MODAL

function fecharModalContato() {

    modalContato.close();

}


// FECHAR PELO X

fecharContato.addEventListener('click', fecharModalContato);


// FECHAR PELO BOTÃO ENTENDIDO

confirmarContato.addEventListener('click', fecharModalContato);


// FECHAR CLICANDO FORA

modalContato.addEventListener('click', function(evento) {

    if (evento.target === modalContato) {

        fecharModalContato();

    }

});


// RESTAURAR ROLAGEM

modalContato.addEventListener('close', function() {

    document.body.style.overflow = '';

});