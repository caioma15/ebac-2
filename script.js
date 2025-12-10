const numero = Math.floor (Math.random()*100)+1;
let tentativas = 0;
const botao_chutar = document.getElementById('botao_chutar');
const dica_resultado = document.getElementById('dica_resultado');
const chances = document.getElementById('chances');
const palpiteInput = document.getElementById('Palpite');


botao_chutar.addEventListener('click', function() {
    const palpite = Number(palpiteInput.value);
    tentativas++; 

    const tentativasRestantes = 10 - tentativas;
    chances.textContent = `Você tem ${tentativasRestantes} tentativas restantes.`;

    if (palpite < 1 || palpite > 100) {
        dica_resultado.textContent = 'Por favor, insira um número entre 1 e 100.';
        tentativas--;
        
    
    } else if (palpite === numero) {
        dica_resultado.textContent = `Parabéns! Você acertou o número ${numero} em ${tentativas} tentativas.`;
        botao_chutar.disabled = true;

    
    } else if (tentativas >= 10) { 
        dica_resultado.textContent = `Suas tentativas acabaram! O número era ${numero}.`;
        botao_chutar.disabled = true;


    } else if (palpite < numero) {
        dica_resultado.textContent = 'Tente um número maior!';

    } else {
        dica_resultado.textContent = 'Tente um número menor!';
    }
    
    palpiteInput.value = '';
   
});


