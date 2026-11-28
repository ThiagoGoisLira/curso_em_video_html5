# 🌐 Curso de HTML5 e CSS3: Projeto Google Glass (40 Horas)

<p align="center">
  <b>Repositório de estudos dedicado ao desenvolvimento do projeto prático do Curso em Vídeo ministrado pelo Professor Gustavo Guanabara.</b>
</p>

---

## 📌 Sobre o Projeto

Este projeto faz parte do curso completo de **HTML5 e CSS3 (40 Horas)** do Curso em Vídeo. O objetivo principal foi criar um site institucional completo para o **Google Glass**, aplicando conceitos fundamentais e avançados de estruturação semântica, estilização com CSS3, posicionamento de elementos, formulários interativos e técnicas de design web.

---

## 🚀 Tecnologias Utilizadas

* **HTML5:** Estruturação semântica da página (tags como `<header>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`, etc.).
* **CSS3:** Estilização visual, tipografia, esquema de cores, layout em colunas, tabelas e efeitos de transição (`hover`).
* **Google Fonts:** Importação de fontes personalizadas (como *Titillium Web* e *Bubblegum Sans*).
* **JavaScript:** Manipulação dinâmica de imagens no menu de navegação (`mudaFoto()`) e cálculo automático de valores no formulário de pedidos (`calc_total()`).

---

## 📂 Estrutura de Pastas

```text
projeto-google-glass/
│
├── _css/
│   ├── estilo.css
│   ├── specs.css
│   ├── fotos.css
│   ├── media.css
│   └── form.css
│
├── _imagens/
│   ├── glass-oculos-preto-peq.png
│   ├── home.png
│   └── ... (demais mídias e ícones do projeto)
│
├── _javascript/
│   └── funcoes.js
│
├── _media/
│   ├── 2009-lovers-carvings-bibio.mp3
│   └── getting-started.mp4
│
├── index.html
├── specs.html
├── fotos.html
├── multimidia.html
└── fale-conosco.html
```

---

## 🧠 O que foi aprendido e aplicado?

1. **Arquitetura de Páginas Múltiplas:** Organização e navegação entre a Página Principal (`index.html`), Especificações (`specs.html`), Fotos (`fotos.html`), Multimídia (`multimidia.html`) e Fale Conosco (`fale-conosco.html`).
2. **Posicionamento e Box Model:** Uso de margens, preenchimentos (*padding*), bordas, sombras (`box-shadow`) e alinhamento com `float` e `display`.
3. **Tabelas Estilizadas:** Criação da tabela de especificações técnicas do Google Glass utilizando `rowspan` e `colspan`.
4. **Mapas de Imagem (`<map>` e `<area>`):** Criação de áreas clicáveis na imagem do óculos na página de especificações para carregar detalhes via `<iframe>`.
5. **Galeria de Fotos Interativa:** Efeito de ampliação (*zoom*) ao passar o mouse sobre as miniaturas utilizando CSS3.
6. **Áudio e Vídeo:** Incorporação nativa de mídias HTML5 (`<audio>` e `<video>`) com múltiplos formatos para compatibilidade entre navegadores.
7. **Formulários Inteligentes:** Implementação de campos variados (`text`, `password`, `email`, `radio`, `date`, `number`, `range`, `color`, `datalist`, `select`, `textarea`) e cálculo em tempo real com JavaScript.

---

## 🔧 Como Visualizar o Projeto

Para rodar o projeto localmente em sua máquina, siga os passos abaixo:

1. Clone este repositório ou faça o download do arquivo ZIP:
   ```bash
   git clone https://github.com/ThiagoGoisLira/curso_em_video_html5.git
   ```
2. Acesse a pasta do projeto.
3. Dê um duplo clique no arquivo `index.html` para abri-lo diretamente no seu navegador de preferência (Google Chrome, Firefox, Edge, etc.).

---

## 📜 Créditos

* **Instrutor:** Prof. Gustavo Guanabara ([Curso em Vídeo](https://www.cursoemvideo.com/))
* **Finalidade:** Projeto educacional desenvolvido para prática e fixação dos fundamentos de desenvolvimento Front-End.