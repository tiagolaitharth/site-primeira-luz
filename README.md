<div align="center">

# PRIMEIRA LUZ · A cidade acende. Você já está em casa.

Site de um lançamento imobiliário fictício, criado **da imagem ao código**: o prédio, a planta e os ambientes nasceram como imagens geradas por IA e viraram uma visita contínua, conduzida pela rolagem, com vídeo, luz interativa e uma maquete 3D ao vivo.

![HTML5](https://img.shields.io/badge/HTML5-semântico-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-mobile_first-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Canvas_e_Workers-F7DF1E?style=flat-square&logo=javascript&logoColor=111)
![Three.js](https://img.shields.io/badge/Three.js-maquete_3D-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-deploy-000000?style=flat-square&logo=vercel&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude_Code-IA-D97757?style=flat-square&logo=anthropic&logoColor=white)

### [Acessar demonstração na Vercel →](https://edificio-primeira-luz.vercel.app)

</div>

![Abertura do Primeira Luz no computador](docs/capa.jpg)

## Visão geral

O **Edifício Primeira Luz** é um prédio de 15 andares e 30 apartamentos de 118 m² na Gleba Palhano, em Londrina, vendido pela Varandal Imóveis. Em vez de galeria de fotos e lista de itens, o site é uma visita sem cortes: a pessoa chega ao prédio ao anoitecer, passa pelo saguão, sobe pela fachada, entra no 15º andar, conhece a sala e o quarto, vê a planta, desce olhando o lago e termina no plantão de vendas, diante da maquete.

> **Aviso:** o prédio, a imobiliária, a corretora, o telefone, o horário, os preços, o CRECI e o registro de incorporação são fictícios. O botão de WhatsApp só mostra um aviso: nenhum dado é enviado ou guardado. Os números do Lago Igapó vêm de documentos públicos da Prefeitura de Londrina e do IPPUL, mas a paisagem é ilustrativa.

## Destaques

- **Abertura que acende:** o prédio começa apagado e as luzes se acendem apartamento por apartamento, junto com as letras do título; tocar numa janela acende ou apaga a luz dela;
- **Visita contínua:** saguão, subida pelos andares, sala e quarto seguem a rolagem, para a frente e para trás;
- **Planta que se explica:** a câmera sai pelo teto do quarto e cada parte da casa acende na sua vez, até fechar em 118 m²;
- **Descida com vista:** do 15º ao 1º andar, o lago some aos poucos atrás das árvores, com o preço de cada altura;
- **Prédio que vira maquete:** os andares chegam voando, giram e encaixam; depois brotam as casas, as árvores, os quatro lagos e a ciclovia;
- **Escolha do andar:** rolar sobe pela maquete, e "Ver a vista" abre a varanda daquela altura;
- **Plantão no pé do prédio:** a câmera entra pela porta e, lá dentro, está a própria maquete, com o contato.

![Cinco momentos do site no celular](docs/celular.jpg)

## Da imagem ao site

O projeto começou por uma pesquisa de mercado, que definiu o público, a oferta e o que falta nos sites de imóveis. Depois vieram as imagens: o prédio, a planta, os ambientes e as vistas foram gerados no **ChatGPT** e conferidos entre si, para que tudo fosse o mesmo apartamento. As caminhadas entre uma imagem e outra são vídeos curtos, gerados no **Veo** pelo OpenRouter e corrigidos quadro a quadro em Python. A maquete não é imagem nem vídeo: é 3D, desenhado por código.

![A planta e o prédio gerados por IA, a abertura do site e a maquete em 3D](docs/processo.jpg)

| Etapa | Resultado |
| --- | --- |
| Vídeos gerados no Veo | 10, por US$ 1,50 no total |
| Trechos que o vídeo não resolveu | Refeitos no computador, sem custo, com OpenCV |
| Quadros usados no site | 509, em 4 trechos |
| Comparações de exemplos | Várias dobras escolhidas entre 3 opções montadas |

## IA como método de trabalho

O site foi produzido com IA generativa de ponta a ponta: **imagens** pelo ChatGPT, **vídeos** pelo Veo (OpenRouter) e **código** pelo [Claude Code](https://claude.com/claude-code), da Anthropic. A IA escreveu e revisou o código, montou os filmes e a maquete, testou a página no navegador e escreveu esta documentação.

A direção foi minha. A IA acelera a produção, mas cada decisão de marca, de layout e de experiência passou por escolha, comparação e correção. É assim que eu trabalho: **direção criativa e de produto, com execução por IA e entrega rápida.**

## Meu papel no processo

- Escolher o nicho de imóveis, a família do prédio e aprovar a pesquisa;
- Gerar as imagens no ChatGPT e escolher as que serviam;
- Trazer as referências do Pinterest e exigir o mesmo nível de imersão;
- Recusar o que tinha cara de anúncio genérico: raios de luz, mapa que rasga, lago escuro e folhas tapando a tela;
- Apontar defeitos de continuidade: cama e sofá que mudavam no meio da caminhada, poltrona que se deformava, árvores que sumiam da maquete;
- Questionar a escolha do andar, que passou de uma régua para a rolagem com a vista de cada altura;
- Aprovar uma dobra por vez e escolher o final entre 3 exemplos;
- Definir o limite de gasto e autorizar cada geração.

## Projeto em números

| Entrega | Resultado |
| --- | --- |
| Páginas | 1 |
| Paradas no menu | 10 |
| Andares com preço e vista | 15 |
| Dependências no site | 1 (Three.js) |
| PageSpeed no celular e no computador (25/12/2026) | 100 em desempenho, acessibilidade, práticas recomendadas e SEO |
| Fluidez média em celular simulado | 55 quadros por segundo |
| Peso da visita completa | cerca de 24 MB, baixados depois da abertura |

## Tecnologias e ferramentas

| Tecnologia | Aplicação no projeto |
| --- | --- |
| **HTML5** | Estrutura semântica, `<dialog>` para o menu e a visita, títulos legíveis por leitor de tela |
| **CSS3** | `lvh`, `svh` e `dvh` para acompanhar a barra do navegador, `mask`, `backdrop-filter`, `prefers-reduced-motion` |
| **JavaScript** | Roteiro único ligado à rolagem, luzes da abertura, preço e andar, contato |
| **Canvas 2D** | Filmes quadro a quadro, planta, descida e camadas da paisagem |
| **Three.js** | Maquete, montagem do prédio, plantão e a cena vista pela porta |
| **Web Workers** | Separação dos filmes em quadros sem travar a página |
| **esbuild** | Montagem e compressão, com a maquete em arquivo separado |
| **Python e OpenCV** | Correção dos vídeos, camadas da paisagem e pacotes de quadros |
| **Open Graph** | Prévia própria ao compartilhar o link |
| **Claude Code** | Implementação, testes no navegador e documentação |
| **Git, GitHub e Vercel** | Versionamento e hospedagem |

## Desafios e soluções

| Desafio | Solução aplicada |
| --- | --- |
| Vídeo gerado por IA que inventava portas e deformava móveis | A aproximação da fachada passou a ser feita com a própria foto em camadas, com um cenário só por cena |
| Cama e sofá diferentes entre duas imagens | O quarto e o sofá de uma única imagem seguem a câmera do começo ao fim |
| Passar da varanda para a maquete sem corte | A vista encolhe para dentro da janela e o prédio em volta se monta em 3D |
| Escolher o andar no celular sem parecer formulário | A própria rolagem sobe pelo prédio e acende cada andar |
| Botão cortado quando a barra do navegador aparece | Tudo o que fica embaixo sobe e desce junto com a barra |
| Engasgo na montagem da maquete | O desfoque é preparado antes, com a tela parada |
| Página pesada que não pode demorar a abrir | A foto da abertura vem primeiro, os filmes depois, e a maquete só após o primeiro gesto |
| Maquete que só ficava pronta depois de todos os filmes | Ela é preparada logo após o primeiro filme, antes de a pessoa chegar lá |
| Aparelho sem 3D | O site termina na varanda e mostra o contato ali |

## Organização do código

```text
├── src/
│   ├── index.html    a página, com os estilos
│   ├── site.js       roteiro da rolagem, planta, descida e contato
│   ├── luzes.js      abertura que acende
│   ├── passeio.js    filmes quadro a quadro
│   ├── maquete.js    maquete em Three.js e escolha do andar
│   └── plantao.js    plantão de vendas e última cena
├── public/
│   ├── filme/        quadros, planta e paisagem
│   ├── fontes/       Bodoni Moda e Jost
│   └── *.webp        prédio aceso e apagado
├── montar.mjs        gera a pasta dist/
└── docs/             imagens deste README
```

## Executar localmente

```bash
npm install
npm run build
npm start
```

e abrir o endereço que aparecer no terminal.

## Competências praticadas

- Pesquisa de mercado e definição de oferta;
- Direção criativa e de produto com IA generativa;
- Continuidade visual entre imagens, vídeo e 3D;
- Narrativa conduzida pela rolagem, mobile-first;
- Cena 3D em tempo real com Three.js;
- Desempenho: ordem de carregamento, Web Workers e código sob demanda;
- Acessibilidade: `aria`, foco visível e `prefers-reduced-motion`;
- Versionamento com Git e GitHub e deploy na Vercel.

## Status e limitações

A experiência está concluída no celular e adaptada para o computador. Os testes foram feitos em navegador, com telas simuladas; falta validar em aparelhos reais, principalmente no iPhone.

O WhatsApp e o "Como chegar" mostram só um aviso, porque o empreendimento não existe. Fontes Bodoni Moda e Jost, do Google Fonts, sob a licença SIL Open Font.
