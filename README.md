# Html-visualizer

Visualizador e editor de HTML em tempo real com funcionalidade de download.

## Descrição

Este projeto permite visualizar código HTML em tempo real enquanto você digita, com uma interface split-screen moderna e a capacidade de baixar o HTML editado.

## ✨ Características

- 📝 **Syntax Highlighting** - Editor CodeMirror com tema Dracula
- 👁️ **Preview em Tempo Real** - Visualização instantânea do código
- 🎨 **Interface Moderna** - Design gradiente com animações suaves
- 📱 **100% Responsivo** - Funciona perfeitamente em mobile, tablet e desktop
- ⚡ **Performance Otimizada** - Debounce e otimizações para dispositivos móveis
- ♿ **Acessível** - WCAG 2.1 AA compliant
- 🖥️ **Preview Responsivo** - Simule diferentes tamanhos de tela
- 📝 **Formatação Automática** - Formate seu código com um clique (Ctrl+Shift+F)
- ⬇️ **Download** - Baixe seu HTML editado
- ⌨️ **Atalhos de Teclado** - Ctrl+Z/Y para desfazer/refazer

## Como Usar

1. Execute o arquivo `start.bat` para iniciar o projeto
2. Cole ou digite seu código HTML no painel esquerdo
3. Visualize o resultado em tempo real no painel direito
4. Use os botões da toolbar para:
   - **Formatar** - Identar e organizar o código
   - **Desktop/Tablet/Mobile** - Simular diferentes tamanhos de tela
   - **Baixar** - Salvar o arquivo HTML

## 📱 Responsividade

O projeto foi desenvolvido com abordagem **Mobile-First** e funciona perfeitamente em:

- 📱 **Mobile** (320px - 639px) - Layout vertical otimizado
- 📱 **Tablet** (640px - 1023px) - Layout híbrido
- 🖥️ **Desktop** (1024px+) - Layout split-screen completo
- 🖥️ **Large Desktop** (1440px+) - Tipografia aumentada

### Breakpoints
- Mobile: 320px - 639px
- Tablet: 640px - 1023px  
- Desktop: 1024px+
- Large Desktop: 1440px+

Veja o [RESPONSIVE-CHECKLIST.md](RESPONSIVE-CHECKLIST.md) para detalhes completos.

## Estrutura do Projeto

```
Html-visualizer/
├── css/
│   └── style.css          # Estilos Mobile-First
├── js/
│   └── script.js          # Lógica da aplicação
├── index.html             # Estrutura HTML semântica
├── start.bat              # Inicializador do projeto
├── README.md              # Este arquivo
├── RULES.md               # Regras do projeto
└── RESPONSIVE-CHECKLIST.md # Checklist de responsividade
```

## Tecnologias

- HTML5 (Semântico)
- CSS3 (Mobile-First, CSS Variables, Flexbox, Grid)
- JavaScript (Vanilla ES6+)
- CodeMirror 5.65.2 (Editor com syntax highlighting)
- Google Fonts (Roboto Mono)

## Acessibilidade

- ♿ WCAG 2.1 AA compliant
- ⌨️ Navegação por teclado completa
- 🔍 Focus visível em todos os elementos
- 📢 ARIA labels e roles corretos
- 🎯 Touch targets ≥ 44px
- 🔊 Anúncios para screen readers
- 🎨 Suporte a prefers-reduced-motion
- 🎨 Suporte a prefers-contrast

## Performance

- ⚡ Debounce em eventos de input (300ms)
- 🚀 Viewport otimizado para mobile
- 📦 Recursos externos com preconnect
- 🎯 Animações otimizadas
- 💾 Código minificado e eficiente

## Desenvolvedor

**Dev Aleksandro Alves**
