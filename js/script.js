// Inicializar CodeMirror com Syntax Highlighting
const editor = CodeMirror.fromTextArea(document.getElementById('htmlInput'), {
    mode: 'htmlmixed',
    theme: 'dracula',
    lineNumbers: true,
    lineWrapping: true,
    autoCloseTags: true,
    autoCloseBrackets: true,
    matchBrackets: true,
    indentUnit: 2,
    tabSize: 2,
    indentWithTabs: false,
    // Mobile optimizations
    viewportMargin: window.innerWidth < 768 ? 10 : Infinity,
    scrollbarStyle: 'native'
});

// Histórico de edições (Undo/Redo já vem nativo no CodeMirror)
// Ctrl+Z para desfazer, Ctrl+Y para refazer

// Atualizar preview em tempo real com debounce para performance
let debounceTimer;
editor.on('change', function() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        const htmlContent = editor.getValue();
        const iframe = document.getElementById('htmlOutput');
        iframe.srcdoc = htmlContent;
    }, 300); // 300ms debounce
});

// Formatação automática de código
document.getElementById('formatBtn').addEventListener('click', function() {
    formatHTML();
});

// Atalho Ctrl+Shift+F para formatar
editor.setOption('extraKeys', {
    'Ctrl-Shift-F': function() {
        formatHTML();
    }
});

function formatHTML() {
    const content = editor.getValue();
    const formatted = beautifyHTML(content);
    editor.setValue(formatted);
}

function beautifyHTML(html) {
    let formatted = '';
    let indent = 0;
    const tab = '  ';
    
    html.split(/>\s*</).forEach(function(node) {
        if (node.match(/^\/\w/)) indent--;
        formatted += tab.repeat(indent > 0 ? indent : 0) + '<' + node + '>\r\n';
        if (node.match(/^<?\w[^>]*[^\/]$/) && !node.startsWith('input') && !node.startsWith('br') && !node.startsWith('img') && !node.startsWith('hr') && !node.startsWith('meta') && !node.startsWith('link')) {
            indent++;
        }
    });
    
    return formatted.substring(1, formatted.length - 3);
}

// Preview Responsivo
const responsiveButtons = document.querySelectorAll('.responsive-btn');
const iframe = document.getElementById('htmlOutput');

responsiveButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active from all buttons
        responsiveButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        
        this.classList.add('active');
        this.setAttribute('aria-pressed', 'true');
        
        const size = this.getAttribute('data-size');
        iframe.className = '';
        
        // Only apply size classes on desktop (>= 1024px)
        if (window.innerWidth >= 1024) {
            if (size === 'tablet') {
                iframe.classList.add('tablet');
            } else if (size === 'mobile') {
                iframe.classList.add('mobile');
            }
        }
        
        // Announce change for screen readers
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = `Preview alterado para ${size}`;
        document.body.appendChild(announcement);
        setTimeout(() => announcement.remove(), 1000);
    });
});

// Handle window resize to reset preview modes on mobile
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth < 1024) {
            iframe.className = '';
        }
    }, 250);
});

// Download HTML
document.getElementById('downloadBtn').addEventListener('click', function() {
    const htmlContent = editor.getValue();
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'download.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});
