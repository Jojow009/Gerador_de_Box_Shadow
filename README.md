# Gerador de Box Shadow 🎨

Uma ferramenta web interativa e direta ao ponto para criar, visualizar e exportar regras de `box-shadow` em CSS. 

Este projeto prático de desenvolvimento web permite ajustar dinamicamente os parâmetros da sombra de um elemento e copiar o código CSS gerado com um único clique, agilizando a estilização de interfaces.

## 🚀 Funcionalidades

* **Pré-visualização em Tempo Real:** As mudanças nos controles refletem instantaneamente no elemento de demonstração.
* **Controles Dinâmicos:** Ajuste preciso através de barras deslizantes para:
    * Deslocamento Horizontal (Eixo X)
    * Deslocamento Vertical (Eixo Y)
    * Desfoque (Blur)
    * Espalhamento (Spread)
* **Sincronização de Inputs:** As barras deslizantes (`range`) e as caixas de texto (`text`) trabalham de forma conjunta.
* **Click-to-Copy:** Um clique na área do código gerado copia automaticamente a regra CSS completa para a sua área de transferência.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação da interface.
* **CSS3:** Estilização responsiva, layout utilizando Flexbox e design limpo.
* **JavaScript (Vanilla):** Lógica de atualização em tempo real, manipulação do DOM e integração com a API do Clipboard.

## ⚙️ Como Executar o Projeto

Como a aplicação é construída com arquivos estáticos, não é necessária a instalação de dependências ou servidores complexos.

1.  Faça o clone deste repositório:
    ```bash
    git clone [https://github.com/SeuUsuario/gerador-box-shadow.git](https://github.com/SeuUsuario/gerador-box-shadow.git)
    ```
2.  Acesse a pasta do projeto:
    ```bash
    cd gerador-box-shadow
    ```
3.  Abra o arquivo `index.html` diretamente no seu navegador de preferência.

## 🤝 Contribuição

A colaboração é essencial para a evolução de qualquer projeto. Se você tem ideias para melhorar esta ferramenta (como adicionar suporte para a cor da sombra, sombras internas ou múltiplas camadas), sinta-se à vontade para contribuir!

1. Faça um Fork do projeto
2. Crie uma Branch para sua modificação (`git checkout -b feature/MelhoriaSombra`)
3. Faça o Commit de suas mudanças (`git commit -m 'Adicionando seletor de cores'`)
4. Faça o Push para a Branch (`git push origin feature/MelhoriaSombra`)
5. Abra um Pull Request
