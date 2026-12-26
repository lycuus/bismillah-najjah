// FLOATING ARABIC TEXT BACKGROUND
function initFloatingText() {
    const container = document.getElementById('floating-texts');
    if(!container) return;
    
    const text = "خير الناس أنفعهم للناس";
    const count = 15;

    for (let i = 0; i < count; i++) {
        const el = document.createElement('div');
        el.className = 'arabic-float';
        el.innerText = text;
        
        const top = Math.random() * 100;
        const left = Math.random() * 100;
        const size = 1 + Math.random() * 4;
        const duration = 15 + Math.random() * 20;
        const delay = Math.random() * -20;
        
        el.style.top = `${top}%`;
        el.style.left = `${left}%`;
        el.style.fontSize = `${size}rem`;
        el.style.animationDuration = `${duration}s`;
        el.style.animationDelay = `${delay}s`;
        
        container.appendChild(el);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initFloatingText();
});