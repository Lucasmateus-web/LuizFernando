/* Cena 3D: logo, extintor, fogo, pó químico e os oito equipamentos. Tudo modelado por código. */
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';
const C=window.CENA,{PI,sin,cos,min,max,abs,random}=Math;
const $=s=>document.querySelector(s);
const seg=(x,a,b)=>{x=min(1,max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const mix=(a,b,t)=>a+(b-a)*t;
const V=(x,y,z=0)=>new T.Vector3(x,y,z);

/* contornos das letras em Outfit ExtraBold (licença SIL OFL) */
const LETRAS={"C":{"w":692,"d":[["M",407,-11],["Q",326,-11,257,16],["Q",188,44,136,94],["Q",85,143,56,210],["Q",28,277,28,355],["Q",28,434,56,500],["Q",85,567,136,616],["Q",188,665,256,693],["Q",325,721,405,721],["Q",489,721,556,694],["Q",623,668,674,621],["L",554,501],["Q",529,529,492,545],["Q",455,561,405,561],["Q",362,561,326,547],["Q",291,533,265,506],["Q",239,478,224,440],["Q",210,402,210,355],["Q",210,308,224,270],["Q",239,232,265,204],["Q",291,177,326,162],["Q",362,148,405,148],["Q",455,148,493,164],["Q",531,179,558,208],["L",678,88],["Q",626,41,560,15],["Q",495,-11,407,-11]]},"N":{"w":748,"d":[["M",63,0],["L",63,709],["L",188,709],["L",506,306],["L",506,709],["L",685,709],["L",685,0],["L",552,0],["L",242,394],["L",242,0]]},"S":{"w":596,"d":[["M",285,-11],["Q",196,-11,130,16],["Q",65,43,11,101],["L",124,215],["Q",161,176,203,156],["Q",245,135,298,135],["Q",343,135,368,150],["Q",392,166,392,193],["Q",392,218,374,234],["Q",356,251,326,264],["Q",297,276,262,288],["Q",226,299,190,316],["Q",155,332,126,356],["Q",96,380,78,416],["Q",60,452,60,505],["Q",60,573,92,621],["Q",125,669,183,695],["Q",241,721,318,721],["Q",395,721,460,695],["Q",525,669,567,623],["L",453,510],["Q",421,542,388,558],["Q",355,574,316,574],["Q",279,574,258,561],["Q",237,548,237,524],["Q",237,500,255,485],["Q",273,470,302,458],["Q",332,447,368,435],["Q",403,423,438,407],["Q",473,391,502,366],["Q",532,341,550,303],["Q",568,265,568,211],["Q",568,105,494,47],["Q",419,-11,285,-11]]},".":{"w":304,"d":[["M",153,-11],["Q",109,-11,81,18],["Q",53,47,53,90],["Q",53,133,81,162],["Q",109,191,153,191],["Q",196,191,224,162],["Q",252,133,252,90],["Q",252,47,224,18],["Q",196,-11,153,-11]]},"T":{"w":649,"d":[["M",235,0],["L",235,555],["L",18,555],["L",18,709],["L",631,709],["L",631,555],["L",414,555],["L",414,0]]},"R":{"w":663,"d":[["M",63,0],["L",63,709],["L",365,709],["Q",437,709,492,682],["Q",546,655,577,608],["Q",608,561,608,498],["Q",608,435,576,388],["Q",545,340,489,314],["Q",465,302,437,296],["L",654,0],["L",447,0],["L",253,287],["L",242,287],["L",242,0],["M",242,576],["L",242,415],["L",340,415],["Q",384,415,408,436],["Q",431,458,431,495],["Q",431,531,408,554],["Q",384,576,340,576]]},"E":{"w":627,"d":[["M",63,0],["L",63,709],["L",583,709],["L",583,558],["L",242,558],["L",242,435],["L",553,435],["L",553,288],["L",242,288],["L",242,151],["L",589,151],["L",589,0]]}};

const tela=$('#cena');
const R=new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true,powerPreference:'high-performance'});
R.debug.checkShaderErrors=false;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.setClearColor(0,0);
const cena=new T.Scene,cam=new T.PerspectiveCamera(35,1,.1,60);cam.position.z=10;
cena.fog=new T.Fog(0x0a0a0a,10.5,17);

/* ---------- luz ---------- */
const montaLuz=()=>{const s=new T.Scene,p=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.background=new T.Color(0x0c0a0a);
 p(0xffffff,9,5,3,-3,6,4);p(0xdfe8ff,5,1.4,7,7,1,3);p(0xff6a14,6,8,2.4,0,-5,3);p(0xffffff,3,1,6,-7,0,2);p(0xff3010,4,5,5,2,1,-7);
 const g=new T.PMREMGenerator(R);cena.environment=g.fromScene(s,.03).texture;g.dispose()};
const sol=new T.DirectionalLight(0xffffff,1.7);sol.position.set(-4,6,7);
const brasa=new T.PointLight(0xff6a1a,0,30,1.4),mouseLuz=new T.PointLight(0xffa24d,14,12,1.6);
brasa.position.set(0,-3,2);mouseLuz.position.set(0,0,4);
cena.add(sol,brasa,mouseLuz);

/* ---------- materiais e peças ---------- */
const M=(color,roughness=.5,metalness=0,o={})=>new T.MeshStandardMaterial({color,roughness,metalness,...o});
const verm=M(0xc00d1a,.24,.15),verm2=M(0xb01020,.55),aco=M(0xc9ced3,.28,.95),acoE=M(0x5d646b,.38,.9),latao=M(0xd49a3a,.28,.95),borr=M(0x151515,.7),pret=M(0x1d1e20,.45,.2),
 laran=M(0xf26a00,.38,.05),amar=M(0xffc21a,.4),branco=M(0xf4f2ee,.4),lona=M(0xe6dcc6,.85),corda=M(0xff7a1a,.8),corda2=M(0xf2efe8,.85);
const mesh=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);return o};
const G=(...f)=>{const g=new T.Group;f.length&&g.add(...f);return g};
const cil=(r,h,m,x,y,z,rx,ry,rz,r2=r)=>mesh(new T.CylinderGeometry(r2,r,h,40),m,x,y,z,rx,ry,rz);
const tubo=(p,r,m,n=80,fecha=false)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(p,fecha),n,r,12,fecha),m);
const entre=(a,b,r,m)=>{const d=b.clone().sub(a),o=mesh(new T.CylinderGeometry(r,r,d.length(),16),m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1),d.normalize());return o};
const torno=(p,m,n=64)=>mesh(new T.LatheGeometry(p.map(a=>new T.Vector2(a[0],a[1])),n),m);
const extruda=(s,d,b=.03)=>{const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:4,curveSegments:10});g.translate(0,0,-d/2);return g};
const ret=(w,h,r)=>{const s=new T.Shape,x=-w/2,y=-h/2;s.absarc(x+w-r,y+r,r,-PI/2,0);s.absarc(x+w-r,y+h-r,r,0,PI/2);s.absarc(x+r,y+h-r,r,PI/2,PI);s.absarc(x+r,y+r,r,PI,PI*1.5);return s};
const caixa=(w,h,d,r,m,x,y,z,rx,ry,rz)=>mesh(extruda(ret(w-.06,h-.06,r),d-.06),m,x,y,z,rx,ry,rz);
const cruz=(t,d,m,x,y,z)=>{const a=t/2,b=t/6,s=new T.Shape([[-b,-a],[b,-a],[b,-b],[a,-b],[a,b],[b,b],[b,a],[-b,a],[-b,b],[-a,b],[-a,-b],[-b,-b]].map(p=>new T.Vector2(...p)));return mesh(extruda(s,d,.012),m,x,y,z)};
const pintura=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};

const RUIDO=`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 cor(float f){return vec3(.95,.13,.02)*smoothstep(0.,.45,f)+vec3(.35,.38,.02)*smoothstep(.3,.8,f)+vec3(.0,.35,.3)*smoothstep(.75,1.25,f);}`;
const tempo={value:0};
const premult={transparent:true,depthWrite:false,premultipliedAlpha:true,fog:false};

/* chama pequena, usada no botijão */
const matChama=new T.ShaderMaterial({...premult,uniforms:{t:tempo},vertexShader:`varying vec2 u;void main(){u=uv;vec4 p=modelViewMatrix*vec4(0,0,0,1);p.xy+=position.xy*length(modelMatrix[0].xyz);gl_Position=projectionMatrix*p;}`,
 fragmentShader:`varying vec2 u;uniform float t;${RUIDO}void main(){vec2 p=vec2(u.x-.5,u.y);p.x+=(n(vec2(p.x*4.,p.y*4.-t*3.))-.5)*.34*p.y;float w=.34*pow(1.-p.y,.7)*smoothstep(0.,.16,p.y)+.03;float f=1.-abs(p.x)/w;f*=.75+.7*fbm(vec2(p.x*7.,p.y*5.-t*3.4));f=max(0.,f)*(1.25-p.y)*smoothstep(1.,.75,p.y);vec3 c=cor(f*1.25);gl_FragColor=vec4(c,min(1.,max(c.r,c.g)));}`});

/* ---------- os equipamentos ---------- */
const MOD={
extintor(){
 const rot=pintura(1024,768,(x,w,h)=>{x.fillStyle='#f6f3ee';x.fillRect(0,0,w,h);x.fillStyle='#c1121f';x.fillRect(0,0,w,200);x.fillStyle='#fff';x.font='800 118px Outfit,sans-serif';x.textAlign='center';x.fillText('CONS.TREIN',w/2,142);
  x.fillStyle='#161616';x.font='700 74px Outfit,sans-serif';x.fillText('PÓ ABC',w/2,306);[['A','#2f7d32'],['B','#c1121f'],['C','#1d4e9e']].forEach(([l,c],i)=>{const cx=w/2+(i-1)*230;x.fillStyle=c;x.fillRect(cx-85,350,170,170);x.fillStyle='#fff';x.font='800 128px Outfit,sans-serif';x.fillText(l,cx,480)});
  x.fillStyle='#8a8580';for(let i=0;i<5;i++)x.fillRect(170,570+i*34,684-(i%2)*120,12)});
 const g=G(torno([[0,0],[.46,0],[.5,.05],[.5,1.82],[.47,2],[.36,2.16],[.2,2.25],[.16,2.28],[.16,2.4],[0,2.4]],verm),cil(.525,.16,borr,0,.08),
  mesh(new T.CylinderGeometry(.506,.506,.98,48,1,true,-1.15,2.3),M(0xffffff,.45,0,{map:rot}),0,1.1),
  cil(.2,.07,latao,0,2.42),cil(.115,.3,acoE,0,2.55),
  cil(.12,.07,aco,0,2.56,.13,PI/2),cil(.098,.075,branco,0,2.56,.137,PI/2),mesh(new T.BoxGeometry(.018,.08,.01),verm,.015,2.58,.178,0,0,-.5),
  caixa(.68,.07,.16,.02,pret,-.24,2.66,0,0,0,-.06),caixa(.76,.07,.17,.02,pret,-.24,2.86,0,0,0,-.22),
  mesh(new T.TorusGeometry(.075,.014,10,28),amar,.05,2.77,.13));
 const REP=[V(.1,2.52),V(.42,2.62),V(.7,2.3),V(.72,1.6),V(.66,1.02)],MIRA=[V(.1,2.52),V(.55,2.75),V(1.05,2.72),V(1.42,2.45),V(1.72,2.18)];
 const mang=mesh(new T.BufferGeometry,borr),bico=G(cil(.05,.16,latao,0,-.04),cil(.145,.46,pret,0,.27,0,PI,0,0,.05));g.add(mang,bico);
 let ult=-1;g.userData.mira=a=>{if(abs(a-ult)<.004)return;ult=a;const cv=new T.CatmullRomCurve3(REP.map((p,i)=>p.clone().lerp(MIRA[i],a)));mang.geometry.dispose();mang.geometry=new T.TubeGeometry(cv,44,.052,10);bico.position.copy(cv.getPoint(1));bico.quaternion.setFromUnitVectors(V(0,1),cv.getTangent(1))};
 g.userData.mira(0);g.userData.bico=bico;g.userData.eixo=1.45;return g},
glp(){const g=G(torno([[0,-.72],[.5,-.7],[.68,-.55],[.76,-.3],[.76,.24],[.68,.5],[.5,.66],[.2,.74],[0,.74]],M(0xa9b0b6,.36,.85)),mesh(new T.TorusGeometry(.765,.018,10,64),acoE,0,-.03,0,PI/2),
  mesh(new T.CylinderGeometry(.56,.6,.2,48,1,true),M(0x7f868c,.45,.8,{side:2}),0,-.78));
 for(let i=0;i<3;i++)g.add(mesh(new T.CylinderGeometry(.42,.44,.36,24,1,true,i*PI*2/3,1.5),M(0xa9b0b6,.4,.85,{side:2}),0,.86));
 g.add(mesh(new T.TorusGeometry(.42,.03,10,48),aco,0,1.04,0,PI/2),cil(.09,.3,latao,0,.86),cil(.14,.06,verm,0,1.03),mesh(new T.CylinderGeometry(.768,.768,.42,40,1,true,-.62,1.24),M(0xffffff,.5,.1,{map:pintura(768,340,(x,w,h)=>{x.fillStyle='#c1121f';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='800 230px Outfit,sans-serif';x.textAlign='center';x.fillText('GLP',w/2,250)})}),0,-.02));
 const f=mesh(new T.PlaneGeometry(1.5,1.9),matChama);f.position.y=1.85;f.userData.fora=true;g.add(f);return g},
mangueira(){const p=[];for(let i=0;i<=170;i++){const a=i/170*PI*2*5.5,r=.26+a*.0255;p.push(V(cos(a)*r,sin(a)*r))}
 const u=p[p.length-1];p.push(V(u.x+.02,u.y-.45),V(u.x-.03,u.y-.95));
 const m=tubo(p,.062,lona,900);m.scale.z=3.2;const e=p[p.length-1];
 const b=G(torno([[0,0],[.17,0],[.17,.18],[.12,.2],[.12,.34],[.19,.36],[.19,.5],[.13,.54],[.085,1.1],[.12,1.14],[.12,1.24],[.07,1.24],[.06,1.1]],latao),mesh(new T.TorusGeometry(.18,.025,8,32),borr,0,.43,0,PI/2));
 b.position.set(-.62,-.62,.42);b.rotation.set(.12,0,-.95);
 const k=torno([[0,-.1],[.17,-.1],[.17,.06],[.13,.1],[.1,.2],[0,.2]],latao);k.position.copy(e);k.position.y-=.05;return G(m,b,k,cil(.13,.44,acoE,0,0,0,PI/2))},
tripe(){const topo=V(0,1.25),g=G(cil(.2,.16,verm,0,1.27),cil(.08,.2,aco,0,1.4));
 for(let i=0;i<3;i++){const a=i*PI*2/3+.52,pe=V(cos(a)*1.02,-1.02,sin(a)*1.02),meio=topo.clone().lerp(pe,.55);g.add(entre(topo,meio,.062,aco),entre(meio,pe,.044,acoE),cil(.085,.1,amar,meio.x,meio.y,meio.z),cil(.12,.07,borr,pe.x,pe.y,pe.z));
  const a2=a+PI*2/3;g.add(entre(topo.clone().lerp(pe,.8),topo.clone().lerp(V(cos(a2)*1.02,-1.02,sin(a2)*1.02),.8),.013,amar))}
 const w=topo.clone().lerp(V(cos(.52)*1.02,-1.02,sin(.52)*1.02),.42);
 g.add(caixa(.3,.36,.26,.05,verm,w.x+.12,w.y,w.z+.1),cil(.05,.3,pret,w.x+.34,w.y,w.z+.1,0,0,PI/2),
  entre(V(0,1.2),V(0,-.1),.016,aco),cil(.12,.09,verm,0,1.02,0,PI/2),mesh(new T.TorusGeometry(.09,.026,10,28),latao,0,-.2),
  mesh(new T.TorusGeometry(.24,.035,10,30,PI),verm,0,-.52,0),entre(V(-.24,-.52),V(-.2,-.98),.034,verm),entre(V(.24,-.52),V(.2,-.98),.034,verm),entre(V(-.23,-.72),V(.23,-.72),.03,verm),
  mesh(new T.TorusGeometry(.6,.07,14,60),acoE,0,-1.06,0,PI/2),mesh(new T.CircleGeometry(.56,48),M(0x050505,1),0,-1.08,0,-PI/2));return g},
mosquetao(){const m=[V(-.42,.95),V(.12,1.18),V(.55,.82),V(.5,.2),V(.4,-.5),V(.12,-.95),V(-.3,-.9),V(-.45,-.5),V(-.45,.4)];
 const oito=G(mesh(new T.TorusGeometry(.4,.085,16,48),verm,0,-.2),mesh(new T.TorusGeometry(.23,.08,16,40),verm,0,.38));oito.position.set(.05,-1.12,.02);oito.rotation.y=1.15;
 const r=[V(-1.3,1.5,.1),V(-.8,1.05,.22),V(-.2,.82,.18),V(.05,.9,-.2),V(-.3,1.12,-.2),V(-.55,.7,.26),V(-.75,-.1,.3),V(-.85,-.9,.18),V(-.62,-1.5,.2),V(-.9,-1.9,.1)];
 return G(tubo(m,.105,aco,160,true),cil(.15,.62,laran,.475,.12,0,0,0,-.11),cil(.155,.05,acoE,.51,.44,0,0,0,-.11),oito,tubo(r,.078,corda,200),tubo(r.map(p=>p.clone().add(V(.2,.05,-.02))),.078,corda2,200))},
maleta(){return G(caixa(2.3,1.5,.36,.2,verm,0,0,.2),caixa(2.3,1.5,.36,.2,verm2,0,0,-.2),caixa(2.24,1.44,.1,.2,borr),cruz(.92,.05,branco,0,-.04,.4),
  tubo([V(-.42,.72),V(-.38,.98),V(0,1.03),V(.38,.98),V(.42,.72)],.06,pret),...[-.75,.75].map(x=>caixa(.26,.2,.16,.03,aco,x,.74,.06)),...[-1.02,1.02].flatMap(x=>[-.62,.62].map(y=>caixa(.28,.28,.8,.1,borr,x,y,0))))},
capacete(){const g=G(),q=new T.SphereGeometry(1,64,32,0,PI*2,0,PI/2),p=q.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),c=1+.045*Math.exp(-((x/.2)**2))*max(0,y);p.setXYZ(i,x*.9*c,y*.86*c,z*1.12*c)}q.computeVertexNormals();g.add(mesh(q,verm));
 const aba=torno([[.86,-.05],[1,-.09],[1.06,-.08],[1.05,-.02],[.94,.05],[.88,.06]],verm);aba.scale.set(.9,1,1.12);g.add(aba);const din=torno([[.8,-.13],[.86,-.13],[.88,.05]],borr);din.scale.set(.9,1,1.12);g.add(din);
 for(const l of[-1,1]){for(let i=0;i<3;i++)g.add(mesh(new T.SphereGeometry(.12,16,10),borr,l*(.63-i*.02),.58,.3-i*.36,0,0,l*-.7).translateY(0));
  g.children.slice(-3).forEach(o=>o.scale.set(1.1,.22,.9));
  const f=G(cil(.31,.2,verm2,0,0,0,0,0,PI/2),cil(.33,.12,borr,-l*.13,0,0,0,0,PI/2),cil(.17,.03,acoE,l*.115,0,0,0,0,PI/2));f.position.set(l*1.09,.3,-.05);g.add(f,tubo([V(l*1.13,.3,-.05),V(l*1.1,.02,-.1),V(l*.92,-.02,-.14)],.03,acoE,20),
   tubo([V(l*.78,-.08,.38),V(l*.62,-.62,.4),V(l*.2,-1.02,.44),V(0,-1.06,.45)],.032,borr,40),tubo([V(l*.8,-.08,-.5),V(l*.72,-.4,-.05),V(l*.6,-.66,.4)],.032,borr,30))}
 g.add(caixa(.24,.13,.08,.03,pret,0,-1.07,.46));
 const tira=mesh(new T.TorusGeometry(1,.035,10,80),borr,0,.22);tira.rotation.x=PI/2;tira.scale.set(.885,1.1,1.4);g.add(tira);
 const l=G(caixa(.46,.3,.18,.07,pret),cil(.115,.08,aco,-.08,0,.12,PI/2),cil(.09,.09,M(0xffffff,.2,0,{emissive:0xffe2b0,emissiveIntensity:2.4}),-.08,0,.125,PI/2),cil(.045,.08,M(0xff3300,.3,0,{emissive:0xff2200,emissiveIntensity:1}),.12,0,.12,PI/2));
 l.position.set(0,.27,1.13);l.rotation.x=-.18;g.add(l);const cz=cruz(.26,.03,branco,0,.62,.83);cz.rotation.x=-.75;g.add(cz);return g},
maca(){const sup=(o,L,W)=>{const p=o.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z)||1e-6,k=v=>Math.sign(v)*abs(v/r)**.55;p.setX(i,k(x)*r*L);p.setZ(i,k(z)*r*W)}o.computeVertexNormals();return o};
 const perfil=[[0,-.36],[.55,-.36],[.78,-.32],[.9,-.2],[.97,0],[1,.03]].map(a=>new T.Vector2(...a));
 const casco=mesh(sup(new T.LatheGeometry(perfil,96),1.42,.52),M(0xf26a00,.42,.03,{side:2}));
 const aro=[];for(let i=0;i<64;i++){const a=i/64*PI*2,k=v=>Math.sign(v)*abs(v)**.55;aro.push(V(k(cos(a))*1.43,.04,k(sin(a))*.53))}
 const g=G(casco,tubo(aro,.04,aco,240,true),caixa(2.3,.72,.1,.12,pret,0,-.28,0,PI/2));
 for(const x of[-.85,-.28,.28,.85])g.add(mesh(new T.BoxGeometry(.13,.02,1.08),amar,x,.08),caixa(.2,.16,.07,.02,pret,x,.1,.1,PI/2));
 const an=V(0,1.35);for(const x of[-1.2,1.2])for(const z of[-.5,.5])g.add(entre(V(x,.05,z),an,.024,x>0?corda:corda2));
 g.add(mesh(new T.TorusGeometry(.13,.034,12,32),aco,0,1.42),tubo([V(0,1.52),V(.02,1.9),V(-.02,2.3)],.032,corda2,20));return g},
plano(){const fol=pintura(768,1024,(x,w,h)=>{x.fillStyle='#fbf9f5';x.fillRect(0,0,w,h);x.fillStyle='#c1121f';x.fillRect(0,0,w,28);x.fillStyle='#161616';x.font='800 70px Outfit,sans-serif';x.fillText('Plano de resgate',64,172);
  ['Briefing da equipe','Ancoragens','Cordas e polias','Comunicação','Rota de saída','Funções'].forEach((s,i)=>{const y=290+i*116;x.strokeStyle='#161616';x.lineWidth=6;x.strokeRect(66,y-44,54,54);if(i<5){x.strokeStyle='#c1121f';x.lineWidth=13;x.beginPath();x.moveTo(74,y-18);x.lineTo(92,y+2);x.lineTo(132,y-58);x.stroke()}x.fillStyle='#2a2a2a';x.font='500 50px Outfit,sans-serif';x.fillText(s,158,y)})});
 const rd=G(caixa(.56,1.12,.32,.07,pret),cil(.045,.95,borr,-.17,1,0,0,0,0,.03),cil(.065,.14,laran,.14,.63),caixa(.4,.24,.04,.03,M(0x10261e,.2,0,{emissive:0xff8a1a,emissiveIntensity:.55}),0,.3,.165),...[0,1,2,3,4].map(i=>mesh(new T.BoxGeometry(.34,.022,.03),borr,0,-.02-i*.075,.17)),caixa(.07,.3,.08,.02,laran,-.3,.16));
 rd.position.set(.86,-.5,.42);rd.rotation.set(-.04,-.3,-.12);
 return G(caixa(1.7,2.24,.08,.1,M(0x7a3d17,.6)),mesh(new T.PlaneGeometry(1.5,1.95),M(0xffffff,.8,0,{map:fol}),0,-.1,.056),caixa(.74,.2,.12,.05,aco,0,1.02,.08),mesh(new T.TorusGeometry(.1,.03,10,28),aco,0,1.15,.08),rd)}
};
/* centraliza e normaliza: raio aproximado 1 */
const POSE={glp:[.12,-.3,0],mangueira:[0,-.5,0],tripe:[.2,.3,0],mosquetao:[0,-.35,.1],maleta:[.12,-.45,0],capacete:[.12,-.55,0],maca:[.55,.5,.08],plano:[0,.3,.04],extintor:[.08,-.35,0]};
const faz=n=>{const g=MOD[n](),fora=[];g.traverse(o=>o.userData.fora&&fora.push(o));fora.forEach(o=>o.visible=false);const b=new T.Box3;g.updateMatrixWorld(true);g.traverse(o=>{if(o.isMesh&&o.visible)b.expandByObject(o)});fora.forEach(o=>o.visible=true);
 const c=b.getCenter(V(0,0)),t=b.getSize(V(0,0)),s=2/max(t.x,t.y,t.z*.8);g.position.copy(c).multiplyScalar(-s);g.scale.setScalar(s);const pose=G(g);pose.rotation.set(...POSE[n]);const fim=G(pose);fim.userData={pose,p0:POSE[n],g};return fim};

/* ---------- fogo, brasas e pó ---------- */
const fogo=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({...premult,uniforms:{t:tempo,forca:{value:1},asp:{value:1},dy:{value:0}},
 vertexShader:`varying vec2 u;uniform float dy;void main(){u=uv;gl_Position=vec4(position.x,position.y+dy,.999,1);}`,
 fragmentShader:`varying vec2 u;uniform float t,forca,asp;${RUIDO}void main(){vec2 p=vec2(u.x*asp*2.6,u.y*2.3);float d=fbm(p*1.1+vec2(0.,-t*.7));float f=fbm(vec2(p.x+d*.9,p.y*.9-t*1.25+d));
 float lado=min(asp,1.)<1.?.42:mix(.2,.74,smoothstep(.12,.95,u.x));float alt=lado*forca*(.8+.35*n(vec2(u.x*asp*1.7,t*.35)));
 float c=f*1.75-u.y/max(alt,.001)*.95+.12;c*=smoothstep(0.,.25,forca);if(asp>1.)c*=mix(.5,1.,smoothstep(.12,.6,u.x));c=clamp(c,0.,1.3);vec3 k=cor(c*.92)*.92;k+=vec3(.22,.045,.0)*forca*pow(1.-u.y,2.2);gl_FragColor=vec4(k,min(1.,max(k.r,k.g)));}`}));
fogo.frustumCulled=false;fogo.renderOrder=-10;cena.add(fogo);

const pts=(n,f,mat)=>{const s=new Float32Array(n*4);for(let i=0;i<s.length;i++)s[i]=random();const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('s',new T.BufferAttribute(s,4));const p=new T.Points(g,mat);p.frustumCulled=false;p.renderOrder=f;cena.add(p);return p};
const uB={t:tempo,forca:{value:1},area:{value:new T.Vector2(8,6)},px:{value:1},dy:{value:0}};
const brasas=pts(150,5,new T.ShaderMaterial({...premult,uniforms:uB,vertexShader:`attribute vec4 s;uniform float t,px,dy,forca;uniform vec2 area;varying float a;void main(){float k=fract(s.x+t*(.05+.1*s.y));vec3 p=vec3((s.z-.5)*area.x*1.2+sin(t*1.3+s.w*30.)*.25*k,(k-.5)*area.y*1.15+dy,(s.w-.6)*4.);a=forca*sin(k*3.14)*(.5+.5*sin(t*9.*s.y+s.z*20.));vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=px*(2.+5.*s.y*s.y)*10./-m.z;}`,
 fragmentShader:`varying float a;void main(){float d=length(gl_PointCoord-.5);float f=smoothstep(.5,.0,d)*a;gl_FragColor=vec4(vec3(1.,.5,.12)*f,f*.5);}`}));
const uP={t:tempo,jato:{value:0},px:{value:1},o:{value:V(0,0)},d:{value:V(1,0)},L:{value:9}};
const po=pts(innerWidth<800?420:760,6,new T.ShaderMaterial({...premult,uniforms:uP,vertexShader:`attribute vec4 s;uniform float t,jato,px,L;uniform vec3 o,d;varying float a,b;void main(){float k=fract(s.x+t*(.32+.2*s.y));float q=pow(k,.75);vec3 e=normalize(s.yzw-.5)*pow(s.x,.4);vec3 p=o+d*q*L+e*(.05+q*q*3.1)+vec3(0.,q*q*1.1,q*1.6);a=jato*smoothstep(0.,.03,k)*pow(1.-k,1.25)*mix(.75,.4,q);b=s.z;vec4 m=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(px*(9.+230.*q)*10./max(-m.z,1.5),420.*px);}`,
 fragmentShader:`varying float a,b;void main(){vec2 c=gl_PointCoord-.5;float f=smoothstep(.5,.05,length(c));f*=f*a;vec3 k=mix(vec3(.62,.6,.6),vec3(1.,.97,.93),b*.6-c.y*.8+.3);gl_FragColor=vec4(k*f,f);}`}));

/* ---------- fogo simulado ----------
   Fluido em GPU: o calor sobe, a pressão conserva o volume, a turbulência rasga as línguas
   e o jato do extintor resfria e empurra. Sem suporte a texturas float, fica o fogo simples acima. */
const FOGO=(()=>{const gl=R.getContext();if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return null;
 const cn=new T.Scene,cm=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;cn.add(q);
 const U={t:{value:0},dt:{value:1/60},asp:{value:1},forca:{value:1},jato:{value:0},jo:{value:new T.Vector2},jd:{value:new T.Vector2(1,0)},mo:{value:new T.Vector2(-9,-9)},mv:{value:new T.Vector2},V:{value:null},D:{value:null},P:{value:null},K:{value:null},px:{value:new T.Vector2},cheio:{value:0},base:{value:0}};
 const cab=`varying vec2 u;uniform float t,dt,asp,forca,jato,cheio,base;uniform vec2 jo,jd,mo,mv,px;uniform sampler2D V,D,P,K;${RUIDO}
 float cone(vec2 p){vec2 r=(p-jo)*vec2(asp,1.);float s=dot(r,jd),w=abs(r.x*jd.y-r.y*jd.x);return jato*smoothstep(-.01,.05,s)*smoothstep(.06+s*.5,.0,w);}
`;
 const M2=f=>new T.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:cab+f});
 const viz='vec2 a=vec2(px.x,0.),b=vec2(0.,px.y);';
 const mAdv=M2(`void main(){vec2 v=texture2D(V,u-dt*texture2D(V,u).xy/vec2(asp,1.)).xy;gl_FragColor=vec4(v*(1.-dt*1.1),0.,1.);}`),
 mRot=M2(`void main(){${viz}float r=texture2D(V,u+a).y,l=texture2D(V,u-a).y,c=texture2D(V,u+b).x,d=texture2D(V,u-b).x;gl_FragColor=vec4(.5*(r-l-c+d)/px.y,0.,0.,1.);}`),
 mFor=M2(`void main(){${viz}vec2 v=texture2D(V,u).xy;float w=texture2D(K,u).x;vec2 g=vec2(abs(texture2D(K,u+a).x)-abs(texture2D(K,u-a).x),abs(texture2D(K,u+b).x)-abs(texture2D(K,u-b).x));g/=length(g)+.0001;
  v+=dt*VORT*px.y*vec2(g.y,-g.x)*w;float T=texture2D(D,u).x;v.y+=dt*T*SOBE;
  vec2 q=vec2(u.x*asp,u.y);float e=.06;vec2 k=q*6.5-vec2(t*.3,t*3.4);v+=dt*min(1.,T*2.)*3.4*vec2(n(k+vec2(0.,e))-n(k-vec2(0.,e)),n(k-vec2(e,0.))-n(k+vec2(e,0.)))/(2.*e)*.55;
  v+=dt*cone(u)*jd*7.;vec2 m=(u-mo)*vec2(asp,1.);v+=mv*exp(-dot(m,m)*160.)*dt*9.;
  v*=smoothstep(0.,.02,u.x)*smoothstep(1.,.98,u.x)*.5+.5;if(u.y<px.y*1.5)v.y=max(v.y,0.);gl_FragColor=vec4(clamp(v,-4.,4.),0.,1.);}`),
 mDiv=M2(`void main(){${viz}gl_FragColor=vec4(.5*(texture2D(V,u+a).x-texture2D(V,u-a).x+texture2D(V,u+b).y-texture2D(V,u-b).y)/px.y,0.,0.,1.);}`),
 mPre=M2(`void main(){${viz}float s=texture2D(P,u+a).x+texture2D(P,u-a).x+texture2D(P,u+b).x+texture2D(P,u-b).x;gl_FragColor=vec4((s-texture2D(K,u).x*px.y*px.y)*.25,0.,0.,1.);}`),
 mGra=M2(`void main(){${viz}vec2 v=texture2D(V,u).xy-.5*vec2(texture2D(P,u+a).x-texture2D(P,u-a).x,texture2D(P,u+b).x-texture2D(P,u-b).x)/px.y;gl_FragColor=vec4(v,0.,1.);}`),
 mTin=M2(`void main(){vec2 c=u-dt*texture2D(V,u).xy/vec2(asp,1.);vec4 d=texture2D(D,c);float T=d.x,S=d.y;
  float lado=asp<1.?.72:mix(.3,1.,smoothstep(.08,.72,u.x));lado=mix(lado,1.,cheio);float x=u.x*asp;
  float frio=dt*mix(3.6,1.9,lado)*(.5+.9*(1.-T))*(1.+2.2*smoothstep(.4,.85,u.y))+dt*cone(u)*9.;float T2=max(0.,T-frio);S=S*(1.-dt*.8)+max(0.,T-T2)*.35;
  float f=n(vec2(x*4.+t*.6,t*1.6))*.45+n(vec2(x*13.-t*1.1,t*3.6))*.35+n(vec2(x*31.+t,t*6.))*.2;f=smoothstep(.3,.68,f+.05*lado);
  float b=smoothstep(.055,.0,u.y-.02*n(vec2(x*9.,t*3.)))*f*smoothstep(0.,.3,forca);T2=max(T2,b*(.55+.45*lado)*(1.-min(1.,cone(u))));
  gl_FragColor=vec4(T2,S,0.,1.);}`);
 for(const m of[mFor])m.fragmentShader=m.fragmentShader.replace('VORT','20.').replace('SOBE','3.');
 const alvo=(w,h)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:T.RGBAFormat,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,generateMipmaps:false});
 let v1,v2,d1,d2,p1,p2,k,w=0,h=0,dw=0,dh=0;
 const passa=(m,a)=>{q.material=m;U.px.value.set(1/a.width,1/a.height);R.setRenderTarget(a);R.render(cn,cm)};
 const o={U,tam(asp){U.asp.value=asp;const leve=innerWidth<=820,H1=leve?144:128,H2=leve?448:432,nw=Math.round(min(300,H1*asp)),nd=Math.round(min(960,H2*asp));if(nw===w&&nd===dw)return;[v1,v2,d1,d2,p1,p2,k].forEach(x=>x?.dispose());w=nw;h=H1;dw=nd;dh=H2;v1=alvo(w,h);v2=alvo(w,h);p1=alvo(w,h);p2=alvo(w,h);k=alvo(w,h);d1=alvo(dw,dh);d2=alvo(dw,dh);for(const x of[v1,v2,d1,d2,p1,p2,k]){R.setRenderTarget(x);R.clear()}R.setRenderTarget(null)},
  passo(dt){U.dt.value=dt;U.t.value+=dt;
   U.V.value=v1.texture;passa(mAdv,v2);[v1,v2]=[v2,v1];U.V.value=v1.texture;
   passa(mRot,k);U.K.value=k.texture;U.D.value=d1.texture;passa(mFor,v2);[v1,v2]=[v2,v1];U.V.value=v1.texture;
   passa(mDiv,k);for(let i=0;i<14;i++){U.P.value=p1.texture;passa(mPre,p2);[p1,p2]=[p2,p1]}U.P.value=p1.texture;passa(mGra,v2);[v1,v2]=[v2,v1];U.V.value=v1.texture;
   passa(mTin,d2);[d1,d2]=[d2,d1];U.D.value=d1.texture;R.setRenderTarget(null)}};
 /* o fogo é pintado em uma textura pequena e ampliado: mesma aparência, cerca de 8x menos trabalho */
 const F={value:null};let rf=null;
 fogo.material=new T.ShaderMaterial({...premult,uniforms:{F,asp:U.asp,forca:U.forca,dy:{value:0}},vertexShader:`varying vec2 u;uniform float dy;void main(){u=uv;gl_Position=vec4(position.x,position.y+dy,.999,1);}`,fragmentShader:`varying vec2 u;uniform sampler2D F;void main(){gl_FragColor=texture2D(F,u);}`});
 const mPinta=new T.ShaderMaterial({uniforms:U,depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:cab+`vec3 luz(float T){float i=pow(max(T,0.),1.9)*2.1;return 1.-exp(-i*vec3(3.3,.74,.11));}
  /* filamentos finos que acompanham a velocidade do fluido */
  float fios(vec2 z){float a=1.-abs(2.*fbm(vec2(z.x*9.,z.y*4.2))-1.);float b=1.-abs(2.*fbm(vec2(z.x*21.+3.,z.y*9.))-1.);return pow(a,2.6)*.75+pow(b,3.)*.6;}
  void main(){vec2 w=vec2(u.x,mix(u.y,(u.y-.4)*1.45,cheio));vec2 z=vec2(w.x*asp,w.y);vec4 d=texture2D(D,w);vec2 v=texture2D(V,w).xy;v=v*min(1.,1.6/(length(v)+.001));
   float A=fract(t*1.7),B=fract(t*1.7+.5),W=abs(A*2.-1.);float fi=.4;if(d.x>.004)fi=mix(fios(z-v*A*.42+floor(t*1.7)*3.7),fios(z-v*B*.42+floor(t*1.7+.5)*5.3+20.),W);
   float T=d.x,h1=smoothstep(.0,.9,T);T*=mix(.45+1.15*fi,.72+.62*fi,h1);
   float br=0.;for(int i=0;i<8;i++){float a=float(i)*.785;br+=texture2D(D,w+vec2(cos(a)/asp,sin(a))*.045).x+texture2D(D,w+vec2(cos(a)/asp,sin(a))*.1).x*.6;}br/=12.8;
   vec3 c=luz(T)+vec3(.62,.13,.02)*br*.5+vec3(.075,.05,.042)*min(d.y,1.2);c+=vec3(.6,.07,.02)*base*(1.-c.r*.6);c=min(c,vec3(1.));gl_FragColor=vec4(c,min(1.,max(c.r,max(c.g,c.b))));}`});
 o.pinta=()=>{passa(mPinta,rf);R.setRenderTarget(null)};o.tela=(w,h)=>{rf?.dispose();rf=new T.WebGLRenderTarget(w,h,{depthBuffer:false,generateMipmaps:false});F.value=rf.texture};
 return o})();
if(FOGO)C.fogo=FOGO;

/* ---------- montagem ---------- */
let vw=innerWidth,vh=innerHeight;
const marca=G(),letras=[],roda=[];let LARG=[1,1],ext=null,extG=null,casq=null,extF=null;cena.add(marca);
const glifo=c=>{const sp=new T.ShapePath;for(const [k,...v] of LETRAS[c].d){const n=v.map(x=>x/700);k==='M'?sp.moveTo(...n):k==='L'?sp.lineTo(...n):k==='Q'?sp.quadraticCurveTo(...n):sp.bezierCurveTo(...n)}return extruda(sp.toShapes(),.24,.022)};
const montaLogo=()=>{const claro=M(0xf3f1ee,.3,.12),ini=new T.Color(0xc4101c),fim=new T.Color(0xff8408);let x=0,lin=0;
 [...'CONS.TREIN'].forEach((c,i)=>{if(i===4){x=0;lin=1}
  const mt=lin?M(ini.clone().lerp(fim,(i-4)/5),.28,.12):claro;let o,w;
  if(c==='O'){w=1.06;o=G(mesh(extruda(ret(.96,.96,.1),.22,.02),verm,w/2,.5),cruz(.62,.08,branco,w/2,.5,.17))}
  else if(c==='I'){w=.62;o=G()}
  else{w=LETRAS[c].w/700*.985;o=G(mesh(glifo(c),mt))}
  const e=G(o);o.position.set(-w/2,-.5,0);letras.push({e,c,x:x+w/2,lin,w,r:[random()-.5,random()-.5,random()-.5],i});x+=w;marca.add(e)});
 LARG=[0,1].map(l=>letras.filter(a=>a.lin===l).reduce((s,a)=>s+a.w,0))};
const montaExtintor=()=>{const e=MOD.extintor();e.position.y=-e.userData.eixo;extG=G(e);cena.add(extG);ext=e};

/* foto em painel 3D com o equipamento na frente. A galeria carrega sob demanda:
   só a foto atual e a próxima ficam na memória. */
const carrega=new T.TextureLoader;
const comFoto=(fotos,modelo,lado,inicio=0)=>{const placa=G(),eq=faz(modelo),o=G(placa,eq),mt=new T.MeshBasicMaterial({toneMapped:false,color:0x1a1716}),n=fotos.length,guarda=new Map;let i=inicio%n,na=-1,quer=false;
 const monta=pr=>{const a=min(1.3,max(.76,pr)),h=1.95/Math.sqrt(a)*.9,w=h*a,s=ret(w,h,.09),g=new T.ShapeGeometry(s,12),p=g.attributes.position,uv=g.attributes.uv,sx=pr>a?a/pr:1,sy=pr<a?pr/a:1;
  for(let k=0;k<p.count;k++)uv.setXY(k,.5+p.getX(k)/w*sx,(1-sy)*.72+(p.getY(k)/h+.5)*sy);
  placa.children.forEach(m=>m.geometry.dispose());placa.clear();placa.add(mesh(g,mt,0,0,.056),mesh(extruda(ret(w+.02,h+.02,.1),.06,.025),pret));o.userData.w=w;o.userData.h=h;eq.position.set(lado*w*(vw<=820?.4:.45),-h*.38,.42);eq.scale.setScalar(vw<=820?.32:.4)};
 const pega=k=>{k%=n;if(guarda.has(k))return;guarda.set(k,null);carrega.load(fotos[k],t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;R.initTexture(t);guarda.set(k,t);if(na<0&&k===i)poe();else if(quer&&k===(i+1)%n&&o.visible)o.userData.proxima(false)},undefined,()=>guarda.delete(k))};
 const poe=()=>{const t=guarda.get(i);if(!t)return;na=i;mt.map=t;mt.color.set(0xffffff);mt.needsUpdate=true;monta(t.image.width/t.image.height);
  for(const [k,v] of guarda)if(k!==i&&k!==(i+1)%n&&v){v.dispose();guarda.delete(k)}};
 monta(.8);
 o.userData={...o.userData,placa,eq,vira:0,
  prepara(){pega(i);if(na>=0)pega(i+1)},
  /* passa para a próxima foto: girando, se estiver à vista */
  proxima(escondido,espera){if(n<2||o.userData.vira>0)return false;if(!guarda.get((i+1)%n)){quer=!!espera;return false}quer=false;i=(i+1)%n;if(escondido)poe();else o.userData.vira=1e-6;return true},
  gira(dt){const u=o.userData;if(!u.vira)return 0;const antes=u.vira;u.vira=min(1,u.vira+dt/.62);if(antes<.5&&u.vira>=.5)poe();const v=u.vira;if(v>=1){u.vira=0;return 0}const e=v<.5?2*v*v:1-2*(1-v)*(1-v);return e<.5?-e*PI:(1-e)*PI}};
 return o};
const montaPainel=i=>{const o=comFoto(C.fotos[i],C.modelos[i],1,C.visita);roda[i]=o;o.visible=false;cena.add(o)};
C.proxima=(k,escondido,espera)=>roda[k]?.userData.proxima(escondido,espera);

/* fila de montagem: primeiro o que a abertura usa, depois o resto, uma peça por vez */
const compila=()=>{R.compileAsync?.(cena,cam).catch(()=>{})};
const fonte=document.fonts.load('800 60px Outfit','CONS').catch(()=>{});
const filaLogo=[montaLuz,montaLogo,montaExtintor,compila];
const filaResto=[...C.modelos.map((_,i)=>()=>montaPainel(i)),()=>{casq=comFoto([C.fotoSobre],'capacete',1);casq.visible=false;cena.add(casq)},()=>{extF=faz('extintor');extF.visible=false;cena.add(extF)},compila];

/* ---------- medidas ---------- */
let nitidez=1,W=8,H=6,cel=false,baixo=false,sec={},area={pal:800,txt:600,tit:130,passo:460};
const topoDe=e=>{let y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y};
const mede=()=>{vw=tela.clientWidth;vh=tela.clientHeight;if(!vw)return;cel=vw<=820&&vh>vw;baixo=!cel&&vh<=600;const d=min(devicePixelRatio||1,cel?1.5:1.75)*nitidez;R.setPixelRatio(d);R.setSize(vw,vh,false);cam.aspect=vw/vh;cam.updateProjectionMatrix();
 H=2*10*Math.tan(17.5*PI/180);W=H*cam.aspect;fogo.material.uniforms.asp.value=cam.aspect;uB.area.value.set(W,H);uB.px.value=uP.px.value=d*vh/800;if(FOGO){FOGO.tam(cam.aspect);const a=Math.round(min(vh*d,(cel?600:560)*max(.7,nitidez)));FOGO.tela(Math.round(a*cam.aspect),a)}blocos()};
const blocos=()=>{for(const [k,s] of [['hero','.hero'],['trein','.trein'],['sobre','#ancora-sobre'],['contato','#ancora-contato']]){const e=$(s);sec[k]={y:topoDe(e),x:e.getBoundingClientRect().left,h:e.offsetHeight,w:e.offsetWidth}}
 /* espaço livre na tela, medido no próprio texto: a cena 3D se encaixa nele */
 const ti=$('.trein-titulo');area={pal:$('.hero .palco').offsetHeight,txt:$('.hero-texto').offsetTop,tit:ti.offsetTop+ti.offsetHeight,passo:$('.passo').offsetTop}};
const mundoY=px=>(.5-px/vh)*H,mundo=px=>px/vh*H;
new ResizeObserver(mede).observe(tela);new ResizeObserver(blocos).observe(document.body);
const preso=(k,y)=>{const s=sec[k],tl=max(0,s.y-y)+min(0,s.y+s.h-area.pal-y);return -tl/vh*H};

const rato={x:0,y:0,sx:0,sy:0};
addEventListener('pointermove',e=>{rato.x=e.clientX/innerWidth*2-1;rato.y=1-e.clientY/innerHeight*2},{passive:true});

/* ---------- quadro ---------- */
const bA=V(0,0),bB=V(0,0);let tE=-1,tAnt=0;
function quadro(t,rol=scrollY,forca1){
 if(!C.porta&&tE<0)tE=t;
 const des=C.porta?0:t-tE,intro=forca1??(C.porta?0:min(1,max(0,(des-(C.veioPorta?.45:0))/1.25))),janela=C.porta?1:C.veioPorta?1-seg(des,.1,1.2):0;
 tempo.value=t;rato.sx+=(rato.x-rato.sx)*.06;rato.sy+=(rato.y-rato.sy)*.06;
 mouseLuz.position.set(rato.sx*W/2,rato.sy*H/2,3.4);
 const p=C.hero,dH=preso('hero',rol),veH=dH<H*1.05;
 /* logo */
 const solta=seg(p,.02,.34),topoL=baixo?62:cel?76:90,livre=max(60,area.txt-topoL-(cel?14:8)),esc=cel?min(W*.91/(LARG[0]+LARG[1]),mundo(livre)/1.75):min(W*.84/(LARG[0]+LARG[1]),H*.3,baixo?mundo(livre)/1.75:9),cy=cel?mundoY(topoL+livre*.5):baixo?mundoY(topoL+livre*.62):H*.13;
 marca.visible=veH&&solta<1&&intro>0;
 if(ext){let sx=0,sy=0;
 for(const l of letras){const a=-(LARG[0]+LARG[1])/2+(l.lin?LARG[0]:0);
  const x=(a+l.x)*esc,y=cy,k=1-(1-min(1,max(0,intro*1.9-l.i*.09)))**4;
  if(l.c==='I'){sx=x;sy=y;l.k=k}
  l.e.position.set(x*(1+solta*1.5)+l.r[0]*solta*3,y+dH-(1-k)*H*.95+l.r[1]*solta*6+sin(t*.9+l.i*.7)*.02,solta*solta*11+(1-k)*3);
  l.e.rotation.set(l.r[0]*solta*5+(1-k)*2-rato.sy*.1,l.r[1]*solta*6+rato.sx*.22+sin(t*.5+l.i*.4)*.05,l.r[2]*solta*3);l.e.scale.setScalar(esc)}
 /* extintor protagonista */
 const pega=seg(p,.06,.36),mira=seg(p,.26,.42),sai=seg(p,.88,1),e0=esc*1.52/2.95,e1=(cel?H*.42:H*.7)/2.95;
 extG.visible=veH&&intro>0;const kI=letras[8].k;
 extG.position.set(mix(sx,cel?-W*.2:-W*.23,pega),mix(sy+esc*.16,cel?H*.06:-H*.05,pega)+dH+(1-kI)*H*.9+sai*H*1.1+sin(t*1.1)*.03,pega*.6);
 extG.scale.setScalar(mix(e0,e1,pega));
 const tremor=uP.jato.value*.012;
 extG.rotation.set(mix(.05,.12,pega)-rato.sy*.1+sin(t*53)*tremor,mix(-.12,-PI*2-(cel?.8:.32),pega)+rato.sx*.28,mix(-.03,-.2,mira)+sin(t*47)*tremor);
 ext.userData.mira(mira)}
 const jato=seg(p,.4,.5)*(1-seg(p,.86,.98)),f=(1-seg(p,.46,.8));if(FOGO){FOGO.U.cheio.value=janela;FOGO.U.base.value=C.porta?1:C.veioPorta?1-seg(des,.1,.6):0}uP.jato.value=veH&&ext?jato:0;po.visible=uP.jato.value>.003;
 if(po.visible){extG.updateWorldMatrix(true,true);const b=ext.userData.bico;b.localToWorld(bA.set(0,.5,0));b.localToWorld(bB.set(0,1.5,0));uP.o.value.copy(bA);uP.d.value.copy(bB.sub(bA).normalize());uP.L.value=max(W*.75,H*.7)}
 const dC=sec.contato?(sec.contato.y+sec.contato.h/2-rol)/vh:9,noFim=1-min(1,abs(dC-.5)/.9);
 if(FOGO&&veH){const u=FOGO.U;u.forca.value=f;u.jato.value=jato*(1-seg(p,.84,.9));
  if(po.visible){const s=V(0,0),e=V(0,0);s.copy(uP.o.value).project(cam);e.copy(uP.o.value).addScaledVector(uP.d.value,1.2).project(cam);u.jo.value.set(s.x*.5+.5,s.y*.5+.5-dH/H);u.jd.value.set((e.x-s.x)*cam.aspect,e.y-s.y).normalize()}
  const mx=rato.x*.5+.5,my=mix(rato.y*.5+.5,(rato.y*.5+.1)*1.45,janela);u.mv.value.set((mx-u.mo.value.x)*cam.aspect,my-u.mo.value.y).multiplyScalar(u.mo.value.x<-1?0:14).clampLength(0,3);u.mo.value.set(mx,my);
  if(p<.93){const d=min(.034,max(.008,t-tAnt)),k=d>.021?2:1;for(let i=0;i<k;i++)FOGO.passo(d/k);FOGO.pinta()}}
 const dt=min(.05,max(0,t-tAnt));tAnt=t;fogo.material.uniforms.forca.value=f;fogo.material.uniforms.dy.value=dH/H*2;fogo.visible=veH&&(FOGO?p<.93:f>.004);
 uB.forca.value=max(veH?f*(1-janela):0,noFim>0?noFim*.8:0);uB.dy.value=veH?dH:0;brasas.visible=uB.forca.value>.01;
 brasa.intensity=(veH?f:noFim*.5)*(55+18*sin(t*11)*sin(t*7.3));
 /* roda de equipamentos */
 const dT=preso('trein',rol),veT=abs(dT)<H*1.1&&!C.calmo,g=C.trein*8-.5,i0=Math.floor(g),idx=max(0,min(7,i0+seg(g-i0,.24,.76)));
 roda.forEach((o,i)=>{const q=i-idx;if(abs(dT)<H*2.2&&abs(q)<1.6&&!C.calmo)o.userData.prepara();o.visible=veT&&abs(q)<1.3;if(!o.visible)return;const a=q*PI/4,r=cel?3.4:5.6;
  const u0=o.userData,altura=area.passo-area.tit-26,s=(cel?min(W*.64/u0.w,mundo(altura)/(u0.h*1.04)):baixo?min(H*.4,W*.36/u0.w,mundo(area.pal-92)/(u0.h*1.08)):min(H*.33,W*.22)*1.08)*(1-.45*min(1,abs(q)));
  if(cel&&abs(q)>.97){o.visible=false;return}
  o.position.set((cel?W*.115:min(W*.235,W*330/vw))+(cel?sin(a)*r:0),(cel?mundoY(area.tit+10+altura/2):baixo?mundoY(76+(area.pal-92)/2):0)+(cel?0:-sin(a)*r)+dT,(cos(a)-1)*r);o.scale.setScalar(s);
  o.rotation.set((cel?0:a*1.05)-rato.sy*.14+sin(t*.7+i)*.02,-.2+q*(cel?1.5:.5)+sin(t*.5+i)*.07+rato.sx*.26,sin(t*.6+i)*.012);
  o.userData.placa.rotation.y=o.userData.gira(dt);
  const e=o.userData.eq,u=e.userData;e.position.y=-o.userData.h*.36+sin(t*1.2+i)*.03;u.pose.rotation.set(u.p0[0],u.p0[1]+sin(t*.55+i)*.55+q*2,u.p0[2])});
 /* objetos presos ao texto */
 const prende=(o,k,ex,giro)=>{if(!o)return;const s=k==='sobre'?{...sec[k],h:sec[k].h-70}:sec[k],py=s.y-rol;o.visible=!C.calmo&&py<vh*1.1&&py+s.h>-vh*.1;if(!o.visible)return;const c=1-(py+s.h/2)/vh*1;
  o.position.set(((s.x+s.w/2)/vw-.5)*W,(.5-(py+s.h/2)/vh)*H,0);o.scale.setScalar(min(s.w/vw*W,s.h/vh*H)*ex);
  if(o.userData.placa){o.userData.prepara();o.rotation.set((c-.5)*-.35-rato.sy*.12,.22+(c-.5)*.7+rato.sx*.25,0);const e=o.userData.eq,u=e.userData;u.pose.rotation.set(u.p0[0],u.p0[1]+sin(t*.55)*.4+(c-.5)*1.6,u.p0[2])}
  else{const u=o.userData;u.pose.rotation.set(u.p0[0]-rato.sy*.2,giro+(c-.5)*2.6+rato.sx*.35,u.p0[2]+sin(t*.8)*.03)}};
 prende(casq,'sobre',.42,.5);prende(extF,'contato',.5,-.3);
 R.render(cena,cam)}

/* ---------- retratos dos cartões ---------- */
function retratos(){const alvos=[$('#ancora-contato')];
 const vis=cena.children.filter(o=>o.visible&&!o.isLight);vis.forEach(o=>o.visible=false);const c2=new T.PerspectiveCamera(24,1,.1,40);c2.position.z=6.4;
 const li=brasa.intensity;brasa.intensity=6;mouseLuz.position.set(1,1,4);R.setPixelRatio(1);R.setSize(860,860,false);const fog=cena.fog;cena.fog=null;const feito={};
 for(const a of alvos){const n='extintor';if(!feito[n]){const o=extF,u=o.userData;o.visible=true;o.position.set(0,-.02,0);o.scale.setScalar(1);u.pose.rotation.set(u.p0[0]+.06,u.p0[1]-.12,u.p0[2]);tempo.value=2;R.render(cena,c2);feito[n]=tela.toDataURL('image/webp',.9);o.visible=false}
  const im=new Image;im.alt='';im.className='recorte';im.src=feito[n];a.prepend(im)}
 cena.fog=fog;brasa.intensity=li;vis.forEach(o=>o.visible=true)}

/* ---------- partida ---------- */
mede();C.quadro=quadro;C.mede=mede;
const pronto=()=>document.documentElement.classList.add('com3d');
const roda1=f=>{const x=f.shift();x&&x()};
C.montaTudo=()=>{while(filaLogo.length)roda1(filaLogo);while(filaResto.length)roda1(filaResto)};
if(C.calmo){fonte.then(()=>{filaResto.length=0;while(filaLogo.length)roda1(filaLogo);extF=faz('extintor');cena.add(extF);retratos();mede();
  for(let i=0;i<110;i++)FOGO?.passo(1/60);quadro(2,0,1);new ResizeObserver(()=>quadro(2,0,1)).observe(tela);pronto()})}
else{const temp=()=>performance.now()/1000,t0=temp();
 if(!C.porta)while(filaLogo.length)roda1(filaLogo);
 quadro(t0);pronto();
 let antes=0,soma=0,qtd=0,ultima=t0,temFonte=false;fonte.then(()=>temFonte=true);
 /* aparelho lento: baixa a resolução aos poucos até ficar fluido */
 const mede60=()=>{const a=performance.now(),d=a-antes;antes=a;if(d<200){soma+=d;if(++qtd>=40){if(soma/qtd>22&&nitidez>.65){nitidez=max(.65,nitidez*.8);mede()}soma=qtd=0}}};
 /* monta as peças nos intervalos, sem travar a animação */
 const trabalha=t=>{
  if(filaLogo.length){if(!C.porta){while(filaLogo.length)roda1(filaLogo);return}
   if((temFonte||t-t0>2)&&t-t0>.35&&t-ultima>.07){roda1(filaLogo);ultima=t}return}
  if(!filaResto.length)return;
  const pressa=scrollY>innerHeight*.35,calma=C.porta||t-tE>2.3;
  if(pressa||(calma&&t-ultima>.09)){roda1(filaResto);ultima=t}};
 const laco=()=>{if(!C.parado&&!document.hidden){const y=scrollY,sx=sec;trabalha(temp());
   /* só desenha quando há algo 3D na tela */
   const perto=(k)=>{const s=sx[k];return y+vh*1.1>s.y&&y-vh*.1<s.y+s.h};if(perto('hero')||perto('trein')||perto('sobre')||perto('contato')){mede60();quadro(temp());C.limpo=false}else if(!C.limpo){R.clear();C.limpo=true}}
  requestAnimationFrame(laco)};requestAnimationFrame(laco)}
tela.addEventListener('webglcontextlost',e=>{e.preventDefault();document.documentElement.classList.remove('com3d')});
