const CHAVE='rpgninja.save.v1';
export const novo=()=>({cena:'inicio',flags:[]});
export function ler(){try{return JSON.parse(localStorage.getItem(CHAVE))}catch{return null}}
export function gravar(e){try{localStorage.setItem(CHAVE,JSON.stringify(e))}catch{}}
