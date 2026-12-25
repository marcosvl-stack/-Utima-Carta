<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Última Carta</title>
<meta name="claude:search" content="Jogo de cartas de combinar cores e números, no estilo UNO, contra robôs. Permite escolher nome, avatar, mesa, verso das cartas e número de adversários, com cartas animadas e confete na vitória.">
<link href="https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@600;900&display=swap" rel="stylesheet">
<style>
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);--bg:#2b1b5a;--mesa:#432b85;--tx:#fff;--v:#e8435a;--a:#1f8fe0;--g:#1fa971;--y:#f5b51b;--d:#f5b51b;--s:1}
body[data-destaque=rosa]{--d:#ff8ac2}body[data-destaque=ciano]{--d:#5ee6f2}
body[data-carta=compacta]{--s:.84}body[data-carta=grande]{--s:1.16}
body[data-mesa=galáxia]{--bg:#0d1040;--mesa:#3a2a7c}body[data-mesa=floresta]{--bg:#163d24;--mesa:#2b6b3f}
*{box-sizing:inherit;margin:0;padding:0}
html,body{height:100%}
body{background:var(--bg);color:var(--tx);font:600 17px Nunito,system-ui,sans-serif;overflow:hidden;transition:background .4s}
body[data-mesa=feira]{--bg:#0c5c56;--mesa:#127a6e}
body[data-mesa=brasa]{--bg:#5a1730;--mesa:#86283f}
body[data-mesa=dia]{--bg:#cfeaff;--mesa:#fff;--tx:#1c2450}
h1{font:400 clamp(44px,13vw,72px)/.95 "Lilita One",system-ui;text-align:center}
button,input{font:inherit;cursor:pointer}
button:focus-visible,input:focus-visible{outline:3px solid var(--d);outline-offset:2px}
.btn{min-width:min(280px,80vw);font-size:19px;background:var(--d);color:var(--dt,#2a1b00);border:0;border-radius:99px;padding:15px 26px;font-weight:900;box-shadow:0 4px 0 #0005}
.btn:disabled{opacity:.35;cursor:default}
.tela{position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;background:var(--bg);z-index:20;overflow:auto;justify-content:safe center}
.tela[hidden],[hidden]{display:none!important}
.grupo{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center}
.grupo span{width:100%;text-align:center}
.op{background:var(--mesa);color:var(--tx);border:3px solid transparent;border-radius:14px;padding:7px 13px}
.op.on{border-color:var(--d)}
#eu .btn{min-width:0}#topo-barra{display:flex}h2{font:400 30px "Lilita One",system-ui}
input[type=text],input[type=password]{padding:10px 14px;border-radius:14px;border:0;text-align:center;cursor:text}
#jogo{height:100%;max-width:900px;margin:auto;display:flex;flex-direction:column;padding:8px}
#bots{display:flex;justify-content:space-around;min-height:118px}
.bot{text-align:center;padding:6px 10px;border-radius:16px;border:3px solid transparent;transition:.3s}
.bot.vez,#eu.vez{border-color:var(--d);background:var(--mesa);transform:scale(1.06)}
.bot i{font-style:normal;font-size:44px;display:block}
#centro{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:radial-gradient(closest-side,var(--mesa),transparent)}
#pilhas{display:flex;gap:28px;align-items:center}
.carta{--c:#222;width:calc(82px*var(--s));height:calc(120px*var(--s));flex:none;border-radius:12px;border:4px solid #fff;background:var(--c);color:#fff;position:relative;display:grid;place-items:center;font:calc(50px*var(--s)) "Lilita One",system-ui;box-shadow:0 5px 10px #0006;text-shadow:0 2px 0 #0006}
.carta small+b+small{top:auto;left:auto;bottom:2px;right:5px;rotate:180deg}
.carta.w:not(.verso)::before{content:"";position:absolute;inset:22% 10px;border-radius:10px;background:conic-gradient(var(--v) 25%,var(--a) 0 50%,var(--g) 0 75%,var(--y) 0)}
.carta b{position:relative;font-weight:400}
.carta small{position:absolute;top:2px;left:6px;font-size:calc(17px*var(--s))}
.v{--c:var(--v)}.a{--c:var(--a)}.g{--c:var(--g)}.y{--c:var(--y)}
.w{--c:#17171d}
.verso{--c:repeating-linear-gradient(45deg,#1a1038 0 9px,#3b2778 9px 18px)}
body[data-verso=xadrez] .verso{--c:repeating-conic-gradient(#14532d 0 25%,#e9c46a 0 50%) 0 0/24px 24px}
body[data-verso=ondas] .verso{--c:repeating-radial-gradient(circle at 0 0,#093b5c 0 8px,#1272a0 8px 16px)}
body[data-verso=bolas] .verso{--c:radial-gradient(#ffd34d 28%,#b22b55 31%) 0 0/18px 18px}
#monte{border:4px solid #fff;cursor:pointer}
#monte.chama{animation:pulso 1s infinite}
@keyframes pulso{50%{transform:translateY(-7px);box-shadow:0 0 22px var(--y)}}
#cor{width:22px;height:22px;border-radius:50%;border:3px solid #fff;display:inline-block;vertical-align:middle;background:var(--c)}
#msg{min-height:22px;text-align:center}
#eu{display:flex;justify-content:space-between;align-items:center;gap:8px;border:3px solid transparent;border-radius:16px;padding:4px}
#mao{display:flex;overflow-x:auto;padding:22px 12px 12px;min-height:calc(160px*var(--s))}
#mao .carta{margin:0 -7px;transition:transform .2s;cursor:pointer}
#mao .carta:first-child{margin-left:auto}#mao .carta:last-child{margin-right:auto}
#mao .ok{transform:translateY(-14px);border-color:#fff6a8}
#mao .nao{filter:brightness(.6)}
#mao .ok:hover{transform:translateY(-22px) rotate(-3deg)}
.treme{animation:treme .35s}
@keyframes treme{25%{translate:-7px}75%{translate:7px}}
.voa{position:fixed!important;z-index:15;margin:0!important;pointer-events:none}
#aviso{position:fixed;top:36%;left:0;right:0;text-align:center;font:54px "Lilita One",system-ui;color:#fff;text-shadow:0 5px 0 #000a;pointer-events:none;z-index:16;opacity:0}
.tela{padding-top:64px}.volta{position:absolute;top:12px;left:12px}
.cores{display:grid;grid-template-columns:90px 90px;gap:12px}
.cores button{height:90px;border-radius:20px;border:4px solid #fff;background:var(--c);color:#fff;font-weight:900}
.conf{position:fixed;top:-12px;width:9px;height:14px;z-index:30;pointer-events:none}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
@property --ang{syntax:"<angle>";inherits:false;initial-value:0deg}
body::after{content:"";position:fixed;inset:3px;border:6px solid transparent;border-radius:24px;background:conic-gradient(from var(--ang),var(--v),var(--y),var(--g),var(--a),var(--v)) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none;z-index:40;animation:roda 8s linear infinite}
@keyframes roda{to{--ang:360deg}}
#jogo{padding:16px}
.bot{background:#0002;border-color:#fff3}
#centro{border:3px dashed #fff5;border-radius:50%/22%;outline:6px solid #0002;margin:8px}
#mao{border:3px solid #fff3;border-radius:22px;background:#0002}
.op{box-shadow:inset 0 0 0 2px #fff3,0 3px 0 #0004}
.btn{border:3px solid #fff;position:relative;overflow:hidden;animation:entra .45s backwards}
.btn:nth-of-type(2){animation-delay:.07s}.btn:nth-of-type(3){animation-delay:.14s}.btn:nth-of-type(4){animation-delay:.21s}
.btn::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,#0000 35%,#fffa 50%,#0000 65%);translate:-110% 0;animation:brilho 3s infinite;pointer-events:none}
button:not(.carta){transition:transform .15s,filter .15s}
button:not(.carta):not(:disabled):hover{transform:translateY(-3px) scale(1.04);filter:brightness(1.1)}
button:not(.carta):not(:disabled):active{transform:scale(.9)}
#ultima:not(:disabled){animation:pulso 1s infinite}
h1{text-shadow:0 4px 0 var(--v),0 8px 0 #0005}
@keyframes entra{from{opacity:0;translate:0 24px;scale:.8}}
@keyframes brilho{40%,100%{translate:110% 0}}
body[data-borda=desligada]::after{display:none}
#titulo{font-size:clamp(76px,25vw,140px);line-height:.9;text-shadow:none}
#titulo span{display:block;white-space:nowrap}
#titulo i{--c:var(--v);display:inline-block;font-style:normal;color:var(--c);-webkit-text-stroke:8px #fff;paint-order:stroke fill;filter:drop-shadow(0 7px 0 #0007);animation:onda 2.4s calc(var(--i)*.12s) infinite}
#titulo i:nth-child(4n+2){--c:var(--y)}#titulo i:nth-child(4n+3){--c:var(--g)}#titulo i:nth-child(4n){--c:var(--a)}
#titulo i:nth-child(odd){rotate:-5deg}#titulo i:nth-child(even){rotate:5deg}
@keyframes onda{15%{translate:0 -12px;scale:1.08}30%{translate:0 0}}
#nome,#nomeOn{display:none}
body[data-mesa=oceano]{--bg:#062f5c;--mesa:#0d5596}body[data-mesa=chiclete]{--bg:#8a1f6b;--mesa:#b8368f}
body[data-mesa=lava]{--bg:#2a0a0a;--mesa:#a3320b}body[data-mesa=ouro]{--bg:#4a3605;--mesa:#8a6a12}
body[data-verso="arco-íris"] .verso{--c:linear-gradient(160deg,#e8435a,#f5b51b,#1fa971,#1f8fe0,#8a4fe0)}
body[data-verso=estrelas] .verso{--c:radial-gradient(circle,#fff 12%,#0000 15%) 0 0/19px 23px,#10143f}
body[data-destaque=branco]{--d:#fff}body[data-destaque=verde]{--d:#5fe08f}body[data-destaque=laranja]{--d:#ff9a3c}
body[data-destaque=roxo]{--d:#7a3fd1;--dt:#fff}body[data-destaque=vermelho]{--d:#c4233b;--dt:#fff}body[data-destaque=neon]{--d:#c6ff00}
body[data-destaque="arco-íris"] .btn,body[data-destaque="arco-íris"] .op.on{background:linear-gradient(90deg,#ff8da1,#ffd34d,#7be0a0,#7cc4ff,#c9a0ff)}
.op{background:color-mix(in srgb,var(--d) 30%,var(--mesa));border-color:var(--d)}
.op.on{background:var(--d);color:var(--dt,#2a1b00);border-color:#fff}
.trava{opacity:.5}
#faixa{display:flex;align-items:center;gap:10px;font-size:28px}
#faixa #cor{width:auto;height:auto;border-radius:99px;border:4px solid #fff;padding:6px 24px;font:28px "Lilita One",system-ui;color:#fff;text-shadow:0 2px 3px #000b;background:var(--c);box-shadow:0 0 24px var(--c)}
#jogo #centro{border:6px solid var(--c);box-shadow:inset 0 0 50px var(--c);transition:border-color .3s,box-shadow .3s}
#topo{border-radius:16px;box-shadow:0 0 0 7px var(--c),0 0 28px 10px var(--c)}
.qt{display:inline-block;background:#fff;color:#1c1440;border-radius:99px;padding:2px 10px;font-weight:900;white-space:nowrap;text-shadow:none}
#nomeEu{background:#fff;color:#1c1440;border-radius:99px;padding:6px 14px;font-weight:900}
.bot:not(.vez){opacity:.5;transform:scale(.92)}
.bot.vez,#eu.vez{border:4px solid #ffe14d;background:#ffe14d40;box-shadow:0 0 24px 6px #ffe14d;animation:vez 1s infinite}
.bot.vez::after,#eu.vez #nomeEu::before{content:"▶ VEZ";font-weight:900;background:#ffe14d;color:#231600;border-radius:99px;padding:1px 10px;white-space:nowrap}
.bot.vez::after{display:table;margin:4px auto 0}
#eu.vez #nomeEu::before{content:"▶ SUA VEZ";margin-right:8px}
#eu.vez+#mao{border-color:#ffe14d;box-shadow:0 0 22px #ffe14d}
@keyframes vez{50%{box-shadow:0 0 8px 2px #ffe14d;scale:1.05}}
#pergunta{z-index:35}
#bots{flex-wrap:wrap;gap:6px}#jogo{overflow-y:auto}
#bots:has(.bot:nth-child(4)) .bot{font-size:13px;padding:3px 6px}#bots:has(.bot:nth-child(4)) .bot i{font-size:24px}#bots:has(.bot:nth-child(4)){min-height:0}
body::after,.btn::after{animation:none}.btn::after{display:none}
#titulo i{filter:none}
@keyframes pulso{50%{transform:translateY(-7px)}}
@keyframes vez{50%{scale:1.05}}
#bots{flex:none;flex-wrap:nowrap;overflow-x:auto;overscroll-behavior-x:contain;justify-content:safe center;align-items:flex-start;gap:14px;padding:12px 16px 16px}
.bot{flex:none}.bot.vez{order:-1}
#centro{flex:1 0 auto;padding:10px 0}
#relogio{font-weight:900;font-size:22px;background:#fff;color:#1c1440;border-radius:99px;padding:2px 16px;font-variant-numeric:tabular-nums}
#relogio.fim-tempo{background:#c4233b;color:#fff}
</style>
</head>
<body>
<div id="jogo">
<div id="topo-barra"><button class="op" data-acao="sair">← Menu</button></div>
<div id="bots"></div>
<div id="centro">
<div id="pilhas"><button id="monte" class="carta verso" aria-label="Comprar carta"></button><div id="topo"></div></div>
<div id="faixa"><span id="cor"></span> <span id="sentido"></span></div>
<div id="relogio" hidden></div>
<div id="msg" aria-live="polite"></div>
</div>
<div id="eu"><span id="nomeEu"></span><button class="btn" id="passar" hidden>Passar</button><button class="btn" id="ultima">UNO</button></div>
<div id="mao"></div>
</div>
<div id="aviso"></div>
<div class="tela" id="inicio">
<h1 id="titulo" aria-label="Última Carta"><span aria-hidden="true"><i style="--i:0">Ú</i><i style="--i:1">L</i><i style="--i:2">T</i><i style="--i:3">I</i><i style="--i:4">M</i><i style="--i:5">A</i></span><span aria-hidden="true"><i style="--i:6">C</i><i style="--i:7">A</i><i style="--i:8">R</i><i style="--i:9">T</i><i style="--i:10">A</i></span></h1>
<p id="ola"></p>
<button class="btn" data-acao="modo">Jogar</button>
<button class="btn" data-acao="perso">Personalizar</button>
<button class="btn" data-acao="config">Configurações</button>
<button class="btn" data-acao="contas">Minha conta</button>
<button class="btn" data-acao="ajuda">Como jogar</button>
</div>
<div class="tela" id="contas" hidden><button class="op volta" data-acao="inicio" id="vc">← Voltar</button><h2 id="tc">Entrar</h2>
<div id="login" style="display:contents"><input type="text" id="lNome" maxlength="12" placeholder="Nome da conta" aria-label="Nome da conta" autocomplete="username"><input type="password" id="lSenha" maxlength="30" placeholder="Senha (4 ou mais)" aria-label="Senha" autocomplete="current-password"><button class="btn" data-acao="entrar">Entrar</button><button class="btn" data-acao="criarConta">Criar conta</button></div>
<div id="perfil" style="display:contents"><p id="pInfo" style="text-align:center;white-space:pre-line"></p><button class="btn" data-acao="logout">Sair da conta</button><button class="op" data-acao="excluir" id="excluir">Excluir conta</button></div>
<p id="erro" aria-live="polite"></p></div>
<div class="tela" id="prep" hidden><h2>Nova partida</h2>
<input type="text" id="nome" maxlength="12" placeholder="Seu nome" aria-label="Seu nome">
<input type="text" id="amigos" placeholder="Amigos: Ana, Leo" aria-label="Nomes dos amigos, separados por vírgula">
<div id="opJogo" style="display:contents"></div>
<button class="btn" id="jogar">Começar</button><button class="op volta" data-acao="modo">← Voltar</button></div>
<div class="tela" id="modo" hidden><button class="op volta" data-acao="inicio">← Voltar</button><h2>Escolha o modo</h2><button class="btn" data-acao="robôs">Contra robôs</button><button class="btn" data-acao="amigos">Com amigos (mesmo aparelho)</button><button class="btn" data-acao="online">Online à distância</button></div>
<div class="tela" id="online" hidden><button class="op volta" data-acao="inicio">← Voltar</button><h2>Jogar online</h2>
<input type="text" id="nomeOn" maxlength="12" placeholder="Seu nome" aria-label="Seu nome"><input type="text" id="codigo" maxlength="8" placeholder="Código da sala" aria-label="Código da sala">
<button class="btn" id="criar">Criar sala</button><button class="btn" id="entrar">Entrar na sala</button><p id="sala" style="text-align:center;white-space:pre-line" aria-live="polite"></p><button class="btn" id="iniciar" hidden>Começar partida</button></div>
<div class="tela" id="perso" hidden><h2>Personalizar</h2><div class="grupo"><div class="carta v"><b>7</b></div><div class="carta w"></div><div class="carta verso"></div></div>
<div id="opcoes" style="display:contents"></div>
<button class="op volta" data-acao="inicio">← Voltar</button></div>
<div class="tela" id="ajuda" hidden><h2>Como jogar</h2><p style="max-width:34ch;text-align:center">Combine a cor ou o símbolo da mesa. Sem jogada, compre no monte.<br><br>+2 e +4 podem ser rebatidos com outro +2 ou +4; a soma acumula.<br><br>Cartas pretas: ★ escolhe a cor; 🤝 troca sua mão com a de um jogador e escolhe a cor; 🎲 sorte: escolha 1 entre 3 efeitos sorteados e depois a cor.<br><br>Ao jogar a penúltima carta, aperte UNO (antes ou logo depois) ou compre 2. Na última não precisa. Ganha quem zerar a mão.<br><br>Cada jogada tem 20 segundos; se acabar, o jogo joga uma carta aleatória (ou compra).</p><button class="op volta" data-acao="inicio">← Voltar</button></div>
<div class="tela" id="cores" hidden><button class="op volta" data-c="volta">← Voltar</button><h2>Escolha a cor</h2><div class="cores"><button class="v" data-c="v">Vermelho</button><button class="a" data-c="a">Azul</button><button class="g" data-c="g">Verde</button><button class="y" data-c="y">Amarelo</button></div></div>
<div class="tela" id="passe" hidden><p>Passe o aparelho para</p><h1 id="quem"></h1><button class="btn" id="ver">Ver minhas cartas</button><button class="op" data-acao="sair">← Menu</button></div>
<div class="tela" id="pergunta" hidden><h2 id="pt"></h2><p id="px" style="text-align:center;max-width:32ch"></p><button class="btn" id="sim">Sim, confirmar</button><button class="btn" id="nao">Cancelar</button></div>
<div class="tela" id="alvos" hidden><button class="op volta" data-alvo="volta">← Voltar</button><h2 id="tAlvos">Trocar de mão com quem?</h2><div id="listaAlvos" style="display:contents"></div></div>
<div class="tela" id="fim" hidden><h1 id="venceu"></h1><p id="subiu"></p><button class="btn" id="denovo">Jogar de novo</button><button class="op" data-acao="inicio">Menu inicial</button></div>
<div class="tela" id="sair" hidden><button class="op volta" data-acao="ficar">← Voltar</button><h2>Jogo pausado</h2><button class="btn" data-acao="ficar">Continuar</button><button class="btn" data-acao="config">Configurações</button><button class="op" data-acao="abandonar">Sair para o menu (perde a partida)</button></div>
<div class="tela" id="config" hidden><button class="op volta" data-acao="fechaConfig">← Voltar</button><h2>Configurações</h2><div id="opConfig" style="display:contents"></div></div>
<script>
const $=id=>document.getElementById(id),dorme=ms=>new Promise(r=>setTimeout(r,ms)),vel=()=>({calma:1.5,normal:1,rápida:.6}[cfg.velocidade]),espera=async ms=>{await dorme(ms*vel());while(pausa)await dorme(100)};
let pausa=false;
const CORES={v:'vermelho',a:'azul',g:'verde',y:'amarelo'};
const NIVEL={mesa:{noite:1,dia:1,feira:2,oceano:2,brasa:3,chiclete:3,'galáxia':4,floresta:5,lava:5,ouro:6},destaque:{ouro:1,branco:1,rosa:2,ciano:2,verde:3,laranja:3,roxo:4,vermelho:4,neon:5,'arco-íris':6},verso:{listras:1,ondas:2,bolas:3,xadrez:4,'arco-íris':5,estrelas:6}};
const OPC={bots:['Outros jogadores',[1,2,3,4,5,6,7]],avatar:['Seu avatar',['🦊','🐸','🐼','🦄','🤖','🐙','🐴','🦁','🐧','🐲','👾','🐱']],mesa:['Mesa',Object.keys(NIVEL.mesa)],destaque:['Cor dos botões',Object.keys(NIVEL.destaque)],verso:['Verso das cartas',Object.keys(NIVEL.verso)],carta:['Tamanho das cartas',['compacta','média','grande']],velocidade:['Animações',['calma','normal','rápida']],som:['Som',['ligado','desligado']],borda:['Borda colorida',['ligada','desligada']]};
let cfg={modo:'robôs',amigos:'',nome:'',avatar:'🦊',bots:3,mesa:matchMedia('(prefers-color-scheme: light)').matches?'dia':'noite',destaque:'ouro',verso:'listras',carta:'média',velocidade:'normal',som:'ligado',borda:'ligada'},G,audio;
const PADRAO={...cfg};
try{Object.assign(cfg,JSON.parse(localStorage.getItem('ultima'))||{})}catch(e){}
const nomeLimpo=t=>String(t||'').replace(/[<>&"']/g,'').trim().slice(0,12);
const le=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},grava=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let contas,logada=null;
const releia=()=>{const c=le('ultima-contas');contas=c?.lista?c:contas||{lista:[]}};releia();
const visitante={nome:'',cfg:{},j:0,v:0};
const conta=()=>contas.lista.find(c=>c.nome===logada)||visitante;
const nivel=()=>1+(conta().v/3|0);
const carrega=()=>Object.assign(cfg,PADRAO,conta().cfg,{nome:conta().nome});
{const n=le('ultima-sessao')?.nome;if(contas.lista.some(c=>c.nome===n&&c.hash))logada=n}
carrega();
const salva=()=>{if(!logada)return;conta().cfg={...cfg};grava('ultima-contas',contas)};
async function resumo(t){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of t)h=(h*33^c.charCodeAt(0))>>>0;return 'f'+h}}
function painel(){
 const dentro=!!logada,c=conta();$('login').hidden=dentro;$('perfil').hidden=$('vc').hidden=!dentro;
 $('tc').textContent=dentro?'Minha conta':'Entrar';$('erro').textContent='';$('lSenha').value='';$('excluir').textContent='Excluir conta';
 const falta=3-c.v%3;
 $('pInfo').textContent=`${cfg.avatar} ${c.nome}\nNível ${nivel()} · ${c.v} vitórias em ${c.j} partidas\n${falta} vitória${falta>1?'s':''} para o próximo nível`;
 tela('contas')
}
function sessao(nome){logada=nome;grava('ultima-sessao',{nome,t:Date.now()});carrega();$('amigos').value=cfg.amigos;opcoes()}
async function acessa(criar){
 releia();const n=nomeLimpo($('lNome').value),senha=$('lSenha').value,erro=t=>$('erro').textContent=t;
 if(!n||senha.length<4)return erro('Digite o nome e uma senha com 4 ou mais caracteres.');
 let c=contas.lista.find(x=>x.nome.toLowerCase()===n.toLowerCase());
 if(criar){if(c)return erro('Já existe uma conta com esse nome.');c={nome:n,cfg:{...PADRAO},j:0,v:0};contas.lista.push(c)}
 else if(!c)return erro('Conta não encontrada.');
 if(!c.hash){c.sal=Math.random().toString(36).slice(2);c.hash=await resumo(c.sal+senha)}
 else if(await resumo(c.sal+senha)!==c.hash)return erro('Senha incorreta.');
 grava('ultima-contas',contas);sessao(c.nome);tela('inicio')
}
window.addEventListener?.('storage',e=>{if(e.key!=='ultima-sessao'||!logada)return;pausa=false;deixa();logada=null;releia();carrega();opcoes();painel();$('erro').textContent='Uma conta foi acessada em outra aba. Só uma por vez.'});
const grupo=([k,[t,l]])=>`<div class="grupo"><span>${t}</span>${l.map(x=>{const n=NIVEL[k]?.[x]||1,t2=n>nivel();return `<button class="op${cfg[k]===x?' on':''}${t2?' trava':''}" data-k="${k}" data-x="${x}" aria-pressed="${cfg[k]===x}"${t2?' disabled':''}>${t2?'🔒 '+x+' · nv '+n:x}</button>`}).join('')}</div>`;
function opcoes(){
 for(const k in NIVEL)if(!(NIVEL[k][cfg[k]]<=nivel()))cfg[k]=Object.keys(NIVEL[k])[0];
 Object.assign(document.body.dataset,{mesa:cfg.mesa,verso:cfg.verso,destaque:cfg.destaque,carta:cfg.carta,borda:cfg.borda});
 const [b,...resto]=Object.entries(OPC);$('opJogo').innerHTML=grupo(b);$('opcoes').innerHTML=resto.slice(0,4).map(grupo).join('');$('opConfig').innerHTML=resto.slice(4).map(grupo).join('');
 $('nome').value=$('nomeOn').value=cfg.nome;
 $('ola').textContent=cfg.avatar+' Olá, '+cfg.nome+'! Nível '+nivel()+' · '+conta().v+' vitórias'
}
const confirma=(t,x)=>new Promise(r=>{$('pt').textContent=t;$('px').textContent=x;$('pergunta').hidden=false;const fecha=v=>{$('pergunta').hidden=true;r(v)};$('sim').onclick=()=>fecha(true);$('nao').onclick=()=>fecha(false)});
function tela(id){for(const t of ['pergunta','contas','alvos','online','inicio','modo','config','prep','perso','ajuda','passe','cores','fim','sair'])$(t).hidden=t!==id}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const {k,x,acao}=b.dataset;
 if(acao==='abandonar'){confirma('Sair da partida?','O jogo atual será perdido.').then(ok=>{if(ok){G=null;pausa=false;document.querySelectorAll('.voa').forEach(v=>v.remove());deixa();opcoes();tela('inicio')}});return}
 if(acao==='inicio'&&sala&&!$('online').hidden){confirma('Sair da sala?','Você vai se desconectar desta sala.').then(ok=>{if(ok){deixa();tela('inicio')}});return}
 if(acao==='contas'){painel();return}
 if(acao==='entrar'||acao==='criarConta'){acessa(acao==='criarConta');return}
 if(acao==='logout'){confirma('Sair da conta?','Você vai precisar da senha para entrar de novo.').then(ok=>{if(!ok)return;salva();logada=null;grava('ultima-sessao',{t:Date.now()});carrega();opcoes();painel()});return}
 if(acao==='excluir'){confirma('Excluir conta?','Vitórias, nível e visuais desta conta serão apagados para sempre.').then(ok=>{if(!ok)return;contas.lista=contas.lista.filter(c=>c.nome!==logada);grava('ultima-contas',contas);logada=null;grava('ultima-sessao',{t:Date.now()});carrega();opcoes();painel()});return}
 if(k){cfg[k]=k==='bots'?+x:x;salva();opcoes();return}
 if(!acao)return;
 if(acao==='online'){$('nomeOn').value=cfg.nome;tela('online')}
 else if(acao==='robôs'||acao==='amigos'){cfg.modo=acao;$('amigos').hidden=acao!=='amigos';tela('prep')}
 else if(acao==='config')$('config').hidden=false;
 else if(acao==='fechaConfig')$('config').hidden=true;
 else if(acao==='sair'){pausa=true;$('sair').hidden=false}
 else if(acao==='ficar'){pausa=false;$('sair').hidden=true}
 else{if(acao==='inicio'){if(!$('sair').hidden||!$('fim').hidden){G=null;pausa=false;deixa();document.querySelectorAll('.voa').forEach(v=>v.remove())}if(!$('online').hidden)deixa();opcoes()}tela(acao)}
});
$('amigos').value=cfg.amigos;opcoes();if(!logada)painel();

function bip(f,d=.12){if(cfg.som!=='ligado')return;try{audio=audio||new AudioContext();const o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.value=f;g.gain.value=.12;g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch(e){}}

const simbolo=c=>({pula:'⊘',inverte:'⇄',mais2:'+2',coringa:'★',mais4:'+4',troca:'🤝',sorte:'🎲'}[c.v]??c.v);
const SORTE={compra3:'O próximo compra 3',todos1:'Todos os outros compram 1',descarta:'Descarte 1 carta sua',pula:'Pule o próximo',inverte:'Inverta o sentido',denovo:'Jogue de novo'};
const classe=c=>'carta '+(c.c||'w');
const miolo=c=>`<small>${simbolo(c)}</small><b>${simbolo(c)}</b><small>${simbolo(c)}</small>`;
function el(c){const d=document.createElement('button');d.className=classe(c);d.innerHTML=miolo(c);d.setAttribute('aria-label',simbolo(c)+' '+(CORES[c.c]||'especial'));return d}

function embaralha(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function baralho(){const d=[];for(const c in CORES){d.push({c,v:0});for(const v of [1,2,3,4,5,6,7,8,9,'pula','inverte','mais2'])d.push({c,v},{c,v})}for(let i=0;i<4;i++)d.push({v:'coringa'},{v:'mais4'},{v:'troca'},{v:'sorte'});return embaralha(d)}

const soma=c=>c.v==='mais2'||c.v==='mais4',humano=p=>G.local||p===G.eu||(G.online&&!G.fora[p]);
function pode(c,p){if(G.acum)return soma(c);const m=G.maos[p];if(c.v==='mais4')return !m.some(x=>x.c===G.cor);return c.v==='coringa'||c.v==='troca'||c.v==='sorte'||c.c===G.cor||c.v===G.topo.v}
const prox=(n=1)=>((G.vez+G.dir*n)%G.maos.length+G.maos.length)%G.maos.length;
const lugar=p=>p===G.eu?$('mao'):document.querySelector(`[data-p="${p}"]`);

function desenha(){
 const g=G;
 const sb=$('bots').scrollLeft;$('bots').innerHTML=g.maos.map((m,i)=>i===g.eu?'':`<div data-p="${i}" class="bot${g.vez===i?' vez':''}"><i>${g.av[i]}</i>${g.nomes[i]}<br><b class="qt">🃏 ${m.length} carta${m.length===1?'':'s'}</b></div>`).join('');
 $('bots').scrollLeft=g.vez===g.vezAnt?sb:0;g.vezAnt=g.vez;
 $('topo').className=classe(g.topo);$('topo').innerHTML=miolo(g.topo);
 $('cor').className=$('centro').className=g.cor;$('cor').textContent='COR: '+String(CORES[g.cor]).toUpperCase();$('sentido').textContent=g.dir>0?'↻':'↺';
 $('eu').classList.toggle('vez',g.vez===g.eu);
 const qt=g.maos[g.eu].length;$('nomeEu').textContent=g.av[g.eu]+' '+g.nomes[g.eu]+' · 🃏 '+qt+(qt===1?' carta':' cartas');
 const minha=g.vez===g.eu&&!g.ocupado,rol=$('mao').scrollLeft;
 $('mao').innerHTML='';
 g.maos[g.eu].forEach(c=>{if(g.oculto){const v=document.createElement('div');v.className='carta verso';$('mao').append(v);return}const d=el(c),ok=minha&&pode(c,g.eu)&&(!g.comprada||g.comprada===c);if(minha)d.classList.add(ok?'ok':'nao');d.onclick=()=>{if(G!==g||g.vez!==g.eu||g.ocupado)return;if(ok)joga(g.eu,c,d);else{d.classList.remove('treme');d.offsetWidth;d.classList.add('treme');bip(120)}};$('mao').append(d)});
 $('mao').scrollLeft=rol;
 $('passar').hidden=!(minha&&g.comprada);
 $('monte').classList.toggle('chama',minha&&!g.comprada&&!g.maos[g.eu].some(c=>pode(c,g.eu)));
 const nm=g.maos[g.eu].length;$('ultima').disabled=!(!g.oculto&&!g.disse&&((nm===2&&g.vez===g.eu)||(nm===1&&g.alerta&&(!g.online||g.quem===g.eu))));
 envia();
}
const msg=t=>{$('msg').textContent=t;envia()};
function aviso(t){if(G&&G.online&&!G.guest){G.grito=[t,(G.grito?.[1]||0)+1];envia()}$('aviso').textContent=t;$('aviso').animate([{opacity:0,scale:.3},{opacity:1,scale:1.15,offset:.25},{opacity:1,scale:1,offset:.75},{opacity:0,scale:1.3}],1000)}

async function voa(de,para,carta){
 const a=de.getBoundingClientRect(),b=para.getBoundingClientRect(),f=document.createElement('div');
 f.className=(carta?classe(carta):'carta verso')+' voa';if(carta)f.innerHTML=miolo(carta);
 document.body.append(f);f.style.left=a.left+a.width/2-f.offsetWidth/2+'px';f.style.top=a.top+a.height/2-f.offsetHeight/2+'px';
 f.animate([{transform:'none'},{transform:`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) rotate(360deg)`}],{duration:380*vel(),easing:'ease-in-out',fill:'forwards'});
 await espera(390);f.remove()
}
async function compra(p,n){
 const g=G;
 for(let i=0;i<n;i++){
  if(!g.deck.length)g.deck=embaralha(g.lixo.splice(0));
  if(!g.deck.length)return;
  const c=g.deck.pop();bip(300,.07);await voa($('monte'),lugar(p));if(G!==g)return;
  g.maos[p].push(c);if(p===g.eu)g.disse=false;desenha()
 }
}

async function joga(p,c,origem,cor,alvo,auto){
 const g=G;g.ocupado=true;let escolha=cor;
 if(!auto&&c.v==='sorte'&&p===g.eu&&g.maos[p].length>1){c.op=c.op||embaralha(Object.keys(SORTE)).slice(0,3);$('tAlvos').textContent='Escolha sua sorte';$('listaAlvos').innerHTML=c.op.map(k=>`<button class="btn" data-alvo="${k}">${SORTE[k]}</button>`).join('');$('alvos').hidden=false;alvo=await new Promise(r=>$('alvos').onclick=e=>{const k=e.target.dataset.alvo;if(k){$('alvos').hidden=true;r(k)}});if(G!==g)return;if(alvo==='volta'){g.ocupado=false;desenha();return}}
 if(!auto&&c.v==='troca'&&p===g.eu&&g.maos[p].length>1){$('tAlvos').textContent='Trocar de mão com quem?';$('listaAlvos').innerHTML=g.maos.map((m,i)=>i===p?'':`<button class="btn" data-alvo="${i}">${g.av[i]} ${g.nomes[i]} (${m.length})</button>`).join('');$('alvos').hidden=false;alvo=await new Promise(r=>$('alvos').onclick=e=>{const k=e.target.dataset.alvo;if(k){$('alvos').hidden=true;r(k)}});if(G!==g)return;if(alvo==='volta'){g.ocupado=false;desenha();return}}
 if(!auto&&!c.c&&p===g.eu&&g.maos[p].length>1){$('cores').hidden=false;escolha=await new Promise(r=>$('cores').onclick=e=>{const k=e.target.dataset.c;if(k){$('cores').hidden=true;r(k)}});if(G!==g)return;if(escolha==='volta'){g.ocupado=false;desenha();return}}
 if(g.guest){manda({k:'joga',i:g.maos[p].indexOf(c),cor:escolha,alvo});return}
 g.comprada=null;g.relogio=false;
 const de=origem||lugar(p);
 g.maos[p].splice(g.maos[p].indexOf(c),1);bip(520);
 const voo=voa(de,$('topo'),c);if(origem)origem.style.visibility='hidden';
 await voo;if(G!==g)return;
 g.lixo.push(g.topo);g.topo=c;if(c.c)g.cor=c.c;desenha();
 if(!c.c){
  if(!humano(p)){const n={v:0,a:0,g:0,y:0};g.maos[p].forEach(x=>x.c&&n[x.c]++);g.cor=Object.keys(n).sort((a,b)=>n[b]-n[a])[0]}
  else if(escolha)g.cor=escolha;
  msg(g.nomes[p]+' escolheu '+CORES[g.cor]);desenha()
 }
 let ef;
 if(c.v==='sorte'&&g.maos[p].length){ef=Object.hasOwn(SORTE,alvo)?alvo:embaralha(Object.keys(SORTE))[0];msg(g.nomes[p]+' tirou: '+SORTE[ef]);desenha();await espera(900);if(G!==g)return;
  if(ef==='compra3')await compra(prox(),3);
  if(ef==='todos1')for(let i=0;i<g.maos.length&&G===g;i++)if(i!==p)await compra(i,1);
  if(G!==g)return;
  if(ef==='descarta')g.lixo.push(g.maos[p].splice(Math.random()*g.maos[p].length|0,1)[0]);
  if(ef==='inverte')g.dir*=-1;
  desenha()}
 if(c.v==='troca'&&g.maos[p].length){let a=Number(alvo);if(!g.maos[a]||a===p)a=g.maos.map((m,i)=>i).filter(i=>i!==p).sort((x,y)=>g.maos[x].length-g.maos[y].length)[0];[g.maos[p],g.maos[a]]=[g.maos[a],g.maos[p]];aviso('Troca!');desenha();msg(g.nomes[p]+' trocou de mão com '+g.nomes[a]+'. Cor: '+CORES[g.cor]);await espera(900);if(G!==g)return}
 if(g.maos[p].length===1){
  if(!humano(p)){aviso('UNO!');bip(800,.3)}
  else if(!g.disse){g.alerta=true;g.quem=p;desenha();msg('Rápido, aperte UNO!');await espera(2200/vel());if(G!==g)return;g.alerta=false;if(!g.disse){aviso('Esqueceu! +2');await compra(p,2);if(G!==g)return}}
 }
 if(!g.maos[p].length)return fim(p);
 let passos=1;
 if(ef==='pula'||(ef==='inverte'&&g.maos.length===2))passos=2;if(ef==='denovo')passos=0;
 if(c.v==='inverte'){g.dir*=-1;aviso('Inverteu!');if(g.maos.length===2)passos=2}
 if(c.v==='pula'){passos=2;aviso('Bloqueado!')}
 if(soma(c)){g.acum+=c.v==='mais2'?2:4;aviso('+'+g.acum)}
 passa(passos)
}
async function passa(n=1){
 const g=G;g.ocupado=true;g.relogio=false;if(g.local){await espera(900);if(G!==g)return}
 g.vez=prox(n);g.comprada=null;const p=g.vez;
 if(g.local&&(p!==g.eu||g.oculto)){g.oculto=true;desenha();$('quem').textContent=g.nomes[p];$('passe').hidden=false;await new Promise(r=>$('ver').onclick=r);if(G!==g)return;$('passe').hidden=true;g.eu=p;g.oculto=false}
 if(humano(p)){g.ocupado=false;g.disse=false;g.turno=(g.turno||0)+1;g.tempo=TEMPO;g.relogio=true;desenha();msg(g.acum?`Rebata com +2/+4 ou toque no monte e compre ${g.acum}`:g.local||g.online?'Vez de '+g.nomes[p]:'Sua vez');return}
 desenha();msg('Vez de '+g.nomes[p]);await espera(1000);if(G!==g)return;
 let opc=g.maos[p].filter(c=>pode(c,p));
 if(!opc.length&&g.acum){const t=g.acum;g.acum=0;msg(g.nomes[p]+' comprou '+t);await compra(p,t);if(G===g)passa();return}
 if(!opc.length){await compra(p,1);if(G!==g)return;opc=g.maos[p].filter(c=>pode(c,p))}
 if(!opc.length){msg(g.nomes[p]+' passou');await espera(600);if(G===g)passa();return}
 // robôs guardam os coringas para depois
 opc.sort((a,b)=>(!a.c-!b.c)||(typeof b.v==='string')-(typeof a.v==='string'));
 joga(p,opc[0])
}
async function comprar(p){const g=G;if(!g||g.vez!==p||g.ocupado||g.comprada)return;g.ocupado=true;desenha();if(g.acum){const t=g.acum;g.acum=0;await compra(p,t);if(G===g)passa();return}await compra(p,1);if(G!==g)return;const c=g.maos[p].at(-1);g.ocupado=false;if(c&&pode(c,p)){g.comprada=c;msg('Jogue a carta comprada ou passe');desenha()}else passa()}
function uno(p){G.disse=true;aviso('UNO!');bip(880,.35);desenha()}
$('monte').onclick=()=>{if(!G)return;if(G.guest){if(G.vez===G.eu&&!G.ocupado)manda({k:'monte'})}else comprar(G.eu)};
$('passar').onclick=()=>{if(G.guest)manda({k:'passa'});else if(G.comprada&&!G.ocupado)passa()};
$('ultima').onclick=()=>{if(G.guest){manda({k:'uno'});G.disse=true;desenha()}else uno(G.eu)};

// online: quem cria a sala comanda o jogo; os outros enviam suas jogadas
let sala,anfitriao=false,seq=0,eid=0,vistos={};
const limpa=t=>String(t??'').replace(/[<>&"']/g,'').slice(0,12)||'Jogador';
const av=a=>OPC.avatar[1].includes(a)?a:'🦊';
const naSala=()=>sala?sala.peers().filter(x=>x.kind==='viewer'&&x.presence.nome).sort((a,b)=>b.sameTab-a.sameTab).map(x=>({peer:x.peer,nome:limpa(x.presence.nome),av:av(x.presence.av),host:x.presence.host===true,p:x.presence})):[];
const par=c=>[c.c||'',c.v];
const carta=([c,v])=>({c:CORES[c]?c:undefined,v:typeof v==='number'?v:['pula','inverte','mais2','coringa','mais4','troca','sorte'].includes(v)?v:0});
const manda=a=>{G.ocupado=true;sala.presence({a:{n:++seq,...a}});desenha()};
function envia(){
 const g=G;if(!g||!g.online||g.guest||!sala||!g.topo)return;
 sala.presence(JSON.parse(JSON.stringify({e:{s:++eid,jogo:g.jogo,ids:g.ids,nomes:g.nomes,av:g.av,m:g.maos.map(m=>m.map(par)),t:par(g.topo),cor:g.cor,vez:g.vez,dir:g.dir,acum:g.acum,oc:g.ocupado,al:!!g.alerta,quem:g.quem,dis:!!g.disse,cp:g.comprada?g.maos[g.vez].indexOf(g.comprada):-1,msg:$('msg').textContent,gr:g.grito,fim:g.venceu,turno:g.turno,rel:!!g.relogio}}))).catch(()=>{})
}
function recebe(e){
 const eu=sala.peers().find(x=>x.sameTab),i=eu?e.ids.indexOf(eu.peer):-1;if(i<0)return;
 let g=G;if(!g||g.jogo!==e.jogo){g=G={guest:true,online:true,jogo:e.jogo,fora:{}};tela()}
 const grito=g.grito?.[1],acabou=g.venceu!=null,maos=e.m.map(m=>m.map(carta));
 Object.assign(g,{eu:i,maos,topo:carta(e.t),cor:CORES[e.cor]?e.cor:'v',vez:+e.vez,dir:+e.dir,acum:+e.acum,ocupado:!!e.oc,alerta:e.al,quem:e.quem,disse:e.dis,nomes:e.nomes.map(limpa),av:e.av.map(av),grito:e.gr,venceu:e.fim});
 if(g.turno!==e.turno){g.turno=e.turno;g.tempo=TEMPO;$('cores').hidden=$('alvos').hidden=true}g.relogio=!!e.rel;
 g.comprada=e.cp>=0?maos[g.vez][e.cp]:null;
 desenha();$('msg').textContent=String(e.msg);if(e.gr&&e.gr[1]!==grito)aviso(String(e.gr[0]));
 if(e.fim!=null&&!acabou)fim(+e.fim)
}
function acaoRemota(p,a){
 const g=G,minha=g.vez===p&&!g.ocupado;
 if(a.k==='joga'){const c=g.maos[p][a.i];if(minha&&c&&pode(c,p)&&(!g.comprada||g.comprada===c))return joga(p,c,null,CORES[a.cor]?a.cor:'v',a.alvo)}
 if(a.k==='monte')comprar(p);
 if(a.k==='passa'&&minha&&g.comprada)return passa();
 if(a.k==='uno'&&((g.maos[p].length===2&&g.vez===p)||(g.alerta&&g.quem===p)))return uno(p);
 envia()
}
function atualiza(){
 if(!sala)return;const l=naSala(),dono=l.find(x=>x.host);
 $('sala').textContent=`Sala ${$('codigo').value}\n`+l.map(x=>x.av+' '+x.nome+(x.host?' (dono)':'')).join('\n')+(anfitriao?'':'\nAguardando o dono começar…');
 $('iniciar').hidden=!anfitriao||l.length<2;
 if(anfitriao){
  const g=G;if(!g||!g.online)return;
  g.ids.forEach((id,i)=>{if(!i)return;const x=l.find(y=>y.peer===id);
   if(!x){if(!g.fora[i]){g.fora[i]=true;msg(g.nomes[i]+' saiu; um robô assumiu');if(g.vez===i&&!g.ocupado)passa(0)}return}
   const a=x.p.a;if(a&&a.n!==vistos[id]){vistos[id]=a.n;acaoRemota(i,a)}})
 }else if(dono?.p.e){if(dono.p.e.s!==eid){eid=dono.p.e.s;recebe(dono.p.e)}}
 else if(!dono&&G?.guest){deixa();tela('online');$('sala').textContent='O dono saiu da sala.'}
}
function deixa(){if(sala)sala.leave();sala=null;G=null;anfitriao=false;eid=0;$('iniciar').hidden=true;$('sala').textContent=''}
// conexão com o server.js
const salaWS={join:nome=>new Promise((ok,erro)=>{
 const ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws?sala='+encodeURIComponent(nome));
 let lista=[],eu,ouvinte,caiu;
 const s={peers:()=>lista.map(p=>({peer:p.id,sameTab:p.id===eu,kind:'viewer',presence:p.presence})),
  presence:o=>{if(ws.readyState===1)ws.send(JSON.stringify(o));return Promise.resolve()},
  onPeers:(f,e)=>{ouvinte=f;caiu=e},leave:()=>{caiu=null;ws.close()}};
 ws.onmessage=m=>{const d=JSON.parse(m.data);lista=d.peers;if(d.eu){eu=d.eu;ok(s)}ouvinte?.()};
 ws.onerror=erro;ws.onclose=e=>{erro(e);caiu?.()}})};
async function conecta(dono){
 const aviso_=t=>$('sala').textContent=t;
 cfg.nome=$('nomeOn').value.replace(/[<>&]/g,'').trim();salva();
 let cod=$('codigo').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
 if(!cod)return aviso_('Digite o código da sala.');
 aviso_('Conectando…');
 try{
  const room=salaWS;
  if(!room)return aviso_('O online só funciona pelo link do jogo, com você conectado à sua conta.');
  deixa();sala=await room.join('uc-'+cod.toLowerCase());$('codigo').value=cod;
  if(dono){aviso_('Verificando o código…');await dorme(1500);if(naSala().some(x=>x.host&&!x.sameTab)){deixa();return aviso_('Já existe uma sala com esse código. Escolha outro.')}}
  anfitriao=dono;
  await sala.presence({nome:cfg.nome||'Jogador',av:cfg.avatar,host:dono});
  sala.onPeers(atualiza,()=>aviso_('Conexão perdida.'));atualiza()
 }catch(err){aviso_('Não foi possível conectar. Tente de novo.')}
}
$('criar').onclick=()=>conecta(true);$('entrar').onclick=()=>conecta(false);
$('iniciar').onclick=()=>{cfg.modo='online';novo()};

async function novo(){
 if(cfg.modo!=='online')cfg.nome=$('nome').value.replace(/[<>&]/g,'').trim();cfg.amigos=$('amigos').value.replace(/[<>&]/g,'');salva();
 pausa=false;tela();
 const on=cfg.modo==='online',lista=on?naSala().slice(0,8):[];if(on&&lista.length<2)return;
 const n=on?lista.length:cfg.bots+1,local=cfg.modo==='amigos',am=cfg.amigos.split(',').map(s=>s.trim()),g=G={local,eu:0,oculto:local,acum:0,deck:baralho(),lixo:[],maos:Array.from({length:n},()=>[]),vez:0,dir:1,ocupado:true,nomes:local?[cfg.nome||'Jogador 1',...[0,1,2,3,4,5,6].map(i=>am[i]||'Jogador '+(i+2))]:[cfg.nome||'Você','Bia','Caio','Duda','Edu','Fabi','Gui','Hugo'],av:[cfg.avatar,'🐯','🐨','🦉','🐻','🐰','🐮','🐷']};
 g.topo=g.deck.splice(g.deck.findIndex(c=>typeof c.v==='number'),1)[0];g.cor=g.topo.c;
 g.fora={};if(on)Object.assign(g,{online:true,jogo:Date.now(),ids:lista.map(x=>x.peer),nomes:lista.map(x=>x.nome),av:lista.map(x=>x.av)});
 desenha();msg('Distribuindo...');
 for(let i=0;i<7*n;i++){const p=i%n,c=g.deck.pop();bip(350,.05);const v=voa($('monte'),lugar(p));await espera(70);v.then(()=>{if(G===g){g.maos[p].push(c);desenha()}})}
 await espera(450);if(G!==g)return;g.vez=n-1;passa()
}
function fim(p){
 G.venceu=p;envia();$('denovo').hidden=!!G.guest;
 const antes=nivel();conta().j++;if(p===(G.local?0:G.eu))conta().v++;salva();opcoes();
 $('subiu').textContent=nivel()>antes?'Você subiu para o nível '+nivel()+'! Novos visuais liberados.':'';
 $('venceu').textContent=!G.local&&p===G.eu?'Você venceu!':G.nomes[p]+' venceu';$('fim').hidden=false;
 if(humano(p)){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>bip(f,.3),i*140));
  for(let i=0;i<36;i++){const d=document.createElement('div');d.className='conf '+'vagy'[i%4];d.style.cssText=`left:${Math.random()*100}vw;background:var(--c)`;document.body.append(d);d.animate([{transform:'none'},{transform:`translate(${Math.random()*120-60}px,110vh) rotate(${Math.random()*900}deg)`}],{duration:1800+Math.random()*1800,fill:'forwards'}).onfinish=()=>d.remove()}}
}
$('jogar').onclick=$('denovo').onclick=novo;

// tempo por jogada: ao zerar, uma carta aleatória sai sozinha (no online, quem comanda é o dono)
const TEMPO=20;
async function esgotou(){
 const g=G;
 if(!$('cores').hidden)$('cores').onclick({target:{dataset:{c:'volta'}}});
 if(!$('alvos').hidden)$('alvos').onclick({target:{dataset:{alvo:'volta'}}});
 await dorme(30);if(G!==g||g.ocupado||!g.relogio)return;
 const p=g.vez,joga_=c=>joga(p,c,null,'vagy'[Math.random()*4|0],undefined,true);
 const ok=g.maos[p].filter(c=>pode(c,p)&&(!g.comprada||g.comprada===c));
 if(ok.length)return joga_(ok[Math.random()*ok.length|0]);
 g.relogio=false;
 if(g.comprada)return passa();
 await comprar(p);if(G===g&&g.vez===p&&g.comprada)joga_(g.comprada)
}
setInterval(()=>{
 const g=G,ativo=!!g&&g.relogio&&g.venceu==null;
 $('relogio').hidden=!ativo;if(!ativo||pausa)return;
 g.tempo=Math.max(0,g.tempo-1);
 $('relogio').textContent='⏱ '+g.tempo+'s';$('relogio').className=g.tempo<=5?'fim-tempo':'';
 if(!g.tempo&&!g.guest)esgotou()
},1000);
</script>
</body>
</html>
{
  "name": "ultima-carta",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": { "start": "node server.js" },
  "dependencies": { "ws": "8.18.0" },
  "engines": { "node": ">=18" }
}
const http = require('http'), fs = require('fs'), path = require('path');
const { WebSocketServer } = require('ws');

// entrega a página do jogo
const pagina = fs.readFileSync(path.join(__dirname, 'index.html'));
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(pagina);
});

// salas online: o servidor só repassa os dados entre os jogadores
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 16 * 1024 });
const salas = new Map();
let seq = 0;

wss.on('connection', (ws, req) => {
  ws.on('error', () => {});
  const nome = new URL(req.url, 'http://x').searchParams.get('sala') || '';
  if (!/^uc-[a-z0-9]{1,8}$/.test(nome)) return ws.close();
  const sala = salas.get(nome) || new Set();
  if (sala.size >= 12) return ws.close();
  salas.set(nome, sala);

  ws.id = 'p' + (++seq);
  ws.presence = {};
  ws.vivo = true;
  sala.add(ws);

  const avisa = novo => {
    const peers = [...sala].map(c => ({ id: c.id, presence: c.presence }));
    for (const c of sala) c.send(JSON.stringify(c === novo ? { eu: c.id, peers } : { peers }));
  };
  avisa(ws);

  ws.on('message', dados => {
    try { Object.assign(ws.presence, JSON.parse(dados)); avisa(); } catch (e) {}
  });
  ws.on('pong', () => { ws.vivo = true; });
  ws.on('close', () => {
    sala.delete(ws);
    if (sala.size) avisa(); else salas.delete(nome);
  });
});

// mantém as conexões abertas e remove quem caiu
setInterval(() => {
  for (const ws of wss.clients) {
    if (!ws.vivo) { ws.terminate(); continue; }
    ws.vivo = false;
    ws.ping();
  }
}, 30000);

server.listen(process.env.PORT || 3000, () => console.log('Jogo no ar'));
