(()=>{function Bp({$:i,snapshot:e,apply:t,validIds:n,styles:s,crops:r}){let o=i("saveFile"),c=i("saveInfo"),d=i("acceptSave"),f=null,g=(m,C,v)=>Number.isFinite(m)&&m>=C&&m<=v,y=m=>typeof m=="boolean";function x(m){if(!m||!Array.isArray(m.items)||!Number.isSafeInteger(m.harvest)||m.harvest<0||!Number.isInteger(m.weather)||!g(m.weather,0,5)||!g(m.phase,0,4)||!g(m.hour,0,24)||![m.wind,m.dusk,m.cycle,m.playDay].every(y))return!1;for(let C of m.items){if(!Array.isArray(C)||C.length<4||C.length>6)return!1;let[v,M,R,O,I,z]=C;if(!n.has(v)||!g(M,-34,34)||!g(R,-34,34)||!g(O,-4,4)||(v===11||v===12)&&!g(O,.1,4))return!1;if(v===17){if(I!=null&&(!Number.isSafeInteger(I)||I<0)||z!=null&&!r.has(z))return!1}else if(I!=null){if(v===8||v===36){if(!g(I,.1,3))return!1}else if(v===15){if(!y(I.young))return!1}else if(!s.includes(v)||!g(I.size,.4,2.2)||!g(I.dense,.3,1.7)||![0,1,2].includes(I.kind)||![0,1,2,3,4,5,6].includes(I.hue))return!1}}return!0}i("exportSave").onclick=()=>{let m=JSON.stringify({game:"\u6EAA\u5C71\u5C0F\u7B51",format:1,state:e()}),C=document.createElement("a");C.href=URL.createObjectURL(new Blob([m],{type:"application/json"})),C.download="\u6EAA\u5C71\u5C0F\u7B51-"+new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")+".json",i("help").append(C),C.click(),C.remove(),setTimeout(()=>URL.revokeObjectURL(C.href),6e4),c.textContent="\u5DF2\u8BF7\u6C42\u5BFC\u51FA\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u7684\u4E0B\u8F7D\u8BB0\u5F55\u4E2D\u67E5\u6536\u3002"};function _(){f=null,d.hidden=!0,c.textContent="",o.value=""}i("help").addEventListener("close",_),i("importSave").onclick=()=>{_(),o.click()},o.onchange=async()=>{let m=o.files[0];if(m)try{if(m.size>5*1024*1024)throw Error();let C=JSON.parse(await m.text());if(!o.files.length||m!==o.files[0])return;if(C.game!=="\u6EAA\u5C71\u5C0F\u7B51"||C.format!==1||!x(C.state))throw Error();f=C.state,c.textContent="\u5C06\u8F7D\u5165 "+f.items.length+" \u6761\u5E03\u7F6E\u8BB0\u5F55\uFF0C\u66FF\u6362\u5F53\u524D\u5C71\u8C37\u3002\u53EF\u5728\u672C\u6B21\u6E38\u620F\u4E2D\u64A4\u9500\u3002",d.hidden=!1}catch{_(),c.textContent="\u65E0\u6CD5\u8BFB\u53D6\u6B64\u5B58\u6863\uFF0C\u8BF7\u9009\u7528\u6E38\u620F\u5BFC\u51FA\u7684 JSON \u6587\u4EF6\u3002\u5F53\u524D\u5C71\u8C37\u672A\u6539\u53D8\u3002"}},d.onclick=()=>{f&&t(f)}}function zp(i,e,t,n){let s=i("score"),r=i("musicPanel"),o=i("musicPlay"),c=i("musicVolume"),d=!0,f=22,g=0,y=!1,x="xishan-music-v1";try{let I=JSON.parse(localStorage.getItem(x));I&&Number.isInteger(I.volume)&&(f=Math.max(0,Math.min(100,I.volume))),I?.enabled===!1&&(d=!1)}catch{}let _=()=>{try{localStorage.setItem(x,JSON.stringify({volume:f,enabled:d}))}catch{}};s.volume=0,c.value=f,t.music="M9 17V5l11-2v12M9 8l11-2M9 17a3.5 2.7-18 1 1-7 2 3.5 2.7-18 1 1 7-2M20 15a3.5 2.7-18 1 1-7 2 3.5 2.7-18 1 1 7-2";let m=e(i("nav"),"music","\u914D\u4E50 \xB7 \u6EAA\u5C71\u542C\u665A",()=>C(r.hidden));i("sound").before(m),m.setAttribute("aria-controls","musicPanel");function C(I){r.hidden=!I,m.setAttribute("aria-expanded",String(I))}function v(){let I=d&&y;m.classList.toggle("on",I&&f>0),o.setAttribute("aria-label",I?"\u6682\u505C\u914D\u4E50":"\u64AD\u653E\u914D\u4E50"),o.title=o.getAttribute("aria-label"),i("playMark").setAttribute("d",I?"M6 4h4v16H6zM14 4h4v16h-4z":"M6 3l14 9-14 9z"),i("musicAmount").textContent=f+"%"}function M(I){cancelAnimationFrame(g);let z=performance.now(),B=s.volume,w=d&&y?f/100:0;function L(Y){let W=Math.max(0,Math.min(1,(Y-z)/I));s.volume=B+(w-B)*W*W*(3-2*W),W<1?g=requestAnimationFrame(L):y||s.pause()}g=requestAnimationFrame(L)}function R(){y=!0,v(),s.play().catch(I=>{I.name==="AbortError"||!y||(y=!1,v(),n("\u8BF7\u70B9\u53F3\u4E0A\u89D2\u97F3\u7B26\uFF0C\u518D\u6309\u64AD\u653E"))}),M(560)}o.onclick=()=>{d=!y,d?(f||(f=22,c.value=f),R()):(y=!1,v(),M(350)),_()},c.oninput=()=>{f=Number(c.value),v(),M(80),_()};function O(){!d||y||R()}document.addEventListener("click",O,{once:!0,capture:!0}),document.addEventListener("pointerdown",I=>{I.target.closest("#music,#musicPanel")||C(!1)}),document.addEventListener("keydown",I=>{I.key==="Escape"&&!r.hidden&&(C(!1),m.focus())}),i("closeMusic").onclick=()=>{C(!1),m.focus()},C(!1),v()}var Am=0,Pf=1,Em=2;var Nr=1,Cm=2,qa=3,ir=0,jn=1,mn=2,Ur=0,Ya=1,Za=2,If=3,Lf=4,Rm=5;var Fr=100,Pm=101,Im=102,Lm=103,Dm=104,Nm=200,Um=201,Fm=202,Om=203,Df=204,Nf=205,Bm=206,zm=207,km=208,Vm=209,Gm=210,Hm=211,Wm=212,Xm=213,qm=214,Rc=0,Pc=1,Ic=2,Pa=3,Lc=4,Dc=5,Nc=6,Uc=7,ah=0,Ym=1,Zm=2,hs=0,Uf=1,Ff=2,Of=3,Bf=4,zf=5,kf=6,Vf=7;var Gf=300,Or=301,Ja=302,oh=303,lh=304,Fc=1e3,as=1001,Oc=1002,pn=1003,Jm=1004;var ol=1005;var wn=1006,ch=1007;var Ns=1008;var Wn=1009,Hf=1010,Wf=1011,Ka=1012,hh=1013,Yi=1014,si=1015,gi=1016,uh=1017,fh=1018,Br=1020,Xf=35902,qf=35899,Yf=1021,Zf=1022,Zi=1023,Rs=1026,Us=1027,$a=1028,dh=1029,sr=1030,ph=1031;var mh=1033,ll=33776,cl=33777,hl=33778,ul=33779,gh=35840,xh=35841,_h=35842,vh=35843,yh=36196,Mh=37492,Sh=37496,bh=37488,Th=37489,fl=37490,wh=37491,Ah=37808,Eh=37809,Ch=37810,Rh=37811,Ph=37812,Ih=37813,Lh=37814,Dh=37815,Nh=37816,Uh=37817,Fh=37818,Oh=37819,Bh=37820,zh=37821,kh=36492,Vh=36494,Gh=36495,Hh=36283,Wh=36284,dl=36285,Xh=36286;var Oo=2300,Bc=2301,Ec=2302,yf=2303,Mf=2400,Sf=2401,bf=2402;var Km=3200,Jf=3201;var pl=0,$m=1,Fs="",ui="srgb",Bo="srgb-linear",zo="linear",Ot="srgb";var Cc=7680;var jm=519,Qm=512,e0=513,t0=514,Kf=515,n0=516,i0=517,$f=518,jf=519,Qf=35044;var ed="300 es",Ti=2e3,Ia=2001;function Qg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ex(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function s0(){let i=ko("canvas");return i.style.display="block",i}var kp={},La=null;function Vo(...i){let e="THREE."+i.shift();La?La("log",e,...i):console.log(e,...i)}function r0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=r0(i);let e="THREE."+i.shift();if(La)La("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=r0(i);let e="THREE."+i.shift();if(La)La("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function No(...i){let e=i.join(" ");e in kp||(kp[e]=!0,it(...i))}function a0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var o0={[Rc]:Rc,[Ic]:Nc,[Lc]:Lc,[Pa]:Dc,[Pc]:Pc,[Nc]:Ic,[Uc]:Uc,[Dc]:Pa},os=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vp=1234567,Uo=Math.PI/180,Da=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function td(i,e){return(i%e+e)%e}function tx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function nx(i,e,t){return i!==e?(t-i)/(e-i):0}function Fo(i,e,t){return(1-t)*i+t*e}function ix(i,e,t,n){return Fo(i,e,1-Math.exp(-t*n))}function sx(i,e=1){return e-Math.abs(td(i,e*2)-e)}function rx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ax(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ox(i,e){return i+Math.floor(Math.random()*(e-i+1))}function lx(i,e){return i+Math.random()*(e-i)}function cx(i){return i*(.5-Math.random())}function hx(i){i!==void 0&&(Vp=i);let e=Vp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ux(i){return i*Uo}function fx(i){return i*Da}function dx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function px(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mx(i,e,t,n,s){let r=Math.cos,o=Math.sin,c=r(t/2),d=o(t/2),f=r((e+n)/2),g=o((e+n)/2),y=r((e-n)/2),x=o((e-n)/2),_=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(c*g,d*y,d*x,c*f);break;case"YZY":i.set(d*x,c*g,d*y,c*f);break;case"ZXZ":i.set(d*y,d*x,c*g,c*f);break;case"XZX":i.set(c*g,d*m,d*_,c*f);break;case"YXY":i.set(d*_,c*g,d*m,c*f);break;case"ZYZ":i.set(d*m,d*_,c*g,c*f);break;default:it("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function id(i,e){if(e.constructor===Float32Array)return i;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sd(i,e){if(e.constructor===Float32Array)return i;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Dn={DEG2RAD:Uo,RAD2DEG:Da,generateUUID:rr,clamp:_t,euclideanModulo:td,mapLinear:tx,inverseLerp:nx,lerp:Fo,damp:ix,pingpong:sx,smoothstep:rx,smootherstep:ax,randInt:ox,randFloat:lx,randFloatSpread:cx,seededRandom:hx,degToRad:ux,radToDeg:fx,isPowerOfTwo:dx,ceilPowerOfTwo:px,floorPowerOfTwo:nd,setQuaternionFromProperEuler:mx,normalize:sd,denormalize:id},rt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,c){let d=n[s+0],f=n[s+1],g=n[s+2],y=n[s+3],x=r[o+0],_=r[o+1],m=r[o+2],C=r[o+3];if(y!==C||d!==x||f!==_||g!==m){let v=d*x+f*_+g*m+y*C;v<0&&(x=-x,_=-_,m=-m,C=-C,v=-v);let M=1-c;if(v<.9995){let R=Math.acos(v),O=Math.sin(R);M=Math.sin(M*R)/O,c=Math.sin(c*R)/O,d=d*M+x*c,f=f*M+_*c,g=g*M+m*c,y=y*M+C*c}else{d=d*M+x*c,f=f*M+_*c,g=g*M+m*c,y=y*M+C*c;let R=1/Math.sqrt(d*d+f*f+g*g+y*y);d*=R,f*=R,g*=R,y*=R}}e[t]=d,e[t+1]=f,e[t+2]=g,e[t+3]=y}static multiplyQuaternionsFlat(e,t,n,s,r,o){let c=n[s],d=n[s+1],f=n[s+2],g=n[s+3],y=r[o],x=r[o+1],_=r[o+2],m=r[o+3];return e[t]=c*m+g*y+d*_-f*x,e[t+1]=d*m+g*x+f*y-c*_,e[t+2]=f*m+g*_+c*x-d*y,e[t+3]=g*m-c*y-d*x-f*_,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,c=Math.cos,d=Math.sin,f=c(n/2),g=c(s/2),y=c(r/2),x=d(n/2),_=d(s/2),m=d(r/2);switch(o){case"XYZ":this._x=x*g*y+f*_*m,this._y=f*_*y-x*g*m,this._z=f*g*m+x*_*y,this._w=f*g*y-x*_*m;break;case"YXZ":this._x=x*g*y+f*_*m,this._y=f*_*y-x*g*m,this._z=f*g*m-x*_*y,this._w=f*g*y+x*_*m;break;case"ZXY":this._x=x*g*y-f*_*m,this._y=f*_*y+x*g*m,this._z=f*g*m+x*_*y,this._w=f*g*y-x*_*m;break;case"ZYX":this._x=x*g*y-f*_*m,this._y=f*_*y+x*g*m,this._z=f*g*m-x*_*y,this._w=f*g*y+x*_*m;break;case"YZX":this._x=x*g*y+f*_*m,this._y=f*_*y+x*g*m,this._z=f*g*m-x*_*y,this._w=f*g*y-x*_*m;break;case"XZY":this._x=x*g*y-f*_*m,this._y=f*_*y-x*g*m,this._z=f*g*m+x*_*y,this._w=f*g*y+x*_*m;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],c=t[5],d=t[9],f=t[2],g=t[6],y=t[10],x=n+c+y;if(x>0){let _=.5/Math.sqrt(x+1);this._w=.25/_,this._x=(g-d)*_,this._y=(r-f)*_,this._z=(o-s)*_}else if(n>c&&n>y){let _=2*Math.sqrt(1+n-c-y);this._w=(g-d)/_,this._x=.25*_,this._y=(s+o)/_,this._z=(r+f)/_}else if(c>y){let _=2*Math.sqrt(1+c-n-y);this._w=(r-f)/_,this._x=(s+o)/_,this._y=.25*_,this._z=(d+g)/_}else{let _=2*Math.sqrt(1+y-n-c);this._w=(o-s)/_,this._x=(r+f)/_,this._y=(d+g)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,c=t._x,d=t._y,f=t._z,g=t._w;return this._x=n*g+o*c+s*f-r*d,this._y=s*g+o*d+r*c-n*f,this._z=r*g+o*f+n*d-s*c,this._w=o*g-n*c-s*d-r*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,o=-o,c=-c);let d=1-t;if(c<.9995){let f=Math.acos(c),g=Math.sin(f);d=Math.sin(d*f)/g,t=Math.sin(t*f)/g,this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+r*t,this._w=this._w*d+o*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+r*t,this._w=this._w*d+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,c=e.z,d=e.w,f=2*(o*s-c*n),g=2*(c*t-r*s),y=2*(r*n-o*t);return this.x=t+d*f+o*y-c*g,this.y=n+d*g+c*f-r*y,this.z=s+d*y+r*g-o*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,c=t.y,d=t.z;return this.x=s*d-r*c,this.y=r*o-n*d,this.z=n*c-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new X,Gp=new wi,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,c,d,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,d,f)}set(e,t,n,s,r,o,c,d,f){let g=this.elements;return g[0]=e,g[1]=s,g[2]=c,g[3]=t,g[4]=r,g[5]=d,g[6]=n,g[7]=o,g[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[3],d=n[6],f=n[1],g=n[4],y=n[7],x=n[2],_=n[5],m=n[8],C=s[0],v=s[3],M=s[6],R=s[1],O=s[4],I=s[7],z=s[2],B=s[5],w=s[8];return r[0]=o*C+c*R+d*z,r[3]=o*v+c*O+d*B,r[6]=o*M+c*I+d*w,r[1]=f*C+g*R+y*z,r[4]=f*v+g*O+y*B,r[7]=f*M+g*I+y*w,r[2]=x*C+_*R+m*z,r[5]=x*v+_*O+m*B,r[8]=x*M+_*I+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],d=e[6],f=e[7],g=e[8];return t*o*g-t*c*f-n*r*g+n*c*d+s*r*f-s*o*d}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],d=e[6],f=e[7],g=e[8],y=g*o-c*f,x=c*d-g*r,_=f*r-o*d,m=t*y+n*x+s*_;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/m;return e[0]=y*C,e[1]=(s*f-g*n)*C,e[2]=(c*n-s*o)*C,e[3]=x*C,e[4]=(g*t-s*d)*C,e[5]=(s*r-c*t)*C,e[6]=_*C,e[7]=(n*d-f*t)*C,e[8]=(o*t-n*r)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,c){let d=Math.cos(r),f=Math.sin(r);return this.set(n*d,n*f,-n*(d*o+f*c)+o+e,-s*f,s*d,-s*(-f*o+d*c)+c+t,0,0,1),this}scale(e,t){return No("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zu.makeScale(e,t)),this}rotate(e){return No("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zu.makeRotation(-e)),this}translate(e,t){return No("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zu=new ht,Hp=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wp=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gx(){let i={enabled:!0,workingColorSpace:Bo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Ra(s.r),s.g=Ra(s.g),s.b=Ra(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fs?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bo]:{primaries:e,whitePoint:n,transfer:zo,toXYZ:Hp,fromXYZ:Wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Hp,fromXYZ:Wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),i}var At=gx();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ra(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ca,zc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ca===void 0&&(ca=ko("canvas")),ca.width=e.width,ca.height=e.height;let s=ca.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ca}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ko("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cs(t[n]/255)*255):t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xx=0,Na=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(Ju(s[o].image)):r.push(Ju(s[o]))}else r=Ju(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ju(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var _x=0,Ku=new X,$n=class i extends os{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=as,s=as,r=wn,o=Ns,c=Zi,d=Wn,f=i.DEFAULT_ANISOTROPY,g=Fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=rr(),this.name="",this.source=new Na(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=f,this.format=c,this.internalFormat=null,this.type=d,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ku).x}get height(){return this.source.getSize(Ku).y}get depth(){return this.source.getSize(Ku).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fc:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case Oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fc:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case Oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Gf;$n.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,d=e.elements,f=d[0],g=d[4],y=d[8],x=d[1],_=d[5],m=d[9],C=d[2],v=d[6],M=d[10];if(Math.abs(g-x)<.01&&Math.abs(y-C)<.01&&Math.abs(m-v)<.01){if(Math.abs(g+x)<.1&&Math.abs(y+C)<.1&&Math.abs(m+v)<.1&&Math.abs(f+_+M-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let O=(f+1)/2,I=(_+1)/2,z=(M+1)/2,B=(g+x)/4,w=(y+C)/4,L=(m+v)/4;return O>I&&O>z?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=B/n,r=w/n):I>z?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=B/s,r=L/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=w/r,s=L/r),this.set(n,s,r,t),this}let R=Math.sqrt((v-m)*(v-m)+(y-C)*(y-C)+(x-g)*(x-g));return Math.abs(R)<.001&&(R=1),this.x=(v-m)/R,this.y=(y-C)/R,this.z=(x-g)/R,this.w=Math.acos((f+_+M-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends os{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Na(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends kc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Go=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vc=class extends $n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,c,d,f,g,y,x,_,m,C,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,c,d,f,g,y,x,_,m,C,v)}set(e,t,n,s,r,o,c,d,f,g,y,x,_,m,C,v){let M=this.elements;return M[0]=e,M[4]=t,M[8]=n,M[12]=s,M[1]=r,M[5]=o,M[9]=c,M[13]=d,M[2]=f,M[6]=g,M[10]=y,M[14]=x,M[3]=_,M[7]=m,M[11]=C,M[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ha.setFromMatrixColumn(e,0).length(),r=1/ha.setFromMatrixColumn(e,1).length(),o=1/ha.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),c=Math.sin(n),d=Math.cos(s),f=Math.sin(s),g=Math.cos(r),y=Math.sin(r);if(e.order==="XYZ"){let x=o*g,_=o*y,m=c*g,C=c*y;t[0]=d*g,t[4]=-d*y,t[8]=f,t[1]=_+m*f,t[5]=x-C*f,t[9]=-c*d,t[2]=C-x*f,t[6]=m+_*f,t[10]=o*d}else if(e.order==="YXZ"){let x=d*g,_=d*y,m=f*g,C=f*y;t[0]=x+C*c,t[4]=m*c-_,t[8]=o*f,t[1]=o*y,t[5]=o*g,t[9]=-c,t[2]=_*c-m,t[6]=C+x*c,t[10]=o*d}else if(e.order==="ZXY"){let x=d*g,_=d*y,m=f*g,C=f*y;t[0]=x-C*c,t[4]=-o*y,t[8]=m+_*c,t[1]=_+m*c,t[5]=o*g,t[9]=C-x*c,t[2]=-o*f,t[6]=c,t[10]=o*d}else if(e.order==="ZYX"){let x=o*g,_=o*y,m=c*g,C=c*y;t[0]=d*g,t[4]=m*f-_,t[8]=x*f+C,t[1]=d*y,t[5]=C*f+x,t[9]=_*f-m,t[2]=-f,t[6]=c*d,t[10]=o*d}else if(e.order==="YZX"){let x=o*d,_=o*f,m=c*d,C=c*f;t[0]=d*g,t[4]=C-x*y,t[8]=m*y+_,t[1]=y,t[5]=o*g,t[9]=-c*g,t[2]=-f*g,t[6]=_*y+m,t[10]=x-C*y}else if(e.order==="XZY"){let x=o*d,_=o*f,m=c*d,C=c*f;t[0]=d*g,t[4]=-y,t[8]=f*g,t[1]=x*y+C,t[5]=o*g,t[9]=_*y-m,t[2]=m*y-_,t[6]=c*g,t[10]=C*y+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vx,e,yx)}lookAt(e,t,n){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Xs.crossVectors(n,ci),Xs.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Xs.crossVectors(n,ci)),Xs.normalize(),jl.crossVectors(ci,Xs),s[0]=Xs.x,s[4]=jl.x,s[8]=ci.x,s[1]=Xs.y,s[5]=jl.y,s[9]=ci.y,s[2]=Xs.z,s[6]=jl.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],c=n[4],d=n[8],f=n[12],g=n[1],y=n[5],x=n[9],_=n[13],m=n[2],C=n[6],v=n[10],M=n[14],R=n[3],O=n[7],I=n[11],z=n[15],B=s[0],w=s[4],L=s[8],Y=s[12],W=s[1],$=s[5],ee=s[9],ce=s[13],q=s[2],ie=s[6],de=s[10],le=s[14],ye=s[3],pe=s[7],re=s[11],j=s[15];return r[0]=o*B+c*W+d*q+f*ye,r[4]=o*w+c*$+d*ie+f*pe,r[8]=o*L+c*ee+d*de+f*re,r[12]=o*Y+c*ce+d*le+f*j,r[1]=g*B+y*W+x*q+_*ye,r[5]=g*w+y*$+x*ie+_*pe,r[9]=g*L+y*ee+x*de+_*re,r[13]=g*Y+y*ce+x*le+_*j,r[2]=m*B+C*W+v*q+M*ye,r[6]=m*w+C*$+v*ie+M*pe,r[10]=m*L+C*ee+v*de+M*re,r[14]=m*Y+C*ce+v*le+M*j,r[3]=R*B+O*W+I*q+z*ye,r[7]=R*w+O*$+I*ie+z*pe,r[11]=R*L+O*ee+I*de+z*re,r[15]=R*Y+O*ce+I*le+z*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],c=e[5],d=e[9],f=e[13],g=e[2],y=e[6],x=e[10],_=e[14],m=e[3],C=e[7],v=e[11],M=e[15],R=d*_-f*x,O=c*_-f*y,I=c*x-d*y,z=o*_-f*g,B=o*x-d*g,w=o*y-c*g;return t*(C*R-v*O+M*I)-n*(m*R-v*z+M*B)+s*(m*O-C*z+M*w)-r*(m*I-C*B+v*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],c=e[9],d=e[2],f=e[6],g=e[10];return t*(o*g-c*f)-n*(r*g-c*d)+s*(r*f-o*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],c=e[5],d=e[6],f=e[7],g=e[8],y=e[9],x=e[10],_=e[11],m=e[12],C=e[13],v=e[14],M=e[15],R=t*c-n*o,O=t*d-s*o,I=t*f-r*o,z=n*d-s*c,B=n*f-r*c,w=s*f-r*d,L=g*C-y*m,Y=g*v-x*m,W=g*M-_*m,$=y*v-x*C,ee=y*M-_*C,ce=x*M-_*v,q=R*ce-O*ee+I*$+z*W-B*Y+w*L;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/q;return e[0]=(c*ce-d*ee+f*$)*ie,e[1]=(s*ee-n*ce-r*$)*ie,e[2]=(C*w-v*B+M*z)*ie,e[3]=(x*B-y*w-_*z)*ie,e[4]=(d*W-o*ce-f*Y)*ie,e[5]=(t*ce-s*W+r*Y)*ie,e[6]=(v*I-m*w-M*O)*ie,e[7]=(g*w-x*I+_*O)*ie,e[8]=(o*ee-c*W+f*L)*ie,e[9]=(n*W-t*ee-r*L)*ie,e[10]=(m*B-C*I+M*R)*ie,e[11]=(y*I-g*B-_*R)*ie,e[12]=(c*Y-o*$-d*L)*ie,e[13]=(t*$-n*Y+s*L)*ie,e[14]=(C*O-m*z-v*R)*ie,e[15]=(g*z-y*O+x*R)*ie,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,c=e.y,d=e.z,f=r*o,g=r*c;return this.set(f*o+n,f*c-s*d,f*d+s*c,0,f*c+s*d,g*c+n,g*d-s*o,0,f*d-s*c,g*d+s*o,r*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,c=t._z,d=t._w,f=r+r,g=o+o,y=c+c,x=r*f,_=r*g,m=r*y,C=o*g,v=o*y,M=c*y,R=d*f,O=d*g,I=d*y,z=n.x,B=n.y,w=n.z;return s[0]=(1-(C+M))*z,s[1]=(_+I)*z,s[2]=(m-O)*z,s[3]=0,s[4]=(_-I)*B,s[5]=(1-(x+M))*B,s[6]=(v+R)*B,s[7]=0,s[8]=(m+O)*w,s[9]=(v-R)*w,s[10]=(1-(x+C))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=ha.set(s[0],s[1],s[2]).length(),c=ha.set(s[4],s[5],s[6]).length(),d=ha.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gi.copy(this);let f=1/o,g=1/c,y=1/d;return Gi.elements[0]*=f,Gi.elements[1]*=f,Gi.elements[2]*=f,Gi.elements[4]*=g,Gi.elements[5]*=g,Gi.elements[6]*=g,Gi.elements[8]*=y,Gi.elements[9]*=y,Gi.elements[10]*=y,t.setFromRotationMatrix(Gi),n.x=o,n.y=c,n.z=d,this}makePerspective(e,t,n,s,r,o,c=Ti,d=!1){let f=this.elements,g=2*r/(t-e),y=2*r/(n-s),x=(t+e)/(t-e),_=(n+s)/(n-s),m,C;if(d)m=r/(o-r),C=o*r/(o-r);else if(c===Ti)m=-(o+r)/(o-r),C=-2*o*r/(o-r);else if(c===Ia)m=-o/(o-r),C=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return f[0]=g,f[4]=0,f[8]=x,f[12]=0,f[1]=0,f[5]=y,f[9]=_,f[13]=0,f[2]=0,f[6]=0,f[10]=m,f[14]=C,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,s,r,o,c=Ti,d=!1){let f=this.elements,g=2/(t-e),y=2/(n-s),x=-(t+e)/(t-e),_=-(n+s)/(n-s),m,C;if(d)m=1/(o-r),C=o/(o-r);else if(c===Ti)m=-2/(o-r),C=-(o+r)/(o-r);else if(c===Ia)m=-1/(o-r),C=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return f[0]=g,f[4]=0,f[8]=0,f[12]=x,f[1]=0,f[5]=y,f[9]=0,f[13]=_,f[2]=0,f[6]=0,f[10]=m,f[14]=C,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ha=new X,Gi=new Pt,vx=new X(0,0,0),yx=new X(1,1,1),Xs=new X,jl=new X,ci=new X,Xp=new Pt,qp=new wi,fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],c=s[8],d=s[1],f=s[5],g=s[9],y=s[2],x=s[6],_=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-g,_),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(x,f),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-y,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-y,_),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(d,r));break;case"ZYX":this._y=Math.asin(-_t(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(x,_),this._z=Math.atan2(d,r)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,f),this._y=Math.atan2(-y,r)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(x,f),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-g,_),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qp.setFromEuler(this),this.setFromQuaternion(qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mx=0,Yp=new X,ua=new wi,Ss=new Pt,Ql=new X,To=new X,Sx=new X,bx=new wi,Zp=new X(1,0,0),Jp=new X(0,1,0),Kp=new X(0,0,1),$p={type:"added"},Tx={type:"removed"},fa={type:"childadded",child:null},$u={type:"childremoved",child:null},cn=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new fi,n=new wi,s=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Pt},normalMatrix:{value:new ht}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(Zp,e)}rotateY(e){return this.rotateOnAxis(Jp,e)}rotateZ(e){return this.rotateOnAxis(Kp,e)}translateOnAxis(e,t){return Yp.copy(e).applyQuaternion(this.quaternion),this.position.add(Yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zp,e)}translateY(e){return this.translateOnAxis(Jp,e)}translateZ(e){return this.translateOnAxis(Kp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ql.copy(e):Ql.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(To,Ql,this.up):Ss.lookAt(Ql,To,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),ua.setFromRotationMatrix(Ss),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($p),fa.child=e,this.dispatchEvent(fa),fa.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tx),$u.child=e,this.dispatchEvent($u),$u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($p),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,bx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let d=c.shapes;if(Array.isArray(d))for(let f=0,g=d.length;f<g;f++){let y=d[f];r(e.shapes,y)}else r(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let d=0,f=this.material.length;d<f;d++)c.push(r(e.materials,this.material[d]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let d=this.animations[c];s.animations.push(r(e.animations,d))}}if(t){let c=o(e.geometries),d=o(e.materials),f=o(e.textures),g=o(e.images),y=o(e.shapes),x=o(e.skeletons),_=o(e.animations),m=o(e.nodes);c.length>0&&(n.geometries=c),d.length>0&&(n.materials=d),f.length>0&&(n.textures=f),g.length>0&&(n.images=g),y.length>0&&(n.shapes=y),x.length>0&&(n.skeletons=x),_.length>0&&(n.animations=_),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(c){let d=[];for(let f in c){let g=c[f];delete g.metadata,d.push(g)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};cn.DEFAULT_UP=new X(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wx={type:"move"},Fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,c=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){o=!0;for(let C of e.hand.values()){let v=t.getJointPose(C,n),M=this._getHandJoint(f,C);v!==null&&(M.matrix.fromArray(v.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=v.radius),M.visible=v!==null}let g=f.joints["index-finger-tip"],y=f.joints["thumb-tip"],x=g.position.distanceTo(y.position),_=.02,m=.005;f.inputState.pinching&&x>_+m?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&x<=_-m&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(d.matrix.fromArray(r.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,r.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(r.linearVelocity)):d.hasLinearVelocity=!1,r.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(r.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(wx)))}return c!==null&&(c.visible=s!==null),d!==null&&(d.visible=r!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},l0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qs={h:0,s:0,l:0},ec={h:0,s:0,l:0};function ju(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=td(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ju(o,r,e+1/3),this.g=ju(o,r,e),this.b=ju(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=ui){function n(r){r!==void 0&&parseFloat(r)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=l0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return At.workingToColorSpace(Gn.copy(this),e),Math.round(_t(Gn.r*255,0,255))*65536+Math.round(_t(Gn.g*255,0,255))*256+Math.round(_t(Gn.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),c=Math.min(n,s,r),d,f,g=(c+o)/2;if(c===o)d=0,f=0;else{let y=o-c;switch(f=g<=.5?y/(o+c):y/(2-o-c),o){case n:d=(s-r)/y+(s<r?6:0);break;case s:d=(r-n)/y+2;break;case r:d=(n-s)/y+4;break}d/=6}return e.h=d,e.s=f,e.l=g,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=ui){At.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,s=Gn.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(qs),this.setHSL(qs.h+e,qs.s+t,qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qs),e.getHSL(ec);let n=Fo(qs.h,ec.h,t),s=Fo(qs.s,ec.s,t),r=Fo(qs.l,ec.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new We;We.NAMES=l0;var Ho=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hi=new X,bs=new X,Qu=new X,Ts=new X,da=new X,pa=new X,jp=new X,ef=new X,tf=new X,nf=new X,sf=new Ht,rf=new Ht,af=new Ht,Es=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hi.subVectors(e,t),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hi.subVectors(s,t),bs.subVectors(n,t),Qu.subVectors(e,t);let o=Hi.dot(Hi),c=Hi.dot(bs),d=Hi.dot(Qu),f=bs.dot(bs),g=bs.dot(Qu),y=o*f-c*c;if(y===0)return r.set(0,0,0),null;let x=1/y,_=(f*d-c*g)*x,m=(o*g-c*d)*x;return r.set(1-_-m,m,_)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,n,s,r,o,c,d){return this.getBarycoord(e,t,n,s,Ts)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(r,Ts.x),d.addScaledVector(o,Ts.y),d.addScaledVector(c,Ts.z),d)}static getInterpolatedAttribute(e,t,n,s,r,o){return sf.setScalar(0),rf.setScalar(0),af.setScalar(0),sf.fromBufferAttribute(e,t),rf.fromBufferAttribute(e,n),af.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(sf,r.x),o.addScaledVector(rf,r.y),o.addScaledVector(af,r.z),o}static isFrontFacing(e,t,n,s){return Hi.subVectors(n,t),bs.subVectors(e,t),Hi.cross(bs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Hi.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,c;da.subVectors(s,n),pa.subVectors(r,n),ef.subVectors(e,n);let d=da.dot(ef),f=pa.dot(ef);if(d<=0&&f<=0)return t.copy(n);tf.subVectors(e,s);let g=da.dot(tf),y=pa.dot(tf);if(g>=0&&y<=g)return t.copy(s);let x=d*y-g*f;if(x<=0&&d>=0&&g<=0&&d-g>0)return o=d/(d-g),t.copy(n).addScaledVector(da,o);nf.subVectors(e,r);let _=da.dot(nf),m=pa.dot(nf);if(m>=0&&_<=m)return t.copy(r);let C=_*f-d*m;if(C<=0&&f>=0&&m<=0)return c=f/(f-m),t.copy(n).addScaledVector(pa,c);let v=g*m-_*y;if(v<=0&&y-g>=0&&_-m>=0)return jp.subVectors(r,s),c=(y-g)/(y-g+(_-m)),t.copy(s).addScaledVector(jp,c);let M=1/(v+C+x);return o=C*M,c=x*M,t.copy(n).addScaledVector(da,o).addScaledVector(pa,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ai=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tc.copy(n.boundingBox)),tc.applyMatrix4(e.matrixWorld),this.union(tc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),nc.subVectors(this.max,wo),ma.subVectors(e.a,wo),ga.subVectors(e.b,wo),xa.subVectors(e.c,wo),Ys.subVectors(ga,ma),Zs.subVectors(xa,ga),Sr.subVectors(ma,xa);let t=[0,-Ys.z,Ys.y,0,-Zs.z,Zs.y,0,-Sr.z,Sr.y,Ys.z,0,-Ys.x,Zs.z,0,-Zs.x,Sr.z,0,-Sr.x,-Ys.y,Ys.x,0,-Zs.y,Zs.x,0,-Sr.y,Sr.x,0];return!of(t,ma,ga,xa,nc)||(t=[1,0,0,0,1,0,0,0,1],!of(t,ma,ga,xa,nc))?!1:(ic.crossVectors(Ys,Zs),t=[ic.x,ic.y,ic.z],of(t,ma,ga,xa,nc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ws=[new X,new X,new X,new X,new X,new X,new X,new X],Wi=new X,tc=new Ai,ma=new X,ga=new X,xa=new X,Ys=new X,Zs=new X,Sr=new X,wo=new X,nc=new X,ic=new X,br=new X;function of(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){br.fromArray(i,r);let c=s.x*Math.abs(br.x)+s.y*Math.abs(br.y)+s.z*Math.abs(br.z),d=e.dot(br),f=t.dot(br),g=n.dot(br);if(Math.max(-Math.max(d,f,g),Math.min(d,f,g))>c)return!1}return!0}var dn=new X,sc=new rt,Ax=0,Ln=class extends os{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ax++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=e!==void 0?qh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):id(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.array)}};var Wo=class extends Ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xo=class extends Ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends Ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ex=new Ai,Ao=new X,lf=new X,ls=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ex.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(lf)),this.expandByPoint(Ao.copy(e.center).sub(lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cx=0,bi=new Pt,cf=new cn,_a=new X,hi=new Ai,Eo=new Ai,Tn=new X,on=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qg(e)?Xo:Wo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return cf.lookAt(e),cf.updateMatrix(),this.applyMatrix4(cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let c=t[r];Eo.setFromBufferAttribute(c),this.morphTargetsRelative?(Tn.addVectors(hi.min,Eo.min),hi.expandByPoint(Tn),Tn.addVectors(hi.max,Eo.max),hi.expandByPoint(Tn)):(hi.expandByPoint(Eo.min),hi.expandByPoint(Eo.max))}hi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,o=t.length;r<o;r++){let c=t[r],d=this.morphTargetsRelative;for(let f=0,g=c.count;f<g;f++)Tn.fromBufferAttribute(c,f),d&&(_a.fromBufferAttribute(e,f),Tn.add(_a)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],d=[],f=new Uint8Array(n.count);for(let Y=0;Y<n.count;Y++)c[Y]=new X,d[Y]=new X;let g=new X,y=new X,x=new X,_=new rt,m=new rt,C=new rt,v=new X,M=new X;function R(Y,W,$){f[Y]=f[W]=f[$]=1,g.fromBufferAttribute(n,Y),y.fromBufferAttribute(n,W),x.fromBufferAttribute(n,$),_.fromBufferAttribute(r,Y),m.fromBufferAttribute(r,W),C.fromBufferAttribute(r,$),y.sub(g),x.sub(g),m.sub(_),C.sub(_);let ee=1/(m.x*C.y-C.x*m.y);isFinite(ee)&&(v.copy(y).multiplyScalar(C.y).addScaledVector(x,-m.y).multiplyScalar(ee),M.copy(x).multiplyScalar(m.x).addScaledVector(y,-C.x).multiplyScalar(ee),c[Y].add(v),c[W].add(v),c[$].add(v),d[Y].add(M),d[W].add(M),d[$].add(M))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let Y=0,W=O.length;Y<W;++Y){let $=O[Y],ee=$.start,ce=$.count;for(let q=ee,ie=ee+ce;q<ie;q+=3)R(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let I=new X,z=new X,B=new X,w=new X;function L(Y){B.fromBufferAttribute(s,Y),w.copy(B);let W=c[Y];I.copy(W),I.sub(B.multiplyScalar(B.dot(W))).normalize(),z.crossVectors(w,W);let ee=z.dot(d[Y])<0?-1:1;o.setXYZW(Y,I.x,I.y,I.z,ee)}for(let Y=0,W=n.count;Y<W;++Y)f[Y]&&L(Y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let x=0,_=n.count;x<_;x++)n.setXYZ(x,0,0,0);let s=new X,r=new X,o=new X,c=new X,d=new X,f=new X,g=new X,y=new X;if(e)for(let x=0,_=e.count;x<_;x+=3){let m=e.getX(x+0),C=e.getX(x+1),v=e.getX(x+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,C),o.fromBufferAttribute(t,v),g.subVectors(o,r),y.subVectors(s,r),g.cross(y),c.fromBufferAttribute(n,m),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,v),c.add(g),d.add(g),f.add(g),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(C,d.x,d.y,d.z),n.setXYZ(v,f.x,f.y,f.z)}else for(let x=0,_=t.count;x<_;x+=3)s.fromBufferAttribute(t,x+0),r.fromBufferAttribute(t,x+1),o.fromBufferAttribute(t,x+2),g.subVectors(o,r),y.subVectors(s,r),g.cross(y),n.setXYZ(x+0,g.x,g.y,g.z),n.setXYZ(x+1,g.x,g.y,g.z),n.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(c,d){let f=c.array,g=c.itemSize,y=c.normalized,x=new f.constructor(d.length*g),_=0,m=0;for(let C=0,v=d.length;C<v;C++){c.isInterleavedBufferAttribute?_=d[C]*c.data.stride+c.offset:_=d[C]*g;for(let M=0;M<g;M++)x[m++]=f[_++]}return new Ln(x,g,y)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let d=s[c],f=e(d,n);t.setAttribute(c,f)}let r=this.morphAttributes;for(let c in r){let d=[],f=r[c];for(let g=0,y=f.length;g<y;g++){let x=f[g],_=e(x,n);d.push(_)}t.morphAttributes[c]=d}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,d=o.length;c<d;c++){let f=o[c];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let d in n){let f=n[d];e.data.attributes[d]=f.toJSON(e.data)}let s={},r=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],g=[];for(let y=0,x=f.length;y<x;y++){let _=f[y];g.push(_.toJSON(e.data))}g.length>0&&(s[d]=g,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let f in s){let g=s[f];this.setAttribute(f,g.clone(t))}let r=e.morphAttributes;for(let f in r){let g=[],y=r[f];for(let x=0,_=y.length;x<_;x++)g.push(y[x].clone(t));this.morphAttributes[f]=g}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let f=0,g=o.length;f<g;f++){let y=o[f];this.addGroup(y.start,y.count,y.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qf,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Qp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Qp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=rr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Kn=new X,qo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?qh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):id(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.data.array)}},hf=new X,Rx=new X,Px=new ht,Xi=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hf.subVectors(n,t).cross(Rx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Px.getNormalMatrix(e),s=this.coplanarPoint(hf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ix=0,Ei=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Ya,this.side=ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Df,this.blendDst=Nf,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let d=r[c];delete d.metadata,o.push(d)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ar=class extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},va,Co=new X,ya=new X,Ma=new X,Sa=new rt,Ro=new rt,c0=new Pt,rc=new X,Po=new X,ac=new X,em=new rt,uf=new rt,tm=new rt,Is=class extends cn{constructor(e=new Ar){if(super(),this.isSprite=!0,this.type="Sprite",va===void 0){va=new on;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Gc(t,5);va.setIndex([0,1,2,0,2,3]),va.setAttribute("position",new qo(n,3,0,!1)),va.setAttribute("uv",new qo(n,2,3,!1))}this.geometry=va,this.material=e,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ya.setFromMatrixScale(this.matrixWorld),c0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ma.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ya.multiplyScalar(-Ma.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;oc(rc.set(-.5,-.5,0),Ma,o,ya,s,r),oc(Po.set(.5,-.5,0),Ma,o,ya,s,r),oc(ac.set(.5,.5,0),Ma,o,ya,s,r),em.set(0,0),uf.set(1,0),tm.set(1,1);let c=e.ray.intersectTriangle(rc,Po,ac,!1,Co);if(c===null&&(oc(Po.set(-.5,.5,0),Ma,o,ya,s,r),uf.set(0,1),c=e.ray.intersectTriangle(rc,ac,Po,!1,Co),c===null))return;let d=e.ray.origin.distanceTo(Co);d<e.near||d>e.far||t.push({distance:d,point:Co.clone(),uv:Es.getInterpolation(Co,rc,Po,ac,em,uf,tm,new rt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function oc(i,e,t,n,s,r){Sa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ro.x=r*Sa.x-s*Sa.y,Ro.y=s*Sa.x+r*Sa.y):Ro.copy(Sa),i.copy(e),i.x+=Ro.x,i.y+=Ro.y,i.applyMatrix4(c0)}var As=new X,ff=new X,lc=new X,cc=new X,Er=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,As)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=As.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(As.copy(this.origin).addScaledVector(this.direction,t),As.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ff.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),cc.copy(this.origin).sub(ff);let r=e.distanceTo(t)*.5,o=-this.direction.dot(lc),c=cc.dot(this.direction),d=-cc.dot(lc),f=cc.lengthSq(),g=Math.abs(1-o*o),y,x,_,m;if(g>0)if(y=o*d-c,x=o*c-d,m=r*g,y>=0)if(x>=-m)if(x<=m){let C=1/g;y*=C,x*=C,_=y*(y+o*x+2*c)+x*(o*y+x+2*d)+f}else x=r,y=Math.max(0,-(o*x+c)),_=-y*y+x*(x+2*d)+f;else x=-r,y=Math.max(0,-(o*x+c)),_=-y*y+x*(x+2*d)+f;else x<=-m?(y=Math.max(0,-(-o*r+c)),x=y>0?-r:Math.min(Math.max(-r,-d),r),_=-y*y+x*(x+2*d)+f):x<=m?(y=0,x=Math.min(Math.max(-r,-d),r),_=x*(x+2*d)+f):(y=Math.max(0,-(o*r+c)),x=y>0?r:Math.min(Math.max(-r,-d),r),_=-y*y+x*(x+2*d)+f);else x=o>0?-r:r,y=Math.max(0,-(o*x+c)),_=-y*y+x*(x+2*d)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,y),s&&s.copy(ff).addScaledVector(lc,x),_}intersectSphere(e,t){if(e.radius<0)return null;As.subVectors(e.center,this.origin);let n=As.dot(this.direction),s=As.dot(As)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,d=n+o;return d<0?null:c<0?this.at(d,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,c,d,f=1/this.direction.x,g=1/this.direction.y,y=1/this.direction.z,x=this.origin;return f>=0?(n=(e.min.x-x.x)*f,s=(e.max.x-x.x)*f):(n=(e.max.x-x.x)*f,s=(e.min.x-x.x)*f),g>=0?(r=(e.min.y-x.y)*g,o=(e.max.y-x.y)*g):(r=(e.max.y-x.y)*g,o=(e.min.y-x.y)*g),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),y>=0?(c=(e.min.z-x.z)*y,d=(e.max.z-x.z)*y):(c=(e.max.z-x.z)*y,d=(e.min.z-x.z)*y),n>d||c>s)||((c>n||n!==n)&&(n=c),(d<s||s!==s)&&(s=d),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,As)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,c=this.direction,d=c.x,f=c.y,g=c.z,y=e.x-o.x,x=e.y-o.y,_=e.z-o.z,m=t.x-o.x,C=t.y-o.y,v=t.z-o.z,M=n.x-o.x,R=n.y-o.y,O=n.z-o.z,I=Math.abs(d),z=Math.abs(f),B=Math.abs(g),w,L,Y,W,$,ee,ce,q,ie,de,le,ye;if(I>=z&&I>=B?(Y=d,ee=y,ie=m,ye=M,d>=0?(w=f,L=g,W=x,$=_,ce=C,q=v,de=R,le=O):(w=g,L=f,W=_,$=x,ce=v,q=C,de=O,le=R)):z>=B?(Y=f,ee=x,ie=C,ye=R,f>=0?(w=g,L=d,W=_,$=y,ce=v,q=m,de=O,le=M):(w=d,L=g,W=y,$=_,ce=m,q=v,de=M,le=O)):(Y=g,ee=_,ie=v,ye=O,g>=0?(w=d,L=f,W=y,$=x,ce=m,q=C,de=M,le=R):(w=f,L=d,W=x,$=y,ce=C,q=m,de=R,le=M)),Y===0)return null;let pe=w/Y,re=L/Y,j=1/Y,Xe=W-pe*ee,Me=$-re*ee,he=ce-pe*ie,Ne=q-re*ie,Ge=de-pe*ye,nt=le-re*ye,Ue=Ge*Ne-nt*he,Ke=Xe*nt-Me*Ge,Ct=he*Me-Ne*Xe;if(s){if(Ue<0||Ke<0||Ct<0)return null}else if((Ue<0||Ke<0||Ct<0)&&(Ue>0||Ke>0||Ct>0))return null;let st=Ue+Ke+Ct;if(st===0)return null;let at=j*(Ue*ee+Ke*ie+Ct*ye);return(st>0?at<0:at>0)?null:this.at(at/st,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},di=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nm=new Pt,Tr=new Er,hc=new ls,im=new X,uc=new X,fc=new X,dc=new X,df=new X,pc=new X,sm=new X,mc=new X,jt=class extends cn{constructor(e=new on,t=new di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(r&&c){pc.set(0,0,0);for(let d=0,f=r.length;d<f;d++){let g=c[d],y=r[d];g!==0&&(df.fromBufferAttribute(y,e),o?pc.addScaledVector(df,g):pc.addScaledVector(df.sub(t),g))}t.add(pc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),Tr.copy(e.ray).recast(e.near),!(hc.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(hc,im)===null||Tr.origin.distanceToSquared(im)>(e.far-e.near)**2))&&(nm.copy(r).invert(),Tr.copy(e.ray).applyMatrix4(nm),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,c=r.index,d=r.attributes.position,f=r.attributes.uv,g=r.attributes.uv1,y=r.attributes.normal,x=r.groups,_=r.drawRange;if(c!==null)if(Array.isArray(o))for(let m=0,C=x.length;m<C;m++){let v=x[m],M=o[v.materialIndex],R=Math.max(v.start,_.start),O=Math.min(c.count,Math.min(v.start+v.count,_.start+_.count));for(let I=R,z=O;I<z;I+=3){let B=c.getX(I),w=c.getX(I+1),L=c.getX(I+2);s=gc(this,M,e,n,f,g,y,B,w,L),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,_.start),C=Math.min(c.count,_.start+_.count);for(let v=m,M=C;v<M;v+=3){let R=c.getX(v),O=c.getX(v+1),I=c.getX(v+2);s=gc(this,o,e,n,f,g,y,R,O,I),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(o))for(let m=0,C=x.length;m<C;m++){let v=x[m],M=o[v.materialIndex],R=Math.max(v.start,_.start),O=Math.min(d.count,Math.min(v.start+v.count,_.start+_.count));for(let I=R,z=O;I<z;I+=3){let B=I,w=I+1,L=I+2;s=gc(this,M,e,n,f,g,y,B,w,L),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,_.start),C=Math.min(d.count,_.start+_.count);for(let v=m,M=C;v<M;v+=3){let R=v,O=v+1,I=v+2;s=gc(this,o,e,n,f,g,y,R,O,I),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Lx(i,e,t,n,s,r,o,c){let d;if(e.side===jn?d=n.intersectTriangle(o,r,s,!0,c):d=n.intersectTriangle(s,r,o,e.side===ir,c),d===null)return null;mc.copy(c),mc.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(mc);return f<t.near||f>t.far?null:{distance:f,point:mc.clone(),object:i}}function gc(i,e,t,n,s,r,o,c,d,f){i.getVertexPosition(c,uc),i.getVertexPosition(d,fc),i.getVertexPosition(f,dc);let g=Lx(i,e,t,n,uc,fc,dc,sm);if(g){let y=new X;Es.getBarycoord(sm,uc,fc,dc,y),s&&(g.uv=Es.getInterpolatedAttribute(s,c,d,f,y,new rt)),r&&(g.uv1=Es.getInterpolatedAttribute(r,c,d,f,y,new rt)),o&&(g.normal=Es.getInterpolatedAttribute(o,c,d,f,y,new X),g.normal.dot(n.direction)>0&&g.normal.multiplyScalar(-1));let x={a:c,b:d,c:f,normal:new X,materialIndex:0};Es.getNormal(uc,fc,dc,x.normal),g.face=x,g.barycoord=y}return g}var Ks=class extends $n{constructor(e=null,t=1,n=1,s,r,o,c,d,f=pn,g=pn,y,x){super(null,o,c,d,f,g,s,r,y,x),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yo=class extends Ln{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ba=new Pt,rm=new Pt,xc=[],am=new Ai,Dx=new Pt,Io=new jt,Lo=new ls,Cr=class extends jt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),am.copy(e.boundingBox).applyMatrix4(ba),this.boundingBox.union(am)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ba),Lo.copy(e.boundingSphere).applyMatrix4(ba),this.boundingSphere.union(Lo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[o+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lo.copy(this.boundingSphere),Lo.applyMatrix4(n),e.ray.intersectsSphere(Lo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ba),rm.multiplyMatrices(n,ba),Io.matrixWorld=rm,Io.raycast(e,xc);for(let o=0,c=xc.length;o<c;o++){let d=xc[o];d.instanceId=r,d.object=this,t.push(d)}xc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(s*this.count),s,this.count,$a,si));let r=this.morphTexture.source.data.data,o=0;for(let f=0;f<n.length;f++)o+=n[f];let c=this.geometry.morphTargetsRelative?1:1-o,d=s*e;return r[d]=c,r.set(n,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wr=new ls,Nx=new rt(.5,.5),_c=new X,$s=class{constructor(e=new Xi,t=new Xi,n=new Xi,s=new Xi,r=new Xi,o=new Xi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let s=this.planes,r=e.elements,o=r[0],c=r[1],d=r[2],f=r[3],g=r[4],y=r[5],x=r[6],_=r[7],m=r[8],C=r[9],v=r[10],M=r[11],R=r[12],O=r[13],I=r[14],z=r[15];if(s[0].setComponents(f-o,_-g,M-m,z-R).normalize(),s[1].setComponents(f+o,_+g,M+m,z+R).normalize(),s[2].setComponents(f+c,_+y,M+C,z+O).normalize(),s[3].setComponents(f-c,_-y,M-C,z-O).normalize(),n)s[4].setComponents(d,x,v,I).normalize(),s[5].setComponents(f-d,_-x,M-v,z-I).normalize();else if(s[4].setComponents(f-d,_-x,M-v,z-I).normalize(),t===Ti)s[5].setComponents(f+d,_+x,M+v,z+I).normalize();else if(t===Ia)s[5].setComponents(d,x,v,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(e){wr.center.set(0,0,0);let t=Nx.distanceTo(e.center);return wr.radius=.7071067811865476+t,wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_c.x=s.normal.x>0?e.max.x:e.min.x,_c.y=s.normal.y>0?e.max.y:e.min.y,_c.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_c)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},om=new Pt,Hc=class i{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];om.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new $s),n[s].setFromProjectionMatrix(om,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new $s),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Rr=class extends Ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wc=new X,Xc=new X,lm=new Pt,Do=new Er,vc=new ls,pf=new X,cm=new X,Oa=class extends cn{constructor(e=new on,t=new Rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wc.fromBufferAttribute(t,s-1),Xc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wc.distanceTo(Xc);e.setAttribute("lineDistance",new Dt(n,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,e.ray.intersectsSphere(vc)===!1)return;lm.copy(s).invert(),Do.copy(e.ray).applyMatrix4(lm);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,f=this.isLineSegments?2:1,g=n.index,x=n.attributes.position;if(g!==null){let _=Math.max(0,o.start),m=Math.min(g.count,o.start+o.count);for(let C=_,v=m-1;C<v;C+=f){let M=g.getX(C),R=g.getX(C+1),O=yc(this,e,Do,d,M,R,C);O&&t.push(O)}if(this.isLineLoop){let C=g.getX(m-1),v=g.getX(_),M=yc(this,e,Do,d,C,v,m-1);M&&t.push(M)}}else{let _=Math.max(0,o.start),m=Math.min(x.count,o.start+o.count);for(let C=_,v=m-1;C<v;C+=f){let M=yc(this,e,Do,d,C,C+1,C);M&&t.push(M)}if(this.isLineLoop){let C=yc(this,e,Do,d,m-1,_,m-1);C&&t.push(C)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function yc(i,e,t,n,s,r,o){let c=i.geometry.attributes.position;if(Wc.fromBufferAttribute(c,s),Xc.fromBufferAttribute(c,r),t.distanceSqToSegment(Wc,Xc,pf,cm)>n)return;pf.applyMatrix4(i.matrixWorld);let f=e.ray.origin.distanceTo(pf);if(!(f<e.near||f>e.far))return{distance:f,point:cm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var hm=new X,um=new X,Zo=class extends Oa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hm.fromBufferAttribute(t,s),um.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hm.distanceTo(um);e.setAttribute("lineDistance",new Dt(n,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Pr=class extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fm=new Pt,Tf=new Er,Mc=new ls,Sc=new X,Ba=class extends cn{constructor(e=new on,t=new Pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(s),Mc.radius+=r,e.ray.intersectsSphere(Mc)===!1)return;fm.copy(s).invert(),Tf.copy(e.ray).applyMatrix4(fm);let c=r/((this.scale.x+this.scale.y+this.scale.z)/3),d=c*c,f=n.index,y=n.attributes.position;if(f!==null){let x=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let m=x,C=_;m<C;m++){let v=f.getX(m);Sc.fromBufferAttribute(y,v),dm(Sc,v,d,s,e,t,this)}}else{let x=Math.max(0,o.start),_=Math.min(y.count,o.start+o.count);for(let m=x,C=_;m<C;m++)Sc.fromBufferAttribute(y,m),dm(Sc,m,d,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function dm(i,e,t,n,s,r,o){let c=Tf.distanceSqToPoint(i);if(c<t){let d=new X;Tf.closestPointToPoint(i,d),d.applyMatrix4(n);let f=s.ray.origin.distanceTo(d);if(f<s.near||f>s.far)return;r.push({distance:f,distanceToRay:Math.sqrt(c),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Jo=class extends $n{constructor(e=[],t=Or,n,s,r,o,c,d,f,g){super(e,t,n,s,r,o,c,d,f,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cs=class extends $n{constructor(e,t,n,s,r,o,c,d,f){super(e,t,n,s,r,o,c,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends $n{constructor(e,t,n=Yi,s,r,o,c=pn,d=pn,f,g=Rs,y=1){if(g!==Rs&&g!==Us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let x={width:e,height:t,depth:y};super(x,s,r,o,c,d,g,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Na(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ko=class extends qi{constructor(e,t=Yi,n=Or,s,r,o=pn,c=pn,d,f=Rs){let g={width:e,height:e,depth:1},y=[g,g,g,g,g,g];super(e,e,t,n,s,r,o,c,d,f),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$o=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},js=class i extends on{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let d=[],f=[],g=[],y=[],x=0,_=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(d),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(g,3)),this.setAttribute("uv",new Dt(y,2));function m(C,v,M,R,O,I,z,B,w,L,Y){let W=I/w,$=z/L,ee=I/2,ce=z/2,q=B/2,ie=w+1,de=L+1,le=0,ye=0,pe=new X;for(let re=0;re<de;re++){let j=re*$-ce;for(let Xe=0;Xe<ie;Xe++){let Me=Xe*W-ee;pe[C]=Me*R,pe[v]=j*O,pe[M]=q,f.push(pe.x,pe.y,pe.z),pe[C]=0,pe[v]=0,pe[M]=B>0?1:-1,g.push(pe.x,pe.y,pe.z),y.push(Xe/w),y.push(1-re/L),le+=1}}for(let re=0;re<L;re++)for(let j=0;j<w;j++){let Xe=x+j+ie*re,Me=x+j+ie*(re+1),he=x+(j+1)+ie*(re+1),Ne=x+(j+1)+ie*re;d.push(Xe,Me,Ne),d.push(Me,he,Ne),ye+=6}c.addGroup(_,ye,Y),_+=ye,x+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ls=class i extends on{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,c=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:d};let f=this;s=Math.floor(s),r=Math.floor(r);let g=[],y=[],x=[],_=[],m=0,C=[],v=n/2,M=0;R(),o===!1&&(e>0&&O(!0),t>0&&O(!1)),this.setIndex(g),this.setAttribute("position",new Dt(y,3)),this.setAttribute("normal",new Dt(x,3)),this.setAttribute("uv",new Dt(_,2));function R(){let I=new X,z=new X,B=0,w=(t-e)/n;for(let L=0;L<=r;L++){let Y=[],W=L/r,$=W*(t-e)+e;for(let ee=0;ee<=s;ee++){let ce=ee/s,q=ce*d+c,ie=Math.sin(q),de=Math.cos(q);z.x=$*ie,z.y=-W*n+v,z.z=$*de,y.push(z.x,z.y,z.z),I.set(ie,w,de).normalize(),x.push(I.x,I.y,I.z),_.push(ce,1-W),Y.push(m++)}C.push(Y)}for(let L=0;L<s;L++)for(let Y=0;Y<r;Y++){let W=C[Y][L],$=C[Y+1][L],ee=C[Y+1][L+1],ce=C[Y][L+1];(e>0||Y!==0)&&(g.push(W,$,ce),B+=3),(t>0||Y!==r-1)&&(g.push($,ee,ce),B+=3)}f.addGroup(M,B,0),M+=B}function O(I){let z=m,B=new rt,w=new X,L=0,Y=I===!0?e:t,W=I===!0?1:-1;for(let ee=1;ee<=s;ee++)y.push(0,v*W,0),x.push(0,W,0),_.push(.5,.5),m++;let $=m;for(let ee=0;ee<=s;ee++){let q=ee/s*d+c,ie=Math.cos(q),de=Math.sin(q);w.x=Y*de,w.y=v*W,w.z=Y*ie,y.push(w.x,w.y,w.z),x.push(0,W,0),B.x=ie*.5+.5,B.y=de*.5*W+.5,_.push(B.x,B.y),m++}for(let ee=0;ee<s;ee++){let ce=z+ee,q=$+ee;I===!0?g.push(q,q+1,ce):g.push(q+1,q,ce),L+=3}f.addGroup(M,L,I===!0?1:2),M+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jo=class i extends on{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];c(s),f(n),g(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(R){let O=new X,I=new X,z=new X;for(let B=0;B<t.length;B+=3)_(t[B+0],O),_(t[B+1],I),_(t[B+2],z),d(O,I,z,R)}function d(R,O,I,z){let B=z+1,w=[];for(let L=0;L<=B;L++){w[L]=[];let Y=R.clone().lerp(I,L/B),W=O.clone().lerp(I,L/B),$=B-L;for(let ee=0;ee<=$;ee++)ee===0&&L===B?w[L][ee]=Y:w[L][ee]=Y.clone().lerp(W,ee/$)}for(let L=0;L<B;L++)for(let Y=0;Y<2*(B-L)-1;Y++){let W=Math.floor(Y/2);Y%2===0?(x(w[L][W+1]),x(w[L+1][W]),x(w[L][W])):(x(w[L][W+1]),x(w[L+1][W+1]),x(w[L+1][W]))}}function f(R){let O=new X;for(let I=0;I<r.length;I+=3)O.x=r[I+0],O.y=r[I+1],O.z=r[I+2],O.normalize().multiplyScalar(R),r[I+0]=O.x,r[I+1]=O.y,r[I+2]=O.z}function g(){let R=new X;for(let O=0;O<r.length;O+=3){R.x=r[O+0],R.y=r[O+1],R.z=r[O+2];let I=v(R)/2/Math.PI+.5,z=M(R)/Math.PI+.5;o.push(I,1-z)}m(),y()}function y(){for(let R=0;R<o.length;R+=6){let O=o[R+0],I=o[R+2],z=o[R+4],B=Math.max(O,I,z),w=Math.min(O,I,z);B>.9&&w<.1&&(O<.2&&(o[R+0]+=1),I<.2&&(o[R+2]+=1),z<.2&&(o[R+4]+=1))}}function x(R){r.push(R.x,R.y,R.z)}function _(R,O){let I=R*3;O.x=e[I+0],O.y=e[I+1],O.z=e[I+2]}function m(){let R=new X,O=new X,I=new X,z=new X,B=new rt,w=new rt,L=new rt;for(let Y=0,W=0;Y<r.length;Y+=9,W+=6){R.set(r[Y+0],r[Y+1],r[Y+2]),O.set(r[Y+3],r[Y+4],r[Y+5]),I.set(r[Y+6],r[Y+7],r[Y+8]),B.set(o[W+0],o[W+1]),w.set(o[W+2],o[W+3]),L.set(o[W+4],o[W+5]),z.copy(R).add(O).add(I).divideScalar(3);let $=v(z);C(B,W+0,R,$),C(w,W+2,O,$),C(L,W+4,I,$)}}function C(R,O,I,z){z<0&&R.x===1&&(o[O]=R.x-1),I.x===0&&I.z===0&&(o[O]=z/2/Math.PI+.5)}function v(R){return Math.atan2(R.z,-R.x)}function M(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Qo=class i extends jo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var qc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let c=0,d=r-1,f;for(;c<=d;)if(s=Math.floor(c+(d-c)/2),f=n[s]-o,f<0)c=s+1;else if(f>0)d=s-1;else{d=s;break}if(s=d,n[s]===o)return s/(r-1);let g=n[s],x=n[s+1]-g,_=(o-g)/x;return(s+_)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),c=this.getPoint(r),d=t||(o.isVector2?new rt:new X);return d.copy(c).sub(o).normalize(),d}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,s=[],r=[],o=[],c=new X,d=new Pt;for(let _=0;_<=e;_++){let m=_/e;s[_]=this.getTangentAt(m,new X)}r[0]=new X,o[0]=new X;let f=Number.MAX_VALUE,g=Math.abs(s[0].x),y=Math.abs(s[0].y),x=Math.abs(s[0].z);g<=f&&(f=g,n.set(1,0,0)),y<=f&&(f=y,n.set(0,1,0)),x<=f&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),o[0].crossVectors(s[0],r[0]);for(let _=1;_<=e;_++){if(r[_]=r[_-1].clone(),o[_]=o[_-1].clone(),c.crossVectors(s[_-1],s[_]),c.length()>Number.EPSILON){c.normalize();let m=Math.acos(_t(s[_-1].dot(s[_]),-1,1));r[_].applyMatrix4(d.makeRotationAxis(c,m))}o[_].crossVectors(s[_],r[_])}if(t===!0){let _=Math.acos(_t(r[0].dot(r[e]),-1,1));_/=e,s[0].dot(c.crossVectors(r[0],r[e]))>0&&(_=-_);for(let m=1;m<=e;m++)r[m].applyMatrix4(d.makeRotationAxis(s[m],_*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function rd(){let i=0,e=0,t=0,n=0;function s(r,o,c,d){i=r,e=c,t=-3*r+3*o-2*c-d,n=2*r-2*o+c+d}return{initCatmullRom:function(r,o,c,d,f){s(o,c,f*(c-r),f*(d-o))},initNonuniformCatmullRom:function(r,o,c,d,f,g,y){let x=(o-r)/f-(c-r)/(f+g)+(c-o)/g,_=(c-o)/g-(d-o)/(g+y)+(d-c)/y;x*=g,_*=g,s(o,c,x,_)},calc:function(r){let o=r*r,c=o*r;return i+e*r+t*o+n*c}}}var pm=new X,mm=new X,mf=new rd,gf=new rd,xf=new rd,el=class extends qc{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new X){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,c=Math.floor(o),d=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:d===0&&c===r-1&&(c=r-2,d=1);let f,g;this.closed||c>0?f=s[(c-1)%r]:(mm.subVectors(s[0],s[1]).add(s[0]),f=mm);let y=s[c%r],x=s[(c+1)%r];if(this.closed||c+2<r?g=s[(c+2)%r]:(pm.subVectors(s[r-1],s[r-2]).add(s[r-1]),g=pm),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,m=Math.pow(f.distanceToSquared(y),_),C=Math.pow(y.distanceToSquared(x),_),v=Math.pow(x.distanceToSquared(g),_);C<1e-4&&(C=1),m<1e-4&&(m=C),v<1e-4&&(v=C),mf.initNonuniformCatmullRom(f.x,y.x,x.x,g.x,m,C,v),gf.initNonuniformCatmullRom(f.y,y.y,x.y,g.y,m,C,v),xf.initNonuniformCatmullRom(f.z,y.z,x.z,g.z,m,C,v)}else this.curveType==="catmullrom"&&(mf.initCatmullRom(f.x,y.x,x.x,g.x,this.tension),gf.initCatmullRom(f.y,y.y,x.y,g.y,this.tension),xf.initCatmullRom(f.z,y.z,x.z,g.z,this.tension));return n.set(mf.calc(d),gf.calc(d),xf.calc(d)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new X().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var za=class i extends jo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ci=class i extends on{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,c=Math.floor(n),d=Math.floor(s),f=c+1,g=d+1,y=e/c,x=t/d,_=[],m=[],C=[],v=[];for(let M=0;M<g;M++){let R=M*x-o;for(let O=0;O<f;O++){let I=O*y-r;m.push(I,-R,0),C.push(0,0,1),v.push(O/c),v.push(1-M/d)}}for(let M=0;M<d;M++)for(let R=0;R<c;R++){let O=R+f*M,I=R+f*(M+1),z=R+1+f*(M+1),B=R+1+f*M;_.push(O,I,B),_.push(I,z,B)}this.setIndex(_),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(C,3)),this.setAttribute("uv",new Dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ka=class i extends on{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let c=[],d=[],f=[],g=[],y=e,x=(t-e)/s,_=new X,m=new rt;for(let C=0;C<=s;C++){for(let v=0;v<=n;v++){let M=r+v/n*o;_.x=y*Math.cos(M),_.y=y*Math.sin(M),d.push(_.x,_.y,_.z),f.push(0,0,1),m.x=(_.x/t+1)/2,m.y=(_.y/t+1)/2,g.push(m.x,m.y)}y+=x}for(let C=0;C<s;C++){let v=C*(n+1);for(let M=0;M<n;M++){let R=M+v,O=R,I=R+n+1,z=R+n+2,B=R+1;c.push(O,I,B),c.push(I,z,B)}}this.setIndex(c),this.setAttribute("position",new Dt(d,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ir=class i extends on{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let d=Math.min(o+c,Math.PI),f=0,g=[],y=new X,x=new X,_=[],m=[],C=[],v=[];for(let M=0;M<=n;M++){let R=[],O=M/n,I=o+O*c,z=e*Math.cos(I),B=Math.sqrt(e*e-z*z),w=0;M===0&&o===0?w=.5/t:M===n&&d===Math.PI&&(w=-.5/t);for(let L=0;L<=t;L++){let Y=L/t,W=s+Y*r;y.x=-B*Math.cos(W),y.y=z,y.z=B*Math.sin(W),m.push(y.x,y.y,y.z),x.copy(y).normalize(),C.push(x.x,x.y,x.z),v.push(Y+w,1-O),R.push(f++)}g.push(R)}for(let M=0;M<n;M++)for(let R=0;R<t;R++){let O=g[M][R+1],I=g[M][R],z=g[M+1][R],B=g[M+1][R+1];(M!==0||o>0)&&_.push(O,I,B),(M!==n-1||d<Math.PI)&&_.push(I,z,B)}this.setIndex(_),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(C,3)),this.setAttribute("uv",new Dt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function zr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gm(s))s.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gm(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=zr(i[t]);for(let s in n)e[s]=n[s]}return e}function gm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ux(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ad(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var h0={clone:zr,merge:Xn},Fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fx,this.fragmentShader=Ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zr(e.uniforms),this.uniformsGroups=Ux(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new X().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yc=class extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qs=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Va=class extends Ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=ah,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ga=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Km,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zc=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var tl=class extends Rr{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Ta(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var er=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let d=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jc=class extends er{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mf,endingEnd:Mf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,c=s[r],d=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Sf:r=e,c=2*t-n;break;case bf:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(d===void 0)switch(this.getSettings_().endingEnd){case Sf:o=e,d=2*n-t;break;case bf:o=1,d=n+s[1]-s[0];break;default:o=e-1,d=t}let f=(n-t)*.5,g=this.valueSize;this._weightPrev=f/(t-c),this._weightNext=f/(d-n),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,d=e*c,f=d-c,g=this._offsetPrev,y=this._offsetNext,x=this._weightPrev,_=this._weightNext,m=(n-t)/(s-t),C=m*m,v=C*m,M=-x*v+2*x*C-x*m,R=(1+x)*v+(-1.5-2*x)*C+(-.5+x)*m+1,O=(-1-_)*v+(1.5+_)*C+.5*m,I=_*v-_*C;for(let z=0;z!==c;++z)r[z]=M*o[g+z]+R*o[f+z]+O*o[d+z]+I*o[y+z];return r}},Kc=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,d=e*c,f=d-c,g=(n-t)/(s-t),y=1-g;for(let x=0;x!==c;++x)r[x]=o[f+x]*y+o[d+x]*g;return r}},$c=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},jc=class extends er{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,d=e*c,f=d-c,g=this.inTangents,y=this.outTangents;if(!g||!y){let m=(n-t)/(s-t),C=1-m;for(let v=0;v!==c;++v)r[v]=o[f+v]*C+o[d+v]*m;return r}let x=c*2,_=e-1;for(let m=0;m!==c;++m){let C=o[f+m],v=o[d+m],M=_*x+m*2,R=y[M],O=y[M+1],I=e*x+m*2,z=g[I],B=g[I+1],w=zx(n,t,R,z,s);r[m]=u0(w,C,O,B,v)}return r}};function u0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Bx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function zx(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let c=u0(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let d=Bx(r,e,t,n,s);if(Math.abs(d)<1e-10)break;r=Math.max(0,Math.min(1,r-c/d))}return r}var mi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ta(t,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ta(e.times,Array),values:Ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),bc(e.settings)&&(n.settings={inTangents:Ta(e.settings.inTangents,Array),outTangents:Ta(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Oo:t=this.InterpolantFactoryMethodDiscrete;break;case Bc:t=this.InterpolantFactoryMethodLinear;break;case Ec:t=this.InterpolantFactoryMethodSmooth;break;case yf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oo;case this.InterpolantFactoryMethodLinear:return Bc;case this.InterpolantFactoryMethodSmooth:return Ec;case this.InterpolantFactoryMethodBezier:return yf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;bc(this.settings)&&(xm(this.settings.inTangents,e),xm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;bc(this.settings)&&(_m(this.settings.inTangents,e),_m(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==r;c++){let d=n[c];if(typeof d=="number"&&isNaN(d)){ct("KeyframeTrack: Time is not a valid number.",this,c,d),e=!1;break}if(o!==null&&o>d){ct("KeyframeTrack: Out of order keys.",this,c,d,o),e=!1;break}o=d}if(s!==void 0&&ex(s))for(let c=0,d=s.length;c!==d;++c){let f=s[c];if(isNaN(f)){ct("KeyframeTrack: Value is not a valid number.",this,c,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ec,r=e.length-1,o=1;for(let c=1;c<r;++c){let d=!1,f=e[c],g=e[c+1];if(f!==g&&(c!==1||f!==e[0]))if(s)d=!0;else{let y=c*n,x=y-n,_=y+n;for(let m=0;m!==n;++m){let C=t[y+m];if(C!==t[x+m]||C!==t[_+m]){d=!0;break}}}if(d){if(c!==o){e[o]=e[c];let y=c*n,x=o*n;for(let _=0;_!==n;++_)t[x+_]=t[y+_]}++o}}if(r>0){e[o]=e[r];for(let c=r*n,d=o*n,f=0;f!==n;++f)t[d+f]=t[c+f];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,bc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function _m(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Bc;var tr=class extends mi{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="bool";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Oo;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};Qc.prototype.ValueTypeName="color";var eh=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};eh.prototype.ValueTypeName="number";var th=class extends er{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,d=(n-t)/(s-t),f=e*c;for(let g=f+c;f!==g;f+=4)wi.slerpFlat(r,0,o,f-c,o,f,d);return r}},nl=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new th(this.times,this.values,this.getValueSize(),e)}};nl.prototype.ValueTypeName="quaternion";nl.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends mi{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=Oo;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var nh=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};nh.prototype.ValueTypeName="vector";var ih=class{constructor(e,t,n){let s=this,r=!1,o=0,c=0,d,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(g){c++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,c),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),d?d(g):g},this.setURLModifier=function(g){return d=g,this},this.addHandler=function(g,y){return f.push(g,y),this},this.removeHandler=function(g){let y=f.indexOf(g);return y!==-1&&f.splice(y,2),this},this.getHandler=function(g){for(let y=0,x=f.length;y<x;y+=2){let _=f[y],m=f[y+1];if(_.global&&(_.lastIndex=0),_.test(g))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},f0=new ih,sh=class{constructor(e){this.manager=e!==void 0?e:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends cn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Wa=class extends Ha{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_f=new Pt,vm=new X,ym=new X,il=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;vm.setFromMatrixPosition(e.matrixWorld),t.position.copy(vm),ym.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ym),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){_f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(_f,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,c=s?s.w/r.y:1,d=s?s.x/r.x:0,f=s?s.y/r.y:0;e.coordinateSystem===Ia||e.reversedDepth?t.set(.5*o,0,0,.5*o+d,0,.5*c,0,.5*c+f,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+d,0,.5*c,0,.5*c+f,0,0,.5,.5,0,0,0,1),t.multiply(_f)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tc=new X,wc=new wi,rs=new X,sl=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tc,wc,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,wc,rs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Tc,wc,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,wc,rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Js=new X,Mm=new rt,Sm=new rt,ii=class extends sl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Da*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,Mm,Sm),t.subVectors(Sm,Mm)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let d=o.fullWidth,f=o.fullHeight;r+=o.offsetX*s/d,t-=o.offsetY*n/f,s*=o.width/d,n*=o.height/f}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wf=class extends il{constructor(){super(new ii(90,1,.5,500)),this.isPointLightShadow=!0}},Lr=class extends Ha{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ds=class extends sl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,c=s+t,d=s-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=f*this.view.offsetX,o=r+f*this.view.width,c-=g*this.view.offsetY,d=c-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Af=class extends il{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Dr=class extends Ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(cn.DEFAULT_UP),this.updateMatrix(),this.target=new cn,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wa=-90,Aa=1,Xa=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ii(wa,Aa,e,t);s.layers=this.layers,this.add(s);let r=new ii(wa,Aa,e,t);r.layers=this.layers,this.add(r);let o=new ii(wa,Aa,e,t);o.layers=this.layers,this.add(o);let c=new ii(wa,Aa,e,t);c.layers=this.layers,this.add(c);let d=new ii(wa,Aa,e,t);d.layers=this.layers,this.add(d);let f=new ii(wa,Aa,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,c,d]=t;for(let f of t)this.remove(f);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,d,f,g]=this.children,y=e.getRenderTarget(),x=e.getActiveCubeFace(),_=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=C,e.setRenderTarget(n,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(y,x,_),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},rh=class extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var od="\\[\\]\\.:\\/",kx=new RegExp("["+od+"]","g"),ld="[^"+od+"]",Vx="[^"+od.replace("\\.","")+"]",Gx=/((?:WC+[\/:])*)/.source.replace("WC",ld),Hx=/(WCOD+)?/.source.replace("WCOD",Vx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),qx=new RegExp("^"+Gx+Hx+Wx+Xx+"$"),Yx=["material","materials","bones","map"],Ef=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kx,"")}static parseTrackName(e){let t=qx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===t||c.uuid===t)return c;let d=n(c.children);if(d)return d}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let g=0;g<e.length;g++)if(e[g].name===f){f=g;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let o=e[s];if(o===void 0){let f=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}d=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(d=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Ef;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HM=new Float32Array(1);var bm=new Pt,rl=class{constructor(e,t,n=0,s=1/0){this.ray=new Er(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ua,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bm),this}intersectObject(e,t=!0,n=[]){return Cf(e,this,n,t),n.sort(Tm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Cf(e[s],this,n,t);return n.sort(Tm),n}};function Tm(i,e){return i.distance-e.distance}function Cf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,c=r.length;o<c;o++)Cf(r[o],e,t,!0)}}var Rf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var wm=new X,Ac=new X,Ea=new X,Ca=new X,vf=new X,Zx=new X,Jx=new X,al=class{constructor(e=new X,t=new X){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){wm.subVectors(e,this.start),Ac.subVectors(this.end,this.start);let n=Ac.dot(Ac);if(n===0)return 0;let r=Ac.dot(wm)/n;return t&&(r=_t(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Zx,n=Jx){let s=10000000000000001e-32,r,o,c=this.start,d=e.start,f=this.end,g=e.end;Ea.subVectors(f,c),Ca.subVectors(g,d),vf.subVectors(c,d);let y=Ea.dot(Ea),x=Ca.dot(Ca),_=Ca.dot(vf);if(y<=s&&x<=s)return t.copy(c),n.copy(d),t.distanceToSquared(n);if(y<=s)r=0,o=_/x,o=_t(o,0,1);else{let m=Ea.dot(vf);if(x<=s)o=0,r=_t(-m/y,0,1);else{let C=Ea.dot(Ca),v=y*x-C*C;v!==0?r=_t((C*_-m*x)/v,0,1):r=0,o=(C*r+_)/x,o<0?(o=0,r=_t(-m/y,0,1)):o>1&&(o=1,r=_t((C-m)/y,0,1))}}return t.copy(c).addScaledVector(Ea,r),n.copy(d).addScaledVector(Ca,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function cd(i,e,t,n){let s=Kx(n);switch(t){case Yf:return i*e;case $a:return i*e/s.components*s.byteLength;case dh:return i*e/s.components*s.byteLength;case sr:return i*e*2/s.components*s.byteLength;case ph:return i*e*2/s.components*s.byteLength;case Zf:return i*e*3/s.components*s.byteLength;case Zi:return i*e*4/s.components*s.byteLength;case mh:return i*e*4/s.components*s.byteLength;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xh:case vh:return Math.max(i,16)*Math.max(e,8)/4;case gh:case _h:return Math.max(i,8)*Math.max(e,8)/2;case yh:case Mh:case bh:case Th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sh:case fl:case wh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kh:case Vh:case Gh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hh:case Wh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dl:case Xh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kx(i){switch(i){case Wn:case Hf:return{byteLength:1,components:1};case Ka:case Wf:case gi:return{byteLength:2,components:1};case uh:case fh:return{byteLength:2,components:4};case Yi:case hh:case si:return{byteLength:4,components:1};case Xf:case qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function N0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function jx(i){let e=new WeakMap;function t(c,d){let f=c.array,g=c.usage,y=f.byteLength,x=i.createBuffer();i.bindBuffer(d,x),i.bufferData(d,f,g),c.onUploadCallback();let _;if(f instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)_=i.HALF_FLOAT;else if(f instanceof Uint16Array)c.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)_=i.SHORT;else if(f instanceof Uint32Array)_=i.UNSIGNED_INT;else if(f instanceof Int32Array)_=i.INT;else if(f instanceof Int8Array)_=i.BYTE;else if(f instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:_,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:y}}function n(c,d,f){let g=d.array,y=d.updateRanges;if(i.bindBuffer(f,c),y.length===0)i.bufferSubData(f,0,g);else{y.sort((_,m)=>_.start-m.start);let x=0;for(let _=1;_<y.length;_++){let m=y[x],C=y[_];C.start<=m.start+m.count+1?m.count=Math.max(m.count,C.start+C.count-m.start):(++x,y[x]=C)}y.length=x+1;for(let _=0,m=y.length;_<m;_++){let C=y[_];i.bufferSubData(f,C.start*g.BYTES_PER_ELEMENT,g,C.start,C.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let d=e.get(c);d&&(i.deleteBuffer(d.buffer),e.delete(c))}function o(c,d){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=e.get(c);(!g||g.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,d));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,c,d),f.version=c.version}}return{get:s,remove:r,update:o}}var Qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,t_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,a_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,l_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,f_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,d_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,S_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,b_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,E_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,U_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,k_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,W_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,X_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,K_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,j_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,t1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,l1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,m1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,x1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,S1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,T1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,C1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,U1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,F1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,O1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,B1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,k1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,V1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,G1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,q1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Y1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,J1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,rv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,av=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ov=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_v=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,bv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ev=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Iv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mt={alphahash_fragment:Qx,alphahash_pars_fragment:e_,alphamap_fragment:t_,alphamap_pars_fragment:n_,alphatest_fragment:i_,alphatest_pars_fragment:s_,aomap_fragment:r_,aomap_pars_fragment:a_,batching_pars_vertex:o_,batching_vertex:l_,begin_vertex:c_,beginnormal_vertex:h_,bsdfs:u_,iridescence_fragment:f_,bumpmap_pars_fragment:d_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:x_,color_fragment:__,color_pars_fragment:v_,color_pars_vertex:y_,color_vertex:M_,common:S_,defaultnormal_vertex:b_,displacementmap_pars_vertex:T_,displacementmap_vertex:w_,emissivemap_fragment:A_,emissivemap_pars_fragment:E_,colorspace_fragment:C_,colorspace_pars_fragment:R_,envmap_fragment:P_,envmap_common_pars_fragment:I_,envmap_pars_fragment:L_,envmap_pars_vertex:D_,envmap_physical_pars_fragment:W_,envmap_vertex:N_,fog_vertex:U_,fog_pars_vertex:F_,fog_fragment:O_,fog_pars_fragment:B_,gradientmap_pars_fragment:z_,lightmap_pars_fragment:k_,lights_lambert_fragment:V_,lights_lambert_pars_fragment:G_,lights_pars_begin:H_,lights_toon_fragment:X_,lights_toon_pars_fragment:q_,lights_phong_fragment:Y_,lights_phong_pars_fragment:Z_,lights_physical_fragment:J_,lights_physical_pars_fragment:K_,lights_fragment_begin:$_,lights_fragment_maps:j_,lights_fragment_end:Q_,lightprobes_pars_fragment:e1,logdepthbuf_fragment:t1,logdepthbuf_pars_fragment:n1,logdepthbuf_pars_vertex:i1,logdepthbuf_vertex:s1,map_fragment:r1,map_pars_fragment:a1,map_particle_fragment:o1,map_particle_pars_fragment:l1,metalnessmap_fragment:c1,metalnessmap_pars_fragment:h1,morphinstance_vertex:u1,morphcolor_vertex:f1,morphnormal_vertex:d1,morphtarget_pars_vertex:p1,morphtarget_vertex:m1,normal_fragment_begin:g1,normal_fragment_maps:x1,normal_pars_fragment:_1,normal_pars_vertex:v1,normal_vertex:y1,normalmap_pars_fragment:M1,clearcoat_normal_fragment_begin:S1,clearcoat_normal_fragment_maps:b1,clearcoat_pars_fragment:T1,iridescence_pars_fragment:w1,opaque_fragment:A1,packing:E1,premultiplied_alpha_fragment:C1,project_vertex:R1,dithering_fragment:P1,dithering_pars_fragment:I1,roughnessmap_fragment:L1,roughnessmap_pars_fragment:D1,shadowmap_pars_fragment:N1,shadowmap_pars_vertex:U1,shadowmap_vertex:F1,shadowmask_pars_fragment:O1,skinbase_vertex:B1,skinning_pars_vertex:z1,skinning_vertex:k1,skinnormal_vertex:V1,specularmap_fragment:G1,specularmap_pars_fragment:H1,tonemapping_fragment:W1,tonemapping_pars_fragment:X1,transmission_fragment:q1,transmission_pars_fragment:Y1,uv_pars_fragment:Z1,uv_pars_vertex:J1,uv_vertex:K1,worldpos_vertex:$1,background_vert:j1,background_frag:Q1,backgroundCube_vert:ev,backgroundCube_frag:tv,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:rv,distance_vert:av,distance_frag:ov,equirect_vert:lv,equirect_frag:cv,linedashed_vert:hv,linedashed_frag:uv,meshbasic_vert:fv,meshbasic_frag:dv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:xv,meshnormal_vert:_v,meshnormal_frag:vv,meshphong_vert:yv,meshphong_frag:Mv,meshphysical_vert:Sv,meshphysical_frag:bv,meshtoon_vert:Tv,meshtoon_frag:wv,points_vert:Av,points_frag:Ev,shadow_vert:Cv,shadow_frag:Rv,sprite_vert:Pv,sprite_frag:Iv},Ve={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},fs={basic:{uniforms:Xn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Xn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Xn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Xn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Xn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new We(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Xn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Xn([Ve.points,Ve.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Xn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Xn([Ve.common,Ve.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Xn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Xn([Ve.sprite,Ve.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:Xn([Ve.common,Ve.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:Xn([Ve.lights,Ve.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};fs.physical={uniforms:Xn([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var Yh={r:0,b:0,g:0},Lv=new Pt,U0=new ht;U0.set(-1,0,0,0,1,0,0,0,1);function Dv(i,e,t,n,s,r){let o=new We(0),c=s===!0?0:1,d,f,g=null,y=0,x=null;function _(R){let O=R.isScene===!0?R.background:null;if(O&&O.isTexture){let I=R.backgroundBlurriness>0;O=e.get(O,I)}return O}function m(R){let O=!1,I=_(R);I===null?v(o,c):I&&I.isColor&&(v(I,1),O=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?t.buffers.color.setClear(0,0,0,1,r):z==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||O)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(R,O){let I=_(O);I&&I.isCubeTexture?(f===void 0&&(f=new jt(new js(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:zr(fs.backgroundCube.uniforms),vertexShader:fs.backgroundCube.vertexShader,fragmentShader:fs.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(z,B,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=I,f.material.uniforms.backgroundBlurriness.value=O.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(O.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(U0),f.material.toneMapped=At.getTransfer(I.colorSpace)!==Ot,(g!==I||y!==I.version||x!==i.toneMapping)&&(f.material.needsUpdate=!0,g=I,y=I.version,x=i.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)):I&&I.isTexture&&(d===void 0&&(d=new jt(new Ci(2,2),new pi({name:"BackgroundMaterial",uniforms:zr(fs.background.uniforms),vertexShader:fs.background.vertexShader,fragmentShader:fs.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=I,d.material.uniforms.backgroundIntensity.value=O.backgroundIntensity,d.material.toneMapped=At.getTransfer(I.colorSpace)!==Ot,I.matrixAutoUpdate===!0&&I.updateMatrix(),d.material.uniforms.uvTransform.value.copy(I.matrix),(g!==I||y!==I.version||x!==i.toneMapping)&&(d.material.needsUpdate=!0,g=I,y=I.version,x=i.toneMapping),d.layers.enableAll(),R.unshift(d,d.geometry,d.material,0,0,null))}function v(R,O){R.getRGB(Yh,ad(i)),t.buffers.color.setClear(Yh.r,Yh.g,Yh.b,O,r)}function M(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return o},setClearColor:function(R,O=1){o.set(R),c=O,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(R){c=R,v(o,c)},render:m,addToRenderList:C,dispose:M}}function Nv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=x(null),r=s,o=!1;function c($,ee,ce,q,ie){let de=!1,le=y($,q,ce,ee);r!==le&&(r=le,f(r.object)),de=_($,q,ce,ie),de&&m($,q,ce,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(de||o)&&(o=!1,I($,ee,ce,q),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function d(){return i.createVertexArray()}function f($){return i.bindVertexArray($)}function g($){return i.deleteVertexArray($)}function y($,ee,ce,q){let ie=q.wireframe===!0,de=n[ee.id];de===void 0&&(de={},n[ee.id]=de);let le=$.isInstancedMesh===!0?$.id:0,ye=de[le];ye===void 0&&(ye={},de[le]=ye);let pe=ye[ce.id];pe===void 0&&(pe={},ye[ce.id]=pe);let re=pe[ie];return re===void 0&&(re=x(d()),pe[ie]=re),re}function x($){let ee=[],ce=[],q=[];for(let ie=0;ie<t;ie++)ee[ie]=0,ce[ie]=0,q[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:ce,attributeDivisors:q,object:$,attributes:{},index:null}}function _($,ee,ce,q){let ie=r.attributes,de=ee.attributes,le=0,ye=ce.getAttributes();for(let pe in ye)if(ye[pe].location>=0){let j=ie[pe],Xe=de[pe];if(Xe===void 0&&(pe==="instanceMatrix"&&$.instanceMatrix&&(Xe=$.instanceMatrix),pe==="instanceColor"&&$.instanceColor&&(Xe=$.instanceColor)),j===void 0||j.attribute!==Xe||Xe&&j.data!==Xe.data)return!0;le++}return r.attributesNum!==le||r.index!==q}function m($,ee,ce,q){let ie={},de=ee.attributes,le=0,ye=ce.getAttributes();for(let pe in ye)if(ye[pe].location>=0){let j=de[pe];j===void 0&&(pe==="instanceMatrix"&&$.instanceMatrix&&(j=$.instanceMatrix),pe==="instanceColor"&&$.instanceColor&&(j=$.instanceColor));let Xe={};Xe.attribute=j,j&&j.data&&(Xe.data=j.data),ie[pe]=Xe,le++}r.attributes=ie,r.attributesNum=le,r.index=q}function C(){let $=r.newAttributes;for(let ee=0,ce=$.length;ee<ce;ee++)$[ee]=0}function v($){M($,0)}function M($,ee){let ce=r.newAttributes,q=r.enabledAttributes,ie=r.attributeDivisors;ce[$]=1,q[$]===0&&(i.enableVertexAttribArray($),q[$]=1),ie[$]!==ee&&(i.vertexAttribDivisor($,ee),ie[$]=ee)}function R(){let $=r.newAttributes,ee=r.enabledAttributes;for(let ce=0,q=ee.length;ce<q;ce++)ee[ce]!==$[ce]&&(i.disableVertexAttribArray(ce),ee[ce]=0)}function O($,ee,ce,q,ie,de,le){le===!0?i.vertexAttribIPointer($,ee,ce,ie,de):i.vertexAttribPointer($,ee,ce,q,ie,de)}function I($,ee,ce,q){C();let ie=q.attributes,de=ce.getAttributes(),le=ee.defaultAttributeValues;for(let ye in de){let pe=de[ye];if(pe.location>=0){let re=ie[ye];if(re===void 0&&(ye==="instanceMatrix"&&$.instanceMatrix&&(re=$.instanceMatrix),ye==="instanceColor"&&$.instanceColor&&(re=$.instanceColor)),re!==void 0){let j=re.normalized,Xe=re.itemSize,Me=e.get(re);if(Me===void 0)continue;let he=Me.buffer,Ne=Me.type,Ge=Me.bytesPerElement,nt=Ne===i.INT||Ne===i.UNSIGNED_INT||re.gpuType===hh;if(re.isInterleavedBufferAttribute){let Ue=re.data,Ke=Ue.isInterleavedBuffer===!0?Ue.stride:Ue.itemSize,Ct=re.offset;if(Ue.isInstancedInterleavedBuffer||Ue.isInstancedBufferAttribute){for(let st=0;st<pe.locationSize;st++)M(pe.location+st,Ue.meshPerAttribute);$.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let st=0;st<pe.locationSize;st++)v(pe.location+st);i.bindBuffer(i.ARRAY_BUFFER,he);for(let st=0;st<pe.locationSize;st++)O(pe.location+st,Xe/pe.locationSize,Ne,j,Ke*Ge,(Ct+Xe/pe.locationSize*st)*Ge,nt)}else{if(re.isInstancedBufferAttribute){for(let Ue=0;Ue<pe.locationSize;Ue++)M(pe.location+Ue,re.meshPerAttribute);$.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ue=0;Ue<pe.locationSize;Ue++)v(pe.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Ue=0;Ue<pe.locationSize;Ue++)O(pe.location+Ue,Xe/pe.locationSize,Ne,j,Xe*Ge,Xe/pe.locationSize*Ue*Ge,nt)}}else if(le!==void 0){let j=le[ye];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(pe.location,j);break;case 3:i.vertexAttrib3fv(pe.location,j);break;case 4:i.vertexAttrib4fv(pe.location,j);break;default:i.vertexAttrib1fv(pe.location,j)}}}}R()}function z(){Y();for(let $ in n){let ee=n[$];for(let ce in ee){let q=ee[ce];for(let ie in q){let de=q[ie];for(let le in de)g(de[le].object),delete de[le];delete q[ie]}}delete n[$]}}function B($){if(n[$.id]===void 0)return;let ee=n[$.id];for(let ce in ee){let q=ee[ce];for(let ie in q){let de=q[ie];for(let le in de)g(de[le].object),delete de[le];delete q[ie]}}delete n[$.id]}function w($){for(let ee in n){let ce=n[ee];for(let q in ce){let ie=ce[q];if(ie[$.id]===void 0)continue;let de=ie[$.id];for(let le in de)g(de[le].object),delete de[le];delete ie[$.id]}}}function L($){for(let ee in n){let ce=n[ee],q=$.isInstancedMesh===!0?$.id:0,ie=ce[q];if(ie!==void 0){for(let de in ie){let le=ie[de];for(let ye in le)g(le[ye].object),delete le[ye];delete ie[de]}delete ce[q],Object.keys(ce).length===0&&delete n[ee]}}}function Y(){W(),o=!0,r!==s&&(r=s,f(r.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:Y,resetDefaultState:W,dispose:z,releaseStatesOfGeometry:B,releaseStatesOfObject:L,releaseStatesOfProgram:w,initAttributes:C,enableAttribute:v,disableUnusedAttributes:R}}function Uv(i,e,t){let n;function s(d){n=d}function r(d,f){i.drawArrays(n,d,f),t.update(f,n,1)}function o(d,f,g){g!==0&&(i.drawArraysInstanced(n,d,f,g),t.update(f,n,g))}function c(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,f,0,g);let x=0;for(let _=0;_<g;_++)x+=f[_];t.update(x,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function Fv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Zi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(w){let L=w===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Wn&&w!==si&&!L&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",g=d(f);g!==f&&(it("WebGLRenderer:",f,"not supported, using",g,"instead."),f=g);let y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),M=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:d,textureFormatReadable:o,textureTypeReadable:c,precision:f,logarithmicDepthBuffer:x,reversedDepthBuffer:y,maxTextures:_,maxVertexTextures:m,maxTextureSize:C,maxCubemapSize:v,maxAttributes:M,maxVertexUniforms:R,maxVaryings:O,maxFragmentUniforms:I,maxSamples:z,samples:B}}function Ov(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Xi,c=new ht,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(y,x){let _=y.length!==0||x||n!==0||s;return s=x,n=y.length,_},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(y,x){t=g(y,x,0)},this.setState=function(y,x,_){let m=y.clippingPlanes,C=y.clipIntersection,v=y.clipShadows,M=i.get(y);if(!s||m===null||m.length===0||r&&!v)r?g(null):f();else{let R=r?0:n,O=R*4,I=M.clippingState||null;d.value=I,I=g(m,x,O,_);for(let z=0;z!==O;++z)I[z]=t[z];M.clippingState=I,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=R}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function g(y,x,_,m){let C=y!==null?y.length:0,v=null;if(C!==0){if(v=d.value,m!==!0||v===null){let M=_+C*4,R=x.matrixWorldInverse;c.getNormalMatrix(R),(v===null||v.length<M)&&(v=new Float32Array(M));for(let O=0,I=_;O!==C;++O,I+=4)o.copy(y[O]).applyMatrix4(R,c),o.normal.toArray(v,I),v[I+3]=o.constant}d.value=v,d.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,v}}var xl=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new js(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Ur});r.uniforms.tEquirect.value=t;let o=new jt(s,r),c=t.minFilter;return t.minFilter===Ns&&(t.minFilter=wn),new Xa(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},d0=256,Bv=3,zv=20,F0=256,O0=16,kv=3,Vv=new X,Gv=new We,Jh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new jt(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:c=Vv}=r,d=this._renderer;this._setSize(o);let f=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);let y=d.autoClear,x=d.autoClearColor,_=d.autoClearDepth,m=d.autoClearStencil,C=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,C===null&&(e.background=d.getClearColor(Gv));let v=new Xa(n,s,g);return v.position.copy(c),v.update(d,e),d.autoClear=y,d.autoClearColor=x,d.autoClearDepth=_,d.autoClearStencil=m,e.background=C,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=m0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(d0,nd(e))}_fromTexture(e,t){e.mapping===Or||e.mapping===Ja?this._setSize(e.image.length===0?d0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=p0(e,!1,!1),n=Math.log2(e)-Bv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=p0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Or||e.mapping===Ja?(this._cubemapMaterial===null&&(this._cubemapMaterial=g0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=m0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hv(),this._integrationMaterial=Wv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/O0);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-kv)r.roughness.value=c,this._renderCube(e,o,this._integrationMaterial);else{let d=c>0?Math.log2(t)+.5*Math.log2(6/(F0*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=d,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Xv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function p0(i,e,t){return new xl(i,{minFilter:Ns,generateMipmaps:e,type:gi,colorSpace:Bo,depthBuffer:t})}function _l(i,e,t){return new pi({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:jn,blending:Ur,depthTest:!1,depthWrite:!1})}function Hv(){return _l("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${F0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wv(){return _l("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:O0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xv(){return _l("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function m0(){return _l("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function g0(){return _l("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(x,_=!1){return x==null?null:_?o(x):r(x)}function r(x){if(x&&x.isTexture){let _=x.mapping;if(_===oh||_===lh)if(e.has(x)){let m=e.get(x).texture;return c(m,x.mapping)}else{let m=x.image;if(m&&m.height>0){let C=new xl(m.height);return C.fromEquirectangularTexture(i,x),e.set(x,C),x.addEventListener("dispose",f),c(C.texture,x.mapping)}else return null}}return x}function o(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){let _=x.mapping,m=_===oh||_===lh,C=_===Or||_===Ja;if(m||C){let v=t.get(x),M=v!==void 0?v.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==M)return n===null&&(n=new Jh(i)),v=m?n.fromEquirectangular(x,v):n.fromCubemap(x,v),v.texture.pmremVersion=x.pmremVersion,t.set(x,v),v.texture;if(v!==void 0)return v.texture;{let R=x.image;return m&&R&&R.height>0||C&&R&&d(R)?(n===null&&(n=new Jh(i)),v=m?n.fromEquirectangular(x):n.fromCubemap(x),v.texture.pmremVersion=x.pmremVersion,t.set(x,v),x.addEventListener("dispose",g),v.texture):null}}}return x}function c(x,_){return _===oh?x.mapping=Or:_===lh&&(x.mapping=Ja),x}function d(x){let _=0,m=6;for(let C=0;C<m;C++)x[C]!==void 0&&_++;return _===m}function f(x){let _=x.target;_.removeEventListener("dispose",f);let m=e.get(_);m!==void 0&&(e.delete(_),m.dispose())}function g(x){let _=x.target;_.removeEventListener("dispose",g);let m=t.get(_);m!==void 0&&(t.delete(_),m.dispose())}function y(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:y}}function Yv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&No("WebGLRenderer: "+n+" extension not supported."),s}}}function Zv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function c(m){d(m.target)}function d(m){m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",c),delete s[m.id],o.unregister(m);let C=r.get(m);C&&(e.remove(C),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function f(m,C){return s[C.id]!==void 0||(C.addEventListener("dispose",c),s[C.id]=new WeakRef(C),o.register(C,C.id,C),t.memory.geometries++),C}function g(m){let C=m.attributes;for(let v in C)e.update(C[v],i.ARRAY_BUFFER)}function y(m){let C=m.index,v=m.attributes.position,M=0;if(v===void 0)return;let R=C!==null?C.array.length:v.array.length/3-1,O=v.count>=65535?Xo:Wo,I=new O(Math.ceil(R/3)*6,1),z=I.array;if(C!==null){let w=C.array;M=C.version;for(let L=0,Y=0;L<R;L+=3){let W=w[L+0],$=w[L+1],ee=w[L+2];z[Y++]=W,z[Y++]=$,z[Y++]=$,z[Y++]=ee,z[Y++]=ee,z[Y++]=W}}else{M=v.version;for(let w=0,L=0;w<R;w+=3){let Y=w+0,W=w+1,$=w+2;z[L++]=Y,z[L++]=W,z[L++]=W,z[L++]=$,z[L++]=$,z[L++]=Y}}I.version=M;let B=r.get(m);B&&e.remove(B),r.set(m,I)}function x(m){let C=r.get(m);if(C){let v=m.index;v!==null&&C.version<v.version&&y(m)}else y(m);return r.get(m)}function _(){for(let m in s){let C=s[m].deref();C!==void 0&&d(C)}}return{get:f,update:g,getWireframeAttribute:x,dispose:_}}function Jv(i,e,t){let n;function s(y){n=y}let r,o;function c(y){r=y.type,o=y.bytesPerElement}function d(y,x){i.drawElements(n,x,r,y*o),t.update(x,n,1)}function f(y,x,_){_!==0&&(i.drawElementsInstanced(n,x,r,y*o,_),t.update(x,n,_))}function g(y,x,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,r,y,0,_);let C=0;for(let v=0;v<_;v++)C+=x[v];t.update(C,n,1)}this.setMode=s,this.setIndex=c,this.render=d,this.renderInstances=f,this.renderMultiDraw=g}function Kv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $v(i,e,t){let n=new WeakMap,s=new Ht;function r(o,c,d){let f=o.morphTargetInfluences,g=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,y=g!==void 0?g.length:0,x=n.get(c);if(x===void 0||x.count!==y){let Y=function(){w.dispose(),n.delete(c),c.removeEventListener("dispose",Y)};x!==void 0&&x.texture.dispose();let _=c.morphAttributes.position!==void 0,m=c.morphAttributes.normal!==void 0,C=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],R=c.morphAttributes.color||[],O=0;_===!0&&(O=1),m===!0&&(O=2),C===!0&&(O=3);let I=c.attributes.position.count*O,z=1;I>e.maxTextureSize&&(z=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let B=new Float32Array(I*z*4*y),w=new Go(B,I,z,y);w.type=si,w.needsUpdate=!0;let L=O*4;for(let W=0;W<y;W++){let $=v[W],ee=M[W],ce=R[W],q=I*z*4*W;for(let ie=0;ie<$.count;ie++){let de=ie*L;_===!0&&(s.fromBufferAttribute($,ie),B[q+de+0]=s.x,B[q+de+1]=s.y,B[q+de+2]=s.z,B[q+de+3]=0),m===!0&&(s.fromBufferAttribute(ee,ie),B[q+de+4]=s.x,B[q+de+5]=s.y,B[q+de+6]=s.z,B[q+de+7]=0),C===!0&&(s.fromBufferAttribute(ce,ie),B[q+de+8]=s.x,B[q+de+9]=s.y,B[q+de+10]=s.z,B[q+de+11]=ce.itemSize===4?s.w:1)}}x={count:y,texture:w,size:new rt(I,z)},n.set(c,x),c.addEventListener("dispose",Y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let C=0;C<f.length;C++)_+=f[C];let m=c.morphTargetsRelative?1:1-_;d.getUniforms().setValue(i,"morphTargetBaseInfluence",m),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}return{update:r}}function jv(i,e,t,n,s){let r=new WeakMap;function o(f){let g=s.render.frame,y=f.geometry,x=e.get(f,y);if(r.get(x)!==g&&(e.update(x),r.set(x,g)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),r.get(f)!==g&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),r.set(f,g))),f.isSkinnedMesh){let _=f.skeleton;r.get(_)!==g&&(_.update(),r.set(_,g))}return x}function c(){r=new WeakMap}function d(f){let g=f.target;g.removeEventListener("dispose",d),n.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:o,dispose:c}}var Qv={[Uf]:"LINEAR_TONE_MAPPING",[Ff]:"REINHARD_TONE_MAPPING",[Of]:"CINEON_TONE_MAPPING",[Bf]:"ACES_FILMIC_TONE_MAPPING",[kf]:"AGX_TONE_MAPPING",[Vf]:"NEUTRAL_TONE_MAPPING",[zf]:"CUSTOM_TONE_MAPPING"};function ey(i,e,t,n,s,r){let o=new Hn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,d=null,f=null,g=new on;g.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let y=new Yc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),x=new jt(g,y),_=new Ds(-1,1,1,-1,0,1),m=null,C=null,v=!1,M,R=null,O=[],I=!1;this.setSize=function(z,B){o.setSize(z,B),c!==null&&c.setSize(z,B),d!==null&&d.setSize(z,B);for(let w=0;w<O.length;w++){let L=O[w];L.setSize&&L.setSize(z,B)}},this.setEffects=function(z){O=z,I=O.length>0&&O[0].isRenderPass===!0;let B=o.width,w=o.height;O.length>0&&c===null&&(c=new Hn(B,w,{type:gi,depthBuffer:!1,stencilBuffer:!1}),d=new Hn(B,w,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&O.some(Y=>Y.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&f===null&&(f=new qi(B,w),r===!0&&(f.format=Us,f.type=Br)),o.dispose(),o.depthTexture=L?f:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let Y=0;Y<O.length;Y++){let W=O[Y];W.setSize&&W.setSize(B,w),L&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(f)}},this.begin=function(z,B){if(v||z.toneMapping===hs&&O.length===0)return!1;if(R=B,B!==null){let w=B.width,L=B.height;(o.width!==w||o.height!==L)&&this.setSize(w,L)}return I===!1&&z.setRenderTarget(o),M=z.toneMapping,z.toneMapping=hs,!0},this.hasRenderPass=function(){return I},this.end=function(z,B){z.toneMapping=M,v=!0;let w=o,L=c;for(let Y=0;Y<O.length;Y++){let W=O[Y];W.enabled!==!1&&(W.render(z,L,w,B),W.needsSwap!==!1&&(w=L,L=L===c?d:c))}if(m!==z.outputColorSpace||C!==z.toneMapping){m=z.outputColorSpace,C=z.toneMapping,y.defines={},At.getTransfer(m)===Ot&&(y.defines.SRGB_TRANSFER="");let Y=Qv[C];Y&&(y.defines[Y]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=w.texture,z.setRenderTarget(R),z.render(x,_),R=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),d!==null&&d.dispose(),g.dispose(),y.dispose()}}var B0=new $n,z0=new qi(1,1),k0=new Ko(1),V0=new Go,G0=new Vc,H0=new Jo,x0=[],_0=[],v0=new Float32Array(16),y0=new Float32Array(9),M0=new Float32Array(4);function Qa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=x0[s];if(r===void 0&&(r=new Float32Array(s),x0[s]=r),e!==0){n.toArray(r,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(r,c)}return r}function Mn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $h(i,e){let t=_0[e];t===void 0&&(t=new Int32Array(e),_0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2fv(this.addr,e),Sn(t,e)}}function iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;i.uniform3fv(this.addr,e),Sn(t,e)}}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4fv(this.addr,e),Sn(t,e)}}function ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;M0.set(n),i.uniformMatrix2fv(this.addr,!1,M0),Sn(t,n)}}function ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;y0.set(n),i.uniformMatrix3fv(this.addr,!1,y0),Sn(t,n)}}function oy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Mn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Sn(t,e)}else{if(Mn(t,n))return;v0.set(n),i.uniformMatrix4fv(this.addr,!1,v0),Sn(t,n)}}function ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2iv(this.addr,e),Sn(t,e)}}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3iv(this.addr,e),Sn(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4iv(this.addr,e),Sn(t,e)}}function fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;i.uniform2uiv(this.addr,e),Sn(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;i.uniform3uiv(this.addr,e),Sn(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;i.uniform4uiv(this.addr,e),Sn(t,e)}}function jh(i){return i.version===0&&(i.compareFunction=jf,i.needsUpdate=!0),i}function gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jh(z0):r=B0,t.setTexture2D(e||r,s)}function xy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||G0,s)}function _y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jh(k0):r=H0,t.setTextureCube(e||r,s)}function vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||V0,s)}function yy(i){switch(i){case 5126:return ty;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return fy;case 36294:return dy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return vy}}function My(i,e){i.uniform1fv(this.addr,e)}function Sy(i,e){let t=Qa(e,this.size,2);i.uniform2fv(this.addr,t)}function by(i,e){let t=Qa(e,this.size,3);i.uniform3fv(this.addr,t)}function Ty(i,e){let t=Qa(e,this.size,4);i.uniform4fv(this.addr,t)}function wy(i,e){let t=Qa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ay(i,e){let t=Qa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ey(i,e){let t=Qa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cy(i,e){i.uniform1iv(this.addr,e)}function Ry(i,e){i.uniform2iv(this.addr,e)}function Py(i,e){i.uniform3iv(this.addr,e)}function Iy(i,e){i.uniform4iv(this.addr,e)}function Ly(i,e){i.uniform1uiv(this.addr,e)}function Dy(i,e){i.uniform2uiv(this.addr,e)}function Ny(i,e){i.uniform3uiv(this.addr,e)}function Uy(i,e){i.uniform4uiv(this.addr,e)}function Fy(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jh(z0):o=B0;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||o,r[c])}function Oy(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||G0,r[o])}function By(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jh(k0):o=H0;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||o,r[c])}function zy(i,e,t){let n=this.cache,s=e.length,r=$h(t,s);Mn(n,r)||(i.uniform1iv(this.addr,r),Sn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||V0,r[o])}function ky(i){switch(i){case 5126:return My;case 35664:return Sy;case 35665:return by;case 35666:return Ty;case 35674:return wy;case 35675:return Ay;case 35676:return Ey;case 5124:case 35670:return Cy;case 35667:case 35671:return Ry;case 35668:case 35672:return Py;case 35669:case 35673:return Iy;case 5125:return Ly;case 36294:return Dy;case 36295:return Ny;case 36296:return Uy;case 35678:case 36198:case 36298:case 36306:case 35682:return Fy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return zy}}var fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yy(t.type)}},dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ky(t.type)}},pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},hd=/(\w+)(\])?(\[|\.)?/g;function S0(i,e){i.seq.push(e),i.map[e.id]=e}function Vy(i,e,t){let n=i.name,s=n.length;for(hd.lastIndex=0;;){let r=hd.exec(n),o=hd.lastIndex,c=r[1],d=r[2]==="]",f=r[3];if(d&&(c=c|0),f===void 0||f==="["&&o+2===s){S0(t,f===void 0?new fd(c,i,e):new dd(c,i,e));break}else{let y=t.map[c];y===void 0&&(y=new pd(c),S0(t,y)),t=y}}}var ja=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),d=e.getUniformLocation(t,c.name);Vy(c,d,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let c=t[r],d=n[c.id];d.needsUpdate!==!1&&c.setValue(e,d.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function b0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gy=37297,Hy=0;function Wy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var T0=new ht;function Xy(i){At._getMatrix(T0,At.workingColorSpace,i);let e=`mat3( ${T0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case zo:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function w0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Wy(i.getShaderSource(e),c)}else return r}function qy(i,e){let t=Xy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yy={[Uf]:"Linear",[Ff]:"Reinhard",[Of]:"Cineon",[Bf]:"ACESFilmic",[kf]:"AgX",[Vf]:"Neutral",[zf]:"Custom"};function Zy(i,e){let t=Yy[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zh=new X;function Jy(){At.getLuminanceCoefficients(Zh);let i=Zh.x.toFixed(4),e=Zh.y.toFixed(4),t=Zh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function $y(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function gl(i){return i!==""}function A0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function E0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qy=/^[ \t]*#include +<([\w\d./]+)>/gm;function md(i){return i.replace(Qy,eM)}function eM(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return md(t)}var tM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(i){return i.replace(tM,nM)}function nM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function R0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var iM={[Nr]:"SHADOWMAP_TYPE_PCF",[qa]:"SHADOWMAP_TYPE_VSM"};function sM(i){return iM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rM={[Ja]:"ENVMAP_MODE_REFRACTION"};function aM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var oM={[ah]:"ENVMAP_BLENDING_MULTIPLY",[Ym]:"ENVMAP_BLENDING_MIX",[Zm]:"ENVMAP_BLENDING_ADD"};function lM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":oM[i.combine]||"ENVMAP_BLENDING_NONE"}function cM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,c=t.fragmentShader,d=sM(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=aM(t),y=lM(t),x=Ky(t),_=$y(r),m=s.createProgram(),C,v,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(gl).join(`
`),C.length>0&&(C+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(gl).join(`
`),v.length>0&&(v+=`
`)):(C=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),v=[R0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hs?"#define TONE_MAPPING":"",t.toneMapping!==hs?Mt.tonemapping_pars_fragment:"",t.toneMapping!==hs?Zy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,qy("linearToOutputTexel",t.outputColorSpace),Jy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gl).join(`
`)),o=md(o),o=A0(o,t),o=E0(o,t),c=md(c),c=A0(c,t),c=E0(c,t),o=C0(o),c=C0(c),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,C=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,v=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let R=M+C+o,O=M+v+c,I=b0(s,s.VERTEX_SHADER,R),z=b0(s,s.FRAGMENT_SHADER,O);s.attachShader(m,I),s.attachShader(m,z),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function B(W){if(i.debug.checkShaderErrors){let $=s.getProgramInfoLog(m)||"",ee=s.getShaderInfoLog(I)||"",ce=s.getShaderInfoLog(z)||"",q=$.trim(),ie=ee.trim(),de=ce.trim(),le=!0,ye=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(le=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,I,z);else{let pe=w0(s,I,"vertex"),re=w0(s,z,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+q+`
`+pe+`
`+re)}else q!==""?it("WebGLProgram: Program Info Log:",q):(ie===""||de==="")&&(ye=!1);ye&&(W.diagnostics={runnable:le,programLog:q,vertexShader:{log:ie,prefix:C},fragmentShader:{log:de,prefix:v}})}s.deleteShader(I),s.deleteShader(z),w=new ja(s,m),L=jy(s,m)}let w;this.getUniforms=function(){return w===void 0&&B(this),w};let L;this.getAttributes=function(){return L===void 0&&B(this),L};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=s.getProgramParameter(m,Gy)),Y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=z,this}var hM=0,gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xd(e),t.set(e,n)),n}},xd=class{constructor(e){this.id=hM++,this.code=e,this.usedTimes=0}};function uM(i){return i===sr||i===fl||i===dl}function fM(i,e,t,n,s,r){let o=new Ua,c=new gd,d=new Set,f=[],g=new Map,y=n.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return d.add(w),w===0?"uv":`uv${w}`}function m(w,L,Y,W,$,ee){let ce=W.fog,q=$.geometry,ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?W.environment:null,de=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,le=e.get(w.envMap||ie,de),ye=x[w.type],pe=n.precision;w.precision!==null&&(pe=n.getMaxPrecision(w.precision),pe!==w.precision&&it("WebGLProgram.getParameters:",w.precision,"not supported, using",pe,"instead."));let re=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,j=re!==void 0?re.length:0,Xe=0;q.morphAttributes.position!==void 0&&(Xe=1),q.morphAttributes.normal!==void 0&&(Xe=2),q.morphAttributes.color!==void 0&&(Xe=3);let Me,he,Ne,Ge;if(ye){let Te=fs[ye];Me=Te.vertexShader,he=Te.fragmentShader}else{Me=w.vertexShader,he=w.fragmentShader;let Te=c.getVertexShaderStage(w),Nt=c.getFragmentShaderStage(w);c.update(w,Te,Nt),Ne=Te.id,Ge=Nt.id}let nt=i.getRenderTarget(),Ue=i.state.buffers.depth.getReversed(),Ke=$.isInstancedMesh===!0,Ct=$.isBatchedMesh===!0,st=!!w.map,at=!!w.matcap,Lt=!!le,bt=Lt&&le.isPMREMTexture===!0,Wt=!!w.aoMap,ut=!!w.lightMap,en=!!w.bumpMap&&w.wireframe===!1,Gt=!!w.normalMap,Nn=!!w.displacementMap,Xt=!!w.emissiveMap,Qn=!!w.metalnessMap,qn=!!w.roughnessMap,gn=w.anisotropy>0,K=w.clearcoat>0,Yn=w.diffuseRoughness>0,Bt=w.dispersion>0,qt=w.retroreflectivity>0,Be=w.iridescence>0,Kt=w.sheen>0,je=w.transmission>0,lt=gn&&!!w.anisotropyMap,U=K&&!!w.clearcoatMap,E=K&&!!w.clearcoatNormalMap,ne=K&&!!w.clearcoatRoughnessMap,be=Yn&&!!w.diffuseRoughnessMap,ve=Be&&!!w.iridescenceMap,Pe=Be&&!!w.iridescenceThicknessMap,Ie=Kt&&!!w.sheenColorMap,ue=Kt&&!!w.sheenRoughnessMap,ge=!!w.specularMap,Re=!!w.specularColorMap,H=!!w.specularIntensityMap,xe=je&&!!w.transmissionMap,me=je&&!!w.thicknessMap,Ce=!!w.gradientMap,Ee=!!w.alphaMap,De=w.alphaTest>0,Qe=!!w.alphaHash,ft=!!w.extensions,Ae=hs;w.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ae=i.toneMapping);let tt=bt?le.isCompressedCubeTexture?le.image[0].mipmaps:le.mipmaps:null,gt={shaderID:ye,shaderType:w.type,shaderName:w.name,vertexShader:Me,fragmentShader:he,defines:w.defines,customVertexShaderID:Ne,customFragmentShaderID:Ge,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:pe,batching:Ct,batchingColor:Ct&&$._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&$.instanceColor!==null,instancingMorph:Ke&&$.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:st,matcap:at,envMap:Lt,envMapMode:Lt&&le.mapping,envMapPMREM:bt,envMapMaxLod:bt?tt.length-1:null,envMapSize:bt?tt[0].width:null,aoMap:Wt,lightMap:ut,bumpMap:en,normalMap:Gt,displacementMap:Nn,emissiveMap:Xt,normalMapObjectSpace:Gt&&w.normalMapType===$m,normalMapTangentSpace:Gt&&w.normalMapType===pl,packedNormalMap:Gt&&w.normalMapType===pl&&uM(w.normalMap.format),metalnessMap:Qn,roughnessMap:qn,anisotropy:gn,anisotropyMap:lt,clearcoat:K,clearcoatMap:U,clearcoatNormalMap:E,clearcoatRoughnessMap:ne,diffuseRoughness:Yn,diffuseRoughnessMap:be,dispersion:Bt,retroreflection:qt,iridescence:Be,iridescenceMap:ve,iridescenceThicknessMap:Pe,sheen:Kt,sheenColorMap:Ie,sheenRoughnessMap:ue,specularMap:ge,specularColorMap:Re,specularIntensityMap:H,transmission:je,transmissionMap:xe,thicknessMap:me,gradientMap:Ce,opaque:w.transparent===!1&&w.blending===Ya&&w.alphaToCoverage===!1,alphaMap:Ee,alphaTest:De,alphaHash:Qe,combine:w.combine,mapUv:st&&_(w.map.channel),aoMapUv:Wt&&_(w.aoMap.channel),lightMapUv:ut&&_(w.lightMap.channel),bumpMapUv:en&&_(w.bumpMap.channel),normalMapUv:Gt&&_(w.normalMap.channel),displacementMapUv:Nn&&_(w.displacementMap.channel),emissiveMapUv:Xt&&_(w.emissiveMap.channel),metalnessMapUv:Qn&&_(w.metalnessMap.channel),roughnessMapUv:qn&&_(w.roughnessMap.channel),anisotropyMapUv:lt&&_(w.anisotropyMap.channel),clearcoatMapUv:U&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:E&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(w.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:be&&_(w.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:ue&&_(w.sheenRoughnessMap.channel),specularMapUv:ge&&_(w.specularMap.channel),specularColorMapUv:Re&&_(w.specularColorMap.channel),specularIntensityMapUv:H&&_(w.specularIntensityMap.channel),transmissionMapUv:xe&&_(w.transmissionMap.channel),thicknessMapUv:me&&_(w.thicknessMap.channel),alphaMapUv:Ee&&_(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Gt||gn),vertexNormals:!!q.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!q.attributes.uv&&(st||Ee),fog:!!ce,useFog:w.fog===!0,fogExp2:!!ce&&ce.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||q.attributes.normal===void 0&&Gt===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:Ue,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Xe,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:ee.filter(Te=>Te.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:st&&w.map.isVideoTexture===!0&&At.getTransfer(w.map.colorSpace)===Ot,decodeVideoTextureEmissive:Xt&&w.emissiveMap.isVideoTexture===!0&&At.getTransfer(w.emissiveMap.colorSpace)===Ot,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===mn,flipSided:w.side===jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ft&&w.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&w.extensions.multiDraw===!0||Ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return gt.vertexUv1s=d.has(1),gt.vertexUv2s=d.has(2),gt.vertexUv3s=d.has(3),d.clear(),gt}function C(w){let L=[];if(w.shaderID?L.push(w.shaderID):(L.push(w.customVertexShaderID),L.push(w.customFragmentShaderID)),w.defines!==void 0)for(let Y in w.defines)L.push(Y),L.push(w.defines[Y]);return w.isRawShaderMaterial===!1&&(v(L,w),M(L,w),L.push(i.outputColorSpace)),L.push(w.customProgramCacheKey),L.join()}function v(w,L){w.push(L.precision),w.push(L.outputColorSpace),w.push(L.envMapMode),w.push(L.envMapPMREM),w.push(L.envMapMaxLod),w.push(L.envMapSize),w.push(L.mapUv),w.push(L.alphaMapUv),w.push(L.lightMapUv),w.push(L.aoMapUv),w.push(L.bumpMapUv),w.push(L.normalMapUv),w.push(L.displacementMapUv),w.push(L.emissiveMapUv),w.push(L.metalnessMapUv),w.push(L.roughnessMapUv),w.push(L.anisotropyMapUv),w.push(L.clearcoatMapUv),w.push(L.clearcoatNormalMapUv),w.push(L.clearcoatRoughnessMapUv),w.push(L.diffuseRoughnessMapUv),w.push(L.iridescenceMapUv),w.push(L.iridescenceThicknessMapUv),w.push(L.sheenColorMapUv),w.push(L.sheenRoughnessMapUv),w.push(L.specularMapUv),w.push(L.specularColorMapUv),w.push(L.specularIntensityMapUv),w.push(L.transmissionMapUv),w.push(L.thicknessMapUv),w.push(L.combine),w.push(L.fogExp2),w.push(L.sizeAttenuation),w.push(L.morphTargetsCount),w.push(L.numSunLights),w.push(L.numDirLights),w.push(L.numPointLights),w.push(L.numSpotLights),w.push(L.numSpotLightMaps),w.push(L.numHemiLights),w.push(L.numRectAreaLights),w.push(L.numSunLightShadows),w.push(L.numDirLightShadows),w.push(L.numPointLightShadows),w.push(L.numSpotLightShadows),w.push(L.numSpotLightShadowsWithMaps),w.push(L.numLightProbes),w.push(L.numLightProbeGrids),w.push(L.shadowMapType),w.push(L.toneMapping),w.push(L.numClippingPlanes),w.push(L.numClipIntersection),w.push(L.depthPacking)}function M(w,L){o.disableAll(),L.instancing&&o.enable(0),L.instancingColor&&o.enable(1),L.instancingMorph&&o.enable(2),L.matcap&&o.enable(3),L.envMap&&o.enable(4),L.normalMapObjectSpace&&o.enable(5),L.normalMapTangentSpace&&o.enable(6),L.clearcoat&&o.enable(7),L.iridescence&&o.enable(8),L.alphaTest&&o.enable(9),L.vertexColors&&o.enable(10),L.vertexAlphas&&o.enable(11),L.vertexUv1s&&o.enable(12),L.vertexUv2s&&o.enable(13),L.vertexUv3s&&o.enable(14),L.vertexTangents&&o.enable(15),L.anisotropy&&o.enable(16),L.alphaHash&&o.enable(17),L.batching&&o.enable(18),L.dispersion&&o.enable(19),L.retroreflection&&o.enable(24),L.diffuseRoughness&&o.enable(25),L.batchingColor&&o.enable(20),L.gradientMap&&o.enable(21),L.packedNormalMap&&o.enable(22),L.vertexNormals&&o.enable(23),w.push(o.mask),o.disableAll(),L.fog&&o.enable(0),L.useFog&&o.enable(1),L.flatShading&&o.enable(2),L.logarithmicDepthBuffer&&o.enable(3),L.reversedDepthBuffer&&o.enable(4),L.skinning&&o.enable(5),L.morphTargets&&o.enable(6),L.morphNormals&&o.enable(7),L.morphColors&&o.enable(8),L.premultipliedAlpha&&o.enable(9),L.shadowMapEnabled&&o.enable(10),L.doubleSided&&o.enable(11),L.flipSided&&o.enable(12),L.useDepthPacking&&o.enable(13),L.dithering&&o.enable(14),L.transmission&&o.enable(15),L.sheen&&o.enable(16),L.opaque&&o.enable(17),L.pointsUvs&&o.enable(18),L.decodeVideoTexture&&o.enable(19),L.decodeVideoTextureEmissive&&o.enable(20),L.alphaToCoverage&&o.enable(21),L.numLightProbeGrids>0&&o.enable(22),L.hasPositionAttribute&&o.enable(23),w.push(o.mask)}function R(w){let L=x[w.type],Y;if(L){let W=fs[L];Y=h0.clone(W.uniforms)}else Y=w.uniforms;return Y}function O(w,L){let Y=g.get(L);return Y!==void 0?++Y.usedTimes:(Y=new cM(i,L,w,s),f.push(Y),g.set(L,Y)),Y}function I(w){if(--w.usedTimes===0){let L=f.indexOf(w);f[L]=f[f.length-1],f.pop(),g.delete(w.cacheKey),w.destroy()}}function z(w){c.remove(w)}function B(){c.dispose()}return{getParameters:m,getProgramCacheKey:C,getUniforms:R,acquireProgram:O,releaseProgram:I,releaseShaderCache:z,programs:f,dispose:B}}function dM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,d){i.get(o)[c]=d}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function pM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function P0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function I0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(x){let _=0;return x.isInstancedMesh&&(_+=2),x.isSkinnedMesh&&(_+=1),_}function c(x,_,m,C,v,M){let R=i[e];return R===void 0?(R={id:x.id,object:x,geometry:_,material:m,materialVariant:o(x),groupOrder:C,renderOrder:x.renderOrder,z:v,group:M},i[e]=R):(R.id=x.id,R.object=x,R.geometry=_,R.material=m,R.materialVariant=o(x),R.groupOrder=C,R.renderOrder=x.renderOrder,R.z=v,R.group=M),e++,R}function d(x,_,m,C,v,M,R){R.reversedDepth===!0&&(v=-v);let O=c(x,_,m,C,v,M);m.transmission>0?n.push(O):m.transparent===!0?s.push(O):t.push(O)}function f(x,_,m,C,v,M){let R=c(x,_,m,C,v,M);m.transmission>0?n.unshift(R):m.transparent===!0?s.unshift(R):t.unshift(R)}function g(x,_){t.length>1&&t.sort(x||pM),n.length>1&&n.sort(_||P0),s.length>1&&s.sort(_||P0)}function y(){for(let x=e,_=i.length;x<_;x++){let m=i[x];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:d,unshift:f,finish:y,sort:g}}function mM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new I0,i.set(n,[o])):s>=r.length?(o=new I0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function xM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var _M=0;function vM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yM(i){let e=new gM,t=xM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)n.probe.push(new X);let s=new X,r=new Pt,o=new Pt;function c(f){let g=0,y=0,x=0;for(let ee=0;ee<9;ee++)n.probe[ee].set(0,0,0);let _=0,m=0,C=0,v=0,M=0,R=0,O=0,I=0,z=0,B=0,w=0,L=0,Y=0,W=0;f.sort(vM);for(let ee=0,ce=f.length;ee<ce;ee++){let q=f[ee],ie=q.color,de=q.intensity,le=q.distance,ye=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===sr?ye=q.shadow.map.texture:ye=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)g+=ie.r*de,y+=ie.g*de,x+=ie.b*de;else if(q.isLightProbe){for(let pe=0;pe<9;pe++)n.probe[pe].addScaledVector(q.sh.coefficients[pe],de);W++}else if(q.isSunLight){let pe=e.get(q);if(pe.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let re=q.shadow,j=t.get(q);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[m]=j,n.sunShadowMap[m]=ye;let Xe=re.getViewportCount();for(let Me=0;Me<Xe;Me++)n.sunShadowMatrix[C+Me]=re.getMatrix(Me),n.sunShadowCascade[C+Me]=re._cascadeData[Me];C+=Xe,m++}n.sun[_]=pe,_++}else if(q.isDirectionalLight){let pe=e.get(q);if(pe.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let re=q.shadow,j=t.get(q);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize=re.mapSize,n.directionalShadow[v]=j,n.directionalShadowMap[v]=ye,n.directionalShadowMatrix[v]=q.shadow.matrix,z++}n.directional[v]=pe,v++}else if(q.isSpotLight){let pe=e.get(q);pe.position.setFromMatrixPosition(q.matrixWorld),pe.color.copy(ie).multiplyScalar(de),pe.distance=le,pe.coneCos=Math.cos(q.angle),pe.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),pe.decay=q.decay,n.spot[R]=pe;let re=q.shadow;if(q.map&&(n.spotLightMap[L]=q.map,L++,re.updateMatrices(q),q.castShadow&&Y++),n.spotLightMatrix[R]=re.matrix,q.castShadow){let j=t.get(q);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize=re.mapSize,n.spotShadow[R]=j,n.spotShadowMap[R]=ye,w++}R++}else if(q.isRectAreaLight){let pe=e.get(q);pe.color.copy(ie).multiplyScalar(de),pe.halfWidth.set(q.width*.5,0,0),pe.halfHeight.set(0,q.height*.5,0),n.rectArea[O]=pe,O++}else if(q.isPointLight){let pe=e.get(q);if(pe.color.copy(q.color).multiplyScalar(q.intensity),pe.distance=q.distance,pe.decay=q.decay,q.castShadow){let re=q.shadow,j=t.get(q);j.shadowIntensity=re.intensity,j.shadowBias=re.bias,j.shadowNormalBias=re.normalBias,j.shadowRadius=re.radius,j.shadowMapSize=re.mapSize,j.shadowCameraNear=re.camera.near,j.shadowCameraFar=re.camera.far,n.pointShadow[M]=j,n.pointShadowMap[M]=ye,n.pointShadowMatrix[M]=q.shadow.matrix,B++}n.point[M]=pe,M++}else if(q.isHemisphereLight){let pe=e.get(q);pe.skyColor.copy(q.color).multiplyScalar(de),pe.groundColor.copy(q.groundColor).multiplyScalar(de),n.hemi[I]=pe,I++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=g,n.ambient[1]=y,n.ambient[2]=x;let $=n.hash;($.sunLength!==_||$.directionalLength!==v||$.pointLength!==M||$.spotLength!==R||$.rectAreaLength!==O||$.hemiLength!==I||$.numSunShadows!==m||$.numDirectionalShadows!==z||$.numPointShadows!==B||$.numSpotShadows!==w||$.numSpotMaps!==L||$.numLightProbes!==W)&&(n.sun.length=_,n.directional.length=v,n.spot.length=R,n.rectArea.length=O,n.point.length=M,n.hemi.length=I,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=z,n.directionalShadowMap.length=z,n.directionalShadowMatrix.length=z,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=w,n.spotShadowMap.length=w,n.spotLightMatrix.length=w+L-Y,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=Y,n.numLightProbes=W,$.sunLength=_,$.directionalLength=v,$.pointLength=M,$.spotLength=R,$.rectAreaLength=O,$.hemiLength=I,$.numSunShadows=m,$.numDirectionalShadows=z,$.numPointShadows=B,$.numSpotShadows=w,$.numSpotMaps=L,$.numLightProbes=W,n.version=_M++)}function d(f,g){let y=0,x=0,_=0,m=0,C=0,v=0,M=g.matrixWorldInverse;for(let R=0,O=f.length;R<O;R++){let I=f[R];if(I.isSunLight){let z=n.sun[y];z.direction.setFromMatrixPosition(I.matrixWorld),z.direction.transformDirection(M),y++}else if(I.isDirectionalLight){let z=n.directional[x];z.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(M),x++}else if(I.isSpotLight){let z=n.spot[m];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(M),z.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),z.direction.sub(s),z.direction.transformDirection(M),m++}else if(I.isRectAreaLight){let z=n.rectArea[C];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(M),o.identity(),r.copy(I.matrixWorld),r.premultiply(M),o.extractRotation(r),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),z.halfWidth.applyMatrix4(o),z.halfHeight.applyMatrix4(o),C++}else if(I.isPointLight){let z=n.point[_];z.position.setFromMatrixPosition(I.matrixWorld),z.position.applyMatrix4(M),_++}else if(I.isHemisphereLight){let z=n.hemi[v];z.direction.setFromMatrixPosition(I.matrixWorld),z.direction.transformDirection(M),v++}}}return{setup:c,setupView:d,state:n}}function L0(i){let e=new yM(i),t=[],n=[],s=[];function r(y){g.camera=y,t.length=0,n.length=0,s.length=0}function o(y){y.isLightProbeGrid?s.push(y):t.push(y)}function c(y){n.push(y)}function d(){e.setup(t),s.sort((y,x)=>y.priority-x.priority||y.id-x.id)}function f(y){e.setupView(t,y)}let g={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:d,setupLightsView:f,pushLight:o,pushShadow:c}}function MM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),c;return o===void 0?(c=new L0(i),e.set(s,[c])):r>=o.length?(c=new L0(i),o.push(c)):c=o[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var SM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,TM=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],wM=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],D0=new Pt,ml=new X,ud=new X;function AM(i,e,t){let n=new $s,s=new rt,r=new rt,o=new Ht,c=new Ga,d=new Zc,f={},g=t.maxTextureSize,y={[ir]:jn,[jn]:ir,[mn]:mn},x=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:SM,fragmentShader:bM}),_=x.clone();_.defines.HORIZONTAL_PASS=1;let m=new on;m.setAttribute("position",new Ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new jt(m,x),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let M=this.type;this.render=function(B,w,L){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||B.length===0)return;this.type===Cm&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let Y=i.getRenderTarget(),W=i.getActiveCubeFace(),$=i.getActiveMipmapLevel(),ee=i.state;ee.setBlending(Ur),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);let ce=M!==this.type;ce&&w.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(ie=>ie.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,ie=B.length;q<ie;q++){let de=B[q],le=de.shadow;if(le===void 0){it("WebGLShadowMap:",de,"has no shadow.");continue}if(le.autoUpdate===!1&&le.needsUpdate===!1)continue;s.copy(le.mapSize);let ye=le.getFrameExtents();s.multiply(ye),r.copy(le.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/ye.x),s.x=r.x*ye.x,le.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/ye.y),s.y=r.y*ye.y,le.mapSize.y=r.y));let pe=i.state.buffers.depth.getReversed();if(le.camera._reversedDepth=pe,le.map===null||ce===!0){if(le.map!==null&&(le.map.depthTexture!==null&&(le.map.depthTexture.dispose(),le.map.depthTexture=null),le.map.dispose()),this.type===qa){if(de.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}le.map=new Hn(s.x,s.y,{format:sr,type:gi,minFilter:wn,magFilter:wn,generateMipmaps:!1}),le.map.texture.name=de.name+".shadowMap",le.map.depthTexture=new qi(s.x,s.y,si),le.map.depthTexture.name=de.name+".shadowMapDepth",le.map.depthTexture.format=Rs,le.map.depthTexture.compareFunction=null,le.map.depthTexture.minFilter=pn,le.map.depthTexture.magFilter=pn}else de.isPointLight?(le.map=new xl(s.x),le.map.depthTexture=new Ko(s.x,Yi)):(le.map=new Hn(s.x,s.y),le.map.depthTexture=new qi(s.x,s.y,Yi)),le.map.depthTexture.name=de.name+".shadowMap",le.map.depthTexture.format=Rs,this.type===Nr?(le.map.depthTexture.compareFunction=pe?$f:Kf,le.map.depthTexture.minFilter=wn,le.map.depthTexture.magFilter=wn):(le.map.depthTexture.compareFunction=null,le.map.depthTexture.minFilter=pn,le.map.depthTexture.magFilter=pn);le.camera.updateProjectionMatrix()}le.map.isWebGLCubeRenderTarget!==!0&&(le.map.width!==s.x||le.map.height!==s.y)&&le.map.setSize(s.x,s.y);let re=le.map.isWebGLCubeRenderTarget?6:le.getViewportCount();de.isPointLight!==!0&&le.updateMatrices(de,L);let j=(le.camera.layers.mask&4294967294)!==0?le.camera.layers:L.layers;for(let Xe=0;Xe<re;Xe++){let Me=le.getCamera(Xe);if(de.isPointLight){let he=le.camera,Ne=le.matrix,Ge=de.distance||he.far;Ge!==he.far&&(he.far=Ge,he.updateProjectionMatrix()),ml.setFromMatrixPosition(de.matrixWorld),he.position.copy(ml),ud.copy(he.position),ud.add(TM[Xe]),he.up.copy(wM[Xe]),he.lookAt(ud),he.updateMatrixWorld(),Ne.makeTranslation(-ml.x,-ml.y,-ml.z),D0.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),le._frustum.setFromProjectionMatrix(D0,he.coordinateSystem,he.reversedDepth)}if(le.map.isWebGLCubeRenderTarget)i.setRenderTarget(le.map,Xe),i.clear();else{Xe===0&&(i.setRenderTarget(le.map),i.clear());let he=le.getViewport(Xe);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),ee.viewport(o)}n=le.getFrustum(Xe),I(w,L,Me,de,j,this.type)}le.isPointLightShadow!==!0&&this.type===qa&&R(le,L),le.needsUpdate=!1}M=this.type,v.needsUpdate=!1,i.setRenderTarget(Y,W,$)};function R(B,w){let L=e.update(C);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,_.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,_.needsUpdate=!0),B.mapPass===null?B.mapPass=new Hn(s.x,s.y,{format:sr,type:gi}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),x.uniforms.shadow_pass.value=B.map.depthTexture,x.uniforms.resolution.value.set(B.map.width,B.map.height),x.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(w,null,L,x,C,null),_.uniforms.shadow_pass.value=B.mapPass.texture,_.uniforms.resolution.value.set(B.map.width,B.map.height),_.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(w,null,L,_,C,null)}function O(B,w,L,Y){let W=null,$=L.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if($!==void 0)W=$;else if(W=L.isPointLight===!0?d:c,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let ee=W.uuid,ce=w.uuid,q=f[ee];q===void 0&&(q={},f[ee]=q);let ie=q[ce];ie===void 0&&(ie=W.clone(),q[ce]=ie,w.addEventListener("dispose",z)),W=ie}if(W.visible=w.visible,W.wireframe=w.wireframe,Y===qa?W.side=w.shadowSide!==null?w.shadowSide:w.side:W.side=w.shadowSide!==null?w.shadowSide:y[w.side],W.alphaMap=w.alphaMap,W.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,W.map=w.map,W.clipShadows=w.clipShadows,W.clippingPlanes=w.clippingPlanes,W.clipIntersection=w.clipIntersection,W.displacementMap=w.displacementMap,W.displacementScale=w.displacementScale,W.displacementBias=w.displacementBias,W.wireframeLinewidth=w.wireframeLinewidth,W.linewidth=w.linewidth,L.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let ee=i.properties.get(W);ee.light=L}return W}function I(B,w,L,Y,W,$){if(B.visible===!1)return;if(B.layers.test(W)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&$===qa)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,B.matrixWorld);let q=e.update(B),ie=B.material;if(Array.isArray(ie)){let de=q.groups;for(let le=0,ye=de.length;le<ye;le++){let pe=de[le],re=ie[pe.materialIndex];if(re&&re.visible){let j=O(B,re,Y,$);B.onBeforeShadow(i,B,w,L,q,j,pe),i.renderBufferDirect(L,null,q,j,B,pe),B.onAfterShadow(i,B,w,L,q,j,pe)}}}else if(ie.visible){let de=O(B,ie,Y,$);B.onBeforeShadow(i,B,w,L,q,de,null),i.renderBufferDirect(L,null,q,de,B,null),B.onAfterShadow(i,B,w,L,q,de,null)}}let ce=B.children;for(let q=0,ie=ce.length;q<ie;q++)I(ce[q],w,L,Y,W,$)}function z(B){B.target.removeEventListener("dispose",z);for(let L in f){let Y=f[L],W=B.target.uuid;W in Y&&(Y[W].dispose(),delete Y[W])}}}function EM(i,e){function t(){let H=!1,xe=new Ht,me=null,Ce=new Ht(0,0,0,0);return{setMask:function(Ee){me!==Ee&&!H&&(i.colorMask(Ee,Ee,Ee,Ee),me=Ee)},setLocked:function(Ee){H=Ee},setClear:function(Ee,De,Qe,ft,Ae){Ae===!0&&(Ee*=ft,De*=ft,Qe*=ft),xe.set(Ee,De,Qe,ft),Ce.equals(xe)===!1&&(i.clearColor(Ee,De,Qe,ft),Ce.copy(xe))},reset:function(){H=!1,me=null,Ce.set(-1,0,0,0)}}}function n(){let H=!1,xe=!1,me=null,Ce=null,Ee=null;return{setReversed:function(De){if(xe!==De){let Qe=e.get("EXT_clip_control");De?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),xe=De;let ft=Ee;Ee=null,this.setClear(ft)}},getReversed:function(){return xe},setTest:function(De){De?Ue(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(De){me!==De&&!H&&(i.depthMask(De),me=De)},setFunc:function(De){if(xe&&(De=o0[De]),Ce!==De){switch(De){case Rc:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case Pa:i.depthFunc(i.LEQUAL);break;case Lc:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Nc:i.depthFunc(i.GREATER);break;case Uc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=De}},setLocked:function(De){H=De},setClear:function(De){Ee!==De&&(Ee=De,xe&&(De=1-De),i.clearDepth(De))},reset:function(){H=!1,me=null,Ce=null,Ee=null,xe=!1}}}function s(){let H=!1,xe=null,me=null,Ce=null,Ee=null,De=null,Qe=null,ft=null,Ae=null;return{setTest:function(tt){H||(tt?Ue(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(tt){xe!==tt&&!H&&(i.stencilMask(tt),xe=tt)},setFunc:function(tt,gt,Te){(me!==tt||Ce!==gt||Ee!==Te)&&(i.stencilFunc(tt,gt,Te),me=tt,Ce=gt,Ee=Te)},setOp:function(tt,gt,Te){(De!==tt||Qe!==gt||ft!==Te)&&(i.stencilOp(tt,gt,Te),De=tt,Qe=gt,ft=Te)},setLocked:function(tt){H=tt},setClear:function(tt){Ae!==tt&&(i.clearStencil(tt),Ae=tt)},reset:function(){H=!1,xe=null,me=null,Ce=null,Ee=null,De=null,Qe=null,ft=null,Ae=null}}}let r=new t,o=new n,c=new s,d={},f=new WeakMap,g={},y={},x={},_=new WeakMap,m=[],C=null,v=!1,M=null,R=null,O=null,I=null,z=null,B=null,w=null,L=new We(0,0,0),Y=0,W=!1,$=null,ee=null,ce=null,q=null,ie=null,de=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),le=!1,ye=0,pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(ye=parseFloat(/^WebGL (\d)/.exec(pe)[1]),le=ye>=1):pe.indexOf("OpenGL ES")!==-1&&(ye=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),le=ye>=2);let re=null,j={},Xe=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),he=new Ht().fromArray(Xe),Ne=new Ht().fromArray(Me);function Ge(H,xe,me,Ce){let Ee=new Uint8Array(4),De=i.createTexture();i.bindTexture(H,De),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<me;Qe++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(xe+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return De}let nt={};nt[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Ue(i.DEPTH_TEST),o.setFunc(Pa),en(!1),Gt(Pf),Ue(i.CULL_FACE),Wt(Ur);function Ue(H){g[H]!==!0&&(i.enable(H),g[H]=!0)}function Ke(H){g[H]!==!1&&(i.disable(H),g[H]=!1)}function Ct(H,xe){return x[H]!==xe?(i.bindFramebuffer(H,xe),x[H]=xe,H===i.DRAW_FRAMEBUFFER&&(x[i.FRAMEBUFFER]=xe),H===i.FRAMEBUFFER&&(x[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function st(H,xe){let me=m,Ce=!1;if(H){me=_.get(xe),me===void 0&&(me=[],_.set(xe,me));let Ee=H.textures;if(me.length!==Ee.length||me[0]!==i.COLOR_ATTACHMENT0){for(let De=0,Qe=Ee.length;De<Qe;De++)me[De]=i.COLOR_ATTACHMENT0+De;me.length=Ee.length,Ce=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(me)}function at(H){return C!==H?(i.useProgram(H),C=H,!0):!1}let Lt={[Fr]:i.FUNC_ADD,[Pm]:i.FUNC_SUBTRACT,[Im]:i.FUNC_REVERSE_SUBTRACT};Lt[Lm]=i.MIN,Lt[Dm]=i.MAX;let bt={[Nm]:i.ZERO,[Um]:i.ONE,[Fm]:i.SRC_COLOR,[Df]:i.SRC_ALPHA,[Gm]:i.SRC_ALPHA_SATURATE,[km]:i.DST_COLOR,[Bm]:i.DST_ALPHA,[Om]:i.ONE_MINUS_SRC_COLOR,[Nf]:i.ONE_MINUS_SRC_ALPHA,[Vm]:i.ONE_MINUS_DST_COLOR,[zm]:i.ONE_MINUS_DST_ALPHA,[Hm]:i.CONSTANT_COLOR,[Wm]:i.ONE_MINUS_CONSTANT_COLOR,[Xm]:i.CONSTANT_ALPHA,[qm]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(H,xe,me,Ce,Ee,De,Qe,ft,Ae,tt){if(H===Ur){v===!0&&(Ke(i.BLEND),v=!1);return}if(v===!1&&(Ue(i.BLEND),v=!0),H!==Rm){if(H!==M||tt!==W){if((R!==Fr||z!==Fr)&&(i.blendEquation(i.FUNC_ADD),R=Fr,z=Fr),tt)switch(H){case Ya:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFunc(i.ONE,i.ONE);break;case If:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",H);break}else switch(H){case Ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case If:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lf:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",H);break}O=null,I=null,B=null,w=null,L.set(0,0,0),Y=0,M=H,W=tt}return}Ee=Ee||xe,De=De||me,Qe=Qe||Ce,(xe!==R||Ee!==z)&&(i.blendEquationSeparate(Lt[xe],Lt[Ee]),R=xe,z=Ee),(me!==O||Ce!==I||De!==B||Qe!==w)&&(i.blendFuncSeparate(bt[me],bt[Ce],bt[De],bt[Qe]),O=me,I=Ce,B=De,w=Qe),(ft.equals(L)===!1||Ae!==Y)&&(i.blendColor(ft.r,ft.g,ft.b,Ae),L.copy(ft),Y=Ae),M=H,W=!1}function ut(H,xe){H.side===mn?Ke(i.CULL_FACE):Ue(i.CULL_FACE);let me=H.side===jn;xe&&(me=!me),en(me),H.blending===Ya&&H.transparent===!1?Wt(Ur):Wt(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);let Ce=H.stencilWrite;c.setTest(Ce),Ce&&(c.setMask(H.stencilWriteMask),c.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),c.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Xt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Ue(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function en(H){$!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),$=H)}function Gt(H){H!==Am?(Ue(i.CULL_FACE),H!==ee&&(H===Pf?i.cullFace(i.BACK):H===Em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),ee=H}function Nn(H){H!==ce&&(le&&i.lineWidth(H),ce=H)}function Xt(H,xe,me){H?(Ue(i.POLYGON_OFFSET_FILL),(q!==xe||ie!==me)&&(q=xe,ie=me,o.getReversed()&&(xe=-xe,me=-me),i.polygonOffset(xe,me))):Ke(i.POLYGON_OFFSET_FILL)}function Qn(H){H?Ue(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function qn(H){H===void 0&&(H=i.TEXTURE0+de-1),re!==H&&(i.activeTexture(H),re=H)}function gn(H,xe,me){me===void 0&&(re===null?me=i.TEXTURE0+de-1:me=re);let Ce=j[me];Ce===void 0&&(Ce={type:void 0,texture:void 0},j[me]=Ce),(Ce.type!==H||Ce.texture!==xe)&&(re!==me&&(i.activeTexture(me),re=me),i.bindTexture(H,xe||nt[H]),Ce.type=H,Ce.texture=xe)}function K(){let H=j[re];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Yn(){try{i.compressedTexImage2D(...arguments)}catch(H){ct("WebGLState:",H)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(H){ct("WebGLState:",H)}}function qt(){try{i.texSubImage2D(...arguments)}catch(H){ct("WebGLState:",H)}}function Be(){try{i.texSubImage3D(...arguments)}catch(H){ct("WebGLState:",H)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){ct("WebGLState:",H)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(H){ct("WebGLState:",H)}}function lt(){try{i.texStorage2D(...arguments)}catch(H){ct("WebGLState:",H)}}function U(){try{i.texStorage3D(...arguments)}catch(H){ct("WebGLState:",H)}}function E(){try{i.texImage2D(...arguments)}catch(H){ct("WebGLState:",H)}}function ne(){try{i.texImage3D(...arguments)}catch(H){ct("WebGLState:",H)}}function be(H){return y[H]!==void 0?y[H]:i.getParameter(H)}function ve(H,xe){y[H]!==xe&&(i.pixelStorei(H,xe),y[H]=xe)}function Pe(H){he.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),he.copy(H))}function Ie(H){Ne.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Ne.copy(H))}function ue(H,xe){let me=f.get(xe);me===void 0&&(me=new WeakMap,f.set(xe,me));let Ce=me.get(H);Ce===void 0&&(Ce=i.getUniformBlockIndex(xe,H.name),i.uniformBlockBinding(xe,Ce,Ce),me.set(H,Ce))}function ge(H,xe,me){let Ee=f.get(xe).get(H);d[Ee]!==me&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,me),d[Ee]=me)}function Re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),g={},y={},re=null,j={},x={},d={},_=new WeakMap,m=[],C=null,v=!1,M=null,R=null,O=null,I=null,z=null,B=null,w=null,L=new We(0,0,0),Y=0,W=!1,$=null,ee=null,ce=null,q=null,ie=null,he.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:Ue,disable:Ke,bindFramebuffer:Ct,drawBuffers:st,useProgram:at,setBlending:Wt,setMaterial:ut,setFlipSided:en,setCullFace:Gt,setLineWidth:Nn,setPolygonOffset:Xt,setScissorTest:Qn,activeTexture:qn,bindTexture:gn,unbindTexture:K,compressedTexImage2D:Yn,compressedTexImage3D:Bt,texImage2D:E,texImage3D:ne,pixelStorei:ve,getParameter:be,updateUBOMapping:ue,uniformBlockBinding:ge,texStorage2D:lt,texStorage3D:U,texSubImage2D:qt,texSubImage3D:Be,compressedTexSubImage2D:Kt,compressedTexSubImage3D:je,scissor:Pe,viewport:Ie,reset:Re}}function CM(i,e,t,n,s,r,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new rt,g=new WeakMap,y=new Set,x,_=new WeakMap,m=new Set,C=new FinalizationRegistry(U=>m.delete(U)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(U,E){return v?new OffscreenCanvas(U,E):ko("canvas")}function R(U,E,ne){let be=1,ve=lt(U);if((ve.width>ne||ve.height>ne)&&(be=ne/Math.max(ve.width,ve.height)),be<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Pe=Math.floor(be*ve.width),Ie=Math.floor(be*ve.height);x===void 0&&(x=M(Pe,Ie));let ue=E?M(Pe,Ie):x;return ue.width=Pe,ue.height=Ie,ue.getContext("2d").drawImage(U,0,0,Pe,Ie),it("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+Pe+"x"+Ie+")."),ue}else return"data"in U&&it("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),U;return U}function O(U){return U.generateMipmaps}function I(U){i.generateMipmap(U)}function z(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(U,E,ne,be,ve,Pe=!1){if(U!==null){if(i[U]!==void 0)return i[U];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ie;be&&(Ie=e.get("EXT_texture_norm16"),Ie||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=E;if(E===i.RED&&(ne===i.FLOAT&&(ue=i.R32F),ne===i.HALF_FLOAT&&(ue=i.R16F),ne===i.UNSIGNED_BYTE&&(ue=i.R8),ne===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.R16_EXT),ne===i.SHORT&&Ie&&(ue=Ie.R16_SNORM_EXT)),E===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.R8UI),ne===i.UNSIGNED_SHORT&&(ue=i.R16UI),ne===i.UNSIGNED_INT&&(ue=i.R32UI),ne===i.BYTE&&(ue=i.R8I),ne===i.SHORT&&(ue=i.R16I),ne===i.INT&&(ue=i.R32I)),E===i.RG&&(ne===i.FLOAT&&(ue=i.RG32F),ne===i.HALF_FLOAT&&(ue=i.RG16F),ne===i.UNSIGNED_BYTE&&(ue=i.RG8),ne===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RG16_EXT),ne===i.SHORT&&Ie&&(ue=Ie.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.RG8UI),ne===i.UNSIGNED_SHORT&&(ue=i.RG16UI),ne===i.UNSIGNED_INT&&(ue=i.RG32UI),ne===i.BYTE&&(ue=i.RG8I),ne===i.SHORT&&(ue=i.RG16I),ne===i.INT&&(ue=i.RG32I)),E===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),ne===i.UNSIGNED_INT&&(ue=i.RGB32UI),ne===i.BYTE&&(ue=i.RGB8I),ne===i.SHORT&&(ue=i.RGB16I),ne===i.INT&&(ue=i.RGB32I)),E===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),ne===i.UNSIGNED_INT&&(ue=i.RGBA32UI),ne===i.BYTE&&(ue=i.RGBA8I),ne===i.SHORT&&(ue=i.RGBA16I),ne===i.INT&&(ue=i.RGBA32I)),E===i.RGB&&(ne===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGB16_EXT),ne===i.SHORT&&Ie&&(ue=Ie.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),E===i.RGBA){let ge=Pe?zo:At.getTransfer(ve);ne===i.FLOAT&&(ue=i.RGBA32F),ne===i.HALF_FLOAT&&(ue=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ue=ge===Ot?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Ie&&(ue=Ie.RGBA16_EXT),ne===i.SHORT&&Ie&&(ue=Ie.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function w(U,E){let ne;return U?E===null||E===Yi||E===Br?ne=i.DEPTH24_STENCIL8:E===si?ne=i.DEPTH32F_STENCIL8:E===Ka&&(ne=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Yi||E===Br?ne=i.DEPTH_COMPONENT24:E===si?ne=i.DEPTH_COMPONENT32F:E===Ka&&(ne=i.DEPTH_COMPONENT16),ne}function L(U,E){return O(U)===!0||U.isFramebufferTexture&&U.minFilter!==pn&&U.minFilter!==wn?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function Y(U){let E=new WeakRef(U);n.get(U).__ref=E,m.add(E),C.register(U,E,E)}function W(U){let E=n.get(U).__ref;E!==void 0&&(m.delete(E),C.unregister(E))}function $(U){ce(U.target)}function ee(U){q(U.target)}function ce(U){U.removeEventListener("dispose",$),W(U),de(U),U.isVideoTexture&&g.delete(U),U.isHTMLTexture&&y.delete(U)}function q(U){U.removeEventListener("dispose",ee),W(U),ye(U)}function ie(){for(let U of m){let E=U.deref();E!==void 0&&(E.isRenderTarget===!0?q(E):ce(E))}m.clear(),y.clear()}function de(U){let E=n.get(U);if(E.__webglInit===void 0)return;let ne=U.source,be=_.get(ne);if(be){let ve=be[E.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&le(U),Object.keys(be).length===0&&_.delete(ne)}n.remove(U)}function le(U){let E=n.get(U);i.deleteTexture(E.__webglTexture);let ne=U.source,be=_.get(ne);delete be[E.__cacheKey],o.memory.textures--}function ye(U){let E=n.get(U);E.__depthDisposeCallback&&E.__depthDisposeCallback();let ne=U.depthTexture;if(ne&&ne.renderTarget===U&&ce(ne),U.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(E.__webglFramebuffer[ve]))for(let Pe=0;Pe<E.__webglFramebuffer[ve].length;Pe++)i.deleteFramebuffer(E.__webglFramebuffer[ve][Pe]);else i.deleteFramebuffer(E.__webglFramebuffer[ve]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ve])}else{if(Array.isArray(E.__webglFramebuffer))for(let ve=0;ve<E.__webglFramebuffer.length;ve++)i.deleteFramebuffer(E.__webglFramebuffer[ve]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ve=0;ve<E.__webglColorRenderbuffer.length;ve++)E.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ve]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let be=U.textures;for(let ve=0,Pe=be.length;ve<Pe;ve++){let Ie=n.get(be[ve]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(be[ve])}n.remove(U)}let pe=0;function re(){pe=0}function j(){return pe}function Xe(U){pe=U}function Me(){let U=pe;return U>=s.maxTextures&&it("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),pe+=1,U}function he(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.mipmapsAutoUpdate),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function Ne(U,E){let ne=n.get(U);if(U.isVideoTexture&&Kt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&ne.__version!==U.version){let be=U.image;if(be===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(ne,U,E);return}}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+E)}function Ge(U,E){let ne=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){ut(ne,U,E);return}else U.isExternalTexture&&(ne.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+E)}function nt(U,E){let ne=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&ne.__version!==U.version){ut(ne,U,E);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+E)}function Ue(U,E){let ne=n.get(U);if(U.version>0&&ne.__version!==U.version){en(ne,U,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+E)}let Ke={[Fc]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Oc]:i.MIRRORED_REPEAT},Ct={[pn]:i.NEAREST,[Jm]:i.NEAREST_MIPMAP_NEAREST,[ol]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[ch]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},st={[Qm]:i.NEVER,[jf]:i.ALWAYS,[e0]:i.LESS,[Kf]:i.LEQUAL,[t0]:i.EQUAL,[$f]:i.GEQUAL,[n0]:i.GREATER,[i0]:i.NOTEQUAL};function at(U,E){if(E.type===si&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===wn||E.magFilter===ch||E.magFilter===ol||E.magFilter===Ns||E.minFilter===wn||E.minFilter===ch||E.minFilter===ol||E.minFilter===Ns)&&it("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Ke[E.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Ke[E.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Ke[E.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,Ct[E.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,Ct[E.minFilter]),E.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,st[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===pn||E.minFilter!==ol&&E.minFilter!==Ns||E.type===si&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Lt(U,E){let ne=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",$),Y(E));let be=E.source,ve=_.get(be);ve===void 0&&(ve={},_.set(be,ve));let Pe=he(E);if(Pe!==U.__cacheKey){ve[Pe]===void 0&&(ve[Pe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),ve[Pe].usedTimes++;let Ie=ve[U.__cacheKey];Ie!==void 0&&(ve[U.__cacheKey].usedTimes--,Ie.usedTimes===0&&le(E)),U.__cacheKey=Pe,U.__webglTexture=ve[Pe].texture}return ne}function bt(U,E,ne){return Math.floor(Math.floor(U/ne)/E)}function Wt(U,E,ne,be){let Pe=U.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,ne,be,E.data);else{Pe.sort((H,xe)=>H.start-xe.start);let Ie=0;for(let H=1;H<Pe.length;H++){let xe=Pe[Ie],me=Pe[H],Ce=xe.start+xe.count,Ee=bt(me.start,E.width,4),De=bt(xe.start,E.width,4);me.start<=Ce+1&&Ee===De&&bt(me.start+me.count-1,E.width,4)===Ee?xe.count=Math.max(xe.count,me.start+me.count-xe.start):(++Ie,Pe[Ie]=me)}Pe.length=Ie+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),ge=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let H=0,xe=Pe.length;H<xe;H++){let me=Pe[H],Ce=Math.floor(me.start/4),Ee=Math.ceil(me.count/4),De=Ce%E.width,Qe=Math.floor(Ce/E.width),ft=Ee,Ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Qe),t.texSubImage2D(i.TEXTURE_2D,0,De,Qe,ft,Ae,ne,be,E.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function ut(U,E,ne){let be=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(be=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(be=i.TEXTURE_3D);let ve=Lt(U,E),Pe=E.source;t.bindTexture(be,U.__webglTexture,i.TEXTURE0+ne);let Ie=n.get(Pe);if(Pe.version!==Ie.__version||ve===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Ae=At.getPrimaries(At.workingColorSpace),tt=E.colorSpace===Fs?null:At.getPrimaries(E.colorSpace),gt=E.colorSpace===Fs||Ae===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ge=R(E.image,!1,s.maxTextureSize);ge=je(E,ge);let Re=r.convert(E.format,E.colorSpace),H=r.convert(E.type),xe=B(E.internalFormat,Re,H,E.normalized,E.colorSpace,E.isVideoTexture);at(be,E);let me,Ce=E.mipmaps,Ee=E.isVideoTexture!==!0,De=Ie.__version===void 0||ve===!0,Qe=Pe.dataReady,ft=L(E,ge);if(E.isDepthTexture)xe=w(E.format===Us,E.type),De&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,xe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,xe,ge.width,ge.height,0,Re,H,null));else if(E.isDataTexture)if(Ce.length>0){Ee&&De&&t.texStorage2D(i.TEXTURE_2D,ft,xe,Ce[0].width,Ce[0].height);for(let Ae=0,tt=Ce.length;Ae<tt;Ae++)me=Ce[Ae],Ee?Qe&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,me.width,me.height,Re,H,me.data):t.texImage2D(i.TEXTURE_2D,Ae,xe,me.width,me.height,0,Re,H,me.data);E.generateMipmaps=!1}else Ee?(De&&t.texStorage2D(i.TEXTURE_2D,ft,xe,ge.width,ge.height),Qe&&Wt(E,ge,Re,H)):t.texImage2D(i.TEXTURE_2D,0,xe,ge.width,ge.height,0,Re,H,ge.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ee&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,xe,Ce[0].width,Ce[0].height,ge.depth);for(let Ae=0,tt=Ce.length;Ae<tt;Ae++)if(me=Ce[Ae],E.format!==Zi)if(Re!==null)if(Ee){if(Qe)if(E.layerUpdates.size>0){let gt=cd(me.width,me.height,E.format,E.type);for(let Te of E.layerUpdates){let Nt=me.data.subarray(Te*gt/me.data.BYTES_PER_ELEMENT,(Te+1)*gt/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,Te,me.width,me.height,1,Re,Nt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,ge.depth,Re,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,xe,me.width,me.height,ge.depth,0,me.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,me.width,me.height,ge.depth,Re,H,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,xe,me.width,me.height,ge.depth,0,Re,H,me.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ee&&De&&t.texStorage2D(i.TEXTURE_2D,ft,xe,Ce[0].width,Ce[0].height);for(let Ae=0,tt=Ce.length;Ae<tt;Ae++)me=Ce[Ae],E.format!==Zi?Re!==null?Ee?Qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,me.width,me.height,Re,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,xe,me.width,me.height,0,me.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Qe&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,me.width,me.height,Re,H,me.data):t.texImage2D(i.TEXTURE_2D,Ae,xe,me.width,me.height,0,Re,H,me.data)}else if(E.isDataArrayTexture)if(Ee){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ft,xe,ge.width,ge.height,ge.depth),Qe)if(E.layerUpdates.size>0){let Ae=cd(ge.width,ge.height,E.format,E.type);for(let tt of E.layerUpdates){let gt=ge.data.subarray(tt*Ae/ge.data.BYTES_PER_ELEMENT,(tt+1)*Ae/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,ge.width,ge.height,1,Re,H,gt)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Re,H,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,ge.width,ge.height,ge.depth,0,Re,H,ge.data);else if(E.isData3DTexture)Ee?(De&&t.texStorage3D(i.TEXTURE_3D,ft,xe,ge.width,ge.height,ge.depth),Qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Re,H,ge.data)):t.texImage3D(i.TEXTURE_3D,0,xe,ge.width,ge.height,ge.depth,0,Re,H,ge.data);else if(E.isFramebufferTexture){if(De)if(Ee)t.texStorage2D(i.TEXTURE_2D,ft,xe,ge.width,ge.height);else{let Ae=ge.width,tt=ge.height;for(let gt=0;gt<ft;gt++)t.texImage2D(i.TEXTURE_2D,gt,xe,Ae,tt,0,Re,H,null),Ae>>=1,tt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let Ae=i.canvas;if(Ae.hasAttribute("layoutsubtree")||Ae.setAttribute("layoutsubtree","true"),ge.parentNode!==Ae){Ae.appendChild(ge),y.add(E),Ae.onpaint=tt=>{let gt=tt.changedElements;for(let Te of y)gt.includes(Te.image)&&(Te.needsUpdate=!0)},Ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ge);else{let gt=i.RGBA,Te=i.RGBA,Nt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,gt,Te,Nt,ge)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Ee&&De){let Ae=lt(Ce[0]);t.texStorage2D(i.TEXTURE_2D,ft,xe,Ae.width,Ae.height)}for(let Ae=0,tt=Ce.length;Ae<tt;Ae++)me=Ce[Ae],Ee?Qe&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Re,H,me):t.texImage2D(i.TEXTURE_2D,Ae,xe,Re,H,me);E.generateMipmaps=!1}else if(Ee){if(De){let Ae=lt(ge);t.texStorage2D(i.TEXTURE_2D,ft,xe,Ae.width,Ae.height)}Qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,H,ge)}else t.texImage2D(i.TEXTURE_2D,0,xe,Re,H,ge);O(E)&&E.mipmapsAutoUpdate===!0&&I(be),Ie.__version=Pe.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function en(U,E,ne){if(E.image.length!==6)return;let be=Lt(U,E),ve=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+ne);let Pe=n.get(ve);if(ve.version!==Pe.__version||be===!0){t.activeTexture(i.TEXTURE0+ne);let Ie=At.getPrimaries(At.workingColorSpace),ue=E.colorSpace===Fs?null:At.getPrimaries(E.colorSpace),ge=E.colorSpace===Fs||Ie===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Re=E.isCompressedTexture||E.image[0].isCompressedTexture,H=E.image[0]&&E.image[0].isDataTexture,xe=[];for(let Te=0;Te<6;Te++)!Re&&!H?xe[Te]=R(E.image[Te],!0,s.maxCubemapSize):xe[Te]=H?E.image[Te].image:E.image[Te],xe[Te]=je(E,xe[Te]);let me=xe[0],Ce=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),De=B(E.internalFormat,Ce,Ee,E.normalized,E.colorSpace),Qe=E.isVideoTexture!==!0,ft=Pe.__version===void 0||be===!0,Ae=ve.dataReady,tt=L(E,me);at(i.TEXTURE_CUBE_MAP,E);let gt;if(E.isDepthTexture){if(De=w(E.format===Us,E.type),ft)if(Qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,me.width,me.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,me.width,me.height,0,Ce,Ee,null)}else if(Re){Qe&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,De,me.width,me.height);for(let Te=0;Te<6;Te++){gt=xe[Te].mipmaps;for(let Nt=0;Nt<gt.length;Nt++){let It=gt[Nt];E.format!==Zi?Ce!==null?Qe?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Nt,0,0,It.width,It.height,Ce,It.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Nt,De,It.width,It.height,0,It.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Nt,0,0,It.width,It.height,Ce,Ee,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Nt,De,It.width,It.height,0,Ce,Ee,It.data)}}}else{if(gt=E.mipmaps,Qe&&ft){gt.length>0&&tt++;let Te=lt(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,tt,De,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(H){Qe?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,xe[Te].width,xe[Te].height,Ce,Ee,xe[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,xe[Te].width,xe[Te].height,0,Ce,Ee,xe[Te].data);for(let Nt=0;Nt<gt.length;Nt++){let ei=gt[Nt].image[Te].image;Qe?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Nt+1,0,0,ei.width,ei.height,Ce,Ee,ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Nt+1,De,ei.width,ei.height,0,Ce,Ee,ei.data)}}else{Qe?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Ce,Ee,xe[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,De,Ce,Ee,xe[Te]);for(let Nt=0;Nt<gt.length;Nt++){let It=gt[Nt];Qe?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Nt+1,0,0,Ce,Ee,It.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Nt+1,De,Ce,Ee,It.image[Te])}}}O(E)&&E.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),Pe.__version=ve.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function Gt(U,E,ne,be,ve,Pe){let Ie=r.convert(ne.format,ne.colorSpace),ue=r.convert(ne.type),ge=B(ne.internalFormat,Ie,ue,ne.normalized,ne.colorSpace),Re=n.get(E),H=n.get(ne);if(H.__renderTarget=E,!Re.__hasExternalTextures){let xe=Math.max(1,E.width>>Pe),me=Math.max(1,E.height>>Pe);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,Pe,ge,xe,me,E.depth,0,Ie,ue,null):t.texImage2D(ve,Pe,ge,xe,me,0,Ie,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),Be(E)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ve,H.__webglTexture,0,qt(E)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,be,ve,H.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Nn(U,E,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,U),E.depthBuffer){let be=E.depthTexture,ve=be&&be.isDepthTexture?be.type:null,Pe=w(E.stencilBuffer,ve),Ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Be(E)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(E),Pe,E.width,E.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(E),Pe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,U)}else{let be=E.textures;for(let ve=0;ve<be.length;ve++){let Pe=be[ve],Ie=r.convert(Pe.format,Pe.colorSpace),ue=r.convert(Pe.type),ge=B(Pe.internalFormat,Ie,ue,Pe.normalized,Pe.colorSpace);Be(E)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt(E),ge,E.width,E.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt(E),ge,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ge,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Xt(U,E,ne){let be=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=n.get(E.depthTexture);ve.__renderTarget=E;let Pe=be?E.depthTexture.image[0]:E.depthTexture.image;(!ve.__webglTexture||Pe.width!==E.width||Pe.height!==E.height)&&(Pe.width=E.width,Pe.height=E.height,E.depthTexture.needsUpdate=!0),be?Ue(E.depthTexture,0):Ne(E.depthTexture,0);let Ie=ve.__webglTexture,ue=qt(E),ge=be?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Re=E.depthTexture.format===Us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Rs)Be(E)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ge,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ge,Ie,0);else if(E.depthTexture.format===Us)Be(E)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,ge,Ie,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Re,ge,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qn(U){let E=n.get(U),ne=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){let be=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),be){let ve=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,be.removeEventListener("dispose",ve)};be.addEventListener("dispose",ve),E.__depthDisposeCallback=ve}E.__boundDepthTexture=be}if(U.depthTexture&&!E.__autoAllocateDepthBuffer)if(ne)for(let be=0;be<6;be++)Xt(E.__webglFramebuffer[be],U,be);else U.texture.mipmaps.length>0?Xt(E.__webglFramebuffer[0],U,0):Xt(E.__webglFramebuffer,U,0);else if(ne){E.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[be]),E.__webglDepthbuffer[be]===void 0)E.__webglDepthbuffer[be]=i.createRenderbuffer(),Nn(E.__webglDepthbuffer[be],U,!1);else{let ve=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer[be];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Pe)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Nn(E.__webglDepthbuffer,U,!1);else{let ve=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qn(U,E,ne){let be=n.get(U);E!==void 0&&Gt(be.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Qn(U)}function gn(U){let E=U.texture,ne=n.get(U),be=n.get(E);U.addEventListener("dispose",ee),Y(U);let ve=U.textures,Pe=U.isWebGLCubeRenderTarget===!0,Ie=ve.length>1;if(Ie||(be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture()),be.__version=E.version,o.memory.textures++),Pe){ne.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(E.mipmaps.length>0){ne.__webglFramebuffer[ue]=[];for(let ge=0;ge<E.mipmaps.length;ge++)ne.__webglFramebuffer[ue][ge]=i.createFramebuffer()}else ne.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(E.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ue=0;ue<E.mipmaps.length;ue++)ne.__webglFramebuffer[ue]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ue=0,ge=ve.length;ue<ge;ue++){let Re=n.get(ve[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Be(U)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ue=0;ue<ve.length;ue++){let ge=ve[ue];ne.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[ue]);let Re=r.convert(ge.format,ge.colorSpace),H=r.convert(ge.type),xe=B(ge.internalFormat,Re,H,ge.normalized,ge.colorSpace,U.isXRRenderTarget===!0),me=qt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,xe,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),Nn(ne.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,be.__webglTexture),at(i.TEXTURE_CUBE_MAP,E);for(let ue=0;ue<6;ue++)if(E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)Gt(ne.__webglFramebuffer[ue][ge],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else Gt(ne.__webglFramebuffer[ue],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);O(E)?I(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ue=0,ge=ve.length;ue<ge;ue++){let Re=ve[ue],H=n.get(Re),xe=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(xe=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,H.__webglTexture),at(xe,Re),Gt(ne.__webglFramebuffer,U,Re,i.COLOR_ATTACHMENT0+ue,xe,0),O(Re)&&I(xe)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ue=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,be.__webglTexture),at(ue,E),E.mipmaps.length>0)for(let ge=0;ge<E.mipmaps.length;ge++)Gt(ne.__webglFramebuffer[ge],U,E,i.COLOR_ATTACHMENT0,ue,ge);else Gt(ne.__webglFramebuffer,U,E,i.COLOR_ATTACHMENT0,ue,0);O(E)?I(ue):E.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Qn(U)}function K(U){let E=U.textures;for(let ne=0,be=E.length;ne<be;ne++){let ve=E[ne];if(O(ve)&&ve.mipmapsAutoUpdate===!0){let Pe=z(U),Ie=n.get(ve).__webglTexture;t.bindTexture(Pe,Ie),I(Pe),t.unbindTexture()}}}let Yn=[];function Bt(U){if(U.samples>0){if(Be(U)===!1){let E=U.textures,ne=U.width,be=U.height,ve=i.COLOR_BUFFER_BIT,Pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(U),ue=E.length>1;if(ue)for(let Re=0;Re<E.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Re=0;Re<E.length;Re++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let H=n.get(E[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,ne,be,0,0,ne,be,ve,i.NEAREST),d===!0&&(Yn.length=0,Yn.push(i.COLOR_ATTACHMENT0+Re),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Yn.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<E.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Re]);let H=n.get(E[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&d){let E=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function qt(U){return Math.min(s.maxSamples,U.samples)}function Be(U){let E=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Kt(U){let E=o.render.frame;g.get(U)!==E&&(g.set(U,E),U.update())}function je(U,E){let ne=U.colorSpace,be=U.format,ve=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ne!==Bo&&ne!==Fs&&(At.getTransfer(ne)===Ot?(be!==Zi||ve!==Wn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",ne)),E}function lt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(f.width=U.naturalWidth||U.width,f.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(f.width=U.displayWidth,f.height=U.displayHeight):(f.width=U.width,f.height=U.height),f}this.allocateTextureUnit=Me,this.resetTextureUnits=re,this.getTextureUnits=j,this.setTextureUnits=Xe,this.setTexture2D=Ne,this.setTexture2DArray=Ge,this.setTexture3D=nt,this.setTextureCube=Ue,this.rebindTextures=qn,this.setupRenderTarget=gn,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Qn,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=Be,this.dispose=ie}function RM(i,e){function t(n,s=Fs){let r,o=At.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===uh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hf)return i.BYTE;if(n===Wf)return i.SHORT;if(n===Ka)return i.UNSIGNED_SHORT;if(n===hh)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===si)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Yf)return i.ALPHA;if(n===Zf)return i.RGB;if(n===Zi)return i.RGBA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===$a)return i.RED;if(n===dh)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===ph)return i.RG_INTEGER;if(n===mh)return i.RGBA_INTEGER;if(n===ll||n===cl||n===hl||n===ul)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gh||n===xh||n===_h||n===vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yh||n===Mh||n===Sh||n===bh||n===Th||n===fl||n===wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yh||n===Mh)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bh)return r.COMPRESSED_R11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fl)return r.COMPRESSED_RG11_EAC;if(n===wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ah||n===Eh||n===Ch||n===Rh||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Oh||n===Bh||n===zh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ah)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ch)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ph)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ih)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zh)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kh||n===Vh||n===Gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kh)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Wh||n===dl||n===Xh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var PM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pi({vertexShader:PM,fragmentShader:IM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends os{constructor(e,t){super();let n=this,s=null,r=1,o=null,c="local-floor",d=1,f=null,g=null,y=null,x=null,_=null,m=null,C=typeof XRWebGLBinding<"u",v=new _d,M={},R=t.getContextAttributes(),O=null,I=null,z=[],B=[],w=new rt,L=null,Y=null,W=new ii;W.viewport=new Ht;let $=new ii;$.viewport=new Ht;let ee=[W,$],ce=new rh,q=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(he){let Ne=z[he];return Ne===void 0&&(Ne=new Fa,z[he]=Ne),Ne.getTargetRaySpace()},this.getControllerGrip=function(he){let Ne=z[he];return Ne===void 0&&(Ne=new Fa,z[he]=Ne),Ne.getGripSpace()},this.getHand=function(he){let Ne=z[he];return Ne===void 0&&(Ne=new Fa,z[he]=Ne),Ne.getHandSpace()};function de(he){let Ne=B.indexOf(he.inputSource);if(Ne===-1)return;let Ge=z[Ne];Ge!==void 0&&(Ge.update(he.inputSource,he.frame,f||o),Ge.dispatchEvent({type:he.type,data:he.inputSource}))}function le(){s.removeEventListener("select",de),s.removeEventListener("selectstart",de),s.removeEventListener("selectend",de),s.removeEventListener("squeeze",de),s.removeEventListener("squeezestart",de),s.removeEventListener("squeezeend",de),s.removeEventListener("end",le),s.removeEventListener("inputsourceschange",ye);for(let he=0;he<z.length;he++){let Ne=B[he];Ne!==null&&(B[he]=null,z[he].disconnect(Ne))}q=null,ie=null,v.reset();for(let he in M)delete M[he];if(e.setRenderTarget(O),_=null,x=null,y=null,s=null,I=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(w.width,w.height,!1),Y!==null){let he=Y.camera;he.fov=Y.fov,he.zoom=Y.zoom,he.updateProjectionMatrix(),Y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(he){r=he,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(he){c=he,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(he){f=he},this.getBaseLayer=function(){return x!==null?x:_},this.getBinding=function(){return y===null&&C&&(y=new XRWebGLBinding(s,t)),y},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(he){if(s=he,s!==null){if(O=e.getRenderTarget(),s.addEventListener("select",de),s.addEventListener("selectstart",de),s.addEventListener("selectend",de),s.addEventListener("squeeze",de),s.addEventListener("squeezestart",de),s.addEventListener("squeezeend",de),s.addEventListener("end",le),s.addEventListener("inputsourceschange",ye),R.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(w),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,nt=null,Ue=null;R.depth&&(Ue=R.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=R.stencil?Us:Rs,nt=R.stencil?Br:Yi);let Ke={colorFormat:t.RGBA8,depthFormat:Ue,scaleFactor:r};y=this.getBinding(),x=y.createProjectionLayer(Ke),s.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),I=new Hn(x.textureWidth,x.textureHeight,{format:Zi,type:Wn,depthTexture:new qi(x.textureWidth,x.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:R.stencil,colorSpace:e.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{let Ge={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),I=new Hn(_.framebufferWidth,_.framebufferHeight,{format:Zi,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(d),f=null,o=await s.requestReferenceSpace(c),Me.setContext(s),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ye(he){for(let Ne=0;Ne<he.removed.length;Ne++){let Ge=he.removed[Ne],nt=B.indexOf(Ge);nt>=0&&(B[nt]=null,z[nt].disconnect(Ge))}for(let Ne=0;Ne<he.added.length;Ne++){let Ge=he.added[Ne],nt=B.indexOf(Ge);if(nt===-1){for(let Ke=0;Ke<z.length;Ke++)if(Ke>=B.length){B.push(Ge),nt=Ke;break}else if(B[Ke]===null){B[Ke]=Ge,nt=Ke;break}if(nt===-1)break}let Ue=z[nt];Ue&&Ue.connect(Ge)}}function pe(he,Ne){Ne===null?he.matrixWorld.copy(he.matrix):he.matrixWorld.multiplyMatrices(Ne.matrixWorld,he.matrix),he.matrixWorldInverse.copy(he.matrixWorld).invert()}this.updateCamera=function(he){if(s===null)return;let Ne=he.near,Ge=he.far;v.texture!==null&&(v.depthNear>0&&(Ne=v.depthNear),v.depthFar>0&&(Ge=v.depthFar)),ce.near=$.near=W.near=Ne,ce.far=$.far=W.far=Ge,(q!==ce.near||ie!==ce.far)&&(s.updateRenderState({depthNear:ce.near,depthFar:ce.far}),q=ce.near,ie=ce.far),ce.layers.mask=he.layers.mask|6,W.layers.mask=ce.layers.mask&-5,$.layers.mask=ce.layers.mask&-3;let nt=he.parent,Ue=ce.cameras;pe(ce,nt);for(let Ke=0;Ke<Ue.length;Ke++)pe(Ue[Ke],nt);ce.projectionMatrix.copy(W.projectionMatrix),ce.projectionMatrixInverse.copy(W.projectionMatrixInverse),Y===null&&he.isPerspectiveCamera&&(Y={camera:he,fov:he.fov,zoom:he.zoom}),re(he,ce,nt)};function re(he,Ne,Ge){Ge===null?he.matrix.copy(Ne.matrixWorld):(he.matrix.copy(Ge.matrixWorld),he.matrix.invert(),he.matrix.multiply(Ne.matrixWorld)),he.matrix.decompose(he.position,he.quaternion,he.scale),he.updateMatrixWorld(!0),he.projectionMatrix.copy(Ne.projectionMatrix),he.projectionMatrixInverse.copy(Ne.projectionMatrixInverse),he.isPerspectiveCamera&&(he.fov=Da*2*Math.atan(1/he.projectionMatrix.elements[5]),he.zoom=1)}this.getCamera=function(){return ce},this.getFoveation=function(){if(!(x===null&&_===null))return d},this.setFoveation=function(he){d=he,x!==null&&(x.fixedFoveation=he),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=he)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(ce)},this.getCameraTexture=function(he){return M[he]};let j=null;function Xe(he,Ne){if(g=Ne.getViewerPose(f||o),m=Ne,g!==null){let Ge=g.views;_!==null&&(e.setRenderTargetFramebuffer(I,_.framebuffer),e.setRenderTarget(I));let nt=!1;Ge.length!==ce.cameras.length&&(ce.cameras.length=0,nt=!0);for(let st=0;st<Ge.length;st++){let at=Ge[st],Lt=null;if(_!==null)Lt=_.getViewport(at);else{let Wt=y.getViewSubImage(x,at);Lt=Wt.viewport,st===0&&(e.setRenderTargetTextures(I,Wt.colorTexture,Wt.depthStencilTexture),e.setRenderTarget(I))}let bt=ee[st];bt===void 0&&(bt=new ii,bt.layers.enable(st),bt.viewport=new Ht,ee[st]=bt),bt.matrix.fromArray(at.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(at.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),st===0&&(ce.matrix.copy(bt.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale)),nt===!0&&ce.cameras.push(bt)}let Ue=s.enabledFeatures;if(Ue&&Ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){y=n.getBinding();let st=y.getDepthInformation(Ge[0]);st&&st.isValid&&st.texture&&v.init(st,s.renderState)}if(Ue&&Ue.includes("camera-access")&&C){e.state.unbindTexture(),y=n.getBinding();for(let st=0;st<Ge.length;st++){let at=Ge[st].camera;if(at){let Lt=M[at];Lt||(Lt=new $o,M[at]=Lt);let bt=y.getCameraImage(at);Lt.sourceTexture=bt}}}}for(let Ge=0;Ge<z.length;Ge++){let nt=B[Ge],Ue=z[Ge];nt!==null&&Ue!==void 0&&Ue.update(nt,Ne,f||o)}j&&j(he,Ne),Ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ne}),m=null}let Me=new N0;Me.setAnimationLoop(Xe),this.setAnimationLoop=function(he){j=he},this.dispose=function(){}}},LM=new Pt,W0=new ht;W0.set(-1,0,0,0,1,0,0,0,1);function DM(i,e){function t(v,M){v.matrixAutoUpdate===!0&&v.updateMatrix(),M.value.copy(v.matrix)}function n(v,M){M.color.getRGB(v.fogColor.value,ad(i)),M.isFog?(v.fogNear.value=M.near,v.fogFar.value=M.far):M.isFogExp2&&(v.fogDensity.value=M.density)}function s(v,M,R,O,I){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?r(v,M):M.isMeshLambertMaterial?(r(v,M),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(r(v,M),y(v,M)):M.isMeshPhongMaterial?(r(v,M),g(v,M),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(r(v,M),x(v,M),M.isMeshPhysicalMaterial&&_(v,M,I)):M.isMeshMatcapMaterial?(r(v,M),m(v,M)):M.isMeshDepthMaterial?r(v,M):M.isMeshDistanceMaterial?(r(v,M),C(v,M)):M.isMeshNormalMaterial?r(v,M):M.isLineBasicMaterial?(o(v,M),M.isLineDashedMaterial&&c(v,M)):M.isPointsMaterial?d(v,M,R,O):M.isSpriteMaterial?f(v,M):M.isShadowMaterial?(v.color.value.copy(M.color),v.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function r(v,M){v.opacity.value=M.opacity,M.color&&v.diffuse.value.copy(M.color),M.emissive&&v.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(v.map.value=M.map,t(M.map,v.mapTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,t(M.alphaMap,v.alphaMapTransform)),M.bumpMap&&(v.bumpMap.value=M.bumpMap,t(M.bumpMap,v.bumpMapTransform),v.bumpScale.value=M.bumpScale,M.side===jn&&(v.bumpScale.value*=-1)),M.normalMap&&(v.normalMap.value=M.normalMap,t(M.normalMap,v.normalMapTransform),v.normalScale.value.copy(M.normalScale),M.side===jn&&v.normalScale.value.negate()),M.displacementMap&&(v.displacementMap.value=M.displacementMap,t(M.displacementMap,v.displacementMapTransform),v.displacementScale.value=M.displacementScale,v.displacementBias.value=M.displacementBias),M.emissiveMap&&(v.emissiveMap.value=M.emissiveMap,t(M.emissiveMap,v.emissiveMapTransform)),M.specularMap&&(v.specularMap.value=M.specularMap,t(M.specularMap,v.specularMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest);let R=e.get(M),O=R.envMap,I=R.envMapRotation;O&&(v.envMap.value=O,v.envMapRotation.value.setFromMatrix4(LM.makeRotationFromEuler(I)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(W0),v.reflectivity.value=M.reflectivity,v.ior.value=M.ior,v.refractionRatio.value=M.refractionRatio),M.lightMap&&(v.lightMap.value=M.lightMap,v.lightMapIntensity.value=M.lightMapIntensity,t(M.lightMap,v.lightMapTransform)),M.aoMap&&(v.aoMap.value=M.aoMap,v.aoMapIntensity.value=M.aoMapIntensity,t(M.aoMap,v.aoMapTransform))}function o(v,M){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,M.map&&(v.map.value=M.map,t(M.map,v.mapTransform))}function c(v,M){v.dashSize.value=M.dashSize,v.totalSize.value=M.dashSize+M.gapSize,v.scale.value=M.scale}function d(v,M,R,O){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.size.value=M.size*R,v.scale.value=O*.5,M.map&&(v.map.value=M.map,t(M.map,v.uvTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,t(M.alphaMap,v.alphaMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest)}function f(v,M){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.rotation.value=M.rotation,M.map&&(v.map.value=M.map,t(M.map,v.mapTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,t(M.alphaMap,v.alphaMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest)}function g(v,M){v.specular.value.copy(M.specular),v.shininess.value=Math.max(M.shininess,1e-4)}function y(v,M){M.gradientMap&&(v.gradientMap.value=M.gradientMap)}function x(v,M){v.metalness.value=M.metalness,M.metalnessMap&&(v.metalnessMap.value=M.metalnessMap,t(M.metalnessMap,v.metalnessMapTransform)),v.roughness.value=M.roughness,M.roughnessMap&&(v.roughnessMap.value=M.roughnessMap,t(M.roughnessMap,v.roughnessMapTransform)),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)}function _(v,M,R){v.ior.value=M.ior,M.diffuseRoughness>0&&(v.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=M.diffuseRoughnessMap,t(M.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),M.sheen>0&&(v.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),v.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(v.sheenColorMap.value=M.sheenColorMap,t(M.sheenColorMap,v.sheenColorMapTransform)),M.sheenRoughnessMap&&(v.sheenRoughnessMap.value=M.sheenRoughnessMap,t(M.sheenRoughnessMap,v.sheenRoughnessMapTransform))),M.clearcoat>0&&(v.clearcoat.value=M.clearcoat,v.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(v.clearcoatMap.value=M.clearcoatMap,t(M.clearcoatMap,v.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,t(M.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(v.clearcoatNormalMap.value=M.clearcoatNormalMap,t(M.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===jn&&v.clearcoatNormalScale.value.negate())),M.dispersion>0&&(v.dispersion.value=M.dispersion),M.retroreflectivity>0&&(v.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(v.iridescence.value=M.iridescence,v.iridescenceIOR.value=M.iridescenceIOR,v.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(v.iridescenceMap.value=M.iridescenceMap,t(M.iridescenceMap,v.iridescenceMapTransform)),M.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=M.iridescenceThicknessMap,t(M.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),M.transmission>0&&(v.transmission.value=M.transmission,v.transmissionSamplerMap.value=R.texture,v.transmissionSamplerSize.value.set(R.width,R.height),M.transmissionMap&&(v.transmissionMap.value=M.transmissionMap,t(M.transmissionMap,v.transmissionMapTransform)),v.thickness.value=M.thickness,M.thicknessMap&&(v.thicknessMap.value=M.thicknessMap,t(M.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=M.attenuationDistance,v.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(v.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(v.anisotropyMap.value=M.anisotropyMap,t(M.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=M.specularIntensity,v.specularColor.value.copy(M.specularColor),M.specularColorMap&&(v.specularColorMap.value=M.specularColorMap,t(M.specularColorMap,v.specularColorMapTransform)),M.specularIntensityMap&&(v.specularIntensityMap.value=M.specularIntensityMap,t(M.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,M){M.matcap&&(v.matcap.value=M.matcap)}function C(v,M){let R=e.get(M).light;v.referencePosition.value.setFromMatrixPosition(R.matrixWorld),v.nearDistance.value=R.shadow.camera.near,v.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function NM(i,e,t,n){let s={},r={};function o(R,O){let I=O.program;n.uniformBlockBinding(R,I,s[R.id])}function c(R,O){let I=s[R.id];I===void 0&&(m(R),I=d(R),s[R.id]=I,R.addEventListener("dispose",v));let z=O.program;n.updateUBOMapping(R,z);let B=e.render.frame;r[R.id]!==B&&(f(R),r[R.id]=B)}function d(R){let O=i.createBuffer(),I=R.__size,z=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,I,z),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function f(R){let O=s[R.id],I=R.uniforms,z=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let B=0,w=I.length;B<w;B++){let L=I[B];if(Array.isArray(L))for(let Y=0,W=L.length;Y<W;Y++)g(L[Y],B,Y,z);else g(L,B,0,z)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(R,O,I,z){if(x(R,O,I,z)===!0){let B=R.__offset,w=R.value;if(Array.isArray(w)){let L=0;for(let Y=0;Y<w.length;Y++){let W=w[Y],$=C(W,!0);y(W,R.__data,L),L+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else y(w,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}function y(R,O,I){typeof R=="number"||typeof R=="boolean"?O[I]=R:R.isMatrix3?(O[I]=R.elements[0],O[I+1]=R.elements[1],O[I+2]=R.elements[2],O[I+3]=0,O[I+4]=R.elements[3],O[I+5]=R.elements[4],O[I+6]=R.elements[5],O[I+7]=0,O[I+8]=R.elements[6],O[I+9]=R.elements[7],O[I+10]=R.elements[8],O[I+11]=0):ArrayBuffer.isView(R)?O.set(R.subarray(0,O.length-I),I):R.toArray(O,I)}function x(R,O,I,z){let B=R.value,w=O+"_"+I;if(Array.isArray(B)){z[w]===void 0&&(z[w]=[]);let L=z[w],Y=!1;for(let W=0;W<B.length;W++)_(B[W],L,W)===!0&&(Y=!0);return Y}return _(B,z,w)}function _(R,O,I){if(O[I]===void 0)return typeof R=="number"||typeof R=="boolean"?O[I]=R:ArrayBuffer.isView(R)?O[I]=R.slice():O[I]=R.clone(),!0;{let z=O[I];if(typeof R=="number"||typeof R=="boolean"){if(z!==R)return O[I]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(z.equals(R)===!1)return z.copy(R),!0}}return!1}function m(R){let O=R.uniforms,I=0,z=16;for(let w=0,L=O.length;w<L;w++){let Y=Array.isArray(O[w])?O[w]:[O[w]];for(let W=0,$=Y.length;W<$;W++){let ee=Y[W],ce=Array.isArray(ee.value)?ee.value:[ee.value],q=Array.isArray(O[w])||Array.isArray(ee.value),ie=I;for(let le=0,ye=ce.length;le<ye;le++){let pe=ce[le],re=C(pe,q),j=I%z,Xe=j%re.boundary,Me=j+Xe;I+=Xe,Me!==0&&z-Me<re.storage&&(I+=z-Me),le===0&&(ie=I),I+=re.storage}let de=ee.type==="int"?Int32Array:ee.type==="uint"?Uint32Array:Float32Array;ee.__data=new de((I-ie)/Float32Array.BYTES_PER_ELEMENT),ee.__offset=ie}}let B=I%z;return B>0&&(I+=z-B),R.__size=I,R.__cache={},this}function C(R,O){let I={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(I.boundary=4,I.storage=4):R.isVector2?(I.boundary=8,I.storage=8):R.isVector3||R.isColor?(I.boundary=16,I.storage=12):R.isVector4?(I.boundary=16,I.storage=16):R.isMatrix3?(I.boundary=16,I.storage=48):R.isMatrix4?(I.boundary=16,I.storage=64):R.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(I.boundary=16,I.storage=R.byteLength):it("WebGLRenderer: Unsupported uniform value type.",R),O===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function v(R){let O=R.target;O.removeEventListener("dispose",v),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function M(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:o,update:c,dispose:M}}var UM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function FM(){return us===null&&(us=new Ks(UM,16,16,sr,gi),us.name="DFG_LUT",us.minFilter=wn,us.magFilter=wn,us.wrapS=as,us.wrapT=as,us.generateMipmaps=!1,us.needsUpdate=!0),us}var Kh=class{constructor(e={}){let{canvas:t=s0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:x=!1,outputBufferType:_=Wn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let C=_,v=new Set([mh,ph,dh]),M=new Set([Wn,Yi,Ka,Br,uh,fh]),R=new Uint32Array(4),O=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},z=null,B=null,w=[],L=[],Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let W=this,$=!1,ee=null,ce=null,q=null,ie=null;this._outputColorSpace=ui;let de=0,le=0,ye=null,pe=-1,re=null,j=new Ht,Xe=new Ht,Me=null,he=new We(0),Ne=0,Ge=t.width,nt=t.height,Ue=1,Ke=null,Ct=null,st=new Ht(0,0,Ge,nt),at=new Ht(0,0,Ge,nt),Lt=!1,bt=new $s,Wt=new Hc,ut=!1,en=!1,Gt=new Pt,Nn=new X,Xt=new Ht,Qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function gn(){return ye===null?Ue:1}let K=n;function Yn(P,F){return t.getContext(P,F)}let Bt,qt,Be,Kt,je,lt,U,E,ne,be,ve,Pe,Ie,ue,ge,Re,H,xe,me,Ce,Ee,De,Qe;try{let P={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:g,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",tt,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",Te,!1),K===null){let F="webgl2";if(K=Yn(F,P),K===null)throw Yn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(P){throw t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ct("WebGLRenderer: "+P.message),P}function ft(){Bt=new Yv(K),Bt.init(),Ee=new RM(K,Bt),qt=new Fv(K,Bt,e,Ee),Be=new EM(K,Bt),qt.reversedDepthBuffer&&x&&Be.buffers.depth.setReversed(!0),ce=K.createFramebuffer(),q=K.createFramebuffer(),ie=K.createFramebuffer(),Kt=new Kv(K),je=new dM,lt=new CM(K,Bt,Be,je,qt,Ee,Kt),U=new qv(W),E=new jx(K),De=new Nv(K,E),ne=new Zv(K,E,Kt,De),be=new jv(K,ne,E,De,Kt),xe=new $v(K,qt,lt),ge=new Ov(je),ve=new fM(W,U,Bt,qt,De,ge),Pe=new DM(W,je),Ie=new mM,ue=new MM(Bt),H=new Dv(W,U,Be,be,m,d),Re=new AM(W,be,qt),Qe=new NM(K,Kt,qt,Be),me=new Uv(K,Bt,Kt),Ce=new Jv(K,Bt,Kt),Kt.programs=ve.programs,W.capabilities=qt,W.extensions=Bt,W.properties=je,W.renderLists=Ie,W.shadowMap=Re,W.state=Be,W.info=Kt}C!==Wn&&(Y=new ey(C,t.width,t.height,c,s,r));let Ae=new vd(W,K);this.xr=Ae,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let P=Bt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Bt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Ue},this.setPixelRatio=function(P){P!==void 0&&(Ue=P,this.setSize(Ge,nt,!1))},this.getSize=function(P){return P.set(Ge,nt)},this.setSize=function(P,F,ae=!0){if(Ae.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=P,nt=F,t.width=Math.floor(P*Ue),t.height=Math.floor(F*Ue),ae===!0&&(t.style.width=P+"px",t.style.height=F+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,P,F)},this.getDrawingBufferSize=function(P){return P.set(Ge*Ue,nt*Ue).floor()},this.setDrawingBufferSize=function(P,F,ae){Ge=P,nt=F,Ue=ae,t.width=Math.floor(P*ae),t.height=Math.floor(F*ae),this.setViewport(0,0,P,F)},this.setEffects=function(P){if(C===Wn){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let F=0;F<P.length;F++)if(P[F].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(j)},this.getViewport=function(P){return P.copy(st)},this.setViewport=function(P,F,ae,te){P.isVector4?st.set(P.x,P.y,P.z,P.w):st.set(P,F,ae,te),Be.viewport(j.copy(st).multiplyScalar(gn()).round())},this.getScissor=function(P){return P.copy(at)},this.setScissor=function(P,F,ae,te){P.isVector4?at.set(P.x,P.y,P.z,P.w):at.set(P,F,ae,te),Be.scissor(Xe.copy(at).multiplyScalar(gn()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(P){Be.setScissorTest(Lt=P)},this.setOpaqueSort=function(P){Ke=P},this.setTransparentSort=function(P){Ct=P},this.getClearColor=function(P){return P.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(P=!0,F=!0,ae=!0){let te=0;if(P){let se=!1;if(ye!==null){let Oe=ye.texture.format;se=v.has(Oe)}if(se){let Oe=ye.texture.type,Ye=M.has(Oe),Fe=H.getClearColor(),ke=H.getClearAlpha(),$e=Fe.r,dt=Fe.g,Tt=Fe.b;Ye?(R[0]=$e,R[1]=dt,R[2]=Tt,R[3]=ke,K.clearBufferuiv(K.COLOR,0,R)):(O[0]=$e,O[1]=dt,O[2]=Tt,O[3]=ke,K.clearBufferiv(K.COLOR,0,O))}else te|=K.COLOR_BUFFER_BIT}F&&(te|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(te|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&K.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),ee=P},this.dispose=function(){t.removeEventListener("webglcontextlost",tt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),H.dispose(),Ie.dispose(),ue.dispose(),lt.dispose(),je.dispose(),U.dispose(),be.dispose(),ne.dispose(),De.dispose(),Qe.dispose(),ve.dispose(),Ae.dispose(),Ae.removeEventListener("sessionstart",Bs),Ae.removeEventListener("sessionend",xn),Pi.stop()};function tt(P){P.preventDefault(),Vo("WebGLRenderer: Context Lost."),$=!0}function gt(){Vo("WebGLRenderer: Context Restored."),$=!1;let P=Kt.autoReset,F=Re.enabled,ae=Re.autoUpdate,te=Re.needsUpdate,se=Re.type;ft(),Kt.autoReset=P,Re.enabled=F,Re.autoUpdate=ae,Re.needsUpdate=te,Re.type=se}function Te(P){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Nt(P){let F=P.target;F.removeEventListener("dispose",Nt),It(F)}function It(P){ei(P),je.remove(P)}function ei(P){let F=je.get(P).programs;F!==void 0&&(F.forEach(function(ae){ve.releaseProgram(ae)}),P.isShaderMaterial&&ve.releaseShaderCache(P))}this.renderBufferDirect=function(P,F,ae,te,se,Oe){F===null&&(F=Qn);let Ye=se.isMesh&&se.matrixWorld.determinantAffine()<0,Fe=Hr(P,F,ae,te,se);Be.setMaterial(te,Ye);let ke=ae.index,$e=1;if(te.wireframe===!0){if(ke=ne.getWireframeAttribute(ae),ke===void 0)return;$e=2}let dt=ae.drawRange,Tt=ae.attributes.position,Ze=dt.start*$e,wt=(dt.start+dt.count)*$e;Oe!==null&&(Ze=Math.max(Ze,Oe.start*$e),wt=Math.min(wt,(Oe.start+Oe.count)*$e)),ke!==null?(Ze=Math.max(Ze,0),wt=Math.min(wt,ke.count)):Tt!=null&&(Ze=Math.max(Ze,0),wt=Math.min(wt,Tt.count));let tn=wt-Ze;if(tn<0||tn===1/0)return;De.setup(se,te,Fe,ae,ke);let zt,kt=me;if(ke!==null&&(zt=E.get(ke),kt=Ce,kt.setIndex(zt)),se.isMesh)te.wireframe===!0?(Be.setLineWidth(te.wireframeLinewidth*gn()),kt.setMode(K.LINES)):kt.setMode(K.TRIANGLES);else if(se.isLine){let nn=te.linewidth;nn===void 0&&(nn=1),Be.setLineWidth(nn*gn()),se.isLineSegments?kt.setMode(K.LINES):se.isLineLoop?kt.setMode(K.LINE_LOOP):kt.setMode(K.LINE_STRIP)}else se.isPoints?kt.setMode(K.POINTS):se.isSprite&&kt.setMode(K.TRIANGLES);if(se.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))kt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{let nn=se._multiDrawStarts,qe=se._multiDrawCounts,An=se._multiDrawCount,pt=ke?E.get(ke).bytesPerElement:1,Ji=je.get(te).currentProgram.getUniforms();for(let _n=0;_n<An;_n++)Ji.setValue(K,"_gl_DrawID",_n),kt.render(nn[_n]/pt,qe[_n])}else if(se.isInstancedMesh)kt.renderInstances(Ze,tn,se.count);else if(ae.isInstancedBufferGeometry){let nn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,qe=Math.min(ae.instanceCount,nn);kt.renderInstances(Ze,tn,qe)}else kt.render(Ze,tn)};function Ri(P,F,ae,te){ee!==null&&P.isNodeMaterial&&ee.setObject(te,P),ut===!0&&ge.setState(P,ae,!1),P.transparent===!0&&P.side===mn&&P.forceSinglePass===!1?(P.side=jn,P.needsUpdate=!0,ds(P,F,te),P.side=ir,P.needsUpdate=!0,ds(P,F,te),P.side=mn):ds(P,F,te)}this.compile=function(P,F,ae=null){ae===null&&(ae=P),ee!==null&&ee.renderStart(P,F,ae),B=ue.get(ae),B.init(F),L.push(B),ae.traverseVisible(function(se){se.isLight&&se.layers.test(F.layers)&&(B.pushLight(se),se.castShadow&&B.pushShadow(se))}),P!==ae&&P.traverseVisible(function(se){se.isLight&&se.layers.test(F.layers)&&(B.pushLight(se),se.castShadow&&B.pushShadow(se))}),B.setupLights(),ee!==null&&ee.updateLights(B.state.lightsArray),en=this.localClippingEnabled,ut=ge.init(this.clippingPlanes,en),ut===!0&&ge.setGlobalState(this.clippingPlanes,F),ee!==null&&Re.render(B.state.shadowsArray,ae,F);let te=new Set;return P.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;let Oe=se.material;if(Oe)if(Array.isArray(Oe))for(let Ye=0;Ye<Oe.length;Ye++){let Fe=Oe[Ye];Ri(Fe,ae,F,se),te.add(Fe)}else Ri(Oe,ae,F,se),te.add(Oe)}),B=L.pop(),ee!==null&&ee.renderEnd(),te},this.compileAsync=function(P,F,ae=null){let te=this.compile(P,F,ae);return new Promise(se=>{function Oe(){if(te.forEach(function(Ye){let ke=je.get(Ye).currentProgram;(ke===void 0||ke.isReady())&&te.delete(Ye)}),te.size===0){se(P);return}setTimeout(Oe,10)}Bt.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let kr=null;function Os(P){kr&&kr(P)}function Bs(){Pi.stop()}function xn(){Pi.start()}let Pi=new N0;Pi.setAnimationLoop(Os),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(P){kr=P,Ae.setAnimationLoop(P),P===null?Pi.stop():Pi.start()},Ae.addEventListener("sessionstart",Bs),Ae.addEventListener("sessionend",xn),this.render=function(P,F){if(F!==void 0&&F.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;ee!==null&&ee.renderStart(P,F);let ae=Ae.enabled===!0&&Ae.isPresenting===!0,te=Y!==null&&(ye===null||ae)&&Y.begin(W,ye);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ae.enabled===!0&&Ae.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(Ae.cameraAutoUpdate===!0&&Ae.updateCamera(F),F=Ae.getCamera()),P.isScene===!0&&P.onBeforeRender(W,P,F,ye),B=ue.get(P,L.length),B.init(F),B.state.textureUnits=lt.getTextureUnits(),L.push(B),Gt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Wt.setFromArrayCamera(F):bt.setFromProjectionMatrix(Gt,Ti,F.reversedDepth),en=this.localClippingEnabled,ut=ge.init(this.clippingPlanes,en),z=Ie.get(P,w.length),z.init(),w.push(z),this.info.render.frame++,Ae.enabled===!0&&Ae.isPresenting===!0){let Ye=W.xr.getDepthSensingMesh();Ye!==null&&ar(Ye,F,-1/0,W.sortObjects)}ar(P,F,0,W.sortObjects),z.finish(),ee!==null&&ee.updateLights(B.state.lightsArray),W.sortObjects===!0&&z.sort(Ke,Ct),qn=Ae.enabled===!1||Ae.isPresenting===!1||Ae.hasDepthSensing()===!1,qn&&H.addToRenderList(z,P),this.info.autoReset===!0&&this.info.reset(),ut===!0&&ge.beginShadows();let se=B.state.shadowsArray;if(Re.render(se,P,F),ut===!0&&ge.endShadows(),(te&&Y.hasRenderPass())===!1){let Ye=z.opaque,Fe=z.transmissive;if(B.setupLights(),F.isArrayCamera){let ke=F.cameras;if(Fe.length>0)for(let $e=0,dt=ke.length;$e<dt;$e++){let Tt=ke[$e];to(Ye,Fe,P,Tt)}qn&&H.render(P);for(let $e=0,dt=ke.length;$e<dt;$e++){let Tt=ke[$e];eo(z,P,Tt,Tt.viewport)}}else Fe.length>0&&to(Ye,Fe,P,F),qn&&H.render(P),eo(z,P,F)}ye!==null&&le===0&&(lt.updateMultisampleRenderTarget(ye),lt.updateRenderTargetMipmap(ye)),te&&Y.end(W),P.isScene===!0&&P.onAfterRender(W,P,F),De.resetDefaultState(),pe=-1,re=null,L.pop(),L.length>0?(B=L[L.length-1],lt.setTextureUnits(B.state.textureUnits),ut===!0&&ge.setGlobalState(W.clippingPlanes,B.state.camera)):B=null,w.pop(),w.length>0?z=w[w.length-1]:z=null,ee!==null&&ee.renderEnd()};function ar(P,F,ae,te){if(P.visible===!1)return;if(P.layers.test(F.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(F);else if(P.isLight)B.pushLight(P),P.castShadow&&B.pushShadow(P);else if(P.isSprite){let Ye=F.isArrayCamera?Wt:bt;if(!P.frustumCulled||P.intersectsFrustum(Ye)){te&&Xt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Gt);let Fe=be.update(P),ke=P.material;ke.visible&&z.push(P,Fe,ke,ae,Xt.z,null,F)}}else if(P.isMesh||P.isLine||P.isPoints){let Ye=F.isArrayCamera?Wt:bt;if(!P.frustumCulled||P.intersectsFrustum(Ye)){let Fe=be.update(P),ke=P.material;if(te&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Xt.copy(P.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Xt.copy(Fe.boundingSphere.center)),Xt.applyMatrix4(P.matrixWorld).applyMatrix4(Gt)),Array.isArray(ke)){let $e=Fe.groups;for(let dt=0,Tt=$e.length;dt<Tt;dt++){let Ze=$e[dt],wt=ke[Ze.materialIndex];wt&&wt.visible&&z.push(P,Fe,wt,ae,Xt.z,Ze,F)}}else ke.visible&&z.push(P,Fe,ke,ae,Xt.z,null,F)}}}let Oe=P.children;for(let Ye=0,Fe=Oe.length;Ye<Fe;Ye++)ar(Oe[Ye],F,ae,te)}function eo(P,F,ae,te){let{opaque:se,transmissive:Oe,transparent:Ye}=P;B.setupLightsView(ae),ut===!0&&ge.setGlobalState(W.clippingPlanes,ae),te&&Be.viewport(j.copy(te)),se.length>0&&or(se,F,ae),Oe.length>0&&or(Oe,F,ae),Ye.length>0&&or(Ye,F,ae),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function to(P,F,ae,te){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[te.id]===void 0){let Ze=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[te.id]=new Hn(1,1,{generateMipmaps:!0,type:Ze?gi:Wn,minFilter:Ns,samples:Math.max(4,qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Oe=B.state.transmissionRenderTarget[te.id],Ye=te.viewport||j;Oe.setSize(Ye.z*W.transmissionResolutionScale,Ye.w*W.transmissionResolutionScale);let Fe=W.getRenderTarget(),ke=W.getActiveCubeFace(),$e=W.getActiveMipmapLevel();W.setRenderTarget(Oe),W.getClearColor(he),Ne=W.getClearAlpha(),Ne<1&&W.setClearColor(16777215,.5),W.clear(),qn&&H.render(ae);let dt=W.toneMapping;W.toneMapping=hs;let Tt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),B.setupLightsView(te),ut===!0&&ge.setGlobalState(W.clippingPlanes,te),or(P,ae,te),lt.updateMultisampleRenderTarget(Oe),lt.updateRenderTargetMipmap(Oe),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let wt=0,tn=F.length;wt<tn;wt++){let zt=F[wt],{object:kt,geometry:nn,material:qe,group:An}=zt;if(qe.side===mn&&kt.layers.test(te.layers)){let pt=qe.side;qe.side=jn,qe.needsUpdate=!0,Vr(kt,ae,te,nn,qe,An),qe.side=pt,qe.needsUpdate=!0,Ze=!0}}Ze===!0&&(lt.updateMultisampleRenderTarget(Oe),lt.updateRenderTargetMipmap(Oe))}W.setRenderTarget(Fe,ke,$e),W.setClearColor(he,Ne),Tt!==void 0&&(te.viewport=Tt),W.toneMapping=dt}function or(P,F,ae){let te=F.isScene===!0?F.overrideMaterial:null;for(let se=0,Oe=P.length;se<Oe;se++){let Ye=P[se],{object:Fe,geometry:ke,group:$e}=Ye,dt=Ye.material;dt.allowOverride===!0&&te!==null&&(dt=te),Fe.layers.test(ae.layers)&&Vr(Fe,F,ae,ke,dt,$e)}}function Vr(P,F,ae,te,se,Oe){ee!==null&&se.isNodeMaterial&&ee.setObject(P,se),P.onBeforeRender(W,F,ae,te,se,Oe),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),se.onBeforeRender(W,F,ae,te,P,Oe),se.transparent===!0&&se.side===mn&&se.forceSinglePass===!1?(se.side=jn,se.needsUpdate=!0,W.renderBufferDirect(ae,F,te,se,P,Oe),se.side=ir,se.needsUpdate=!0,W.renderBufferDirect(ae,F,te,se,P,Oe),se.side=mn):W.renderBufferDirect(ae,F,te,se,P,Oe),P.onAfterRender(W,F,ae,te,se,Oe)}function Gr(P){let F=0;for(let ae of P)ae.texture!==null&&F++;return F}function ds(P,F,ae){F.isScene!==!0&&(F=Qn);let te=je.get(P),se=B.state.lights,Oe=B.state.shadowsArray,Ye=se.state.version,Fe=ve.getParameters(P,se.state,Oe,F,ae,B.state.lightProbeGridArray),ke=ve.getProgramCacheKey(Fe),$e=te.programs;te.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?F.environment:null,te.fog=F.fog;let dt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;te.envMap=U.get(P.envMap||te.environment,dt),te.envMapRotation=te.environment!==null&&P.envMap===null?F.environmentRotation:P.envMapRotation,$e===void 0&&(P.addEventListener("dispose",Nt),$e=new Map,te.programs=$e,te.programVariants=new Map);let Tt=$e.get(ke);if(Tt!==void 0){if(te.currentProgram===Tt&&te.lightsStateVersion===Ye)return lr(P,Fe),Tt}else Fe.uniforms=ve.getUniforms(P),ee!==null&&P.isNodeMaterial&&ee.build(P,ae,Fe),P.onBeforeCompile(Fe,W),Tt=ve.acquireProgram(Fe,ke),$e.set(ke,Tt),te.uniforms=Fe.uniforms;let Ze=te.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ze.clippingPlanes=ge.uniform),lr(P,Fe),te.needsLights=tu(P),te.lightsStateVersion=Ye,te.needsLights&&(Ze.ambientLightColor.value=se.state.ambient,Ze.lightProbe.value=se.state.probe,Ze.sunLights.value=se.state.sun,Ze.sunLightShadows.value=se.state.sunShadow,Ze.directionalLights.value=se.state.directional,Ze.directionalLightShadows.value=se.state.directionalShadow,Ze.spotLights.value=se.state.spot,Ze.spotLightShadows.value=se.state.spotShadow,Ze.rectAreaLights.value=se.state.rectArea,Ze.ltc_1.value=se.state.rectAreaLTC1,Ze.ltc_2.value=se.state.rectAreaLTC2,Ze.pointLights.value=se.state.point,Ze.pointLightShadows.value=se.state.pointShadow,Ze.hemisphereLights.value=se.state.hemi,Ze.sunShadowMatrix.value=se.state.sunShadowMatrix,Ze.sunShadowCascade.value=se.state.sunShadowCascade,Ze.directionalShadowMatrix.value=se.state.directionalShadowMatrix,Ze.spotLightMatrix.value=se.state.spotLightMatrix,Ze.spotLightMap.value=se.state.spotLightMap,Ze.pointShadowMatrix.value=se.state.pointShadowMatrix),te.numLightProbeGrids=Gr(B.state.lightProbeGridArray),te.currentProgram=Tt,te.uniformsList=null,Tt}function Qh(P,F,ae,te,se){let Oe=je.get(P),Ye=Oe.currentProgram.id+","+te+","+se,Fe=Oe.programVariants.get(Ye);return Fe===void 0?(Fe=ds(P,F,ae),Oe.programVariants.set(Ye,Fe)):(Oe.currentProgram=Fe,Oe.uniformsList=null,Oe.outputColorSpace=te,Oe.toneMapping=se),Fe}function vl(P){if(P.uniformsList===null){let F=P.currentProgram.getUniforms();P.uniformsList=ja.seqWithValue(F.seq,P.uniforms)}return P.uniformsList}function lr(P,F){let ae=je.get(P);ae.outputColorSpace=F.outputColorSpace,ae.batching=F.batching,ae.batchingColor=F.batchingColor,ae.instancing=F.instancing,ae.instancingColor=F.instancingColor,ae.instancingMorph=F.instancingMorph,ae.skinning=F.skinning,ae.morphTargets=F.morphTargets,ae.morphNormals=F.morphNormals,ae.morphColors=F.morphColors,ae.morphTargetsCount=F.morphTargetsCount,ae.numClippingPlanes=F.numClippingPlanes,ae.numIntersection=F.numClipIntersection,ae.vertexAlphas=F.vertexAlphas,ae.vertexTangents=F.vertexTangents,ae.toneMapping=F.toneMapping}function Hr(P,F,ae,te,se){F.isScene!==!0&&(F=Qn),lt.resetTextureUnits();let Oe=F.fog,Ye=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?F.environment:null,Fe=ye===null?W.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:At.workingColorSpace,ke=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,$e=U.get(te.envMap||Ye,ke),dt=te.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Tt=!!ae.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Ze=!!ae.morphAttributes.position,wt=!!ae.morphAttributes.normal,tn=!!ae.morphAttributes.color,zt=hs;te.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(zt=W.toneMapping);let kt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,nn=kt!==void 0?kt.length:0,qe=je.get(te),An=B.state.lights;if(ut===!0&&(en===!0||P!==re)){let Yt=P===re&&te.id===pe;ge.setState(te,P,Yt)}let pt=!1,Ji=!1;te.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==An.state.version||se.isBatchedMesh&&qe.batching===!1||!se.isBatchedMesh&&qe.batching===!0||se.isBatchedMesh&&qe.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&qe.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&qe.instancing===!1||!se.isInstancedMesh&&qe.instancing===!0||se.isSkinnedMesh&&qe.skinning===!1||!se.isSkinnedMesh&&qe.skinning===!0||se.isInstancedMesh&&qe.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&qe.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&qe.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&qe.instancingMorph===!1&&se.morphTexture!==null||qe.envMap!==$e||te.fog===!0&&qe.fog!==Oe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ge.numPlanes||qe.numIntersection!==ge.numIntersection)||qe.vertexAlphas!==dt||qe.vertexTangents!==Tt||qe.morphTargets!==Ze||qe.morphNormals!==wt||qe.morphColors!==tn||qe.morphTargetsCount!==nn||qe.numLightProbeGrids!==Gr(B.state.lightProbeGridArray)?pt=!0:(qe.outputColorSpace!==Fe||qe.toneMapping!==zt)&&(Ji=!0):(pt=!0,qe.__version=te.version);let _n=qe.currentProgram;(pt===!0||Ji===!0)&&(_n=Ji===!0?Qh(te,F,se,Fe,zt):ds(te,F,se),ee&&te.isNodeMaterial&&ee.onUpdateProgram(te,_n,qe));let Wr=!1,xi=!1,Ii=!1,Rt=_n.getUniforms(),vn=qe.uniforms;if(Be.useProgram(_n.program)&&(Wr=!0,xi=!0,Ii=!0),te.id!==pe&&(pe=te.id,xi=!0),Wr||re!==P){Be.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Rt.setValue(K,"projectionMatrix",P.projectionMatrix),Rt.setValue(K,"viewMatrix",P.matrixWorldInverse);let hn=Rt.map.cameraPosition;hn!==void 0&&hn.setValue(K,Nn.setFromMatrixPosition(P.matrixWorld)),qt.logarithmicDepthBuffer&&Rt.setValue(K,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Rt.setValue(K,"isOrthographic",P.isOrthographicCamera===!0),re!==P&&(re=P,xi=!0,Ii=!0)}if(qe.needsLights&&(An.state.sunShadowMap.length>0&&Rt.setValue(K,"sunShadowMap",An.state.sunShadowMap,lt),An.state.directionalShadowMap.length>0&&Rt.setValue(K,"directionalShadowMap",An.state.directionalShadowMap,lt),An.state.spotShadowMap.length>0&&Rt.setValue(K,"spotShadowMap",An.state.spotShadowMap,lt),An.state.pointShadowMap.length>0&&Rt.setValue(K,"pointShadowMap",An.state.pointShadowMap,lt)),se.isSkinnedMesh){Rt.setOptional(K,se,"bindMatrix"),Rt.setOptional(K,se,"bindMatrixInverse");let Yt=se.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Rt.setValue(K,"boneTexture",Yt.boneTexture,lt))}se.isBatchedMesh&&(Rt.setOptional(K,se,"batchingTexture"),Rt.setValue(K,"batchingTexture",se._matricesTexture,lt),Rt.setOptional(K,se,"batchingIdTexture"),Rt.setValue(K,"batchingIdTexture",se._indirectTexture,lt),Rt.setOptional(K,se,"batchingColorTexture"),se._colorsTexture!==null&&Rt.setValue(K,"batchingColorTexture",se._colorsTexture,lt));let ri=ae.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&xe.update(se,ae,_n),(xi||qe.receiveShadow!==se.receiveShadow)&&(qe.receiveShadow=se.receiveShadow,Rt.setValue(K,"receiveShadow",se.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&F.environment!==null&&(vn.envMapIntensity.value=F.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=FM()),xi){if(Rt.setValue(K,"toneMappingExposure",W.toneMappingExposure),qe.needsLights&&eu(vn,Ii),Oe&&te.fog===!0&&Pe.refreshFogUniforms(vn,Oe),Pe.refreshMaterialUniforms(vn,te,Ue,nt,B.state.transmissionRenderTarget[P.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Yt=I,hn=0;for(let ti of B.state.lightProbeGridArray)ti.texture!==null&&(Yt.textures[hn]=ti.texture,Yt.min[hn]=ti.boundingBox.min,Yt.max[hn]=ti.boundingBox.max,Yt.resolution[hn]=ti.resolution,hn++);for(let ti in Yt)Yt[ti].length=hn;vn.probesSH.value=Yt.textures,vn.probesMin.value=Yt.min,vn.probesMax.value=Yt.max,vn.probesResolution.value=Yt.resolution}ja.upload(K,vl(qe),vn,lt)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ja.upload(K,vl(qe),vn,lt),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Rt.setValue(K,"center",se.center),Rt.setValue(K,"modelViewMatrix",se.modelViewMatrix),Rt.setValue(K,"normalMatrix",se.normalMatrix),Rt.setValue(K,"modelMatrix",se.matrixWorld),te.uniformsGroups!==void 0){let Yt=te.uniformsGroups;for(let hn=0,ti=Yt.length;hn<ti;hn++){let ps=Yt[hn];Qe.update(ps,_n),Qe.bind(ps,_n)}}return _n}function eu(P,F){P.ambientLightColor.needsUpdate=F,P.lightProbe.needsUpdate=F,P.sunLights.needsUpdate=F,P.sunLightShadows.needsUpdate=F,P.directionalLights.needsUpdate=F,P.directionalLightShadows.needsUpdate=F,P.pointLights.needsUpdate=F,P.pointLightShadows.needsUpdate=F,P.spotLights.needsUpdate=F,P.spotLightShadows.needsUpdate=F,P.rectAreaLights.needsUpdate=F,P.hemisphereLights.needsUpdate=F}function tu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ye},this.setRenderTargetTextures=function(P,F,ae){let te=je.get(P);te.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),je.get(P.texture).__webglTexture=F,je.get(P.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ae,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,F){let ae=je.get(P);ae.__webglFramebuffer=F,ae.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(P,F=0,ae=0){ye=P,de=F,le=ae;let te=null,se=!1,Oe=!1;if(P){let Fe=je.get(P);if(Fe.__useDefaultFramebuffer!==void 0){Be.bindFramebuffer(K.FRAMEBUFFER,Fe.__webglFramebuffer),j.copy(P.viewport),Xe.copy(P.scissor),Me=P.scissorTest,Be.viewport(j),Be.scissor(Xe),Be.setScissorTest(Me),pe=-1;return}else if(Fe.__webglFramebuffer===void 0)lt.setupRenderTarget(P);else if(Fe.__hasExternalTextures)lt.rebindTextures(P,je.get(P.texture).__webglTexture,je.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let dt=P.depthTexture;if(Fe.__boundDepthTexture!==dt){if(dt!==null&&je.has(dt)&&(P.width!==dt.image.width||P.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(P)}}let ke=P.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Oe=!0);let $e=je.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray($e[F])?te=$e[F][ae]:te=$e[F],se=!0):P.samples>0&&lt.useMultisampledRTT(P)===!1?te=je.get(P).__webglMultisampledFramebuffer:Array.isArray($e)?te=$e[ae]:te=$e,j.copy(P.viewport),Xe.copy(P.scissor),Me=P.scissorTest}else j.copy(st).multiplyScalar(Ue).floor(),Xe.copy(at).multiplyScalar(Ue).floor(),Me=Lt;if(ae!==0&&(te=ce),Be.bindFramebuffer(K.FRAMEBUFFER,te)&&Be.drawBuffers(P,te),Be.viewport(j),Be.scissor(Xe),Be.setScissorTest(Me),se){let Fe=je.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+F,Fe.__webglTexture,ae)}else if(Oe){let Fe=F;for(let ke=0;ke<P.textures.length;ke++){let $e=je.get(P.textures[ke]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+ke,$e.__webglTexture,ae,Fe)}}else if(P!==null&&ae!==0){let Fe=je.get(P.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Fe.__webglTexture,ae)}pe=-1};function no(P){let F=je.get(P);return(F.__readFormat!==P.format||F.__readType!==P.type)&&(F.__readFormat=P.format,F.__readType=P.type,F.__formatReadable=qt.textureFormatReadable(P.format),F.__typeReadable=qt.textureTypeReadable(P.type)),F}this.readRenderTargetPixels=function(P,F,ae,te,se,Oe,Ye,Fe=0){if(!(P&&P.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke){Be.bindFramebuffer(K.FRAMEBUFFER,ke);try{let $e=P.textures[Fe],dt=$e.format,Tt=$e.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Fe);let Ze=no($e);if(Ze.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=P.width-te&&ae>=0&&ae<=P.height-se&&K.readPixels(F,ae,te,se,Ee.convert(dt),Ee.convert(Tt),Oe)}finally{let $e=ye!==null?je.get(ye).__webglFramebuffer:null;Be.bindFramebuffer(K.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(P,F,ae,te,se,Oe,Ye,Fe=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=je.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ye!==void 0&&(ke=ke[Ye],Array.isArray(ke)&&(ke=ke[0])),ke)if(F>=0&&F<=P.width-te&&ae>=0&&ae<=P.height-se){Be.bindFramebuffer(K.FRAMEBUFFER,ke);let $e=P.textures[Fe],dt=$e.format,Tt=$e.type;P.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Fe);let Ze=no($e);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,wt),K.bufferData(K.PIXEL_PACK_BUFFER,Oe.byteLength,K.STREAM_READ),K.readPixels(F,ae,te,se,Ee.convert(dt),Ee.convert(Tt),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let tn=ye!==null?je.get(ye).__webglFramebuffer:null;Be.bindFramebuffer(K.FRAMEBUFFER,tn);let zt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await a0(K,zt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,wt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Oe),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(wt),K.deleteSync(zt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,F=null,ae=0){let te=Math.pow(2,-ae),se=Math.floor(P.image.width*te),Oe=Math.floor(P.image.height*te),Ye=F!==null?F.x:0,Fe=F!==null?F.y:0;lt.setTexture2D(P,0),K.copyTexSubImage2D(K.TEXTURE_2D,ae,0,0,Ye,Fe,se,Oe),Be.unbindTexture()},this.copyTextureToTexture=function(P,F,ae=null,te=null,se=0,Oe=0){let Ye,Fe,ke,$e,dt,Tt,Ze,wt,tn,zt=P.isCompressedTexture?P.mipmaps[Oe]:P.image;if(ae!==null)Ye=ae.max.x-ae.min.x,Fe=ae.max.y-ae.min.y,ke=ae.isBox3?ae.max.z-ae.min.z:1,$e=ae.min.x,dt=ae.min.y,Tt=ae.isBox3?ae.min.z:0;else{let Rt=Math.pow(2,-se);Ye=Math.floor(zt.width*Rt),Fe=Math.floor(zt.height*Rt),P.isDataArrayTexture?ke=zt.depth:P.isData3DTexture?ke=Math.floor(zt.depth*Rt):ke=1,$e=0,dt=0,Tt=0}te!==null?(Ze=te.x,wt=te.y,tn=te.z):(Ze=0,wt=0,tn=0);let kt=Ee.convert(F.format),nn=Ee.convert(F.type),qe;F.isData3DTexture?(lt.setTexture3D(F,0),qe=K.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(lt.setTexture2DArray(F,0),qe=K.TEXTURE_2D_ARRAY):(lt.setTexture2D(F,0),qe=K.TEXTURE_2D),Be.activeTexture(K.TEXTURE0),Be.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,F.flipY),Be.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Be.pixelStorei(K.UNPACK_ALIGNMENT,F.unpackAlignment);let An=Be.getParameter(K.UNPACK_ROW_LENGTH),pt=Be.getParameter(K.UNPACK_IMAGE_HEIGHT),Ji=Be.getParameter(K.UNPACK_SKIP_PIXELS),_n=Be.getParameter(K.UNPACK_SKIP_ROWS),Wr=Be.getParameter(K.UNPACK_SKIP_IMAGES);Be.pixelStorei(K.UNPACK_ROW_LENGTH,zt.width),Be.pixelStorei(K.UNPACK_IMAGE_HEIGHT,zt.height),Be.pixelStorei(K.UNPACK_SKIP_PIXELS,$e),Be.pixelStorei(K.UNPACK_SKIP_ROWS,dt),Be.pixelStorei(K.UNPACK_SKIP_IMAGES,Tt);let xi=P.isDataArrayTexture||P.isData3DTexture,Ii=F.isDataArrayTexture||F.isData3DTexture;if(P.isDepthTexture){let Rt=je.get(P),vn=je.get(F),ri=je.get(Rt.__renderTarget),Yt=je.get(vn.__renderTarget);Be.bindFramebuffer(K.READ_FRAMEBUFFER,ri.__webglFramebuffer),Be.bindFramebuffer(K.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let hn=0;hn<ke;hn++)xi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,je.get(P).__webglTexture,se,Tt+hn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,je.get(F).__webglTexture,Oe,tn+hn)),K.blitFramebuffer($e,dt,$e+Ye,dt+Fe,Ze,wt,Ze+Ye,wt+Fe,K.DEPTH_BUFFER_BIT,K.NEAREST);Be.bindFramebuffer(K.READ_FRAMEBUFFER,null),Be.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(se!==0||P.isRenderTargetTexture||je.has(P)){let Rt=je.get(P),vn=je.get(F);Be.bindFramebuffer(K.READ_FRAMEBUFFER,q),Be.bindFramebuffer(K.DRAW_FRAMEBUFFER,ie);for(let ri=0;ri<ke;ri++)xi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Rt.__webglTexture,se,Tt+ri):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Rt.__webglTexture,se),Ii?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,vn.__webglTexture,Oe,tn+ri):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,vn.__webglTexture,Oe),se!==0?K.blitFramebuffer($e,dt,$e+Ye,dt+Fe,Ze,wt,Ze+Ye,wt+Fe,K.COLOR_BUFFER_BIT,K.NEAREST):Ii?K.copyTexSubImage3D(qe,Oe,Ze,wt,tn+ri,$e,dt,Ye,Fe):K.copyTexSubImage2D(qe,Oe,Ze,wt,$e,dt,Ye,Fe);Be.bindFramebuffer(K.READ_FRAMEBUFFER,null),Be.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Ii?P.isDataTexture||P.isData3DTexture?K.texSubImage3D(qe,Oe,Ze,wt,tn,Ye,Fe,ke,kt,nn,zt.data):F.isCompressedArrayTexture?K.compressedTexSubImage3D(qe,Oe,Ze,wt,tn,Ye,Fe,ke,kt,zt.data):K.texSubImage3D(qe,Oe,Ze,wt,tn,Ye,Fe,ke,kt,nn,zt):P.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Oe,Ze,wt,Ye,Fe,kt,nn,zt.data):P.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Oe,Ze,wt,zt.width,zt.height,kt,zt.data):K.texSubImage2D(K.TEXTURE_2D,Oe,Ze,wt,Ye,Fe,kt,nn,zt);Be.pixelStorei(K.UNPACK_ROW_LENGTH,An),Be.pixelStorei(K.UNPACK_IMAGE_HEIGHT,pt),Be.pixelStorei(K.UNPACK_SKIP_PIXELS,Ji),Be.pixelStorei(K.UNPACK_SKIP_ROWS,_n),Be.pixelStorei(K.UNPACK_SKIP_IMAGES,Wr),Oe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&K.generateMipmap(qe),Be.unbindTexture()},this.initRenderTarget=function(P){je.get(P).__webglFramebuffer===void 0&&lt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?lt.setTextureCube(P,0):P.isData3DTexture?lt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?lt.setTexture2DArray(P,0):lt.setTexture2D(P,0),Be.unbindTexture()},this.resetState=function(){de=0,le=0,ye=null,Be.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Q=i=>document.getElementById(i),{sin:J,cos:fe,abs:Ut,max:ot,min:St,hypot:mt,PI:et}=Math,Et=Dn.clamp;async function BM(){let i=async(a,l)=>{Q("bootText").textContent=l+"  \xB7  "+a+"%",Q("bootFill").style.transform="scaleX("+a/100+")",await new Promise(h=>requestAnimationFrame(()=>requestAnimationFrame(()=>h())))};await i(5,"\u8FDC\u5C71\u521D\u73B0");let e=matchMedia("(pointer:coarse),(max-width:960px)"),t=matchMedia("(pointer:coarse)"),n="xishan-layout-v1",s="landscape";try{localStorage.getItem(n)==="portrait"&&(s="portrait")}catch{}let r,o,c=0;function d(){let a=window.innerWidth,l=window.innerHeight,h=document.body,u=t.matches?s==="landscape":a>=l;c=u===a>=l?0:u?1:-1,r=c?l:a,o=c?a:l,h.dataset.rotation=String(c),h.classList.toggle("wide",u),h.classList.toggle("narrow",r<356),h.classList.toggle("smallStage",r<625),h.style.setProperty("--vwGame",r+"px"),h.style.setProperty("--vhGame",o+"px"),Q("orientationKey").textContent=u?"\u6A2A\u5C4F":"\u7AD6\u5C4F",Q("orientationKey").setAttribute("aria-label",u?"\u5207\u6362\u5230\u7AD6\u5C4F":"\u5207\u6362\u5230\u6A2A\u5C4F")}d();function f(a){if(!c)return a;let{pointerId:l,pointerType:h,timeStamp:u,button:p,shiftKey:S,clientX:T,clientY:b}=a;return{pointerId:l,pointerType:h,timeStamp:u,button:p,shiftKey:S,clientX:c===1?b:r-b,clientY:c===1?o-T:T}}function g(a,l){let h=l.getBoundingClientRect(),u=(a.clientX-h.left)/h.width,p=(a.clientY-h.top)/h.height;return c===1?[p,1-u]:c===-1?[1-p,u]:[u,p]}let y=e.matches,x=y?1536:3072,_=33,m=()=>(_=_*16807%2147483647)/2147483647,C=a=>a[Math.floor(m()*a.length)],v=new Kh({alpha:!0,antialias:!y,preserveDrawingBuffer:!y}),M=v.domElement;M.dataset.game="valley",document.body.append(M),v.shadowMap.enabled=!0,v.shadowMap.type=Nr;let R=new Ps,O=new Ds(-1,1,1,-1,.1,180),I=new Dr(16772550,2.18),z=new Wa(16775663,11914959,1.85);R.add(I,z),I.position.set(-14,23,10),I.castShadow=!0,I.shadow.mapSize.set(x,x),Object.assign(I.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:.5,far:103}),I.shadow.normalBias=.025,I.shadow.bias=-18e-5,R.fog=new Ho(11781307,57,88),R.background=R.fog.color;let B=[],w=[],L=[],Y=[],W=[],$=[],ee=new js,ce=new Qo(1),q=new Ls(.05,1,1,9),ie=new Ls(1,1,1,10),de=new Qs({vertexColors:!0,flatShading:!1,roughness:1,side:mn}),le=new X,ye=new We,pe=new Pt;function re(a,l,h,u,p,S,T,b,A=0,N=0,D=0){a===ce&&L.push([Y.length/3,a.attributes.position.count,h,u,p,S,T,b]),pe.makeRotationFromEuler(new fi(D,N,A,"YXZ")).scale(le.set(S,T,b)).setPosition(h,u,p),ye.set(l);let G=a.attributes.position,k=a.index;a.type==="SphereGeometry"&&w.push([Y.length/3,a,new ht().getNormalMatrix(pe)]);for(let V=0;V<(k?k.count:G.count);V++)le.fromBufferAttribute(G,k?k.getX(V):V).applyMatrix4(pe),Y.push(le.x,le.y,le.z),W.push(ye.r,ye.g,ye.b)}let j=(...a)=>re(ee,...a),Xe=(a,l,h,u,p,S=p,T=p)=>re(ce,a,l,h,u,p,S,T,m()*.4,m()*6);function Me(a,l,h,u){ye.set(a),Y.push(...l,...h,...u);for(let p=0;p<3;p++)W.push(ye.r,ye.g,ye.b)}function he(a=R,l=de){let h=new on;h.setAttribute("position",new Dt(Y,3)),h.setAttribute("color",new Dt(W,3)),h.computeVertexNormals();for(let[p,S,T,b,A,N,D,G]of L)for(let k=p;k<p+S;k++)le.set((Y[k*3]-T)/(N*N),(Y[k*3+1]-b)/(D*D),(Y[k*3+2]-A)/(G*G)).normalize(),h.attributes.normal.setXYZ(k,le.x,le.y,le.z);for(let[p,S,T]of w)for(let b=0;b<S.index.count;b++)le.fromBufferAttribute(S.attributes.normal,S.index.getX(b)).applyNormalMatrix(T),h.attributes.normal.setXYZ(p+b,le.x,le.y,le.z);for(let[p,S]of B)h.attributes.normal.array.set(S,p);B=[],w=[],L=[],Y=[],W=[];let u=new jt(h,l);return u.castShadow=u.receiveShadow=!0,a?.add(u),u}let Ne=26.32*Math.sqrt(1.5),Ge=a=>1.2+3.4*J(.235*a+.5)+.65*J(.52*a),nt=a=>1.58+.18*fe(.61*a),Ue=(a,l)=>Ut(a-Ge(l))-nt(l);function Ke(a,l){let h=Ue(a,l),u=mt(a,l);return-.42+.82*Et((h+.65)/1.13,0,1)+Et(h/3,0,1)*(.12*J(a*.61+l*.33)+.12*fe(l*.79)+.074*J(a*1.15-l*.75)+Et(u-31.9,0,15)*(.22+.12*J(a*.42)*fe(l*.31)+.076*fe(l*.75)))}let Ct=new Ci(128,128,y?384:556,y?384:556);Ct.rotateX(-et/2);let st=a=>a+Math.sign(a)*ot(0,Ut(a)-43)**2*.089,at=Ct.attributes.position,Lt=[];for(let a=0;a<at.count;a++){let l=st(at.getX(a)),h=st(at.getZ(a)),u=Ue(l,h);at.setXYZ(a,l,Ke(l,h),h),ye.set(u<-.25?6269080:u<.49?11968891:7705406),u>=.49&&ye.lerp(new We(2453573),Et(.34+.26*J(l*.55+h*.55)+.23*J(h*.73)+ot(0,mt(l,h)-31)*.036,0,1)),ye.multiplyScalar(.93+m()*.11),Lt.push(...ye.toArray())}Ct.setAttribute("color",new Dt(Lt,3)),Ct.computeVertexNormals();let bt=new jt(Ct,de);R.add(bt),bt.receiveShadow=!0;let Wt=new jt(new Ci(208,208),new Qs({color:5290938,transparent:!0,opacity:.86,roughness:.47}));Wt.rotation.x=-et/2,R.add(Wt);let ut=8799017,en=12730657,Gt=4281195,Nn=6913427,Xt=12039329,Qn=new za(1,1);function qn(a,l,h,u,p,S,T){re(ce,S,a,l,h,u,p,u);let b=new We(S);for(let A=0;A<T;A++){let N=m()*6.28,D=m()*1.88-.88,G=Math.sqrt(1-D*D),k=.046+u*(.038+m()*.115),V=a+u*G*fe(N),Z=l+p*D,oe=h+u*G*J(N),Se=b.clone().multiplyScalar((.73+m()*.55)*(1+.47*D)),we=[V-k*.55,Z,oe],Le=[V+k*.52,Z+k*.26,oe+k*.39],He=[V+fe(N)*k,Z+k*(.58+D*.7),oe+J(N)*k];Me(Se,we,Le,He)}}function gn(a,l,h,u){let p=l.clone().sub(a).normalize(),S=new X(0,0,1).cross(p).normalize(),T=p.clone().cross(S),b=(A,N,D)=>A.clone().addScaledVector(S,D*fe(N)).addScaledVector(T,D*J(N)).toArray();for(let A=0;A<6;A++){let N=A*et/3,D=N+et/3,G=C([5454636,6900022,4667695]),k=b(a,N,h),V=b(a,D,h),Z=b(l,N,u),oe=b(l,D,u);Me(G,k,V,Z),Me(G,Z,V,oe)}}let K=null;function Yn(a,l,h,u,p,S){let T=.01+.98*Ut(J(l*72.42+h*352.3+u*159.72));for(let b=a;b<Y.length/3;b++){let A=b*4,N=K.pivot,D=K.twig;N[A]=l,N[A+1]=h,N[A+2]=u,N[A+3]=T,D[A]=p.x,D[A+1]=p.y,D[A+2]=p.z,D[A+3]=+S}}function Bt(a,l,h,u,p,S=!1,T=null){let b=p===2,A=p===1,N=X,D=new N(a,l,h),G=m()*6.28,k=(oe,Se,we)=>new N(fe(oe)*Se*u,we*u,J(oe)*Se*u),V=A?[16762296,15108241,16756144,16765634]:b?[2643014,3895889,5537101,2379072]:[7441978,8954696,3761978,5538614],Z=D;for(let oe=0;oe<9;oe++){let Se=oe/9,we=G+oe*2.4,Le=D.clone().add(k(G,.38*J(Se*4)+Se*.36,(.82+Se*2.37)*(b?1.41:1)));gn(Z,Le,u*(.157-.125*Se),u*(.143-.125*Se)),Z=Le;let He=(b?1.63-Se*1.25:1.72-.89*Se)*(.84+m()*.37),Je=Z.clone().add(k(we,.52*He,.24+m()*.33));gn(Z,Je,u*.068,u*.043);for(let xt=-1;xt<=1;xt++){let Ft=we+xt*.83,$t=Je.clone().add(k(Ft,.61*He,(b?.07:.32)+m()*.42));gn(Je,$t,u*.039,u*.009);for(let bn=0;bn<(S?1:3);bn++){let Si=$t.clone().add(k(Ft+bn*2.1,bn?.31:0,bn?.03:.17));bn&&gn($t,Si,.016*u,.006*u);let Xl=new We(T?nu[T.hue]:C(V)),ql=(S?.61:.31+m()*.23)*u,Gu=ql*(b?.32:.72);for(let Yl=0;Yl<(S?y?17:32:Math.round((y?51:88)*(T?.dense||1)));Yl++){let Hu=m()*et*2,Jg=Math.sqrt(m()),Zl=m()*2-1,Np=ql*Jg*Math.sqrt(1-Zl*Zl),ns=Si.x+Np*fe(Hu),is=Si.z+Np*J(Hu),ss=Si.y+Zl*Gu,vr=(S?y?.25:.201:(y?.065:.046)+m()*.085)*u,Up=Hu+m()*1.6,yr=vr*fe(Up),Mr=vr*J(Up),Wu=Xl.clone().multiplyScalar((.69+Zl*.42+m()*.54)*(.7+.63*Se)),Kg=Y.length/3,Jl=b?.34:.56,Xu=[ns-yr,ss-vr*.37,is-Mr],$g=[ns-Mr*Jl,ss+vr*.49,is+yr*Jl],Fp=[ns+yr,ss+vr*.48,is+Mr],jg=[ns+Mr*Jl,ss+vr*.09,is-yr*Jl];if(Me(Wu,Xu,$g,Fp),Me(Wu.multiplyScalar(.86),Xu,Fp,jg),!S&&b)for(let la of[-1,1])Me(Wu,Xu,[ns+yr-la*Mr*.55,ss+vr*.93,is+Mr+la*yr*.55],[ns+la*Mr*.2,ss,is-la*yr*.2]);if(!S&&A&&(!T||T.hue===0||T.hue===5)&&Yl%4===0){let la=new We(T?.hue===5?15517439:Yl%8?16769744:16098974);for(let qu=0;qu<5;qu++){let Op=qu*1.257,Kl=.054*fe(Op),$l=.054*J(Op);Me(la,[ns,ss,is],[ns+Kl-.63*$l,ss+.034,is+$l+.63*Kl],[ns+Kl+.63*$l,ss+.029,is+$l-.63*Kl])}}K&&Yn(Kg,ns,ss,is,Si,b)}}}}}for(let a=0;a<9;a++){Bt(0,-.18,0,1,a%3===0?2:0,!0);let l=he(null),h=new Cr(l.geometry,de,42);h.castShadow=h.receiveShadow=!0;let u=0;for(let p=0;p<33;p++){let S=m()*6.28,T=33.8+m()*14+1.5*J(6*S)**2,b=T*fe(S),A=T*J(S);if(Ue(b,A)<.78)continue;let N=.74+m()*.78;h.setMatrixAt(u++,new Pt().makeRotationY(m()*6).scale(new X(N,N,N)).setPosition(b,Ke(b,A)-.12,A))}h.count=u,R.add(h)}for(let a=0;a<465;a++){let l=m()*6.28,h=32.88+m()*4,u=fe(l)*h,p=J(l)*h;if(Ue(u,p)<.56)continue;let S=.32+m()*.68;qn(u,Ke(u,p)+S*.2,p,S,S*.84,C([5343281,3304251,2651220,7051321]),95)}he();for(let a=0;a<480;a++){let l=m()*68-34,h=Ge(l)+(m()<.5?1:-1)*(nt(l)+m()*.8-.44),u=.065+m()**3*.32;ae(h,ot(-.12,Ke(h,l)),l,u,u*.69,u*.81,C([7898239,11773842,6713201,13287332]))}let qt=he();await i(26,"\u5F15\u6EAA\u5165\u8C37");let Be=[],Kt="",je=1.8,lt=new Float32Array(at.count);for(let a=0;a<at.count;a++)lt[a]=at.getY(a);let U=y?640:1280,E=document.createElement("canvas");E.width=E.height=U;let ne=new cs(E),be=E.getContext("2d");ne.flipY=!1;let ve,Pe;function Ie(a,l){let h=Ct.parameters.widthSegments,u=h/Ct.parameters.width;return Pe?.[Math.round(l*u+h/2)*(h+1)+Math.round(a*u+h/2)]??-4}function ue(a,l){return ot(-Ue(a,l),Ie(a,l))}function ge(){let a=ze.filter(b=>b[0]===11||b[0]===12),l=JSON.stringify(a);if(l===Kt)return;Kt=l,Be=a,be.fillStyle="black",be.fillRect(0,0,U,U);let h=Ct.parameters.widthSegments,u=Ct.parameters.width/h,p=new Float32Array(at.count).fill(-4);for(let[b,A,N,D]of a)for(let G=Math.floor(h/2+(N-D-1)/u);G<=h/2+(N+D+1)/u;G++)for(let k=Math.floor(h/2+(A-D-1)/u);k<=h/2+(A+D+1)/u;k++){let V=G*(h+1)+k,Z=D-mt(at.getX(V)-A,at.getZ(V)-N);p[V]=b===11?ot(p[V],Z):St(p[V],-Z)}let S=h+1;for(let b=0;b<p.length;b++)p[b]<.007&&(p[b]=-4);for(let b of[0,p.length-1]){let A=b===0?1:-1,N=A*S;for(let D=b+A+N;D>S&&D<p.length-S-1;D+=A)p[D]<0&&(p[D]=ot(p[D],St(0,p[D-A])-u,St(0,p[D-N])-u,St(0,p[D-N-A])-1.414*u,St(0,p[D-N+A])-1.414*u))}Pe=p;let T=be.createImageData(U,U);for(let b=0;a.length&&b<U;b++)for(let A=0;A<U;A++){let N=(b*U+A)*4,D=Ie(A*80/U-40,b*80/U-40);T.data[N]=Et((D+.54)*225,0,255),T.data[N+3]=255}be.putImageData(T,0,0);for(let b=0;b<at.count;b++){let A=p[b];at.setY(b,A<-.57?lt[b]:St(lt[b],-.49*Et(A/.57,-1,1)+ot(0,-A-.36)*1.48)),A>-.39?Ct.attributes.color.setXYZ(b,.52,.38,.22):Ct.attributes.color.setXYZ(b,Lt[b*3],Lt[b*3+1],Lt[b*3+2])}if(ve&&(R.remove(ve),ve.geometry.dispose(),ve=null),a.length){let b=_;for(let A=0;A<p.length;A++){if(p[A]>-.15||p[A]<-.36)continue;_=1+A*683;let N=at.getX(A),D=at.getY(A),G=at.getZ(A);if(m()<.29){let k=.057+.16*m();re(Qn,C([9014137,11246206,7831932,11841443]),N,D-.025,G,k,k*.71,k*.82,m()*.53,m()*6)}else if(m()<.15)for(let k=0;k<9;k++){let V=N+.16*m(),Z=G+.16*m();Me(C([6655288,9480504,3437394]),[V-.024,D-.08,Z],[V+.035,D-.08,Z+.022],[V+.17*J(k),D+.19+m()*.31,Z+.15*fe(k)])}}Y.length&&(ve=he()),_=b}ne.needsUpdate=!0,at.needsUpdate=!0,Ct.attributes.color.needsUpdate=!0,Ct.computeVertexNormals()}let Re={value:new Ht(0,0,0,0)},H={value:0},xe={value:0},me=document.createElement("canvas");me.width=me.height=640;let Ce=me.getContext("2d"),Ee=new cs(me);Ee.flipY=!1;function De(a){Ce.fillStyle="#fff",Ce.fillRect(0,0,640,640),Ce.fillStyle="#000";for(let[l,h,u,p]of a){if(l===17){Ce.fillRect(320+8*h-8.64,320+8*u-8.64,17.28,17.28);continue}[0,1,6,24,35,37].includes(l)&&(Ce.beginPath(),Ce.arc(320+8*h,320+8*u,l===35?21:l===6?4.7:l===24?17:l===1?8:11,0,et*2),Ce.fill())}Ee.needsUpdate=!0}let Qe=new Va({vertexColors:!0,side:mn});Qe.onBeforeCompile=a=>{a.uniforms.puff=Re,a.uniforms.pointer=yl,a.uniforms.lakes={value:ne},a.uniforms.breeze=Tl,a.uniforms.tick=H,a.uniforms.trim={value:Ee},a.vertexShader=`uniform vec4 puff;uniform float tick;uniform vec3 pointer;uniform sampler2D trim;uniform sampler2D lakes;uniform float breeze;attribute float bend;
`+a.vertexShader.replace("#include <begin_vertex>",`
vec3 transformed=position;
float wind=sin(position.z*1.7+position.x*.9+tick*1.8)+.42*sin(4.*position.x+tick*3.);
transformed.x+=bend*wind*.24*breeze;
vec2 fromGust=position.xz-puff.xy;
transformed.xz+=puff.zw*bend*exp(-dot(fromGust,fromGust)*.055)*1.36;
vec2 delta=position.xz-pointer.xy;
transformed.xz+=delta*bend*pointer.z*exp(-dot(delta,delta)*1.6)*1.85;
transformed.y-=smoothstep(.07,.35,texture2D(lakes,position.xz/80.+.5).r)*1.6;
transformed.y-=(1.-texture2D(trim,position.xz/80.+.5).r)*1.72;
`),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;`)};let ft=[];function Ae(a,l,h,u,p,S,T){let b=m()*6.28,A=p*fe(b),N=p*J(b);Y.push(a-A,l,h-N,a+A,l,h+N,a+S,l+u,h+.16*u),ft.push(0,0,u),ye.set(T);let D=.83+m()*.35;for(let G of[.38,.52,1.64])W.push(ye.r*G*D,ye.g*G*D,ye.b*G*D)}for(let a=0;a<(y?78500:216e3);a++){let l=m()*68-34,h=m()*68-34,u=Ue(l,h);if(u<.28||l*l+h*h>1156)continue;let p=Ke(l,h)-.039,S=J(l*1.44+h*.95)+.65*fe(h*2-l)+.35*J(l*4+h*4),T=(.172+m()*.19)*(1+.27*S)*(u<.8?1.5:1),b=S>.82?9943381:S<-.45?3703892:6723905;for(let A=0;A<(y?3:5);A++)Ae(l+m()*.16,p,h+m()*.13,T*(.53+m()*.62),(y?.025:.014)+m()*.016,T*(m()*.69-.085),b);if(a%(y?45:76)===0){let A=C([16776166,16763704,16448245,12948223]);for(let N=0;N<5;N++){let D=l+m()*.42,G=h+m()*.43,k=p+T+.08+m()*.13;A===12948223&&(k+=.14);for(let V=0;V<4;V++){let Z=fe(V*1.57)*.065,oe=J(V*1.57)*.065;Me(A,[D,k,G],[D+Z-oe*.47,k+.04,G+oe+Z*.47],[D+Z+oe*.47,k+.053,G+oe-Z*.47]),ft.push(T,T,T)}}}}for(let a=0;a<540;a++){let l=m()*6.28,h=32.5+m()*3,u=fe(l)*h,p=J(l)*h;if(a<190&&(p=m()*68-34,u=Ge(p)+(nt(p)+.34+m()*.53)*(m()>.5?1:-1)),Ue(u,p)<.22||Ut(p-1)<1.15)continue;let S=Ke(u,p)-.08,T=.26+m()*.55;for(let b=0;b<24;b++){let A=b*2.4,N=T*(.38+m()*.67),D=fe(A)*N*.76,G=J(A)*N*.76,k=.04,V=[u,S,p],Z=[u+k,S,p+k],oe=[u+D*.36,S+N*.69,p+G*.36],Se=[oe[0]+k,oe[1],oe[2]+k],we=[u+D,S+N,p+G],Le=C([3700295,6133806,2787686]);Me(Le,V,Z,oe),Me(Le,Z,oe,Se),Me(C([11912524,7976529,7253588]),oe,Se,we),ft.push(0,0,N*.45,0,N*.45,N*.45,N*.45,N*.45,N)}}let tt=he(R,Qe);tt.castShadow=!1;let gt=tt.geometry.attributes.normal;for(let a=0;a<gt.count;a++)gt.setXYZ(a,.18*J(a*.34),1,.22);tt.geometry.setAttribute("bend",new Dt(ft,1)),ft.length=0,bt.receiveShadow=!0,Wt.receiveShadow=!0;let Te=y?256:384,Nt=72/Te,It=new Float32Array(Te*Te),ei=It.slice(),Ri=new Uint8Array(It.length),kr=-1,Os=0,Bs=new Ks(It,Te,Te,$a,si);Bs.minFilter=Bs.magFilter=v.extensions.has("OES_texture_float_linear")?wn:pn;let xn={value:0},Pi={value:0},ar={value:new X},eo={value:1},to={value:0},or={value:0},Vr={value:0},Gr=0;function ds(a,l,h){let u=Math.floor((a/72+.5)*Te),p=Math.floor((l/72+.5)*Te),S=u+p*Te;if(!(u<2||p<2||u>=Te-2||p>=Te-2||!Ri[S]||xn.value>.65)){It[S]+=h;for(let T of[-1,1,-Te,Te])Ri[S+T]&&(It[S+T]+=h*.34)}}function Qh(a){if(kr!==Kt){kr=Kt,It.fill(0),ei.fill(0);for(let l=1;l<Te-1;l++)for(let h=1;h<Te-1;h++)Ri[h+l*Te]=+(ue((h+.5-Te/2)*Nt,(l+.5-Te/2)*Nt)>.015)}if(xn.value>.98){Os=a;return}if(Os=ot(a-110,Os),!(a-Os<32)){for(;a-Os>=32;){if(Os+=32,Pi.value)for(let l=0;l<30;l++)ds(Math.random()*62-31,Math.random()*62-31,.07);for(let l=Te;l<It.length-Te;l++)if(Ri[l]){let h=It[l],u=(It[l-1]-h)*Ri[l-1]+(It[l+1]-h)*Ri[l+1]+(It[l-Te]-h)*Ri[l-Te]+(It[l+Te]-h)*Ri[l+Te];ei[l]=Et((2*h-ei[l]+.369*u)*.978,-1,1)}[It,ei]=[ei,It]}Bs.image.data=It,Bs.needsUpdate=!0}}function vl(a,l){!l||ue(l.x,l.z)<0||xn.value>.69||a.timeStamp-Gr<52||(ds(l.x,l.z,a.buttons?.48:.21),(a.buttons||a.timeStamp-Gr>200)&&_r("water"),Gr=a.timeStamp)}Wt.material.transparent=!0,Wt.material.opacity=.94,Wt.material.roughness=.22,Wt.material.onBeforeCompile=a=>{Object.assign(a.uniforms,{lakeMask:{value:ne},tick:H,mirrorTex:{value:Bu.texture},viewport:{value:wp},waveMap:{value:Bs},freeze:xn,raining:Pi,sunDir:ar,sunStrength:eo}),a.vertexShader=`varying vec3 riverPos;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
riverPos=(modelMatrix*vec4(position,1.)).xyz;`),a.fragmentShader=`
uniform sampler2D lakeMask,mirrorTex,waveMap;
uniform vec2 viewport;
uniform float tick,freeze,raining,sunStrength;
uniform vec3 sunDir;
varying vec3 riverPos;
vec2 hashWater(vec2 p){
 vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);
 return fract((q.xx+q.yz)*q.zy);
}
vec3 cells(vec2 p){
 vec2 i=floor(p),f=fract(p);float a=5.,b=5.,shade=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
 vec2 d=vec2(float(x),float(y)),r=hashWater(i+d);
 vec2 v=d+.12+.76*r-f;
 float l=dot(v,v);
 if(l<a){b=a;a=l;shade=r.y;}else b=min(l,b);
 }
 return vec3(sqrt(a),sqrt(b)-sqrt(a),shade);
}
`+a.fragmentShader.replace("#include <color_fragment>",`
vec2 P0=riverPos.xz;
float z=P0.y,ux=P0.x-1.2-3.4*sin(.235*z+.5)-.65*sin(.52*z);
float lake=texture2D(lakeMask,P0/80.+.5).r;
float d=1.58+.18*cos(.61*z)-abs(ux);
float depthMix=max(smoothstep(-.06,1.65,d),smoothstep(.46,1.,lake)*.86);
vec2 uv=mix(vec2(ux,z),P0,lake),q=P0/72.+.5;
vec2 dx=vec2(1./${Te}.,0.);
vec2 ripple=vec2(texture2D(waveMap,q+dx).r-texture2D(waveMap,q-dx).r,texture2D(waveMap,q+dx.yx).r-texture2D(waveMap,q-dx.yx).r);
float T=tick*mix(1.,.48,lake);
uv.x+=.061*sin(z*9.4+P0.x*4.1-T*1.3)+.086*cos(P0.x*4.+z*4.9+T*.74);
z+=.044*sin(uv.x*8.2+z*3.4+T*1.3)+.033*sin(P0.x*13.-z*8.1-T*1.65)+.08*cos(uv.x*3.1+z*4.6+T*.48);
float u=sin(uv.x*4.1+z*2.8-T*1.7)+.59*cos(z*7.3-uv.x*3.6-T*2.7);
vec2 n=vec2(sin(uv.x*9.+z*5.7+u+T),cos(z*15.-T*5.+u))+.51*vec2(sin(z*30.+T*3.+u),cos(uv.x*23.+z*9.-T*3.4));
vec2 rings=fract(P0*1.73)-.5;
float age=fract(tick*1.26+hashWater(floor(P0*1.73)).x);
float rain=raining*(1.-age)*(1.-smoothstep(.01,.054,abs(length(rings)-age*.5)));
n+=rings*rain*9.;
vec2 slope=(n*.039+ripple*1.38)*(1.-freeze);
vec3 bed=cells(P0*6.8+slope*2.);
vec3 sand=mix(vec3(.41,.35,.22),vec3(.19,.31,.26),bed.z)*(.78+.22*smoothstep(.0,.1,bed.y));
vec3 clearWater=mix(sand*vec3(.67,1.37,1.29),vec3(.006,.14,.204),.21+.78*depthMix);
clearWater*=.89+.12*bed.z+.05*clamp(u,-1.,1.);
clearWater+=vec3(.22,.57,.66)*min(.8,2.7*length(ripple))*(1.-freeze);
vec3 caustic=cells(P0*2.08+vec2(.29*sin(z*4.+T),.21*cos(P0.x*3.2-T))+.17*u+slope*.95);
float drift=sin(z*11.+2.2*sin(P0.x*4.-T)+.51*T)+.75*sin(P0.x*13.+cos(z*9.+T)-T);
float lace=(1.-smoothstep(.005,.074,caustic.y))*(.35+.6*smoothstep(-.92,1.5,drift));
lace+=.63*(1.-smoothstep(.0,.24,abs(drift+.35*u)))*(.6+.4*caustic.z);
clearWater+=vec3(.43,.91,.75)*lace*(.04+.22*(1.-depthMix))*(1.-freeze)*sunStrength;
vec2 offset=slope*vec2(.061,.104)+vec2(0.,u*.0014)*(1.-freeze);
vec4 mirror=texture2D(mirrorTex,gl_FragCoord.xy/viewport+offset);
vec3 V=normalize(vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]));
vec3 N=normalize(vec3(slope.x,1.,slope.y));
vec3 reflectedSky=reflect(-V,N);
float skyBands=sin(reflectedSky.z*14.+u*.6+reflectedSky.x*6.+bed.z*.27);
clearWater+=vec3(.019,.042,.048)*smoothstep(-.3,1.,skyBands)*(.19+.81*depthMix)*(1.-freeze);
float fresnel=pow(1.-clamp(dot(V,N),0.,1.),4.);
float sunline=pow(max(0.,dot(reflect(-sunDir,N),V)),90.);
float glisten=smoothstep(.044,.071,slope.y+.24*slope.x)*smoothstep(.08,1.38,u+.46*drift)*smoothstep(.22,.90,bed.z);
clearWater+=vec3(.28,.58,.74)*fresnel+vec3(.9,1.,.98)*(.43*rain+.64*glisten+sunline*.88)*sunStrength;
float ice=smoothstep(.03,.89,freeze*1.32+.25*(.44-depthMix)+.069*sin(P0.x*3.+z*5.)+.043*cos(7.*z)-.12);
vec3 frost=cells(P0*1.4+.06*sin(P0.yx*6.));
vec3 glaze=mix(vec3(.52,.75,.79),vec3(.126,.352,.475),depthMix)+vec3(.31,.34,.37)*(1.-smoothstep(.0,.022,frost.y))*(.27+.73*frost.z);
glaze+=.11*bed.z+.14*pow(max(0.,sin(P0.x*7.+z*11.+.13*sin(z*13.))),42.);
diffuseColor.rgb=mix(clearWater,glaze,ice);
diffuseColor.a=mix(.76+.17*depthMix,1.,ice);
`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
 normal=normalize(mat3(viewMatrix)*N);`).replace("#include <opaque_fragment>",`
 outgoingLight=mix(outgoingLight,mirror.rgb,mirror.a*mix(.62,.14,ice));
 #include <opaque_fragment>`)};function lr(a,l,h,u){let p=Y.length/3,S=(T,b,A)=>[T*(l-.39*b),a+u*(.78*b*b+.22*b)+.29*T**4*(1-b),A*h*(1-b)];for(let T of[-1,1])for(let b=0;b<24;b++)for(let A=0;A<6;A++){let N=b/12-1,D=A/6,G=S(N,D,T),k=S(N+1/12,D,T),V=S(N+1/12,D+1/6,T),Z=S(N,D+1/6,T),oe=b%2?Gt:4807539;Me(oe,G,k,V),Me(oe,G,V,Z);let Se=G.map((Le,He)=>Le+[.022,.033,0][He]),we=Z.map((Le,He)=>Le+[.022,.033,0][He]);if(Me(Nn,G,Z,we),Me(Nn,G,Se,we),!A){let Le=[G[0],G[1]-.12,G[2]],He=[k[0],k[1]-.12,k[2]];Me(Gt,G,k,Le),Me(Gt,k,He,Le)}if(b===0||b===23){let Le=b?k:G,He=b?V:Z;j(Nn,...Le,.12,.14,h/5,0,0,T*Math.atan((He[1]-Le[1])*6/h))}}for(let T of[-1,1]){for(let b=-12;b<=12;b++){let A=b/12;re(ie,5399417,A*l,a+.29*A**4-.05,T*h,.054,.12,.054,0,0,et/2)}for(let b=-8;b<=8;b++)j(10311732,b*l/10,a-.138+.095*(b/8)**4,T*h*.86,.068,.096,.35)}j(Nn,0,a+u,0,2*l-.43,.17,.19);for(let T of[-1,1])j(Gt,T*(l-.22),a+u+.1,0,.45,.15,.18,T*.48);qr.push([p,Y.length/3])}function Hr(a,l,h){for(let u=0;u<8;u++)j(16290859,a+.153*fe(u*et/4),l,h+.153*J(u*et/4),.016,.31,.019);re(ie,en,a,l,h,.155,.31,.155);for(let u of[-1,1])j(16430917,a,l+u*.17,h,.16,.052,.16);j(en,a,l-.27,h,.04,.19,.04)}function eu(a=!1){j(Xt,0,-.12,0,3.24,.69,2.56),j(14866365,0,.25,0,3.32,.12,2.64);for(let l=0;l<3;l++)j(Xt,0,.21-.094*l,1.38+l*.16,1.25,.15,.24);if(!a){j(16773329,0,1.1,-.18,2.86,1.67,1.91);for(let l of[-.91,0,.91]){let h=l?.8:1.47,u=l?1.23:1.04;j(ut,l,u,.81,.74,h,.09),j(l?16760164:10768949,l,u,.868,.61,h-.11,.055);for(let p=-2;p<=2;p++)j(ut,l+p*.134,u,.91,.036,h,.04);for(let p of[-.17,.17])j(ut,l,u+p,.91,.68,.04,.045)}for(let l of[-1,1]){j(ut,l*1.45,1.14,-.22,.07,.82,.89),j(16764021,l*1.49,1.14,-.22,.04,.68,.73);for(let h=-2;h<=2;h++)j(ut,l*1.52,1.14,-.22+h*.15,.05,.7,.038)}}for(let l of[-1,1]){for(let h of[-1,1])j(ut,l*1.41,1.15,h*1.08,.16,1.79,.16),j(Xt,l*1.41,.41,h*1.08,.24,.25,.24),j(en,l*1.41,1.87,h*1.08,.34,.16,.28);if(j(ut,0,1.94,l*1.09,3.46,.18,.19),Hr(l*1.13,1.64,1.28),a)for(let h of[.65,.91])j(en,l*1.41,h,0,.12,.1,2.14)}j(ut,0,2,0,3.2,.14,2.35),lr(2.03,1.98,1.56,1.03),a&&(j(ut,0,3,0,1.7,.58,1.16),lr(3.22,1.28,1.04,.8))}function tu(){for(let a=-12;a<=12;a++){let l=a*.24,h=.91-.51*(a/12)**2,u=-.37*a/12;j(a%2?12154948:13142613,l,h,0,.238,.14,1.5,u);for(let p of[-1,1])j(en,l,h+.65,p*.69,.265,.084,.09,u),j(ut,l,h+.31,p*.69,.265,.07,.07,u),a%3||(j(en,l,h+.33,p*.69,.11,.8,.11),j(16760933,l,h+.76,p*.69,.14,.095,.14),j(ut,l,h-.54,p*.59,.17,1,.17))}}function no(){for(let a=0;a<23;a++){let l=m()*.98-.49,h=m()*.93-.465,u=m()*.31+.26,p=C([16764728,16744523,16773583,16756148,16777204]);j(5669434,l,u/2,h,.014,u,.014);for(let S=0;S<5;S++){let T=1.257*S;re(ce,p,l+.056*fe(T),u,h+.056*J(T),.064,.026,.04,.36,-T)}Xe(16755494,l,u+.024,h,.041,.035,.041);for(let S of[-1,1])re(ce,6725683,l+S*.053,u*.54,h,.11,.022,.046,S*.65,a)}}let P=new Ir(1,14,10),F=(...a)=>re(P,...a);function ae(a,l,h,u,p,S,T){let b=new za(1,2),A=b.attributes.position,N=m()*5;for(let D=0;D<A.count;D++){let G=A.getX(D),k=A.getY(D),V=A.getZ(D),Z=.97+.09*J(G*4+N)*fe(V*3+k*3)+.055*fe(6*V+N);A.setXYZ(D,G*Z,Math.tanh(k*1.58)*Z,V*Z)}b.computeVertexNormals(),re(b,T,a,l,h,u,p,S,0,m()*.6),b.dispose()}function te(){for(let a=0;a<6;a++){let l=a?.09+m()*.21:.54,h=a?.53*fe(a*2):0,u=a?.52*J(a*2):0;if(ae(h,l*.31,u,l,l*(.66+m()*.7),l*.78,C([7764334,9603959,6845048,10658711])),a%2===0)for(let p=0;p<10;p++)Xe(7570241,h+l*.82*fe(p),l*.66,u+l*.48*J(p),l*.19,l*.14,l*.17)}}function se(){let a=C([12956304,12429704,14207145,12236452]);ae(0,.025,0,.486,.097,.39,a);for(let l=0;l<7;l++){let h=m()*6.28;ae(.51*fe(h),.015,.42*J(h),.041+m()*.058,.042,.055,9799541)}}function Oe(){for(let[a,l,h]of[[.04,.27,.24],[.2,.201,.095],[.31,.139,.17]])re(ie,Xt,0,a,0,l,h,l);re(ie,ut,0,1,0,.068,1.46,.068),j(ut,.22,1.72,0,.81,.09,.096),j(ut,.14,1.56,0,.46,.07,.068,.76);for(let a of[.48,1.62,1.8])re(ie,11434808,0,a,0,.085,.054,.085);F(13054488,.43,1.34,0,.219,.263,.219);for(let a=0;a<12;a++){let l=a*et/6;F(15816993,.43+.183*fe(l),1.34,.183*J(l),.048,.232,.048)}for(let a of[1.09,1.59])re(ie,13670201,.43,a,0,.129,.067,.129);for(let a=-3;a<=3;a++)j(en,.43+a*.012,.95,0,.01,.24,.012,a*.035)}function Ye(){for(let[l,h,u]of[[0,1.92,.32],[.19,1.79,.1],[.27,1.69,.12]])re(Fe,Xt,0,l,0,h,u,h);for(let l=0;l<6;l++){let h=l*et/3,u=1.45*J(h),p=1.45*fe(h);re(ie,9845543,u,1.46,p,.107,2.36,.107);for(let T of[.46,2.48])re(ie,14725729,u,T,p,.15,.16,.15);let S=h+et/6;for(let T of l===5||l===0?[2.55]:[.64,1,2.55])j(ut,1.26*J(S),T,1.26*fe(S),1.49,.106,.14,0,S)}let a=Y.length/3;for(let l=0;l<54;l++){let h=function(u,p){let S=u*et/27,T=2.24*(1-p)*(.868/fe((u%9/9-.5)*et/3));return[T*J(S),2.64+1.7*p*p+.38*(1-p)*(.5+.5*fe(6*S))**4,T*fe(S)]};for(let u=0;u<8;u++){let p=h(l,u/8),S=h(l+1,u/8),T=h(l+1,(u+1)/8),b=h(l,(u+1)/8),A=l%9===0?7375247:l%2?2704721:3759205;Me(A,p,S,T),Me(A,p,T,b),u||Xe(Nn,...p,.138,.08,.13)}}re(ie,9990966,0,4.36,0,.09,.56,.09),F(15054423,0,4.61,0,.15,.22,.15),qr.push([a,Y.length/3])}let Fe=new Ls(1,1,1,6);function ke(){for(let a=0;a<10;a++)ae(.52*fe(a*.628),.066,.52*J(a*.628),.18,.155,.16,6841688);for(let a=0;a<6;a++)re(ie,5846049,0,.16+a*.042,0,.084,.87,.084,et/2,a*1.6)}function $e(){nn([[-.545,.304,0,0],[-.42,.21,.125,.102],[-.23,.147,.225,.192],[.015,.141,.249,.218],[.225,.179,.193,.19],[.355,.202,.09,.115],[.39,.19,0,0]],(u,p)=>new We(13285788).lerp(new We(16774879),.55+p*.44));for(let u of[-1,1]){F(16775921,.17*u,.207,-.064,.103,.141,.302,0,u*.12,-.18);for(let p=0;p<9;p++){let S=p/9;F(p%2?15654853:16774881,u*(.238-.105*S*S),.182+.064*J(S*3),.016-.34*S,.039,.053,.149,0,u*.35,.33)}for(let p=0;p<3;p++)F(16774879,u*(.04+p*.036),.238,-.359,.057,.048,.18,0,-u*.17,.42)}let l=he(null);F(16774879,0,.103,0,.123,.19,.121,0,0,.29),F(16775915,0,.238,.067,.169,.179,.176),F(15108132,0,.197,.263,.094,.042,.121),F(16759606,0,.211,.284,.096,.029,.11);for(let u of[-1,1])F(10180124,u*.032,.239,.246,.009,.006,.016),F(2431255,u*.137,.261,.165,.029,.034,.029),F(16777215,u*.152,.275,.181,.008,.008,.008);let h=he(l);return h.name="neck",h.position.set(0,.278,.193),l}function dt(){nn([[-.417,.052,0,0],[-.36,.054,.035,.051],[-.188,.054,.077,.102],[.044,.054,.13,.129],[.213,.049,.117,.101],[.312,.036,.087,.07],[.388,.028,0,0]],(h,u,p)=>{let S=.5+.5*J(p.z*28+p.x*17+1.2*J(21*p.x)+J(p.z*45)),T=u<-.1||S<.47?16774876:p.z<.01&&p.z>-.12?2565418:15751961;return new We(T).multiplyScalar(.88+.2*u+.12*fe(128*p.z))});for(let h of[-1,1]){F(16760160,h*.091,.078,.266,.031,.034,.031),F(1515814,h*.105,.09,.272,.024,.023,.021),F(16775921,h*.119,.104,.275,.007,.007,.007),F(16755526,h*.157,.061,.044,.057,.013,.112,0,-h*.59);for(let u=0;u<6;u++)F(16770720,h*(.137+u*.009),.073,.058-u*.012,.0026,.003,.07,0,-h*.61)}F(16764557,0,.158,-.027,.014,.055,.146,0,0,-.04);let a=he(null);for(let h of[-1,1])for(let u=0;u<7;u++){let p=u/7;F(u%2?16755539:16767121,h*(.04+.052*p),.004,-.088-.027*p,.024,.019,.112+.032*p,0,-h*(.31+.48*p))}let l=he(a);return l.position.set(0,.055,-.344),l.name="fin",a}function Tt(){let a=qe(!1,!0);for(let u of["head","tail"])a.remove(a.getObjectByName(u));F(13142600,0,.142,.224,.251,.244,.253),F(16773332,0,.106,.392,.163,.121,.139),F(16773072,0,.246,.435,.037,.111,.033,0,0,-.58),F(2432289,0,.144,.507,.068,.046,.039),F(15499640,0,.021,.476,.042,.054,.022);for(let u of[-1,1])F(8405802,u*.224,.202,.158,.09,.177,.128,u*.31),F(3481884,u*.125,.207,.425,.033,.04,.037),F(16777215,u*.132,.225,.448,.011,.011,.011),F(16041612,u*.124,.286,.385,.053,.021,.029,u*.22);let l=he(a);l.name="head",l.position.set(0,.642,.325);for(let u=0;u<14;u++){let p=u*.189;F(u>9?16772550:14195542,0,.199*J(p),-.161*(1-fe(p))*.33-.168*J(p*1.43),.059,.062,.063)}let h=he(a);return h.name="tail",h.position.set(0,.608,-.475),F(1405540,0,.63,.355,.221,.066,.193),F(15250254,0,.553,.546,.046,.054,.017),he(a),a}function Ze(a,l){for(let h of[.61,.46,.31])for(let u=0;u<12;u++){let p=u*et/6,S=a+fe(p)*h,T=l+J(p)*h;if(ue(S,T)>.24&&mt(S,T)<Ne-.16&&!ze.some(([b,A,N])=>[14,15].includes(b)&&mt(S-A,T-N)<.31))return[15,S,T,0,{young:!0}]}}function wt(a,l,h,u,p,S){let T=l===15,b=!!ze[a.userData.index][4]?.young;if(a.visible=xn.value<.67,!a.visible)return;let A=p*(T?87e-5:48e-5)+h*2+u,N=a.position,D=h,G=u;for(let He of[1,.73,.48,.26]){let Je=h+fe(A)*He,xt=u+J(A)*He*.86;if(ue(Je,xt)>.3){D=Je,G=xt;break}}let k=D-N.x,V=G-N.z,Z=Math.atan2(k,V),oe=Z-a.rotation.y;mt(k,V)>.03&&(a.rotation.y+=Et(Math.atan2(J(oe),fe(oe)),-S*3.4,S*3.4));let Se=St(mt(k,V),S*(T?.84:.48)),we=N.x+J(a.rotation.y)*Se,Le=N.z+fe(a.rotation.y)*Se;if(ue(we,Le)>.21?(N.x=we,N.z=Le):a.rotation.y+=S*2.3,N.y=(T?b?-.027:-.055:0)+.012*J(A*12),a.rotation.z=.046*J(9*A),T)a.children[0].rotation.y=.49*J(p*.009+h);else{let He=a.children[0];He.rotation.x=.08*J(A*11)+1.59*Math.pow(ot(0,fe(A*2.7)),26),He.rotation.y=.26*J(4*A),a.children[1].scale.setScalar(1.14+.14*J(9*A)),J(A*8)>.9&&ds(N.x,N.z,.03)}}function tn(){sn.updateMatrixWorld(!0);let a=sn.children.filter(u=>u.visible&&[14,16,21,27,30].includes(ze[u.userData.index][0])),l=fr.intersectObjects(a,!0)[0]?.object;for(;l&&l.parent!==sn;)l=l.parent;if(!l){let u=ot(.28,Fn/o*9);for(let p of a){let S=fr.ray.distanceToPoint(p.position.clone().addScaledVector(new X(0,1,0),.59*p.scale.y));S<u&&(l=p,u=S)}}if(!l)return!1;let h=ze[l.userData.index][0];return l.userData.greet=performance.now(),ys?(an("\u70B9\u51FB\u53F3\u4E0A\u89D2\u5587\u53ED\uFF0C\u542C"+vi[h]+"\u7684\u53EB\u58F0"),!0):(ni.state==="suspended"&&ni.resume(),kt(h),!0)}let zt=-1e3;function kt(a){let l=ni,h=l.currentTime;if(h-zt<.24)return;zt=h;let u=a===21,p=a===16,S=a===14,T=a===30?[[0,.105,490,715,390],[.16,.105,502,760,370],[.32,.21,442,880,306]]:u?[[0,1.45,91,142,84]]:p?[[0,.32,585,1090,608],[.41,.19,713,974,645]]:S?[[0,.19,219,362,227],[.26,.16,258,366,237]]:[[0,.22,185,361,126],[.29,.25,201,327,119]];for(let[b,A,N,D,G]of T){let k=h+b,V=l.createOscillator(),Z=l.createGain(),oe=l.createBiquadFilter();V.type=p?"triangle":"sawtooth",V.frequency.setValueAtTime(N,k),V.frequency.exponentialRampToValueAtTime(D,k+A*(u?.44:.19)),V.frequency.exponentialRampToValueAtTime(G,k+A),oe.type="lowpass",oe.frequency.value=a===30?1970:u?539:p?2470:S?1400:911,oe.Q.value=S?5:2,Z.gain.setValueAtTime(1e-4,k),Z.gain.exponentialRampToValueAtTime(p?.095:.18,k+A*.14),Z.gain.setValueAtTime(.13,k+A*.49),Z.gain.exponentialRampToValueAtTime(1e-4,k+A),V.connect(oe).connect(Z).connect(aa),V.start(k),V.stop(k+A+.01),Pn(b,A,u?195:p?1500:701,1,u?.09:.16,!0)}}function nn(a,l){let h=6*(a.length-1),u=28,p=[],S=[],T=[];function b(D,G){let k=D/h*(a.length-1),V=St(a.length-2,Math.floor(k)),Z=k-V,[oe,Se,we,Le]=a[V].map((Je,xt)=>{let Ft=a[ot(V-1,0)][xt],$t=a[V+1][xt],bn=a[St(V+2,a.length-1)][xt];return Je+.5*Z*($t-Ft+Z*(2*Ft-5*Je+4*$t-bn+Z*(3*(Je-$t)+bn-Ft)))}),He=G*2*et/u;return new X(ot(0,we)*fe(He),Se+J(He)*ot(0,Le),oe)}for(let D=0;D<=h;D++)for(let G=0;G<u;G++){let k=b(D,G),V=b(D,G+1).sub(b(D,G-1)).cross(b(St(D+1,h),G).sub(b(ot(D-1,0),G))).normalize();D===h?V.set(0,0,1):D===0&&a[0][2]===0&&V.set(0,0,-1),p.push(k),S.push(V),T.push(l(D/h,J(G*2*et/u),k).multiplyScalar(.96+.08*m()))}let A=[];function N(D){Y.push(...p[D].toArray()),W.push(...T[D].toArray()),A.push(...S[D].toArray())}B.push([Y.length,A]);for(let D=0;D<h;D++)for(let G=0;G<u;G++){let k=D*u+G,V=D*u+(G+1)%u;for(let Z of[k,V,V+u,V+u,k+u,k])N(Z)}}function qe(a,l=!1){let h=l?14193230:a?11297074:13324826,u=a?6108453:3351588,p=16772041,S=a?.746:.558,T=a?.424:.341,b=a?.19:l?.144:.119;if(nn(a?[[-.74,.76,0,0],[-.657,.749,.21,.231],[-.5,.758,.312,.319],[-.27,.722,.318,.326],[.025,.705,.345,.368],[.288,.732,.33,.362],[.441,.793,.304,.367],[.567,.812,.23,.285],[.69,.841,.155,.197],[.764,.9,0,0]]:[[-.574,.582,0,0],[-.481,.574,.138,.166],[-.33,.565,l?.214:.18,.209],[-.166,.576,l?.203:.155,l?.209:.163],[.1,.535,.18,.209],[.29,.554,.21,.239],[.413,.6,.186,.223],[.498,.65,.132,.163],[.55,.671,0,0]],(k,V,Z)=>new We(h).lerp(new We(a?14986354:p),Dn.smoothstep(-V,.52,.94)*(a?.58:.98)).multiplyScalar(1-.26*ot(0,V)**5)),!a)for(let k=0;k<72;k++){let V=k*2.4,Z=.14*fe(V),oe=.434+.056*J(V);Me(16772046,[Z-.033,.643,oe],[Z+.033,.638,oe],[Z*.88,.311+.15*m(),oe+.033])}let N=he(null);function D(k,V,Z,oe,Se){let we=he(k);return we.name=V,we.position.set(Z,oe,Se),we}for(let k of[-1,1])for(let V of[-1,1]){let Z=S-.026,oe=Z*.52;F(h,0,-oe*.39,0,a?.111:.073,oe*.82,a?.148:.1,0,0,-k*.16),F(l?15117419:a?8667679:9714711,0,-oe*.77,.004,a?.069:.046,oe*.43,a?.074:.06,0,0,k*.16);let Se=D(N,"leg"+V+":"+k,b*V,Z,k*T),we=Z-oe;if(F(l?p:u,0,-we*.426,0,a?.051:.035,we*.576,a?.058:.042,0,0,-k*.09),F(a?12618588:u,0,-we*.75,.013,a?.055:.036,.062,.04),a)for(let Le of[-1,1])F(3747112,Le*.036,-we+.047,.033,.037,.052,.092);else F(l?p:2497303,0,-we+.038,.03,.046,.042,.075);D(Se,"shin",0,-oe,0)}nn(a?[[0,.075,.136,.171],[.16,.153,.226,.237],[.31,.15,.246,.237],[.442,.098,.193,.188],[.573,.033,.154,.119],[.64,.028,.102,.092],[.66,.027,0,0]]:[[0,.02,.145,.15],[.165,.147,.187,.197],[.273,.17,.203,.198],[.379,.15,.16,.139],[.49,.127,.083,.079],[.591,.119,.048,.05],[.62,.118,0,0]],(k,V,Z)=>new We(h).lerp(new We(p),Dn.smoothstep(-V,.08,.64)).lerp(new We(a?14524021:16765595),Dn.smoothstep(k,.67,.93)*.55)),F(a?5322545:2169122,0,a?.04:.129,a?.625:.594,a?.152:.047,a?.079:.033,a?.064:.042);for(let k of[-1,1]){if(a){F(2694426,k*.076,.058,.681,.027,.019,.012),F(h,k*.289,.263,.205,.134,.061,.078,k*.29),F(14062960,k*.304,.267,.244,.09,.04,.055,k*.29);let Se=new el([[.141,.299,.237],[.275,.348,.22],[.38,.453,.238],[.406,.553,.299]].map(([we,Le,He])=>new X(k*we,Le,He)));for(let we=0;we<9;we++){let Le=we/9,He=Se.getPoint(Le),Je=Se.getPoint((we+1)/9),xt=new Ls(.074*(1-(we+1)/9),.074*(1-Le),He.distanceTo(Je)*1.05,12);xt.applyQuaternion(new wi().setFromUnitVectors(new X(0,1,0),Je.clone().sub(He).normalize())),re(xt,we>6?6901822:15324584,...He.lerp(Je,.5).toArray(),1,1,1),xt.dispose()}for(let we=0;we<48;we++){let Le=k*.155*m(),He=.33+.041*m();Me(we%2?10048044:12546875,[Le-.029,He,.346],[Le+.028,He,.352],[Le+.024*k,He-.12*m(),.469])}}else{let Se=[k*.045,.313,.307],we=[k*.228,.238,.277],Le=[k*.181,.527,.202],He=[k*.122,.27,.125];Me(u,Se,we,Le),Me(h,we,He,Le),Me(h,He,Se,Le),Me(15970962,[k*.076,.323,.313],[k*.198,.283,.292],[k*.171,.464,.241]);for(let Je=0;Je<32;Je++){let xt=k*(.098+.07*m()),Ft=.13+.06*m();Me(p,[xt,Ft,.375],[xt,Ft-.049,.341],[xt+.086*k,Ft-.088,.235])}}let V=k*(a?.198:.121),Z=a?.203:.218,oe=a?.408:.399;F(u,V,Z,oe,.03,.032,.032),F(16034361,V,Z-.002,oe+.012,.026,.024,.025),F(1117974,V,Z+.004,oe+.024,.022,.022,.019),F(16777215,V+.008*k,Z+.013,oe+.04,.008,.008,.008)}return D(N,"head",0,S+.04,T+.012),a?(F(h,0,-.242,-.07,.036,.277,.042,0,0,.24),F(u,0,-.511,-.124,.059,.155,.053)):nn([[-.862,.121,0,0],[-.72,.079,.1,.095],[-.54,.032,.155,.148],[-.3,.028,.128,.144],[-.1,.051,.077,.081],[.03,.082,0,0]],(k,V,Z)=>new We(h).lerp(new We(p),1-Dn.smoothstep(k,.215,.29))),D(N,"tail",0,S+(a?.089:.015),a?-.714:-T-.15),N}function An(a,l,h,u,p,S){let T=l===21,b=a.userData.gait;b||(b=a.userData.gait={heading:h*2.4+u,phase:h+u,life:0,pace:0,turn:0,delay:1.8+Ut(J(u)),rest:!1});let A=b;A.life+=S,A.life>A.delay&&(A.life=0,A.rest=!A.rest,A.delay=A.rest?T?3.25:1.62:T?4.35:3.27,A.turn=.57*J(h+u+p*78e-5));let D=mt(h-a.position.x,u-a.position.z)>1.67?Math.atan2(h-a.position.x,u-a.position.z):A.heading+A.turn,G=(Je,xt)=>mt(Je,xt)<Ne-.18&&ue(Je,xt)<-.57&&ze.every(([Ft,$t,bn],Si)=>Si===a.userData.index||![0,1,8,9,13,17,24,26,34,35,36,37].includes(Ft)||mt(Je-$t,xt-bn)>ai[Ft]+.25),k=Je=>G(a.position.x+.52*J(Je),a.position.z+.52*fe(Je));k(A.heading)?A.blocked=null:(A.blocked||(A.blocked=A.heading+(k(A.heading+1.4)?1.66:-1.92)),D=A.blocked);let V=Math.atan2(J(D-A.heading),fe(D-A.heading));A.heading+=Et(V,-S*2.3,S*2.3);let Z=A.rest||Ut(V)>1.25?0:T?.38:.64;A.pace+=(Z-A.pace)*St(1,S*6);let oe=A.pace*S,Se=a.position.x+oe*J(A.heading),we=a.position.z+oe*fe(A.heading),Le=G(Se,we);Le&&(a.position.x=Se,a.position.z=we,A.phase+=oe*(T?7:15.2));let He=St(1,A.pace*2)*(Le?1:0);a.position.y=Ke(a.position.x,a.position.z)+.012+He*.019*fe(A.phase*2),a.rotation.y=A.heading;for(let Je of a.children){if(Je.name==="foot"){Je.rotation.x=.54*He*J(A.phase+Math.sign(Je.position.x)*et/2);continue}if(Je.name.startsWith("leg")){let[xt,Ft]=Je.name.slice(3).split(":").map(Number),$t=A.phase+(xt*Ft>0?et:0)+Ft*(T?.62:.23);Je.rotation.x=(T?.35:.48)*J($t)*He,Je.children[0].rotation.x=Ft*.56*ot(0,fe($t))*He,Je.position.y=(T?.72:.532)+.038*ot(0,fe($t))*He}else if(Je.name==="tail"){if(l===27){Je.rotation.z=.62*J(p*.013);continue}Je.rotation.y=J(p*.0045+h)*.39,Je.rotation.z=T?.44*J(p*.0032+u):0,Je.rotation.x=T?0:-.19+.115*J(p*.005)}else if(Je.name==="head"){let xt=p-(a.userData.greet??-5e3)<730?-.12:A.rest?J(et*A.life/A.delay)**.6:0;l===30&&xt>0&&(xt*=.67+.54*J(p*.016)),Je.rotation.x=xt*(T?1.47:1.17)+.06*J(p*.0041+h)+.045*He*J(A.phase*2),Je.rotation.y=.16*J(p*.002+u)+Et(V,-.27,.27)}}}let pt=new Map([[18,"\u6839"],[38,"\u68F5"],[39,"\u4E2A"],[28,"\u675F"],[29,"\u6735"]]);function Ji(a=0,l=0,h=0,u=3,p=1){let S=p*[0,.37,.68,1][u];for(let T=0;T<u*4+2;T++){let b=2.4*T,A=T/14,N=(.28-.19*A)*S,D=(.106+.365*A)*S,G=T<5?4227390:T<9?7778112:12638825,k=(V,Z)=>{let oe=N*(V+.36*J(et*V))+.029*S-Z*Z*.043*S,Se=Z*(.025+.103*J(2.37*V))*S;return[a+oe*J(b)+Se*fe(b),l+V*D+S*(.026*Z*Z-.063*Z*Z*V*V*V+.009*J(Z*8+T)*V),h+oe*fe(b)-Se*J(b)]};for(let V=0;V<4;V++){let Z=V/4,oe=Z+.25;for(let Le=-2;Le<2;Le++){let He=k(Z,Le/2),Je=k(oe,Le/2),xt=k(oe,(Le+1)/2),Ft=k(Z,(Le+1)/2),$t=V===0?14476708:V===1?11061353:G;Me($t,He,Je,xt),Me($t,xt,Ft,He)}let Se=(Le,He)=>{let Je=k(Le,He);return Je[1]+=.004*S,Je},we=.19*(1-Z);Me(14872492,Se(Z,-we),Se(Z,we),Se(oe,0))}}u===3&&re(ce,14281364,a,l+.29*S,h,.108*S,.167*S,.105*S)}function _n(a=0,l=0,h=0,u=3,p=1){for(let b=0;b<u*4;b++){let A=b*2.4,N=(.09+.13*(b%3)/2)*p;for(let D=-1;D<=1;D++)ms(a+J(A)*N,l+.037,h+fe(A)*N,A+D*.78,.103*p,.056*p,.058,2910001,5411385);re(ie,5801012,a+J(A)*N/2,l+.023,h+fe(A)*N/2,.009,N+.01,.009,0,A,1.42)}if(u===1)return;let S=(u===2?.076:.216)*p,T=(b,A)=>{let N=b*et/24,D=et*A/10,G=J(D)*fe(N),k=J(D)*J(N),V=fe(D);return[a+S*1.13*G,l+S*(1+.97*V-.21*G),h+S*k]};for(let b=0;b<10;b++)for(let A=0;A<48;A++){let N=A%6===0||A%6===1&&b%3!==0?1393963:A%6===2?3634491:7513149,D=T(A,b),G=T(A+1,b),k=T(A+1,b+1),V=T(A,b+1);b&&Me(N,D,G,k),b<9&&Me(N,D,k,V)}re(ie,8491578,a+.018,l+2*S+.016,h,.014,.089,.014,-.58)}function Wr(a,l,h,u,p){let S=.9+m()*.12;if(a===38)return Ji(l,h,u,p,S);if(a===39)return _n(l,h,u,p,S);let T=a===29;if(p===1){for(let A=0;A<5;A++)ms(l,h,u,A*2.4,.105,.045,.118,4686643,10208578);return}let b=T?1:6;for(let A=0;A<b;A++){let N=A*2.4,D=.093*Math.sqrt(A),G=l+D*J(N),k=u+D*fe(N),V=(T?1.37:.77)*S*(.94+.15*m())*(p===3?1:.48);re(ie,6849833,G,h+V/2-.025,k,T?.021:.009,V+.05,T?.021:.009);for(let Z=0;Z<6;Z++)ms(G,h+V*(.13+.119*Z),k,N+Z*2.4,T?.232:.129,T?.099:.046,.084,3238450,7906619);if(p===2){re(ce,9221954,G,h+V,k,.052,.069,.052);continue}if(T){let Z=.3+m()*.25,oe=(Se,we)=>[G+we*J(Se),h+V+we*fe(Se)*fe(Z),k-we*fe(Se)*J(Z)];for(let Se=0;Se<29;Se++){let we=Se*2.4,Le=oe(we,.067),He=oe(we-.183,.16),Je=oe(we,.2+.052*m()),xt=oe(we+.183,.16);Me(16755200,Le,He,xt),Me(Se%2?16765706:16772424,He,Je,xt)}F(13007381,G,h+V,k,.129,.129,.056,0,0,-Z),F(5515544,G,h+V+.018,k+.037,.106,.106,.052,0,0,-Z);for(let Se=0;Se<22;Se++){let we=oe(Se*2.4,.018*Math.sqrt(Se));re(ce,11301691,we[0],we[1]+.032,we[2]+.077,.009,.009,.009)}}else for(let Z=0;Z<10;Z++){let oe=Z*2.4,Se=.065-Z*.006,we=G+Se*J(oe),Le=k+Se*fe(oe),He=h+V-.13+.015*Z;Me(9282861,[G,He-.05,k],[G+.013,He-.05,k],[we,He,Le]);for(let Je=0;Je<4;Je++)ms(we,He,Le,oe+Je*et/2,.046,.028,.024,16760576,16772408)}}}function xi(a=0,l=-5,h=0,u=0,p=18){let S=fe(u*et/2),T=J(u*et/2),b=Ke(l,h),A=(D,G)=>[l+S*D+T*G,h-T*D+S*G];function N(D,G){let[k,V]=A(D,G),Z=.5+.5*fe(G*3*et),oe=.009*J(k*34)*fe(V*23)+.006*J(V*51+k*17);return Ke(k,V)-b+.055+.107*Z+oe}for(let D=0;D<36;D++)for(let G=0;G<28;G++){let Je=function(xt,Ft){let $t=[xt[0],xt[1]-.32,xt[2]],bn=[Ft[0],Ft[1]-.32,Ft[2]];Me(6305570,xt,Ft,$t),Me(6305570,Ft,$t,bn)},k=G/14-1,V=D/18-1,Z=(xt,Ft)=>[xt,N(xt,Ft),Ft],oe=Z(k,V),Se=Z(k+1/14,V),we=Z(k+1/14,V+1/18),Le=Z(k,V+1/18),He=new We(9458992).multiplyScalar(.77+.18*fe((V+1/36)*3*et)+.24*m());Me(He,oe,Le,Se),Me(He,Se,Le,we),G||Je(oe,Le),D||Je(oe,Se),G===27&&Je(Se,we),D===35&&Je(we,Le)}for(let D=0;D<115;D++){let G=m()*1.94-.97,k=m()*1.94-.97,V=N(G,k),Z=.008+.024*m();Me(C([6503209,11897169,11826238]),[G-Z,V,k],[G,V+.019,k+Z],[G+1.4*Z,V,k-.013])}if(a)for(let D=-1;D<=1;D++)for(let G=-1;G<=1;G++){let k=D*.64,V=G*2/3,Z=N(k,V),oe=.65+.13*a;if(p!==18){Wr(p,k,Z,V,a);continue}a===3&&F(16089894,k,Z+.018,V,.104,.127,.1);for(let Se=0;Se<a*3;Se++){let we=Se*2.4,Le=.078*a*oe;if(re(ce,Se%2?4818732:8106038,k+.44*Le*J(we),Z+Le*.78,V+.44*Le*fe(we),.043,Le,.035,0,we,.49),a>1)for(let He of[-1,1])re(ce,6724913,k+.7*Le*J(we),Z+Le*1.26,V+.7*Le*fe(we),.029,Le*.47,.024,.54*He,we,.75)}}}function Ii(a,l){let h=_;return _=1+Math.floor(Ut(a[1]*1795+a[2]*619)),xi(l,a[1],a[2],a[3],a[5]),_=h,he(null).geometry}function Rt(a,l){let h=1.42,u=[a,l,$r];for(let[p,S,T,b]of ze)if(p===17)for(let[A,N]of[[2,0],[-2,0],[0,2],[0,-2],[2,2],[2,-2],[-2,2],[-2,-2]]){let D=mt(a-S-A,l-T-N);D<h&&(h=D,u=[S+A,T+N,b])}return u}function vn(){let a=[10132368,8883593,10856088,9868426,12301729],l=u=>.44+1.03*fe(et*u/5.84);for(let u=-14;u<=14;u++){let p=u*.2,S=Math.atan(-.55*J(et*p/5.84)),T=l(p);j(C(a),p,T-.12,0,.222/fe(S),.24,1.69,S);for(let b of[-1,1]){let A=b*.824;j(7436917,p,T-.22,A,.23/fe(S),.11,.13,S),j(11908517,p,T+.08,A,.224/fe(S),.14,.148,S),j(13092013,p,T+.57,A,.229/fe(S),.112,.126,S),u%4===0||Ut(u)===14?(j(10133394,p,T+.35,A,.159,.78,.169),j(13683121,p,T+.71,A,.204,.085,.212),F(11974309,p,T+.826,A,.092,.112,.092)):u%2===0&&j(11843237,p,T+.32,A,.09,.41,.09)}}function h(u,p,S,T,b){Me(u,p,S,T),Me(u,p,T,b)}for(let u=0;u<32;u++){let p=(u-16)*.181,S=p+.181,T=b=>1.035-.217*b*b;for(let b of[-1,1]){let A=b*.834,N=(k,V)=>[k,V,A];h(7239541,N(p,l(p)-.16),N(S,l(S)-.16),N(S,T(S)),N(p,T(p)));let D=(p+S)/2,G=Math.atan(-.434*D);j(C(a),D,T(D)+.074,A,.179/fe(G),.193,.124,G)}h(5463642,[p,T(p),-.84],[S,T(S),-.84],[S,T(S),.84],[p,T(p),.84])}}function ri(){for(let u=0;u<3;u++)j(u===2?11971734:8881787,0,u*.17-.07,0,4.28-u*.26,.32,4.28-u*.26);for(let u=0;u<3;u++){let p=1.67-u*.292,S=.4+u*2.28,T=1.62,b=p+.79;j(15324069,0,S+.85,0,p*1.7,T,p*1.7);for(let A=0;A<4;A++){let N=A*et/2,D=(V,Z,oe,Se,we,Le,He)=>j(V,Z*fe(N)+Se*J(N),S+oe,Se*fe(N)-Z*J(N),we,Le,He,0,N);for(let V=-1;V<=1;V++){let Z=V*.56*p;D(8663075,Z,.839,p*.86,p*.45,1.24,.104),D(16760678,Z,.96,p*.871,p*.372,.81,.117);for(let oe=-2;oe<=2;oe++)D(ut,Z+oe*p*.075,.953,p*.927,.028,.84,.042);for(let oe of[.72,1.14])D(8663075,Z,oe,p*.931,.414*p,.038,.039)}for(let V of[-1,-.36,.36,1]){D(8663075,V*p,.86,p,.135,1.72,.135);for(let Z of[.14,1.53])D(13870165,V*p,Z,p,.191,.116,.196);D(8663075,V*p,1.58,p,.26,.128,.614)}for(let V of[1.56,1.684])D(V>1.6?13870165:8663075,0,V,p,2.4*p,.116,.31);if(u){for(let V of[.18,.52])D(8663075,0,V,p*1.19,2.4*p,.088,.094);for(let V=-6;V<=6;V++)D(8663075,V*.198*p,.34,p*1.19,.047,.51,.06)}let G=Y.length/3,k=(V,Z)=>{let oe=b*(1-Z*(u===2?1:.57)),Se=V*oe;return[Se*fe(N)+oe*J(N),S+1.76+(.27*Z+.74*Z*Z)*(u===2?1.6:1)+.46*V**6*(1-Z),oe*fe(N)-Se*J(N)]};for(let V=-15;V<15;V++){let Z=V/15;for(let oe=0;oe<6;oe++){let Se=k(Z,oe/6),we=k(Z+1/15,oe/6),Le=k(Z+1/15,(oe+1)/6),He=k(Z,(oe+1)/6),Je=V%2?3163986:4217184;Me(Je,Se,we,Le),Me(Je,Se,Le,He),V===-15&&gn(new X(...Se),new X(...He),.083,.083),oe||(D(3425610,Z*b,Se[1]-S-.06,b,.18,.148,.136),D(13870165,Z*b,Se[1]-S-.15,b,.171,.034,.123))}}qr.push([G,Y.length/3]),Hr(b*(J(N)+fe(N))*.87,S+1.48,b*(fe(N)-J(N))*.87)}}for(let u=0;u<7;u++)F(13870165,0,8.22+u*.13,0,.21-u*.022,.12,.21-u*.022);re(q,13870165,0,9.25,0,.077,.73,.077)}function Yt(){for(let a=0;a<12;a++){let l=a*2.4,h=.12*Math.sqrt(a)*fe(l),u=.12*Math.sqrt(a)*J(l),p=.45+m()*.45;for(let S=0;S<4;S++)F(4355910,h,p*.33,u,.038,p*.39,.021,.38,S*1.57);re(ie,6459988,h,p/2,u,.012,p,.012);for(let S=0;S<5;S++){let T=S*1.257;F(a%3?9594057:12820456,h+.068*J(T),p,u+.068*fe(T),.055,.032,.095,0,T,.34),F(14068719,h+.034*J(T),p+.059,u+.034*fe(T),.032,.098,.046,.31,T)}F(16768397,h,p+.08,u,.029,.061,.029)}}function hn(){for(let a=0;a<16;a++){let l=a*2.4,h=.112*Math.sqrt(a),u=h*fe(l),p=h*J(l);for(let S=0;S<12;S++){let T=m()*6.28,b=(.22+m()*.37)*(1-h),A=.12+m()*.27,N=(D,G)=>[u+fe(T)*D*D*A+J(T)*G,b*(1.52*D-.64*D*D),p+J(T)*D*D*A-fe(T)*G];for(let D=0;D<4;D++){let G=N(D/4,-.023),k=N(D/4,.023),V=N((D+1)/4,D===3?0:.019),Z=N((D+1)/4,D===3?0:-.019),oe=[3562801,5408064,7710785,11716961][D];Me(oe,G,k,V),Me(oe,G,V,Z)}}}}let ti=[3,4,5,19,20,25],ps=[...ti,9,26,34],nu=[15637667,4424020,8957513,4360832,14132804,11373778,12077101],yd={};function io(a){return yd[a]??={size:1,kind:a===4?1:0,hue:a===4?1:0,dense:1}}function X0(a){let l=new We(nu[a.hue]);re(q,6176046,0,2.03,0,.143,4.48,.143);for(let h=0;h<11;h++){let u=h/11,p=.85+3.14*u;for(let S=0;S<8;S++){let T=S*.7854+h*2.4,b=(1.31-u*1.09)*(.78+.31*m()),A=J(T),N=fe(T),D=new X(0,p,0),G=new X(N*b,p-.31*b,A*b);gn(D,G,.036,.008);for(let k=0;k<11;k++)for(let V of[-1,1]){let Z=.08+.084*k,oe=(.1+.19*(1-Z))*b*V,Se=N*b*Z,we=A*b*Z,Le=p-b*Z*.31+.07*J(Z*5);for(let He=0;He<5*a.dense;He++){let Je=He/(5*a.dense),xt=N*.26-A*oe,Ft=A*.26+N*oe,$t=Se+Je*xt,bn=Le-.13*Je,Si=we+Je*Ft,Xl=.08+.085*m(),ql=l.clone().multiplyScalar(.55+u*.35+Z*.31+m()*.51),Gu=Y.length/3;Me(ql,[$t-A*.051,bn,Si+N*.051],[$t+A*.051,bn,Si-N*.051],[$t+N*Xl-A*oe*.33,bn-.12+m()*.09,Si+A*Xl+N*oe*.33]),Yn(Gu,$t,bn,Si,G,!0)}}}}}function q0(a,l){K={pivot:[],twig:[]};let h=_;_=12341+l*379,a.kind===2?X0(a):Bt(0,-.16,0,1,a.kind===0?1:2,!1,a),_=h;let u=he(null).geometry;for(let p of["pivot","twig"]){let S=new Float32Array(u.attributes.position.count*4);K[p].forEach((T,b)=>S[b]=T),u.setAttribute(p,new Ln(S,4))}return K=null,u}let Xr=new Map;function iu(a){let[l,h,u,p,S]=a;if(l!==3&&l!==4)return Zr[l].geometry;let T=S||{kind:l===3?0:1,hue:l===3?0:1,dense:1},b=Math.floor(Ut(J(h*412+u*107))*3),A=[T.kind,T.hue,T.dense,b].join();return Xr.has(A)||Xr.set(A,q0(T,b)),Xr.get(A)}function Md(){if(Xr.size<=9)return;let a=new Set(sn.children.map(l=>l.geometry));vt&&a.add(vt.geometry);for(let[l,h]of Xr)a.has(h)||(h.dispose(),Xr.delete(l))}let Sd=new Qs({vertexColors:!0,transparent:!0,opacity:.82,side:mn,depthWrite:!1}),yl={value:new X(999,999,0)},su=de.clone(),Ml=de.clone(),bd=new Ga({depthPacking:Jf,side:mn}),ru={value:1},au={value:new Ht(999,999,999,0)};function Y0(a){Object.assign(a.uniforms,{tick:H,gust:Tl,puff:Re,brush:au,buds:ru}),a.vertexShader=`uniform float tick,gust,buds;
 uniform vec4 brush,puff;
 attribute vec4 pivot,twig;
 mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 `+a.vertexShader.replace("#include <begin_vertex>",`
 vec3 transformed=position;
 if(pivot.w>0.){
 vec3 anchor=(modelMatrix*vec4(twig.xyz,1.)).xyz;
 vec3 d=anchor-brush.xyz;
 float touch=brush.w*exp(-1.65*dot(d,d));
 float wave=dot(anchor.xz,vec2(.87,.48))+.36*anchor.y-tick*1.91;
 float sway=gust*(.064*sin(wave)+.027*sin(wave*1.7))+.18*touch*sin(9.*tick+anchor.z);
 sway+=.39*length(puff.zw)*exp(-.061*dot(anchor.xz-puff.xy,anchor.xz-puff.xy))*sin(tick*6.);
 vec3 arm=pivot.xyz-twig.xyz;
 arm.xy=turn(sway)*arm.xy;
 arm.yz=turn(.57*sway)*arm.yz;
 float grow=mix(smoothstep(pivot.w*.78,pivot.w*.78+.21,buds),1.,twig.w);
 vec3 leaf=(position-pivot.xyz)*grow;
 float f=sin(tick*(4.+pivot.w*1.4)+pivot.w*64.+wave);
 leaf.yz=turn((.15*gust+.51*touch)*f)*leaf.yz;
 leaf.xz=turn(sway)*leaf.xz;
 transformed=twig.xyz+arm+leaf;
 }
 `)}Ml.onBeforeCompile=bd.onBeforeCompile=Y0,su.onBeforeCompile=a=>{a.uniforms.tick=H,a.uniforms.gust=Tl,a.uniforms.pointer=yl,a.vertexShader=`uniform float tick;uniform float gust;uniform vec3 pointer;
`+a.vertexShader.replace("#include <begin_vertex>",`
 vec3 transformed=position;
 vec2 d=modelMatrix[3].xz-pointer.xy;
 float phase=tick*1.8+modelMatrix[3].x+modelMatrix[3].z*.7;
 float tilt=.067*gust*sin(phase)+pointer.z*exp(-dot(d,d)*2.2)*.15*sin(phase*3.3);
 transformed.xy=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*position.xy;
 `)};let qr=[],ou=de.clone();ou.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
 float lampRed=smoothstep(.46,.71,diffuseColor.r)*step(diffuseColor.g,.13);
 outgoingLight+=lampRed*vec3(1.42,.19,.024)*twi;
 #include <opaque_fragment>`)};let lu=de.clone();lu.onBeforeCompile=a=>{a.vertexShader=`attribute float roofMask;varying float isTile;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
isTile=roofMask;`);let l=Mt.lights_fragment_begin.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",`$&
 directLight.color *= (1. - isTile);`);a.fragmentShader=`varying float isTile;
`+a.fragmentShader.replace("#include <lights_fragment_begin>",l).replace("#include <opaque_fragment>",`
 // Preserve the cold ceramic response in deep twilight.
 if(isTile>.5)outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.092,.138,.229)*(.46+.54*abs((vec4(normal,0.)*viewMatrix).y)),smoothstep(.36,1.,twi));
 float glass=step(.97,diffuseColor.r)*step(.47,diffuseColor.g)*(1.-step(.24,diffuseColor.b));
 outgoingLight+=glass*vec3(1.7,.68,.145)*smoothstep(.08,.89,twi)*(1.-isTile);
 #include <opaque_fragment>`)};function cu(a){let l=Q("styleBox"),h=[3,4].includes(a);if(l.hidden=!ps.includes(a),l.hidden)return;let u=fn>=0?ze[fn][4]||{size:1,kind:a===4?1:0,hue:a===4?1:0,dense:1}:io(a);Q("styleTitle").textContent=(fn>=0?"\u8C03\u6574 \xB7 ":"\u653E\u7F6E \xB7 ")+vi[a],Q("treeOptions").hidden=!h,Q("objSize").value=u.size,Q("sizeRead").textContent=Math.round(u.size*100)+"%",Q("fullness").value=u.dense;for(let p of Q("kinds").children)p.classList.toggle("active",+p.dataset.value===u.kind);for(let p of Q("swatches").children)p.classList.toggle("active",+p.dataset.value===u.hue)}function Sl(a,l){let h=fn>=0?ze[fn][0]:_e,u=fn,p={...u<0?io(h):ze[u][4]||{size:1,kind:h===4?1:0,hue:h===4?1:0,dense:1},[a]:l};if(u>=0){let S=ze[u].slice();S[4]=p,rn(),ze[u]=S,ji(ze),Tu(u)}else yd[h]=p,vt&&((h===3||h===4)&&(vt.geometry=iu([h,0,0,0,p])),vt.scale.setScalar(p.size));cu(h),Md()}function Z0(){for(let[a,l]of nu.entries()){let h=document.createElement("button");h.dataset.value=a,h.style.background="#"+l.toString(16).padStart(6,"0"),h.title=["\u6843\u7C89","\u677E\u7EFF","\u5AE9\u7EFF","\u9752\u78A7","\u91D1\u9EC4","\u85E4\u7D2B","\u67AB\u7EA2"][a],h.onclick=()=>Sl("hue",a),Q("swatches").append(h)}for(let[a,l]of["\u82B1\u6811","\u4E91\u677E","\u5782\u6749"].entries()){let h=document.createElement("button");h.dataset.value=a,h.textContent=l,h.onclick=()=>Sl("kind",a),Q("kinds").append(h)}Q("objSize").oninput=a=>{let l=+a.target.value;Q("sizeRead").textContent=Math.round(l*100)+"%",fn>=0?sn.children.find(h=>h.userData.index===fn)?.scale.setScalar(l):vt&&vt.scale.setScalar(l)},Q("objSize").onchange=a=>Sl("size",+a.target.value),Q("fullness").onchange=a=>Sl("dense",+a.target.value)}function J0(a=!1){a&&qn(0,.36,0,.66,.54,4355396,240);for(let l=0;l<85;l++){let h=l*2.4,u=m()-.5,p=m()-.5;a?F(l%2?7377720:5538882,u,.59+m()*.24,p,.095,.053,.146,.45,h):Me(l%2?11123543:6591036,[u,.02,p],[u+.06,0,p+.03],[u+.15*fe(h),.23+m()*.32,p+.13*J(h)])}}function K0(){let a=[5792620,7437696,9344397,10725531];function l(h,u,p,S,T,b){let A;for(let N=0;N<=26;N++){let D=N/26,G=[];for(let k=0;k<=24;k++){let V=k*et/12,Z=.15*J(5*V+b+D*2)+.082*J(9*V+b+D*3)+.09*fe(4*V-D*10),oe=S*(1-.37*D+Z+.093*J(D*23+b))*Math.sqrt(ot(0,1-D**8));if(G.push([h+oe*fe(V)+T*D+.073*J(D*7+b),-.21+p*D+.048*J(4*V+b)*(1-D),u+oe*.81*J(V)+.14*J(5*D+b)]),N&&k){let Se=new We(a[Et(Math.floor(1.32+D*1.3+Z*3+.5*J(N*.59)),0,3)]).multiplyScalar(.79+m()*.25);Me(Se,A[k-1],G[k-1],G[k]),Me(Se,A[k-1],G[k],A[k])}}A=G}}l(-.49,0,2.99,.51,.26,1),l(.47,-.27,2.05,.38,.26,2),l(-1,.31,1.34,.32,.19,4),l(.82,.43,1.11,.29,-.04,0),l(.06,.48,.7,.43,-.17,3);for(let h=0;h<8;h++){let u=h/7;ae(-.36+u*.99,1.52+.32*J(u*et),-.1,.29,.21,.245,a[h%3])}for(let h=0;h<19;h++){let u=h*2.4,p=1.04*fe(u),S=.7*J(u),T=.145+.22*m();ae(p,.06,S,T,T*.87,T*.86,C(a));for(let b=0;b<9;b++)Xe(C([6649145,7374390,4678455]),p+.15*fe(b),.084+T*.73,S+.15*J(b),.1,.055,.093)}for(let h=0;h<5;h++){let u=-.92+h*.065;for(let p=0;p<15;p++)Xe(C([5866046,7902523]),u+.049*J(p),1.08-p*.045,.49+.035*J(p*.8),.047,.058,.04)}}let Yr=a=>a===31||a===32||a===33,Td=(a,l,h)=>Ie(l,h)>ai[a]+.15&&Ue(l,h)>0;function ms(a,l,h,u,p,S,T,b,A=b){let N=(oe,Se,we=0)=>[a+J(u)*oe+fe(u)*we,l+Se,h+fe(u)*oe-J(u)*we],D=N(0,0),G=N(p*.56,T*.37,S),k=N(p,T),V=N(p*.56,T*.37,-S),Z=N(p*.54,T*.46+S*.36);Me(b,D,G,Z),Me(b,D,Z,V),Me(A,Z,G,k),Me(A,V,Z,k)}function wd(){for(let a=0;a<10;a++){let l=a*2.4,h=.28*Math.sqrt(a/10),u=h*J(l),p=h*fe(l),S=.66+.4*m();re(ie,7836714,u,S/2-.04,p,.009,S+.08,.009);for(let T=0;T<4;T++)ms(u,.15+T*.102,p,l+T*2.4,.15,.055,.1,3633724,9285426);re(ie,8953126,u,S+.074,p,.006,.15,.006);for(let T=0;T<9;T++){let b=T*2.4,A=.08-T*.006,N=u+A*J(b),D=p+A*fe(b),G=S+T*.018;re(ie,9742377,(u+N)/2,G-.025,(p+D)/2,.004,mt(A,.05),.004,0,b,Math.atan2(A,.05));for(let k=0;k<4;k++)ms(N,G,D,b+k*et/2,.042,.026,.017,T%2?16760320:16768009,16772948)}}}function Ad(){let a=1.32+.42*m();re(ie,6521122,0,a/2-.05,0,.026,a+.1,.026);for(let h=0;h<7;h++)ms(0,.23+h*.145,0,h*2.4,.28,.109,.08,3302450,8101161);let l=.25+m()*.36;for(let h=0;h<31;h++){let u=h*2.4,p=.23+.065*m(),S=(D,G)=>[J(u)*D+fe(u)*G,a+(fe(u)*D-J(u)*G)*fe(l),-(fe(u)*D-J(u)*G)*J(l)],T=S(.09,0),b=S(.206,.038),A=S(p,0),N=S(.206,-.038);Me(h%2?16754953:16761867,T,b,N),Me(h%2?16761354:16770629,b,A,N)}F(12215313,0,a,0,.157,.157,.069,0,0,-l),F(5646616,0,a+.04*J(l),.04*fe(l),.13,.13,.063,0,0,-l);for(let h=0;h<39;h++){let u=.017*Math.sqrt(h),p=u*fe(2.4*h);re(ce,11495720,u*J(2.4*h),a+p*fe(l)+.093*J(l),.093*fe(l)-p*J(l),.009,.009,.009)}}function Ed(){Rd(!1)}function Cd(){Rd(!0)}function Rd(a){let l=a?.055:.48+m()*.25,h=C(a?[[9857757,16774911],[6443467,14143231],[15715578,16777215]]:[[15817859,16771021],[15632033,16774125],[14239088,16760526]]),u=a?3:4;for(let p=0;p<u;p++){let S=p*2*et/u+m()*.48,T=J(S)*.205,b=fe(S)*.205,A=a?.039+p*.006:.055+m()*.23,N=.125+m()*.075;a||re(ie,5276466,T,A/2,b,.009,A,.009);let D=G=>[T+J(G)*N,A+(a?.002:.04+.013*J(4*G)),b+fe(G)*N];for(let G=0;G<(a?18:20);G++){let k=G*et/10+S;Me(G%3===0?5542993:a?2585685:4231001,[T,A,b],D(k),D(k+et/10))}}a||re(ie,6854980,0,l/2,0,.012,l,.012);for(let p=0;p<3;p++){let S=(a?13:9)-p;for(let T=0;T<S;T++){let b=T*2*et/S+p*.34;ms(0,l,0,b,(a?.155:.183)-p*.045,a?.034:.065,(a?.045:.095)+p*.039+m()*.023,h[1],h[0])}}re(ie,16758309,0,l+.049,0,.047,.061,.047),!a&&m()>.42&&(re(ie,6521145,.19,l*.36,-.08,.007,l*.72,.007),F(h[0],.19,l*.72,-.08,.047,.097,.047))}function $0(){let a=new In;F(16768938,0,.323,0,.194,.19,.27);for(let h of[-1,1]){F(12806955,h*.15,.354,-.037,.065,.135,.193,0,0,-.27);for(let u=0;u<4;u++)F(15903828,h*.199,.302+u*.026,-.08,.018,.022,.106,0,0,.39);F(3421485,.04*h,.46,-.246,.063,.166,.055,0,0,-.74)}he(a);for(let h of[-1,1]){re(ie,15307047,0,-.086,0,.016,.177,.016);for(let p=-1;p<=1;p++)F(16758060,p*.023,-.17,.026,.013,.014,.062,0,p*.51);let u=he(a);u.name="foot",u.position.set(h*.073,.18,0)}F(16772541,0,.102,.061,.123,.164,.12,0,0,.62),F(16772551,0,.21,.138,.118,.123,.119);for(let h=-1;h<=1;h++)F(14493209,0,.336-Ut(h)*.02,.124+h*.052,.033,.059,.043);for(let h of[-1,1])F(2496274,h*.091,.226,.207,.023,.026,.022),F(16777215,h*.104,.235,.219,.008,.008,.008);F(12984088,0,.128,.23,.036,.056,.026),re(q,16751638,0,.195,.277,.055,.119,.046,0,0,et/2);let l=he(a);return l.name="head",l.position.set(0,.36,.114),a}function Pd(){let a=.045+.095*m(),l=.26+.087*m(),h=m()*et*2,u=C([4491352,4818005,6396231,3505492]);re(ie,6324802,0,a*.5,0,.009,a,.009);let p=(S,T)=>[J(S)*l*T,a+T*T*(.045+.017*J(5*S+h)+.013*fe(3*S))+.036*T*fe(S+h),fe(S)*l*T];for(let S=0;S<48;S++){let T=S*et/24,b=T+et/24;if(Me(u,[0,a,0],p(T,1),p(b,1)),S%4===0){let A=p(T,.94);A[1]+=.006;let N=p(T-.055,.64);N[1]+=.025,Me(10405237,[0,a+.008,0],N,A)}}F(11000527,.064,a+.012,.054,.026,.017,.025)}function j0(){let a=_;_=729;for(let[l,h,u,p]of[[-.78,.02,3,.77],[.58,-.12,5,.84],[.03,.51,2,.58],[1.18,.28,2,.43]])for(let S=0;S<u;S++){let T=p*(1-S*.075),b=.04+S*.255,A=l+.09*J(S*4+l);if(ae(A,b,h,T,.225,T*.76,[4806493,7569796,5466218,8884620,8821144][S]),S===u-1){for(let N=0;N<9;N++)Xe(N%2?7836992:5270837,A+T*.55*fe(N*.64),b+.166,h+.34*T*J(N*.64),.14,.065,.134);for(let N=0;N<17;N++)ms(A,b+.17,h,N*2.4,.12+m()*.18,.038,.12+m()*.23,4745271,9743936)}}for(let l=0;l<14;l++)ae(1.37*fe(l*2.4),.05,.78*J(l*2.4),.14+m()*.19,.14,.21,6779508);_=a}function Q0(){j(6448481,0,-.09,0,5.37,.68,3.13),j(13155747,0,.28,0,5.5,.12,3.23),j(16115400,0,1.32,-.23,5.02,1.98,2.18);for(let a=0;a<4;a++)j(Xt,0,.29-.085*a,1.66+.138*a,1.59+.063*a,.113,.19);for(let a=-2;a<=2;a++){let l=a*.983;for(let h of[-1,1]){let u=a===0&&h===1,p=u?1.23:1.46,S=h===1?.89:-1.35,T=u?1.76:1.12;j(ut,l,p,S,.89,T,.098),j(u?9649702:16036962,l,p,S+h*.06,.762,T-.151,.04);for(let b=-2;b<=2;b++)j(ut,l+b*.13,p,S+h*.09,b===0?.053:.023,T-.085,.043);for(let b of[-.36,-.23,.23,.36])j(ut,l,p+b*T,S+h*.107,.8,.031,.036)}}for(let a of[-1,1]){for(let l of[.57,1.61,2.51])j(7419166,a*l,1.39,1.29,.114,2.16,.128),j(Xt,a*l,.45,1.29,.197,.24,.197),j(10108969,a*l,2.31,1.29,.29,.18,.29);for(let l=0;l<10;l++)j(ut,a*(.83+.164*l),.573,1.32,.043,.42,.055);j(9124135,a*1.58,.796,1.32,1.79,.077,.098),j(6961189,a*.203,1.21,1.017,.38,1.69,.071);for(let l of[.77,1.58])j(10242345,a*.203,l,1.057,.311,.647,.035),j(8138783,a*.203,l,1.08,.241,.561,.023);F(15580515,a*.094,1.176,1.107,.046,.05,.034),j(ut,a*2.53,1.4,-.23,.06,1.14,1.12),j(16763257,a*2.57,1.4,-.23,.04,.94,.93);for(let l=-3;l<=3;l++)j(ut,a*2.6,1.4,-.23+.136*l,.034,1,.035);Hr(1.14*a,1.937,1.553)}j(ut,0,2.38,0,5.52,.184,3.09),lr(2.52,3.02,1.93,1.28);for(let a=0;a<12;a++)j(a%2?7892065:9142902,1.81,2.96+a*.12,-.68,.39,.121,.39);j(5525319,1.81,4.36,-.68,.5,.136,.5),j(2367259,1.81,4.432,-.68,.32,.015,.32)}function eg(){j(15327947,0,.62,0,1.42,1.42,.207),j(6514790,0,-.032,0,1.42,.68,.28),j(9934217,0,.31,0,1.42,.084,.3);for(let a of[-1,1]){j(14209727,a*.71,.64,0,.132,1.48,.282),j(4609114,0,1.398,a*.114,1.425,.094,.326,0,0,a*.39);for(let l=-5;l<=5;l++)re(ie,5529701,l*.129,1.43,a*.125,.047,.333,.047,0,0,et/2+a*.39)}j(3358535,0,1.52,0,1.427,.09,.121)}function tg(){for(let a of[-1,1]){j(15985103,a*.99,.98,0,.54,2.27,.49),j(5396568,a*.99,.105,0,.6,.45,.59),j(ut,a*.68,1.08,0,.136,2.36,.64),j(9649962,a*.354,.963,-.045,.624,1.88,.11);for(let l=0;l<3;l++)for(let h=0;h<5;h++)F(14198597,a*(.14+l*.213),.24+.358*h,.023,.026,.026,.019);re(ie,15119176,a*.124,1,.073,.055,.065,.055,0,0,et/2),Hr(a*.984,1.65,.456)}j(ut,0,2.104,0,2.67,.255,.7),j(13872477,0,2.092,.382,1.02,.371,.06),j(2308665,0,2.092,.421,.946,.31,.04);for(let a=-1;a<=1;a++)j(15253098,.235*a,2.09,.451,.108,.108,.02,et/4);lr(2.28,1.65,.85,.807)}let _i=a=>a===8||a===36,vi=["\u6C11\u5C45","\u671B\u4EAD","\u6728\u6865","\u6843\u6811","\u9752\u677E","\u82B1\u4E1B","\u77F3\u5F84","\u706F\u7B3C","\u7BF1\u7B06","\u5C71\u77F3","\u79FB\u9664","\u6316\u6E56","\u56DE\u586B","\u8425\u706B","\u767D\u9E2D","\u9526\u9CA4","\u72D0\u72F8","\u5F00\u57A6","\u80E1\u841D\u535C","\u82B3\u8349","\u704C\u6728","\u9EC4\u725B","\u9009\u53D6","\u77F3\u62F1\u6865","\u4E91\u9704\u5854","\u9E22\u5C3E","\u53E0\u7FE0\u5047\u5C71","\u5C0F\u72D7","\u6CB9\u83DC\u82B1","\u5411\u65E5\u8475","\u9E21","\u8377\u82B1","\u7761\u83B2","\u8377\u53F6","\u5C42\u5CA9\u5047\u5C71","\u4E91\u6816\u5B85","\u56F4\u5899","\u95E8\u697C","\u5927\u767D\u83DC","\u897F\u74DC"],ai=[1.24,.95,1,.68,.64,.29,.26,.25,.56,.46,0,0,0,.62,.29,.22,.31,1.02,0,.26,.53,.53,0,1,2.12,.34,1.12,.36,.32,.27,.26,.47,.39,.34,1.52,2.93,.68,1.26,0,0],hu=de.clone(),uu=de.clone();await i(52,"\u8349\u6728\u840C\u53D1");let Zr=[()=>eu(),Ye,tu,()=>Bt(0,-.16,0,1,1),()=>Bt(0,-.16,0,1,2),no,se,Oe,()=>{for(let a of[-1,1])j(ut,a*.71,.3,0,.11,.91,.11);for(let a of[.29,.58])j(12419402,0,a,0,1.46,.11,.084)},te,te,()=>F(4764078,0,0,0,.92,.14,.75),()=>ae(0,0,0,.87,.29,.74,11107154),ke,$e,dt,()=>qe(!1),()=>xi(),()=>xi(3),hn,()=>J0(!0),()=>qe(!0),te,vn,ri,Yt,K0,Tt,wd,Ad,$0,Ed,Cd,Pd,j0,Q0,eg,tg,Ji,_n].map(a=>{let l=a()||he(null);if(qr.length){let h=l.geometry,u=new Float32Array(h.attributes.position.count);for(let[p,S]of qr)u.fill(1,p,S);h.setAttribute("roofMask",new Ln(u,1)),qr=[]}return l}),so={};for(let[a,l]of[[5,no],[6,se],[9,te],[28,wd],[29,Ad],[31,Ed],[32,Cd],[33,Pd]])so[a]=Array.from({length:8},()=>(l(),he(null)));let ln=9.5,Li=!1,gs=0,Id=!1,Ld=-1,Dd=["\u6625","\u590F","\u79CB","\u51AC"],ng=9e4,yi=!0,Di=.22,xs=0,Mi=0,ro={value:new Ht(1,0,0,0)};function Nd(a){ln=a.hour??(a.dusk?22:9.5),Li=!!a.playDay,yi=a.cycle!==!1,Di=Number.isFinite(a.phase)?a.phase%4:0,Mi=Math.floor(Di),xs=0}function ao(){Vu(),Q("year").textContent=(yi?"\u8F6E\u8F6C \xB7 ":"")+Dd[Mi]+" \u25BE",Array.from(Q("months").children).forEach((a,l)=>a.classList.toggle("active",yi?l===0:l===Mi+1))}function ig(){Hs(zi,"\u6625",()=>{Q("months").hidden=!Q("months").hidden},"year").title="\u56DB\u5B63\u8F6E\u8F6C\u6216\u56FA\u5B9A\u5B63\u8282",Array.from(Q("months").children).forEach((a,l)=>a.onclick=()=>{rn(),yi=!l,Di=l?l-1:Mi,xs=0,Mi=Math.floor(Di),Q("months").hidden=!0,ao(),ks()}),document.addEventListener("pointerdown",a=>{a.target.closest("#months,#year")||(Q("months").hidden=!0)}),ao()}function sg(a){gs=xs?Et((a-xs)*.001,0,.25):.033,yi&&xs&&(Di=(Di+St(a-xs,1e3)/ng)%4),xs=a;let l=Math.floor(Di);l!==Mi&&(Mi=l,ao(),oi());let h=Dn.smoothstep(Di-l,.68,1);ro.value.set(0,0,0,0).setComponent(l,1-h).setComponent((l+1)%4,h);let u=ro.value.w,p=Id?Dn.damp(xn.value,u,.75,gs):u;xn.value=p,Id=!0;let S=(1-Dn.smoothstep(p,.03,.74))*(yi&&Di<1?Dn.smoothstep(Di,0,.135):1);ru.value=S;let T=Math.round(S*8);if(T!==Ld&&(v.shadowMap.needsUpdate=!0,Ld=T,zu=""),!yt){let b=p>.66?"\u51AC\u96EA \u25BE":"\u6674\u65E5 \u25BE";Q("weather").textContent!==b&&(Q("weather").textContent=b)}}function rg(a){let l=[[.006,0,.037],[.102,.008,.139],[.183,.015,.146],[.21,.01,.119],[.188,0,.048],[.123,.003,.005],[.148,0,-.044],[.119,.007,-.103],[.063,0,-.111],[.005,0,-.029]],h=(T,b,A=0)=>[T[0]*b,T[1]+A,T[2]*b];for(let T=0;T<l.length;T++){let b=l[T],A=l[(T+1)%l.length];Me(3418425,[0,0,0],b,A),Me(a,[.015,.012,0],h(b,.88,.011),h(A,.88,.011)),Me(6373427,[.007,.018,0],h(b,.79,.015),h(b,.72,.015).map((N,D)=>D===2?N+.008:N))}for(let[T,b]of[[.16,.11],[.185,.094],[.114,-.064]])F(16774093,T,.03,b,.012,.004,.009);let u=he(null,new di({vertexColors:!0,side:mn})),p=new In,S=u.clone();return S.scale.x=-1,p.add(u,S),F(2563610,0,0,0,.013,.013,.063),he(p),p}let ag=[16757546,6872063,16775344,16744793].map(rg),Ud=Array.from({length:27},(a,l)=>{let h=ag[l%4].clone();return R.add(h),h}),_s=new Cr(new Ir(1,6,4),new di({color:16762069,side:mn}),120);_s.frustumCulled=!1,R.add(_s);let bl=[],Fd=-1;function og(a){let[l,h,u,p]=ro.value.toArray();Fd!==hr&&(Fd=hr,bl=ze.filter(([T])=>[3,5,25].includes(T)));let S=a*.001;for(let T=0;T<Ud.length;T++){let b=Ud[T];if(b.visible=!Cn&&yt!==1&&yt!==2&&yt!==4&&T<Math.round(22*l+27*h+9*u),!b.visible)continue;let A=T<14&&bl.length?bl[T%bl.length]:null,N=T*2.39996,D=3+19*(T*.618%1),G=S*(.56+.14*J(T*14))+N,k=A?A[1]:D*fe(N),V=A?A[2]:D*J(N),Z=A?1+.77*fe(T+S*.42):1.85,oe=k+Z*J(G*1.51)+.44*fe(G*3.17),Se=V+Z*fe(G)+.28*J(4*G),we=.83+.35*J(G*3)+.085*J(8*G);b.position.set(oe,ot(0,Ke(oe,Se))+we+(A?.[0]===3?.72:0),Se),b.rotation.y=Math.atan2(1.51*fe(1.51*G),-J(G)),b.rotation.x=.27*fe(G*4),b.rotation.z=.24*J(G*3);let Le=.54+.79*J(S*(32+J(T)*8)+T*27);b.children[0].rotation.z=Le,b.children[1].rotation.z=-Le,b.scale.setScalar(.72+.23*J(T*5))}if(_s.visible=l+u>.2&&Zn&&yt!==2,_s.visible){_s.material.color.set(u>l?16752180:16765921),_s.count=Math.floor((l+u)*120);for(let T=0;T<_s.count;T++){let b=T*2.4+S*.24,A=J(T*739)*19+J(b)*1.6,N=fe(T*57)*19+fe(b),D=1-(T*.618+S*.129)%1,G=(u>l?.097:.055)*St(1,D*8,(1-D)*8);pe.makeRotationFromEuler(new fi(b*5,b*7,b)).scale(le.set(G,.008,G*.56)).setPosition(A,ot(0,Ke(A,N))+D*4,N),_s.setMatrixAt(T,pe)}_s.instanceMatrix.needsUpdate=!0}}let yt=0,Zn=!0,Un=2,oo=0,Od={value:0},Tl={value:1},zM=0,fu=Float32Array.from({length:5400},()=>m()),du=new on,pu=new on,Bd=new Float32Array(1800*6),zd=new Float32Array(1800*3);du.setAttribute("position",new Ln(Bd,3)),pu.setAttribute("position",new Ln(zd,3));let mu=new Zo(du,new Rr({color:11919871,transparent:!0,opacity:.36,depthWrite:!1})),wl=new Ba(pu,new Pr({size:.083,color:16777215,transparent:!0,opacity:.91,depthWrite:!1}));wl.material.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(.16,.5,length(gl_PointCoord-.5));
#include <opaque_fragment>`)};for(let a of[mu,wl])R.add(a),a.frustumCulled=!1;let lo=-1e5,co=0,kd=-1,Jr=.74,ho=0,uo=!1;function Al(){return ln<5||ln>=19.5?4:ln<11?0:ln<14?1:ln<17?2:3}function fo(){let a=Al()===4,l=Math.floor(ln*60);Q("time").textContent=Q("periods").children[Al()].textContent+" \u25BE",Q("clock").textContent=[Math.floor(l/60),l%60].map(h=>("0"+h).slice(-2)).join(":"),Q("hours").value=l,Dp(),Q("playDay").classList.toggle("on",Li),Q("playDay").textContent=Li?"\u6682\u505C\u8F6E\u8F6C":"\u65E5\u591C\u8F6E\u8F6C",Array.from(Q("periods").children).forEach((h,u)=>h.classList.toggle("on",u===Al())),Array.from(Q("skies").children).forEach((h,u)=>h.classList.toggle("on",u===yt)),Q("orb").style.left=5+ln/24*90+"%",Q("orb").style.top=72-49*Math.max(0,fe((ln-12)*et/14))-(a?30:0)+"%",Q("orb").style.background=a?"#e3f5ff":"#fff9cd",Q("arc").style.background=a?"linear-gradient(#112344,#7684a1)":yt===4?"linear-gradient(#384c5d,#adb5b7)":ln<8||ln>16?"linear-gradient(#647e9d,#fcae75 76%,#ffdaac)":"linear-gradient(#548db5,#f0edd1)"}function lg(){let a=Q("arc"),l=Q("cloud");Q("closeSky").onclick=()=>Q("skyPanel").hidden=!0,document.addEventListener("pointerdown",b=>{b.target.closest("#skyPanel,#time,#weather,#watch,#clockKey")||(Q("skyPanel").hidden=!0)});function h(b){ln=b,Li=!1,fo()}function u(b){yt=b,co=0,gr(),oi()}Q("hours").onpointerdown=()=>rn(),Q("hours").oninput=b=>h(+b.target.value/60),Q("hours").onchange=oi,Q("playDay").onclick=()=>{rn(),Li=!Li,fo(),oi()},Array.from(Q("periods").children).forEach((b,A)=>b.onclick=()=>{rn(),h([8,12,15.5,18.12,22][A]),oi()}),Array.from(Q("skies").children).forEach((b,A)=>b.onclick=()=>{rn(),u(A)});let p=null,S;function T(b){if(!p||p.id!==b.pointerId)return;let[A,N]=g(b,a);if(!uo){h(Et((A-.05)/.9,0,.9999)*24);return}let D=A-p.x;Ut(D)>.018&&(clearTimeout(S),D*p.dir<0&&Ut(p.extreme-A)>.055?(p.turns++,p.extreme=A):D*p.dir>=0&&(p.extreme=A),p.dir=D,p.x=A,ho=Et(D*1e3/ot(10,b.timeStamp-p.t),-1.3,1.3),p.t=b.timeStamp,p.turns>=2&&yt!==4?u(4):yt===0&&u(5)),Jr=Et(A,.1,.9),l.style.left=Jr*100+"%",l.style.top=Et(100*N,25,79)+"%"}a.onpointerdown=b=>{if(p)return;rn(),uo=b.target===l,ho=0;let[A]=g(b,a);p={id:b.pointerId,dir:0,turns:0,x:A,extreme:A,t:b.timeStamp},a.setPointerCapture(b.pointerId),uo?S=setTimeout(()=>u(1),530):T(b)},a.onpointermove=T,a.onlostpointercapture=()=>{clearTimeout(S),p=null,uo=!1,oi()}}let gu=new Dr(14478079,0);gu.position.set(-2,5,1),R.add(gu);function cg(a){H.value=a*.001,Li&&(ln=(ln+gs*.115)%24,fo()),!uo&&Ut(ho)>.003&&(Jr=Et(Jr+ho*gs,.1,.9),ho*=Math.exp(-gs*3.5),Q("cloud").style.left=Jr*100+"%");let l=(ln-6)*et/12,h=J(l),u=Dn.smoothstep(h,-.33,.19),p=1-Dn.smoothstep(h,-.03,.66);Cn=u<.68,xe.value=1-u,Vr.value=p*J(et*u*.93)*(yt===0?1:.45);let S=Math.round(ln*15);S!==kd&&(kd=S,I.position.set(-fe(l),ot(.215,h*1.29),-.48+.14*J(l*2)).setLength(68),v.shadowMap.needsUpdate=!0),ar.value.copy(I.position).normalize(),I.color.set(16773846).lerp(new We(16742187),p).lerp(new We(11983103),xn.value*.59).lerp(new We(7970046),1-u),I.intensity=.34+u*(4.33+p*1.81),z.color.set(12639487).lerp(new We(16758166),p*.63).lerp(new We(8691171),1-u),z.groundColor.set(11379361).lerp(new We(6313091),1-u),z.intensity=.31+u*.48,Fu.intensity=.04+.34*u,ki.material.size=(Cn?.203:.14)*o/Fn*v.getPixelRatio(),ki.material.opacity=Cn?.57:.19}function hg(a){let l=yt===1||yt===4,h=yt===2||!yt&&xn.value>.66;if(Pi.value=+l,Od.value=yt,mu.visible=l,wl.visible=h,mu.material.opacity=yt===4?.43:.23,wl.material.size=St(7,ot(2.4,M.height/Fn*.115)),to.value=yt===5?1:l?.82:.12,yt&&(I.intensity*=[1,.26,.53,.42,.68,.12][yt],z.intensity*=1.16,z.color.lerp(new We(9678280),.56)),or.value=En.x+(Jr-.5)*O.right*2,eo.value=St(1,I.intensity/3.7),yt===4&&a>co&&(a-lo>1700&&(lo=a,_r("thunder"),sp(Rn.includes(Iu)?Iu:Rn[0],a)),co=a+5300+Math.random()*5400),gu.intensity=yt===4?3.7*Math.exp(-ot(0,a-lo)/139):0,l||h){let u=ot(39,O.right*2+8),p=ot(38,Fn/J(xo())+8);for(let S=0;S<1800;S++){let T=En.x+fu[S*3]*u-u/2,b=En.z+fu[S*3+1]*p-p/2,A=16-(fu[S*3+2]*16+a*(l?.015:.0018))%16;Zn&&(T+=l?-.17*A:J(A+S)),Bd.set([T,A,b,T+(Zn?.085:0),A-.52,b],S*6),zd.set([T,A,b],S*3)}du.attributes.position.needsUpdate=pu.attributes.position.needsUpdate=!0}R.fog.near=yt===3?62:l?90:h?94:ot(110,78+fe(xo())*(Ne+En.length())),R.fog.far=yt===3?123:yt?147:173,R.fog.color.set(Cn?1056052:yt?9742510:5798261),Bg(a)}let po=new In;R.add(po);let ug=[16734995,16756768,16773e3].map(a=>new di({color:a}));function fg(){po.clear();for(let[a,l,h,u]of ze)if(a===13&&u!==-1){let p=new In;p.position.set(l,Ke(l,h)+.28,h);for(let T=0;T<10;T++){let b=new jt(q,ug[T%3]);b.position.set(.207*fe(T*2.4),.23,.207*J(T*2.4)),p.add(b)}let S=new Is(Gl);if(S.scale.setScalar(2.8),S.position.y=.43,p.add(S),po.children.length<5){let T=new Lr(16737558,5,4.5);T.position.y=.83,p.add(T)}po.add(p)}}let dg=new ka(.39,.408,40),pg=new di({color:15400941,transparent:!0,opacity:.44,side:mn}),El=document.createElement("canvas");El.width=El.height=64;let xu=El.getContext("2d"),Cl=xu.createRadialGradient(32,32,0,32,32,32);Cl.addColorStop(0,"#1f180cca"),Cl.addColorStop(.4,"#20130c88"),Cl.addColorStop(1,"#1f180c00"),xu.fillStyle=Cl,xu.fillRect(0,0,64,64);let mg=new Ci(1.3,1.84),gg=new Ci(.65,.83),xg=new di({map:new cs(El),transparent:!0,depthWrite:!1}),Vd=0,mo=new In;R.add(mo);let Rl=new cs(document.createElement("canvas"));Rl.image.width=Rl.image.height=96;{let a=Rl.image.getContext("2d"),l=a.createRadialGradient(48,48,0,48,48,48);l.addColorStop(0,"#fff"),l.addColorStop(.46,"#fff7"),l.addColorStop(1,"#fff0"),a.fillStyle=l,a.fillRect(0,0,96,96)}let Pl=Array.from({length:22},()=>new Ar({map:Rl,transparent:!0,depthWrite:!1}));function _g(){mo.clear();for(let a of sn.children){if(ze[a.userData.index][0]!==35)continue;let l=new In;l.position.set(1.81,4.44,-.68).applyQuaternion(a.quaternion).add(a.position);for(let h of Pl)l.add(new Is(h));mo.add(l)}}function vg(a){if(!mo.children.length)return;let l=a*.001;for(let h=0;h<Pl.length;h++){let u=(l*.303+h/Pl.length)%1,p=Pl[h];p.opacity=.28*(1-u)**1.42*St(1,u*19)*(yt===4?.65:1),p.color.set(Cn?10463675:16774878);for(let S of mo.children){let T=l*2.23-u*7+S.position.x,b=S.children[h],A=Zn?yt===4?2.7:1.16:.094;b.position.set(u*(A*(.36+u)+.28*J(T)),2.86*u,.19*u*fe(T*1.6)),b.scale.setScalar(.265+u*(1.26+.25*fe(T)))}}}function yg(a){vg(a);let l=St(.08,(a-Vd)/1e3);Vd=a,hg(a);for(let u of po.children)u.children.forEach((p,S)=>{let T=.5+.5*J(a*.013+S*4.3);S<10&&(p.scale.set(.145,.42+.47*T,.145),p.rotation.z=.32*J(S+a*.007)),p.isLight&&(p.intensity=4.5+T*1.8)});let h=Date.now();for(let u of sn.children){let[p,S,T,b,A]=ze[u.userData.index];if(p===17){let N=A?Et(1+Math.floor((h-A)/1e4),1,3):0;u.userData.stage!==N&&(u.geometry.dispose(),u.geometry=Ii(ze[u.userData.index],N),u.userData.stage=N,v.shadowMap.needsUpdate=!0)}if(p===16||p===21||p===27||p===30){An(u,p,S,T,a,l);continue}Yr(p)&&(u.visible=xn.value<.66,u.position.y=.006*J(a*.002+S+T),u.rotation.z=.018*J(S+a*.0025)),(p===14||p===15)&&wt(u,p,S,T,a,l)}}let go=.55,vs=.06,Ki=y?1.62:1.39,En=new X(y&&r<o?1.34:0,0,0),Fn;function xo(){return[.96,1.561,.55,go][Un]}function cr(){let a=r,l=o,h=a/l,u=Et(36/h,31,86)/1.62,p=St(64,76/h,u*1.92);Fn=y?Ki>=1.62?u*1.62/Ki:u+(p-u)*(1.62-Ki)/.79:St(46,76/h,ot(35,48/h)/Ki),Object.assign(O,{left:-Fn*h/2,right:Fn*h/2,top:Fn/2,bottom:-Fn/2}),O.updateProjectionMatrix();let S=xo();O.position.set(78*fe(S)*J(vs),78*J(S),78*fe(S)*fe(vs)).add(En),O.lookAt(En),O.updateMatrixWorld(),Dg()}function _u(){let a=r<o;d(),y&&a!==r<o&&En.z===0&&En.x===(a?1.34:0)&&(En.x=a?0:1.34);let l=y?St(1.65,devicePixelRatio,Math.sqrt(93e4/(r*o))):St(1.6,ot(1,1600/r,devicePixelRatio),Math.sqrt(49e5/(r*o)));v.setDrawingBufferSize(r,o,l),M.style.width="100%",M.style.height="100%",cr()}let hr=0,ze=[],Kr=[],_e=-1,$r=0,Cn=!1,ys=!0,vt,yn,Ni,Gd,sn=new In;R.add(sn);let Hd="xishan-v15",Wd=[[0,-6,2,0],[1,-2.4,.9,0],[23,Ge(-4.4),-4.4,0],[24,10,.4,0],[26,4.2,-5,0],[3,-6.4,-5,0],[4,-10,-4,0],[3,-4.4,-10,0],[4,-10,5,0],[3,8,-6,0],[4,6,-10,0],[4,12,6,0],[3,7,9,0]],jr=[[0,-4,-2,0],[1,8,-2,1],[2,0,1,0],[3,-6.4,-3.5,0],[3,-1.55,-2.6,0],[4,-7.7,-1,0],[4,9,-4,0],[3,6.8,-4.6,0],[7,-2.7,.25,0],[7,7.2,1.92,2],[8,-6.6,.4,0],[8,-8,.4,0],[9,-6,1,0],[9,6.5,2.9,0]];for(let a=0;a<9;a++)jr.push([6,-4+a*.67,.01+J(a*.24)*1.04,0]);for(let a=0;a<5;a++)jr.push([5,-7+a*.73,1.14+.23*J(a),0]);jr.push([13,-2.8,2.1,0],[11,-6,3.75,1.97],[11,-7.5,3.4,1.58],[14,-6,3.6,0],[15,-7.42,3.3,0],[14,2.3,-1,0],[16,-3,-4,0],[17,8,3.46,0,1],[17,10,3.46,0,1],[17,8,5.46,0,0],[17,10,5.46,0,1],[20,-5.3,-.44,0]),jr.push([26,-9.5,4.25,0],[16,-3.3,4.45,0],[25,-8.76,5,0],[24,-10,-5,0],[23,Ge(-8),-8,0],[21,11,-1,0],[25,-5.6,1,0],[25,6.9,.1,0],[4,-10,1,0,{size:1.13,kind:2,dense:1.2,hue:1}]),jr.push([27,6,4,0],[15,-7,3.7,0,{young:!0}]);let Qr=null,Il=[],$i=[],zs=new jt(new Ls(.085,.1,.94,10),new Qs({color:16764770}));R.add(zs),zs.visible=!1;function vu(){Qr=null,zs.visible=!1,Il=[];for(let a of $i)R.remove(a);$i=[],_i(_e)&&vt&&(vt.visible=!1)}function Xd(a,[l,h,u,p,S]){let T=p*et/2,b=fe(T)*S/2,A=-J(T)*S/2,N=Ke(h-b,u-A),D=Ke(h+b,u+A);a.matrixAutoUpdate=!1,a.matrix.set(b/.71,0,J(T),h,(D-N)/1.42,1,0,(N+D)/2,A/.71,0,fe(T),u,0,0,0,1),a.matrixWorldNeedsUpdate=!0}function Mg(a,l){for(let[b,A,N,D,G=1.42]of ze)if(!(!_i(b)&&b!==37)){b===37&&(G=2.52);for(let k of[-1,1]){let V=A+k*G*.5*fe(D*et/2),Z=N-k*G*.5*J(D*et/2);mt(V-a,Z-l)<(b===37?.59:.32)&&(a=V,l=Z)}}let[h,u]=Qr||[a,l],p=mt(a-h,l-u),S=ot(1,Math.round(p/1.36)),T=-Math.atan2(l-u,a-h)*2/et;yn=!Qr||p>.33,Il=[];for(let b=0;b<=Math.ceil(p/.18);b++){let A=b/ot(1,Math.ceil(p/.18)),N=h+(a-h)*A,D=u+(l-u)*A;(mt(N,D)>Ne-.11||ue(N,D)>-.47)&&(yn=!1);for(let[G,k,V]of ze)G===37&&mt(N-k,D-V)>=1.19||_i(G)||G===5||G===6||G===11||G===12||(G===2||G===23?Ut(N-Ge(V))<3&&Ut(D-V)<.77:mt(N-k,D-V)<ai[G]+.05)&&(yn=!1)}for(let b of $i)b.visible=!1;if(vt.visible=!1,Qr)for(let b=0;b<S;b++){let A=(b+.5)/S,N=[_e,h+(a-h)*A,u+(l-u)*A,T,p/S];if(ze.some(([D,G,k])=>_i(D)&&mt(N[1]-G,N[2]-k)<.18)&&(yn=!1),Il.push(N),!$i[b]){let D=Zr[_e].clone();D.material=ta,D.castShadow=!1,$i.push(D),R.add(D)}$i[b].visible=!0,Xd($i[b],N)}Ni=[a,l],zs.visible=!0,zs.position.set(a,Ke(a,l)+.38,l),zs.material.color.set(yn?16764770:16724258),ta.color.set(yn?14614456:16725803)}function Sg(){if(!yn)return an("\u8BF7\u907F\u5F00\u6CB3\u9053\u3001\u5DF2\u6709\u7269\u4EF6\u548C\u8FB9\u754C");Qr?(_r("build"),rn(),Il.forEach(Ll),ks(),$i.forEach(a=>a.visible=!1)):an("\u7EE7\u7EED\u70B9\u9009\u8F6C\u89D2\u6216\u7EC8\u70B9\uFF0C\u53F3\u952E\u7ED3\u675F"),Qr=Ni}function qd(a,[l,h,u,p,S]){if(_i(l)&&S)return Xd(a,[l,h,u,p,S]);l<2&&a.scale.setScalar(l===1?.51:.74),l===21&&a.scale.setScalar(.86),l===30&&a.scale.setScalar(.84+.09*J(h*41+u*13)),l===27&&a.scale.setScalar(.68),l===16&&a.scale.setScalar(.56),l===14&&a.scale.setScalar(.72),l===15&&a.scale.setScalar(S?.young?.52:.89),(l===3||l===4)&&(a.scale.setScalar(.76+.17*Ut(J(h*13+u*3))),a.rotation.y=0);let T=l===2||l===23;a.position.set(T?Ge(u):h,T||l===14||l===15||Yr(l)?0:Ke(h,u),u),a.rotation.y=p*et/2+(l===3||l===4?h*23+u*47:0),so[l]&&(a.rotation.y+=l===29?.48*J(h*18+u):h*4+u*.4,a.scale.setScalar(.87+.26*Ut(J(h*19+u)))),ps.includes(l)&&S&&a.scale.setScalar(S.size),T&&(a.scale.x=(nt(u)+1.16)/2.88)}function Ll(a){let[l,h,u]=a;if(l!==11&&l!==12){let p=(so[l]?.[Math.floor(Ut(J(13*h+u))*7.99)]||Zr[l]).clone();if(qd(p,a),p.userData.index=ze.length,l===17&&(p.userData.stage=0,p.geometry=Ii(a,0)),(l===3||l===4)&&(p.geometry=iu(a)),l===3||l===4?(p.material=Ml,p.customDepthMaterial=bd):(ti.includes(l)||l===28||l===29)&&(p.material=su),[0,1,24,35,37].includes(l)&&(p.material=lu),l===7&&(p.material=ou),[9,23,26,34,36].includes(l)&&(p.material=uu),[14,15,16,21,27,30].includes(l)&&p.traverse(S=>{S.isMesh&&(S.material=hu,S.castShadow=!1)}),l===16||l===21||l===27||l===30){let S=new jt(l===30?gg:mg,xg);S.name="shadow",S.rotation.x=-et/2,S.position.y=.03,S.raycast=()=>{},p.add(S)}if(l===14){let S=new jt(dg,pg);S.rotation.x=-et/2,S.position.y=.03,p.add(S)}sn.add(p)}ze.push(a)}function ji(a){ea();for(let l of sn.children)l.userData.stage!==void 0&&l.geometry.dispose();sn.clear(),ze=[],a.forEach(Ll),ks()}function oi(){try{localStorage.setItem(Hd,JSON.stringify(Dl())),Q("saveAlert").hidden=!0}catch{Q("saveAlert").hidden=!1}}window.addEventListener("pagehide",oi);function ks(){hr++,ge(),v.shadowMap.needsUpdate=!0,oi(),Q("count").textContent="\u4E91\u6EAA\u8C37 \xB7 \u6536\u83B7 "+oo}let yu=[];function Dl(){return{items:ze.slice(),harvest:oo,weather:yt,wind:Zn,dusk:Cn,phase:Di,cycle:yi,hour:ln,playDay:Li}}function rn(){yu.length=0,Kr.push(Dl()),Kr.length>60&&Kr.shift()}function Mu(a){Nd(a),oo=a.harvest||0,yt=a.weather||0,Zn=a.wind!==!1,Cn=!!a.dusk,ji(a.items),gr()}function Su(a=!1){a!==!0&&(a=!1),vu();let l=a?yu:Kr,h=a?Kr:yu;if(l.length&&_r("undo"),!l.length)return an(a?"\u6682\u65E0\u53EF\u91CD\u505A\u64CD\u4F5C":"\u6682\u65E0\u53EF\u64A4\u9500\u64CD\u4F5C");h.push(Dl()),Mu(l.pop()),an(a?"\u5DF2\u91CD\u505A":"\u5DF2\u64A4\u9500")}let bu={33:"\u8377\u53F6 \xB7 \u5728\u6316\u51FA\u7684\u6E56\u4E2D\u70B9\u51FB\u6216\u62D6\u52A8",35:"\u4E91\u6816\u5B85 \xB7 \u9009\u4E00\u7247\u5F00\u9614\u5E73\u5730\uFF0CR \u8F6C\u5411",36:"\u56F4\u5899 \xB7 \u5148\u70B9\u8D77\u70B9\uFF0C\u518D\u70B9\u8F6C\u89D2\u6216\u95E8\u697C\u4E24\u4FA7\uFF0C\u53F3\u952E\u6536\u5C3E",37:"\u95E8\u697C \xB7 R \u8F6C\u5411\uFF0C\u653E\u7F6E\u540E\u53EF\u4ECE\u4E24\u4FA7\u63A5\u5899",30:"\u70B9\u8349\u5730\u653E\u517B\u9E21 \xB7 \u7A7A\u624B\u70B9\u51FB\u542C\u53EB\u58F0",31:"\u8377\u82B1 \xB7 \u4EC5\u53EF\u79CD\u5728\u6316\u51FA\u7684\u6E56\u91CC",32:"\u7761\u83B2 \xB7 \u4EC5\u53EF\u79CD\u5728\u6316\u51FA\u7684\u6E56\u91CC",27:"\u70B9\u8349\u5730\u653E\u517B\u5C0F\u72D7 \xB7 \u53F3\u952E\u53D6\u6D88",23:"\u70B9\u51FB\u6CB3\u9762\u67B6\u8BBE\u77F3\u62F1\u6865",25:"\u6309\u4F4F\u62D6\u52A8\u79CD\u690D\u9E22\u5C3E",10:"\u70B9\u9009\u79FB\u9664 \xB7 \u6C60\u5858\u8BF7\u7528\u56DE\u586B",11:"\u6309\u4F4F\u62D6\u52A8\u6316\u6E56 \xB7 \u8C03\u8282\u5DE6\u4FA7\u534A\u5F84",12:"\u62D6\u52A8\u586B\u6E56 \xB7 \u6536\u56DE\u79BB\u6C34\u7684\u52A8\u7269\u548C\u6C34\u751F\u82B1\u5349",13:"\u70B9\u51FB\u7A7A\u5730\u751F\u706B \xB7 \u518D\u70B9\u8425\u706B\u7184\u706D",14:"\u70B9\u6C34\u9762\u653E\u9E2D \xB7 \u7528\u79FB\u9664\u5DE5\u5177\u6536\u56DE",15:"\u70B9\u6C34\u9762\u653E\u517B\u4E00\u5927\u4E00\u5C0F\u4E24\u5C3E\u9526\u9CA4",16:"\u70B9\u8349\u5730\u653E\u517B\u72D0\u72F8",17:"\u70B9\u51FB\u5F00\u57A6 \xB7 \u9760\u8FD1\u7530\u8FB9\u81EA\u52A8\u62FC\u63A5 \xB7 \u518D\u70B9\u64AD\u79CD\u6216\u6536\u83B7",18:"\u70B9\u51FB\u7A7A\u7530\u64AD\u79CD \xB7 20 \u79D2\u6210\u719F\u540E\u70B9\u51FB\u6536\u83B7",19:"\u6309\u4F4F\u6D82\u8349",20:"\u70B9\u9009\u79CD\u690D\u704C\u6728",21:"\u70B9\u8349\u5730\u653E\u517B\u9EC4\u725B",22:"\u70B9\u9009\u67E5\u770B \xB7 \u53EF\u79FB\u9664\u3001\u8F6C\u5411\u3001\u70B9\u706B\u6216\u8015\u79CD"};for(let a of pt.keys())bu[a]=vi[a]+" \xB7 \u70B9\u7A7A\u7530\u64AD\u79CD \xB7 20 \u79D2\u540E\u70B9\u7530\u6536\u83B7";let un=new jt(new ka(.946,1,72),new di({color:16773021,depthTest:!1,transparent:!0,opacity:.92,side:mn}));un.rotation.x=-et/2,un.renderOrder=999,un.visible=!1,R.add(un);let fn=-1,ur=!1,Zt=-1;function bg(){let a=fn;if(ze[a]?.[0]!==17)return;let l=ze.slice(),h=new Set([a]),u=[a],p=0;for(;u.length;){let S=u.shift(),[,T,b,A]=l[S],N=ze[S],D=ze.map((G,k)=>[k,G[1]-N[1],G[2]-N[2]]).filter(([G,k,V])=>ze[G][0]===17&&!h.has(G)&&mt(k,V)<3.22).sort((G,k)=>mt(G[1],G[2])-mt(k[1],k[2]));for(let[G,k,V]of D){let Z=T+2*Math.round(k/2),oe=b+2*Math.round(V/2);mt(Z,oe)>Ne-1.07||ue(Z,oe)>-1.53||mt(Z-ze[G][1],oe-ze[G][2])>1.48||l.some(([Se,we,Le],He)=>He!==G&&![11,12].includes(Se)&&(Se===17?h.has(He)&&Ut(we-Z)<1.99&&Ut(Le-oe)<1.99:mt(we-Z,Le-oe)<ai[Se]+1))||(l[G]=[17,Z,oe,A,...ze[G].slice(4)],u.push(G),h.add(G),p++)}}if(!p)return an("\u9644\u8FD1\u6CA1\u6709\u80FD\u5B89\u5168\u62FC\u63A5\u7684\u7530\u5757");for(let S of h)if(l.some(([T,b,A],N)=>T===17&&!h.has(N)&&Ut(b-l[S][1])<1.999&&Ut(A-l[S][2])<1.999))return an("\u76F8\u90BB\u7530\u5730\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u8BF7\u5148\u817E\u51FA\u4F4D\u7F6E");rn(),ji(l),an("\u5DF2\u6574\u7406 "+h.size+" \u5757\u7530 \xB7 \u53EF\u64A4\u9500")}function ea(){Q("styleBox").hidden=!0,fn=-1,Q("choice").hidden=!0,un.visible=!1}function Tu(a){if(a<0)return ea();fn=a;let[l,h,u,p,S]=ze[a];cu(l),Q("tidy").hidden=l!==17,Q("choice").hidden=!1,Q("label").textContent=l===11?"\u6E56\u9762\u7B14\u89E6":l===17?S?vi[ze[a][5]??18]+"\u7530":"\u7A7A\u7530":vi[l],Q("interact").hidden=![13,17].includes(l),Q("spin").hidden=![0,1,7,9,5,3,4,24,25,26,34,35,37].includes(l),Q("interact").textContent=l===13?p===-1?"\u70B9\u706B":"\u7184\u706D":S?"\u6536\u83B7":"\u79CD\u80E1\u841D\u535C"}function Yd(a){let l=ze[a];if(!l)return;let[h,u,p,S,T]=l;if(h===13&&(rn(),ze[a]=[h,u,p,S===-1?0:-1],ks(),an(S===-1?"\u5DF2\u70B9\u71C3":"\u5DF2\u7184\u706D")),h===17){let b=T?l[5]??18:pt.has(_e)?_e:18;if(T&&Date.now()-T<2e4)return an(vi[b]+" \xB7 \u518D\u7B49 "+Math.ceil((2e4-Date.now()+T)/1e3)+" \u79D2\u5373\u53EF\u6536\u83B7");rn(),T&&(oo+=9),ze[a]=T?[h,u,p,S,0]:[h,u,p,S,Date.now(),b],ks(),_r("build"),an(T?"\u6536\u83B7 9 "+pt.get(b)+vi[b]:"\u5DF2\u64AD\u79CD"+vi[b]+" \xB7 20 \u79D2\u540E\u53EF\u6536\u83B7")}ea()}function Zd(a){if(a<0)return;rn();let l=ze[a][0]===11;ji(ze.filter((h,u)=>u!==a)),l&&ji(ze.filter(([h,u,p])=>![14,15].includes(h)||ue(u,p)>.22)),ea()}function Tg(a,l){let h=je;if(_e===11&&ze.some(([p,S,T])=>![11,12,14,15,31,32,33].includes(p)&&mt(a-S,l-T)<h+ai[p]+.27))return!1;let u=Ie(a,l);if((_e===11?u>h-.39:u<-h-.22)||_e===12&&!Be.some(([p,S,T,b])=>p===11&&mt(a-S,l-T)<h+b))return!1;if(ur||(rn(),ur=!0),_e===12){ze=ze.filter(([S,T,b,A])=>S!==11||mt(a-T,l-b)+A>h+.09);let p=0;ze.forEach(([S],T)=>{S!==11&&S!==12&&(sn.children[p++].userData.index=T)})}if(_e===11||ze.some(p=>p[0]===11)?ze.push([_e,a,l,h]):ze=ze.filter(p=>p[0]!==12),ge(),_e===12){let p=ze.filter(([S,T,b])=>Yr(S)?Td(S,T,b):![14,15].includes(S)||ue(T,b)>.22);if(!Be.length||p.length!==ze.length)return ji(p),!0}return ks(),!0}function wg(){let a=new X,l=fr.ray,h=(1.7-l.origin.y)/l.direction.y,u=-l.origin.y/l.direction.y,p=Ct.parameters.widthSegments,S=p/128;for(let T=0;T<13;T++){let b=(h+u)*.5;l.at(b,a);let A=S*a.x+p/2,N=S*a.z+p/2,D=Math.floor(A),G=Math.floor(N),k=G*(p+1)+D;if(D<0||D>=p||G<0||G>=p)return;let V=Dn.lerp(Dn.lerp(at.getY(k),at.getY(k+1),A-D),Dn.lerp(at.getY(k+p+1),at.getY(k+p+2),A-D),N-G);a.y>ot(0,V)?h=b:u=b}return{point:a}}function Ag(){if(_e!==17&&!pt.has(_e))return;let a=ze[Zt],l=bu[_e];if(a?.[0]===17){let[,,,,h,u=18]=a,p=Math.ceil((h+2e4-Date.now())/1e3);l=h?vi[u]+" \xB7 "+(p>0?"\u8FD8\u6709 "+p+" \u79D2\u6210\u719F":"\u5DF2\u6210\u719F \xB7 \u70B9\u51FB\u6536\u83B7"):"\u7A7A\u7530 \xB7 \u70B9\u51FB\u79CD\u690D"+vi[pt.has(_e)?_e:18]}Q("hint").textContent!==l&&(Q("hint").textContent=l)}function Nl(a){fr.setFromCamera({x:a.clientX/r*2-1,y:1-a.clientY/o*2},O);let l=wg();if(l){let N=l.point;_e<0&&vl(a,N);for(let D of sn.children){if(!ti.includes(ze[D.userData.index][0]))continue;let G=D.position.clone();if(G.y+=([3,4].includes(ze[D.userData.index][0])?2.5:.3)*D.scale.y,fr.ray.distanceToPoint(G)<1.67*D.scale.y){if(D.material===Ml){let k=fr.ray.closestPointToPoint(G,new X);au.value.set(k.x,k.y,k.z,1)}else N=D.position;break}}yl.value.set(N.x,N.z,1)}if(_e<0||(yn=!1,Zt=-1,!l))return;let{x:h,z:u}=l.point;if(pt.has(_e)||[10,22,13,17].includes(_e)){sn.updateMatrixWorld(!0);let N=fr.intersectObjects(sn.children,!0)[0]?.object;for(;N&&N.parent!==sn;)N=N.parent;if(Zt=N?.userData.index??-1,Zt<0&&[10,22].includes(_e)){let D=1/0;for(let G of sn.children){let k=G.userData.index,[V,Z,oe,Se,we]=ze[k];if(!ps.includes(V))continue;let Le=mt(h-Z,u-oe);Le<ot(.23,ai[V]*(we?.size||1))&&Le<D&&(D=Le,Zt=k)}}if(Zt<0&&[10,22].includes(_e)&&Ie(h,u)>0&&(Zt=ze.findLastIndex(([D,G,k,V])=>D===11&&mt(h-G,u-k)<V)),Zt<0&&(Zt=ze.findIndex(([D,G,k])=>[13,17].includes(D)&&mt(h-G,u-k)<ai[D])),pt.has(_e)&&ze[Zt]?.[0]!==17&&(Zt=-1),pt.has(_e)||[10,22].includes(_e)||Zt>=0&&ze[Zt][0]===_e){vt&&(vt.visible=!1),(_e!==22||fn<0)&&(un.visible=Zt>=0,Zt>=0&&Jd(Zt));return}}if(_i(_e))return Mg(h,u);if(_e===11||_e===12){Ni=[_e,h,u,je],yn=mt(h,u)+je<Ne&&(_e===12||Ue(h,u)>je+.43),_e===11&&ze.some(([N,D,G])=>![11,12,14,15,31,32,33].includes(N)&&mt(h-D,u-G)<je+ai[N]+.27)&&(yn=!1),un.visible=!0,un.position.set(h,l.point.y+.1,u),un.scale.setScalar(je),un.material.color.set(yn?16773021:16737109);return}un.visible=!1;let p=$r;if(_e===17){[h,u,p]=Rt(h,u);let N=[h.toFixed(1),u.toFixed(1),p].join();vt.userData.stamp!==N&&(vt.userData.stamp&&vt.geometry.dispose(),vt.geometry=Ii([17,h,u,p],0),vt.userData.stamp=N)}let S=Ue(h,u),T=ai[_e]*(ps.includes(_e)?io(_e).size:1),b=_e===2||_e===23,A=[14,15].includes(_e);b&&(h=Ge(u)),Ni=[_e,h,u,b?0:p],ps.includes(_e)&&Ni.push({...io(_e)}),yn=mt(h,u)+T<=Ne&&(Yr(_e)?Td(_e,h,u):A?ue(h,u)>.29:b?S<.55&&mt(Ut(h)+nt(u)+1,u)<Ne:ue(h,u)<-T*(_e===35||_e===37?1:_e<2||_e===17?1.24:.5)-.24);for(let[N,D,G,k,V]of ze){if(N===11||N===12)continue;(N===2||N===23)&&(D=Ge(G));let Z=Ut(h-D),oe=Ut(u-G);if(N===17&&_e===17){Z<1.996&&oe<1.996&&(yn=!1);continue}b||N===2||N===23?Z<3.1+(b?ai[N]:T)&&oe<.76+(b?ai[N]:T)&&_e!==6&&N!==6&&(yn=!1):mt(Z,oe)<(T+ai[N]*(V?.size||1))*(_e===6||N===6?.81:.95)&&(yn=!1)}_e===30&&vt.traverse(N=>{N.isMesh&&(N.material=yn?Sd:ta)}),so[_e]&&(vt.geometry=so[_e][Math.floor(Ut(J(13*h+u))*7.99)].geometry),(ti.includes(_e)||_e>=28)&&(vt.material=yn?Sd:ta),qd(vt,Ni),vt.visible=!0,ta.color.set(yn?14483408:16726311)}function Jd(a){if(ze[a]?.[0]===11){let[,h,u,p]=ze[a];un.visible=!0,un.position.set(h,.08,u),un.scale.setScalar(p);return}let l=sn.children.find(h=>h.userData.index===a);l&&(un.material.color.set(16773021),un.visible=!0,un.scale.setScalar(ot(.46,(ai[ze[a][0]]||.6)*(ze[a][4]?.size||1))),un.position.setFromMatrixPosition(l.matrixWorld),un.position.y+=.07)}function Ul(a,l=!1){if(Nl(a),(_e<0||[14,16,21,22,27,30].includes(_e))&&tn()&&_e!==22||_e<0)return;if(_e===22)return Tu(Zt);if(_e===10)return Zd(Zt);if(_i(_e))return Sg();if(l&&_e===17&&Zt>=0&&ze[Zt][0]===17)return;if((pt.has(_e)||[13,17].includes(_e))&&Zt>=0&&ze[Zt][0]===(_e===13?13:17))return Yd(Zt);if(Yr(_e)&&xn.value>=.66)return an("\u6E56\u9762\u7ED3\u51B0\uFF0C\u878D\u5316\u540E\u518D\u79CD\u82B1");if((_e===14||_e===15)&&xn.value>.66)return an("\u6C34\u9762\u7ED3\u51B0\uFF0C\u878D\u5316\u540E\u53EF\u653E\u517B");if(pt.has(_e))return an("\u8BF7\u5148\u5F00\u57A6\u4E00\u5757\u7530\u5730");if(!yn){(!l||!ur)&&an(Yr(_e)?"\u8BF7\u5728\u6316\u51FA\u7684\u6E56\u4E2D\u7559\u51FA\u8DB3\u591F\u6C34\u9762":_e===2?"\u8BF7\u5728\u7A7A\u65F7\u6CB3\u9762\u67B6\u6865":_e===11?"\u8BF7\u907F\u5F00\u5DF2\u6709\u7269\u4EF6\u4E0E\u6CB3\u5CB8":_e===14||_e===15?"\u8BF7\u70B9\u51FB\u6C34\u9762":"\u8BF7\u5728\u8303\u56F4\u5185\u9009\u62E9\u7A7A\u5730");return}let h=_e===15?Ze(Ni[1],Ni[2]):null;if(_e===15&&!h)return an("\u8FD9\u91CC\u592A\u7A84\uFF0C\u8BF7\u9009\u66F4\u5F00\u9614\u7684\u6C34\u9762");if(_r([11,12,14,15,31,32,33].includes(_e)?"water":"build"),_e===11||_e===12){Tg(Ni[1],Ni[2]);return}(!l||!ur)&&rn(),ur=l,Ll(Ni),h&&Ll(h),ks(),vt.visible=!1}function an(a){Q("toast").textContent=a,Q("toast").style.display="block",clearTimeout(Gd),Gd=setTimeout(()=>Q("toast").style.display="none",1800)}let Vs;try{Vs=JSON.parse(localStorage.getItem(Hd)||localStorage.getItem("xishan-v14")||localStorage.getItem("xishan-v13")||localStorage.getItem("xishan-v12")||localStorage.getItem("xishan-v11")||localStorage.getItem("xishan-v10")||localStorage.getItem("xishan-v9")||localStorage.getItem("xishan-v8")||localStorage.getItem("xishan-v7")||localStorage.getItem("xishan-v6")||localStorage.getItem("xishan-v5")||localStorage.getItem("xishan-v4"))}catch{}Vs&&(Nd(Vs),yt=Vs.weather||0,Zn=Vs.wind!==!1,oo=Vs.harvest||0,Cn=!!Vs.dusk),ji(Vs?.items||Wd);let wu=new Oa(new on().setFromPoints(Array.from({length:241},(a,l)=>{let h=Ne*J(l*et/120),u=Ne*fe(l*et/120);return new X(h,ot(0,Ke(h,u))+.08,u)})),new tl({color:16449469,dashSize:.26,gapSize:.13}));wu.computeLineDistances(),R.add(wu);let ta=new di({transparent:!0,opacity:.55,depthWrite:!1}),fr=new rl,kM,Au=Q("airBar"),Eu=new Ps,Rn=[],On="",Ui=null,dr=0,na=!1,Kd=!1,$d={hand:"\u62D6\u52A8\u4E24\u6735\u4E91\u76F8\u78B0\u6253\u96F7 \xB7 \u6309\u4F4F\u4E0B\u96E8 \xB7 \u6447\u4E91\u5F15\u96F7",breathe:"\u626B\u8FC7\u6811\u51A0\u5439\u843D\u53F6\u7247 \xB7 \u63A8\u52A8\u4E91\u96FE",form:"\u6309\u4F4F\u51DD\u4E91 \xB7 \u62D6\u5411\u53E6\u4E00\u6735\u4E91\u5F15\u96F7",mist:"\u5728\u5C71\u8C37\u4E2D\u62D6\u51FA\u96FE\u5E26",clear:"\u5212\u8FC7\u4E91\u96FE\u5373\u53EF\u64E6\u9664"},Eg={hand:"M7 13V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7c-4 0-6-4-9-9q-1-3 2-2z",breathe:"M3 8h10a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2.5-2.5M5 16h8a2.5 2.5 0 1 1-2.5 2.5",form:"M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1 3.6 3.6 0 1 1 0 7zM19 2v5m-2.5-2.5h5",mist:"M2 8Q5 5 9 7T16 8T22 7M2 13q3-3 7-1t7 1t6-1M2 18q3-3 7-1t7 1t6-1",clear:"M4 14l10-11 7 7-10 11H9zM8 10l8 7M9 21h12"};function jd(a){clearTimeout(dr),Ui=null,On=a,document.body.classList.toggle("guiding",!!a||_e>=0||Un===3);for(let l of Au.children)l.classList.toggle("on",l.dataset.air===a);M.style.cursor=a==="hand"?"grab":a?"crosshair":"",a&&(Q("hint").textContent=$d[a]+(e.matches?"":" \xB7 \u53F3\u952E\u9000\u51FA"))}for(let[a,l]of Object.entries({hand:"\u62E8\u4E91",breathe:"\u5439\u98CE",form:"\u805A\u4E91",mist:"\u5E03\u96FE",clear:"\u64E6\u9664"})){let h=document.createElement("button");h.title=$d[a],h.dataset.air=a,h.innerHTML='<svg viewBox="0 0 24 24"><path d="'+Eg[a]+'"/></svg>'+l,h.onclick=()=>{let u=On===a?"":a;Jn(-1),jd(u)},Au.append(h)}function Qd(a,l,h){let u=new X(2*a-1,1-2*l,0).unproject(O),p=O.getWorldDirection(new X);return u.addScaledVector(p,(h-u.y)/p.y)}let Vt=256,Qt=144,Fi=()=>new Float32Array(Vt*Qt),Bn=Fi(),zn=Fi(),Cu=Fi(),Ru=Fi(),kn=Fi(),Qi=Fi(),pr=Fi(),Oi=Fi(),ia=Fi(),ep=Fi(),Cg=Fi(),Fl=new Uint8Array(Vt*Qt*4),Ol=new Ks(Fl,Vt,Qt);Ol.minFilter=Ol.magFilter=wn;let sa=()=>r/o*Qt/Vt;function Ms(a,l,h,u,p){h/=sa();for(let S=ot(1,Math.floor(l-u));S<=St(Qt-2,l+u);S++)for(let T=ot(1,Math.floor(a-h));T<=St(Vt-2,a+h);T++){let b=(T-a)/h,A=(S-l)/u,N=1-b*b-A*A;N>0&&p(T+S*Vt,N*N,b,A)}}function _o(a,l,h,u,p){let S=Vt;for(let T=1;T<Qt-1;T++)for(let b=1,A=T*S+1;b<S-1;b++,A++){let N=Et(b-h*(Bn[A]+p),0,S-1.01),D=Et(T-h*zn[A],0,Qt-1.01),G=N|0,k=D|0,V=G+k*S,Z=N-G,oe=D-k;l[A]=u*((1-oe)*((1-Z)*a[V]+Z*a[V+1])+oe*((1-Z)*a[V+S]+Z*a[V+S+1]))}}function Rg(a,l){let h=Vt,u=h*(Qt-1),p=Zn?1.38:0,S=Math.exp(-a*1.26);_o(Bn,Cu,a,S,p),_o(zn,Ru,a,S,p),[Bn,Cu]=[Cu,Bn],[zn,Ru]=[Ru,zn];for(let b=h+1;b<u-1;b++)ia[b]=.5*(zn[b+1]-zn[b-1]-Bn[b+h]+Bn[b-h]);for(let b=1;b<Qt-1;b++)for(let A=1,N=b*h+1;A<h-1;A++,N++){let D=Ut(ia[N+1])-Ut(ia[N-1]),G=Ut(ia[N+h])-Ut(ia[N-h]),k=a*5*ia[N]/Math.sqrt(.04+D*D+G*G),V=kn[N]+Qi[N];Bn[N]+=G*k+a*V*4*J(.48*b+.23*A+l*.83),zn[N]-=D*k+a*V*(1.7+4*fe(.38*A-.19*b-l*1.16))}let T=Cg;T.fill(0);for(let b=h+1;b<u-1;b++)ep[b]=.5*(Bn[b+1]-Bn[b-1]+zn[b+h]-zn[b-h]);for(let b=0;b<6;b++)for(let A=1;A<Qt-1;A++)for(let N=1,D=A*h+1;N<h-1;N++,D++)T[D]=.25*(T[D-1]+T[D+1]+T[D-h]+T[D+h]-ep[D]);for(let b=h+1;b<u-1;b++)Bn[b]=Et(Bn[b]-.5*(T[b+1]-T[b-1]),-60,60),zn[b]=Et(zn[b]-.5*(T[b+h]-T[b-h]),-60,60);_o(kn,Oi,a,Math.exp(-a*.59),p),[kn,Oi]=[Oi,kn],_o(Qi,Oi,a,Math.exp(-a*.076),p*.69),[Qi,Oi]=[Oi,Qi],_o(pr,Oi,a,Math.exp(-a*1.93),p),[pr,Oi]=[Oi,pr]}let mr={field:{value:Ol},time:H,night:xe,amber:Vr,storm:{value:0},spark:{value:new X},aspect:{value:1},sunSide:{value:0}},tp=new jt(new Ci(2,2),new pi({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:mr,vertexShader:"varying vec2 st;void main(){st=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 st; uniform sampler2D field; uniform float time,night,amber,storm,aspect,sunSide;uniform vec3 spark;
 float hash2(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float noise2(vec2 p){
 vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);
 return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),f.x),f.y);}
 float billow(vec2 p){
 mat2 r=mat2(1.74,1.17,-1.17,1.74);
 float n=.51*noise2(p);p=r*p+time*.23;n+=.27*noise2(p);p=r*p;
 n+=.14*noise2(p);p=r*p;n+=.08*noise2(p);return n-.5;}
 void main(){
 vec2 px=vec2(1./aspect,1.)/144.;
 vec3 base=texture2D(field,st).rgb;
 if(max(max(base.r,base.g),base.b)<.002)discard;
 vec2 pos=st/px;
 vec2 warp=vec2(billow(pos*.13-time*.27),billow(pos*.19+time*.22));
 vec2 coord=st+px*(warp*4.);
 vec3 d=texture2D(field,coord).rgb;
 float grain=billow(pos*.44+warp*1.45-vec2(time*.38,time*.16));
 float body=d.r*(1.+grain*.71)+warp.x*.12;
 float cover=smoothstep(.03,.65,body)*.62+smoothstep(.025,.26,body)*.37;
 vec2 light=vec2(sunSide*2.4,-3.1);
 float shade=texture2D(field,coord+light*px).r;
 float edge=texture2D(field,coord-light*px*.58).r;
 float lit=clamp(.77-.68*shade+.45*edge+grain*.42,0.,1.);
 vec3 col=mix(vec3(.48,.59,.69),vec3(1.,.997,.966),lit);
 col=mix(col,vec3(.17,.22,.32)+lit*vec3(.54,.58,.61),storm);
 col=mix(col,vec3(.26,.31,.45)*(.46+.72*lit),night);
 col+=amber*vec3(.16,.014,-.13)*lit;
 col+=vec3(.78,.89,1.)*spark.z*exp(-length((st-spark.xy)/px)*.095);
 float mist=smoothstep(0.,1.,d.g*(.83+.58*grain+.51*warp.y))*.67;
 float wisps=clamp(d.b*(.29+grain*.5),0.,.46);
 float a=1.-(1.-mist)*(1.-wisps);
 vec3 haze=mix(vec3(.92,.98,1.),vec3(.48,.57,.7),night+storm*.28);
 float opacity=cover+(1.-cover)*a;
 gl_FragColor=vec4((col*cover+haze*a*(1.-cover))/max(opacity,.001),opacity);
 }`}));tp.frustumCulled=!1,Eu.add(tp);let vo=[],np=new WeakMap,yo=new cn,Pu=new on;Pu.setAttribute("position",new Dt([-1,0,0,0,.18,0,-.23,-.08,.52,-.23,-.08,.52,0,.18,0,1,.04,0,-1,0,0,-.23,-.08,-.52,0,.18,0,0,.18,0,-.23,-.08,-.52,1,.04,0],3)),Pu.computeVertexNormals();let Bi=new Cr(Pu,new Va({side:mn}),320);Bi.count=0,Bi.frustumCulled=!1,Bi.receiveShadow=!0,R.add(Bi);function Pg(a,l,h,u){let p=new al(a,l),S=new X,T=new X;sn.updateMatrixWorld(!0);for(let b of sn.children){let A=b.geometry?.attributes;if(!A?.pivot||!b.visible||u-(np.get(b)??-1e4)<220||(T.set(0,2.6,0).applyMatrix4(b.matrixWorld).project(O),T.set((T.x+1)*Vt/2,(1-T.y)*Qt/2,0),p.closestPointToPoint(T,!0,S),mt((S.x-T.x)*sa(),S.y-T.y)>6+5*b.scale.x))continue;np.set(b,u);let N=0;for(let D=0;D<240&&N<32&&vo.length<Bi.instanceMatrix.count;D++){let G=Math.floor(Math.random()*A.pivot.count);if(!A.pivot.getW(G)||!A.twig.getW(G)&&ru.value<A.pivot.getW(G)*.78+.1)continue;let k=new X().fromBufferAttribute(A.pivot,G).applyMatrix4(b.matrixWorld),V=new We().fromBufferAttribute(A.color,G);A.twig.getW(G)||V.lerp(new We(Math.random()<.5?15627047:16761404),ro.value.z),V.multiplyScalar(1.35);let Z=h.clone().multiplyScalar(2.3+Math.random()*5);Z.y=.2+Math.random()*2.4,vo.push({p:k,v:Z,color:V,angle:Math.random()*7,r:.1+Math.random()*.091,age:0}),N++}}}function Ig(a){let l=0,h=St(gs,.1);for(let u=vo.length-1;u>=0;u--){let p=vo[u],S=p.p,T=p.v,b=p.angle+a*4;if(p.age+=h,T.y+=h*(-5-2.5*T.y+1.8*J(b)),T.x+=h*(2.3*J(b)+(Zn?.95:0)-.95*T.x),T.z+=h*(2.4*fe(b)-.95*T.z),S.addScaledVector(T,h),S.y<ot(0,Ke(S.x,S.z))+.035||p.age>5){vo.splice(u,1);continue}yo.position.copy(S),yo.rotation.set(b,1.7*b,1.3*J(b)),yo.scale.setScalar(p.r*St(1,5-p.age)),yo.updateMatrix(),Bi.setMatrixAt(l,yo.matrix),Bi.setColorAt(l++,p.color)}Bi.count!==l&&(M.dataset.airborneLeaves=l),Bi.count=l,l&&(Bi.instanceColor.needsUpdate=!0,Bi.instanceMatrix.needsUpdate=!0)}let Gs=document.createElement("canvas"),Lg=Gs.getContext("2d");Gs.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none",document.body.append(Gs);let ip=-1e4,Iu=null;function sp(a,l){if(!a||!na)return;ip=l;let h=a.x/Vt*r,u=a.y/Qt*o;mr.spark.value.set(a.x/Vt,a.y/Qt,1);let p=Lg;Gs.width=r*1.5,Gs.height=o*1.5,p.scale(1.5,1.5),p.shadowColor="#acdeff",p.shadowBlur=15,p.lineJoin="round";function S(T,b,A,N,D){p.beginPath(),p.moveTo(T,b);let G=[];for(let k=1;k<=22;k++){let V=k/22,Z=T+A*V+(Math.random()-.5)*N*.12,oe=b+N*V;p.lineTo(Z,oe),D>1&&(k===6||k===13)&&G.push([Z,oe])}p.lineWidth=D*3,p.strokeStyle="rgba(148,185,255,.5)",p.stroke(),p.lineWidth=D,p.strokeStyle="white",p.stroke();for(let[k,V]of G)S(k,V,(Math.random()-.5)*N*.69,N*.37,.75)}S(h,u,(Math.random()-.5)*o*.13,o*.18,1.75)}function rp(a){clearTimeout(dr),Iu=a;let l=performance.now();cp(4),co=l+6200,l-lo>1200&&(lo=l,_r("thunder")),sp(a,l),an("\u4E91\u805A\u6210\u96F7 \xB7 \u53EF\u5728\u5929\u8C61\u4E2D\u5207\u56DE\u6674\u65E5")}function ap(a,l,h){Ms(a,l,11,4.6,(u,p,S,T)=>{Qi[u]=St(1.35,Qi[u]+h*p*(.91+.22*J(.5*u))),Bn[u]+=.65*T*p,zn[u]-=.72*S*p})}function Bl(a,l,h){let{x:u,y:p,r:S,seed:T}=a;for(let b=0;b<8;b++){let A=b/7*2-1,N=J(b*2.31+T+l*.47),D=1-A*A,G=S*(.32+.21*D+.09*N);Ms(u+(A*.72+.09*N)*S/sa(),p+(.12-.21*D+.12*fe(T*3+b*2+l*.63))*S,G*1.33,G,(k,V)=>{let Z=V*(1.45+.33*D);kn[k]+=ot(0,Z-kn[k])*St(1,h*4)})}}function op(a,l,h){let u={x:a*Vt,y:l*Qt,r:h,vx:0,vy:0,seed:Math.random()*19};return Rn.length>=18&&Rn.shift(),Rn.push(u),Bl(u,H.value,1),u}function Dg(){let a=Ki<=.831;if(a!==na){if(na=a,Au.hidden=!a,Eu.visible=a,!a){Gs.style.display="none",On&&Jn(-1);return}if(!Kd){Kd=!0;for(let[l,h,u]of[[.206,.231,11],[.56,.253,8.5],[.834,.337,12]])op(l,h,u);for(let l=0;l<58;l++)ap(l*4.5,37+6*J(l*.37)+3*fe(l*.89),.35)}}}function zl(a,l,h){return mt((l-a.x)*sa(),(h-a.y)*1.55)}function lp(){for(let a=Rn.length-1;a>0;a--)for(let l=a-1;l>=0;l--){let h=Rn[a],u=Rn[l];if(zl(h,u.x,u.y)>.79*(h.r+u.r))continue;h===Ui?.o&&([h,u]=[u,h]);let p=h.r*h.r/(h.r*h.r+u.r*u.r);u!==Ui?.o&&(u.x+=(h.x-u.x)*p,u.y+=(h.y-u.y)*p),u.vx=(h.vx+u.vx)*.17,u.vy=(h.vy+u.vy)*.17,u.r=St(22,mt(h.r,u.r)*1.09),Rn.splice(Rn.indexOf(h),1),Ms(u.x,u.y,u.r*1.6,u.r,(S,T,b,A)=>{Bn[S]-=24*T*A,zn[S]+=20*T*b}),Bl(u,H.value,.18),rp(u);return}}function Ng(a){if(Re.value.z*=Math.exp(-gs*2.2),Re.value.w*=Math.exp(-gs*2.2),Ig(a*.001),!na)return;let l=St(.085,gs),h=a*.001;for(let S of Rn)if(S===Ui?.o)On==="form"&&(S.r=St(22,S.r+l*5.5)),performance.now()-Ui.t>100&&(S.vx*=.7,S.vy*=.7);else{let T=Et(S.x|0,1,Vt-2)+Et(S.y|0,1,Qt-2)*Vt;S.x+=l*(S.vx+.48*Bn[T]+(Zn?1.38:0)),S.y+=l*(S.vy+.44*zn[T]+.32*fe(h+S.seed)),S.vx*=Math.exp(-1.9*l),S.vy*=Math.exp(-1.9*l),(S.x>Vt+S.r||S.x<-S.r)&&(S.x=S.x>Vt?1:Vt-1,S.y=19+Math.random()*38),S.y=Et(S.y,7,Qt-6)}lp(),Rg(l,h);for(let S of Rn)Bl(S,h,l);for(let S=0;S<kn.length;S++)Fl[S*4]=St(255,kn[S]*204),Fl[S*4+1]=St(255,Qi[S]*227),Fl[S*4+2]=St(255,pr[S]*255);Ol.needsUpdate=!0,mr.aspect.value=r/o,mr.sunSide.value=ar.value.x,mr.storm.value=Dn.damp(mr.storm.value,yt===4?1:yt===1?.46:0,4,l);let u=ot(0,a-ip),p=yt===4?Math.exp(-u/268)*(.74+.26*fe(u*.048)):0;mr.spark.value.z=p*1.64,Gs.style.display=p>.075?"block":"none",Gs.style.opacity=St(1,p*2.4)}function cp(a){yt!==a&&(rn(),yt=a,co=0,gr(),oi())}function Ug(a){if(!On||!na||a.button!==0||a.shiftKey)return!1;let l=a.clientX/r*Vt,h=a.clientY/o*Qt,u;if(On==="hand"){if(u=[...Rn].reverse().find(p=>zl(p,l,h)<p.r*1.27+2),!u)return an("\u62D6\u52A8\u4E91\u56E2\uFF0C\u6216\u9009\u62E9\u805A\u4E91\u6DFB\u4E00\u6735"),!0;dr=setTimeout(()=>cp(1),590)}return On==="form"&&(u=op(l/Vt,h/Qt,5.4)),M.setPointerCapture(a.pointerId),Ui={id:a.pointerId,x:l,y:h,o:u,sign:0,turns:0,t:a.timeStamp,stamp:-1e3,startX:l,startY:h},hp(a),!0}function Fg(a,l,h){let u=a.x+l*.5,p=a.y+h*.5,S=2.15*a.r,T=1.55*a.r;Ms(u,p,S,T,(b,A)=>{let N=St(1,A*3),D=Et(b%Vt-l*N,0,Vt-1.01),G=Et(Math.floor(b/Vt)-h*N,0,Qt-1.01),k=D|0,V=G|0,Z=D-k,oe=G-V,Se=k+V*Vt,we=(1-oe)*(kn[Se]*(1-Z)+kn[Se+1]*Z)+oe*(kn[Se+Vt]*(1-Z)+kn[Se+Vt+1]*Z);Qi[b]=St(1.35,Qi[b]+ot(0,kn[b]-we)*.12),Oi[b]=we}),Ms(u,p,S,T,b=>kn[b]=Oi[b])}function hp(a){let l=Ui;if(!l||a.pointerId!==l.id)return!1;let h=Et(a.clientX/r*Vt,1,Vt-2),u=Et(a.clientY/o*Qt,1,Qt-2),p=h-l.x,S=u-l.y,T=mt(p*sa(),S),b=ot(1,Math.ceil(T/1.9)),A=p/ot(.016,(a.timeStamp-l.t)*.001),N=S/ot(.016,(a.timeStamp-l.t)*.001);if(l.o&&T>.01){mt(h-l.startX,u-l.startY)>1&&clearTimeout(dr);let D=St(1,49/ot(.001,mt(A,N)));l.o.vx=A*D,l.o.vy=N*D,On==="hand"&&Ut(p)>.55&&(p*l.sign<0&&++l.turns===2&&rp(l.o),l.sign=p)}if(On==="breathe"&&T>.01){let D=Qd(h/Vt,u/Qt,2.6),G=D.clone().sub(Qd(l.x/Vt,l.y/Qt,2.6)).normalize();Re.value.set(D.x,D.z,G.x,G.z),Pg(new X(l.x,l.y,0),new X(h,u,0),G,a.timeStamp),!ys&&ni&&a.timeStamp-l.stamp>370&&(Pn(0,.82,322,.64,.28,!0),l.stamp=a.timeStamp)}for(let D=1;D<=b;D++){let G=l.x+p*D/b,k=l.y+S*D/b;if(l.o){let V=l.o;Fg(V,p/b,S/b),V.x+=p/b,V.y+=S/b,Ms(V.x,V.y,V.r*1.32,V.r*.93,(Z,oe)=>{Bn[Z]+=1.8*oe*p/b,zn[Z]+=1.8*oe*S/b}),lp()}else if(On==="mist")ap(G,k,.82);else if(On==="clear"){for(let V of[...Rn])zl(V,G,k)<V.r+4&&(Rn.splice(Rn.indexOf(V),1),Ms(V.x,V.y,V.r*1.7,V.r,(Z,oe)=>kn[Z]*=ot(0,1-8*oe)));Ms(G,k,13,12,(V,Z)=>{let oe=ot(0,1-5*Z);kn[V]*=oe,Qi[V]*=oe,pr[V]*=oe})}else if(On==="breathe"&&T>.01){Ms(G,k,13,13,(V,Z,oe,Se)=>{let we=12*Z/b;Bn[V]+=p*we,zn[V]+=S*we;let Le=(oe*S-Se*p*sa())/T;pr[V]=St(1,pr[V]+Z*T/b*(.07+.4*Math.pow(fe(Le*13),10)))});for(let V of Rn){let Z=ot(0,1-zl(V,G,k)/(V.r+11))*3.1/b;V.vx=Et(V.vx+p*Z,-50,50),V.vy=Et(V.vy+S*Z,-50,50)}}}return l.o&&T>.1&&Bl(l.o,H.value,.055),l.x=h,l.y=u,l.t=a.timeStamp,!0}function Og(a){return Ui?.id!==a.pointerId?!1:(clearTimeout(dr),Ui=null,!0)}function Jn(a){if(document.body.classList.remove("tuning"),Zt=-1,jd(""),vu(),ea(),_e=_e===a?-1:a,document.body.classList.toggle("guiding",_e>=0||Un===3),wu.visible=_e>=0,cu(_e),vt?.userData.stamp&&vt.geometry.dispose(),vt&&R.remove(vt),vt=null,Md(),Q("size").hidden=![11,12].includes(_e),_e>=0&&_e<Zr.length&&!pt.has(_e)&&![10,11,12,22].includes(_e)&&(vt=Zr[_e].clone(),(_e===3||_e===4)&&(vt.geometry=iu([_e,0,0,0,io(_e)])),vt.traverse(l=>{l.material=ta,l.castShadow=!1}),vt.visible=!1,R.add(vt)),document.querySelectorAll("[data-id]").forEach(l=>l.classList.toggle("on",+l.dataset.id===_e)),Q("hint").textContent=bu[_e]||(Un===3&&_e===-1?"\u81EA\u7531\u73AF\u7ED5 \xB7 \u5DE6\u952E\u8C03\u6574\u65B9\u5411\u548C\u4FEF\u4EF0 \xB7 \u53F3\u952E\u5E73\u79FB":_e===-1?"V \u5207\u6362\u9884\u8BBE \xB7 \u53F3\u952E\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u89C6\u89D2\u53EF\u81EA\u7531\u73AF\u7ED5":_e===10?"\u70B9\u51FB\u79FB\u9664\u7269\u4EF6  \xB7  Esc \u9000\u51FA":_i(_e)?"\u70B9\u8D77\u70B9 \u2192 \u8FDE\u70B9\u62D0\u5F2F \xB7 \u53F3\u952E\u6536\u5C3E \xB7 Esc \u9000\u51FA":_e===2?"\u70B9\u51FB\u6EAA\u6C34\u67B6\u6865  \xB7  \u81EA\u52A8\u8FDE\u63A5\u4E24\u5CB8":vi[_e]+([5,6].includes(_e)?"  \xB7  \u6309\u4F4F\u6D82\u753B":"  \xB7  \u70B9\u51FB\u653E\u7F6E  \xB7  R \u8F6C\u5411")+"  \xB7  \u53F3\u952E\u53D6\u6D88"),e.matches){let l=Q("hint");l.textContent=_e<0?"\u5355\u6307\u73AF\u7ED5 \xB7 \u53CC\u6307\u5E73\u79FB\u6216\u7F29\u653E":l.textContent.replace(/ *· *右键.*/,"").replace("R \u8F6C\u5411","\u70B9\u65CB\u8F6C").replace("\u6309\u4F4F","\u5355\u6307")}}let Lu={time:"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",undo:"M9 5L3 11l6 6M4 11h10q7 0 7 8",turn:"M4 10a8 8 0 1 1 2 8M4 4v6h6",remove:"M3 14L14 3l7 7-11 11H9zM8 9l7 7M9 21h12",home:"M3 11l9-8 9 8M6 9v12h12V9M10 21v-7h4v7",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",hide:"M2 12Q12-3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",guide:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 5 2l-2 2v1M12 17v.1"};function es(a,l,h,u){let p=document.createElement("button");return p.title=h,p.setAttribute("aria-label",h),p.id=l,p.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(Lu[l]||"M0 0")+'"/></svg>',p.onclick=u,a.append(p),p}let zi=Q("nav");Hs(zi,"\u4E0A\u5348 \u25BE",()=>{Q("skyPanel").hidden=!Q("skyPanel").hidden},"time").title="\u65E5\u7167\u4E0E\u4E91\u96E8",es(zi,"home","\u56DE\u5230\u521D\u59CB\u89C6\u89D2",()=>{Un=2,document.body.classList.toggle("guiding",_e>=0),gr(),En.set(y&&r<o?1.34:0,0,0),vs=.06,Ki=y?1.62:1.39,cr()}),es(zi,"guide","\u8425\u9020\u624B\u8BB0\u4E0E\u91CD\u7F6E",()=>Q("help").showModal()),es(zi,"hide","\u9690\u85CF\u6216\u663E\u793A\u754C\u9762",()=>{Jn(-1),document.body.classList.toggle("clean")}),es(zi,"full","\u5168\u5C4F",async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{an(e.matches?"\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F":"\u6309 F11 \u8FDB\u5165\u5168\u5C4F")}}),Q("legacy").onclick=()=>{let a=JSON.parse(localStorage.getItem("xishan-v14")||localStorage.getItem("xishan-v13")||localStorage.getItem("xishan-v12")||localStorage.getItem("xishan-v11")||localStorage.getItem("xishan-v10")||localStorage.getItem("xishan-v9")||localStorage.getItem("xishan-v8")||localStorage.getItem("xishan-v7")||localStorage.getItem("xishan-v6")||localStorage.getItem("xishan-v5")||localStorage.getItem("xishan-v4")||localStorage.getItem("xishan-v3")||localStorage.getItem("xishan-v1")||"null");if(!a)return Q("legacy").textContent="\u672A\u627E\u5230\u65E7\u5B58\u6863";rn(),a.items?Mu(a):ji(a),Q("help").close(),Jn(-1)};for(let[a,l]of[["demo",jr],["reset",Wd],["blank",[]]])Q(a).onclick=()=>{rn(),ji(l),Q("help").close(),Jn(-1)};await i(76,"\u4FEE\u6865\u7B51\u5C4B");let Mo=new Ps,So=new Ds(-3,3,3,-3,.1,50);Mo.add(z.clone(),I.clone()),v.setSize(160,140),v.setClearColor(0,0),Zr.forEach((a,l)=>{let h=a.clone();Mo.add(h);let u=new Ai().setFromObject(h),p=u.getCenter(new X),S=u.getSize(new X);if(So.position.set(6,5,11).add(p),So.lookAt(p),So.zoom=5/ot(S.x+S.z*.35,S.y+S.z*.39),So.updateProjectionMatrix(),v.render(Mo,So),l===10||l===22){Mo.remove(h);return}let T=document.createElement("button");T.innerHTML='<img alt="" src="'+M.toDataURL()+'">'+vi[l],T.dataset.id=l,T.onclick=()=>Jn(l),Q("bar").append(T),Mo.remove(h)}),Q("bar").insertAdjacentHTML("beforeend",'<i></i><div id="tools"></div>');let up=()=>{if(_i(_e))return vu();$r=($r+1)%4,vt&&(vt.rotation.y=$r*et/2),an("\u671D\u5411 "+$r*90+"\xB0")};es(Q("tools"),"turn","\u65CB\u8F6C\u7269\u4EF6 R",up),es(Q("tools"),"undo","\u64A4\u9500 Ctrl+Z",Su),es(Q("tools"),"remove","\u79FB\u9664",()=>Jn(10)).dataset.id=10,es(Q("tools"),"move","\u81EA\u7531\u6D4F\u89C8",()=>Jn(-1)).innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/></svg>';let Du={\u8425\u9020:[0,35,37,36,24,1,2,23,8,7,13],\u5C71\u6C34:[6,9,26,34,11,12],\u8349\u6728:[3,4,5,19,20,25,31,32,33],\u751F\u7075:[14,15,16,21,27,30],\u519C\u4E8B:[17,18,38,39,28,29]};function fp(a){Q("tray")&&(Q("tray").scrollLeft=0,document.body.classList.contains("folded")&&Q("fold").click());for(let l of document.querySelectorAll("#bar>button,#tray>button")){let h=Du[a].indexOf(+l.dataset.id);l.hidden=h<0,l.style.order=h}Q("tools").style.order=101,Q("bar").querySelector("i").style.order=100;for(let l of Q("tabs").children)l.classList.toggle("on",l.textContent===a);Jn(-1)}function Hs(a,l,h,u){let p=document.createElement("button");return p.textContent=l,p.onclick=h,p.id=u||l,a.append(p),p}for(let a in Du)Hs(Q("tabs"),a,()=>fp(a));Hs(Q("tools"),"\u91CD\u505A",()=>Su(!0),"redo"),Hs(Q("tools"),"\u9009\u53D6",()=>Jn(22),"inspect").dataset.id=22;function gr(){ao(),Q("weather").textContent=["\u6674\u65E5","\u7EC6\u96E8","\u98D8\u96EA","\u8584\u96FE","\u96F7\u96E8","\u591A\u4E91"][yt]+" \u25BE",fo(),Q("wind").textContent=Zn?"\u6709\u98CE":"\u65E0\u98CE",Q("time").classList.toggle("on",Cn),Q("camera").textContent=["\u659C\u4FEF \u25BE","\u9876\u89C6 \u25BE","\u8FD1\u5730 \u25BE","\u81EA\u7531 \u25BE"][Un],Q("camera").classList.toggle("on",Un===3),Array.from(Q("views").children).forEach((a,l)=>a.classList.toggle("active",[2,0,1,3][l]===Un))}function dp(a){a===3&&(Un!==3&&(go=xo()),Jn(-1)),Un=a,document.body.classList.toggle("guiding",a===3||_e>=0),Q("views").hidden=!0,gr(),cr(),a===3?Q("hint").textContent=e.matches?"\u5355\u6307\u73AF\u7ED5 \xB7 \u53CC\u6307\u5E73\u79FB\u6216\u7F29\u653E":"\u81EA\u7531\u73AF\u7ED5 \xB7 \u5DE6\u952E\u62D6\u52A8\u8C03\u6574\u65B9\u5411\u548C\u4FEF\u4EF0 \xB7 \u53F3\u952E\u5E73\u79FB \xB7 \u9009\u5DE5\u5177\u9501\u5B9A\u955C\u5934":_e===-1&&(Q("hint").textContent="V \u5207\u6362\u89C6\u89D2 \xB7 \u53F3\u952E\u62D6\u52A8\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E")}Hs(zi,"\u8FD1\u5730",()=>{Q("views").hidden=!Q("views").hidden},"camera").title="\u9009\u62E9\u89C6\u89D2 \xB7 V \u5207\u6362\u9884\u8BBE",Array.from(Q("views").children).forEach((a,l)=>a.onclick=()=>dp([2,0,1,3][l])),document.addEventListener("pointerdown",a=>{a.target.closest("#views,#camera")||(Q("views").hidden=!0)}),Z0(),ig(),Hs(zi,"\u6674\u65E5",()=>{Q("skyPanel").hidden=!Q("skyPanel").hidden},"weather").title="\u5207\u6362\u5929\u6C14",lg(),Hs(zi,"\u6709\u98CE",()=>{rn(),Zn=!Zn,gr(),ks()},"wind"),Q("radius").oninput=a=>{je=+a.target.value,Q("width").textContent=je.toFixed(1)},Q("interact").onclick=()=>Yd(fn),Q("delete").onclick=()=>Zd(fn),Q("spin").onclick=()=>{if(fn<0)return;rn();let a=ze[fn];ze[fn]=[...a.slice(0,3),(a[3]+1)%4,...a.slice(4)];let l=fn;ji(ze),Tu(l)},Q("tidy").onclick=bg,Q("close").onclick=ea,gr(),fp("\u8425\u9020"),Jn(-1),_u(),window.onresize=_u;let li=new Map,ra,Ws=!1,bo=0,ts=!1,kl=!1,pp=()=>{let[a,l]=li.values();return mt(a.clientX-l.clientX,a.clientY-l.clientY)},mp=()=>{let[a,l]=li.values();return[(a.clientX+l.clientX)/2,(a.clientY+l.clientY)/2]};function Nu(a,l){let h=Fn/o,u=l/J(xo());En.x-=h*(a*fe(vs)+u*J(vs)),En.z-=h*(-a*J(vs)+u*fe(vs)),En.clampLength(0,29.5)}function xr(){clearTimeout(dr),Ui=null,li.clear(),kl=Ws=ts=ur=!1,bo=0,vt&&(vt.visible=!1)}window.addEventListener("blur",xr),M.oncontextmenu=a=>a.preventDefault(),M.addEventListener("touchmove",a=>{a.cancelable&&a.preventDefault()},{passive:!1}),M.onpointerdown=a=>{if(a=f(a),!(li.size>=2)){if(M.setPointerCapture(a.pointerId),li.set(a.pointerId,a),li.size===2){clearTimeout(dr),Ui=null,bo=pp(),kl=Ws=!0,ts=!1,vt&&(vt.visible=!1);return}ra=a,Ws=!1,ur=!1,ts=!1,!Ug(a)&&(ts=[5,6,11,12,19,25,33].includes(_e)&&!a.shiftKey&&!a.button&&a.pointerType!=="touch",ts&&Ul(a,!0))}},M.onpointermove=a=>{a=f(a);let l=li.get(a.pointerId);if(!l){!On&&a.pointerType!=="touch"&&Nl(a);return}if(li.size===2){let[S,T]=mp();li.set(a.pointerId,a);let[b,A]=mp(),N=pp();if(bo>2&&N>2){Nu(b-S,A-T);let D=Fn;Ki=Et(Ki*N/bo,.83,5.6),cr(),Nu((b-r/2)*(1-D/Fn),(A-o/2)*(1-D/Fn)),cr()}bo=N;return}if(li.set(a.pointerId,a),kl||hp(a))return;let h=a.pointerType==="touch",u=a.clientX-l.clientX,p=a.clientY-l.clientY;if(mt(a.clientX-ra.clientX,a.clientY-ra.clientY)>(h?8:5)&&(Ws=!0),h&&Ws&&!ts&&[5,6,11,12,19,25,33].includes(_e)&&!On&&(ts=!0,Ul(ra,!0)),ts){let S=St(h?4:20,ot(1,Math.ceil(mt(u,p)*Fn/o/([11,12].includes(_e)?je*.51:.24))));for(let T=1;T<=S;T++)Ul({clientX:l.clientX+u*T/S,clientY:l.clientY+p*T/S},!0);return}if(Ws){if(_i(_e)&&(zs.visible=!1,$i.forEach(S=>S.visible=!1)),vt&&(vt.visible=!1),ra.button===2||a.shiftKey||h&&!(Un===3&&_e<0))Nu(u,p);else if(ra.button===1||Un===3&&_e<0)vs-=u*.007,Un===3&&(go=Et(go+p*.005,.45,1.555));else{Nl(a);return}cr()}},M.onpointerup=a=>{if(a=f(a),!!li.delete(a.pointerId)){if(kl){li.size||xr();return}Og(a)||On&&a.button===0||(!Ws&&a.button===2&&(_e>=0||On)?Jn(-1):!Ws&&!ts&&!a.button&&!a.shiftKey&&Ul(a),ts=!1)}},M.onpointercancel=xr,M.onlostpointercapture=a=>{li.has(a.pointerId)&&xr()},M.onpointerleave=()=>{(pt.has(_e)||_e===17)&&(Zt=-1,un.visible=!1),vt&&(vt.visible=!1),_i(_e)&&(zs.visible=!1,$i.forEach(a=>a.visible=!1))},M.onwheel=a=>{Ki=Et(Ki*Math.exp(-a.deltaY*.001),.83,5.6),cr(),Nl(f(a))},window.onkeydown=a=>{Q("help").open||Q("recovery").open||(a.key==="Escape"&&(Q("skyPanel").hidden=!0,Jn(-1),document.body.classList.remove("clean")),a.code==="KeyR"&&up(),a.code==="KeyV"&&dp(Un===3?2:(Un+1)%3),a.ctrlKey&&["KeyZ","KeyY"].includes(a.code)&&(a.preventDefault(),Su(a.shiftKey||a.code==="KeyY")))};let ni,aa,Uu,gp=[],xp=0,_p=-1;function vp(a,l){let h=ni,u=h.createBufferSource(),p=h.createBiquadFilter(),S=h.createGain();return u.buffer=Uu,u.loop=!0,p.type="bandpass",p.frequency.value=a,p.Q.value=l,u.connect(p).connect(S).connect(aa),S.gain.value=0,[u,S.gain]}function Pn(a,l,h,u,p,S=!1){let T=ni,b=T.currentTime+a,A,N;if(S)[A,N]=vp(h,u);else{A=T.createOscillator();let D=T.createGain();N=D.gain,A.frequency.setValueAtTime(h,b),A.frequency.exponentialRampToValueAtTime(u,b+l),A.connect(D).connect(aa)}N.setValueAtTime(1e-5,b),N.linearRampToValueAtTime(p,b+St(.07,l*.18)),N.exponentialRampToValueAtTime(1e-5,b+l),A.start(b),A.stop(b+l+.02)}function _r(a){if(ys||!ni)return;let l=ni.currentTime;if(a==="thunder"){Pn(.48,2.8,139,.57,1.32,!0),Pn(.65,4.4,64,1.1,1.88,!0),Pn(.78,.81,380,.39,.32,!0),Pn(1.52,3,87,.7,.88,!0);return}l-_p<.105||(_p=l,a==="water"?(Pn(0,.38,1660,.72,.055,!0),Pn(.017,.16,355,791,.037),Pn(.073,.14,493,997,.022)):a==="build"?(Pn(0,.2,640,1,.28,!0),Pn(0,.18,236,105,.12),Pn(.06,.19,658,615,.024)):Pn(0,.21,520,271,.058))}function Bg(a){if(ys||!ni)return;let l=yt===4?1:yt===1?.59:0,h=(1-xn.value)*(.4+.6*Math.exp(-Ut(Ue(En.x,En.z))*.09)),u=[.13*h,.043*h,Zn?.1+.044*J(a*.0013)+l*.15:0,l*.16,l*.068];if(gp.forEach((p,S)=>p.setTargetAtTime(u[S],ni.currentTime,.28)),a>xp){if(xp=a+2200+Math.random()*4400,l||xn.value>.42)return;if(Cn)for(let p=0;p<6;p++)Pn(p*.089,.083,3710,3890,.006);else{let p=1670+Math.random()*850;Pn(0,.26,p,p*1.48,.021),Pn(.215,.23,p*1.44,p*.96,.016),Pn(.51,.17,p*1.1,p*1.5,.012)}}}Lu.sound="M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12",es(zi,"sound","\u73AF\u5883\u58F0\u4E0E\u4EA4\u4E92\u97F3\u6548",async()=>{if(!ni){let a=ni=new AudioContext;aa=a.createGain(),aa.gain.value=.6;let l=a.createDynamicsCompressor();aa.connect(l).connect(a.destination),Uu=a.createBuffer(1,a.sampleRate*6,a.sampleRate);let h=Uu.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1;for(let u of[480,2020,193,1200,5350]){let[p,S]=vp(u,.78);gp.push(S),p.start(0,Math.random()*4)}}ys=!ys,await(ys?ni.suspend():ni.resume()),Q("sound").classList.toggle("on",!ys),Q("sound").setAttribute("aria-pressed",String(!ys))});let yp=[];for(let a=0;a<52;a++)yp.push(m()*25-12,m()*2+.6,m()*24-12);let ki=new Ba(new on().setAttribute("position",new Dt(yp,3)),new Pr({size:.082,color:16775048,transparent:!0}));R.add(ki);let Vi=new In;R.add(Vi);function zg(){Vi.clear();for(let a of sn.children){let l=ze[a.userData.index][0];if(l===24)for(let h=0;h<3;h++)for(let u of[-1,1]){let p=new Is(Gl),S=1.67-h*.292;p.position.set(u*S*.874,1.44+h*2.28,S*.9).applyAxisAngle(new X(0,1,0),a.rotation.y).add(a.position),p.scale.setScalar(1.45),Vi.add(p)}if(l===35||l===37)for(let h of[-1,1]){let u=new Is(Gl);if(u.position.set(h*(l===35?1.14:.984),l===35?1.937:1.65,l===35?1.553:.456).applyQuaternion(a.quaternion).add(a.position),u.scale.setScalar(1.55),Vi.add(u),Vi.children.filter(p=>p.isLight).length<8){let p=new Lr(16753479,1.8,3.6);p.position.copy(u.position),Vi.add(p)}}if([0,7].includes(l))for(let h of l===7?[.43]:[-1.13,1.13]){let u=new jt(kg,Vg);u.position.set(h,l===7?1.37:1.64,l===7?0:1.28).multiply(a.scale).applyAxisAngle(new X(0,1,0),a.rotation.y).add(a.position),Vi.add(u);let p=new Is(Gl);if(p.position.copy(u.position),p.position.y+=.08,p.scale.setScalar(1.1),l===7&&Vi.add(p),Vi.children.filter(S=>S.isLight).length<8){let S=new Lr(16748091,1.45,3.45);S.position.copy(u.position),Vi.add(S)}}}}let kg=new Ir(.17,10,7),Vg=new di({color:16756025});I.shadow.radius=1.85,I.position.set(-38,30,-14),I.shadow.camera.far=146,I.shadow.camera.updateProjectionMatrix(),z.color.set(12244735),z.groundColor.set(11772111);let Fu=new Dr(16768673,.62);Fu.position.set(5,6,8),R.add(Fu);let oa=new cs(document.createElement("canvas"));oa.image.width=oa.image.height=960,oa.flipY=!1;function Gg(){let a=oa.image.getContext("2d");a.fillStyle="white",a.fillRect(0,0,960,960);function l(h,u,p,S){a.save(),a.translate(480+h*12,480+u*12),a.scale(p*12,S*12);let T=a.createRadialGradient(0,0,0,0,0,1);T.addColorStop(0,"#000d"),T.addColorStop(.48,"#0006"),T.addColorStop(1,"#0000"),a.fillStyle=T,a.fillRect(-1,-1,2,2),a.restore()}for(let[h,u,p,S]of ze){if([11,12,14,15,16,17,21,27,30,31,32,33].includes(h))continue;let T=h===35?3.86:h===37?1.83:h===34?2.05:h===26?1.88:h===24?3.2:h===23?3.9:[2.1,1.5,3.9,1.83,1.6,.91,.74,.68,1.1,1.11][h]||.92,b=h===2||h===23?1.63:_i(h)?.42:h===35?2.23:h===37?.87:T*.88;l(h===2||h===23?Ge(p):u,p,S%2?b:T,S%2?T:b)}oa.needsUpdate=!0}function Hg(a){let l=a.onBeforeCompile;a.onBeforeCompile=h=>{l.call(a,h),h.uniforms.yearTint=ro,h.uniforms.snowCover=xn,h.uniforms.cloudTime=H,h.uniforms.cloudCover=to,h.uniforms.shadowCenter=or,h.uniforms.evening=Vr,h.uniforms.season=Od,h.uniforms.twi=xe,h.uniforms.aoTex={value:oa},h.vertexShader=`varying vec3 valley;
`+h.vertexShader.replace("#include <project_vertex>",`
#ifdef USE_INSTANCING
valley=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
valley=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
#include <project_vertex>`),h.fragmentShader=`varying vec3 valley;uniform float twi;uniform float season;uniform vec4 yearTint;uniform float snowCover,cloudTime,cloudCover,shadowCenter,evening;uniform sampler2D aoTex;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
vec3 P=valley;
float patchLight=.57+.22*sin(.48*P.x+.52*P.z+cloudTime*.065)+.18*cos(.94*P.z-.21*P.x)+.14*sin(.71*P.z-.8*P.x-cloudTime*.046);
float cloud=.53+.26*sin(.34*P.x+.19*P.z-cloudTime*.093)+.24*sin(.43*P.z-.21*P.x-cloudTime*.034);
float shadowDelta=P.x-shadowCenter+2.*sin(P.z*.57+cloudTime*.29);
outgoingLight*=1.-cloudCover*(.34*smoothstep(.35,.77,cloud)+.36*exp(-shadowDelta*shadowDelta*.053));
outgoingLight=outgoingLight*mix(vec3(1.),vec3(1.68,.91,.73),evening)+evening*vec3(.020,.006,.006)*smoothstep(.11,.9,cloud);
float pool=smoothstep(.13,.91,patchLight);
float edge=smoothstep(23.,39.,length(P.xz));
float contact=texture2D(aoTex,P.xz/80.+.5).r;
outgoingLight*=mix(1.,.32+.68*contact,1.-smoothstep(.38,1.68,P.y));
outgoingLight*=mix(vec3(.41,.59,.83),vec3(1.45,1.29,.99),pool);
outgoingLight*=mix(vec3(1.),vec3(.36,.56,.74),edge);
outgoingLight+=vec3(.014,.019,.04)*edge;
${a===Wt.material||a===hu?"#define SKIP_SEASON":""}
#ifndef SKIP_SEASON
vec3 src=diffuseColor.rgb;
float vegetation=smoothstep(.002,.035,src.g-max(src.r,src.b)*.97)*smoothstep(.06,.24,(src.g-src.b)/max(.01,src.g));
float autumn=${a===uu?"0.":"yearTint.z"};
float winter=snowCover;
float patchHue=.5+.28*sin(1.25*P.x+.33*P.z)+.22*cos(.88*P.z-1.04*P.x);
float woodiness=smoothstep(.87,2.1,P.y);
float value=dot(outgoingLight,vec3(.29,.62,.09));
vec3 goldenLeaf=mix(vec3(1.42,.91,.20),vec3(2.35,.39,.088),woodiness*patchHue);
vec3 newLeaf=outgoingLight*vec3(.65,.92,.93);
outgoingLight=mix(outgoingLight,newLeaf,yearTint.y*vegetation);
outgoingLight=mix(outgoingLight,vec3(.18,.78,.29)*value*1.57,yearTint.y*smoothstep(.1,.36,src.r-src.g)*smoothstep(.16,.42,src.b)*woodiness);
outgoingLight=mix(outgoingLight,goldenLeaf*value,autumn*vegetation*mix(.38+.53*patchHue,.99,woodiness));
outgoingLight=mix(outgoingLight,vec3(1.84,.36,.08)*value,autumn*smoothstep(.13,.44,src.r-src.g)*smoothstep(.19,.37,src.b)*woodiness);
outgoingLight=mix(outgoingLight,outgoingLight*vec3(.61,.71,.86),winter*vegetation);
float cover=max(winter,.56*(1.-step(.1,abs(season-2.))));
if(cover>.01&&P.y>.09){
 float slope=abs((vec4(normal,0.)*viewMatrix).y);
 float dust=smoothstep(.56,1.,slope)*(.47+.12*sin(3.*P.x+P.z)+.12*cos(P.z*5.));
 dust=mix(dust,max(dust,vegetation*(.36+.46*slope)),winter);
 dust=max(dust,winter*slope*.65);
 dust*=.83+.17*patchHue;
 outgoingLight=mix(outgoingLight,vec3(.69,.78,.89)*(.38+pool*.25+.24*min(1.,value*6.))*mix(1.,.09,twi),min(.94,dust*cover*1.1));
}
#endif
#include <opaque_fragment>`)},a.customProgramCacheKey=()=>a.uuid}for(let a of[de,Qe,Wt.material,su,Ml,hu,uu,lu,ou])Hg(a);let Vl=document.createElement("canvas");Vl.width=Vl.height=128;let Ou=Vl.getContext("2d"),Mp=Ou.createRadialGradient(64,64,0,64,64,64);for(let[a,l]of[[0,"#ffffffff"],[.075,"#fff9cfef"],[.15,"#ffe99b88"],[.38,"#ffc45b38"],[1,"#ffbb4a00"]])Mp.addColorStop(a,l);Ou.fillStyle=Mp,Ou.fillRect(0,0,128,128);let Sp=new cs(Vl);ki.material.map=Sp,ki.material.blending=Za,ki.material.depthWrite=!1;let Gl=new Ar({map:Sp,depthTest:!0,depthWrite:!1,blending:Za,opacity:.54}),bp="",Tp=0;v.shadowMap.autoUpdate=!1;let Bu=new Hn(640,360),wp=new rt,Ap=new Ps,Hl=new In,Ep=new Wa(16773071,9218484,1.65);Hl.scale.y=-1,Ap.add(Hl,Ep);let Cp=-1,zu="";function Wg(a,l){wp.set(a,l);let h=[hr,a,l,vs,Un,Mi,go,Fn,En.x,En.z,Cn,yt,Math.floor(ln*2)].join(",");if(zu!==h){if(zu=h,Cp!==hr){Hl.clear();for(let u of sn.children)[0,1,2,3,4,7,8,23,24,26,34,35,36,37].includes(ze[u.userData.index][0])&&Hl.add(u.clone());Cp=hr}Ep.intensity=Cn?.15:1.63,Bu.setSize(Math.round(a*(y?.3:.4)),Math.round(l*(y?.3:.4))),v.setRenderTarget(Bu),v.render(Ap,O)}}let Wl=new Hn(2,2,{samples:y?0:2,depthTexture:new qi(2,2),type:v.extensions.has("EXT_color_buffer_float")?gi:Wn}),Rp=y?6:10,Pp=new Ps,Xg=new Ds(-1,1,1,-1,0,1),ku={raw:{value:Wl.texture},depthMap:{value:Wl.depthTexture},px:{value:new rt},scale:{value:0}};Pp.add(new jt(new Ci(2,2),new pi({uniforms:ku,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
varying vec2 p;
uniform sampler2D raw,depthMap;
uniform vec2 px;
uniform float scale;
float depth(vec2 q){return texture2D(depthMap,q).x*179.9;}
void main(){
float z=depth(p);
vec3 c=texture2D(raw,p).rgb,glow=vec3(0.),blur=vec3(0.);
float ao=0.;
const float taps=${Rp}.0;
for(int i=0;i<${Rp};i++){
 float f=(float(i)+.5)/taps;
 vec2 d=vec2(cos(f*24.),sin(f*24.))*px*scale;
 vec2 r=d*(.055+.54*f*f);
 float a=z-depth(p+r),b=z-depth(p-r);
 float m=max(a,b);
 ao+=smoothstep(.035,.27,a+b)*(1.-smoothstep(.45,2.,m));
 vec2 tap=p+d*(.026+f*.38);
 vec3 light=texture2D(raw,tap).rgb;
 glow+=min(vec3(2.),max(light-.68,0.))*(1.-smoothstep(.035,.19,depth(tap)-z))*(1.-f*.73);
 blur+=texture2D(raw,p+d*f*.094).rgb;
}
c=mix(c,blur/taps,.20*smoothstep(.4,.53,abs(p.y-.48)));
c*=1.-min(.58,ao*.88/taps);
c+=glow*.21/taps;
c*=1.09-.72*dot(p-.5,p-.5);
c=mix(vec3(dot(c,vec3(.24,.65,.11))),c,.87);
c=c*(1.34*c+.73)/(c*(1.28*c+.79)+.61);
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`})));function qg(){let a=M.width,l=M.height;Wl.setSize(a,l),ku.px.value.set(1/a,1/l),ku.scale.value=l/Fn;let h=v.shadowMap.needsUpdate;v.shadowMap.needsUpdate=!1,Wg(a,l),v.shadowMap.needsUpdate=h,v.setRenderTarget(Wl),v.render(R,O),v.setRenderTarget(null),v.render(Pp,Xg),na&&(v.autoClear=!1,v.clearDepth(),v.render(Eu,O),v.autoClear=!0)}await i(94,"\u4E91\u5F00\u89C1\u65E5");let Ip=!0;function Lp(a){if(requestAnimationFrame(Lp),a-Tp<30)return;Tp=a,sg(a),cg(a),Ng(a),og(a);let l=hr+ze.length+"-"+Cn+"-"+Kr.length+"-"+ze.at(-1);bp!==l&&(v.shadowMap.needsUpdate=!0,bp=l,fg(),_g(),zg(),De(ze),Gg()),Vi.visible=Cn,ki.visible=xn.value<.44&&yt!==4&&(Cn||ze.filter(h=>h[0]===3).length>=3),ki.material.color.set(Cn?16774806:16761793),ki.material.opacity=.72+.27*J(a*.003),ki.position.set(.5*J(a*7e-4),.22*J(a*.001),.3*fe(a*7e-4)),ki.rotation.y=a*5e-5,Qh(a),au.value.w*=.91,yl.value.z*=.89,Tl.value=yt===4?1.8:Zn?1:0,yg(a),Ag(),fn>=0&&Jd(fn),qg(),Ip&&(Ip=!1,i(100,"\u5C0F\u7B51\u5DF2\u5907").then(()=>{let h=Q("boot");h.classList.add("out"),setTimeout(()=>h.remove(),450)}))}requestAnimationFrame(Lp);function Vu(){let a=Dd[Mi];Q("seasonKey").textContent=a+" \u25BE",Q("seasonName").textContent=a,Q("seasonState").textContent=yi?"\u8F6E\u8F6C":"\u56FA\u5B9A",Q("cycleToggle").setAttribute("aria-pressed",String(yi)),Q("dial").style.setProperty("--angle",Mi*90+"deg");for(let l of document.querySelectorAll("[data-season]"))l.setAttribute("aria-pressed",String(+l.dataset.season===Mi))}function Dp(){Q("clockKey").textContent=Q("readTime").textContent=Q("clock").textContent,Q("periodLabel").textContent=Q("periods").children[Al()].textContent,Q("scrub").value=Math.floor(ln*60),Q("dayToggle").innerHTML=Li?"\u2161":"\u25B6",Q("dayToggle").setAttribute("aria-pressed",String(Li));let a=3+154*ln/24,l=Et(6+25*((a-80)/52)**2,6,36);Q("sunTick").setAttribute("transform","translate("+a+","+l+")")}function Yg(){let a=Q("bar"),l=document.body,h=document.createElement("div");h.id="tray";let u;h.addEventListener("pointerdown",A=>{!c||A.pointerType!=="touch"||(u={id:A.pointerId,x:f(A).clientX,left:h.scrollLeft})}),h.addEventListener("pointermove",A=>{if(!u||A.pointerId!==u.id)return;let N=f(A).clientX-u.x;!u.dragging&&Math.abs(N)>6&&(u.dragging=!0,h.setPointerCapture(A.pointerId)),u.dragging&&(h.scrollLeft=u.left-N)}),h.addEventListener("pointerup",()=>{u=null}),h.addEventListener("pointercancel",()=>{u=null});let p=Q("fold");function S(A){l.classList.toggle("folded",A),p.setAttribute("aria-expanded",String(!A)),p.setAttribute("aria-label",A?"\u5C55\u5F00\u7269\u4EF6\u680F":"\u6536\u8D77\u7269\u4EF6\u680F")}p.onclick=()=>S(!l.classList.contains("folded")),Q("orientationKey").onclick=()=>{s=s==="portrait"?"landscape":"portrait";try{localStorage.setItem(n,s)}catch{}xr(),_u()},Q("full").hidden=!document.fullscreenEnabled,window.addEventListener("orientationchange",xr);let T=[...a.querySelectorAll(":scope > button")];function b(){e.matches?(a.insertBefore(h,a.querySelector("i")),h.append(...T)):(h.replaceWith(...T),S(!1),l.classList.remove("menu","yearOpen","tuning"))}b(),e.addEventListener("change",b),Q("menuKey").onclick=()=>l.classList.toggle("menu"),Q("seasonKey").onclick=()=>l.classList.toggle("yearOpen"),Q("clockKey").onclick=()=>Q("readTime").click(),Q("tune").onclick=()=>l.classList.toggle("tuning"),Q("restoreUI").onclick=()=>l.classList.remove("clean"),document.addEventListener("pointerdown",A=>{if(!e.matches)return;let N=D=>A.target.closest(D);N("#menuKey,#nav")||l.classList.remove("menu"),N("#seasonKey,#seasons")||l.classList.remove("yearOpen"),N("#skyPanel,#clockKey,#weather")||(Q("skyPanel").hidden=!0),N("#styleBox,#tune")||l.classList.remove("tuning")},!0),zi.addEventListener("click",()=>l.classList.remove("menu")),M.addEventListener("webglcontextlost",A=>{A.preventDefault(),oi(),Q("recovery").showModal()}),Q("reloadGame").onclick=()=>location.reload(),document.addEventListener("visibilitychange",()=>{document.hidden?(oi(),xr()):(xs=0,v.shadowMap.needsUpdate=!0)})}function Zg(){let a={\u8349\u6728:"M12 21v-8M3 15l6-7H6l6-6 6 6h-3l6 7H3ZM7 21h10",\u8425\u9020:"M2 10l10-7 10 7M4 10h16M6 10v10m12-10v10M3 20h18M10 20v-6h4v6",\u5C71\u6C34:"M2 16L10 4l6 9 3-4 4 7M3 20q3-2 6-1t6 0 6 0",\u751F\u7075:"M8 13q4-6 8 0t-4 6q-9 0-4-6ZM4 8q3 0 2 4Q2 12 4 8M9 3q3 1 1 5Q6 7 9 3M15 3q3 4-1 5-2-4 1-5M20 8q2 4-2 4-1-4 2-4",\u519C\u4E8B:"M12 20v-7Q5 14 3 6q8 0 9 7 1-10 10-10-1 8-10 10M5 21q7-4 14 0"};for(let T of Q("tabs").children)T.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24"><path d="'+a[T.id]+'"/></svg>');for(let[T,b,A]of[["redo","M15 3l6 6-6 6M21 9H11Q3 9 3 20","\u91CD\u505A"],["inspect","M4 3l16 9-7 1 4 7-3 1-4-7-4 5z","\u9009\u53D6"]]){let N=Q(T);N.title=A,N.setAttribute("aria-label",A),N.innerHTML='<svg viewBox="0 0 24 24"><path d="'+b+'"/></svg>'}Q("nav").prepend(Q("camera"),Q("weather"),Q("wind")),Q("nav").append(Q("sound"),Q("hide"),Q("full"),Q("guide")),Q("year").hidden=!0,Q("time").hidden=!0,Q("readTime").onclick=()=>Q("time").click(),Q("dayToggle").onclick=()=>Q("playDay").click(),Q("scrub").onpointerdown=()=>rn(),Q("scrub").oninput=T=>{ln=T.target.value/60,Li=!1,fo()},Q("scrub").onchange=oi,Q("cycleToggle").onclick=()=>{rn(),yi=!yi,xs=0,ao(),oi()};function l(T){T===Mi&&!yi||Q("months").children[T+1].click()}let h=Q("dial"),u=-1,p=-1;function S(T){let[b,A]=g(T,h),N=b-.5,D=A-.5;mt(N,D)<.21||(p=(Math.round(Math.atan2(N,-D)*2/et)+4)%4,h.style.setProperty("--angle",p*90+"deg"))}h.onpointerdown=T=>{T.target.closest("#cycleToggle")||T.button||(u=T.pointerId,p=-1,h.setPointerCapture(u),S(T))},h.onpointermove=T=>{u===T.pointerId&&S(T)},h.onpointerup=T=>{u===T.pointerId&&(u=-1,p>=0&&l(p))},h.onpointercancel=()=>{u=-1,Vu()};for(let T of document.querySelectorAll("[data-season]"))T.onclick=b=>{b.detail||l(+T.dataset.season)};Q("hint").setAttribute("aria-live","polite"),Dp(),Vu()}Zg(),zp(Q,es,Lu,an),Yg(),Bp({$:Q,snapshot:Dl,crops:pt,styles:ps,validIds:new Set(Object.values(Du).flat().filter(a=>![18,38,39].includes(a))),apply(a){rn(),Jn(-1),Mu(a),Q("help").close(),an("\u5DF2\u8F7D\u5165\u5C71\u8C37 \xB7 \u53EF\u64A4\u9500")}})}BM().catch(i=>{throw Q("bootText").textContent="\u5C71\u8C37\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F",Q("retry").hidden=!1,console.error(i),i});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
