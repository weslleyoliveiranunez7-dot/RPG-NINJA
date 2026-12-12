import {d,MAGIAS,atacar,gastar,curar,ganharXP} from './regras.js';
export function combate(h,lista,tela,fim){
  const ini=lista.map(i=>({...i,gelo:false}));
  const vivos=()=>ini.filter(i=>i.pv>0);
  function turno(log){
    const ops=[];
    for(const a of vivos()){
      ops.push([`Cajado em ${a.nome} (${a.pv} PV)`,()=>golpe(a,h.forca,6,'Cajadada')]);
      for(const k of ['fogo','gelo']) if(h.usos[k]) ops.push([`${MAGIAS[k].nome} em ${a.nome}`,()=>{gastar(h,k);golpe(a,h.intel,MAGIAS[k].dado,MAGIAS[k].nome,MAGIAS[k].congela)}]);
    }
    if(h.usos.armadura&&h.ca<14)ops.push([`Armadura Arcana (${h.usos.armadura})`,()=>{gastar(h,'armadura');h.ca=14;inimigos('A armadura te envolve. CA 14.')}]);
    if(h.usos.curar&&h.pv<h.pvMax)ops.push([`Curar Ferimentos (${h.usos.curar})`,()=>{gastar(h,'curar');inimigos(`Você recupera ${curar(h)} PV.`)}]);
    tela(`Seu turno — ${h.pv}/${h.pvMax} PV, CA ${h.ca}`,log,ops);
  }
  function golpe(a,mod,lados,nome,congela){
    const r=atacar(mod,a.ca,lados);
    if(r.acerto){a.pv-=r.dano;if(congela)a.gelo=true}
    inimigos(`${nome}: d20=${r.rolou}. ${r.acerto?`${r.dano} de dano${a.pv<=0?`, ${a.nome} cai`:''}.`:'Errou.'}`);
  }
  function inimigos(log){
    for(const i of vivos()){
      if(i.gelo){i.gelo=false;log+=`\n${i.nome} está congelado.`;continue}
      const r=atacar(i.bonus,h.ca,i.dado);
      if(r.acerto)h.pv=Math.max(0,h.pv-r.dano);
      log+=`\n${i.nome}: d20=${r.rolou}, ${r.acerto?`${r.dano} de dano`:'errou'}.`;
      if(!h.pv)return tela('Você caiu',log,[['Continuar',()=>fim(false)]]);
    }
    if(vivos().length)return turno(log);
    const xp=lista.reduce((s,i)=>s+i.xp,0),po=d(10);h.po+=po;h.ca=11;
    const subiu=ganharXP(h,xp);
    tela('Vitória',`${log}\n\n+${xp} XP, +${po} PO.${subiu?` Nível ${h.nivel}!`:''}`,[['Continuar',()=>fim(true)]]);
  }
  turno('Os goblins avançam.');
}
