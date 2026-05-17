document.addEventListener('click', (e) => {
  for (let i = 0; i < 8; i++) {
    const img = document.createElement('img');

    img.src = 'efn.png';

    img.style.position = 'fixed';
    img.style.left = e.clientX + 'px';
    img.style.top = e.clientY + 'px';
    img.style.width = '60px';
    img.style.height = '60px';
    img.style.objectFit = 'cover';
    img.style.pointerEvents = 'none';
    img.style.borderRadius = '12px';
    img.style.zIndex = '9999';
    img.style.transition = 'transform 1.2s ease-out, opacity 1.2s ease-out';

    document.body.appendChild(img);

    const x = (Math.random() - 0.5) * 400;
    const y = (Math.random() - 0.5) * 400;
    const rotate = Math.random() * 720 - 360;

    requestAnimationFrame(() => {
      img.style.transform = `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(0.3)`;
      img.style.opacity = '0';
    });

    setTimeout(() => img.remove(), 1200);
  }
});