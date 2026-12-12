const c=document.getElementById('tela').getContext('2d');
const r=(x,y,w,h,cor)=>{c.fillStyle=cor;c.fillRect(x,y,w,h)};
const fundos={vila:['#8fb8d6','#4d7a3a'],taverna:['#4a3a30','#6b4a24'],noite:['#101828','#1f3324']};
function mago(x,y){r(x+4,y,16,14,'#8a5a2b');r(x+8,y+6,10,6,'#222');r(x+2,y+14,20,28,'#a06a34');r(x+26,y-4,3,46,'#7a2e1d')}
function mestre(x,y){r(x+4,y,14,14,'#d9a878');r(x,y+14,22,28,'#2f3550');r(x+4,y+10,14,10,'#ddd')}
function goblin(x,y){r(x+3,y,12,11,'#6f9a3a');r(x,y+3,3,4,'#6f9a3a');r(x+15,y+3,3,4,'#6f9a3a');r(x+3,y+11,12,17,'#5a4030')}
export function desenhar(fundo,t,monstros=0){
  const [ceu,chao]=fundos[fundo]||fundos.vila;
  r(0,0,320,180,ceu);r(0,130,320,50,chao);
  for(let i=0;i<6;i++)r(i*60+10,100-(i%2)*14,34,30+(i%2)*14,'#00000033');
  const s=Math.round(Math.sin(t/400));
  mago(80,90+s);
  if(monstros)for(let i=0;i<monstros;i++)goblin(190+i*34,104);else mestre(215,90);
}
