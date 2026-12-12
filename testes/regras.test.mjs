import test from 'node:test';import assert from 'node:assert/strict';
import * as R from '../js/regras.js';
const fixo=v=>()=>v;
test('dado vai de 1 ao máximo',()=>{assert.equal(R.d(20,fixo(0)),1);assert.equal(R.d(20,fixo(.999)),20)});
test('20 acerta e dobra; 1 erra',()=>{assert.equal(R.atacar(0,99,6,fixo(.999)).dano,12);assert.equal(R.atacar(99,1,6,fixo(0)).acerto,false)});
test('usos de magia acabam',()=>{const h=R.novoHeroi();assert.ok(R.gastar(h,'gelo'));assert.ok(!R.gastar(h,'gelo'))});
test('cura respeita o máximo',()=>{const h=R.novoHeroi();h.pv=5;assert.equal(R.curar(h,fixo(.999)),1)});
test('300 XP sobe para o nível 2 com 13 PV',()=>{const h=R.novoHeroi();assert.ok(R.ganharXP(h,300,fixo(.999)));assert.equal(h.nivel,2);assert.equal(h.pvMax,13)});
test('carga máxima',()=>{assert.equal(R.pegar(R.novoHeroi(),{n:'bigorna',p:99}),false)});
                                                                                                     
