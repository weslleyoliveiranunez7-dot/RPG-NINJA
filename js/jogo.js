import {novo,ler,gravar} from './save.js';
import {combate} from './combate.js';
import {peso,CARGA,descansar} from './regras.js';
import {desenhar} from './desenho.js';
const rolo=document.getElementById('rolo');
let cenas,estado=novo(),fundo='noite',monstros=0;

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
  const s=cenas[id];estado.cena=id;fundo=s.fundo;monstros=s.combate?s.combate.inimigos.length:0;if(s.descanso)descansar(estado.heroi);gravar(estado);
  const ops=s.opcoes.map(o=>[o.t,()=>{if(o.flag&&!estado.flags.includes(o.flag))estado.flags.push(o.flag);if(o.ir==='inicio')estado=novo();ir(o.ir)}]);
  if(s.combate)ops.push(['Lutar',()=>combate(estado.heroi,s.combate.inimigos,tela,ok=>{if(ok)return ir(s.combate.vence);estado=ler();ir(id)})]);
  ops.push(['Ver ficha',()=>ficha(id)]);
  tela(s.quem,s.texto,ops);
}
function ficha(volta){
  const h=estado.heroi;
  tela(`Thomélur, mago nível ${h.nivel}`,`PV ${h.pv}/${h.pvMax} · CA ${h.ca} · ${h.xp} XP · ${h.po} PO\nCarga ${peso(h)}/${CARGA}: ${h.itens.map(i=>i.n).join(', ')}`,[['Voltar',()=>ir(volta)]]);
}
function menu(){
  const salvo=ler(),ops=[['Novo jogo',()=>{estado=novo();ir('inicio')}]];
  if(salvo&&cenas[salvo.cena])ops.unshift(['Continuar',()=>{estado=salvo;ir(salvo.cena)}]);
  tela('RPG Ninja: A Saga de Thomélur','Temporada 1',ops);
}
(function quadro(t){desenhar(fundo,t||0,monstros);requestAnimationFrame(quadro)})();
fetch('data/cenas/cap1.json').then(x=>{if(!x.ok)throw 0;return x.json()}).then(j=>{cenas=j;menu()})
  .catch(()=>tela('Não carregou','Abra o jogo pelo GitHub Pages (ou um servidor local) e tente de novo.',[['Recarregar',()=>location.reload()]]));
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
