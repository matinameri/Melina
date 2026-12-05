/* Tahsini 3D cosmetics background.
   Needs three.js r128 loaded first. Creates its own fixed full-screen <canvas> behind your page,
   or uses <canvas id="tahsini-bg"> if you add one. Objects tumble slowly in every direction,
   follow the mouse a little, turn with scroll, and anything close to the camera is softly blurred. */
(function(){
const T=THREE,TAU=Math.PI*2,V2=(x,y)=>new T.Vector2(x,y);
const col=h=>new T.Color(h).convertSRGBToLinear();
const M=(c,r,m,x)=>new T.MeshStandardMaterial(Object.assign({color:col(c),roughness:r,metalness:m,envMapIntensity:1.6},x||{}));
const lac=c=>new T.MeshPhysicalMaterial({color:col(c),roughness:.14,metalness:.15,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.8});
const chrome=()=>M(0xe3e5ec,.07,1,{envMapIntensity:2.2});
const cyl=(rb,rt,h,y,m,seg)=>{const o=new T.Mesh(new T.CylinderGeometry(rt,rb,h,seg||64),m);o.position.y=y;return o;};
const ring=(r,t,y,m)=>{const o=new T.Mesh(new T.TorusGeometry(r,t,16,128),m);o.rotation.x=Math.PI/2;o.position.y=y;return o;};

function bullet(r,h){const g=new T.CylinderGeometry(r,r,h,64,12),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=Math.pow(Math.max(y/h+.5,0),6);p.setY(i,y+w*(x*.55+.22-.9*(x*x+z*z)));}
  g.computeVertexNormals();return g;}
function powderTex(base){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
  g.fillStyle=base;g.fillRect(0,0,512,512);
  for(let i=0;i<9000;i++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.07)':'rgba(120,30,50,.09)';g.fillRect(Math.random()*512,Math.random()*512,2,2);}
  const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t;}
function env(r){const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#ffffff');gr.addColorStop(.5,'#cfc7d6');gr.addColorStop(1,'#4a4152');
  g.fillStyle=gr;g.fillRect(0,0,1024,512);g.shadowColor='#fff';g.shadowBlur=40;g.fillStyle='#fff';
  [[90,90,70,300],[330,70,40,320],[560,100,120,280],[820,80,50,300],[960,120,40,260]].forEach(b=>g.fillRect(b[0],b[1],b[2],b[3]));
  g.shadowBlur=0;g.fillStyle='#17121c';g.fillRect(200,150,26,220);g.fillRect(700,140,30,230);
  const t=new T.CanvasTexture(c);t.mapping=T.EquirectangularReflectionMapping;t.encoding=T.sRGBEncoding;
  const p=new T.PMREMGenerator(r),e=p.fromEquirectangular(t).texture;t.dispose();p.dispose();return e;}

/* ---------- the objects ---------- */
function compact(){const g=new T.Group(),black=lac(0x17111d),ch=chrome();
  g.add(cyl(1.25,1.25,.34,.17,black,96));g.add(ring(1.25,.035,.34,ch));g.add(cyl(1.08,1.08,.05,.345,ch,96));
  const pt=powderTex('#e5505b'),pan=cyl(1,1,.1,.375,new T.MeshStandardMaterial({color:0xffffff,map:pt,bumpMap:pt,bumpScale:.8,roughness:.8,envMapIntensity:.35}),96);g.add(pan);
  const lid=new T.Group();lid.position.set(0,.34,-1.2);lid.rotation.x=-1.8;
  const lb=cyl(1.25,1.25,.22,.11,black,96);lb.position.z=1.2;lid.add(lb);
  const mir=cyl(1.1,1.1,.02,-.01,M(0x9a95a0,.12,1,{envMapIntensity:1.6}),96);mir.position.z=1.2;lid.add(mir);
  [.22,0].forEach(y=>{const t=ring(1.25,.03,y,ch);t.position.z=1.2;lid.add(t);});
  g.add(lid);const h=cyl(.07,.07,.6,.36,ch,24);h.rotation.z=Math.PI/2;h.position.z=-1.22;g.add(h);return g;}
function lipstick(){const g=new T.Group(),black=lac(0x15101a),ch=chrome();
  g.add(cyl(.48,.48,1.05,.525,black));g.add(cyl(.49,.49,.07,.035,ch));g.add(cyl(.49,.49,.09,1.0,ch));
  g.add(cyl(.4,.4,.5,1.3,ch));g.add(cyl(.42,.42,.04,1.57,ch));g.add(cyl(.34,.34,.35,1.72,ch));
  const b=new T.Mesh(bullet(.31,1.0),new T.MeshPhysicalMaterial({color:col(0xa3122b),emissive:col(0x5a0010),emissiveIntensity:.18,roughness:.22,clearcoat:.8,clearcoatRoughness:.08,envMapIntensity:1.4}));
  b.position.y=2.3;g.add(b);g.position.y=0;return g;}
function pencil(){const g=new T.Group(),ch=chrome();
  g.add(cyl(.055,.055,2.6,0,lac(0x14101a),24));g.add(cyl(.058,.058,.12,.85,ch,24));
  const w=new T.Mesh(new T.ConeGeometry(.055,.24,24),M(0xc99a62,.6,0));w.position.y=1.42;g.add(w);
  const l=new T.Mesh(new T.ConeGeometry(.022,.1,16),M(0xa3122b,.4,0));l.position.y=1.59;g.add(l);return g;}
function brush(){const g=new T.Group(),ch=chrome();
  g.add(cyl(.04,.05,2.2,0,lac(0x14101a),24));g.add(cyl(.075,.075,.5,1.35,ch,32));
  const tuft=new T.Mesh(new T.LatheGeometry([[0,0],[.07,.02],[.14,.2],[.15,.45],[.09,.7],[0,.82]].map(p=>V2(p[0],p[1])),32),M(0xe8cdbf,.9,0));
  tuft.position.y=1.58;g.add(tuft);return g;}
function cap(){const g=new T.Group(),ch=chrome();
  g.add(cyl(.5,.5,1.8,0,lac(0x120e17),48));g.add(ring(.5,.035,-.88,ch));g.add(ring(.51,.03,.7,ch));return g;}

/* ---------- renderer, scene, soft depth-of-field ---------- */
let canvas=document.getElementById('tahsini-bg');
if(!canvas){canvas=document.createElement('canvas');canvas.id='tahsini-bg';document.body.insertBefore(canvas,document.body.firstChild);}
canvas.classList.add('tahsini-bg');
canvas.setAttribute('aria-hidden','true');
Object.assign(canvas.style,{position:'fixed',inset:'0',width:'100%',height:'100%',zIndex:'0',pointerEvents:'none',display:'block'});
const r=new T.WebGLRenderer({canvas,antialias:false});
const scene=new T.Scene();scene.background=col(0x140f19);scene.environment=env(r);
const cam=new T.PerspectiveCamera(32,1,5,45);
const L1=new T.DirectionalLight(0xffffff,.8);L1.position.set(4,6,6);scene.add(L1);
const L2=new T.DirectionalLight(0xff9fb4,.7);L2.position.set(-6,2,-4);scene.add(L2);

const rig=new T.Group(),world=new T.Group();rig.add(world);scene.add(rig);
const items=[];
function put(o,pos,rot,s,spin){o.position.set(pos[0],pos[1],pos[2]);o.rotation.set(rot[0],rot[1],rot[2]);o.scale.setScalar(s);
  const h=new T.Group();h.add(o);world.add(h);items.push({o:h,w:spin});return h;}
// positions are in a loose cloud around the middle; some pass close to the camera and blur softly
const c1=compact();c1.rotation.set(.9,0,0);
put(c1,[0,-.3,0],[.9,0,0],1.05,[.05,.08,.03]);
put(lipstick(),[3.5,-1.4,1.8],[.3,0,-.6],.95,[.09,.12,.06]);
put(pencil(),[-4.3,-.3,-.4],[0,0,.55],1.1,[.08,.06,.1]);
put(brush(),[-.9,2.4,-1.8],[0,0,-.6],1.1,[.06,.1,.05]);
put(cap(),[1.3,3.3,.4],[.2,.3,-.5],1,[.1,.05,.08]);

const post=new T.Scene(),postCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
const mat=new T.ShaderMaterial({
  uniforms:{tColor:{value:null},tDepth:{value:null},res:{value:new T.Vector2(1,1)},near:{value:cam.near},far:{value:cam.far},
    focus:{value:15},aperture:{value:2.2},maxBlur:{value:10}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D tColor,tDepth;uniform vec2 res;uniform float near,far,focus,aperture,maxBlur;varying vec2 vUv;
  float lin(float d){float z=d*2.-1.;return (2.*near*far)/(far+near-z*(far-near));}
  void main(){
    float d=texture2D(tDepth,vUv).x,L=lin(d),diff=focus-L,s=res.y/900.;
    float coc=diff>0.?diff*aperture:min(-diff,4.)*aperture*.3;   // near things blur, far things barely
    if(d>.999)coc=0.;
    coc=clamp(coc*s,1.,maxBlur*s);
    vec4 sum=texture2D(tColor,vUv);float w=1.;
    for(int i=1;i<=24;i++){float a=float(i)*2.39996,rad=sqrt(float(i)/24.)*coc;
      sum+=texture2D(tColor,vUv+vec2(cos(a),sin(a))*rad/res);w+=1.;}
    vec3 c=sum.rgb/w;
    float v=smoothstep(1.2,.3,length((vUv-.5)*vec2(1.25,1.)));
    c*=mix(.5,1.,v);
    gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}`
});
post.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));
let rt=null;
function resize(){
  const dpr=Math.min(window.devicePixelRatio||1,1.5),w=innerWidth,h=innerHeight;
  r.setPixelRatio(dpr);r.setSize(w,h,false);cam.aspect=w/h;
  cam.position.set(0,0,15*Math.max(1,1.15/cam.aspect));cam.lookAt(0,0,0);cam.updateProjectionMatrix();
  const bw=Math.round(w*dpr*1.25),bh=Math.round(h*dpr*1.25);
  if(rt){rt.dispose();if(rt.depthTexture)rt.depthTexture.dispose();}
  rt=new T.WebGLRenderTarget(bw,bh,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,depthBuffer:true,depthTexture:new T.DepthTexture(bw,bh)});
  mat.uniforms.tColor.value=rt.texture;mat.uniforms.tDepth.value=rt.depthTexture;mat.uniforms.res.value.set(bw,bh);
  mat.uniforms.focus.value=cam.position.z;
}
addEventListener('resize',resize);resize();

/* ---------- motion: tumble on every axis + mouse + scroll ---------- */
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,k=still?0:1;
let mx=0,my=0,tx=0,ty=0,last=performance.now();
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;});
(function loop(now){requestAnimationFrame(loop);if(document.hidden)return;
  const dt=Math.min((now-last)/1000,.05);last=now;
  world.rotation.x+=.09*dt*k;world.rotation.y+=.17*dt*k;world.rotation.z+=.05*dt*k;
  items.forEach(i=>{i.o.rotation.x+=i.w[0]*dt*k;i.o.rotation.y+=i.w[1]*dt*k;i.o.rotation.z+=i.w[2]*dt*k;});
  tx+=(my*.3-tx)*.05;ty+=(mx*.4-ty)*.05;
  rig.rotation.x=tx;rig.rotation.y=ty+(scrollY||0)*.0012*k;
  r.setRenderTarget(rt);r.render(scene,cam);r.setRenderTarget(null);r.render(post,postCam);
})(performance.now());
})();
