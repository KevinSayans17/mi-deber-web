document.querySelectorAll('.thumb').forEach(img=>{
  img.addEventListener('click', ()=>{
    const overlay=document.createElement('div');
    overlay.style.position='fixed';
    overlay.style.inset=0;
    overlay.style.background='rgba(0,0,0,.85)';
    overlay.style.display='flex';
    overlay.style.alignItems='center';
    overlay.style.justifyContent='center';
    overlay.style.zIndex=9999;
    const big=document.createElement('img');
    big.src=img.src;
    big.style.maxWidth='90%';
    big.style.maxHeight='90%';
    big.style.borderRadius='8px';
    overlay.appendChild(big);
    overlay.addEventListener('click', ()=>overlay.remove());
    document.body.appendChild(overlay);
  })
})
