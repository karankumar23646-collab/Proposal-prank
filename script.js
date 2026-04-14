const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');

noBtn.addEventListener('mouseenter', () => {

    const btnRect = noBtn.getBoundingClientRect();
    

    const padding = 50;
    const maxX = window.innerWidth - btnRect.width - padding;
    const maxY = window.innerHeight - btnRect.height - padding;

    const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
    const randomY = Math.max(padding, Math.floor(Math.random() * maxY));

    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
});

yesBtn.addEventListener('click', () => {
    document.querySelector('.container').innerHTML = `
        <h1 class="question">Yay! Best choice ever! 💖</h1>
        <p style="font-size: 1.5rem; color: #ff4d6d;">I'll pick you up at 8!</p>
    `;
});