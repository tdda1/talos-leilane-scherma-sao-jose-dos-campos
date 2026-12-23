/* v6.2 · o anel começa abaixo da assinatura em todas as larguras.
   Mede a assinatura e o conjunto (anel + retrato); se o topo do anel subir até ela,
   reduz o conjunto a partir do pé da cena, que fica no mesmo lugar. */
(function(){
  var raiz=document.documentElement, ass=document.querySelector('.ab-assina span'),
      conj=document.querySelector('.conj'), cena=document.querySelector('.ab-cena');
  if(!ass||!conj||!cena||!window.getComputedStyle)return;
  var FOLGA=0, RESPIRA=.016, pend=0;
  function ajusta(){
    pend=0;
    if(getComputedStyle(conj).position!=='absolute'){raiz.style.removeProperty('--enc');return}
    raiz.style.setProperty('--enc','1');
    var a=ass.getBoundingClientRect(), c=conj.getBoundingClientRect(), z=cena.getBoundingClientRect();
    var alvo=a.bottom+FOLGA, topo=c.top-RESPIRA*c.height, pe=z.bottom;
    if(topo>=alvo||pe-topo<=0)return;
    var s=Math.max(.6,(pe-alvo)/(pe-topo));
    raiz.style.setProperty('--enc',s.toFixed(4));
  }
  function pede(){if(!pend)pend=requestAnimationFrame(ajusta)}
  ajusta();
  addEventListener('resize',pede);
  addEventListener('orientationchange',pede);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(pede);
  addEventListener('load',pede);
  if(window.ResizeObserver)new ResizeObserver(pede).observe(cena);
})();
