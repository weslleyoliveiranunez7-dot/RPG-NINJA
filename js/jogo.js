import {novo,ler,gravar} from './save.js';
import {desenhar} from './desenho.js';
const rolo=document.getElementById('rolo');
let cenas,estado=novo(),fundo='noite';

function tela(titulo,texto,opcoes){
  rolo.replaceChildren();
  const h=document.createElement('h2'),p=document.createElement('p');
  h.textContent=titulo;p.textContent=texto;rolo.append(h,p);
  for(const [rotulo,acao] of opcoes){
    const b=document.createElement('button');b.textContent=rotulo;b.onclick=acao;rolo.append(b);
  }
  rolo.scrollTop=0;
}
function ir(id){
  const s=cenas[id];estado.cena=id;fundo=s.fundo;gravar(estado);
  const ops=s.opcoes.map(o=>[o.t,()=>{if(o.flag&&!estado.flags.includes(o.flag))estado.flags.push(o.flag);if(o.ir==='inicio')estado=novo();ir(o.ir)}]);
  tela(s.quem,s.texto,ops);
}
function menu(){
  const salvo=ler(),ops=[['Novo jogo',()=>{estado=novo();ir('inicio')}]];
  if(salvo&&cenas[salvo.cena])ops.unshift(['Continuar',()=>{estado=salvo;ir(salvo.cena)}]);
  tela('RPG Ninja: A Saga de Thomélur','Temporada 1',ops);
}
(function quadro(t){desenhar(fundo,t||0);requestAnimationFrame(quadro)})();
fetch('data/cenas/cap1.json').then(x=>{if(!x.ok)throw 0;return x.json()}).then(j=>{cenas=j;menu()})
  .catch(()=>tela('Não carregou','Abra o jogo pelo GitHub Pages (ou um servidor local) e tente de novo.',[['Recarregar',()=>location.reload()]]));
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
