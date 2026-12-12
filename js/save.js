import {novoHeroi} from './regras.js';
const CHAVE='rpgninja.save.v1';
export const novo=()=>({cena:'inicio',flags:[],heroi:novoHeroi()});
export function ler(){try{const s=JSON.parse(localStorage.getItem(CHAVE));return s&&{...novo(),...s}}catch{return null}}
export function gravar(e){try{localStorage.setItem(CHAVE,JSON.stringify(e))}catch{}}
