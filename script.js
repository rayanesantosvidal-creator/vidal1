// Seleciona todos os botões que têm a classe 'btn-proximo'
const avanca = document.querySelectorAll('.btn-proximo');

// Percorre cada botão encontrado no documento
avanca.forEach(button => {
    button.addEventListener('click', function() {
        // Encontra a div/passo que está atualmente visível (com a classe 'ativo')
        const atual = document.querySelector('.ativo');
        
        // Pega o valor do atributo 'data-proximo' do botão clicado e monta a ID do próximo passo (ex: 'passo-1')
        const proximoPasso = 'passo-' + this.getAttribute('data-proximo');

        // Remove a classe 'ativo' do passo atual para ocultá-lo
        atual.classList.remove('ativo');

        // Adiciona a classe 'ativo' ao próximo passo para exibi-lo na tela
        document.getElementById(proximoPasso).classList.add('ativo');
    });
});