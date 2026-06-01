function calcularImpacto() {
    // Pega o valor digitado pelo usuário
    const hectares = document.getElementById('hectares').value;
    const resultadoDiv = document.getElementById('resultado');

    // Validação simples para ver se o campo não está vazio ou zerado
    if (hectares === '' || hectares <= 0) {
        alert('Por favor, insira uma quantidade válida de hectares.');
        return;
    }

    // Cálculos fictícios baseados em benefícios reais (médias por hectare/ano)
    // 1 hectare poupa aprox 20.000L de água por retenção na palhada
    // Evita a perda de cerca de 10 toneladas de terra por erosão
    // Economiza cerca de 30 litros de diesel por não usar arado pesado
    const aguaEconomizada = hectares * 20000;
    const soloProtegido = hectares * 10;
    const combustivelSalvo = hectares * 30;

    // Injeta os valores calculados no HTML com formatação de números local
    document.getElementById('agua').innerText = aguaEconomizada.toLocaleString('pt-BR');
    document.getElementById('solo').innerText = soloProtegido.toLocaleString('pt-BR');
    document.getElementById('combustivel').innerText = combustivelSalvo.toLocaleString('pt-BR');

    // Remove a classe 'hidden' para fazer o resultado aparecer na tela
    resultadoDiv.classList.remove('hidden');
}