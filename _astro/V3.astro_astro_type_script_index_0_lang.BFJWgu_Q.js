import{t as e}from"./bored.D8gVDBXx.js";var t=matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
// 0..1, smooth, four octaves.
float fbm(vec2 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * snoise(p); p = p * 2.03 + 17.0; a *= 0.5; }
  return s * 0.5 + 0.5;
}
`,r=`attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }`,i=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
`;function a(e,t,n=2){let a=null;try{a=e.getContext(`webgl`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,powerPreference:`low-power`})}catch{}if(!a)return null;let o=(e,t)=>{let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),a.getShaderParameter(n,a.COMPILE_STATUS)?n:(console.warn(a.getShaderInfoLog(n)),null)},s=o(a.VERTEX_SHADER,r),c=o(a.FRAGMENT_SHADER,i+t);if(!s||!c)return null;let l=a.createProgram();if(a.attachShader(l,s),a.attachShader(l,c),a.linkProgram(l),!a.getProgramParameter(l,a.LINK_STATUS))return console.warn(a.getProgramInfoLog(l)),null;a.useProgram(l);let u=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,u),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW);let d=a.getAttribLocation(l,`p`);a.enableVertexAttribArray(d),a.vertexAttribPointer(d,2,a.FLOAT,!1,0,0);let f=new Map,p=e=>(f.has(e)||f.set(e,a.getUniformLocation(l,e)),f.get(e)),m=()=>{let t=Math.min(n,Math.min(2,devicePixelRatio||1)),r=Math.max(1,Math.round(e.clientWidth*t)),i=Math.max(1,Math.round(e.clientHeight*t));return e.width===r&&e.height===i?!1:(e.width=r,e.height=i,a.viewport(0,0,r,i),a.uniform2f(p(`u_res`),r,i),!0)};return m(),e.classList.add(`gl`),{gl:a,u:p,resize:m,render:()=>a.drawArrays(a.TRIANGLES,0,3)}}function o(e,n,r,i=()=>!1,a=0,o=()=>!0){let s=a,c=0,l=0,u=!1,d=e=>{l=0;let a=c?Math.min(.1,(e-c)/1e3):0;c=e,s+=a,r(s,a),n.render(),!t&&(u&&o()||i())?l=requestAnimationFrame(d):c=0},f=()=>{l||=requestAnimationFrame(d)};return new ResizeObserver(()=>{n.resize()&&f()}).observe(e),new IntersectionObserver(([e])=>{u=e.isIntersecting,u&&f()}).observe(e),f(),{kick:f,setVisible:e=>{u=e,e&&f()}}}var s=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16));function c([e,t,n]){e/=255,t/=255,n/=255;let r=Math.max(e,t,n),i=Math.min(e,t,n),a=(r+i)/2,o=r-i;if(o<.03)return[e*255,t*255,n*255];let s=o/(1-Math.abs(2*a-1)),c=r===e?(t-n)/o%6:r===t?(n-e)/o+2:(e-t)/o+4;c=(c*60+360)%360;let l=Math.min(.86,.56+s*.55),u=Math.min(.7,Math.max(.44,.56+(a-.5)*.5)),d=(1-Math.abs(2*u-1))*l,f=d*(1-Math.abs(c/60%2-1)),p=u-d/2,[m,h,g]=c<60?[d,f,0]:c<120?[f,d,0]:c<180?[0,d,f]:c<240?[0,f,d]:c<300?[f,0,d]:[d,0,f];return[(m+p)*255,(h+p)*255,(g+p)*255]}function l(e){let t=e.filter(e=>e.w>1),n=t.length>=6?t:e;if(!n.length)return null;let r=n.reduce((e,t)=>e+t.w,0),i=new Uint8ClampedArray(768),a=[],o=0;for(let e of n)a.push({p:(o+e.w/2)/r,c:e.raw?s(e.hex):c(s(e.hex))}),o+=e.w;for(let e=0;e<256;e++){let t=e/255,n=a.findIndex(e=>e.p>=t);n<=0&&(n=n===0?0:a.length-1);let r=a[Math.max(0,n-1)],o=a[n],s=o.p===r.p?0:Math.min(1,Math.max(0,(t-r.p)/(o.p-r.p)));for(let t=0;t<3;t++)i[e*3+t]=r.c[t]+(o.c[t]-r.c[t])*s}return i}function u(e,t,n=0,r=!1){let i=l(t);if(!i)return;let a=i,o=i,s=1,c=0;e.width=96,e.height=80;let u=e.getContext(`2d`),d=u.createImageData(96,80),f=matchMedia(`(prefers-reduced-motion: reduce)`).matches,p=!0,m=0,h=0,g=0,_=0,v=1,y=1,b=n*40,x=0;function S(e){let t=d.data,r=Math.sin(e*.04+n*6)*.3+n+g;for(let n=0;n<80;n++){let i=n/79;for(let c=0;c<96;c++){let l=c/95,u=(l-.5)*g*.6*i+Math.sin(i*3.1+e*.45+l*2.2)*.045*(.4+i)+Math.sin(i*9.5-e*.7+l*5)*.012*i,d=.5+(l-.5)*.7+u+r;d=Math.abs((d%2+2)%2),d>1&&(d=2-d);let f=Math.round(d*255)*3,p=s<1?o[f]+(a[f]-o[f])*s:a[f],m=s<1?o[f+1]+(a[f+1]-o[f+1])*s:a[f+1],h=s<1?o[f+2]+(a[f+2]-o[f+2])*s:a[f+2],_=(1-i)**3*.28,v=(n*96+c)*4;t[v]=p+(250-p)*_,t[v+1]=m+(248-m)*_,t[v+2]=h+(244-h)*_,t[v+3]=255}}u.putImageData(d,0,0)}let C=e=>{if(m=0,e-h>33){let t=x?Math.min(.1,(e-x)/1e3):0;x=e,h=e,v+=(y-v)*.08,g+=(_-g)*.08,s<1&&(s=Math.min(1,(e-c)/650)),b+=t*v,S(b)}p||s<1||Math.abs(g-_)>.002?m=requestAnimationFrame(C):x=0},w={set(e){let t=l(e);if(!t)return;let n=new Uint8ClampedArray(a.length);for(let e=0;e<n.length;e++)n[e]=s<1?o[e]+(a[e]-o[e])*s:a[e];o=n,a=t,f?(s=1,S(b)):(s=0,c=performance.now(),T())}};if(S(n*40),f)return w;let T=()=>{m||=requestAnimationFrame(C)},E=e.closest(`.art, .photo, .hero-glow`)??e.parentElement;if(matchMedia(`(hover: hover)`).matches&&(E.addEventListener(`pointermove`,e=>{let t=E.getBoundingClientRect();_=((e.clientX-t.left)/t.width-.5)*.35,y=3.2,T()}),E.addEventListener(`pointerleave`,()=>{_=0,y=1,T()})),r){p=!1;let e=()=>{p=!0,T()},t=()=>{p=!1};return E.addEventListener(`pointerenter`,e),E.addEventListener(`pointerleave`,t),E.addEventListener(`focus`,e),E.addEventListener(`blur`,t),w}return new IntersectionObserver(([e])=>{p=e.isIntersecting,p&&T()}).observe(e),w}var d=n+`
uniform vec2 u_res;
uniform float u_time, u_pan, u_lean, u_mix;
uniform sampler2D u_from, u_to;
void main() {
  vec2 fc = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
  float u = fc.x / u_res.x, v = fc.y / u_res.y, t = u_time;
  float sway = (u - 0.5) * u_lean * 0.6 * v
    + sin(v * 3.1 + t * 0.45 + u * 2.2) * 0.045 * (0.4 + v)
    + sin(v * 9.5 - t * 0.7 + u * 5.0) * 0.012 * v
    + snoise(vec2(u * 2.4 + t * 0.03, v * 1.6 - t * 0.12)) * 0.035 * (0.3 + v);
  float s = 0.5 + (u - 0.5) * 0.7 + sway + u_pan;
  s = abs(mod(s, 2.0)); if (s > 1.0) s = 2.0 - s;
  vec2 at = vec2(s * (255.0 / 256.0) + 0.5 / 256.0, 0.5);
  vec3 col = mix(texture2D(u_from, at).rgb, texture2D(u_to, at).rgb, u_mix);
  // A little paler at the very top, like light coming through.
  col = mix(col, vec3(0.98, 0.973, 0.957), pow(1.0 - v, 3.0) * 0.28);
  col += (hash(fc + floor(t * 12.0)) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}`;function f(e,n,r=0,i=!1){let s=l(n);if(!s)return;let c=a(e,d,.75);if(!c)return u(e,n,r,i);let{gl:f,u:p}=c,m=(e,t)=>{let n=f.createTexture();return f.activeTexture(f.TEXTURE0+e),f.bindTexture(f.TEXTURE_2D,n),f.pixelStorei(f.UNPACK_ALIGNMENT,1),f.texImage2D(f.TEXTURE_2D,0,f.RGB,256,1,0,f.RGB,f.UNSIGNED_BYTE,new Uint8Array(t)),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MIN_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_MAG_FILTER,f.LINEAR),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_S,f.CLAMP_TO_EDGE),f.texParameteri(f.TEXTURE_2D,f.TEXTURE_WRAP_T,f.CLAMP_TO_EDGE),n},h=(e,t,n)=>{f.activeTexture(f.TEXTURE0+e),f.bindTexture(f.TEXTURE_2D,t),f.texImage2D(f.TEXTURE_2D,0,f.RGB,256,1,0,f.RGB,f.UNSIGNED_BYTE,new Uint8Array(n))},g=s,_=s,v=1,y=0,b=m(0,g),x=m(1,_);f.uniform1i(p(`u_from`),0),f.uniform1i(p(`u_to`),1);let S=0,C=0,w=1,T=1,E=r*40,D=!i,O=o(e,c,(e,t)=>{let n=Math.min(1,t*2.4);w+=(T-w)*n,S+=(C-S)*n,v<1&&(v=Math.min(1,(performance.now()-y)/650)),E+=t*w,f.uniform1f(p(`u_time`),E),f.uniform1f(p(`u_pan`),Math.sin(E*.04+r*6)*.3+r+S),f.uniform1f(p(`u_lean`),S),f.uniform1f(p(`u_mix`),v)},()=>v<1||Math.abs(S-C)>.002||Math.abs(w-T)>.01,0,()=>D),k={set(e){let n=l(e);if(!n)return;let r=new Uint8ClampedArray(_.length);for(let e=0;e<r.length;e++)r[e]=v<1?g[e]+(_[e]-g[e])*v:_[e];g=r,_=n,h(0,b,g),h(1,x,_),v=+!!t,y=performance.now(),O.kick()}};if(t)return k;let A=e.closest(`.art, .photo, .hero-glow`)??e.parentElement;if(matchMedia(`(hover: hover)`).matches&&(A.addEventListener(`pointermove`,e=>{let t=A.getBoundingClientRect();C=((e.clientX-t.left)/t.width-.5)*.35,T=3.2,O.kick()}),A.addEventListener(`pointerleave`,()=>{C=0,T=1,O.kick()})),i){let e=()=>{D=!0,O.kick()},t=()=>{D=!1};A.addEventListener(`pointerenter`,e),A.addEventListener(`pointerleave`,t),A.addEventListener(`focus`,e),A.addEventListener(`blur`,t)}return k}var p=[[1,0],[1,-1],[0,-1],[-1,0],[-1,1],[0,1]];function m(e){let t=[[0,0]];for(let n=1;t.length<e;n++){let r=p[4][0]*n,i=p[4][1]*n;for(let a=0;a<6&&t.length<e;a++)for(let o=0;o<n&&t.length<e;o++)t.push([r,i]),r+=p[a][0],i+=p[a][1]}return t}function h(e){e.querySelector(`.watch-plane`);let t=[...e.querySelectorAll(`.bubble`)],n=e.querySelector(`.watch-tip`),r=n?.querySelector(`.chip`),i=matchMedia(`(prefers-reduced-motion: reduce)`).matches,a=m(t.length);e.classList.add(`is-live`);let o=0,s=0,c=40,l=88,u=0,d=a.map(()=>({x:0,y:0})),f=0,p=0,h=0,g=0,_=!1,v=0,y=0,b=0,x=0,S=0,C=!1,w=0,T=performance.now();function E(){o=e.clientWidth,s=e.clientHeight,c=Math.max(26,Math.min(54,Math.min(o,s)/9)),l=c*2*1.1,e.style.setProperty(`--r`,`${c}px`),u=0,a.forEach(([e,t],n)=>{d[n].x=l*(e+t/2),d[n].y=Math.sqrt(3)/2*l*t,u=Math.max(u,Math.hypot(d[n].x,d[n].y))}),O()}function D(){let e=Math.max(0,u-Math.min(o,s)*.25),t=Math.hypot(f,p);t>e&&(f*=e/t,p*=e/t,h*=.5,g*=.5)}function O(){let e=o/2,n=s/2,r=o/2*.94,i=s/2*.94;for(let a=0;a<t.length;a++){let o=d[a].x+f,s=d[a].y+p,l=o/r,u=s/i,m=(Math.abs(l)**4+Math.abs(u)**4)**.25,h=Math.max(0,(m-.5)/.55),g=Math.max(0,1-h**1.5),_=1-Math.min(.22,h*.2);o=e+o*_,s=n+s*_;let v=t[a].classList.contains(`is-big`)?1.18:1,y=t[a];g<.04?y.style.visibility=`hidden`:(y.style.visibility=``,y.style.transform=`translate3d(${(o-c).toFixed(1)}px, ${(s-c).toFixed(1)}px, 0) scale(${(g*v).toFixed(3)})`,y.style.zIndex=String(Math.round(g*100)))}}function k(e){if(w=0,!_){if(e>S&&!i){let t=(e-T)/1e3,n=Math.sin(t*.13)*l*1.6,r=Math.cos(t*.09)*l*1.1;f+=(n-f)*.01,p+=(r-p)*.01}else f+=h,p+=g,h*=.93,g*=.93;D()}O(),C&&(w=requestAnimationFrame(k))}let A=()=>{!w&&C&&(w=requestAnimationFrame(k))},j=(e=5e3)=>{S=performance.now()+e};e.addEventListener(`pointerdown`,t=>{t.button===0&&(_=!0,v=0,y=t.clientX,b=t.clientY,x=performance.now(),h=g=0,e.setPointerCapture(t.pointerId),e.classList.add(`is-dragging`),j(1e9))}),e.addEventListener(`pointermove`,e=>{if(!_)return;let t=e.clientX-y,n=e.clientY-b,r=performance.now();f+=t,p+=n,v+=Math.abs(t)+Math.abs(n);let i=Math.max(1,r-x);h=t/i*16,g=n/i*16,y=e.clientX,b=e.clientY,x=r,D(),A()});let M=t=>{if(_){_=!1,e.classList.remove(`is-dragging`),j();try{e.releasePointerCapture(t.pointerId)}catch{}if(v<6){let n=document.elementFromPoint(t.clientX,t.clientY)?.closest(`.bubble`);n&&e.contains(n)&&n.click()}}};e.addEventListener(`pointerup`,M),e.addEventListener(`pointercancel`,M),e.addEventListener(`click`,e=>{e.isTrusted&&e.detail>0&&(e.preventDefault(),e.stopPropagation())},!0),e.addEventListener(`wheel`,e=>{Math.abs(e.deltaX)<=Math.abs(e.deltaY)||(e.preventDefault(),f-=e.deltaX,D(),j(),A())},{passive:!1}),e.addEventListener(`keydown`,e=>{let t=l,n={ArrowLeft:[t,0],ArrowRight:[-t,0],ArrowUp:[0,t],ArrowDown:[0,-t]};n[e.key]&&(e.preventDefault(),h=n[e.key][0]/8,g=n[e.key][1]/8,j(),A())}),n&&r&&(e.addEventListener(`pointerover`,t=>{let i=t.target.closest(`.bubble`);if(!i||_){n.classList.remove(`is-on`);return}r.textContent=i.dataset.label??``;let a=i.getBoundingClientRect(),o=e.getBoundingClientRect();n.style.transform=`translate(${a.left-o.left+a.width/2}px, ${a.top-o.top-10}px)`,n.classList.add(`is-on`)}),e.addEventListener(`pointerleave`,()=>n.classList.remove(`is-on`))),new ResizeObserver(E).observe(e),new IntersectionObserver(([e])=>{C=e.isIntersecting,C&&A()}).observe(e),E()}var g=e=>{let t=parseInt(e.slice(1),16);return[t>>16,t>>8&255,t&255]};function _(e){let n=JSON.parse(e.dataset.pixel).map(g),r=Number(e.dataset.seed??1);e.width=72,e.height=40;let i=e.getContext(`2d`),a=i.createImageData(72,40),o=r*9301+49297,s=Array.from({length:256},()=>(o=(o*9301+49297)%233280)/233280),c=e=>{let t=Math.floor(e),n=e-t,r=n*n*(3-2*n);return s[t&255]+(s[t+1&255]-s[t&255])*r},l=n.find(e=>e[0]>200&&e[1]>190&&e[2]>170&&e[0]-e[2]<45)??n[0],u=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],d=e=>e[0]>225&&e[1]>100&&e[1]<150&&e[2]<90,f=n.filter(e=>!d(e)),p=[...n.filter(d),n.find(e=>e[0]>225&&e[1]<110)??n[4]],m=e=>{let t=(e%1+1)%1*f.length,n=Math.floor(t),r=t-n,i=r*r*(3-2*r);return u(f[n],f[(n+1)%f.length],i)},h=r*13,_=0,v=0,y=!1,b=()=>{let e=a.data,t=.5+.5*Math.sin(h*.55+r*2),n=t*t*(3-2*t);for(let t=0;t<40;t++){let i=t/39;for(let a=0;a<72;a++){let o=(c(t*.5+a*.02+h*1.1)-.5)*6*(.4+i*.8)*(1-n*.6),s=a+o,d=m(c(s*.075+h*.1)*1.4+c(s*.22+40)*.18+r*.13);if(n>.01){let e=m(c(a*.045+c(t*.09+h*.35+50)*2.2+h*.08)*1.4+c(t*.05+20)*.4+r*.13);d=u(d,e,n)}let f=.95+c(s*.45+90)*.08;d=[d[0]*f,d[1]*f,d[2]*f];let g=Math.max(0,1-i/(.32+c(s*.5+7)*.25))**1.4;d=u(d,l,g*.85);let _=Math.min(1,Math.max(0,(i-.7+(c(s*.12+h*.2+3)-.5)*.28)/.22));_>0&&(d=u(d,u(p[0],p[1]??p[0],Math.min(1,Math.max(0,(c(s*.05+11+r*5)-.3)*2.2))),_*.9));let v=(t*72+a)*4;e[v]=d[0],e[v+1]=d[1],e[v+2]=d[2],e[v+3]=255}}i.putImageData(a,0,0)},x=e=>{_=0,e-v>60&&(h+=(e-v>500?.06:(e-v)/1e3)*.8,v=e,b()),y&&(_=requestAnimationFrame(x))};b(),t||new IntersectionObserver(([e])=>{y=e.isIntersecting,y&&!_&&(v=performance.now(),_=requestAnimationFrame(x))}).observe(e)}var v=n+`
uniform vec2 u_res;
uniform float u_time, u_seed, u_nb;
uniform vec3 u_body[8];
uniform vec3 u_base, u_warm0, u_warm1;
float n1(float x, float row) { return clamp(snoise(vec2(x, row)) * 0.62 + 0.5, 0.0, 1.0); }
vec3 pick(float s) {
  s = fract(s) * u_nb;
  float k = floor(s), f = s - k, k2 = mod(k + 1.0, u_nb);
  f = f * f * (3.0 - 2.0 * f);
  vec3 a = u_body[0], b = u_body[0];
  for (int i = 0; i < 8; i++) {
    if (float(i) == k) a = u_body[i];
    if (float(i) == k2) b = u_body[i];
  }
  return mix(a, b, f);
}
vec3 cellColour(vec2 g, vec2 grid, float m) {
  float t = u_time, x = g.x, y = g.y, v = clamp(y / grid.y, 0.0, 1.0);
  // Streaks: each row nudged sideways by a short, sharp wobble.
  float jag = (n1(y * 0.32 + x * 0.015 + t * 0.9, 3.1 + u_seed) - 0.5) * 5.0 * (0.4 + v * 0.8) * (1.0 - m * 0.7);
  float xs = x + jag;
  vec3 c = pick(snoise(vec2(xs * 0.03 + t * 0.06, 7.3 + u_seed)) * 0.62 + n1(xs * 0.09 + 40.0, 1.7) * 0.1 + u_seed * 0.13 + 0.24);
  if (m > 0.01) {
    // Clouds: soft patches, folded over themselves and wandering.
    vec2 q = vec2(x / grid.x * 1.3, v * 0.9);
    vec2 w = vec2(snoise(q + vec2(t * 0.06, u_seed)), snoise(q * 1.3 + vec2(5.2, t * 0.05 + 1.3)));
    float field = snoise(q + w * 0.45 + vec2(0.0, t * 0.035)) * 0.7 + snoise(q * 2.1 + w * 0.3 + 17.0) * 0.18;
    vec3 cloud = pick(field * 0.6 + 0.29 + u_seed * 0.13);
    c = mix(c, cloud, m);
  }
  c *= 0.96 + n1(xs * 0.18 + 90.0, 2.2) * 0.07;
  // The top fades into beige, unevenly; the bottom floods warm in jagged bands.
  float fade = pow(max(0.0, 1.0 - v / (0.32 + n1(xs * 0.5 + 7.0, 4.4) * 0.25)), 1.4);
  c = mix(c, u_base, fade * 0.85);
  float flood = clamp((v - 0.7 + (n1(xs * 0.12 + t * 0.2 + 3.0, 5.5) - 0.5) * 0.28) / 0.22, 0.0, 1.0);
  vec3 warm = mix(u_warm0, u_warm1, clamp((n1(xs * 0.05 + 11.0 + u_seed * 5.0, 6.6) - 0.3) * 2.2, 0.0, 1.0));
  return mix(c, warm, flood * 0.9);
}
void main() {
  vec2 fc = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
  // The pattern is worked out on a 72-wide grid; the visible cells are coarser, 46 across, like the kit's.
  vec2 grid = vec2(72.0, 72.0 * u_res.y / u_res.x), cells = vec2(46.0, 46.0 * u_res.y / u_res.x);
  vec2 g = fc / u_res * cells - 0.5;
  vec2 cell = floor(g), fr = fract(g);
  vec2 f = mix(fr, smoothstep(0.25, 0.75, fr), 0.55);
  vec2 k = grid / cells;
  // Every few seconds the streaks melt into clouds and pull back.
  float wave = 0.5 + 0.5 * sin(u_time * 0.55 + u_seed * 2.0);
  float m = wave * wave * (3.0 - 2.0 * wave);
  vec3 a = cellColour((cell + vec2(0.5, 0.5)) * k, grid, m), b = cellColour((cell + vec2(1.5, 0.5)) * k, grid, m);
  vec3 c = cellColour((cell + vec2(0.5, 1.5)) * k, grid, m), d = cellColour((cell + vec2(1.5, 1.5)) * k, grid, m);
  vec3 col = mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  col += (hash(fc + floor(u_time * 12.0)) - 0.5) * 0.03;
  gl_FragColor = vec4(col, 1.0);
}`;function y(e){let t=a(e,v,1);if(!t)return _(e);let n=JSON.parse(e.dataset.pixel).map(g).map(e=>e.map(e=>e/255)),r=Number(e.dataset.seed??1),i=e=>e[0]>.88&&e[1]>.39&&e[1]<.59&&e[2]<.35,s=n.filter(e=>!i(e)).slice(0,8),c=n.find(e=>e[0]>.78&&e[1]>.75&&e[2]>.67&&e[0]-e[2]<.18)??n[0],l=n.find(i)??n[5],u=n.find(e=>e[0]>.88&&e[1]<.43)??n[4],{gl:d,u:f}=t,p=new Float32Array(24);s.forEach((e,t)=>p.set(e,t*3)),d.uniform3fv(f(`u_body`),p),d.uniform1f(f(`u_nb`),s.length),d.uniform1f(f(`u_seed`),r),d.uniform3fv(f(`u_base`),c),d.uniform3fv(f(`u_warm0`),l),d.uniform3fv(f(`u_warm1`),u),o(e,t,e=>d.uniform1f(f(`u_time`),e*.8),void 0,r*13)}var b=n+`
uniform vec2 u_res, u_ptr;
uniform float u_time, u_hot;
vec3 ramp(float t) {
  vec3 c0 = vec3(0.847, 0.792, 0.718), c1 = vec3(0.788, 0.765, 0.769), c2 = vec3(0.494, 0.639, 0.867);
  vec3 c3 = vec3(0.949, 0.522, 0.247), c4 = vec3(0.953, 0.376, 0.557), c5 = vec3(0.953, 0.439, 0.608);
  if (t < 0.22) return mix(c0, c1, smoothstep(0.0, 0.22, t));
  if (t < 0.42) return mix(c1, c2, smoothstep(0.22, 0.42, t));
  if (t < 0.66) return mix(c2, c3, smoothstep(0.42, 0.66, t));
  if (t < 0.88) return mix(c3, c4, smoothstep(0.66, 0.88, t));
  return mix(c4, c5, smoothstep(0.88, 1.0, t));
}
void main() {
  vec2 fc = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);
  vec2 uv = fc / u_res;
  float t = u_time;
  // Long, slow folds: single octaves only, so the colour stays smooth.
  vec2 q = vec2(uv.x * u_res.x / u_res.y, uv.y);
  float w1 = snoise(q * 0.9 + vec2(t * 0.05, -t * 0.07));
  float w2 = snoise(q * 1.5 + vec2(-t * 0.04, t * 0.05) + w1 * 0.6);
  float y = uv.y + w1 * 0.13 + w2 * 0.05 + sin(uv.x * 2.4 + t * 0.35) * 0.03;
  // The pointer pulls the colour beneath it upward a little.
  vec2 d = (uv - u_ptr) * vec2(u_res.x / u_res.y, 1.0);
  y -= u_hot * 0.16 * exp(-dot(d, d) * 9.0);
  vec3 col = ramp(clamp(y, 0.0, 1.0));
  col += (hash(fc + floor(t * 12.0)) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}`;function x(e){let t=document.createElement(`canvas`);t.setAttribute(`aria-hidden`,`true`),e.prepend(t);let n=a(t,b,1.5);if(!n){t.remove();return}e.classList.add(`is-gl`);let{gl:r,u:i}=n,s=.5,c=.6,l=s,u=c,d=0,f=0;e.addEventListener(`pointermove`,t=>{let n=e.getBoundingClientRect();l=(t.clientX-n.left)/n.width,u=(t.clientY-n.top)/n.height,f=1,p.kick()}),e.addEventListener(`pointerleave`,()=>{f=0,p.kick()});let p=o(t,n,(e,t)=>{let n=Math.min(1,t*6);s+=(l-s)*n,c+=(u-c)*n,d+=(f-d)*Math.min(1,t*3),r.uniform1f(i(`u_time`),e),r.uniform2f(i(`u_ptr`),s,c),r.uniform1f(i(`u_hot`),d)},()=>Math.abs(d-f)>.01,7)}function S(e){let n=[...e.querySelectorAll(`a`)],r=0,i=0,a=0,o=0,s=0,c=0,l=!1,u=!1,d=!0,f=0,p=()=>{r=e.clientWidth,a=Math.max(60,Math.min(96,r*.26)),i=a*1.55,d&&r&&(o=r/2+i/2,d=!1),e.style.setProperty(`--d`,`${a}px`),m()},m=()=>{let t=i*n.length,s=0,c=1/0;n.forEach((e,n)=>{let l=((n*i+o)%t+t)%t-i+i/2,u=(l-r/2)/(r/2),d=Math.min(1.4,Math.abs(u)),f=Math.max(.55,1.18-d*.42),p=Math.max(0,d-.7)/.3;e.style.transform=`translate3d(${(l-a/2).toFixed(1)}px, -50%, 0) scale(${(f*(1+p*.5)).toFixed(3)}, ${f.toFixed(3)})`,e.style.filter=p>.02?`blur(${Math.min(7,p*5).toFixed(1)}px)`:``,e.style.opacity=String(Math.max(0,1-Math.max(0,p-.9))),e.style.zIndex=String(Math.round((1.4-d)*10)),d<c&&(c=d,s=n)}),s!==f&&(f=s,e.dispatchEvent(new CustomEvent(`kit:centre`,{detail:s})))},h=e=>{s=0;let t=Math.min(50,e-c);c=e,u||(o-=t*.028,m()),l&&(s=requestAnimationFrame(h))};e.addEventListener(`pointerenter`,()=>u=!0),e.addEventListener(`pointerleave`,()=>u=!1),e.addEventListener(`focusin`,()=>u=!0),e.addEventListener(`focusout`,()=>u=!1),new ResizeObserver(p).observe(e),e.classList.add(`is-live`),p(),t||new IntersectionObserver(([e])=>{l=e.isIntersecting,l&&!s&&(c=performance.now(),s=requestAnimationFrame(h))}).observe(e)}function C(e,t){let n=e.querySelector(`.k-photo`),r=[...e.querySelectorAll(`[data-f]`)],i=[n,...e.querySelectorAll(`[data-f-href]`)],a=[...e.querySelectorAll(`.k-split > div, .k-foot`)],o=[...t.querySelectorAll(`a`)],s=0,c=0,l=e=>{let t=o[e],c=t.dataset,l=new Image;l.alt=c.alt??``,l.sizes=n.querySelector(`img`).sizes,l.srcset=c.srcset,l.src=c.full,l.style.background=c.color??``,l.style.objectPosition=c.focus??`50% 50%`,l.className=`k-next`,l.decode().catch(()=>{}).then(()=>{s===e&&(n.append(l),requestAnimationFrame(()=>l.classList.add(`in`)),setTimeout(()=>{for(let e of[...n.querySelectorAll(`img`)])e!==l&&e.remove()},1e3),a.forEach(e=>e.classList.add(`k-swap`)),setTimeout(()=>{for(let e of r)e.textContent=c[e.dataset.f]??``;for(let e of i)e.href=t.href;a.forEach(e=>e.classList.remove(`k-swap`))},260))})};t.addEventListener(`kit:centre`,e=>{s=e.detail,clearTimeout(c),c=window.setTimeout(()=>l(s),300)})}function w(e){let t=(e.textContent??``).match(/^(\d+)(.*)$/);if(!t)return;let n=Number(t[1]),r=t[2];e.textContent=`0${r}`;let i=new IntersectionObserver(([t])=>{if(!t.isIntersecting)return;i.disconnect();let a=performance.now(),o=1100+Math.min(600,n*3),s=t=>{let i=Math.min(1,(t-a)/o),c=1-(1-i)**3;e.textContent=`${Math.round(n*c)}${r}`,i<1&&requestAnimationFrame(s)};requestAnimationFrame(s)});i.observe(e)}function T(e){let t=[...e.querySelectorAll(`span`)],n=t.findIndex(e=>e.classList.contains(`on`)),r=0;new IntersectionObserver(([e])=>{clearInterval(r),e.isIntersecting&&(r=window.setInterval(()=>{t[n].classList.remove(`on`),n=(n+1)%t.length,t[n].classList.add(`on`)},2400))}).observe(e)}if(document.querySelectorAll(`canvas[data-pixel]`).forEach(y),document.querySelectorAll(`[data-kdrift]`).forEach(S),document.querySelectorAll(`.k-smooth`).forEach(x),!t){let e=document.querySelector(`[data-kdrift]`),t=document.querySelector(`[data-follow]`);e&&t&&C(t,e),document.querySelectorAll(`[data-count]`).forEach(w),document.querySelectorAll(`[data-bold]`).forEach(T)}document.querySelectorAll(`[data-watch]`).forEach(h);for(let e of document.querySelectorAll(`canvas[data-stops]`))try{f(e,JSON.parse(e.dataset.stops),Number(e.dataset.pan)||0,!!e.closest(`.melt`))}catch{}var E=document.createElement(`dialog`);E.className=`viewer`,E.innerHTML=`<div class="screen viewer-card"><img alt="" /><div class="row"><span class="code"><span class="chip"></span><span class="viewer-label"></span></span><span class="fine viewer-meta"></span><button type="button" class="btn sm viewer-close">Close</button></div></div>`,document.body.append(E);var D=E.querySelector(`img`),O=0;document.addEventListener(`click`,e=>{let t=e.target.closest(`.bubble[data-full]`);if(!t)return;e.preventDefault(),D.src=t.dataset.full,D.alt=t.dataset.label??``;let[n,...r]=(t.dataset.label??``).split(` · `);E.querySelector(`.chip`).textContent=n,E.querySelector(`.viewer-label`).textContent=r.join(` · `),E.querySelector(`.viewer-meta`).textContent=t.dataset.meta??``,E.showModal(),O=performance.now()}),E.addEventListener(`click`,e=>{performance.now()-O<450||(e.target===E||e.target.closest(`.viewer-close`))&&E.close()});var k=document.querySelectorAll(`[data-reveal]`);if(`IntersectionObserver`in window){let e=new IntersectionObserver(t=>{for(let n of t)n.isIntersecting&&(n.target.classList.add(`in`),e.unobserve(n.target))},{rootMargin:`0px 0px -6% 0px`});k.forEach(t=>e.observe(t))}else k.forEach(e=>e.classList.add(`in`));for(let e of document.querySelectorAll(`[data-index]`)){let t=e.querySelector(`.index-bg canvas`),n=[...e.querySelectorAll(`[data-row-stops]`)],r=[...e.querySelectorAll(`.peek`)];if(!t||!n.length)continue;let i=e=>JSON.parse(n[e].dataset.rowStops),a=f(t,i(0),.2),o=-1,s=t=>{t!==o&&(o=t,e.classList.toggle(`is-on`,t>=0),n.forEach((e,n)=>e.classList.toggle(`is-active`,n===t)),r.forEach((e,n)=>e.classList.toggle(`is-active`,n===t)),t>=0&&a?.set(i(t)))};if(matchMedia(`(hover: hover) and (pointer: fine)`).matches){n.forEach((e,t)=>{e.addEventListener(`pointerenter`,()=>s(t)),e.addEventListener(`focus`,()=>s(t))}),e.addEventListener(`pointerleave`,()=>s(-1));let t=0,r=0,i=0,a=0,c=0,l=!1,u=()=>{t+=(i-t)*.16,r+=(a-r)*.16,e.style.setProperty(`--px`,`${t.toFixed(1)}px`),e.style.setProperty(`--py`,`${r.toFixed(1)}px`),c=Math.abs(i-t)+Math.abs(a-r)>.5?requestAnimationFrame(u):0},d=0,f=0,p=()=>{let n=e.getBoundingClientRect(),o=n.width*.6;i=o+(d-n.left-o)*.15,a=f-n.top,l||=(t=i,r=a,!0),c||=requestAnimationFrame(u)};e.addEventListener(`pointermove`,e=>{d=e.clientX,f=e.clientY,p()}),addEventListener(`scroll`,()=>{o>=0&&p()},{passive:!0})}else{let t=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&s(n.indexOf(t.target))},{rootMargin:`-45% 0px -45% 0px`});n.forEach(e=>t.observe(e)),new IntersectionObserver(([e])=>{e.isIntersecting||s(-1)}).observe(e)}}e();