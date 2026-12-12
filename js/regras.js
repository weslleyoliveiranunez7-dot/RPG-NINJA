export const d=(lados,rng=Math.random)=>1+Math.floor(rng()*lados);
export const MAGIAS={
  fogo:{nome:'Flecha de Fogo',usos:1,dado:10},
  gelo:{nome:'Raio de Gelo',usos:1,dado:8,congela:true},
  curar:{nome:'Curar Ferimentos',usos:2,cura:8},
  armadura:{nome:'Armadura Arcana',usos:2,ca:14}
};
const usos=()=>Object.fromEntries(Object.entries(MAGIAS).map(([k,m])=>[k,m.usos]));
export const novoHeroi=()=>({nivel:1,xp:0,pv:6,pvMax:6,ca:11,forca:2,intel:4,con:1,po:100,usos:usos(),
  itens:[{n:'Pauzinho da Magia',p:2},{n:'Carta ao rei',p:0},{n:'Mapa de Fodãogar',p:0},{n:'Amuleto do Erudito',p:1}]});
export const CARGA=20;
export const peso=h=>h.itens.reduce((s,i)=>s+i.p,0);
export function pegar(h,item){if(peso(h)+item.p>CARGA)return false;h.itens.push(item);return true}
// 20 sempre acerta e dobra o dado; 1 sempre erra
export function atacar(mod,ca,lados,rng=Math.random){
  const r=d(20,rng),acerto=r===20||(r!==1&&r+mod>=ca);
  let dano=0;if(acerto){dano=d(lados,rng);if(r===20)dano+=d(lados,rng)}
  return{rolou:r,acerto,dano}
}
export function gastar(h,k){if(!h.usos[k])return false;h.usos[k]--;return true}
export function curar(h,rng=Math.random){const v=d(MAGIAS.curar.cura,rng),antes=h.pv;h.pv=Math.min(h.pvMax,h.pv+v);return h.pv-antes}
const NIVEIS=[0,300,900,2700];
export function ganharXP(h,xp,rng=Math.random){
  h.xp+=xp;let subiu=false;
  while(h.nivel<NIVEIS.length&&h.xp>=NIVEIS[h.nivel]){h.nivel++;h.pvMax+=d(6,rng)+h.con;subiu=true}
  if(subiu)descansar(h);
  return subiu
}
export function descansar(h){h.pv=h.pvMax;h.ca=11;h.usos=usos()}
