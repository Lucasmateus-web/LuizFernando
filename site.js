/* Conteúdo e animações de rolagem. A cena 3D fica em cena.js. */
{
// Fotos originais do site da CONS.TREIN. Para trocar uma, substitua o arquivo na pasta.
const BASE='fotos/';
const TELEFONE='558197326825';

/* Galeria de cada treinamento: pasta em fotos/ e quantas fotos ela tem (01.webp, 02.webp...).
   Para acrescentar fotos, salve na pasta com o próximo número e aumente a quantidade aqui.
   Primeiro passam as fotos da pasta; a foto original do site, citada em TREIN, fecha a volta. */
const GALERIA={'NR-20':['nr20',2],'NR-23':['nr23',8],'NR-33':['nr33',15],'NR-35':['nr35',11],APH:['aph',3],BC:['bc',14],RTO:['rto',6],RTC:['rtc',4]};
// a cada visita ou atualização da página, a galeria começa na foto seguinte
let visita=0;try{visita=+localStorage.getItem('constrein-visita')||0;localStorage.setItem('constrein-visita',visita+1)}catch(e){}

const TREIN=[
 ['NR-20','Segurança com líquidos e inflamáveis','Prática com GLP e fogo controlado para reconhecer riscos, manter distância segura e agir sem improviso.','glp','training-6.jpg'],
 ['NR-23','Brigada de incêndio e emergência','Treino de posicionamento, mangueira e comunicação para a brigada responder com ordem e segurança.','mangueira','training-5.jpg'],
 ['NR-33','Trabalhador e supervisor em espaço confinado','Reconhecimento do ambiente, acesso controlado e atenção ao monitoramento antes de qualquer entrada.','tripe','training-a4.jpg'],
 ['NR-35','Trabalhador e supervisor de atividades em altura','Movimentação por corda, controle do corpo e uso correto dos pontos de ancoragem durante a atividade.','mosquetao','training-2.jpg'],
 ['APH','Atendimento pré-hospitalar','Simulação de atendimento inicial, estabilização da vítima e retirada segura em cenário restrito.','maleta','training-1.jpg'],
 ['BC','Bombeiro civil','Formação com disciplina, postura profissional e preparo para atuar na prevenção e na emergência.','capacete','bc/10.webp'],
 ['RTO','Resgate técnico operacional','Retirada técnica de vítima em área restrita, com equipe preparada para agir com método e segurança.','maca','training-7.jpg'],
 ['RTC','Plano de resgate para altura e espaço confinado','Briefing, conferência de equipamentos e divisão de funções antes da equipe iniciar a operação.','plano','training-8.jpg']
];
const PROJ=[
 ['NR-23','Treinamento in company','Combate a incêndio e resposta inicial','Prepara equipes operacionais e administrativas para agir com rapidez e segurança diante de princípios de incêndio: prevenção, avaliação do cenário, escolha do agente extintor e acionamento da brigada.',['Uso correto de extintores e agentes extintores','Isolamento da área e organização da resposta inicial','Conduta alinhada à rotina de emergência da empresa'],'extintor','#f77f00','#1a0c00','training-a1.jpg','48% 60%'],
 ['NR-35','Simulação assistida','Resgate em altura com vítima','Para equipes que respondem a emergências acima do nível do solo: aproximação da vítima, montagem do sistema, controle de descida e tomada de decisão com técnica e calma.',['Montagem e conferência do sistema de resgate','Abordagem segura da vítima em estrutura elevada','Comunicação clara entre resgatista, apoio e supervisão'],'mosquetao','#c1121f','#fff','training-b1.jpg','50% 55%'],
 ['NR-33','Ambiente industrial','Segurança em espaço confinado','Para operações industriais que exigem disciplina técnica: permissões de entrada, monitoramento do ambiente, integração entre vigia e equipe interna e critérios de permanência e evacuação.',['Controle de acesso e permissões de entrada','Leitura de riscos atmosféricos e operacionais','Comunicação entre vigia, equipe e supervisão'],'tripe','#d7dadd','#1a1a1a','training-b3.jpg','55% 42%'],
 ['Resgate técnico','Cenário realístico','Resgate vertical assistido','Execução segura de resgates em estruturas elevadas e de difícil acesso, com domínio de sistemas por corda, movimentação controlada da vítima e gestão do cenário.',['Montagem de sistemas e redundâncias','Retirada controlada de vítima em altura','Comunicação operacional em cenário crítico'],'maca','#7a0b14','#fff','training-11.jpg','50% 36%'],
 ['Brigada','Postura operacional','Liderança de brigada e prontidão','Forma brigadistas atentos, organizados e preparados para orientar pessoas em situações críticas, com leitura do ambiente, prevenção diária e liderança nos primeiros minutos.',['Postura de liderança durante emergências','Comunicação objetiva com equipe e ocupantes','Prevenção aplicada à rotina da empresa'],'capacete','#d7dadd','#1a1a1a','training-a2.jpg','50% 28%'],
 ['Implantação','Imagem institucional','Prontidão e cultura de segurança','Para empresas que querem fortalecer a cultura de segurança com treinamentos, organização de recursos e presença técnica, gerando mais confiança interna e institucional.',['Padronização visual e operacional da equipe','Organização de recursos para resposta emergencial','Fortalecimento da cultura de segurança'],'plano','#f77f00','#1a0c00','training-12.jpg','50% 66%']
];
// para incluir uma empresa: salve o logo em logos/ e acrescente uma linha aqui
const PARC=[['Neoenergia','neoenergia.png'],['Supergasbras','supergasbras.png'],['Vila Galé','vila-gale.png'],['EHS Consultoria','ehs-consultoria.png'],['Messtra','messtra.png'],['TEMAPE','temape.png']];

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const raiz=document.documentElement;
// sem movimento, sem GSAP ou sem WebGL: página comum, com as fotos no lugar da cena 3D
const temGL=(()=>{try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}})();
const calmo=!temGL||matchMedia('(prefers-reduced-motion:reduce)').matches||!window.gsap||!window.ScrollTrigger;
if(calmo)raiz.classList.add('calmo');

// estado lido pela cena 3D a cada quadro
const C=window.CENA={hero:0,trein:0,calmo,modelos:TREIN.map(t=>t[3]),visita,fotos:TREIN.map(t=>{const [p,n]=GALERIA[t[0]];return [...new Set([...Array.from({length:n},(_,i)=>`${BASE}${p}/${String(i+1).padStart(2,'0')}.webp`),BASE+t[4]])]}),fotoSobre:BASE+'luiz-bombeiro.jpg'};

/* ---------- boas-vindas ---------- */
C.porta=raiz.classList.contains('porta')&&!calmo;C.veioPorta=C.porta;
if(!C.porta)raiz.classList.remove('porta');
else{
 const tela=$('#entrada'),fundo=[$('main'),$('.topo'),$('.rodape')],bt=$('#entrar');
 scrollTo(0,0);fundo.forEach(e=>e.inert=true);
 const teclas=e=>{if(['Enter',' ','ArrowDown','PageDown','Escape'].includes(e.key)){e.preventDefault();entra()}};
 const entra=()=>{if(!C.porta)return;C.porta=false;
  removeEventListener('keydown',teclas);removeEventListener('wheel',entra);removeEventListener('touchmove',entra);
  tela.classList.add('saindo');fundo.forEach(e=>e.inert=false);
  // libera a página quando a cruz já abriu a tela
  setTimeout(()=>{raiz.classList.remove('porta');window.ScrollTrigger?.refresh()},480);
  setTimeout(()=>tela.remove(),820)};
 bt.onclick=entra;
 addEventListener('keydown',teclas);addEventListener('wheel',entra,{passive:true});addEventListener('touchmove',entra,{passive:true});
}

/* ---------- conteúdo ---------- */
$('.passos').innerHTML=TREIN.map((t,i)=>`<article class="passo" data-modelo="${t[3]}">${calmo?`<img src="${C.fotos[i][visita%C.fotos[i].length]}" alt="">`:''}<h3><b>${t[0]}</b> ${t[1]}</h3><p>${t[2]}</p></article>`).join('');
$('.pilha').innerHTML=PROJ.map(p=>`<article class="cartao"><div class="quadro com-foto" style="--cor:${p[6]};--tinta:${p[7]}"><img class="foto" loading="lazy" src="${BASE+p[8]}" alt="${p[2]}" style="object-position:${p[9]}"><strong>${p[0]}</strong></div>
<div class="ficha"><small>${p[1]}</small><h3>${p[2]}</h3><p>${p[3]}</p><ul>${p[4].map(x=>`<li>${x}</li>`).join('')}</ul><a class="botao" href="#contato" data-pede="${p[2]}">Solicitar este treinamento</a></div></article>`).join('');
const VOLTAS=Math.max(2,Math.ceil(18/PARC.length));
$('.logos').innerHTML=Array.from({length:VOLTAS},(_,v)=>PARC.map(([n,f])=>`<li${v?' aria-hidden="true"':''}><img src="logos/${f}" alt="${v?'':n}" draggable="false"></li>`).join('')).join('');
$('#p-trein').innerHTML='<option value="">Ainda não sei, quero orientação</option>'
 +`<optgroup label="Treinamentos">${TREIN.map(t=>`<option value="${t[0]} (${t[1].toLowerCase()})">${t[0]}: ${t[1]}</option>`).join('')}</optgroup>`
 +`<optgroup label="Projetos">${PROJ.map(p=>`<option value="${p[2]}">${p[2]}</option>`).join('')}</optgroup>`;

if(calmo)$('#ancora-sobre').insertAdjacentHTML('afterbegin',`<img src="${C.fotoSobre}" alt="Luiz Fernando, bombeiro civil">`);

/* ---------- pedido pelo WhatsApp ---------- */
const campos=['p-trein','p-emp','p-qtd'].map(i=>$('#'+i));
const texto=()=>{const [t,e,q]=campos.map(c=>c.value.trim());
 return `Olá, Luiz Fernando! Gostaria de solicitar ${t?`o treinamento "${t}"`:'orientação sobre treinamentos'}${e?` para a empresa ${e}`:' para minha empresa'}${+q>0?`, com ${q} participante${+q>1?'s':''}`:''}. Poderia me enviar opções, prazos e orçamento, por favor?`};
const atualiza=()=>{const m=texto();$('#previa').textContent=m;$('#enviar').href=`https://wa.me/${TELEFONE}?text=${encodeURIComponent(m)}`};
$('#pedido').addEventListener('input',atualiza);
$('#pedido').addEventListener('submit',e=>e.preventDefault());
$$('[data-pede]').forEach(a=>a.addEventListener('click',()=>{campos[0].value=a.dataset.pede;atualiza()}));
atualiza();

/* ---------- menu ---------- */
const topo=$('.topo'),bm=$('#abre-menu');
const menu=v=>{topo.classList.toggle('aberto',v);bm.setAttribute('aria-expanded',v);bm.setAttribute('aria-label',v?'Fechar menu':'Abrir menu')};
bm.onclick=()=>menu(!topo.classList.contains('aberto'));
$$('#menu a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
// tocar fora também fecha
addEventListener('pointerdown',e=>topo.classList.contains('aberto')&&!topo.contains(e.target)&&menu(false));
const barra=()=>topo.classList.toggle('solido',scrollY>innerHeight*.6);
addEventListener('scroll',barra,{passive:true});barra();

/* ---------- treinamento ao lado da foto ---------- */
const passos=$$('.passo'),sec=$('.trein');
let ativo=-1,vaga='',emFoco=-1;
// p vai de 0 a 1 na seção; mesma conta da cena 3D, para texto e foto andarem juntos
C.aoMudar=p=>{const f=p*8,g=f-.5,i0=Math.floor(g);let x=Math.min(1,Math.max(0,(g-i0-.24)/.52));x=x*x*(3-2*x);const idx=Math.max(0,Math.min(7,i0+x));
 passos.forEach((e,k)=>{const q=k-idx,o=Math.max(0,1-Math.abs(q)*2.7);e.style.setProperty('--q',q.toFixed(4));e.style.opacity=o.toFixed(3);e.style.visibility=o?'visible':'hidden'});
 /* parada em um treinamento: a foto troca a cada pedaço de rolagem, subindo ou descendo */
 const k0=Math.min(7,Math.floor(f)),fr=f-k0,pos=fr<.26||fr>.76?-1:Math.min(2,Math.floor((fr-.26)/.167)),nv=k0+':'+pos;
 if(pos>=0&&nv!==vaga){if(vaga.split(':')[0]===String(k0))C.proxima?.(k0,false);vaga=nv}
 emFoco=pos<0?-1:k0;
 const at=Math.round(idx);if(at!==ativo){const saiu=ativo;if(saiu>=0)setTimeout(()=>ativo!==saiu&&C.proxima?.(saiu,true),900);ativo=at}
};

/* cada nova rolagem (depois de uma parada) também troca a foto do treinamento em foco */
let ultRol=0;
addEventListener('scroll',()=>{const t=performance.now();if(t-ultRol>180&&emFoco>=0)C.proxima?.(emFoco,false,true);ultRol=t},{passive:true});
/* na versão simples, sem 3D, a foto troca sempre que o treinamento sai da tela */
if(calmo){const vez=C.fotos.map(()=>visita),io=new IntersectionObserver(es=>es.forEach(e=>{const i=passos.indexOf(e.target);if(e.isIntersecting)e.target.dataset.visto=1;else if(e.target.dataset.visto){delete e.target.dataset.visto;$('img',e.target).src=C.fotos[i][++vez[i]%C.fotos[i].length]}}));passos.forEach(p=>io.observe(p))}

/* ---------- animações de rolagem (GSAP ScrollTrigger) ---------- */
if(!calmo){
 gsap.registerPlugin(ScrollTrigger);
 ScrollTrigger.config({ignoreMobileResize:true});
 const RITMO=.8,SAIDA='power3.out';
 gsap.to(C,{hero:1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom bottom',scrub:RITMO}});
 gsap.to(C,{trein:1,ease:'none',onUpdate:()=>C.aoMudar(C.trein),scrollTrigger:{trigger:'.trein',start:'top top',end:'bottom bottom',scrub:.4}});
 gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'22% top',scrub:.3}})
  .to('.hero-texto',{y:-90,opacity:0,ease:'none'},0);
 C.aoMudar(0);

 const estreito=matchMedia('(max-width:820px)').matches;
 $$('[data-sobe]').forEach(t=>gsap.from(t,{rotationX:estreito?-40:-65,y:estreito?0:50,opacity:0,transformPerspective:800,transformOrigin:'50% 100%',ease:'none',scrollTrigger:{trigger:t,start:'top 98%',end:'top 66%',scrub:.5}}));
 gsap.from('.certs li',{x:50,opacity:0,stagger:.08,ease:SAIDA,duration:.6,scrollTrigger:{trigger:'.certs',start:'top 88%',end:'top 40%',toggleActions:'play none none none'}});

 const fmt=n=>Math.round(n).toLocaleString('pt-BR')+'+';
 $$('[data-num]').forEach((d,i)=>{const o={n:0},v=+d.dataset.num;
  /* no celular o número sobe inteiro, sem deitar */
  if(estreito)gsap.from(d,{y:36,opacity:0,duration:.6,ease:SAIDA,scrollTrigger:{trigger:d.parentNode,start:'top 94%',once:true}});
  else gsap.from(d,{rotationX:-85,ease:'none',scrollTrigger:{trigger:'.numeros',start:'top 95%',end:'top 50%',scrub:.5}});
  gsap.to(o,{n:v,duration:estreito?1.1:1.5,delay:estreito?0:i*.12,ease:'power2.out',onUpdate:()=>d.textContent=fmt(o.n),scrollTrigger:{trigger:estreito?d.parentNode:'.numeros',start:estreito?'top 94%':'top 82%',end:'bottom top',once:true}});});

 const cs=$$('.cartao');
 cs.forEach((c,i)=>{
  gsap.from($('.quadro',c),{clipPath:'inset(0% 0% 0% 60%)',ease:'none',scrollTrigger:{trigger:c,start:'top 95%',end:'top 35%',scrub:.5}});
  if(cs[i+1]&&getComputedStyle(c).position==='sticky')gsap.fromTo(c,{scale:1,rotationX:0,filter:'brightness(1)'},{scale:.9,rotationX:-9,filter:'brightness(.4)',ease:'none',scrollTrigger:{trigger:cs[i+1],start:'top 90%',end:'top 96px',scrub:true}});
 });

 // carrossel infinito: os logos nunca param, aceleram com a rolagem e podem ser arrastados
 const arco=$('#arco'),lis=$$('.logos li'),RAIO=1500;
 let passo=1,total=1,pos=0,vel=0,naTela=false,dedo=null,rolAnt=scrollY;
 const medeArco=()=>{passo=lis[0].offsetWidth+(innerWidth<700?48:84);total=passo*lis.length};
 const desenha=()=>{for(let k=0;k<lis.length;k++){let x=((k*passo-pos)%total+total)%total;if(x>total/2)x-=total;const a=x/RAIO,e=lis[k],v=Math.abs(a)<1.15;e.style.visibility=v?'visible':'hidden';
  if(v)e.style.transform=`translate3d(${x.toFixed(1)}px,0,0)`}};
 medeArco();desenha();addEventListener('resize',()=>{medeArco();desenha()});
 new IntersectionObserver(e=>naTela=e[0].isIntersecting,{rootMargin:'80px'}).observe(arco);
 arco.addEventListener('pointerdown',e=>{dedo=e.clientX;vel=0;arco.setPointerCapture(e.pointerId);arco.classList.add('pega')});
 arco.addEventListener('pointermove',e=>{if(dedo===null)return;const d=dedo-e.clientX;dedo=e.clientX;pos+=d;vel=d*60});
 for(const n of['pointerup','pointercancel'])arco.addEventListener(n,()=>{dedo=null;arco.classList.remove('pega')});
 gsap.ticker.add((t,ms)=>{const y=scrollY,rol=y-rolAnt;rolAnt=y;if(!naTela)return;const dt=Math.min(ms,50)/1000;
  if(dedo===null){vel*=Math.exp(-dt*2.6);pos+=(vel+48)*dt+Math.min(60,Math.abs(rol))*.35}desenha()});

 // cartões inclinam na direção do ponteiro
 if(matchMedia('(hover:hover)').matches)cs.forEach(c=>{const q=$('.quadro',c);
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();const im=$('img',q);gsap.to(im,{scale:1.08,x:((e.clientX-r.left)/r.width-.5)*-26,y:((e.clientY-r.top)/r.height-.5)*-20,duration:.5,overwrite:'auto'})});
  c.addEventListener('pointerleave',()=>{const im=$('img',q);gsap.to(im,{scale:1,x:0,y:0,duration:.7})});});
 document.fonts?.ready.then(()=>ScrollTrigger.refresh());
}
}
