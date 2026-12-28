// The living blueprint: composites the rendered layers of the house by how far each part is built.
// Layers: day, night, raw masonry, scaffold, light lines, plus an id map and the drawn lines.
export class House{
  constructor(canvas,dir,meta,opt){Object.assign(this,{cv:canvas,dir,meta,opt});this.v=new Float32Array(32);this.t=new Float32Array(32);this.lus=new Float32Array(32);this.lusT=new Float32Array(32);this.env=0;this.envT=0;this.day=0;this.dayT=0;this.hot=-1;this.cam={x:.5,y:.5,z:1};this.camT={x:.5,y:.5,z:1};this.ready=0;this.onframe=()=>{};this.fade={mid:0,fin:0};
    const gl=this.gl=canvas.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:!!opt.keep});if(!gl)throw Error('no webgl2');this.init()}
  init(){const gl=this.gl,sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
    const p=this.p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);
    this.u=n=>gl.getUniformLocation(p,n);this.loc={};for(const n of['view','paper','ink','gold','hzD','hzN','hz','env','day','hot','px','tm','fade','great','gl'])this.loc[n]=this.u(n);
    ['tDay','tNight','tRaw','tScaf','tLus','tIds','tLines','tP'].forEach((n,i)=>{gl.uniform1i(this.u(n),i);gl.activeTexture(gl.TEXTURE0+i);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))});
    const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);gl.uniform3fv(this.loc.paper,hex(this.opt.paper));gl.uniform3fv(this.loc.ink,hex(this.opt.ink));gl.uniform3fv(this.loc.gold,hex(this.opt.gold));gl.uniform2fv(this.loc.hz,this.opt.hz||[.18,0]);gl.uniform3fv(this.loc.hzD,this.meta.haze.day.map(x=>x/255));gl.uniform3fv(this.loc.hzN,this.meta.haze.night.map(x=>x/255));
    const g=this.meta.p[13]?.c||[.5,.1];gl.uniform2fv(this.loc.great,g)}
  async load(progress){const gl=this.gl,order=[['ids.png',5,1],['lines.webp',6,0],['night.webp',1,0],['raw.webp',2,0],['scaf.webp',3,0],['day.webp',0,0],['lus.webp',4,0]];let n=0;
    const put=(bm,i,near)=>{gl.activeTexture(gl.TEXTURE0+i);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bm);
      if(near){gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST)}else{gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
      for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE)};
    await Promise.all(order.map(async([f,i,near])=>{const r=await fetch((i>4&&this.opt.sharp||this.dir)+f);if(!r.ok)throw Error(f);const bm=await createImageBitmap(await r.blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});put(bm,i,near);
      if(i==5){const c=document.createElement('canvas');c.width=640;c.height=360;const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingEnabled=false;x.drawImage(bm,0,0,640,360);this.pick=x.getImageData(0,0,640,360).data}
      if(i==6)this.has=1;if(i==1||i==2||i==3)this.fade.mid+=1/3;if(i==0)this.fade.fin=1;progress?.(++n/order.length);this.kick()}));this.ready=1;this.kick()}
  idAt(u,v){if(!this.pick||u<0||v<0||u>=1||v>=1)return 0;return this.pick[((v*360|0)*640+(u*640|0))*4]}
  // image space (0..1) to screen pixels and back
  base(){const w=this.cv.clientWidth,h=this.cv.clientHeight,s=Math.max(w/16,h/9)*this.cam.z;return{w,h,W:s*16,H:s*9}}
  home(){const w=this.cv.clientWidth,h=this.cv.clientHeight,fit=w/.6/(h*16/9);if(w/16<h/9&&fit<1)return{x:.455,y:.5,z:fit};const t=this.opt.top||0,b=this.opt.bottom||0;const z=w/16>h/9?Math.max(.885,(h-b)/(w*9/16)):1,s=Math.max(w/16,h/9)*z,W=s*16,H=s*9,ex=Math.max(0,w/W-1);return{x:.5-(ex>0?ex*.17:0),y:Math.min(.5+Math.max(0,b)/H/2+Math.max(0,(H-(h-b))/H/2-.0)*-.55,.62),z}}
  clamp(c){const w=this.cv.clientWidth,h=this.cv.clientHeight,s=Math.max(w/16,h/9)*c.z,a=w/(s*16)/2,b=h/(s*9)/2,px=(this.pad||0)/(s*16),m=.075,bt=(this.opt.bottom||0)/(s*9);const f=(v,lo,hi)=>lo>hi?(lo+hi)/2:Math.min(hi,Math.max(lo,v));c.x=f(c.x,a-m-px*(this.opt.rtl?1:0),1-a+.045+px*(this.opt.rtl?0:1));c.y=b>.5&&!this.padY?1-b+bt:f(c.y,b-.06,1-b+bt+(this.padY||0));return c}
  toScreen(u,v){const b=this.base();return[(u-this.cam.x)*b.W+b.w/2,(v-this.cam.y)*b.H+b.h/2]}
  toImage(x,y){const b=this.base();return[(x-b.w/2)/b.W+this.cam.x,(y-b.h/2)/b.H+this.cam.y]}
  look(x,y,z,now){this.camT=this.clamp({x,y,z:Math.min(5,Math.max(this.home().z,z))});if(now)this.cam={...this.camT};this.kick()}
  jump(){this.v.set(this.t);this.lus.set(this.lusT);this.env=this.envT;this.day=this.dayT;this.cam={...this.camT};this.kick()}
  kick(){if(!this.raf&&!this.stopped)this.raf=requestAnimationFrame(t=>{this.raf=0;this.frame(t)})}
  frame(now){const dt=Math.min(.05,(now-(this.last||now))/1000)||.016;this.last=now;let mv=0;const still=this.opt.still,step=(a,b,r)=>{if(still)return b;const d=b-a;if(Math.abs(d)<.0008)return b;mv=1;return a+Math.sign(d)*Math.min(Math.abs(d),r*dt+Math.abs(d)*dt*1.6)};
    for(let i=0;i<32;i++){this.v[i]=step(this.v[i],this.t[i],this.rate||.16);this.lus[i]=step(this.lus[i],this.lusT[i],.7)}
    this.env=step(this.env,this.envT,.2);this.day=step(this.day,this.dayT,.12);const k=still?1:1-Math.exp(-dt*5);for(const a of['x','y','z']){const d=this.camT[a]-this.cam[a];if(Math.abs(d)>.0004){this.cam[a]+=d*k;mv=1}else this.cam[a]=this.camT[a]}
    this.draw(now/1000);this.onframe();if(mv)this.kick();else this.last=0}
  draw(tm=0){const gl=this.gl,d=Math.min(this.opt.dpr||devicePixelRatio||1,2),w=Math.round(this.cv.clientWidth*d),h=Math.round(this.cv.clientHeight*d);if(!w||!h||!this.has)return;if(this.cv.width!=w||this.cv.height!=h){this.cv.width=w;this.cv.height=h}
    gl.viewport(0,0,w,h);const b=this.base(),P=new Uint8Array(128);for(let i=0;i<32;i++){P[i*4]=Math.round(this.v[i]*255);P[i*4+1]=Math.round(this.lus[i]*255);P[i*4+2]=Math.abs(this.v[i]-this.t[i])>.002?255:0;P[i*4+3]=255}
    gl.activeTexture(gl.TEXTURE7);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,32,1,0,gl.RGBA,gl.UNSIGNED_BYTE,P);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
    const L=this.loc;gl.uniform4f(L.view,this.cam.x-b.w/b.W/2,this.cam.y-b.h/b.H/2,b.w/b.W,b.h/b.H);gl.uniform1f(L.env,this.env);gl.uniform1f(L.day,this.day);gl.uniform1i(L.hot,this.hot);gl.uniform1f(L.px,b.W*d);gl.uniform1f(L.tm,tm);gl.uniform2f(L.fade,this.fade.mid>.99?1:0,this.fade.fin);gl.drawArrays(gl.TRIANGLES,0,3)}
}
const VS=`#version 300 es
out vec2 q;void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);q=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0,1);}`;
const FS=`#version 300 es
precision highp float;in vec2 q;out vec4 o;
uniform sampler2D tDay,tNight,tRaw,tScaf,tLus,tIds,tLines,tP;
uniform vec4 view;uniform vec3 paper,ink,gold,hzD,hzN;uniform vec2 hz;uniform float env,day,px,tm;uniform int hot;uniform vec2 fade,great;
float wipe(float s,float h){return smoothstep(h-.05,h+.03,s*1.09-.05);}
float edge(float s,float h){float d=(s*1.09-.05-h)/.03;return exp(-d*d)*step(.002,s)*step(s,.998);}
float n2(vec2 p){return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453);}
vec4 tx(sampler2D s,vec2 c){return textureLod(s,c,max(0.,log2(float(textureSize(s,0).x)/px)));}
vec3 shade(vec2 uv){
 vec2 c=clamp(vec2(uv.x<.11?.11*(uv.x+.08)/.19:uv.x>.955?.955+(uv.x-.955)*.5:uv.x,uv.y),0.,1.);
 vec4 I=texture(tIds,c);int id=int(I.r*255.+.5),sid=int(I.g*255.+.5);float h=I.b;
 vec3 L=tx(tLines,c).rgb;vec4 P=texelFetch(tP,ivec2(id,0),0);vec4 Q=texelFetch(tP,ivec2(sid,0),0);
 // blueprint paper with its grid
 vec2 g=uv*vec2(16.,9.);vec2 a1=abs(fract(g*2.)-.5),a2=abs(fract(g*.5)-.5);float w=32./px;
 float grid=smoothstep(.5-w*1.4,.5,max(a1.x,a1.y))*.045+smoothstep(.5-w*.4,.5,max(a2.x,a2.y))*.07;
 vec3 bp=paper*(1.13-.42*length((uv-vec2(.5,.42))*vec2(1.,.8)))+(n2(uv*px*.5)-.5)*.012;
 bp=mix(bp,ink,grid);float ln=L.r;bool ctx=id==0||id==16;
 float hv=(id==hot&&!ctx)?1.:0.;
 vec3 blue=mix(bp,ink,clamp(ln*(ctx?.62:.96)*(1.+.35*hv),0.,1.));blue=mix(blue,gold,hv*.16);
 // sky, from before dawn to morning
 float y=clamp((uv.y+hz.y)/hz.x,0.,1.);
 vec3 ns=mix(vec3(.035,.085,.18),hzN,pow(y,1.6)),ds=mix(vec3(.33,.55,.72),hzD,pow(y,1.25));
 float dawn=exp(-pow((day-.5)/.27,2.)),gy=uv.y<.19?pow(clamp(uv.y/.19,0.,1.),2.2):exp(-(uv.y-.19)*9.);vec3 rose=vec3(.30,.12,.03)*dawn*gy*(1.-.35*day);
 vec3 sky=mix(ns,ds,smoothstep(.12,.95,day));sky+=sky*vec3(.20,.05,-.06)*dawn+rose;
 vec3 dy=tx(tDay,c).rgb,nt=tx(tNight,c).rgb;float D=smoothstep(.12,.95,day);
 vec3 fin=mix(nt,dy,D*fade.y);fin+=fin*vec3(.20,.05,-.06)*dawn;
 vec3 dim=mix(vec3(.24,.32,.48),vec3(1.),D)+vec3(.16,.05,0.)*dawn;
 vec3 raw=tx(tRaw,c).rgb*dim;
 vec3 col=blue;
 if(ctx){float r=length((uv-vec2(.5,.45))*vec2(1.,.62));float e=smoothstep(r-.10,r+.10,env*1.02)*fade.x;vec3 p=id==0?sky:fin+rose;p=mix(sky,p,L.g);
   // unbuilt surroundings stay a little drawn, so paper and world meet softly
   col=mix(blue,p,e);}
 else{float v=P.r,s2=(v-.25)/.37,s3=(v-.62)/.38;float b2=wipe(s2,h)*fade.x,b3=wipe(s3,h)*fade.x;
   vec3 rw=mix(raw,ink,ln*.10);col=mix(col,rw,b2);col=mix(col,fin,b3);
   if(id==1){float e=smoothstep(0.,1.,v)*fade.x;col=mix(blue,fin+rose,e);}
   if(id==13&&b3>0.){float k=sin(uv.x*190.+uv.y*130.+day*6.)*.5+.5;col+=(.5+.5*cos(6.283*(vec3(0.,.33,.67)+k+uv.y*18.))-.5)*.10*b3;}
   float lv=P.b;col+=gold*(edge(s2,h)+edge(s3,h))*.55*lv;
   col+=tx(tLus,c).rgb*P.g*mix(1.25,.95,D);
   col=mix(col,vec3(1.),hv*b2*.13);}
 // scaffold climbs first and comes down last
 float sv=Q.r,sh=I.b;if(L.b>.02&&sid!=0&&sid!=1){float up=wipe(sv/.25,1.-clamp((uv.y-.05)/.75,0.,1.)*.98);float off=1.-smoothstep(.93,.995,sv);vec3 sc=tx(tScaf,c).rgb*dim;col=mix(col,sc,L.b*up*off*step(.004,sv)*fade.x);}
 // the great light
 float gv=texelFetch(tP,ivec2(13,0),0).r;vec2 gd=(uv-great)*vec2(1.,.5625);float gr=length(gd);col+=gold*gv*fade.x*(exp(-gr*gr*900.)*.30+exp(-gr*13.)*.17)*(1.35-.75*D);
 return col;
}
// soften the stepped edges where two parts meet
void main(){vec2 uv=view.xy+q*view.zw,e=vec2(.36/px,.64/px);
 float a=texture(tIds,uv+vec2(-e.x,-e.y)*1.4).r,b=texture(tIds,uv+vec2(e.x,-e.y)*1.4).r,c=texture(tIds,uv+vec2(-e.x,e.y)*1.4).r,d=texture(tIds,uv+e*1.4).r;
 if(a==b&&b==c&&c==d)o=vec4(shade(uv),1.);else o=vec4((shade(uv+vec2(-e.x*.6,-e.y))+shade(uv+vec2(e.x,-e.y*.6))+shade(uv+vec2(-e.x,e.y*.6))+shade(uv+vec2(e.x*.6,e.y)))*.25,1.);
}`;
