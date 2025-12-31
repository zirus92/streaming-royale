const WHATSAPP_NUM = "529141229287";

// --- Actualizador de Precios ---
document.querySelectorAll('.plan-selector').forEach(select => {
    select.addEventListener('change', function() {
        const card = this.closest('.card-body-royale');
        const priceDisplay = card.querySelector('.price-val');
        const selectedOption = this.options[this.selectedIndex];
        priceDisplay.textContent = selectedOption.dataset.price;
        
        // Animación pequeña al cambiar precio
        priceDisplay.parentElement.style.transform = "scale(1.2) rotate(3deg)";
        setTimeout(() => priceDisplay.parentElement.style.transform = "scale(1) rotate(-3deg)", 200);
    });
});

// --- Botón Comprar ---
document.querySelectorAll('.btn-buy').forEach(btn => {
    btn.addEventListener('click', function() {
        const card = this.closest('.card-royale');
        const platform = card.querySelector('h3').innerText;
        
        // Datos del select
        const select = card.querySelector('.plan-selector');
        let plan = "Estándar";
        let price = "0";

        if(select) {
            plan = select.value;
            price = select.options[select.selectedIndex].dataset.price;
        } else {
            // Caso sin selector (plan único)
            price = card.querySelector('.price-val').innerText;
        }

        const msg = `👑 ¡Hola! Vengo de Streaming Royale.
Quiero desplegar esta carta en mi mazo:
🛡️ *Plataforma:* ${platform}
📜 *Plan:* ${plan}
💰 *Precio:* $${price} MXN`;

        window.open(`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(msg)}`, '_blank');
    });
});

// --- EASTER EGG: El Cofre Secreto ---
// Haz clic 5 veces rápido en el logo del footer para desbloquear
let clicks = 0;
const secretTrigger = document.getElementById('secret-trigger');
const emote = document.getElementById('king-emote');

if(secretTrigger) {
    secretTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        clicks++;
        if(clicks === 5) {
            triggerEasterEgg();
            clicks = 0;
        }
    });
}

function triggerEasterEgg() {
    emote.classList.add('show-emote');
    const audio = new Audio('https://freesound.org/data/previews/270/270402_5123851-lq.mp3'); // Sonido de éxito genérico
    audio.volume = 0.5;
    audio.play().catch(e => console.log("Audio autoplay bloqueado"));
    
    setTimeout(() => {
        emote.classList.remove('show-emote');
    }, 4000);
}
