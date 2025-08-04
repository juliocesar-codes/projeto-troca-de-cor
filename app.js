'use strict'

// Criação da Constante do botão para mudar a cor
const botaoTrocarCor = document.getElementById('trocar-cor')

// Criação da função de trocar cor
function trocarCor() {
    const cor = document.getElementById('cor').value
    document.documentElement.style.setProperty('--bg-color', cor)
}

// Colocando o método para escutar click
botaoTrocarCor.addEventListener('click', trocarCor)