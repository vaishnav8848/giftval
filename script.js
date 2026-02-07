document.addEventListener('DOMContentLoaded', () => {
    const bgm = document.getElementById('bgm-audio');
    const favSong = document.getElementById('fav-song');
    let isPlayingFav = false;

    // 1. ADVANCED PARTICLE ENGINE
    window.spawnMagic = (type = 'petal', x = null, count = 1) => {
        const container = document.getElementById('particle-container');
        for(let i=0; i<count; i++) {
            const p = document.createElement('div');
            p.className = type;
            
            if(type === 'chocolate') p.innerHTML = '🍫';
            if(type === 'flower-icon') p.innerHTML = '🌹';
            if(type === 'petal') p.style.background = '#ff4d6d';

            p.style.left = (x || Math.random() * 100) + 'vw';
            p.style.setProperty('--tx', (Math.random() - 0.5) * 300 + 'px');
            p.style.animationDuration = (Math.random() * 3 + 4) + 's';
            
            container.appendChild(p);
            setTimeout(() => p.remove(), 7000);
        }
    };

    setInterval(() => spawnMagic('pearl', null, 1), 800);

    // 2. GIFT SYSTEM
    window.spawnGift = (type) => {
        const iconType = type === 'choc' ? 'chocolate' : 'flower-icon';
        spawnMagic(iconType, null, 15);
    };

    // 3. MUSIC TOGGLE
    window.toggleMusic = () => {
        if(!isPlayingFav) {
            bgm.pause();
            favSong.play();
            spawnMagic('pearl', 50, 20);
        } else {
            favSong.pause();
            bgm.play();
        }
        isPlayingFav = !isPlayingFav;
    };

    // 4. NAVIGATION & SCRATCH
    window.nextPage = (id) => {
        document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
        document.getElementById(id).classList.remove('hidden');
        if(id === 'step-2') initScratch();
        if(id === 'step-4') startTypewriter();
    };

    function initScratch() {
        const canvas = document.getElementById('scratch-canvas');
        const ctx = canvas.getContext('2d');
        const box = canvas.parentElement;
        canvas.width = box.offsetWidth; canvas.height = box.offsetHeight;

        const grad = ctx.createLinearGradient(0,0,canvas.width, canvas.height);
        grad.addColorStop(0, '#8a6e2f'); grad.addColorStop(0.5, '#fcf6ba'); grad.addColorStop(1, '#d4af37');
        ctx.fillStyle = grad; ctx.fillRect(0,0,canvas.width, canvas.height);

        let revealed = false;
        const handleScratch = (e) => {
            if(revealed) return;
            const rect = canvas.getBoundingClientRect();
            const x = (e.clientX || e.touches[0].clientX) - rect.left;
            const y = (e.clientY || e.touches[0].clientY) - rect.top;
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath(); ctx.arc(x,y,35,0,Math.PI*2); ctx.fill();

            const data = ctx.getImageData(0,0,canvas.width,canvas.height).data;
            let count = 0;
            for(let i=3; i<data.length; i+=4) if(data[i] === 0) count++;
            if(count > (data.length/4) * 0.5) {
                revealed = true; canvas.style.opacity = '0';
                spawnMagic('petal', 50, 40);
                setTimeout(() => nextPage('step-3'), 2000);
            }
        };
        canvas.addEventListener('touchmove', (e) => { e.preventDefault(); handleScratch(e); }, {passive:false});
    }

    // AUTHENTICATION
    document.getElementById('enter-btn').onclick = () => {
        if(document.getElementById('password-input').value.toLowerCase() === "radhu") {
            document.getElementById('login-screen').classList.add('hidden');
            document.getElementById('main-content').classList.remove('hidden');
            bgm.play(); initScratch();
        }
    };
    
    // ENVELOPE
    document.getElementById('main-envelope').onclick = function() {
        this.classList.add('open');
        setTimeout(() => {
            document.getElementById('envelope-wrapper').classList.add('hidden');
            document.getElementById('login-screen').classList.remove('hidden');
        }, 1000);
    };
});