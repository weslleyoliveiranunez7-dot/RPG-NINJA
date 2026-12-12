# PROGRESSO — RPG NINJA: A Saga de Thomélur
(Arquivo para continuar em outra IA. Atualizar a cada episódio.)

## Pedido do usuário
Plano técnico de jogo baseado em série; ele envia episódio por episódio e a IA atualiza o plano. Sempre completo, bonito, zerável, bem estruturado, econômico em tokens. Pode aumentar a história; humor e humor negro liberados. Usar PNGs extraídos dos episódios. **É um RPG: tem que ter toda a liberdade.**
Entrega: zip só com arquivos novos/modificados; pastas "parte-N" com <100 arquivos.

## Continuar em outra IA/conta
Ler `INSTRUCOES_OUTRA_IA.md` (passo a passo, modo só texto sem imagens antigas, mensagem pronta) e `assets/MANIFESTO_ASSETS.md`.

## Fonte
Série "RPG Ninja" (leninjablog). m4a com transcrição embutida (metadado `lyrics`, ffprobe) + mp4 144p.
- Ep.1 O Pauzinho da Magia · Ep.2 Adeus, Vila dos Bruxão! · Ep.3 O Morto Que Tá Vivo, Mas Não Muito

## Feito
- [x] v0.1 Ep.1: criação de Thomélur (mago nv.1), regras, PNGs ep01
- [x] INSTRUCOES_OUTRA_IA.md + assets/MANIFESTO_ASSETS.md (parte-3)
- [x] v0.2 Ep.2: origem, Joãodhel, itens, rotas, viagem d20, combate com goblins, seção "Liberdade total", PNGs ep02, data/episodios/ep02.json

- [x] v0.3 Ep.3: XP/nível, saque, peso, descanso, ataque de oportunidade, Necromante, Zumbi, anão Verme'ryn, PNGs ep03, ep03.json

- [x] v0.4 Ep.4: fim do Zumbi, mão perdida, nível 2, chegada à Capital, Verme'ryn jogável, PNGs ep04, ep04.json

- [x] v0.5 Ep.5: Verme'ryn salvo, Engenheiro/Cuzãorok, Capital, General Silas Kow, PNGs ep05, ep05.json

- [x] v0.6 Ep.6: missão do rei, Capital, Sr. Rozor, economia, Lorde Michael, PNGs ep06, ep06.json

- [x] v0.7 Ep.7 (provisório, só imagem), PNGs ep07, ep07.json

- [x] v0.8 Ep.8 (provisório, só imagem), PNGs ep08, ep08.json

- [x] v0.9 Ep.9 (só imagem): Mago Bandido derrotado, nível 2, fichas e habilidades, PNGs ep09, ep09.json

- [x] v0.10 Eps.11–13 (só imagem) e etapas de produção

## Falta
- [ ] Revisar Ep.7 com transcrição
- [ ] Revisar Ep.8 com transcrição
- [ ] Revisar Ep.9 com transcrição
- [x] Ep.10 inventado (“Os Inquilinos”)
- [ ] Produção da Temporada 1: ver ETAPAS_PRODUCAO.md (Verme'ryn, Lorde Michael, Joãodhel, Cuzãorok)
- [ ] Confirmar autorização das artes do canal leninjablog
- [ ] Código (M0 Canvas+PWA) só após mais episódios
- [ ] Recortar personagens com fundo transparente
- [ ] Decidir regra de acerto definitiva (série inconsistente)

## Decisões
- Web 2D HTML5 Canvas, PWA, GitHub Pages, mobile-first; JSON; localStorage
- Liberdade: ação por texto livre + parser; Mestre-LLM opcional; mundo em nós; missão sem trilho; flags de consequência
- Regra adotada: acerto se d20 ≥ CA; CD fácil 10/média 15/difícil 20; floresta = 6 rodadas CD 15 +SAB
- 4 países = 4 atos; "Foda-se" secreto; 2 finais (Salvador/Destruidor) + secreto
- Estado ao fim do Ep.2: Thomélur 2/6 PV, ferida no ombro, 2 goblins mortos, meio caminho da Capital
- Modo só texto: o usuário às vezes não manda as imagens antigas; elas ficam guardadas em assets/epNN/ no repositório dele; a IA entrega só as imagens novas
- Numeração: parte-1 (v0.1), parte-2 (v0.2), parte-3 (instruções); próxima = parte-4
- Ep.3: magias em 3 cargas por descanso (adotado); descanso d20>12; nível 2 com 300 XP (tem 250); loot só ouro (196 PO)
- Estado ao fim do Ep.3: Thomélur nv.1, 250 XP, sem magia ofensiva, zumbi ainda de pé; anão Verme'ryn x Orc nos portões da Capital
- Numeração: parte-4 = v0.3; próxima = parte-5

- Estado ao fim do Ep.4: Thomélur nv.2, 300 XP, PV máx. 13, sem mão esquerda, Curar 2×, 196 PO, nos portões da Capital; Orc morto; Verme'ryn caído e gravemente ferido
- parte-5 = v0.4; próxima = parte-6
- Estado ao fim do Ep.5: Verme'ryn acordado e aliado; na Capital, Thomélur em particular com o General Silas; rei desaparecido; carta não entregue
- parte-6 = v0.5; próxima = parte-7
- Estado ao fim do Ep.6: 696 PO; na casa do Lorde Michael com Verme'ryn, combate com bandido iniciado; falar com Joãodhel antes de ir a Cuzãorok
- parte-7 = v0.6; próxima = parte-8
- Ep.7 (só imagem): bandido enfrentado com gelo e fogo; Thomélur 2 HP no painel; Verme'ryn caído, com a Morte
- parte-8 = v0.7; próxima = parte-9
- Ep.8 (só imagem): cinco entidades; Verme'ryn (22 HP) no reino das almas, duelo com Espectro, charada do Ceifador em aberto
- parte-9 = v0.8; próxima = parte-10
- Ep.9: magias com usos individuais (substitui 3 cargas); Thomélur 13 HP/300 XP; Verme'ryn 33 HP/317 XP
- parte-10 = v0.9; próxima = parte-11
- Ep.11 (tela): nível 3, Thomélur 1121 XP, Verme'ryn 1128 XP; nível 4 com 2700
- parte-11 = v0.10; próxima = parte-12

- Etapa 1 (base) entregue em parte-12: index.html, js/, data/cenas/cap1.json, PWA, save. Próxima: Etapa 2 (regras), parte-13

- Etapa 2 (regras) em parte-13: regras.js, combate.js, ficha, testes. Próxima: Etapa 3 (narrativa), parte-14
