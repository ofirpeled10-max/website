document.querySelectorAll('#base > path, #base > g').forEach(el => {
  const deg = (1.5 + Math.random() * 2) * (Math.random() < 0.5 ? -1 : 1);
  const theta = Math.random() * Math.PI * 2;
  const dist = 6 + Math.random() * 10;
  const tx = Math.cos(theta) * dist;
  const ty = Math.sin(theta) * dist;
  el.style.setProperty('--rot', deg.toFixed(2) + 'deg');
  el.style.setProperty('--tx', tx.toFixed(1) + 'px');
  el.style.setProperty('--ty', ty.toFixed(1) + 'px');
});
