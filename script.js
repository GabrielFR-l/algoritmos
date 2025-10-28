const avanca = document.querySelectorAll('.btn-proximo');

avanca.forEach(button => {
    button.addEventListener('click', function(){
        const atual = document.querySelector('.ativo');
        const proximoPassoID = this.getAttribute('data-proximo');
        
        // Constrói o ID completo (ex: 'passo-7')
        const proximoPasso = 'passo-' + proximoPassoID; 

        // Verifica se o próximo passo realmente existe antes de tentar ativá-lo
        const elementoProximo = document.getElementById(proximoPasso);

        if (elementoProximo) {
            atual.classList.remove('ativo');
            elementoProximo.classList.add('ativo');
        } else {
            console.error('Erro: O passo de destino com ID ' + proximoPasso + ' não foi encontrado.');
        }
    })
})