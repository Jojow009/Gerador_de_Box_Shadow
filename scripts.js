// Selecionando os inputs (barras deslizantes)
const horizontal = document.querySelector("#horizontal");
const vertical = document.querySelector("#vertical");
const blur = document.querySelector("#blur");
const spread = document.querySelector("#spread");

// Selecionando os inputs de texto (caixinhas de referência)
const horizontalValue = document.querySelector("#horizontal-value");
const verticalValue = document.querySelector("#vertical-value");
const blurValue = document.querySelector("#blur-value");
const spreadValue = document.querySelector("#spread-value");

// Selecionando o preview e a área de código
const previewBox = document.querySelector("#box");
const ruleArea = document.querySelector(".generated-rule");
const shadowValuesSpan = document.querySelector("#shadow-values");

// Função principal que atualiza tudo
function updateShadow() {
    // Pegando os valores atuais
    const h = horizontal.value;
    const v = vertical.value;
    const b = blur.value;
    const s = spread.value;

    // Atualizando os inputs de texto para acompanharem as barras
    horizontalValue.value = h;
    verticalValue.value = v;
    blurValue.value = b;
    spreadValue.value = s;

    // Criando a regra de sombra e aplicando na caixa
    const shadowRule = `${h}px ${v}px ${b}px ${s}px rgba(0, 0, 0, 0.5)`;
    previewBox.style.boxShadow = shadowRule;

    // Atualizando o texto na área de código
    shadowValuesSpan.innerText = `${shadowRule};`;
}

// Escutando os eventos nas barras deslizantes
horizontal.addEventListener("input", updateShadow);
vertical.addEventListener("input", updateShadow);
blur.addEventListener("input", updateShadow);
spread.addEventListener("input", updateShadow);

// Chamando a função ao carregar a página para aplicar a sombra inicial
updateShadow();

// Função extra: Copiar código ao clicar na área escura
ruleArea.addEventListener("click", () => {
    const codeToCopy = `box-shadow: ${shadowValuesSpan.innerText}`;
    navigator.clipboard.writeText(codeToCopy).then(() => {
        alert("Código CSS copiado para a área de transferência!");
    });
});