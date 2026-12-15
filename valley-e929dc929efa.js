(()=>{var h1=0,Vp=1,f1=2;var Ro=1,d1=2,nl=3,Kr=0,Pi=1,Rn=2,Po=0,il=1,sl=2,Hp=3,Wp=4,p1=5;var Io=100,m1=101,g1=102,x1=103,_1=104,v1=200,y1=201,M1=202,S1=203,Xp=204,qp=205,b1=206,w1=207,T1=208,A1=209,E1=210,C1=211,R1=212,P1=213,I1=214,yh=0,Mh=1,Sh=2,ka=3,bh=4,wh=5,Th=6,Ah=7,$h=0,L1=1,D1=2,Js=0,Yp=1,Zp=2,Jp=3,Kp=4,$p=5,jp=6,Qp=7;var em=300,Lo=301,rl=302,jh=303,Qh=304,Eh=1e3,Ws=1001,Ch=1002,Hn=1003,N1=1004;var Nc=1005;var ti=1006,ef=1007;var Mr=1008;var Si=1009,tm=1010,nm=1011,ol=1012,tf=1013,As=1014,Ui=1015,Yi=1016,nf=1017,sf=1018,Do=1020,im=35902,sm=35899,rm=1021,om=1022,Es=1023,gr=1026,Sr=1027,al=1028,rf=1029,$r=1030,of=1031;var af=1033,Uc=33776,Fc=33777,Oc=33778,Bc=33779,lf=35840,cf=35841,uf=35842,hf=35843,ff=36196,df=37492,pf=37496,mf=37488,gf=37489,kc=37490,xf=37491,_f=37808,vf=37809,yf=37810,Mf=37811,Sf=37812,bf=37813,wf=37814,Tf=37815,Af=37816,Ef=37817,Cf=37818,Rf=37819,Pf=37820,If=37821,Lf=36492,Df=36494,Nf=36495,Uf=36283,Ff=36284,zc=36285,Of=36286;var hc=2300,Rh=2301,_h=2302,Lp=2303,Dp=2400,Np=2401,Up=2402;var U1=3200,am=3201;var Gc=0,F1=1,br="",Vi="srgb",fc="srgb-linear",dc="linear",jt="srgb";var vh=7680;var O1=519,B1=512,k1=513,z1=514,lm=515,G1=516,V1=517,cm=518,um=519,hm=35044;var fm="300 es",is=2e3,za=2001;function Dv(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Nv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H1(){let i=pc("canvas");return i.style.display="block",i}var Tg={},Ga=null;function mc(...i){let e="THREE."+i.shift();Ga?Ga("log",e,...i):console.log(e,...i)}function W1(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=W1(i);let e="THREE."+i.shift();if(Ga)Ga("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function yt(...i){i=W1(i);let e="THREE."+i.shift();if(Ga)Ga("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function lc(...i){let e=i.join(" ");e in Tg||(Tg[e]=!0,ft(...i))}function X1(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var q1={[yh]:yh,[Sh]:Th,[bh]:bh,[ka]:wh,[Mh]:Mh,[Th]:Sh,[Ah]:Ah,[wh]:ka},Xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,e);e.target=null}}},vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ag=1234567,cc=Math.PI/180,Va=180/Math.PI;function jr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vi[i&255]+vi[i>>8&255]+vi[i>>16&255]+vi[i>>24&255]+"-"+vi[e&255]+vi[e>>8&255]+"-"+vi[e>>16&15|64]+vi[e>>24&255]+"-"+vi[t&63|128]+vi[t>>8&255]+"-"+vi[t>>16&255]+vi[t>>24&255]+vi[n&255]+vi[n>>8&255]+vi[n>>16&255]+vi[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function dm(i,e){return(i%e+e)%e}function Uv(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Fv(i,e,t){return i!==e?(t-i)/(e-i):0}function uc(i,e,t){return(1-t)*i+t*e}function Ov(i,e,t,n){return uc(i,e,1-Math.exp(-t*n))}function Bv(i,e=1){return e-Math.abs(dm(i,e*2)-e)}function kv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zv(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gv(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vv(i,e){return i+Math.random()*(e-i)}function Hv(i){return i*(.5-Math.random())}function Wv(i){i!==void 0&&(Ag=i);let e=Ag+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xv(i){return i*cc}function qv(i){return i*Va}function Yv(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function pm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jv(i,e,t,n,s){let o=Math.cos,a=Math.sin,h=o(t/2),d=a(t/2),p=o((e+n)/2),_=a((e+n)/2),v=o((e-n)/2),b=a((e-n)/2),x=o((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(h*_,d*v,d*b,h*p);break;case"YZY":i.set(d*b,h*_,d*v,h*p);break;case"ZXZ":i.set(d*v,d*b,h*_,h*p);break;case"XZX":i.set(h*_,d*m,d*x,h*p);break;case"YXY":i.set(d*x,h*_,d*m,h*p);break;case"ZYZ":i.set(d*m,d*x,h*_,h*p);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mm(i,e){if(e.constructor===Float32Array)return i;let t=Bf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gm(i,e){if(e.constructor===Float32Array)return i;let t=Bf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var kn={DEG2RAD:cc,RAD2DEG:Va,generateUUID:jr,clamp:At,euclideanModulo:dm,mapLinear:Uv,inverseLerp:Fv,lerp:uc,damp:Ov,pingpong:Bv,smoothstep:kv,smootherstep:zv,randInt:Gv,randFloat:Vv,randFloatSpread:Hv,seededRandom:Wv,degToRad:Xv,radToDeg:qv,isPowerOfTwo:Yv,ceilPowerOfTwo:Zv,floorPowerOfTwo:pm,setQuaternionFromProperEuler:Jv,normalize:gm,denormalize:mm},dt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*n-a*s+e.x,this.y=o*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,a,h){let d=n[s+0],p=n[s+1],_=n[s+2],v=n[s+3],b=o[a+0],x=o[a+1],m=o[a+2],C=o[a+3];if(v!==C||d!==b||p!==x||_!==m){let w=d*b+p*x+_*m+v*C;w<0&&(b=-b,x=-x,m=-m,C=-C,w=-w);let y=1-h;if(w<.9995){let E=Math.acos(w),I=Math.sin(E);y=Math.sin(y*E)/I,h=Math.sin(h*E)/I,d=d*y+b*h,p=p*y+x*h,_=_*y+m*h,v=v*y+C*h}else{d=d*y+b*h,p=p*y+x*h,_=_*y+m*h,v=v*y+C*h;let E=1/Math.sqrt(d*d+p*p+_*_+v*v);d*=E,p*=E,_*=E,v*=E}}e[t]=d,e[t+1]=p,e[t+2]=_,e[t+3]=v}static multiplyQuaternionsFlat(e,t,n,s,o,a){let h=n[s],d=n[s+1],p=n[s+2],_=n[s+3],v=o[a],b=o[a+1],x=o[a+2],m=o[a+3];return e[t]=h*m+_*v+d*x-p*b,e[t+1]=d*m+_*b+p*v-h*x,e[t+2]=p*m+_*x+h*b-d*v,e[t+3]=_*m-h*v-d*b-p*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,a=e._order,h=Math.cos,d=Math.sin,p=h(n/2),_=h(s/2),v=h(o/2),b=d(n/2),x=d(s/2),m=d(o/2);switch(a){case"XYZ":this._x=b*_*v+p*x*m,this._y=p*x*v-b*_*m,this._z=p*_*m+b*x*v,this._w=p*_*v-b*x*m;break;case"YXZ":this._x=b*_*v+p*x*m,this._y=p*x*v-b*_*m,this._z=p*_*m-b*x*v,this._w=p*_*v+b*x*m;break;case"ZXY":this._x=b*_*v-p*x*m,this._y=p*x*v+b*_*m,this._z=p*_*m+b*x*v,this._w=p*_*v-b*x*m;break;case"ZYX":this._x=b*_*v-p*x*m,this._y=p*x*v+b*_*m,this._z=p*_*m-b*x*v,this._w=p*_*v+b*x*m;break;case"YZX":this._x=b*_*v+p*x*m,this._y=p*x*v+b*_*m,this._z=p*_*m-b*x*v,this._w=p*_*v-b*x*m;break;case"XZY":this._x=b*_*v-p*x*m,this._y=p*x*v-b*_*m,this._z=p*_*m+b*x*v,this._w=p*_*v+b*x*m;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],a=t[1],h=t[5],d=t[9],p=t[2],_=t[6],v=t[10],b=n+h+v;if(b>0){let x=.5/Math.sqrt(b+1);this._w=.25/x,this._x=(_-d)*x,this._y=(o-p)*x,this._z=(a-s)*x}else if(n>h&&n>v){let x=2*Math.sqrt(1+n-h-v);this._w=(_-d)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(o+p)/x}else if(h>v){let x=2*Math.sqrt(1+h-n-v);this._w=(o-p)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(d+_)/x}else{let x=2*Math.sqrt(1+v-n-h);this._w=(a-s)/x,this._x=(o+p)/x,this._y=(d+_)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,a=e._w,h=t._x,d=t._y,p=t._z,_=t._w;return this._x=n*_+a*h+s*p-o*d,this._y=s*_+a*d+o*h-n*p,this._z=o*_+a*p+n*d-s*h,this._w=a*_-n*h-s*d-o*p,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,o=e._z,a=e._w,h=this.dot(e);h<0&&(n=-n,s=-s,o=-o,a=-a,h=-h);let d=1-t;if(h<.9995){let p=Math.acos(h),_=Math.sin(p);d=Math.sin(d*p)/_,t=Math.sin(t*p)/_,this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+a*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,a=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,a=e.y,h=e.z,d=e.w,p=2*(a*s-h*n),_=2*(h*t-o*s),v=2*(o*n-a*t);return this.x=t+d*p+a*v-h*_,this.y=n+d*_+h*p-o*v,this.z=s+d*v+o*_-a*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,a=t.x,h=t.y,d=t.z;return this.x=s*d-o*h,this.y=o*a-n*d,this.z=n*h-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return op.copy(this).projectOnVector(e),this.sub(op)}reflect(e){return this.sub(op.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},op=new Z,Eg=new Hi,Mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,o,a,h,d,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,a,h,d,p)}set(e,t,n,s,o,a,h,d,p){let _=this.elements;return _[0]=e,_[1]=s,_[2]=h,_[3]=t,_[4]=o,_[5]=d,_[6]=n,_[7]=a,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,a=n[0],h=n[3],d=n[6],p=n[1],_=n[4],v=n[7],b=n[2],x=n[5],m=n[8],C=s[0],w=s[3],y=s[6],E=s[1],I=s[4],P=s[7],F=s[2],z=s[5],A=s[8];return o[0]=a*C+h*E+d*F,o[3]=a*w+h*I+d*z,o[6]=a*y+h*P+d*A,o[1]=p*C+_*E+v*F,o[4]=p*w+_*I+v*z,o[7]=p*y+_*P+v*A,o[2]=b*C+x*E+m*F,o[5]=b*w+x*I+m*z,o[8]=b*y+x*P+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],h=e[5],d=e[6],p=e[7],_=e[8];return t*a*_-t*h*p-n*o*_+n*h*d+s*o*p-s*a*d}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],h=e[5],d=e[6],p=e[7],_=e[8],v=_*a-h*p,b=h*d-_*o,x=p*o-a*d,m=t*v+n*b+s*x;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/m;return e[0]=v*C,e[1]=(s*p-_*n)*C,e[2]=(h*n-s*a)*C,e[3]=b*C,e[4]=(_*t-s*d)*C,e[5]=(s*o-h*t)*C,e[6]=x*C,e[7]=(n*d-p*t)*C,e[8]=(a*t-n*o)*C,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,a,h){let d=Math.cos(o),p=Math.sin(o);return this.set(n*d,n*p,-n*(d*a+p*h)+a+e,-s*p,s*d,-s*(-p*a+d*h)+h+t,0,0,1),this}scale(e,t){return lc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ap.makeScale(e,t)),this}rotate(e){return lc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ap.makeRotation(-e)),this}translate(e,t){return lc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ap.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ap=new Mt,Cg=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rg=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kv(){let i={enabled:!0,workingColorSpace:fc,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===jt&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=Ba(s.r),s.g=Ba(s.g),s.b=Ba(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===br?dc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fc]:{primaries:e,whitePoint:n,transfer:dc,toXYZ:Cg,fromXYZ:Rg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vi},outputColorSpaceConfig:{drawingBufferColorSpace:Vi}},[Vi]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:Cg,fromXYZ:Rg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vi}}}),i}var Bt=Kv();function mr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ba(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _a,Ph=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_a===void 0&&(_a=pc("canvas")),_a.width=e.width,_a.height=e.height;let s=_a.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_a}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pc("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=mr(o[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mr(t[n]/255)*255):t[n]=mr(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$v=0,Ha=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,h=s.length;a<h;a++)s[a].isDataTexture?o.push(lp(s[a].image)):o.push(lp(s[a]))}else o=lp(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function lp(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ph.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var jv=0,cp=new Z,Ri=class i extends Xs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ws,s=Ws,o=ti,a=Mr,h=Es,d=Si,p=i.DEFAULT_ANISOTROPY,_=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jv++}),this.uuid=jr(),this.name="",this.source=new Ha(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=d,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cp).x}get height(){return this.source.getSize(cp).y}get depth(){return this.source.getSize(cp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==em)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Eh:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case Ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Eh:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case Ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ri.DEFAULT_IMAGE=null;Ri.DEFAULT_MAPPING=em;Ri.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,d=e.elements,p=d[0],_=d[4],v=d[8],b=d[1],x=d[5],m=d[9],C=d[2],w=d[6],y=d[10];if(Math.abs(_-b)<.01&&Math.abs(v-C)<.01&&Math.abs(m-w)<.01){if(Math.abs(_+b)<.1&&Math.abs(v+C)<.1&&Math.abs(m+w)<.1&&Math.abs(p+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(p+1)/2,P=(x+1)/2,F=(y+1)/2,z=(_+b)/4,A=(v+C)/4,L=(m+w)/4;return I>P&&I>F?I<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(I),s=z/n,o=A/n):P>F?P<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(P),n=z/s,o=L/s):F<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(F),n=A/o,s=L/o),this.set(n,s,o,t),this}let E=Math.sqrt((w-m)*(w-m)+(v-C)*(v-C)+(b-_)*(b-_));return Math.abs(E)<.001&&(E=1),this.x=(w-m)/E,this.y=(v-C)/E,this.z=(b-_)/E,this.w=Math.acos((p+x+y-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ih=class extends Xs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=new Ri({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ha(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends Ih{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},gc=class extends Ri{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lh=class extends Ri{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,o,a,h,d,p,_,v,b,x,m,C,w){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,a,h,d,p,_,v,b,x,m,C,w)}set(e,t,n,s,o,a,h,d,p,_,v,b,x,m,C,w){let y=this.elements;return y[0]=e,y[4]=t,y[8]=n,y[12]=s,y[1]=o,y[5]=a,y[9]=h,y[13]=d,y[2]=p,y[6]=_,y[10]=v,y[14]=b,y[3]=x,y[7]=m,y[11]=C,y[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/va.setFromMatrixColumn(e,0).length(),o=1/va.setFromMatrixColumn(e,1).length(),a=1/va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,a=Math.cos(n),h=Math.sin(n),d=Math.cos(s),p=Math.sin(s),_=Math.cos(o),v=Math.sin(o);if(e.order==="XYZ"){let b=a*_,x=a*v,m=h*_,C=h*v;t[0]=d*_,t[4]=-d*v,t[8]=p,t[1]=x+m*p,t[5]=b-C*p,t[9]=-h*d,t[2]=C-b*p,t[6]=m+x*p,t[10]=a*d}else if(e.order==="YXZ"){let b=d*_,x=d*v,m=p*_,C=p*v;t[0]=b+C*h,t[4]=m*h-x,t[8]=a*p,t[1]=a*v,t[5]=a*_,t[9]=-h,t[2]=x*h-m,t[6]=C+b*h,t[10]=a*d}else if(e.order==="ZXY"){let b=d*_,x=d*v,m=p*_,C=p*v;t[0]=b-C*h,t[4]=-a*v,t[8]=m+x*h,t[1]=x+m*h,t[5]=a*_,t[9]=C-b*h,t[2]=-a*p,t[6]=h,t[10]=a*d}else if(e.order==="ZYX"){let b=a*_,x=a*v,m=h*_,C=h*v;t[0]=d*_,t[4]=m*p-x,t[8]=b*p+C,t[1]=d*v,t[5]=C*p+b,t[9]=x*p-m,t[2]=-p,t[6]=h*d,t[10]=a*d}else if(e.order==="YZX"){let b=a*d,x=a*p,m=h*d,C=h*p;t[0]=d*_,t[4]=C-b*v,t[8]=m*v+x,t[1]=v,t[5]=a*_,t[9]=-h*_,t[2]=-p*_,t[6]=x*v+m,t[10]=b-C*v}else if(e.order==="XZY"){let b=a*d,x=a*p,m=h*d,C=h*p;t[0]=d*_,t[4]=-v,t[8]=p*_,t[1]=b*v+C,t[5]=a*_,t[9]=x*v-m,t[2]=m*v-x,t[6]=h*_,t[10]=C*v+b}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qv,e,ey)}lookAt(e,t,n){let s=this.elements;return zi.subVectors(e,t),zi.lengthSq()===0&&(zi.z=1),zi.normalize(),Fr.crossVectors(n,zi),Fr.lengthSq()===0&&(Math.abs(n.z)===1?zi.x+=1e-4:zi.z+=1e-4,zi.normalize(),Fr.crossVectors(n,zi)),Fr.normalize(),Hu.crossVectors(zi,Fr),s[0]=Fr.x,s[4]=Hu.x,s[8]=zi.x,s[1]=Fr.y,s[5]=Hu.y,s[9]=zi.y,s[2]=Fr.z,s[6]=Hu.z,s[10]=zi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,a=n[0],h=n[4],d=n[8],p=n[12],_=n[1],v=n[5],b=n[9],x=n[13],m=n[2],C=n[6],w=n[10],y=n[14],E=n[3],I=n[7],P=n[11],F=n[15],z=s[0],A=s[4],L=s[8],X=s[12],W=s[1],J=s[5],ne=s[9],de=s[13],q=s[2],ie=s[6],ue=s[10],se=s[14],Me=s[3],ae=s[7],oe=s[11],ee=s[15];return o[0]=a*z+h*W+d*q+p*Me,o[4]=a*A+h*J+d*ie+p*ae,o[8]=a*L+h*ne+d*ue+p*oe,o[12]=a*X+h*de+d*se+p*ee,o[1]=_*z+v*W+b*q+x*Me,o[5]=_*A+v*J+b*ie+x*ae,o[9]=_*L+v*ne+b*ue+x*oe,o[13]=_*X+v*de+b*se+x*ee,o[2]=m*z+C*W+w*q+y*Me,o[6]=m*A+C*J+w*ie+y*ae,o[10]=m*L+C*ne+w*ue+y*oe,o[14]=m*X+C*de+w*se+y*ee,o[3]=E*z+I*W+P*q+F*Me,o[7]=E*A+I*J+P*ie+F*ae,o[11]=E*L+I*ne+P*ue+F*oe,o[15]=E*X+I*de+P*se+F*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],a=e[1],h=e[5],d=e[9],p=e[13],_=e[2],v=e[6],b=e[10],x=e[14],m=e[3],C=e[7],w=e[11],y=e[15],E=d*x-p*b,I=h*x-p*v,P=h*b-d*v,F=a*x-p*_,z=a*b-d*_,A=a*v-h*_;return t*(C*E-w*I+y*P)-n*(m*E-w*F+y*z)+s*(m*I-C*F+y*A)-o*(m*P-C*z+w*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[1],a=e[5],h=e[9],d=e[2],p=e[6],_=e[10];return t*(a*_-h*p)-n*(o*_-h*d)+s*(o*p-a*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],h=e[5],d=e[6],p=e[7],_=e[8],v=e[9],b=e[10],x=e[11],m=e[12],C=e[13],w=e[14],y=e[15],E=t*h-n*a,I=t*d-s*a,P=t*p-o*a,F=n*d-s*h,z=n*p-o*h,A=s*p-o*d,L=_*C-v*m,X=_*w-b*m,W=_*y-x*m,J=v*w-b*C,ne=v*y-x*C,de=b*y-x*w,q=E*de-I*ne+P*J+F*W-z*X+A*L;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/q;return e[0]=(h*de-d*ne+p*J)*ie,e[1]=(s*ne-n*de-o*J)*ie,e[2]=(C*A-w*z+y*F)*ie,e[3]=(b*z-v*A-x*F)*ie,e[4]=(d*W-a*de-p*X)*ie,e[5]=(t*de-s*W+o*X)*ie,e[6]=(w*P-m*A-y*I)*ie,e[7]=(_*A-b*P+x*I)*ie,e[8]=(a*ne-h*W+p*L)*ie,e[9]=(n*W-t*ne-o*L)*ie,e[10]=(m*z-C*P+y*E)*ie,e[11]=(v*P-_*z-x*E)*ie,e[12]=(h*X-a*J-d*L)*ie,e[13]=(t*J-n*X+s*L)*ie,e[14]=(C*I-m*F-w*E)*ie,e[15]=(_*F-v*I+b*E)*ie,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,a=e.x,h=e.y,d=e.z,p=o*a,_=o*h;return this.set(p*a+n,p*h-s*d,p*d+s*h,0,p*h+s*d,_*h+n,_*d-s*a,0,p*d-s*h,_*d+s*a,o*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,a){return this.set(1,n,o,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,a=t._y,h=t._z,d=t._w,p=o+o,_=a+a,v=h+h,b=o*p,x=o*_,m=o*v,C=a*_,w=a*v,y=h*v,E=d*p,I=d*_,P=d*v,F=n.x,z=n.y,A=n.z;return s[0]=(1-(C+y))*F,s[1]=(x+P)*F,s[2]=(m-I)*F,s[3]=0,s[4]=(x-P)*z,s[5]=(1-(b+y))*z,s[6]=(w+E)*z,s[7]=0,s[8]=(m+I)*A,s[9]=(w-E)*A,s[10]=(1-(b+C))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let a=va.set(s[0],s[1],s[2]).length(),h=va.set(s[4],s[5],s[6]).length(),d=va.set(s[8],s[9],s[10]).length();o<0&&(a=-a),ys.copy(this);let p=1/a,_=1/h,v=1/d;return ys.elements[0]*=p,ys.elements[1]*=p,ys.elements[2]*=p,ys.elements[4]*=_,ys.elements[5]*=_,ys.elements[6]*=_,ys.elements[8]*=v,ys.elements[9]*=v,ys.elements[10]*=v,t.setFromRotationMatrix(ys),n.x=a,n.y=h,n.z=d,this}makePerspective(e,t,n,s,o,a,h=is,d=!1){let p=this.elements,_=2*o/(t-e),v=2*o/(n-s),b=(t+e)/(t-e),x=(n+s)/(n-s),m,C;if(d)m=o/(a-o),C=a*o/(a-o);else if(h===is)m=-(a+o)/(a-o),C=-2*a*o/(a-o);else if(h===za)m=-a/(a-o),C=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=b,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=m,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,n,s,o,a,h=is,d=!1){let p=this.elements,_=2/(t-e),v=2/(n-s),b=-(t+e)/(t-e),x=-(n+s)/(n-s),m,C;if(d)m=1/(a-o),C=a/(a-o);else if(h===is)m=-2/(a-o),C=-(a+o)/(a-o);else if(h===za)m=-1/(a-o),C=-o/(a-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=0,p[12]=b,p[1]=0,p[5]=v,p[9]=0,p[13]=x,p[2]=0,p[6]=0,p[10]=m,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},va=new Z,ys=new Ft,Qv=new Z(0,0,0),ey=new Z(1,1,1),Fr=new Z,Hu=new Z,zi=new Z,Pg=new Ft,Ig=new Hi,Ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],a=s[4],h=s[8],d=s[1],p=s[5],_=s[9],v=s[2],b=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,x),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(b,p),this._z=0);break;case"YXZ":this._x=Math.asin(-At(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(d,p)):(this._y=Math.atan2(-v,o),this._z=0);break;case"ZXY":this._x=Math.asin(At(b,-1,1)),Math.abs(b)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-a,p)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-At(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(b,x),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-a,p));break;case"YZX":this._z=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-v,o)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(b,p),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-_,x),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ig.setFromEuler(this),this.setFromQuaternion(Ig,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ty=0,Lg=new Z,ya=new Hi,cr=new Ft,Wu=new Z,jl=new Z,ny=new Z,iy=new Hi,Dg=new Z(1,0,0),Ng=new Z(0,1,0),Ug=new Z(0,0,1),Fg={type:"added"},sy={type:"removed"},Ma={type:"childadded",child:null},up={type:"childremoved",child:null},Bn=class i extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Z,t=new Ni,n=new Hi,s=new Z(1,1,1);function o(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Mt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,t){return ya.setFromAxisAngle(e,t),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(Dg,e)}rotateY(e){return this.rotateOnAxis(Ng,e)}rotateZ(e){return this.rotateOnAxis(Ug,e)}translateOnAxis(e,t){return Lg.copy(e).applyQuaternion(this.quaternion),this.position.add(Lg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dg,e)}translateY(e){return this.translateOnAxis(Ng,e)}translateZ(e){return this.translateOnAxis(Ug,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wu.copy(e):Wu.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),jl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cr.lookAt(jl,Wu,this.up):cr.lookAt(Wu,jl,this.up),this.quaternion.setFromRotationMatrix(cr),s&&(cr.extractRotation(s.matrixWorld),ya.setFromRotationMatrix(cr),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(yt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fg),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null):yt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sy),up.child=e,this.dispatchEvent(up),up.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cr.multiply(e.parent.matrixWorld)),e.applyMatrix4(cr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fg),Ma.child=e,this.dispatchEvent(Ma),Ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,e,ny),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jl,iy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*s,o[13]+=n-o[1]*t-o[5]*n-o[9]*s,o[14]+=s-o[2]*t-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let o=this.children;for(let a=0,h=o.length;a<h;a++)o[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let d=h.shapes;if(Array.isArray(d))for(let p=0,_=d.length;p<_;p++){let v=d[p];o(e.shapes,v)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let d=0,p=this.material.length;d<p;d++)h.push(o(e.materials,this.material[d]));s.material=h}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){let d=this.animations[h];s.animations.push(o(e.animations,d))}}if(t){let h=a(e.geometries),d=a(e.materials),p=a(e.textures),_=a(e.images),v=a(e.shapes),b=a(e.skeletons),x=a(e.animations),m=a(e.nodes);h.length>0&&(n.geometries=h),d.length>0&&(n.materials=d),p.length>0&&(n.textures=p),_.length>0&&(n.images=_),v.length>0&&(n.shapes=v),b.length>0&&(n.skeletons=b),x.length>0&&(n.animations=x),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(h){let d=[];for(let p in h){let _=h[p];delete _.metadata,d.push(_)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bn.DEFAULT_UP=new Z(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ry={type:"move"},Xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,a=null,h=this._targetRay,d=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){a=!0;for(let C of e.hand.values()){let w=t.getJointPose(C,n),y=this._getHandJoint(p,C);w!==null&&(y.matrix.fromArray(w.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=w.radius),y.visible=w!==null}let _=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],b=_.position.distanceTo(v.position),x=.02,m=.005;p.inputState.pinching&&b>x+m?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&b<=x-m&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(ry)))}return h!==null&&(h.visible=s!==null),d!==null&&(d.visible=o!==null),p!==null&&(p.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Y1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Or={h:0,s:0,l:0},Xu={h:0,s:0,l:0};function hp(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Bt.workingColorSpace){if(e=dm(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,a=2*n-o;this.r=hp(a,o,e+1/3),this.g=hp(a,o,e),this.b=hp(a,o,e-1/3)}return Bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Vi){function n(o){o!==void 0&&parseFloat(o)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,a=s[1],h=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vi){let n=Y1[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=Ba(e.r),this.g=Ba(e.g),this.b=Ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vi){return Bt.workingToColorSpace(yi.copy(this),e),Math.round(At(yi.r*255,0,255))*65536+Math.round(At(yi.g*255,0,255))*256+Math.round(At(yi.b*255,0,255))}getHexString(e=Vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.workingToColorSpace(yi.copy(this),t);let n=yi.r,s=yi.g,o=yi.b,a=Math.max(n,s,o),h=Math.min(n,s,o),d,p,_=(h+a)/2;if(h===a)d=0,p=0;else{let v=a-h;switch(p=_<=.5?v/(a+h):v/(2-a-h),a){case n:d=(s-o)/v+(s<o?6:0);break;case s:d=(o-n)/v+2;break;case o:d=(n-s)/v+4;break}d/=6}return e.h=d,e.s=p,e.l=_,e}getRGB(e,t=Bt.workingColorSpace){return Bt.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=Vi){Bt.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,s=yi.b;return e!==Vi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Or),this.setHSL(Or.h+e,Or.s+t,Or.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Or),e.getHSL(Xu);let n=uc(Or.h,Xu.h,t),s=uc(Or.s,Xu.s,t),o=uc(Or.l,Xu.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new Je;Je.NAMES=Y1;var xc=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Je(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xr=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ms=new Z,ur=new Z,fp=new Z,hr=new Z,Sa=new Z,ba=new Z,Og=new Z,dp=new Z,pp=new Z,mp=new Z,gp=new an,xp=new an,_p=new an,pr=class i{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ms.subVectors(e,t),s.cross(Ms);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Ms.subVectors(s,t),ur.subVectors(n,t),fp.subVectors(e,t);let a=Ms.dot(Ms),h=Ms.dot(ur),d=Ms.dot(fp),p=ur.dot(ur),_=ur.dot(fp),v=a*p-h*h;if(v===0)return o.set(0,0,0),null;let b=1/v,x=(p*d-h*_)*b,m=(a*_-h*d)*b;return o.set(1-x-m,m,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,n,s,o,a,h,d){return this.getBarycoord(e,t,n,s,hr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,hr.x),d.addScaledVector(a,hr.y),d.addScaledVector(h,hr.z),d)}static getInterpolatedAttribute(e,t,n,s,o,a){return gp.setScalar(0),xp.setScalar(0),_p.setScalar(0),gp.fromBufferAttribute(e,t),xp.fromBufferAttribute(e,n),_p.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gp,o.x),a.addScaledVector(xp,o.y),a.addScaledVector(_p,o.z),a}static isFrontFacing(e,t,n,s){return Ms.subVectors(n,t),ur.subVectors(e,t),Ms.cross(ur).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ms.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),Ms.cross(ur).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,a,h;Sa.subVectors(s,n),ba.subVectors(o,n),dp.subVectors(e,n);let d=Sa.dot(dp),p=ba.dot(dp);if(d<=0&&p<=0)return t.copy(n);pp.subVectors(e,s);let _=Sa.dot(pp),v=ba.dot(pp);if(_>=0&&v<=_)return t.copy(s);let b=d*v-_*p;if(b<=0&&d>=0&&_<=0&&d-_>0)return a=d/(d-_),t.copy(n).addScaledVector(Sa,a);mp.subVectors(e,o);let x=Sa.dot(mp),m=ba.dot(mp);if(m>=0&&x<=m)return t.copy(o);let C=x*p-d*m;if(C<=0&&p>=0&&m<=0)return h=p/(p-m),t.copy(n).addScaledVector(ba,h);let w=_*m-x*v;if(w<=0&&v-_>=0&&x-m>=0)return Og.subVectors(o,s),h=(v-_)/(v-_+(x-m)),t.copy(s).addScaledVector(Og,h);let y=1/(w+C+b);return a=C*y,h=b*y,t.copy(n).addScaledVector(Sa,a).addScaledVector(ba,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ss=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,h=o.count;a<h;a++)e.isMesh===!0?e.getVertexPosition(a,Ss):Ss.fromBufferAttribute(o,a),Ss.applyMatrix4(e.matrixWorld),this.expandByPoint(Ss);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qu.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qu.copy(n.boundingBox)),qu.applyMatrix4(e.matrixWorld),this.union(qu)}let s=e.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ss),Ss.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ql),Yu.subVectors(this.max,Ql),wa.subVectors(e.a,Ql),Ta.subVectors(e.b,Ql),Aa.subVectors(e.c,Ql),Br.subVectors(Ta,wa),kr.subVectors(Aa,Ta),vo.subVectors(wa,Aa);let t=[0,-Br.z,Br.y,0,-kr.z,kr.y,0,-vo.z,vo.y,Br.z,0,-Br.x,kr.z,0,-kr.x,vo.z,0,-vo.x,-Br.y,Br.x,0,-kr.y,kr.x,0,-vo.y,vo.x,0];return!vp(t,wa,Ta,Aa,Yu)||(t=[1,0,0,0,1,0,0,0,1],!vp(t,wa,Ta,Aa,Yu))?!1:(Zu.crossVectors(Br,kr),t=[Zu.x,Zu.y,Zu.z],vp(t,wa,Ta,Aa,Yu))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Ss=new Z,qu=new ss,wa=new Z,Ta=new Z,Aa=new Z,Br=new Z,kr=new Z,vo=new Z,Ql=new Z,Yu=new Z,Zu=new Z,yo=new Z;function vp(i,e,t,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){yo.fromArray(i,o);let h=s.x*Math.abs(yo.x)+s.y*Math.abs(yo.y)+s.z*Math.abs(yo.z),d=e.dot(yo),p=t.dot(yo),_=n.dot(yo);if(Math.max(-Math.max(d,p,_),Math.min(d,p,_))>h)return!1}return!0}var Vn=new Z,Ju=new dt,oy=0,ei=class extends Xs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hm,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=e!==void 0?Bf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ju.fromBufferAttribute(this,t),Ju.applyMatrix3(e),this.setXY(t,Ju.x,Ju.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix3(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gm(e,this.array)}};var _c=class extends ei{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vc=class extends ei{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kt=class extends ei{constructor(e,t,n){super(new Float32Array(e),t,n)}},ay=new ss,ec=new Z,yp=new Z,qs=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ay.setFromPoints(e).getCenter(n);let s=0;for(let o=0,a=e.length;o<a;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ec.subVectors(e,this.center);let t=ec.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ec,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ec.copy(e.center).add(yp)),this.expandByPoint(ec.copy(e.center).sub(yp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ly=0,ns=new Ft,Mp=new Bn,Ea=new Z,Gi=new ss,tc=new ss,Qn=new Z,gn=class i extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ly++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dv(e)?vc:_c)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new Mt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ns.makeRotationFromQuaternion(e),this.applyMatrix4(ns),this}rotateX(e){return ns.makeRotationX(e),this.applyMatrix4(ns),this}rotateY(e){return ns.makeRotationY(e),this.applyMatrix4(ns),this}rotateZ(e){return ns.makeRotationZ(e),this.applyMatrix4(ns),this}translate(e,t,n){return ns.makeTranslation(e,t,n),this.applyMatrix4(ns),this}scale(e,t,n){return ns.makeScale(e,t,n),this.applyMatrix4(ns),this}lookAt(e){return Mp.lookAt(e),Mp.updateMatrix(),this.applyMatrix4(Mp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Gi.setFromBufferAttribute(o),this.morphTargetsRelative?(Qn.addVectors(this.boundingBox.min,Gi.min),this.boundingBox.expandByPoint(Qn),Qn.addVectors(this.boundingBox.max,Gi.max),this.boundingBox.expandByPoint(Qn)):(this.boundingBox.expandByPoint(Gi.min),this.boundingBox.expandByPoint(Gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){let n=this.boundingSphere.center;if(Gi.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){let h=t[o];tc.setFromBufferAttribute(h),this.morphTargetsRelative?(Qn.addVectors(Gi.min,tc.min),Gi.expandByPoint(Qn),Qn.addVectors(Gi.max,tc.max),Gi.expandByPoint(Qn)):(Gi.expandByPoint(tc.min),Gi.expandByPoint(tc.max))}Gi.getCenter(n);let s=0;for(let o=0,a=e.count;o<a;o++)Qn.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(Qn));if(t)for(let o=0,a=t.length;o<a;o++){let h=t[o],d=this.morphTargetsRelative;for(let p=0,_=h.count;p<_;p++)Qn.fromBufferAttribute(h,p),d&&(Ea.fromBufferAttribute(e,p),Qn.add(Ea)),s=Math.max(s,n.distanceToSquared(Qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ei(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let h=[],d=[],p=new Uint8Array(n.count);for(let X=0;X<n.count;X++)h[X]=new Z,d[X]=new Z;let _=new Z,v=new Z,b=new Z,x=new dt,m=new dt,C=new dt,w=new Z,y=new Z;function E(X,W,J){p[X]=p[W]=p[J]=1,_.fromBufferAttribute(n,X),v.fromBufferAttribute(n,W),b.fromBufferAttribute(n,J),x.fromBufferAttribute(o,X),m.fromBufferAttribute(o,W),C.fromBufferAttribute(o,J),v.sub(_),b.sub(_),m.sub(x),C.sub(x);let ne=1/(m.x*C.y-C.x*m.y);isFinite(ne)&&(w.copy(v).multiplyScalar(C.y).addScaledVector(b,-m.y).multiplyScalar(ne),y.copy(b).multiplyScalar(m.x).addScaledVector(v,-C.x).multiplyScalar(ne),h[X].add(w),h[W].add(w),h[J].add(w),d[X].add(y),d[W].add(y),d[J].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let X=0,W=I.length;X<W;++X){let J=I[X],ne=J.start,de=J.count;for(let q=ne,ie=ne+de;q<ie;q+=3)E(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let P=new Z,F=new Z,z=new Z,A=new Z;function L(X){z.fromBufferAttribute(s,X),A.copy(z);let W=h[X];P.copy(W),P.sub(z.multiplyScalar(z.dot(W))).normalize(),F.crossVectors(A,W);let ne=F.dot(d[X])<0?-1:1;a.setXYZW(X,P.x,P.y,P.z,ne)}for(let X=0,W=n.count;X<W;++X)p[X]&&L(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ei(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let b=0,x=n.count;b<x;b++)n.setXYZ(b,0,0,0);let s=new Z,o=new Z,a=new Z,h=new Z,d=new Z,p=new Z,_=new Z,v=new Z;if(e)for(let b=0,x=e.count;b<x;b+=3){let m=e.getX(b+0),C=e.getX(b+1),w=e.getX(b+2);s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,C),a.fromBufferAttribute(t,w),_.subVectors(a,o),v.subVectors(s,o),_.cross(v),h.fromBufferAttribute(n,m),d.fromBufferAttribute(n,C),p.fromBufferAttribute(n,w),h.add(_),d.add(_),p.add(_),n.setXYZ(m,h.x,h.y,h.z),n.setXYZ(C,d.x,d.y,d.z),n.setXYZ(w,p.x,p.y,p.z)}else for(let b=0,x=t.count;b<x;b+=3)s.fromBufferAttribute(t,b+0),o.fromBufferAttribute(t,b+1),a.fromBufferAttribute(t,b+2),_.subVectors(a,o),v.subVectors(s,o),_.cross(v),n.setXYZ(b+0,_.x,_.y,_.z),n.setXYZ(b+1,_.x,_.y,_.z),n.setXYZ(b+2,_.x,_.y,_.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(h,d){let p=h.array,_=h.itemSize,v=h.normalized,b=new p.constructor(d.length*_),x=0,m=0;for(let C=0,w=d.length;C<w;C++){h.isInterleavedBufferAttribute?x=d[C]*h.data.stride+h.offset:x=d[C]*_;for(let y=0;y<_;y++)b[m++]=p[x++]}return new ei(b,_,v)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let h in s){let d=s[h],p=e(d,n);t.setAttribute(h,p)}let o=this.morphAttributes;for(let h in o){let d=[],p=o[h];for(let _=0,v=p.length;_<v;_++){let b=p[_],x=e(b,n);d.push(x)}t.morphAttributes[h]=d}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let h=0,d=a.length;h<d;h++){let p=a[h];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let p in d)d[p]!==void 0&&(e[p]=d[p]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let d in n){let p=n[d];e.data.attributes[d]=p.toJSON(e.data)}let s={},o=!1;for(let d in this.morphAttributes){let p=this.morphAttributes[d],_=[];for(let v=0,b=p.length;v<b;v++){let x=p[v];_.push(x.toJSON(e.data))}_.length>0&&(s[d]=_,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let p in s){let _=s[p];this.setAttribute(p,_.clone(t))}let o=e.morphAttributes;for(let p in o){let _=[],v=o[p];for(let b=0,x=v.length;b<x;b++)_.push(v[b].clone(t));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let p=0,_=a.length;p<_;p++){let v=a[p];this.addGroup(v.start,v.count,v.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hm,this.updateRanges=[],this.version=0,this.uuid=jr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Bg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Bg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=jr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ci=new Z,yc=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Bf(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyMatrix4(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.applyNormalMatrix(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ci.fromBufferAttribute(this,t),Ci.transformDirection(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){mc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new ei(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):mm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gm(e,this.data.array)}},Sp=new Z,cy=new Z,uy=new Mt,bs=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sp.subVectors(n,t).cross(cy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Sp),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||uy.getNormalMatrix(e),s=this.coplanarPoint(Sp).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hy=0,rs=class extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hy++}),this.uuid=jr(),this.name="",this.type="Material",this.blending=il,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xp,this.blendDst=qp,this.blendEquation=Io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vh,this.stencilZFail=vh,this.stencilZPass=vh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let a=[];for(let h in o){let d=o[h];delete d.metadata,a.push(d)}return a}if(t){let o=s(e.textures),a=s(e.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bs().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new dt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new dt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bo=class extends rs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ca,nc=new Z,Ra=new Z,Pa=new Z,Ia=new dt,ic=new dt,Z1=new Ft,Ku=new Z,sc=new Z,$u=new Z,kg=new dt,bp=new dt,zg=new dt,ws=class extends Bn{constructor(e=new bo){if(super(),this.isSprite=!0,this.type="Sprite",Ca===void 0){Ca=new gn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dh(t,5);Ca.setIndex([0,1,2,0,2,3]),Ca.setAttribute("position",new yc(n,3,0,!1)),Ca.setAttribute("uv",new yc(n,2,3,!1))}this.geometry=Ca,this.material=e,this.center=new dt(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&yt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ra.setFromMatrixScale(this.matrixWorld),Z1.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Pa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ra.multiplyScalar(-Pa.z);let n=this.material.rotation,s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));let a=this.center;ju(Ku.set(-.5,-.5,0),Pa,a,Ra,s,o),ju(sc.set(.5,-.5,0),Pa,a,Ra,s,o),ju($u.set(.5,.5,0),Pa,a,Ra,s,o),kg.set(0,0),bp.set(1,0),zg.set(1,1);let h=e.ray.intersectTriangle(Ku,sc,$u,!1,nc);if(h===null&&(ju(sc.set(-.5,.5,0),Pa,a,Ra,s,o),bp.set(0,1),h=e.ray.intersectTriangle(Ku,$u,sc,!1,nc),h===null))return;let d=e.ray.origin.distanceTo(nc);d<e.near||d>e.far||t.push({distance:d,point:nc.clone(),uv:pr.getInterpolation(nc,Ku,sc,$u,kg,bp,zg,new dt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ju(i,e,t,n,s,o){Ia.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ic.x=o*Ia.x-s*Ia.y,ic.y=s*Ia.x+o*Ia.y):ic.copy(Ia),i.copy(e),i.x+=ic.x,i.y+=ic.y,i.applyMatrix4(Z1)}var dr=new Z,wp=new Z,Qu=new Z,eh=new Z,wo=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wp.copy(e).add(t).multiplyScalar(.5),Qu.copy(t).sub(e).normalize(),eh.copy(this.origin).sub(wp);let o=e.distanceTo(t)*.5,a=-this.direction.dot(Qu),h=eh.dot(this.direction),d=-eh.dot(Qu),p=eh.lengthSq(),_=Math.abs(1-a*a),v,b,x,m;if(_>0)if(v=a*d-h,b=a*h-d,m=o*_,v>=0)if(b>=-m)if(b<=m){let C=1/_;v*=C,b*=C,x=v*(v+a*b+2*h)+b*(a*v+b+2*d)+p}else b=o,v=Math.max(0,-(a*b+h)),x=-v*v+b*(b+2*d)+p;else b=-o,v=Math.max(0,-(a*b+h)),x=-v*v+b*(b+2*d)+p;else b<=-m?(v=Math.max(0,-(-a*o+h)),b=v>0?-o:Math.min(Math.max(-o,-d),o),x=-v*v+b*(b+2*d)+p):b<=m?(v=0,b=Math.min(Math.max(-o,-d),o),x=b*(b+2*d)+p):(v=Math.max(0,-(a*o+h)),b=v>0?o:Math.min(Math.max(-o,-d),o),x=-v*v+b*(b+2*d)+p);else b=a>0?-o:o,v=Math.max(0,-(a*b+h)),x=-v*v+b*(b+2*d)+p;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(wp).addScaledVector(Qu,b),x}intersectSphere(e,t){if(e.radius<0)return null;dr.subVectors(e.center,this.origin);let n=dr.dot(this.direction),s=dr.dot(dr)-n*n,o=e.radius*e.radius;if(s>o)return null;let a=Math.sqrt(o-s),h=n-a,d=n+a;return d<0?null:h<0?this.at(d,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,a,h,d,p=1/this.direction.x,_=1/this.direction.y,v=1/this.direction.z,b=this.origin;return p>=0?(n=(e.min.x-b.x)*p,s=(e.max.x-b.x)*p):(n=(e.max.x-b.x)*p,s=(e.min.x-b.x)*p),_>=0?(o=(e.min.y-b.y)*_,a=(e.max.y-b.y)*_):(o=(e.max.y-b.y)*_,a=(e.min.y-b.y)*_),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),v>=0?(h=(e.min.z-b.z)*v,d=(e.max.z-b.z)*v):(h=(e.max.z-b.z)*v,d=(e.min.z-b.z)*v),n>d||h>s)||((h>n||n!==n)&&(n=h),(d<s||s!==s)&&(s=d),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,n,s,o){let a=this.origin,h=this.direction,d=h.x,p=h.y,_=h.z,v=e.x-a.x,b=e.y-a.y,x=e.z-a.z,m=t.x-a.x,C=t.y-a.y,w=t.z-a.z,y=n.x-a.x,E=n.y-a.y,I=n.z-a.z,P=Math.abs(d),F=Math.abs(p),z=Math.abs(_),A,L,X,W,J,ne,de,q,ie,ue,se,Me;if(P>=F&&P>=z?(X=d,ne=v,ie=m,Me=y,d>=0?(A=p,L=_,W=b,J=x,de=C,q=w,ue=E,se=I):(A=_,L=p,W=x,J=b,de=w,q=C,ue=I,se=E)):F>=z?(X=p,ne=b,ie=C,Me=E,p>=0?(A=_,L=d,W=x,J=v,de=w,q=m,ue=I,se=y):(A=d,L=_,W=v,J=x,de=m,q=w,ue=y,se=I)):(X=_,ne=x,ie=w,Me=I,_>=0?(A=d,L=p,W=v,J=b,de=m,q=C,ue=y,se=E):(A=p,L=d,W=b,J=v,de=C,q=m,ue=E,se=y)),X===0)return null;let ae=A/X,oe=L/X,ee=1/X,Re=W-ae*ne,pe=J-oe*ne,re=de-ae*ie,Le=q-oe*ie,Se=ue-ae*Me,Ee=se-oe*Me,De=Se*Le-Ee*re,Ke=Re*Ee-pe*Se,_t=re*pe-Le*Re;if(s){if(De<0||Ke<0||_t<0)return null}else if((De<0||Ke<0||_t<0)&&(De>0||Ke>0||_t>0))return null;let je=De+Ke+_t;if(je===0)return null;let vt=ee*(De*ne+Ke*ie+_t*Me);return(je>0?vt<0:vt>0)?null:this.at(vt/je,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ui=class extends rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gg=new Ft,Mo=new wo,th=new qs,Vg=new Z,nh=new Z,ih=new Z,sh=new Z,Tp=new Z,rh=new Z,Hg=new Z,oh=new Z,rn=class extends Bn{constructor(e=new gn,t=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let h=this.morphTargetInfluences;if(o&&h){rh.set(0,0,0);for(let d=0,p=o.length;d<p;d++){let _=h[d],v=o[d];_!==0&&(Tp.fromBufferAttribute(v,e),a?rh.addScaledVector(Tp,_):rh.addScaledVector(Tp.sub(t),_))}t.add(rh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),th.copy(n.boundingSphere),th.applyMatrix4(o),Mo.copy(e.ray).recast(e.near),!(th.containsPoint(Mo.origin)===!1&&(Mo.intersectSphere(th,Vg)===null||Mo.origin.distanceToSquared(Vg)>(e.far-e.near)**2))&&(Gg.copy(o).invert(),Mo.copy(e.ray).applyMatrix4(Gg),!(n.boundingBox!==null&&Mo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mo)))}_computeIntersections(e,t,n){let s,o=this.geometry,a=this.material,h=o.index,d=o.attributes.position,p=o.attributes.uv,_=o.attributes.uv1,v=o.attributes.normal,b=o.groups,x=o.drawRange;if(h!==null)if(Array.isArray(a))for(let m=0,C=b.length;m<C;m++){let w=b[m],y=a[w.materialIndex],E=Math.max(w.start,x.start),I=Math.min(h.count,Math.min(w.start+w.count,x.start+x.count));for(let P=E,F=I;P<F;P+=3){let z=h.getX(P),A=h.getX(P+1),L=h.getX(P+2);s=ah(this,y,e,n,p,_,v,z,A,L),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=w.materialIndex,t.push(s))}}else{let m=Math.max(0,x.start),C=Math.min(h.count,x.start+x.count);for(let w=m,y=C;w<y;w+=3){let E=h.getX(w),I=h.getX(w+1),P=h.getX(w+2);s=ah(this,a,e,n,p,_,v,E,I,P),s&&(s.faceIndex=Math.floor(w/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(a))for(let m=0,C=b.length;m<C;m++){let w=b[m],y=a[w.materialIndex],E=Math.max(w.start,x.start),I=Math.min(d.count,Math.min(w.start+w.count,x.start+x.count));for(let P=E,F=I;P<F;P+=3){let z=P,A=P+1,L=P+2;s=ah(this,y,e,n,p,_,v,z,A,L),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=w.materialIndex,t.push(s))}}else{let m=Math.max(0,x.start),C=Math.min(d.count,x.start+x.count);for(let w=m,y=C;w<y;w+=3){let E=w,I=w+1,P=w+2;s=ah(this,a,e,n,p,_,v,E,I,P),s&&(s.faceIndex=Math.floor(w/3),t.push(s))}}}};function fy(i,e,t,n,s,o,a,h){let d;if(e.side===Pi?d=n.intersectTriangle(a,o,s,!0,h):d=n.intersectTriangle(s,o,a,e.side===Kr,h),d===null)return null;oh.copy(h),oh.applyMatrix4(i.matrixWorld);let p=t.ray.origin.distanceTo(oh);return p<t.near||p>t.far?null:{distance:p,point:oh.clone(),object:i}}function ah(i,e,t,n,s,o,a,h,d,p){i.getVertexPosition(h,nh),i.getVertexPosition(d,ih),i.getVertexPosition(p,sh);let _=fy(i,e,t,n,nh,ih,sh,Hg);if(_){let v=new Z;pr.getBarycoord(Hg,nh,ih,sh,v),s&&(_.uv=pr.getInterpolatedAttribute(s,h,d,p,v,new dt)),o&&(_.uv1=pr.getInterpolatedAttribute(o,h,d,p,v,new dt)),a&&(_.normal=pr.getInterpolatedAttribute(a,h,d,p,v,new Z),_.normal.dot(n.direction)>0&&_.normal.multiplyScalar(-1));let b={a:h,b:d,c:p,normal:new Z,materialIndex:0};pr.getNormal(nh,ih,sh,b.normal),_.face=b,_.barycoord=v}return _}var Gr=class extends Ri{constructor(e=null,t=1,n=1,s,o,a,h,d,p=Hn,_=Hn,v,b){super(null,a,h,d,p,_,s,o,v,b),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mc=class extends ei{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},La=new Ft,Wg=new Ft,lh=[],Xg=new ss,dy=new Ft,rc=new rn,oc=new qs,_r=class extends rn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,La),Xg.copy(e.boundingBox).applyMatrix4(La),this.boundingBox.union(Xg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,La),oc.copy(e.boundingSphere).applyMatrix4(La),this.boundingSphere.union(oc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,a=e*o+1;for(let h=0;h<n.length;h++)n[h]=s[a+h]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(rc.geometry=this.geometry,rc.material=this.material,rc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(n),e.ray.intersectsSphere(oc)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,La),Wg.multiplyMatrices(n,La),rc.matrixWorld=Wg,rc.raycast(e,lh);for(let a=0,h=lh.length;a<h;a++){let d=lh[a];d.instanceId=o,d.object=this,t.push(d)}lh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Mc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gr(new Float32Array(s*this.count),s,this.count,al,Ui));let o=this.morphTexture.source.data.data,a=0;for(let p=0;p<n.length;p++)a+=n[p];let h=this.geometry.morphTargetsRelative?1:1-a,d=s*e;return o[d]=h,o.set(n,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},So=new qs,py=new dt(.5,.5),ch=new Z,Vr=class{constructor(e=new bs,t=new bs,n=new bs,s=new bs,o=new bs,a=new bs){this.planes=[e,t,n,s,o,a]}set(e,t,n,s,o,a){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(s),h[4].copy(o),h[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=is,n=!1){let s=this.planes,o=e.elements,a=o[0],h=o[1],d=o[2],p=o[3],_=o[4],v=o[5],b=o[6],x=o[7],m=o[8],C=o[9],w=o[10],y=o[11],E=o[12],I=o[13],P=o[14],F=o[15];if(s[0].setComponents(p-a,x-_,y-m,F-E).normalize(),s[1].setComponents(p+a,x+_,y+m,F+E).normalize(),s[2].setComponents(p+h,x+v,y+C,F+I).normalize(),s[3].setComponents(p-h,x-v,y-C,F-I).normalize(),n)s[4].setComponents(d,b,w,P).normalize(),s[5].setComponents(p-d,x-b,y-w,F-P).normalize();else if(s[4].setComponents(p-d,x-b,y-w,F-P).normalize(),t===is)s[5].setComponents(p+d,x+b,y+w,F+P).normalize();else if(t===za)s[5].setComponents(d,b,w,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),So.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),So.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(So)}intersectsSprite(e){So.center.set(0,0,0);let t=py.distanceTo(e.center);return So.radius=.7071067811865476+t,So.applyMatrix4(e.matrixWorld),this.intersectsSphere(So)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ch.x=s.normal.x>0?e.max.x:e.min.x,ch.y=s.normal.y>0?e.max.y:e.min.y,ch.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ch)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qg=new Ft,Nh=class i{constructor(){this.coordinateSystem=is,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let o=t[s];qg.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vr),n[s].setFromProjectionMatrix(qg,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Vr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hr=class extends rs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uh=new Z,Fh=new Z,Yg=new Ft,ac=new wo,uh=new qs,Ap=new Z,Zg=new Z,To=class extends Bn{constructor(e=new gn,t=new Hr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)Uh.fromBufferAttribute(t,s-1),Fh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uh.distanceTo(Fh);e.setAttribute("lineDistance",new kt(n,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uh.copy(n.boundingSphere),uh.applyMatrix4(s),uh.radius+=o,e.ray.intersectsSphere(uh)===!1)return;Yg.copy(s).invert(),ac.copy(e.ray).applyMatrix4(Yg);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=h*h,p=this.isLineSegments?2:1,_=n.index,b=n.attributes.position;if(_!==null){let x=Math.max(0,a.start),m=Math.min(_.count,a.start+a.count);for(let C=x,w=m-1;C<w;C+=p){let y=_.getX(C),E=_.getX(C+1),I=hh(this,e,ac,d,y,E,C);I&&t.push(I)}if(this.isLineLoop){let C=_.getX(m-1),w=_.getX(x),y=hh(this,e,ac,d,C,w,m-1);y&&t.push(y)}}else{let x=Math.max(0,a.start),m=Math.min(b.count,a.start+a.count);for(let C=x,w=m-1;C<w;C+=p){let y=hh(this,e,ac,d,C,C+1,C);y&&t.push(y)}if(this.isLineLoop){let C=hh(this,e,ac,d,m-1,x,m-1);C&&t.push(C)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function hh(i,e,t,n,s,o,a){let h=i.geometry.attributes.position;if(Uh.fromBufferAttribute(h,s),Fh.fromBufferAttribute(h,o),t.distanceSqToSegment(Uh,Fh,Ap,Zg)>n)return;Ap.applyMatrix4(i.matrixWorld);let p=e.ray.origin.distanceTo(Ap);if(!(p<e.near||p>e.far))return{distance:p,point:Zg.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Jg=new Z,Kg=new Z,qa=class extends To{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)Jg.fromBufferAttribute(t,s),Kg.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Jg.distanceTo(Kg);e.setAttribute("lineDistance",new kt(n,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sc=class extends To{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ao=class extends rs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$g=new Ft,Fp=new wo,fh=new qs,dh=new Z,Ya=class extends Bn{constructor(e=new gn,t=new Ao){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fh.copy(n.boundingSphere),fh.applyMatrix4(s),fh.radius+=o,e.ray.intersectsSphere(fh)===!1)return;$g.copy(s).invert(),Fp.copy(e.ray).applyMatrix4($g);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),d=h*h,p=n.index,v=n.attributes.position;if(p!==null){let b=Math.max(0,a.start),x=Math.min(p.count,a.start+a.count);for(let m=b,C=x;m<C;m++){let w=p.getX(m);dh.fromBufferAttribute(v,w),jg(dh,w,d,s,e,t,this)}}else{let b=Math.max(0,a.start),x=Math.min(v.count,a.start+a.count);for(let m=b,C=x;m<C;m++)dh.fromBufferAttribute(v,m),jg(dh,m,d,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function jg(i,e,t,n,s,o,a){let h=Fp.distanceSqToPoint(i);if(h<t){let d=new Z;Fp.closestPointToPoint(i,d),d.applyMatrix4(n);let p=s.ray.origin.distanceTo(d);if(p<s.near||p>s.far)return;o.push({distance:p,distanceToRay:Math.sqrt(h),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var bc=class extends Ri{constructor(e=[],t=Lo,n,s,o,a,h,d,p,_){super(e,t,n,s,o,a,h,d,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ys=class extends Ri{constructor(e,t,n,s,o,a,h,d,p){super(e,t,n,s,o,a,h,d,p),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends Ri{constructor(e,t,n=As,s,o,a,h=Hn,d=Hn,p,_=gr,v=1){if(_!==gr&&_!==Sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let b={width:e,height:t,depth:v};super(b,s,o,a,h,d,_,n,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ha(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wc=class extends Ts{constructor(e,t=As,n=Lo,s,o,a=Hn,h=Hn,d,p=gr){let _={width:e,height:e,depth:1},v=[_,_,_,_,_,_];super(e,e,t,n,s,o,a,h,d,p),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tc=class extends Ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wr=class i extends gn{constructor(e=1,t=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};let h=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);let d=[],p=[],_=[],v=[],b=0,x=0;m("z","y","x",-1,-1,n,t,e,a,o,0),m("z","y","x",1,-1,n,t,-e,a,o,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,o,4),m("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(d),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(v,2));function m(C,w,y,E,I,P,F,z,A,L,X){let W=P/A,J=F/L,ne=P/2,de=F/2,q=z/2,ie=A+1,ue=L+1,se=0,Me=0,ae=new Z;for(let oe=0;oe<ue;oe++){let ee=oe*J-de;for(let Re=0;Re<ie;Re++){let pe=Re*W-ne;ae[C]=pe*E,ae[w]=ee*I,ae[y]=q,p.push(ae.x,ae.y,ae.z),ae[C]=0,ae[w]=0,ae[y]=z>0?1:-1,_.push(ae.x,ae.y,ae.z),v.push(Re/A),v.push(1-oe/L),se+=1}}for(let oe=0;oe<L;oe++)for(let ee=0;ee<A;ee++){let Re=b+ee+ie*oe,pe=b+ee+ie*(oe+1),re=b+(ee+1)+ie*(oe+1),Le=b+(ee+1)+ie*oe;d.push(Re,pe,Le),d.push(pe,re,Le),Me+=6}h.addGroup(x,Me,X),x+=Me,b+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ac=class i extends gn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let o=[],a=[],h=[],d=[],p=new Z,_=new dt;a.push(0,0,0),h.push(0,0,1),d.push(.5,.5);for(let v=0,b=3;v<=t;v++,b+=3){let x=n+v/t*s;p.x=e*Math.cos(x),p.y=e*Math.sin(x),a.push(p.x,p.y,p.z),h.push(0,0,1),_.x=(a[b]/e+1)/2,_.y=(a[b+1]/e+1)/2,d.push(_.x,_.y)}for(let v=1;v<=t;v++)o.push(v,v+1,0);this.setIndex(o),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zs=class i extends gn{constructor(e=1,t=1,n=1,s=32,o=1,a=!1,h=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:h,thetaLength:d};let p=this;s=Math.floor(s),o=Math.floor(o);let _=[],v=[],b=[],x=[],m=0,C=[],w=n/2,y=0;E(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(_),this.setAttribute("position",new kt(v,3)),this.setAttribute("normal",new kt(b,3)),this.setAttribute("uv",new kt(x,2));function E(){let P=new Z,F=new Z,z=0,A=(t-e)/n;for(let L=0;L<=o;L++){let X=[],W=L/o,J=W*(t-e)+e;for(let ne=0;ne<=s;ne++){let de=ne/s,q=de*d+h,ie=Math.sin(q),ue=Math.cos(q);F.x=J*ie,F.y=-W*n+w,F.z=J*ue,v.push(F.x,F.y,F.z),P.set(ie,A,ue).normalize(),b.push(P.x,P.y,P.z),x.push(de,1-W),X.push(m++)}C.push(X)}for(let L=0;L<s;L++)for(let X=0;X<o;X++){let W=C[X][L],J=C[X+1][L],ne=C[X+1][L+1],de=C[X][L+1];(e>0||X!==0)&&(_.push(W,J,de),z+=3),(t>0||X!==o-1)&&(_.push(J,ne,de),z+=3)}p.addGroup(y,z,0),y+=z}function I(P){let F=m,z=new dt,A=new Z,L=0,X=P===!0?e:t,W=P===!0?1:-1;for(let ne=1;ne<=s;ne++)v.push(0,w*W,0),b.push(0,W,0),x.push(.5,.5),m++;let J=m;for(let ne=0;ne<=s;ne++){let q=ne/s*d+h,ie=Math.cos(q),ue=Math.sin(q);A.x=X*ue,A.y=w*W,A.z=X*ie,v.push(A.x,A.y,A.z),b.push(0,W,0),z.x=ie*.5+.5,z.y=ue*.5*W+.5,x.push(z.x,z.y),m++}for(let ne=0;ne<s;ne++){let de=F+ne,q=J+ne;P===!0?_.push(q,q+1,de):_.push(q+1,q,de),L+=3}p.addGroup(y,L,P===!0?1:2),y+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ec=class i extends gn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let o=[],a=[];h(s),p(n),_(),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(o.slice(),3)),this.setAttribute("uv",new kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function h(E){let I=new Z,P=new Z,F=new Z;for(let z=0;z<t.length;z+=3)x(t[z+0],I),x(t[z+1],P),x(t[z+2],F),d(I,P,F,E)}function d(E,I,P,F){let z=F+1,A=[];for(let L=0;L<=z;L++){A[L]=[];let X=E.clone().lerp(P,L/z),W=I.clone().lerp(P,L/z),J=z-L;for(let ne=0;ne<=J;ne++)ne===0&&L===z?A[L][ne]=X:A[L][ne]=X.clone().lerp(W,ne/J)}for(let L=0;L<z;L++)for(let X=0;X<2*(z-L)-1;X++){let W=Math.floor(X/2);X%2===0?(b(A[L][W+1]),b(A[L+1][W]),b(A[L][W])):(b(A[L][W+1]),b(A[L+1][W+1]),b(A[L+1][W]))}}function p(E){let I=new Z;for(let P=0;P<o.length;P+=3)I.x=o[P+0],I.y=o[P+1],I.z=o[P+2],I.normalize().multiplyScalar(E),o[P+0]=I.x,o[P+1]=I.y,o[P+2]=I.z}function _(){let E=new Z;for(let I=0;I<o.length;I+=3){E.x=o[I+0],E.y=o[I+1],E.z=o[I+2];let P=w(E)/2/Math.PI+.5,F=y(E)/Math.PI+.5;a.push(P,1-F)}m(),v()}function v(){for(let E=0;E<a.length;E+=6){let I=a[E+0],P=a[E+2],F=a[E+4],z=Math.max(I,P,F),A=Math.min(I,P,F);z>.9&&A<.1&&(I<.2&&(a[E+0]+=1),P<.2&&(a[E+2]+=1),F<.2&&(a[E+4]+=1))}}function b(E){o.push(E.x,E.y,E.z)}function x(E,I){let P=E*3;I.x=e[P+0],I.y=e[P+1],I.z=e[P+2]}function m(){let E=new Z,I=new Z,P=new Z,F=new Z,z=new dt,A=new dt,L=new dt;for(let X=0,W=0;X<o.length;X+=9,W+=6){E.set(o[X+0],o[X+1],o[X+2]),I.set(o[X+3],o[X+4],o[X+5]),P.set(o[X+6],o[X+7],o[X+8]),z.set(a[W+0],a[W+1]),A.set(a[W+2],a[W+3]),L.set(a[W+4],a[W+5]),F.copy(E).add(I).add(P).divideScalar(3);let J=w(F);C(z,W+0,E,J),C(A,W+2,I,J),C(L,W+4,P,J)}}function C(E,I,P,F){F<0&&E.x===1&&(a[I]=E.x-1),P.x===0&&P.z===0&&(a[I]=F/2/Math.PI+.5)}function w(E){return Math.atan2(E.z,-E.x)}function y(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Cc=class i extends Ec{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Oh=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),o=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,o=n.length,a;t?a=t:a=e*n[o-1];let h=0,d=o-1,p;for(;h<=d;)if(s=Math.floor(h+(d-h)/2),p=n[s]-a,p<0)h=s+1;else if(p>0)d=s-1;else{d=s;break}if(s=d,n[s]===a)return s/(o-1);let _=n[s],b=n[s+1]-_,x=(a-_)/b;return(s+x)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);let a=this.getPoint(s),h=this.getPoint(o),d=t||(a.isVector2?new dt:new Z);return d.copy(h).sub(a).normalize(),d}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Z,s=[],o=[],a=[],h=new Z,d=new Ft;for(let x=0;x<=e;x++){let m=x/e;s[x]=this.getTangentAt(m,new Z)}o[0]=new Z,a[0]=new Z;let p=Number.MAX_VALUE,_=Math.abs(s[0].x),v=Math.abs(s[0].y),b=Math.abs(s[0].z);_<=p&&(p=_,n.set(1,0,0)),v<=p&&(p=v,n.set(0,1,0)),b<=p&&n.set(0,0,1),h.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],h),a[0].crossVectors(s[0],o[0]);for(let x=1;x<=e;x++){if(o[x]=o[x-1].clone(),a[x]=a[x-1].clone(),h.crossVectors(s[x-1],s[x]),h.length()>Number.EPSILON){h.normalize();let m=Math.acos(At(s[x-1].dot(s[x]),-1,1));o[x].applyMatrix4(d.makeRotationAxis(h,m))}a[x].crossVectors(s[x],o[x])}if(t===!0){let x=Math.acos(At(o[0].dot(o[e]),-1,1));x/=e,s[0].dot(h.crossVectors(o[0],o[e]))>0&&(x=-x);for(let m=1;m<=e;m++)o[m].applyMatrix4(d.makeRotationAxis(s[m],x*m)),a[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function xm(){let i=0,e=0,t=0,n=0;function s(o,a,h,d){i=o,e=h,t=-3*o+3*a-2*h-d,n=2*o-2*a+h+d}return{initCatmullRom:function(o,a,h,d,p){s(a,h,p*(h-o),p*(d-a))},initNonuniformCatmullRom:function(o,a,h,d,p,_,v){let b=(a-o)/p-(h-o)/(p+_)+(h-a)/_,x=(h-a)/_-(d-a)/(_+v)+(d-h)/v;b*=_,x*=_,s(a,h,b,x)},calc:function(o){let a=o*o,h=a*o;return i+e*o+t*a+n*h}}}var Qg=new Z,e1=new Z,Ep=new xm,Cp=new xm,Rp=new xm,Za=class extends Oh{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Z){let n=t,s=this.points,o=s.length,a=(o-(this.closed?0:1))*e,h=Math.floor(a),d=a-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/o)+1)*o:d===0&&h===o-1&&(h=o-2,d=1);let p,_;this.closed||h>0?p=s[(h-1)%o]:(e1.subVectors(s[0],s[1]).add(s[0]),p=e1);let v=s[h%o],b=s[(h+1)%o];if(this.closed||h+2<o?_=s[(h+2)%o]:(Qg.subVectors(s[o-1],s[o-2]).add(s[o-1]),_=Qg),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,m=Math.pow(p.distanceToSquared(v),x),C=Math.pow(v.distanceToSquared(b),x),w=Math.pow(b.distanceToSquared(_),x);C<1e-4&&(C=1),m<1e-4&&(m=C),w<1e-4&&(w=C),Ep.initNonuniformCatmullRom(p.x,v.x,b.x,_.x,m,C,w),Cp.initNonuniformCatmullRom(p.y,v.y,b.y,_.y,m,C,w),Rp.initNonuniformCatmullRom(p.z,v.z,b.z,_.z,m,C,w)}else this.curveType==="catmullrom"&&(Ep.initCatmullRom(p.x,v.x,b.x,_.x,this.tension),Cp.initCatmullRom(p.y,v.y,b.y,_.y,this.tension),Rp.initCatmullRom(p.z,v.z,b.z,_.z,this.tension));return n.set(Ep.calc(d),Cp.calc(d),Rp.calc(d)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ja=class i extends Ec{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Wi=class i extends gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,a=t/2,h=Math.floor(n),d=Math.floor(s),p=h+1,_=d+1,v=e/h,b=t/d,x=[],m=[],C=[],w=[];for(let y=0;y<_;y++){let E=y*b-a;for(let I=0;I<p;I++){let P=I*v-o;m.push(P,-E,0),C.push(0,0,1),w.push(I/h),w.push(1-y/d)}}for(let y=0;y<d;y++)for(let E=0;E<h;E++){let I=E+p*y,P=E+p*(y+1),F=E+1+p*(y+1),z=E+1+p*y;x.push(I,P,z),x.push(P,F,z)}this.setIndex(x),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(C,3)),this.setAttribute("uv",new kt(w,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Xr=class i extends gn{constructor(e=.5,t=1,n=32,s=1,o=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let h=[],d=[],p=[],_=[],v=e,b=(t-e)/s,x=new Z,m=new dt;for(let C=0;C<=s;C++){for(let w=0;w<=n;w++){let y=o+w/n*a;x.x=v*Math.cos(y),x.y=v*Math.sin(y),d.push(x.x,x.y,x.z),p.push(0,0,1),m.x=(x.x/t+1)/2,m.y=(x.y/t+1)/2,_.push(m.x,m.y)}v+=b}for(let C=0;C<s;C++){let w=C*(n+1);for(let y=0;y<n;y++){let E=y+w,I=E,P=E+n+1,F=E+n+2,z=E+1;h.push(I,P,z),h.push(P,F,z)}}this.setIndex(h),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(p,3)),this.setAttribute("uv",new kt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vr=class i extends gn{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,a=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:h},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let d=Math.min(a+h,Math.PI),p=0,_=[],v=new Z,b=new Z,x=[],m=[],C=[],w=[];for(let y=0;y<=n;y++){let E=[],I=y/n,P=a+I*h,F=e*Math.cos(P),z=Math.sqrt(e*e-F*F),A=0;y===0&&a===0?A=.5/t:y===n&&d===Math.PI&&(A=-.5/t);for(let L=0;L<=t;L++){let X=L/t,W=s+X*o;v.x=-z*Math.cos(W),v.y=F,v.z=z*Math.sin(W),m.push(v.x,v.y,v.z),b.copy(v).normalize(),C.push(b.x,b.y,b.z),w.push(X+A,1-I),E.push(p++)}_.push(E)}for(let y=0;y<n;y++)for(let E=0;E<t;E++){let I=_[y][E+1],P=_[y][E],F=_[y+1][E],z=_[y+1][E+1];(y!==0||a>0)&&x.push(I,P,z),(y!==n-1||d<Math.PI)&&x.push(P,F,z)}this.setIndex(x),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(C,3)),this.setAttribute("uv",new kt(w,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function No(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(t1(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(t1(s[0])){let o=[];for(let a=0,h=s.length;a<h;a++)o[a]=s[a].clone();e[t][n]=o}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bi(i){let e={};for(let t=0;t<i.length;t++){let n=No(i[t]);for(let s in n)e[s]=n[s]}return e}function t1(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function my(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _m(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}var J1={clone:No,merge:bi},gy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xi=class extends rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gy,this.fragmentShader=xy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=my(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new an().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bh=class extends Xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qr=class extends rs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ka=class extends rs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=$h,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$a=class extends rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},kh=class extends rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};var ja=class extends Hr{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Da(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ph(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let h=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=o)){let h=t[1];e<h&&(n=2,o=h);for(let d=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(s=o,o=t[--n-1],e>=o)break t}a=n,n=0;break n}break e}for(;n<a;){let h=n+a>>>1;e<t[h]?a=h:n=h+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let a=0;a!==s;++a)t[a]=n[o+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zh=class extends Yr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dp,endingEnd:Dp}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,a=e+1,h=s[o],d=s[a];if(h===void 0)switch(this.getSettings_().endingStart){case Np:o=e,h=2*t-n;break;case Up:o=s.length-2,h=t+s[o]-s[o+1];break;default:o=e,h=n}if(d===void 0)switch(this.getSettings_().endingEnd){case Np:a=e,d=2*n-t;break;case Up:a=1,d=n+s[1]-s[0];break;default:a=e-1,d=t}let p=(n-t)*.5,_=this.valueSize;this._weightPrev=p/(t-h),this._weightNext=p/(d-n),this._offsetPrev=o*_,this._offsetNext=a*_}interpolate_(e,t,n,s){let o=this.resultBuffer,a=this.sampleValues,h=this.valueSize,d=e*h,p=d-h,_=this._offsetPrev,v=this._offsetNext,b=this._weightPrev,x=this._weightNext,m=(n-t)/(s-t),C=m*m,w=C*m,y=-b*w+2*b*C-b*m,E=(1+b)*w+(-1.5-2*b)*C+(-.5+b)*m+1,I=(-1-x)*w+(1.5+x)*C+.5*m,P=x*w-x*C;for(let F=0;F!==h;++F)o[F]=y*a[_+F]+E*a[p+F]+I*a[d+F]+P*a[v+F];return o}},Gh=class extends Yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,a=this.sampleValues,h=this.valueSize,d=e*h,p=d-h,_=(n-t)/(s-t),v=1-_;for(let b=0;b!==h;++b)o[b]=a[p+b]*v+a[d+b]*_;return o}},Vh=class extends Yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hh=class extends Yr{interpolate_(e,t,n,s){let o=this.resultBuffer,a=this.sampleValues,h=this.valueSize,d=e*h,p=d-h,_=this.inTangents,v=this.outTangents;if(!_||!v){let m=(n-t)/(s-t),C=1-m;for(let w=0;w!==h;++w)o[w]=a[p+w]*C+a[d+w]*m;return o}let b=h*2,x=e-1;for(let m=0;m!==h;++m){let C=a[p+m],w=a[d+m],y=x*b+m*2,E=v[y],I=v[y+1],P=e*b+m*2,F=_[P],z=_[P+1],A=vy(n,t,E,F,s);o[m]=K1(A,C,I,z,w)}return o}};function K1(i,e,t,n,s){let o=1-i;return o*o*o*e+3*o*o*i*t+3*o*i*i*n+i*i*i*s}function _y(i,e,t,n,s){let o=1-i;return 3*o*o*(t-e)+6*o*i*(n-t)+3*i*i*(s-n)}function vy(i,e,t,n,s){let o=(i-e)/(s-e);for(let a=0;a<8;a++){let h=K1(o,e,t,n,s)-i;if(Math.abs(h)<1e-10)break;let d=_y(o,e,t,n,s);if(Math.abs(d)<1e-10)break;o=Math.max(0,Math.min(1,o-h/d))}return o}var qi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Da(t,this.TimeBufferType),this.values=Da(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Da(e.times,Array),values:Da(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ph(e.settings)&&(n.settings={inTangents:Da(e.settings.inTangents,Array),outTangents:Da(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hc:t=this.InterpolantFactoryMethodDiscrete;break;case Rh:t=this.InterpolantFactoryMethodLinear;break;case _h:t=this.InterpolantFactoryMethodSmooth;break;case Lp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hc;case this.InterpolantFactoryMethodLinear:return Rh;case this.InterpolantFactoryMethodSmooth:return _h;case this.InterpolantFactoryMethodBezier:return Lp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ph(this.settings)&&(n1(this.settings.inTangents,e),n1(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ph(this.settings)&&(i1(this.settings.inTangents,e),i1(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,o=0,a=s-1;for(;o!==s&&n[o]<e;)++o;for(;a!==-1&&n[a]>t;)--a;if(++a,o!==0||a!==s){o>=a&&(a=Math.max(a,1),o=a-1);let h=this.getValueSize();this.times=n.slice(o,a),this.values=this.values.slice(o*h,a*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(yt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(yt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let h=0;h!==o;h++){let d=n[h];if(typeof d=="number"&&isNaN(d)){yt("KeyframeTrack: Time is not a valid number.",this,h,d),e=!1;break}if(a!==null&&a>d){yt("KeyframeTrack: Out of order keys.",this,h,d,a),e=!1;break}a=d}if(s!==void 0&&Nv(s))for(let h=0,d=s.length;h!==d;++h){let p=s[h];if(isNaN(p)){yt("KeyframeTrack: Value is not a valid number.",this,h,p),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_h,o=e.length-1,a=1;for(let h=1;h<o;++h){let d=!1,p=e[h],_=e[h+1];if(p!==_&&(h!==1||p!==e[0]))if(s)d=!0;else{let v=h*n,b=v-n,x=v+n;for(let m=0;m!==n;++m){let C=t[v+m];if(C!==t[b+m]||C!==t[x+m]){d=!0;break}}}if(d){if(h!==a){e[a]=e[h];let v=h*n,b=a*n;for(let x=0;x!==n;++x)t[b+x]=t[v+x]}++a}}if(o>0){e[a]=e[o];for(let h=o*n,d=a*n,p=0;p!==n;++p)t[d+p]=t[h+p];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ph(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function n1(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function i1(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}qi.prototype.ValueTypeName="";qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=Rh;var Zr=class extends qi{constructor(e,t,n){super(e,t,n)}};Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=hc;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wh=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}};Wh.prototype.ValueTypeName="color";var Xh=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}};Xh.prototype.ValueTypeName="number";var qh=class extends Yr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,a=this.sampleValues,h=this.valueSize,d=(n-t)/(s-t),p=e*h;for(let _=p+h;p!==_;p+=4)Hi.slerpFlat(o,0,a,p-h,a,p,d);return o}},Rc=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new qh(this.times,this.values,this.getValueSize(),e)}};Rc.prototype.ValueTypeName="quaternion";Rc.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends qi{constructor(e,t,n){super(e,t,n)}};Jr.prototype.ValueTypeName="string";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=hc;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yh=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}};Yh.prototype.ValueTypeName="vector";var Zh=class{constructor(e,t,n){let s=this,o=!1,a=0,h=0,d,p=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(_){h++,o===!1&&s.onStart!==void 0&&s.onStart(_,a,h),o=!0},this.itemEnd=function(_){a++,s.onProgress!==void 0&&s.onProgress(_,a,h),a===h&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(_){s.onError!==void 0&&s.onError(_)},this.resolveURL=function(_){return _=_.normalize("NFC"),d?d(_):_},this.setURLModifier=function(_){return d=_,this},this.addHandler=function(_,v){return p.push(_,v),this},this.removeHandler=function(_){let v=p.indexOf(_);return v!==-1&&p.splice(v,2),this},this.getHandler=function(_){for(let v=0,b=p.length;v<b;v+=2){let x=p[v],m=p[v+1];if(x.global&&(x.lastIndex=0),x.test(_))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$1=new Zh,Jh=class{constructor(e){this.manager=e!==void 0?e:$1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends Bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},el=class extends Qa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Pp=new Ft,s1=new Z,r1=new Z,Pc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;s1.setFromMatrixPosition(e.matrixWorld),t.position.copy(s1),r1.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(r1),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Pp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Pp,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,a=s?s.z/o.x:1,h=s?s.w/o.y:1,d=s?s.x/o.x:0,p=s?s.y/o.y:0;e.coordinateSystem===za||e.reversedDepth?t.set(.5*a,0,0,.5*a+d,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+d,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),t.multiply(Pp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mh=new Z,gh=new Hi,Hs=new Z,Ic=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=is,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mh,gh,Hs),Hs.x===1&&Hs.y===1&&Hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mh,gh,Hs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mh,gh,Hs),Hs.x===1&&Hs.y===1&&Hs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mh,gh,Hs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zr=new Z,o1=new dt,a1=new dt,Di=class extends Ic{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,o1,a1),t.subVectors(a1,o1)}setViewOffset(e,t,n,s,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let d=a.fullWidth,p=a.fullHeight;o+=a.offsetX*s/d,t-=a.offsetY*n/p,s*=a.width/d,n*=a.height/p}let h=this.filmOffset;h!==0&&(o+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Op=class extends Pc{constructor(){super(new Di(90,1,.5,500)),this.isPointLightShadow=!0}},Eo=class extends Qa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Op}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},yr=class extends Ic{constructor(e=-1,t=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,a=n+e,h=s+t,d=s-t;if(this.view!==null&&this.view.enabled){let p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=p*this.view.offsetX,a=o+p*this.view.width,h-=_*this.view.offsetY,d=h-_*this.view.height}this.projectionMatrix.makeOrthographic(o,a,h,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bp=class extends Pc{constructor(){super(new yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Co=class extends Qa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new Bp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Na=-90,Ua=1,tl=class extends Bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Di(Na,Ua,e,t);s.layers=this.layers,this.add(s);let o=new Di(Na,Ua,e,t);o.layers=this.layers,this.add(o);let a=new Di(Na,Ua,e,t);a.layers=this.layers,this.add(a);let h=new Di(Na,Ua,e,t);h.layers=this.layers,this.add(h);let d=new Di(Na,Ua,e,t);d.layers=this.layers,this.add(d);let p=new Di(Na,Ua,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,a,h,d]=t;for(let p of t)this.remove(p);if(e===is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===za)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,a,h,d,p,_]=this.children,v=e.getRenderTarget(),b=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let w=!1;e.isWebGLRenderer===!0?w=e.state.buffers.depth.getReversed():w=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,s),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,3,s),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,s),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),n.texture.mipmapsAutoUpdate=C,e.setRenderTarget(n,5,s),w&&e.autoClear===!1&&e.clearDepth(),e.render(t,_),e.setRenderTarget(v,b,x),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Kh=class extends Di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vm="\\[\\]\\.:\\/",yy=new RegExp("["+vm+"]","g"),ym="[^"+vm+"]",My="[^"+vm.replace("\\.","")+"]",Sy=/((?:WC+[\/:])*)/.source.replace("WC",ym),by=/(WCOD+)?/.source.replace("WCOD",My),wy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ym),Ty=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ym),Ay=new RegExp("^"+Sy+by+wy+Ty+"$"),Ey=["material","materials","bones","map"],kp=class{constructor(e,t,n){let s=n||yn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yy,"")}static parseTrackName(e){let t=Ay.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);Ey.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let a=0;a<o.length;a++){let h=o[a];if(h.name===t||h.uuid===t)return h;let d=n(h.children);if(d)return d}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let p=t.objectIndex;switch(n){case"materials":if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let _=0;_<e.length;_++)if(e[_].name===p){p=_;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(p!==void 0){if(e[p]===void 0){yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[p]}}let a=e[s];if(a===void 0){let p=t.nodeName;yt("PropertyBinding: Trying to update property for track: "+p+"."+s+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}d=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(d=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yn.Composite=kp;yn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yn.prototype.GetterByBindingType=[yn.prototype._getValue_direct,yn.prototype._getValue_array,yn.prototype._getValue_arrayElement,yn.prototype._getValue_toArray];yn.prototype.SetterByBindingTypeAndVersioning=[[yn.prototype._setValue_direct,yn.prototype._setValue_direct_setNeedsUpdate,yn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_array,yn.prototype._setValue_array_setNeedsUpdate,yn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_arrayElement,yn.prototype._setValue_arrayElement_setNeedsUpdate,yn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yn.prototype._setValue_fromArray,yn.prototype._setValue_fromArray_setNeedsUpdate,yn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var w3=new Float32Array(1);var l1=new Ft,Lc=class{constructor(e,t,n=0,s=1/0){this.ray=new wo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):yt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return l1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(l1),this}intersectObject(e,t=!0,n=[]){return zp(e,this,n,t),n.sort(c1),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)zp(e[s],this,n,t);return n.sort(c1),n}};function c1(i,e){return i.distance-e.distance}function zp(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let o=i.children;for(let a=0,h=o.length;a<h;a++)zp(o[a],e,t,!0)}}var Gp=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let o=this.elements;return o[0]=e,o[2]=t,o[1]=n,o[3]=s,this}};var u1=new Z,xh=new Z,Fa=new Z,Oa=new Z,Ip=new Z,Cy=new Z,Ry=new Z,Dc=class{constructor(e=new Z,t=new Z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){u1.subVectors(e,this.start),xh.subVectors(this.end,this.start);let n=xh.dot(xh);if(n===0)return 0;let o=xh.dot(u1)/n;return t&&(o=At(o,0,1)),o}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=Cy,n=Ry){let s=10000000000000001e-32,o,a,h=this.start,d=e.start,p=this.end,_=e.end;Fa.subVectors(p,h),Oa.subVectors(_,d),Ip.subVectors(h,d);let v=Fa.dot(Fa),b=Oa.dot(Oa),x=Oa.dot(Ip);if(v<=s&&b<=s)return t.copy(h),n.copy(d),t.distanceToSquared(n);if(v<=s)o=0,a=x/b,a=At(a,0,1);else{let m=Fa.dot(Ip);if(b<=s)a=0,o=At(-m/v,0,1);else{let C=Fa.dot(Oa),w=v*b-C*C;w!==0?o=At((C*x-m*b)/w,0,1):o=0,a=(C*o+x)/b,a<0?(a=0,o=At(-m/v,0,1)):a>1&&(a=1,o=At((C-m)/v,0,1))}}return t.copy(h).addScaledVector(Fa,o),n.copy(d).addScaledVector(Oa,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Mm(i,e,t,n){let s=Py(n);switch(t){case rm:return i*e;case al:return i*e/s.components*s.byteLength;case rf:return i*e/s.components*s.byteLength;case $r:return i*e*2/s.components*s.byteLength;case of:return i*e*2/s.components*s.byteLength;case om:return i*e*3/s.components*s.byteLength;case Es:return i*e*4/s.components*s.byteLength;case af:return i*e*4/s.components*s.byteLength;case Uc:case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cf:case hf:return Math.max(i,16)*Math.max(e,8)/4;case lf:case uf:return Math.max(i,8)*Math.max(e,8)/2;case ff:case df:case mf:case gf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pf:case kc:case xf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _f:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Mf:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Af:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cf:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case If:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Lf:case Df:case Nf:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Uf:case Ff:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zc:case Of:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Py(i){switch(i){case Si:case tm:return{byteLength:1,components:1};case ol:case nm:case Yi:return{byteLength:2,components:1};case nf:case sf:return{byteLength:2,components:4};case As:case tf:case Ui:return{byteLength:4,components:1};case im:case sm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vx(){let i=null,e=!1,t=null,n=null;function s(o,a){n=i.requestAnimationFrame(s),t(o,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Ly(i){let e=new WeakMap;function t(h,d){let p=h.array,_=h.usage,v=p.byteLength,b=i.createBuffer();i.bindBuffer(d,b),i.bufferData(d,p,_),h.onUploadCallback();let x;if(p instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)x=i.HALF_FLOAT;else if(p instanceof Uint16Array)h.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=i.SHORT;else if(p instanceof Uint32Array)x=i.UNSIGNED_INT;else if(p instanceof Int32Array)x=i.INT;else if(p instanceof Int8Array)x=i.BYTE;else if(p instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:b,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:v}}function n(h,d,p){let _=d.array,v=d.updateRanges;if(i.bindBuffer(p,h),v.length===0)i.bufferSubData(p,0,_);else{v.sort((x,m)=>x.start-m.start);let b=0;for(let x=1;x<v.length;x++){let m=v[b],C=v[x];C.start<=m.start+m.count+1?m.count=Math.max(m.count,C.start+C.count-m.start):(++b,v[b]=C)}v.length=b+1;for(let x=0,m=v.length;x<m;x++){let C=v[x];i.bufferSubData(p,C.start*_.BYTES_PER_ELEMENT,_,C.start,C.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let d=e.get(h);d&&(i.deleteBuffer(d.buffer),e.delete(h))}function a(h,d){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let p=e.get(h);if(p===void 0)e.set(h,t(h,d));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,h,d),p.version=h.version}}return{get:s,remove:o,update:a}}var Dy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ny=`#ifdef USE_ALPHAHASH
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
#endif`,Uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Oy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,By=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ky=`#ifdef USE_AOMAP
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
#endif`,zy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gy=`#ifdef USE_BATCHING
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
#endif`,Vy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qy=`#ifdef USE_IRIDESCENCE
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
#endif`,Yy=`#ifdef USE_BUMPMAP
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
#endif`,Zy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nM=`#define PI 3.141592653589793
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
} // validated`,iM=`vec3 transformedNormal = objectNormal;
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
#endif`,sM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lM="gl_FragColor = linearToOutputTexel( gl_FragColor );",cM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uM=`#ifdef USE_ENVMAP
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
#endif`,hM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fM=`#ifdef USE_ENVMAP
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
#endif`,dM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pM=`#ifdef USE_ENVMAP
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
#endif`,mM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_M=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vM=`#ifdef USE_GRADIENTMAP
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
}`,yM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,MM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wM=`#ifdef USE_ENVMAP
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
#endif`,TM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,CM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RM=`PhysicalMaterial material;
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
#endif`,PM=`uniform sampler2D dfgLUT;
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
}`,IM=`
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
#endif`,LM=`#if defined( RE_IndirectDiffuse )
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
#endif`,DM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,UM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,GM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,VM=`#if defined( USE_POINTS_UV )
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
#endif`,HM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qM=`#if defined( USE_MORPHCOLORS )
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
#endif`,YM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZM=`#ifdef USE_MORPHTARGETS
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
#endif`,JM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$M=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t2=`#ifdef USE_NORMALMAP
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
#endif`,n2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x2=`float getShadowMask() {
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
}`,_2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v2=`#ifdef USE_SKINNING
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
#endif`,y2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M2=`#ifdef USE_SKINNING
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
#endif`,S2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A2=`#ifdef USE_TRANSMISSION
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
#endif`,E2=`#ifdef USE_TRANSMISSION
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
#endif`,C2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D2=`uniform sampler2D t2D;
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
}`,N2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U2=`uniform float backgroundBlurriness;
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
}`,F2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B2=`#include <common>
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
}`,k2=`#if DEPTH_PACKING == 3200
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
}`,z2=`#define DISTANCE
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
}`,G2=`#define DISTANCE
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
}`,V2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W2=`uniform float scale;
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
}`,X2=`uniform vec3 diffuse;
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
}`,q2=`#include <common>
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
}`,Y2=`uniform vec3 diffuse;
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
}`,Z2=`#define LAMBERT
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
}`,J2=`#define LAMBERT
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
}`,K2=`#define MATCAP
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
}`,$2=`#define MATCAP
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
}`,j2=`#define NORMAL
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
}`,Q2=`#define NORMAL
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
}`,eS=`#define PHONG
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
}`,tS=`#define PHONG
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
}`,nS=`#define STANDARD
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
}`,iS=`#define STANDARD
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
}`,sS=`#define TOON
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
}`,rS=`#define TOON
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
}`,oS=`uniform float size;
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
}`,aS=`uniform vec3 diffuse;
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
}`,lS=`#include <common>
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
}`,cS=`uniform vec3 color;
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
}`,uS=`uniform float rotation;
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
}`,hS=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:Dy,alphahash_pars_fragment:Ny,alphamap_fragment:Uy,alphamap_pars_fragment:Fy,alphatest_fragment:Oy,alphatest_pars_fragment:By,aomap_fragment:ky,aomap_pars_fragment:zy,batching_pars_vertex:Gy,batching_vertex:Vy,begin_vertex:Hy,beginnormal_vertex:Wy,bsdfs:Xy,iridescence_fragment:qy,bumpmap_pars_fragment:Yy,clipping_planes_fragment:Zy,clipping_planes_pars_fragment:Jy,clipping_planes_pars_vertex:Ky,clipping_planes_vertex:$y,color_fragment:jy,color_pars_fragment:Qy,color_pars_vertex:eM,color_vertex:tM,common:nM,defaultnormal_vertex:iM,displacementmap_pars_vertex:sM,displacementmap_vertex:rM,emissivemap_fragment:oM,emissivemap_pars_fragment:aM,colorspace_fragment:lM,colorspace_pars_fragment:cM,envmap_fragment:uM,envmap_common_pars_fragment:hM,envmap_pars_fragment:fM,envmap_pars_vertex:dM,envmap_physical_pars_fragment:wM,envmap_vertex:pM,fog_vertex:mM,fog_pars_vertex:gM,fog_fragment:xM,fog_pars_fragment:_M,gradientmap_pars_fragment:vM,lightmap_pars_fragment:yM,lights_lambert_fragment:MM,lights_lambert_pars_fragment:SM,lights_pars_begin:bM,lights_toon_fragment:TM,lights_toon_pars_fragment:AM,lights_phong_fragment:EM,lights_phong_pars_fragment:CM,lights_physical_fragment:RM,lights_physical_pars_fragment:PM,lights_fragment_begin:IM,lights_fragment_maps:LM,lights_fragment_end:DM,lightprobes_pars_fragment:NM,logdepthbuf_fragment:UM,logdepthbuf_pars_fragment:FM,logdepthbuf_pars_vertex:OM,logdepthbuf_vertex:BM,map_fragment:kM,map_pars_fragment:zM,map_particle_fragment:GM,map_particle_pars_fragment:VM,metalnessmap_fragment:HM,metalnessmap_pars_fragment:WM,morphinstance_vertex:XM,morphcolor_vertex:qM,morphnormal_vertex:YM,morphtarget_pars_vertex:ZM,morphtarget_vertex:JM,normal_fragment_begin:KM,normal_fragment_maps:$M,normal_pars_fragment:jM,normal_pars_vertex:QM,normal_vertex:e2,normalmap_pars_fragment:t2,clearcoat_normal_fragment_begin:n2,clearcoat_normal_fragment_maps:i2,clearcoat_pars_fragment:s2,iridescence_pars_fragment:r2,opaque_fragment:o2,packing:a2,premultiplied_alpha_fragment:l2,project_vertex:c2,dithering_fragment:u2,dithering_pars_fragment:h2,roughnessmap_fragment:f2,roughnessmap_pars_fragment:d2,shadowmap_pars_fragment:p2,shadowmap_pars_vertex:m2,shadowmap_vertex:g2,shadowmask_pars_fragment:x2,skinbase_vertex:_2,skinning_pars_vertex:v2,skinning_vertex:y2,skinnormal_vertex:M2,specularmap_fragment:S2,specularmap_pars_fragment:b2,tonemapping_fragment:w2,tonemapping_pars_fragment:T2,transmission_fragment:A2,transmission_pars_fragment:E2,uv_pars_fragment:C2,uv_pars_vertex:R2,uv_vertex:P2,worldpos_vertex:I2,background_vert:L2,background_frag:D2,backgroundCube_vert:N2,backgroundCube_frag:U2,cube_vert:F2,cube_frag:O2,depth_vert:B2,depth_frag:k2,distance_vert:z2,distance_frag:G2,equirect_vert:V2,equirect_frag:H2,linedashed_vert:W2,linedashed_frag:X2,meshbasic_vert:q2,meshbasic_frag:Y2,meshlambert_vert:Z2,meshlambert_frag:J2,meshmatcap_vert:K2,meshmatcap_frag:$2,meshnormal_vert:j2,meshnormal_frag:Q2,meshphong_vert:eS,meshphong_frag:tS,meshphysical_vert:nS,meshphysical_frag:iS,meshtoon_vert:sS,meshtoon_frag:rS,points_vert:oS,points_frag:aS,shadow_vert:lS,shadow_frag:cS,sprite_vert:uS,sprite_frag:hS},Ze={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},$s={basic:{uniforms:bi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:bi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:bi([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:bi([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:bi([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Je(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:bi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:bi([Ze.points,Ze.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:bi([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:bi([Ze.common,Ze.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:bi([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:bi([Ze.sprite,Ze.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:bi([Ze.common,Ze.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:bi([Ze.lights,Ze.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};$s.physical={uniforms:bi([$s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var kf={r:0,b:0,g:0},fS=new Ft,yx=new Mt;yx.set(-1,0,0,0,1,0,0,0,1);function dS(i,e,t,n,s,o){let a=new Je(0),h=s===!0?0:1,d,p,_=null,v=0,b=null;function x(E){let I=E.isScene===!0?E.background:null;if(I&&I.isTexture){let P=E.backgroundBlurriness>0;I=e.get(I,P)}return I}function m(E){let I=!1,P=x(E);P===null?w(a,h):P&&P.isColor&&(w(P,1),I=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,o):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(E,I){let P=x(I);P&&P.isCubeTexture?(p===void 0&&(p=new rn(new Wr(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:No($s.backgroundCube.uniforms),vertexShader:$s.backgroundCube.vertexShader,fragmentShader:$s.backgroundCube.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(F,z,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(p)),p.material.uniforms.envMap.value=P,p.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(fS.makeRotationFromEuler(I.backgroundRotation)).transpose(),P.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(yx),p.material.toneMapped=Bt.getTransfer(P.colorSpace)!==jt,(_!==P||v!==P.version||b!==i.toneMapping)&&(p.material.needsUpdate=!0,_=P,v=P.version,b=i.toneMapping),p.layers.enableAll(),E.unshift(p,p.geometry,p.material,0,0,null)):P&&P.isTexture&&(d===void 0&&(d=new rn(new Wi(2,2),new Xi({name:"BackgroundMaterial",uniforms:No($s.background.uniforms),vertexShader:$s.background.vertexShader,fragmentShader:$s.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=P,d.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,d.material.toneMapped=Bt.getTransfer(P.colorSpace)!==jt,P.matrixAutoUpdate===!0&&P.updateMatrix(),d.material.uniforms.uvTransform.value.copy(P.matrix),(_!==P||v!==P.version||b!==i.toneMapping)&&(d.material.needsUpdate=!0,_=P,v=P.version,b=i.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null))}function w(E,I){E.getRGB(kf,_m(i)),t.buffers.color.setClear(kf.r,kf.g,kf.b,I,o)}function y(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,I=1){a.set(E),h=I,w(a,h)},getClearAlpha:function(){return h},setClearAlpha:function(E){h=E,w(a,h)},render:m,addToRenderList:C,dispose:y}}function pS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=b(null),o=s,a=!1;function h(J,ne,de,q,ie){let ue=!1,se=v(J,q,de,ne);o!==se&&(o=se,p(o.object)),ue=x(J,q,de,ie),ue&&m(J,q,de,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(ue||a)&&(a=!1,P(J,ne,de,q),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function d(){return i.createVertexArray()}function p(J){return i.bindVertexArray(J)}function _(J){return i.deleteVertexArray(J)}function v(J,ne,de,q){let ie=q.wireframe===!0,ue=n[ne.id];ue===void 0&&(ue={},n[ne.id]=ue);let se=J.isInstancedMesh===!0?J.id:0,Me=ue[se];Me===void 0&&(Me={},ue[se]=Me);let ae=Me[de.id];ae===void 0&&(ae={},Me[de.id]=ae);let oe=ae[ie];return oe===void 0&&(oe=b(d()),ae[ie]=oe),oe}function b(J){let ne=[],de=[],q=[];for(let ie=0;ie<t;ie++)ne[ie]=0,de[ie]=0,q[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ne,enabledAttributes:de,attributeDivisors:q,object:J,attributes:{},index:null}}function x(J,ne,de,q){let ie=o.attributes,ue=ne.attributes,se=0,Me=de.getAttributes();for(let ae in Me)if(Me[ae].location>=0){let ee=ie[ae],Re=ue[ae];if(Re===void 0&&(ae==="instanceMatrix"&&J.instanceMatrix&&(Re=J.instanceMatrix),ae==="instanceColor"&&J.instanceColor&&(Re=J.instanceColor)),ee===void 0||ee.attribute!==Re||Re&&ee.data!==Re.data)return!0;se++}return o.attributesNum!==se||o.index!==q}function m(J,ne,de,q){let ie={},ue=ne.attributes,se=0,Me=de.getAttributes();for(let ae in Me)if(Me[ae].location>=0){let ee=ue[ae];ee===void 0&&(ae==="instanceMatrix"&&J.instanceMatrix&&(ee=J.instanceMatrix),ae==="instanceColor"&&J.instanceColor&&(ee=J.instanceColor));let Re={};Re.attribute=ee,ee&&ee.data&&(Re.data=ee.data),ie[ae]=Re,se++}o.attributes=ie,o.attributesNum=se,o.index=q}function C(){let J=o.newAttributes;for(let ne=0,de=J.length;ne<de;ne++)J[ne]=0}function w(J){y(J,0)}function y(J,ne){let de=o.newAttributes,q=o.enabledAttributes,ie=o.attributeDivisors;de[J]=1,q[J]===0&&(i.enableVertexAttribArray(J),q[J]=1),ie[J]!==ne&&(i.vertexAttribDivisor(J,ne),ie[J]=ne)}function E(){let J=o.newAttributes,ne=o.enabledAttributes;for(let de=0,q=ne.length;de<q;de++)ne[de]!==J[de]&&(i.disableVertexAttribArray(de),ne[de]=0)}function I(J,ne,de,q,ie,ue,se){se===!0?i.vertexAttribIPointer(J,ne,de,ie,ue):i.vertexAttribPointer(J,ne,de,q,ie,ue)}function P(J,ne,de,q){C();let ie=q.attributes,ue=de.getAttributes(),se=ne.defaultAttributeValues;for(let Me in ue){let ae=ue[Me];if(ae.location>=0){let oe=ie[Me];if(oe===void 0&&(Me==="instanceMatrix"&&J.instanceMatrix&&(oe=J.instanceMatrix),Me==="instanceColor"&&J.instanceColor&&(oe=J.instanceColor)),oe!==void 0){let ee=oe.normalized,Re=oe.itemSize,pe=e.get(oe);if(pe===void 0)continue;let re=pe.buffer,Le=pe.type,Se=pe.bytesPerElement,Ee=Le===i.INT||Le===i.UNSIGNED_INT||oe.gpuType===tf;if(oe.isInterleavedBufferAttribute){let De=oe.data,Ke=De.isInterleavedBuffer===!0?De.stride:De.itemSize,_t=oe.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let je=0;je<ae.locationSize;je++)y(ae.location+je,De.meshPerAttribute);J.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let je=0;je<ae.locationSize;je++)w(ae.location+je);i.bindBuffer(i.ARRAY_BUFFER,re);for(let je=0;je<ae.locationSize;je++)I(ae.location+je,Re/ae.locationSize,Le,ee,Ke*Se,(_t+Re/ae.locationSize*je)*Se,Ee)}else{if(oe.isInstancedBufferAttribute){for(let De=0;De<ae.locationSize;De++)y(ae.location+De,oe.meshPerAttribute);J.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let De=0;De<ae.locationSize;De++)w(ae.location+De);i.bindBuffer(i.ARRAY_BUFFER,re);for(let De=0;De<ae.locationSize;De++)I(ae.location+De,Re/ae.locationSize,Le,ee,Re*Se,Re/ae.locationSize*De*Se,Ee)}}else if(se!==void 0){let ee=se[Me];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(ae.location,ee);break;case 3:i.vertexAttrib3fv(ae.location,ee);break;case 4:i.vertexAttrib4fv(ae.location,ee);break;default:i.vertexAttrib1fv(ae.location,ee)}}}}E()}function F(){X();for(let J in n){let ne=n[J];for(let de in ne){let q=ne[de];for(let ie in q){let ue=q[ie];for(let se in ue)_(ue[se].object),delete ue[se];delete q[ie]}}delete n[J]}}function z(J){if(n[J.id]===void 0)return;let ne=n[J.id];for(let de in ne){let q=ne[de];for(let ie in q){let ue=q[ie];for(let se in ue)_(ue[se].object),delete ue[se];delete q[ie]}}delete n[J.id]}function A(J){for(let ne in n){let de=n[ne];for(let q in de){let ie=de[q];if(ie[J.id]===void 0)continue;let ue=ie[J.id];for(let se in ue)_(ue[se].object),delete ue[se];delete ie[J.id]}}}function L(J){for(let ne in n){let de=n[ne],q=J.isInstancedMesh===!0?J.id:0,ie=de[q];if(ie!==void 0){for(let ue in ie){let se=ie[ue];for(let Me in se)_(se[Me].object),delete se[Me];delete ie[ue]}delete de[q],Object.keys(de).length===0&&delete n[ne]}}}function X(){W(),a=!0,o!==s&&(o=s,p(o.object))}function W(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:X,resetDefaultState:W,dispose:F,releaseStatesOfGeometry:z,releaseStatesOfObject:L,releaseStatesOfProgram:A,initAttributes:C,enableAttribute:w,disableUnusedAttributes:E}}function mS(i,e,t){let n;function s(d){n=d}function o(d,p){i.drawArrays(n,d,p),t.update(p,n,1)}function a(d,p,_){_!==0&&(i.drawArraysInstanced(n,d,p,_),t.update(p,n,_))}function h(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,p,0,_);let b=0;for(let x=0;x<_;x++)b+=p[x];t.update(b,n,1)}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=h}function gS(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Es&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(A){let L=A===Yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Si&&A!==Ui&&!L&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp",_=d(p);_!==p&&(ft("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);let v=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),b=t.logarithmicDepthBuffer===!0&&v===!1;t.reversedDepthBuffer===!0&&v===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&v===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),w=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),z=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:a,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:b,reversedDepthBuffer:v,maxTextures:x,maxVertexTextures:m,maxTextureSize:C,maxCubemapSize:w,maxAttributes:y,maxVertexUniforms:E,maxVaryings:I,maxFragmentUniforms:P,maxSamples:F,samples:z}}function xS(i){let e=this,t=null,n=0,s=!1,o=!1,a=new bs,h=new Mt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(v,b){let x=v.length!==0||b||n!==0||s;return s=b,n=v.length,x},this.beginShadows=function(){o=!0,_(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(v,b){t=_(v,b,0)},this.setState=function(v,b,x){let m=v.clippingPlanes,C=v.clipIntersection,w=v.clipShadows,y=i.get(v);if(!s||m===null||m.length===0||o&&!w)o?_(null):p();else{let E=o?0:n,I=E*4,P=y.clippingState||null;d.value=P,P=_(m,b,I,x);for(let F=0;F!==I;++F)P[F]=t[F];y.clippingState=P,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=E}};function p(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function _(v,b,x,m){let C=v!==null?v.length:0,w=null;if(C!==0){if(w=d.value,m!==!0||w===null){let y=x+C*4,E=b.matrixWorldInverse;h.getNormalMatrix(E),(w===null||w.length<y)&&(w=new Float32Array(y));for(let I=0,P=x;I!==C;++I,P+=4)a.copy(v[I]).applyMatrix4(E,h),a.normal.toArray(w,P),w[P+3]=a.constant}d.value=w,d.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,w}}var Wc=class extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wr(5,5,5),o=new Xi({name:"CubemapFromEquirect",uniforms:No(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pi,blending:Po});o.uniforms.tEquirect.value=t;let a=new rn(s,o),h=t.minFilter;return t.minFilter===Mr&&(t.minFilter=ti),new tl(1,10,this).update(e,a),t.minFilter=h,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(o)}},j1=256,_S=3,vS=20,Mx=256,Sx=16,yS=3,MS=new Z,SS=new Je,Gf=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tl(1,10,null),this._boxMesh=new rn(new Wr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,o={}){let{size:a=256,position:h=MS}=o,d=this._renderer;this._setSize(a);let p=this._allocateTarget(),_=this._getSourceTarget(!0);t>0&&(_.texture.mipmapsAutoUpdate=!1);let v=d.autoClear,b=d.autoClearColor,x=d.autoClearDepth,m=d.autoClearStencil,C=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,C===null&&(e.background=d.getClearColor(SS));let w=new tl(n,s,_);return w.position.copy(h),w.update(d,e),d.autoClear=v,d.autoClearColor=b,d.autoClearDepth=x,d.autoClearStencil=m,e.background=C,t>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ex(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(j1,pm(e))}_fromTexture(e,t){e.mapping===Lo||e.mapping===rl?this._setSize(e.image.length===0?j1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Q1(e,!1,!1),n=Math.log2(e)-_S;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Q1(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=e,o.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Lo||e.mapping===rl?(this._cubemapMaterial===null&&(this._cubemapMaterial=tx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ex()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=bS(),this._integrationMaterial=wS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Sx);for(let a=0;a<=n;a++){let h=i.lodToRoughness(a,n);if(a>n-yS)o.roughness.value=h,this._renderCube(e,a,this._integrationMaterial);else{let d=h>0?Math.log2(t)+.5*Math.log2(6/(Mx*Math.pow(h,4)))+.5:0;s.roughness.value=h,s.lodBias.value=d,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=TS());let n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(o,0,n)}};function Q1(i,e,t){return new Wc(i,{minFilter:Mr,generateMipmaps:e,type:Yi,colorSpace:fc,depthBuffer:t})}function Xc(i,e,t){return new Xi({name:i,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:Pi,blending:Po,depthTest:!1,depthWrite:!1})}function bS(){return Xc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mx}u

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
	`)}function wS(){return Xc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sx}},`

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
	`)}function TS(){return Xc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vS}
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
	`)}function ex(){return Xc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tx(){return Xc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function AS(i){let e=new WeakMap,t=new WeakMap,n=null;function s(b,x=!1){return b==null?null:x?a(b):o(b)}function o(b){if(b&&b.isTexture){let x=b.mapping;if(x===jh||x===Qh)if(e.has(b)){let m=e.get(b).texture;return h(m,b.mapping)}else{let m=b.image;if(m&&m.height>0){let C=new Wc(m.height);return C.fromEquirectangularTexture(i,b),e.set(b,C),b.addEventListener("dispose",p),h(C.texture,b.mapping)}else return null}}return b}function a(b){if(b&&b.isTexture&&b.isPMREMTexture!==!0){let x=b.mapping,m=x===jh||x===Qh,C=x===Lo||x===rl;if(m||C){let w=t.get(b),y=w!==void 0?w.texture.pmremVersion:0;if(b.isRenderTargetTexture&&b.pmremVersion!==y)return n===null&&(n=new Gf(i)),w=m?n.fromEquirectangular(b,w):n.fromCubemap(b,w),w.texture.pmremVersion=b.pmremVersion,t.set(b,w),w.texture;if(w!==void 0)return w.texture;{let E=b.image;return m&&E&&E.height>0||C&&E&&d(E)?(n===null&&(n=new Gf(i)),w=m?n.fromEquirectangular(b):n.fromCubemap(b),w.texture.pmremVersion=b.pmremVersion,t.set(b,w),b.addEventListener("dispose",_),w.texture):null}}}return b}function h(b,x){return x===jh?b.mapping=Lo:x===Qh&&(b.mapping=rl),b}function d(b){let x=0,m=6;for(let C=0;C<m;C++)b[C]!==void 0&&x++;return x===m}function p(b){let x=b.target;x.removeEventListener("dispose",p);let m=e.get(x);m!==void 0&&(e.delete(x),m.dispose())}function _(b){let x=b.target;x.removeEventListener("dispose",_);let m=t.get(x);m!==void 0&&(t.delete(x),m.dispose())}function v(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function ES(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lc("WebGLRenderer: "+n+" extension not supported."),s}}}function CS(i,e,t,n){let s={},o=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function h(m){d(m.target)}function d(m){m.index!==null&&e.remove(m.index);for(let w in m.attributes)e.remove(m.attributes[w]);m.removeEventListener("dispose",h),delete s[m.id],a.unregister(m);let C=o.get(m);C&&(e.remove(C),o.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function p(m,C){return s[C.id]!==void 0||(C.addEventListener("dispose",h),s[C.id]=new WeakRef(C),a.register(C,C.id,C),t.memory.geometries++),C}function _(m){let C=m.attributes;for(let w in C)e.update(C[w],i.ARRAY_BUFFER)}function v(m){let C=m.index,w=m.attributes.position,y=0;if(w===void 0)return;let E=C!==null?C.array.length:w.array.length/3-1,I=w.count>=65535?vc:_c,P=new I(Math.ceil(E/3)*6,1),F=P.array;if(C!==null){let A=C.array;y=C.version;for(let L=0,X=0;L<E;L+=3){let W=A[L+0],J=A[L+1],ne=A[L+2];F[X++]=W,F[X++]=J,F[X++]=J,F[X++]=ne,F[X++]=ne,F[X++]=W}}else{y=w.version;for(let A=0,L=0;A<E;A+=3){let X=A+0,W=A+1,J=A+2;F[L++]=X,F[L++]=W,F[L++]=W,F[L++]=J,F[L++]=J,F[L++]=X}}P.version=y;let z=o.get(m);z&&e.remove(z),o.set(m,P)}function b(m){let C=o.get(m);if(C){let w=m.index;w!==null&&C.version<w.version&&v(m)}else v(m);return o.get(m)}function x(){for(let m in s){let C=s[m].deref();C!==void 0&&d(C)}}return{get:p,update:_,getWireframeAttribute:b,dispose:x}}function RS(i,e,t){let n;function s(v){n=v}let o,a;function h(v){o=v.type,a=v.bytesPerElement}function d(v,b){i.drawElements(n,b,o,v*a),t.update(b,n,1)}function p(v,b,x){x!==0&&(i.drawElementsInstanced(n,b,o,v*a,x),t.update(b,n,x))}function _(v,b,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,b,0,o,v,0,x);let C=0;for(let w=0;w<x;w++)C+=b[w];t.update(C,n,1)}this.setMode=s,this.setIndex=h,this.render=d,this.renderInstances=p,this.renderMultiDraw=_}function PS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,h){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=h*(o/3);break;case i.LINES:t.lines+=h*(o/2);break;case i.LINE_STRIP:t.lines+=h*(o-1);break;case i.LINE_LOOP:t.lines+=h*o;break;case i.POINTS:t.points+=h*o;break;default:yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function IS(i,e,t){let n=new WeakMap,s=new an;function o(a,h,d){let p=a.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=_!==void 0?_.length:0,b=n.get(h);if(b===void 0||b.count!==v){let X=function(){A.dispose(),n.delete(h),h.removeEventListener("dispose",X)};b!==void 0&&b.texture.dispose();let x=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,C=h.morphAttributes.color!==void 0,w=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],I=0;x===!0&&(I=1),m===!0&&(I=2),C===!0&&(I=3);let P=h.attributes.position.count*I,F=1;P>e.maxTextureSize&&(F=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let z=new Float32Array(P*F*4*v),A=new gc(z,P,F,v);A.type=Ui,A.needsUpdate=!0;let L=I*4;for(let W=0;W<v;W++){let J=w[W],ne=y[W],de=E[W],q=P*F*4*W;for(let ie=0;ie<J.count;ie++){let ue=ie*L;x===!0&&(s.fromBufferAttribute(J,ie),z[q+ue+0]=s.x,z[q+ue+1]=s.y,z[q+ue+2]=s.z,z[q+ue+3]=0),m===!0&&(s.fromBufferAttribute(ne,ie),z[q+ue+4]=s.x,z[q+ue+5]=s.y,z[q+ue+6]=s.z,z[q+ue+7]=0),C===!0&&(s.fromBufferAttribute(de,ie),z[q+ue+8]=s.x,z[q+ue+9]=s.y,z[q+ue+10]=s.z,z[q+ue+11]=de.itemSize===4?s.w:1)}}b={count:v,texture:A,size:new dt(P,F)},n.set(h,b),h.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let C=0;C<p.length;C++)x+=p[C];let m=h.morphTargetsRelative?1:1-x;d.getUniforms().setValue(i,"morphTargetBaseInfluence",m),d.getUniforms().setValue(i,"morphTargetInfluences",p)}d.getUniforms().setValue(i,"morphTargetsTexture",b.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",b.size)}return{update:o}}function LS(i,e,t,n,s){let o=new WeakMap;function a(p){let _=s.render.frame,v=p.geometry,b=e.get(p,v);if(o.get(b)!==_&&(e.update(b),o.set(b,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),o.get(p)!==_&&(t.update(p.instanceMatrix,i.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,i.ARRAY_BUFFER),o.set(p,_))),p.isSkinnedMesh){let x=p.skeleton;o.get(x)!==_&&(x.update(),o.set(x,_))}return b}function h(){o=new WeakMap}function d(p){let _=p.target;_.removeEventListener("dispose",d),n.releaseStatesOfObject(_),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:a,dispose:h}}var DS={[Yp]:"LINEAR_TONE_MAPPING",[Zp]:"REINHARD_TONE_MAPPING",[Jp]:"CINEON_TONE_MAPPING",[Kp]:"ACES_FILMIC_TONE_MAPPING",[jp]:"AGX_TONE_MAPPING",[Qp]:"NEUTRAL_TONE_MAPPING",[$p]:"CUSTOM_TONE_MAPPING"};function NS(i,e,t,n,s,o){let a=new Mi(e,t,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,d=null,p=null,_=new gn;_.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new kt([0,2,0,0,2,0],2));let v=new Bh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),b=new rn(_,v),x=new yr(-1,1,1,-1,0,1),m=null,C=null,w=!1,y,E=null,I=[],P=!1;this.setSize=function(F,z){a.setSize(F,z),h!==null&&h.setSize(F,z),d!==null&&d.setSize(F,z);for(let A=0;A<I.length;A++){let L=I[A];L.setSize&&L.setSize(F,z)}},this.setEffects=function(F){I=F,P=I.length>0&&I[0].isRenderPass===!0;let z=a.width,A=a.height;I.length>0&&h===null&&(h=new Mi(z,A,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),d=new Mi(z,A,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&I.some(X=>X.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&p===null&&(p=new Ts(z,A),o===!0&&(p.format=Sr,p.type=Do)),a.dispose(),a.depthTexture=L?p:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let X=0;X<I.length;X++){let W=I[X];W.setSize&&W.setSize(z,A),L&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(p)}},this.begin=function(F,z){if(w||F.toneMapping===Js&&I.length===0)return!1;if(E=z,z!==null){let A=z.width,L=z.height;(a.width!==A||a.height!==L)&&this.setSize(A,L)}return P===!1&&F.setRenderTarget(a),y=F.toneMapping,F.toneMapping=Js,!0},this.hasRenderPass=function(){return P},this.end=function(F,z){F.toneMapping=y,w=!0;let A=a,L=h;for(let X=0;X<I.length;X++){let W=I[X];W.enabled!==!1&&(W.render(F,L,A,z),W.needsSwap!==!1&&(A=L,L=L===h?d:h))}if(m!==F.outputColorSpace||C!==F.toneMapping){m=F.outputColorSpace,C=F.toneMapping,v.defines={},Bt.getTransfer(m)===jt&&(v.defines.SRGB_TRANSFER="");let X=DS[C];X&&(v.defines[X]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=A.texture,F.setRenderTarget(E),F.render(b,x),E=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){a.dispose(),h!==null&&h.dispose(),d!==null&&d.dispose(),_.dispose(),v.dispose()}}var bx=new Ri,wx=new Ts(1,1),Tx=new wc(1),Ax=new gc,Ex=new Lh,Cx=new bc,nx=[],ix=[],sx=new Float32Array(16),rx=new Float32Array(9),ox=new Float32Array(4);function cl(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=nx[s];if(o===void 0&&(o=new Float32Array(s),nx[s]=o),e!==0){n.toArray(o,0);for(let a=1,h=0;a!==e;++a)h+=t,i[a].toArray(o,h)}return o}function Zn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hf(i,e){let t=ix[e];t===void 0&&(t=new Int32Array(e),ix[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function US(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function FS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2fv(this.addr,e),Jn(t,e)}}function OS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zn(t,e))return;i.uniform3fv(this.addr,e),Jn(t,e)}}function BS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4fv(this.addr,e),Jn(t,e)}}function kS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,n))return;ox.set(n),i.uniformMatrix2fv(this.addr,!1,ox),Jn(t,n)}}function zS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,n))return;rx.set(n),i.uniformMatrix3fv(this.addr,!1,rx),Jn(t,n)}}function GS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jn(t,e)}else{if(Zn(t,n))return;sx.set(n),i.uniformMatrix4fv(this.addr,!1,sx),Jn(t,n)}}function VS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function HS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2iv(this.addr,e),Jn(t,e)}}function WS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;i.uniform3iv(this.addr,e),Jn(t,e)}}function XS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4iv(this.addr,e),Jn(t,e)}}function qS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function YS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2uiv(this.addr,e),Jn(t,e)}}function ZS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;i.uniform3uiv(this.addr,e),Jn(t,e)}}function JS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4uiv(this.addr,e),Jn(t,e)}}function Wf(i){return i.version===0&&(i.compareFunction=um,i.needsUpdate=!0),i}function KS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=Wf(wx):o=bx,t.setTexture2D(e||o,s)}function $S(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ex,s)}function jS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Wf(Tx):o=Cx,t.setTextureCube(e||o,s)}function QS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ax,s)}function eb(i){switch(i){case 5126:return US;case 35664:return FS;case 35665:return OS;case 35666:return BS;case 35674:return kS;case 35675:return zS;case 35676:return GS;case 5124:case 35670:return VS;case 35667:case 35671:return HS;case 35668:case 35672:return WS;case 35669:case 35673:return XS;case 5125:return qS;case 36294:return YS;case 36295:return ZS;case 36296:return JS;case 35678:case 36198:case 36298:case 36306:case 35682:return KS;case 35679:case 36299:case 36307:return $S;case 35680:case 36300:case 36308:case 36293:return jS;case 36289:case 36303:case 36311:case 36292:return QS}}function tb(i,e){i.uniform1fv(this.addr,e)}function nb(i,e){let t=cl(e,this.size,2);i.uniform2fv(this.addr,t)}function ib(i,e){let t=cl(e,this.size,3);i.uniform3fv(this.addr,t)}function sb(i,e){let t=cl(e,this.size,4);i.uniform4fv(this.addr,t)}function rb(i,e){let t=cl(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ob(i,e){let t=cl(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ab(i,e){let t=cl(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lb(i,e){i.uniform1iv(this.addr,e)}function cb(i,e){i.uniform2iv(this.addr,e)}function ub(i,e){i.uniform3iv(this.addr,e)}function hb(i,e){i.uniform4iv(this.addr,e)}function fb(i,e){i.uniform1uiv(this.addr,e)}function db(i,e){i.uniform2uiv(this.addr,e)}function pb(i,e){i.uniform3uiv(this.addr,e)}function mb(i,e){i.uniform4uiv(this.addr,e)}function gb(i,e,t){let n=this.cache,s=e.length,o=Hf(t,s);Zn(n,o)||(i.uniform1iv(this.addr,o),Jn(n,o));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wf(wx):a=bx;for(let h=0;h!==s;++h)t.setTexture2D(e[h]||a,o[h])}function xb(i,e,t){let n=this.cache,s=e.length,o=Hf(t,s);Zn(n,o)||(i.uniform1iv(this.addr,o),Jn(n,o));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ex,o[a])}function _b(i,e,t){let n=this.cache,s=e.length,o=Hf(t,s);Zn(n,o)||(i.uniform1iv(this.addr,o),Jn(n,o));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wf(Tx):a=Cx;for(let h=0;h!==s;++h)t.setTextureCube(e[h]||a,o[h])}function vb(i,e,t){let n=this.cache,s=e.length,o=Hf(t,s);Zn(n,o)||(i.uniform1iv(this.addr,o),Jn(n,o));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ax,o[a])}function yb(i){switch(i){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ob;case 35676:return ab;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return ub;case 35669:case 35673:return hb;case 5125:return fb;case 36294:return db;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return vb}}var wm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eb(t.type)}},Tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yb(t.type)}},Am=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,a=s.length;o!==a;++o){let h=s[o];h.setValue(e,t[h.id],n)}}},Sm=/(\w+)(\])?(\[|\.)?/g;function ax(i,e){i.seq.push(e),i.map[e.id]=e}function Mb(i,e,t){let n=i.name,s=n.length;for(Sm.lastIndex=0;;){let o=Sm.exec(n),a=Sm.lastIndex,h=o[1],d=o[2]==="]",p=o[3];if(d&&(h=h|0),p===void 0||p==="["&&a+2===s){ax(t,p===void 0?new wm(h,i,e):new Tm(h,i,e));break}else{let v=t.map[h];v===void 0&&(v=new Am(h),ax(t,v)),t=v}}}var ll=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let h=e.getActiveUniform(t,a),d=e.getUniformLocation(t,h.name);Mb(h,d,this)}let s=[],o=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):o.push(a);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,a=t.length;o!==a;++o){let h=t[o],d=n[h.id];d.needsUpdate!==!1&&h.setValue(e,d.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lx(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sb=37297,bb=0;function wb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=s;a<o;a++){let h=a+1;n.push(`${h===e?">":" "} ${h}: ${t[a]}`)}return n.join(`
`)}var cx=new Mt;function Tb(i){Bt._getMatrix(cx,Bt.workingColorSpace,i);let e=`mat3( ${cx.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(i)){case dc:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ux(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let a=/ERROR: 0:(\d+)/.exec(o);if(a){let h=parseInt(a[1]);return t.toUpperCase()+`

`+o+`

`+wb(i.getShaderSource(e),h)}else return o}function Ab(i,e){let t=Tb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eb={[Yp]:"Linear",[Zp]:"Reinhard",[Jp]:"Cineon",[Kp]:"ACESFilmic",[jp]:"AgX",[Qp]:"Neutral",[$p]:"Custom"};function Cb(i,e){let t=Eb[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zf=new Z;function Rb(){Bt.getLuminanceCoefficients(zf);let i=zf.x.toFixed(4),e=zf.y.toFixed(4),t=zf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hc).join(`
`)}function Ib(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),a=o.name,h=1;o.type===i.FLOAT_MAT2&&(h=2),o.type===i.FLOAT_MAT3&&(h=3),o.type===i.FLOAT_MAT4&&(h=4),t[a]={type:o.type,location:i.getAttribLocation(e,a),locationSize:h}}return t}function Hc(i){return i!==""}function hx(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Db=/^[ \t]*#include +<([\w\d./]+)>/gm;function Em(i){return i.replace(Db,Nb)}function Nb(i,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Em(t)}var Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dx(i){return i.replace(Ub,Fb)}function Fb(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function px(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ob={[Ro]:"SHADOWMAP_TYPE_PCF",[nl]:"SHADOWMAP_TYPE_VSM"};function Bb(i){return Ob[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kb={[rl]:"ENVMAP_MODE_REFRACTION"};function zb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Gb={[$h]:"ENVMAP_BLENDING_MULTIPLY",[L1]:"ENVMAP_BLENDING_MIX",[D1]:"ENVMAP_BLENDING_ADD"};function Vb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Gb[i.combine]||"ENVMAP_BLENDING_NONE"}function Hb(i,e,t,n){let s=i.getContext(),o=t.defines,a=t.vertexShader,h=t.fragmentShader,d=Bb(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=zb(t),v=Vb(t),b=Pb(t),x=Ib(o),m=s.createProgram(),C,w,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hc).join(`
`),C.length>0&&(C+=`
`),w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Hc).join(`
`),w.length>0&&(w+=`
`)):(C=[px(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hc).join(`
`),w=[px(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMap?"#define "+v:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Js?"#define TONE_MAPPING":"",t.toneMapping!==Js?Rt.tonemapping_pars_fragment:"",t.toneMapping!==Js?Cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,Ab("linearToOutputTexel",t.outputColorSpace),Rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hc).join(`
`)),a=Em(a),a=hx(a,t),a=fx(a,t),h=Em(h),h=hx(h,t),h=fx(h,t),a=dx(a),h=dx(h),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,C=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,w=["#define varying in",t.glslVersion===fm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let E=y+C+a,I=y+w+h,P=lx(s,s.VERTEX_SHADER,E),F=lx(s,s.FRAGMENT_SHADER,I);s.attachShader(m,P),s.attachShader(m,F),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function z(W){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(m)||"",ne=s.getShaderInfoLog(P)||"",de=s.getShaderInfoLog(F)||"",q=J.trim(),ie=ne.trim(),ue=de.trim(),se=!0,Me=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(se=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,P,F);else{let ae=ux(s,P,"vertex"),oe=ux(s,F,"fragment");yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+W.name+`
Material Type: `+W.type+`

Program Info Log: `+q+`
`+ae+`
`+oe)}else q!==""?ft("WebGLProgram: Program Info Log:",q):(ie===""||ue==="")&&(Me=!1);Me&&(W.diagnostics={runnable:se,programLog:q,vertexShader:{log:ie,prefix:C},fragmentShader:{log:ue,prefix:w}})}s.deleteShader(P),s.deleteShader(F),A=new ll(s,m),L=Lb(s,m)}let A;this.getUniforms=function(){return A===void 0&&z(this),A};let L;this.getAttributes=function(){return L===void 0&&z(this),L};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(m,Sb)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bb++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=P,this.fragmentShader=F,this}var Wb=0,Cm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rm(e),t.set(e,n)),n}},Rm=class{constructor(e){this.id=Wb++,this.code=e,this.usedTimes=0}};function Xb(i){return i===$r||i===kc||i===zc}function qb(i,e,t,n,s,o){let a=new Wa,h=new Cm,d=new Set,p=[],_=new Map,v=n.logarithmicDepthBuffer,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return d.add(A),A===0?"uv":`uv${A}`}function m(A,L,X,W,J,ne){let de=W.fog,q=J.geometry,ie=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ue=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,se=e.get(A.envMap||ie,ue),Me=b[A.type],ae=n.precision;A.precision!==null&&(ae=n.getMaxPrecision(A.precision),ae!==A.precision&&ft("WebGLProgram.getParameters:",A.precision,"not supported, using",ae,"instead."));let oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ee=oe!==void 0?oe.length:0,Re=0;q.morphAttributes.position!==void 0&&(Re=1),q.morphAttributes.normal!==void 0&&(Re=2),q.morphAttributes.color!==void 0&&(Re=3);let pe,re,Le,Se;if(Me){let qe=$s[Me];pe=qe.vertexShader,re=qe.fragmentShader}else{pe=A.vertexShader,re=A.fragmentShader;let qe=h.getVertexShaderStage(A),Xt=h.getFragmentShaderStage(A);h.update(A,qe,Xt),Le=qe.id,Se=Xt.id}let Ee=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Ke=J.isInstancedMesh===!0,_t=J.isBatchedMesh===!0,je=!!A.map,vt=!!A.matcap,zt=!!se,rt=zt&&se.isPMREMTexture===!0,pt=!!A.aoMap,Tt=!!A.lightMap,Pt=!!A.bumpMap&&A.wireframe===!1,It=!!A.normalMap,Sn=!!A.displacementMap,Ut=!!A.emissiveMap,bn=!!A.metalnessMap,dn=!!A.roughnessMap,Ct=A.anisotropy>0,te=A.clearcoat>0,ni=A.diffuseRoughness>0,Zt=A.dispersion>0,Wt=A.retroreflectivity>0,Xe=A.iridescence>0,In=A.sheen>0,lt=A.transmission>0,mt=Ct&&!!A.anisotropyMap,V=te&&!!A.clearcoatMap,D=te&&!!A.clearcoatNormalMap,le=te&&!!A.clearcoatRoughnessMap,Ue=ni&&!!A.diffuseRoughnessMap,Ae=Xe&&!!A.iridescenceMap,Ge=Xe&&!!A.iridescenceThicknessMap,Be=In&&!!A.sheenColorMap,ve=In&&!!A.sheenRoughnessMap,we=!!A.specularMap,Ve=!!A.specularColorMap,Y=!!A.specularIntensityMap,Te=lt&&!!A.transmissionMap,ye=lt&&!!A.thicknessMap,ke=!!A.gradientMap,Ie=!!A.alphaMap,He=A.alphaTest>0,tt=!!A.alphaHash,xt=!!A.extensions,Oe=Js;A.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(Oe=i.toneMapping);let at=rt?se.isCompressedCubeTexture?se.image[0].mipmaps:se.mipmaps:null,gt={shaderID:Me,shaderType:A.type,shaderName:A.name,vertexShader:pe,fragmentShader:re,defines:A.defines,customVertexShaderID:Le,customFragmentShaderID:Se,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:ae,batching:_t,batchingColor:_t&&J._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&J.instanceColor!==null,instancingMorph:Ke&&J.morphTexture!==null,outputColorSpace:Ee===null?i.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Bt.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:je,matcap:vt,envMap:zt,envMapMode:zt&&se.mapping,envMapPMREM:rt,envMapMaxLod:rt?at.length-1:null,envMapSize:rt?at[0].width:null,aoMap:pt,lightMap:Tt,bumpMap:Pt,normalMap:It,displacementMap:Sn,emissiveMap:Ut,normalMapObjectSpace:It&&A.normalMapType===F1,normalMapTangentSpace:It&&A.normalMapType===Gc,packedNormalMap:It&&A.normalMapType===Gc&&Xb(A.normalMap.format),metalnessMap:bn,roughnessMap:dn,anisotropy:Ct,anisotropyMap:mt,clearcoat:te,clearcoatMap:V,clearcoatNormalMap:D,clearcoatRoughnessMap:le,diffuseRoughness:ni,diffuseRoughnessMap:Ue,dispersion:Zt,retroreflection:Wt,iridescence:Xe,iridescenceMap:Ae,iridescenceThicknessMap:Ge,sheen:In,sheenColorMap:Be,sheenRoughnessMap:ve,specularMap:we,specularColorMap:Ve,specularIntensityMap:Y,transmission:lt,transmissionMap:Te,thicknessMap:ye,gradientMap:ke,opaque:A.transparent===!1&&A.blending===il&&A.alphaToCoverage===!1,alphaMap:Ie,alphaTest:He,alphaHash:tt,combine:A.combine,mapUv:je&&x(A.map.channel),aoMapUv:pt&&x(A.aoMap.channel),lightMapUv:Tt&&x(A.lightMap.channel),bumpMapUv:Pt&&x(A.bumpMap.channel),normalMapUv:It&&x(A.normalMap.channel),displacementMapUv:Sn&&x(A.displacementMap.channel),emissiveMapUv:Ut&&x(A.emissiveMap.channel),metalnessMapUv:bn&&x(A.metalnessMap.channel),roughnessMapUv:dn&&x(A.roughnessMap.channel),anisotropyMapUv:mt&&x(A.anisotropyMap.channel),clearcoatMapUv:V&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:D&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&x(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ue&&x(A.diffuseRoughnessMap.channel),iridescenceMapUv:Ae&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(A.sheenRoughnessMap.channel),specularMapUv:we&&x(A.specularMap.channel),specularColorMapUv:Ve&&x(A.specularColorMap.channel),specularIntensityMapUv:Y&&x(A.specularIntensityMap.channel),transmissionMapUv:Te&&x(A.transmissionMap.channel),thicknessMapUv:ye&&x(A.thicknessMap.channel),alphaMapUv:Ie&&x(A.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(It||Ct),vertexNormals:!!q.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!q.attributes.uv&&(je||Ie),fog:!!de,useFog:A.fog===!0,fogExp2:!!de&&de.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||q.attributes.normal===void 0&&It===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:De,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Re,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:ne.filter(qe=>qe.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Oe,decodeVideoTexture:je&&A.map.isVideoTexture===!0&&Bt.getTransfer(A.map.colorSpace)===jt,decodeVideoTextureEmissive:Ut&&A.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(A.emissiveMap.colorSpace)===jt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Rn,flipSided:A.side===Pi,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:xt&&A.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&A.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return gt.vertexUv1s=d.has(1),gt.vertexUv2s=d.has(2),gt.vertexUv3s=d.has(3),d.clear(),gt}function C(A){let L=[];if(A.shaderID?L.push(A.shaderID):(L.push(A.customVertexShaderID),L.push(A.customFragmentShaderID)),A.defines!==void 0)for(let X in A.defines)L.push(X),L.push(A.defines[X]);return A.isRawShaderMaterial===!1&&(w(L,A),y(L,A),L.push(i.outputColorSpace)),L.push(A.customProgramCacheKey),L.join()}function w(A,L){A.push(L.precision),A.push(L.outputColorSpace),A.push(L.envMapMode),A.push(L.envMapPMREM),A.push(L.envMapMaxLod),A.push(L.envMapSize),A.push(L.mapUv),A.push(L.alphaMapUv),A.push(L.lightMapUv),A.push(L.aoMapUv),A.push(L.bumpMapUv),A.push(L.normalMapUv),A.push(L.displacementMapUv),A.push(L.emissiveMapUv),A.push(L.metalnessMapUv),A.push(L.roughnessMapUv),A.push(L.anisotropyMapUv),A.push(L.clearcoatMapUv),A.push(L.clearcoatNormalMapUv),A.push(L.clearcoatRoughnessMapUv),A.push(L.diffuseRoughnessMapUv),A.push(L.iridescenceMapUv),A.push(L.iridescenceThicknessMapUv),A.push(L.sheenColorMapUv),A.push(L.sheenRoughnessMapUv),A.push(L.specularMapUv),A.push(L.specularColorMapUv),A.push(L.specularIntensityMapUv),A.push(L.transmissionMapUv),A.push(L.thicknessMapUv),A.push(L.combine),A.push(L.fogExp2),A.push(L.sizeAttenuation),A.push(L.morphTargetsCount),A.push(L.numSunLights),A.push(L.numDirLights),A.push(L.numPointLights),A.push(L.numSpotLights),A.push(L.numSpotLightMaps),A.push(L.numHemiLights),A.push(L.numRectAreaLights),A.push(L.numSunLightShadows),A.push(L.numDirLightShadows),A.push(L.numPointLightShadows),A.push(L.numSpotLightShadows),A.push(L.numSpotLightShadowsWithMaps),A.push(L.numLightProbes),A.push(L.numLightProbeGrids),A.push(L.shadowMapType),A.push(L.toneMapping),A.push(L.numClippingPlanes),A.push(L.numClipIntersection),A.push(L.depthPacking)}function y(A,L){a.disableAll(),L.instancing&&a.enable(0),L.instancingColor&&a.enable(1),L.instancingMorph&&a.enable(2),L.matcap&&a.enable(3),L.envMap&&a.enable(4),L.normalMapObjectSpace&&a.enable(5),L.normalMapTangentSpace&&a.enable(6),L.clearcoat&&a.enable(7),L.iridescence&&a.enable(8),L.alphaTest&&a.enable(9),L.vertexColors&&a.enable(10),L.vertexAlphas&&a.enable(11),L.vertexUv1s&&a.enable(12),L.vertexUv2s&&a.enable(13),L.vertexUv3s&&a.enable(14),L.vertexTangents&&a.enable(15),L.anisotropy&&a.enable(16),L.alphaHash&&a.enable(17),L.batching&&a.enable(18),L.dispersion&&a.enable(19),L.retroreflection&&a.enable(24),L.diffuseRoughness&&a.enable(25),L.batchingColor&&a.enable(20),L.gradientMap&&a.enable(21),L.packedNormalMap&&a.enable(22),L.vertexNormals&&a.enable(23),A.push(a.mask),a.disableAll(),L.fog&&a.enable(0),L.useFog&&a.enable(1),L.flatShading&&a.enable(2),L.logarithmicDepthBuffer&&a.enable(3),L.reversedDepthBuffer&&a.enable(4),L.skinning&&a.enable(5),L.morphTargets&&a.enable(6),L.morphNormals&&a.enable(7),L.morphColors&&a.enable(8),L.premultipliedAlpha&&a.enable(9),L.shadowMapEnabled&&a.enable(10),L.doubleSided&&a.enable(11),L.flipSided&&a.enable(12),L.useDepthPacking&&a.enable(13),L.dithering&&a.enable(14),L.transmission&&a.enable(15),L.sheen&&a.enable(16),L.opaque&&a.enable(17),L.pointsUvs&&a.enable(18),L.decodeVideoTexture&&a.enable(19),L.decodeVideoTextureEmissive&&a.enable(20),L.alphaToCoverage&&a.enable(21),L.numLightProbeGrids>0&&a.enable(22),L.hasPositionAttribute&&a.enable(23),A.push(a.mask)}function E(A){let L=b[A.type],X;if(L){let W=$s[L];X=J1.clone(W.uniforms)}else X=A.uniforms;return X}function I(A,L){let X=_.get(L);return X!==void 0?++X.usedTimes:(X=new Hb(i,L,A,s),p.push(X),_.set(L,X)),X}function P(A){if(--A.usedTimes===0){let L=p.indexOf(A);p[L]=p[p.length-1],p.pop(),_.delete(A.cacheKey),A.destroy()}}function F(A){h.remove(A)}function z(){h.dispose()}return{getParameters:m,getProgramCacheKey:C,getUniforms:E,acquireProgram:I,releaseProgram:P,releaseShaderCache:F,programs:p,dispose:z}}function Yb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let h=i.get(a);return h===void 0&&(h={},i.set(a,h)),h}function n(a){i.delete(a)}function s(a,h,d){i.get(a)[h]=d}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function Zb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gx(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function a(b){let x=0;return b.isInstancedMesh&&(x+=2),b.isSkinnedMesh&&(x+=1),x}function h(b,x,m,C,w,y){let E=i[e];return E===void 0?(E={id:b.id,object:b,geometry:x,material:m,materialVariant:a(b),groupOrder:C,renderOrder:b.renderOrder,z:w,group:y},i[e]=E):(E.id=b.id,E.object=b,E.geometry=x,E.material=m,E.materialVariant=a(b),E.groupOrder=C,E.renderOrder=b.renderOrder,E.z=w,E.group=y),e++,E}function d(b,x,m,C,w,y,E){E.reversedDepth===!0&&(w=-w);let I=h(b,x,m,C,w,y);m.transmission>0?n.push(I):m.transparent===!0?s.push(I):t.push(I)}function p(b,x,m,C,w,y){let E=h(b,x,m,C,w,y);m.transmission>0?n.unshift(E):m.transparent===!0?s.unshift(E):t.unshift(E)}function _(b,x){t.length>1&&t.sort(b||Zb),n.length>1&&n.sort(x||mx),s.length>1&&s.sort(x||mx)}function v(){for(let b=e,x=i.length;b<x;b++){let m=i[b];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:d,unshift:p,finish:v,sort:_}}function Jb(){let i=new WeakMap;function e(n,s){let o=i.get(n),a;return o===void 0?(a=new gx,i.set(n,[a])):s>=o.length?(a=new gx,o.push(a)):a=o[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Z,color:new Je};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[e.id]=t,t}}}function $b(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var jb=0;function Qb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e3(i){let e=new Kb,t=$b(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)n.probe.push(new Z);let s=new Z,o=new Ft,a=new Ft;function h(p){let _=0,v=0,b=0;for(let ne=0;ne<9;ne++)n.probe[ne].set(0,0,0);let x=0,m=0,C=0,w=0,y=0,E=0,I=0,P=0,F=0,z=0,A=0,L=0,X=0,W=0;p.sort(Qb);for(let ne=0,de=p.length;ne<de;ne++){let q=p[ne],ie=q.color,ue=q.intensity,se=q.distance,Me=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===$r?Me=q.shadow.map.texture:Me=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)_+=ie.r*ue,v+=ie.g*ue,b+=ie.b*ue;else if(q.isLightProbe){for(let ae=0;ae<9;ae++)n.probe[ae].addScaledVector(q.sh.coefficients[ae],ue);W++}else if(q.isSunLight){let ae=e.get(q);if(ae.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let oe=q.shadow,ee=t.get(q);ee.shadowIntensity=oe.intensity,ee.shadowBias=oe.bias,ee.shadowNormalBias=oe.normalBias,ee.shadowRadius=oe.radius,ee.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[m]=ee,n.sunShadowMap[m]=Me;let Re=oe.getViewportCount();for(let pe=0;pe<Re;pe++)n.sunShadowMatrix[C+pe]=oe.getMatrix(pe),n.sunShadowCascade[C+pe]=oe._cascadeData[pe];C+=Re,m++}n.sun[x]=ae,x++}else if(q.isDirectionalLight){let ae=e.get(q);if(ae.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let oe=q.shadow,ee=t.get(q);ee.shadowIntensity=oe.intensity,ee.shadowBias=oe.bias,ee.shadowNormalBias=oe.normalBias,ee.shadowRadius=oe.radius,ee.shadowMapSize=oe.mapSize,n.directionalShadow[w]=ee,n.directionalShadowMap[w]=Me,n.directionalShadowMatrix[w]=q.shadow.matrix,F++}n.directional[w]=ae,w++}else if(q.isSpotLight){let ae=e.get(q);ae.position.setFromMatrixPosition(q.matrixWorld),ae.color.copy(ie).multiplyScalar(ue),ae.distance=se,ae.coneCos=Math.cos(q.angle),ae.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),ae.decay=q.decay,n.spot[E]=ae;let oe=q.shadow;if(q.map&&(n.spotLightMap[L]=q.map,L++,oe.updateMatrices(q),q.castShadow&&X++),n.spotLightMatrix[E]=oe.matrix,q.castShadow){let ee=t.get(q);ee.shadowIntensity=oe.intensity,ee.shadowBias=oe.bias,ee.shadowNormalBias=oe.normalBias,ee.shadowRadius=oe.radius,ee.shadowMapSize=oe.mapSize,n.spotShadow[E]=ee,n.spotShadowMap[E]=Me,A++}E++}else if(q.isRectAreaLight){let ae=e.get(q);ae.color.copy(ie).multiplyScalar(ue),ae.halfWidth.set(q.width*.5,0,0),ae.halfHeight.set(0,q.height*.5,0),n.rectArea[I]=ae,I++}else if(q.isPointLight){let ae=e.get(q);if(ae.color.copy(q.color).multiplyScalar(q.intensity),ae.distance=q.distance,ae.decay=q.decay,q.castShadow){let oe=q.shadow,ee=t.get(q);ee.shadowIntensity=oe.intensity,ee.shadowBias=oe.bias,ee.shadowNormalBias=oe.normalBias,ee.shadowRadius=oe.radius,ee.shadowMapSize=oe.mapSize,ee.shadowCameraNear=oe.camera.near,ee.shadowCameraFar=oe.camera.far,n.pointShadow[y]=ee,n.pointShadowMap[y]=Me,n.pointShadowMatrix[y]=q.shadow.matrix,z++}n.point[y]=ae,y++}else if(q.isHemisphereLight){let ae=e.get(q);ae.skyColor.copy(q.color).multiplyScalar(ue),ae.groundColor.copy(q.groundColor).multiplyScalar(ue),n.hemi[P]=ae,P++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=_,n.ambient[1]=v,n.ambient[2]=b;let J=n.hash;(J.sunLength!==x||J.directionalLength!==w||J.pointLength!==y||J.spotLength!==E||J.rectAreaLength!==I||J.hemiLength!==P||J.numSunShadows!==m||J.numDirectionalShadows!==F||J.numPointShadows!==z||J.numSpotShadows!==A||J.numSpotMaps!==L||J.numLightProbes!==W)&&(n.sun.length=x,n.directional.length=w,n.spot.length=E,n.rectArea.length=I,n.point.length=y,n.hemi.length=P,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=z,n.pointShadowMap.length=z,n.pointShadowMatrix.length=z,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+L-X,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=W,J.sunLength=x,J.directionalLength=w,J.pointLength=y,J.spotLength=E,J.rectAreaLength=I,J.hemiLength=P,J.numSunShadows=m,J.numDirectionalShadows=F,J.numPointShadows=z,J.numSpotShadows=A,J.numSpotMaps=L,J.numLightProbes=W,n.version=jb++)}function d(p,_){let v=0,b=0,x=0,m=0,C=0,w=0,y=_.matrixWorldInverse;for(let E=0,I=p.length;E<I;E++){let P=p[E];if(P.isSunLight){let F=n.sun[v];F.direction.setFromMatrixPosition(P.matrixWorld),F.direction.transformDirection(y),v++}else if(P.isDirectionalLight){let F=n.directional[b];F.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(y),b++}else if(P.isSpotLight){let F=n.spot[m];F.position.setFromMatrixPosition(P.matrixWorld),F.position.applyMatrix4(y),F.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),F.direction.sub(s),F.direction.transformDirection(y),m++}else if(P.isRectAreaLight){let F=n.rectArea[C];F.position.setFromMatrixPosition(P.matrixWorld),F.position.applyMatrix4(y),a.identity(),o.copy(P.matrixWorld),o.premultiply(y),a.extractRotation(o),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),F.halfWidth.applyMatrix4(a),F.halfHeight.applyMatrix4(a),C++}else if(P.isPointLight){let F=n.point[x];F.position.setFromMatrixPosition(P.matrixWorld),F.position.applyMatrix4(y),x++}else if(P.isHemisphereLight){let F=n.hemi[w];F.direction.setFromMatrixPosition(P.matrixWorld),F.direction.transformDirection(y),w++}}}return{setup:h,setupView:d,state:n}}function xx(i){let e=new e3(i),t=[],n=[],s=[];function o(v){_.camera=v,t.length=0,n.length=0,s.length=0}function a(v){v.isLightProbeGrid?s.push(v):t.push(v)}function h(v){n.push(v)}function d(){e.setup(t),s.sort((v,b)=>v.priority-b.priority||v.id-b.id)}function p(v){e.setupView(t,v)}let _={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:_,setupLights:d,setupLightsView:p,pushLight:a,pushShadow:h}}function t3(i){let e=new WeakMap;function t(s,o=0){let a=e.get(s),h;return a===void 0?(h=new xx(i),e.set(s,[h])):o>=a.length?(h=new xx(i),a.push(h)):h=a[o],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var n3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i3=`uniform sampler2D shadow_pass;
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
}`,s3=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],r3=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],_x=new Ft,Vc=new Z,bm=new Z;function o3(i,e,t){let n=new Vr,s=new dt,o=new dt,a=new an,h=new $a,d=new kh,p={},_=t.maxTextureSize,v={[Kr]:Pi,[Pi]:Kr,[Rn]:Rn},b=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:n3,fragmentShader:i3}),x=b.clone();x.defines.HORIZONTAL_PASS=1;let m=new gn;m.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new rn(m,b),w=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ro;let y=this.type;this.render=function(z,A,L){if(w.enabled===!1||w.autoUpdate===!1&&w.needsUpdate===!1||z.length===0)return;this.type===d1&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ro);let X=i.getRenderTarget(),W=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),ne=i.state;ne.setBlending(Po),ne.buffers.depth.getReversed()===!0?ne.buffers.color.setClear(0,0,0,0):ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);let de=y!==this.type;de&&A.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(ie=>ie.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,ie=z.length;q<ie;q++){let ue=z[q],se=ue.shadow;if(se===void 0){ft("WebGLShadowMap:",ue,"has no shadow.");continue}if(se.autoUpdate===!1&&se.needsUpdate===!1)continue;s.copy(se.mapSize);let Me=se.getFrameExtents();s.multiply(Me),o.copy(se.mapSize),(s.x>_||s.y>_)&&(s.x>_&&(o.x=Math.floor(_/Me.x),s.x=o.x*Me.x,se.mapSize.x=o.x),s.y>_&&(o.y=Math.floor(_/Me.y),s.y=o.y*Me.y,se.mapSize.y=o.y));let ae=i.state.buffers.depth.getReversed();if(se.camera._reversedDepth=ae,se.map===null||de===!0){if(se.map!==null&&(se.map.depthTexture!==null&&(se.map.depthTexture.dispose(),se.map.depthTexture=null),se.map.dispose()),this.type===nl){if(ue.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}se.map=new Mi(s.x,s.y,{format:$r,type:Yi,minFilter:ti,magFilter:ti,generateMipmaps:!1}),se.map.texture.name=ue.name+".shadowMap",se.map.depthTexture=new Ts(s.x,s.y,Ui),se.map.depthTexture.name=ue.name+".shadowMapDepth",se.map.depthTexture.format=gr,se.map.depthTexture.compareFunction=null,se.map.depthTexture.minFilter=Hn,se.map.depthTexture.magFilter=Hn}else ue.isPointLight?(se.map=new Wc(s.x),se.map.depthTexture=new wc(s.x,As)):(se.map=new Mi(s.x,s.y),se.map.depthTexture=new Ts(s.x,s.y,As)),se.map.depthTexture.name=ue.name+".shadowMap",se.map.depthTexture.format=gr,this.type===Ro?(se.map.depthTexture.compareFunction=ae?cm:lm,se.map.depthTexture.minFilter=ti,se.map.depthTexture.magFilter=ti):(se.map.depthTexture.compareFunction=null,se.map.depthTexture.minFilter=Hn,se.map.depthTexture.magFilter=Hn);se.camera.updateProjectionMatrix()}se.map.isWebGLCubeRenderTarget!==!0&&(se.map.width!==s.x||se.map.height!==s.y)&&se.map.setSize(s.x,s.y);let oe=se.map.isWebGLCubeRenderTarget?6:se.getViewportCount();ue.isPointLight!==!0&&se.updateMatrices(ue,L);let ee=(se.camera.layers.mask&4294967294)!==0?se.camera.layers:L.layers;for(let Re=0;Re<oe;Re++){let pe=se.getCamera(Re);if(ue.isPointLight){let re=se.camera,Le=se.matrix,Se=ue.distance||re.far;Se!==re.far&&(re.far=Se,re.updateProjectionMatrix()),Vc.setFromMatrixPosition(ue.matrixWorld),re.position.copy(Vc),bm.copy(re.position),bm.add(s3[Re]),re.up.copy(r3[Re]),re.lookAt(bm),re.updateMatrixWorld(),Le.makeTranslation(-Vc.x,-Vc.y,-Vc.z),_x.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),se._frustum.setFromProjectionMatrix(_x,re.coordinateSystem,re.reversedDepth)}if(se.map.isWebGLCubeRenderTarget)i.setRenderTarget(se.map,Re),i.clear();else{Re===0&&(i.setRenderTarget(se.map),i.clear());let re=se.getViewport(Re);a.set(o.x*re.x,o.y*re.y,o.x*re.z,o.y*re.w),ne.viewport(a)}n=se.getFrustum(Re),P(A,L,pe,ue,ee,this.type)}se.isPointLightShadow!==!0&&this.type===nl&&E(se,L),se.needsUpdate=!1}y=this.type,w.needsUpdate=!1,i.setRenderTarget(X,W,J)};function E(z,A){let L=e.update(C);b.defines.VSM_SAMPLES!==z.blurSamples&&(b.defines.VSM_SAMPLES=z.blurSamples,x.defines.VSM_SAMPLES=z.blurSamples,b.needsUpdate=!0,x.needsUpdate=!0),z.mapPass===null?z.mapPass=new Mi(s.x,s.y,{format:$r,type:Yi}):(z.mapPass.width!==z.map.width||z.mapPass.height!==z.map.height)&&z.mapPass.setSize(z.map.width,z.map.height),b.uniforms.shadow_pass.value=z.map.depthTexture,b.uniforms.resolution.value.set(z.map.width,z.map.height),b.uniforms.radius.value=z.radius,i.setRenderTarget(z.mapPass),i.clear(),i.renderBufferDirect(A,null,L,b,C,null),x.uniforms.shadow_pass.value=z.mapPass.texture,x.uniforms.resolution.value.set(z.map.width,z.map.height),x.uniforms.radius.value=z.radius,i.setRenderTarget(z.map),i.clear(),i.renderBufferDirect(A,null,L,x,C,null)}function I(z,A,L,X){let W=null,J=L.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(J!==void 0)W=J;else if(W=L.isPointLight===!0?d:h,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let ne=W.uuid,de=A.uuid,q=p[ne];q===void 0&&(q={},p[ne]=q);let ie=q[de];ie===void 0&&(ie=W.clone(),q[de]=ie,A.addEventListener("dispose",F)),W=ie}if(W.visible=A.visible,W.wireframe=A.wireframe,X===nl?W.side=A.shadowSide!==null?A.shadowSide:A.side:W.side=A.shadowSide!==null?A.shadowSide:v[A.side],W.alphaMap=A.alphaMap,W.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,W.map=A.map,W.clipShadows=A.clipShadows,W.clippingPlanes=A.clippingPlanes,W.clipIntersection=A.clipIntersection,W.displacementMap=A.displacementMap,W.displacementScale=A.displacementScale,W.displacementBias=A.displacementBias,W.wireframeLinewidth=A.wireframeLinewidth,W.linewidth=A.linewidth,L.isPointLight===!0&&W.isMeshDistanceMaterial===!0){let ne=i.properties.get(W);ne.light=L}return W}function P(z,A,L,X,W,J){if(z.visible===!1)return;if(z.layers.test(W)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&J===nl)&&(!z.frustumCulled||z.intersectsFrustum(n))){z.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,z.matrixWorld);let q=e.update(z),ie=z.material;if(Array.isArray(ie)){let ue=q.groups;for(let se=0,Me=ue.length;se<Me;se++){let ae=ue[se],oe=ie[ae.materialIndex];if(oe&&oe.visible){let ee=I(z,oe,X,J);z.onBeforeShadow(i,z,A,L,q,ee,ae),i.renderBufferDirect(L,null,q,ee,z,ae),z.onAfterShadow(i,z,A,L,q,ee,ae)}}}else if(ie.visible){let ue=I(z,ie,X,J);z.onBeforeShadow(i,z,A,L,q,ue,null),i.renderBufferDirect(L,null,q,ue,z,null),z.onAfterShadow(i,z,A,L,q,ue,null)}}let de=z.children;for(let q=0,ie=de.length;q<ie;q++)P(de[q],A,L,X,W,J)}function F(z){z.target.removeEventListener("dispose",F);for(let L in p){let X=p[L],W=z.target.uuid;W in X&&(X[W].dispose(),delete X[W])}}}function a3(i,e){function t(){let Y=!1,Te=new an,ye=null,ke=new an(0,0,0,0);return{setMask:function(Ie){ye!==Ie&&!Y&&(i.colorMask(Ie,Ie,Ie,Ie),ye=Ie)},setLocked:function(Ie){Y=Ie},setClear:function(Ie,He,tt,xt,Oe){Oe===!0&&(Ie*=xt,He*=xt,tt*=xt),Te.set(Ie,He,tt,xt),ke.equals(Te)===!1&&(i.clearColor(Ie,He,tt,xt),ke.copy(Te))},reset:function(){Y=!1,ye=null,ke.set(-1,0,0,0)}}}function n(){let Y=!1,Te=!1,ye=null,ke=null,Ie=null;return{setReversed:function(He){if(Te!==He){let tt=e.get("EXT_clip_control");He?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),Te=He;let xt=Ie;Ie=null,this.setClear(xt)}},getReversed:function(){return Te},setTest:function(He){He?De(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(He){ye!==He&&!Y&&(i.depthMask(He),ye=He)},setFunc:function(He){if(Te&&(He=q1[He]),ke!==He){switch(He){case yh:i.depthFunc(i.NEVER);break;case Mh:i.depthFunc(i.ALWAYS);break;case Sh:i.depthFunc(i.LESS);break;case ka:i.depthFunc(i.LEQUAL);break;case bh:i.depthFunc(i.EQUAL);break;case wh:i.depthFunc(i.GEQUAL);break;case Th:i.depthFunc(i.GREATER);break;case Ah:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ke=He}},setLocked:function(He){Y=He},setClear:function(He){Ie!==He&&(Ie=He,Te&&(He=1-He),i.clearDepth(He))},reset:function(){Y=!1,ye=null,ke=null,Ie=null,Te=!1}}}function s(){let Y=!1,Te=null,ye=null,ke=null,Ie=null,He=null,tt=null,xt=null,Oe=null;return{setTest:function(at){Y||(at?De(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function(at){Te!==at&&!Y&&(i.stencilMask(at),Te=at)},setFunc:function(at,gt,qe){(ye!==at||ke!==gt||Ie!==qe)&&(i.stencilFunc(at,gt,qe),ye=at,ke=gt,Ie=qe)},setOp:function(at,gt,qe){(He!==at||tt!==gt||xt!==qe)&&(i.stencilOp(at,gt,qe),He=at,tt=gt,xt=qe)},setLocked:function(at){Y=at},setClear:function(at){Oe!==at&&(i.clearStencil(at),Oe=at)},reset:function(){Y=!1,Te=null,ye=null,ke=null,Ie=null,He=null,tt=null,xt=null,Oe=null}}}let o=new t,a=new n,h=new s,d={},p=new WeakMap,_={},v={},b={},x=new WeakMap,m=[],C=null,w=!1,y=null,E=null,I=null,P=null,F=null,z=null,A=null,L=new Je(0,0,0),X=0,W=!1,J=null,ne=null,de=null,q=null,ie=null,ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),se=!1,Me=0,ae=i.getParameter(i.VERSION);ae.indexOf("WebGL")!==-1?(Me=parseFloat(/^WebGL (\d)/.exec(ae)[1]),se=Me>=1):ae.indexOf("OpenGL ES")!==-1&&(Me=parseFloat(/^OpenGL ES (\d)/.exec(ae)[1]),se=Me>=2);let oe=null,ee={},Re=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),re=new an().fromArray(Re),Le=new an().fromArray(pe);function Se(Y,Te,ye,ke){let Ie=new Uint8Array(4),He=i.createTexture();i.bindTexture(Y,He),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ye;tt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,ke,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(Te+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return He}let Ee={};Ee[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),h.setClear(0),De(i.DEPTH_TEST),a.setFunc(ka),Pt(!1),It(Vp),De(i.CULL_FACE),pt(Po);function De(Y){_[Y]!==!0&&(i.enable(Y),_[Y]=!0)}function Ke(Y){_[Y]!==!1&&(i.disable(Y),_[Y]=!1)}function _t(Y,Te){return b[Y]!==Te?(i.bindFramebuffer(Y,Te),b[Y]=Te,Y===i.DRAW_FRAMEBUFFER&&(b[i.FRAMEBUFFER]=Te),Y===i.FRAMEBUFFER&&(b[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function je(Y,Te){let ye=m,ke=!1;if(Y){ye=x.get(Te),ye===void 0&&(ye=[],x.set(Te,ye));let Ie=Y.textures;if(ye.length!==Ie.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let He=0,tt=Ie.length;He<tt;He++)ye[He]=i.COLOR_ATTACHMENT0+He;ye.length=Ie.length,ke=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,ke=!0);ke&&i.drawBuffers(ye)}function vt(Y){return C!==Y?(i.useProgram(Y),C=Y,!0):!1}let zt={[Io]:i.FUNC_ADD,[m1]:i.FUNC_SUBTRACT,[g1]:i.FUNC_REVERSE_SUBTRACT};zt[x1]=i.MIN,zt[_1]=i.MAX;let rt={[v1]:i.ZERO,[y1]:i.ONE,[M1]:i.SRC_COLOR,[Xp]:i.SRC_ALPHA,[E1]:i.SRC_ALPHA_SATURATE,[T1]:i.DST_COLOR,[b1]:i.DST_ALPHA,[S1]:i.ONE_MINUS_SRC_COLOR,[qp]:i.ONE_MINUS_SRC_ALPHA,[A1]:i.ONE_MINUS_DST_COLOR,[w1]:i.ONE_MINUS_DST_ALPHA,[C1]:i.CONSTANT_COLOR,[R1]:i.ONE_MINUS_CONSTANT_COLOR,[P1]:i.CONSTANT_ALPHA,[I1]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(Y,Te,ye,ke,Ie,He,tt,xt,Oe,at){if(Y===Po){w===!0&&(Ke(i.BLEND),w=!1);return}if(w===!1&&(De(i.BLEND),w=!0),Y!==p1){if(Y!==y||at!==W){if((E!==Io||F!==Io)&&(i.blendEquation(i.FUNC_ADD),E=Io,F=Io),at)switch(Y){case il:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFunc(i.ONE,i.ONE);break;case Hp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wp:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:yt("WebGLState: Invalid blending: ",Y);break}else switch(Y){case il:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hp:yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wp:yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:yt("WebGLState: Invalid blending: ",Y);break}I=null,P=null,z=null,A=null,L.set(0,0,0),X=0,y=Y,W=at}return}Ie=Ie||Te,He=He||ye,tt=tt||ke,(Te!==E||Ie!==F)&&(i.blendEquationSeparate(zt[Te],zt[Ie]),E=Te,F=Ie),(ye!==I||ke!==P||He!==z||tt!==A)&&(i.blendFuncSeparate(rt[ye],rt[ke],rt[He],rt[tt]),I=ye,P=ke,z=He,A=tt),(xt.equals(L)===!1||Oe!==X)&&(i.blendColor(xt.r,xt.g,xt.b,Oe),L.copy(xt),X=Oe),y=Y,W=!1}function Tt(Y,Te){Y.side===Rn?Ke(i.CULL_FACE):De(i.CULL_FACE);let ye=Y.side===Pi;Te&&(ye=!ye),Pt(ye),Y.blending===il&&Y.transparent===!1?pt(Po):pt(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),a.setFunc(Y.depthFunc),a.setTest(Y.depthTest),a.setMask(Y.depthWrite),o.setMask(Y.colorWrite);let ke=Y.stencilWrite;h.setTest(ke),ke&&(h.setMask(Y.stencilWriteMask),h.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),h.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ut(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(Y){J!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),J=Y)}function It(Y){Y!==h1?(De(i.CULL_FACE),Y!==ne&&(Y===Vp?i.cullFace(i.BACK):Y===f1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),ne=Y}function Sn(Y){Y!==de&&(se&&i.lineWidth(Y),de=Y)}function Ut(Y,Te,ye){Y?(De(i.POLYGON_OFFSET_FILL),(q!==Te||ie!==ye)&&(q=Te,ie=ye,a.getReversed()&&(Te=-Te,ye=-ye),i.polygonOffset(Te,ye))):Ke(i.POLYGON_OFFSET_FILL)}function bn(Y){Y?De(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function dn(Y){Y===void 0&&(Y=i.TEXTURE0+ue-1),oe!==Y&&(i.activeTexture(Y),oe=Y)}function Ct(Y,Te,ye){ye===void 0&&(oe===null?ye=i.TEXTURE0+ue-1:ye=oe);let ke=ee[ye];ke===void 0&&(ke={type:void 0,texture:void 0},ee[ye]=ke),(ke.type!==Y||ke.texture!==Te)&&(oe!==ye&&(i.activeTexture(ye),oe=ye),i.bindTexture(Y,Te||Ee[Y]),ke.type=Y,ke.texture=Te)}function te(){let Y=ee[oe];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ni(){try{i.compressedTexImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function Zt(){try{i.compressedTexImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function Wt(){try{i.texSubImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function Xe(){try{i.texSubImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function In(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function lt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function mt(){try{i.texStorage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function V(){try{i.texStorage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function D(){try{i.texImage2D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function le(){try{i.texImage3D(...arguments)}catch(Y){yt("WebGLState:",Y)}}function Ue(Y){return v[Y]!==void 0?v[Y]:i.getParameter(Y)}function Ae(Y,Te){v[Y]!==Te&&(i.pixelStorei(Y,Te),v[Y]=Te)}function Ge(Y){re.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),re.copy(Y))}function Be(Y){Le.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),Le.copy(Y))}function ve(Y,Te){let ye=p.get(Te);ye===void 0&&(ye=new WeakMap,p.set(Te,ye));let ke=ye.get(Y);ke===void 0&&(ke=i.getUniformBlockIndex(Te,Y.name),i.uniformBlockBinding(Te,ke,ke),ye.set(Y,ke))}function we(Y,Te,ye){let Ie=p.get(Te).get(Y);d[Ie]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ie,ye),d[Ie]=ye)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),_={},v={},oe=null,ee={},b={},d={},x=new WeakMap,m=[],C=null,w=!1,y=null,E=null,I=null,P=null,F=null,z=null,A=null,L=new Je(0,0,0),X=0,W=!1,J=null,ne=null,de=null,q=null,ie=null,re.set(0,0,i.canvas.width,i.canvas.height),Le.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),h.reset()}return{buffers:{color:o,depth:a,stencil:h},enable:De,disable:Ke,bindFramebuffer:_t,drawBuffers:je,useProgram:vt,setBlending:pt,setMaterial:Tt,setFlipSided:Pt,setCullFace:It,setLineWidth:Sn,setPolygonOffset:Ut,setScissorTest:bn,activeTexture:dn,bindTexture:Ct,unbindTexture:te,compressedTexImage2D:ni,compressedTexImage3D:Zt,texImage2D:D,texImage3D:le,pixelStorei:Ae,getParameter:Ue,updateUBOMapping:ve,uniformBlockBinding:we,texStorage2D:mt,texStorage3D:V,texSubImage2D:Wt,texSubImage3D:Xe,compressedTexSubImage2D:In,compressedTexSubImage3D:lt,scissor:Ge,viewport:Be,reset:Ve}}function l3(i,e,t,n,s,o,a){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new dt,_=new WeakMap,v=new Set,b,x=new WeakMap,m=new Set,C=new FinalizationRegistry(V=>m.delete(V)),w=!1;try{w=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(V,D){return w?new OffscreenCanvas(V,D):pc("canvas")}function E(V,D,le){let Ue=1,Ae=mt(V);if((Ae.width>le||Ae.height>le)&&(Ue=le/Math.max(Ae.width,Ae.height)),Ue<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let Ge=Math.floor(Ue*Ae.width),Be=Math.floor(Ue*Ae.height);b===void 0&&(b=y(Ge,Be));let ve=D?y(Ge,Be):b;return ve.width=Ge,ve.height=Be,ve.getContext("2d").drawImage(V,0,0,Ge,Be),ft("WebGLRenderer: Texture has been resized from ("+Ae.width+"x"+Ae.height+") to ("+Ge+"x"+Be+")."),ve}else return"data"in V&&ft("WebGLRenderer: Image in DataTexture is too big ("+Ae.width+"x"+Ae.height+")."),V;return V}function I(V){return V.generateMipmaps}function P(V){i.generateMipmap(V)}function F(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function z(V,D,le,Ue,Ae,Ge=!1){if(V!==null){if(i[V]!==void 0)return i[V];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let Be;Ue&&(Be=e.get("EXT_texture_norm16"),Be||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=D;if(D===i.RED&&(le===i.FLOAT&&(ve=i.R32F),le===i.HALF_FLOAT&&(ve=i.R16F),le===i.UNSIGNED_BYTE&&(ve=i.R8),le===i.UNSIGNED_SHORT&&Be&&(ve=Be.R16_EXT),le===i.SHORT&&Be&&(ve=Be.R16_SNORM_EXT)),D===i.RED_INTEGER&&(le===i.UNSIGNED_BYTE&&(ve=i.R8UI),le===i.UNSIGNED_SHORT&&(ve=i.R16UI),le===i.UNSIGNED_INT&&(ve=i.R32UI),le===i.BYTE&&(ve=i.R8I),le===i.SHORT&&(ve=i.R16I),le===i.INT&&(ve=i.R32I)),D===i.RG&&(le===i.FLOAT&&(ve=i.RG32F),le===i.HALF_FLOAT&&(ve=i.RG16F),le===i.UNSIGNED_BYTE&&(ve=i.RG8),le===i.UNSIGNED_SHORT&&Be&&(ve=Be.RG16_EXT),le===i.SHORT&&Be&&(ve=Be.RG16_SNORM_EXT)),D===i.RG_INTEGER&&(le===i.UNSIGNED_BYTE&&(ve=i.RG8UI),le===i.UNSIGNED_SHORT&&(ve=i.RG16UI),le===i.UNSIGNED_INT&&(ve=i.RG32UI),le===i.BYTE&&(ve=i.RG8I),le===i.SHORT&&(ve=i.RG16I),le===i.INT&&(ve=i.RG32I)),D===i.RGB_INTEGER&&(le===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),le===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),le===i.UNSIGNED_INT&&(ve=i.RGB32UI),le===i.BYTE&&(ve=i.RGB8I),le===i.SHORT&&(ve=i.RGB16I),le===i.INT&&(ve=i.RGB32I)),D===i.RGBA_INTEGER&&(le===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),le===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),le===i.UNSIGNED_INT&&(ve=i.RGBA32UI),le===i.BYTE&&(ve=i.RGBA8I),le===i.SHORT&&(ve=i.RGBA16I),le===i.INT&&(ve=i.RGBA32I)),D===i.RGB&&(le===i.UNSIGNED_SHORT&&Be&&(ve=Be.RGB16_EXT),le===i.SHORT&&Be&&(ve=Be.RGB16_SNORM_EXT),le===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),le===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),D===i.RGBA){let we=Ge?dc:Bt.getTransfer(Ae);le===i.FLOAT&&(ve=i.RGBA32F),le===i.HALF_FLOAT&&(ve=i.RGBA16F),le===i.UNSIGNED_BYTE&&(ve=we===jt?i.SRGB8_ALPHA8:i.RGBA8),le===i.UNSIGNED_SHORT&&Be&&(ve=Be.RGBA16_EXT),le===i.SHORT&&Be&&(ve=Be.RGBA16_SNORM_EXT),le===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),le===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function A(V,D){let le;return V?D===null||D===As||D===Do?le=i.DEPTH24_STENCIL8:D===Ui?le=i.DEPTH32F_STENCIL8:D===ol&&(le=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===As||D===Do?le=i.DEPTH_COMPONENT24:D===Ui?le=i.DEPTH_COMPONENT32F:D===ol&&(le=i.DEPTH_COMPONENT16),le}function L(V,D){return I(V)===!0||V.isFramebufferTexture&&V.minFilter!==Hn&&V.minFilter!==ti?Math.log2(Math.max(D.width,D.height))+1:V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?D.mipmaps.length:1}function X(V){let D=new WeakRef(V);n.get(V).__ref=D,m.add(D),C.register(V,D,D)}function W(V){let D=n.get(V).__ref;D!==void 0&&(m.delete(D),C.unregister(D))}function J(V){de(V.target)}function ne(V){q(V.target)}function de(V){V.removeEventListener("dispose",J),W(V),ue(V),V.isVideoTexture&&_.delete(V),V.isHTMLTexture&&v.delete(V)}function q(V){V.removeEventListener("dispose",ne),W(V),Me(V)}function ie(){for(let V of m){let D=V.deref();D!==void 0&&(D.isRenderTarget===!0?q(D):de(D))}m.clear(),v.clear()}function ue(V){let D=n.get(V);if(D.__webglInit===void 0)return;let le=V.source,Ue=x.get(le);if(Ue){let Ae=Ue[D.__cacheKey];Ae.usedTimes--,Ae.usedTimes===0&&se(V),Object.keys(Ue).length===0&&x.delete(le)}n.remove(V)}function se(V){let D=n.get(V);i.deleteTexture(D.__webglTexture);let le=V.source,Ue=x.get(le);delete Ue[D.__cacheKey],a.memory.textures--}function Me(V){let D=n.get(V);D.__depthDisposeCallback&&D.__depthDisposeCallback();let le=V.depthTexture;if(le&&le.renderTarget===V&&de(le),V.isWebGLCubeRenderTarget)for(let Ae=0;Ae<6;Ae++){if(Array.isArray(D.__webglFramebuffer[Ae]))for(let Ge=0;Ge<D.__webglFramebuffer[Ae].length;Ge++)i.deleteFramebuffer(D.__webglFramebuffer[Ae][Ge]);else i.deleteFramebuffer(D.__webglFramebuffer[Ae]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[Ae])}else{if(Array.isArray(D.__webglFramebuffer))for(let Ae=0;Ae<D.__webglFramebuffer.length;Ae++)i.deleteFramebuffer(D.__webglFramebuffer[Ae]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let Ae=0;Ae<D.__webglColorRenderbuffer.length;Ae++)D.__webglColorRenderbuffer[Ae]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[Ae]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Ue=V.textures;for(let Ae=0,Ge=Ue.length;Ae<Ge;Ae++){let Be=n.get(Ue[Ae]);Be.__webglTexture&&(i.deleteTexture(Be.__webglTexture),a.memory.textures--),n.remove(Ue[Ae])}n.remove(V)}let ae=0;function oe(){ae=0}function ee(){return ae}function Re(V){ae=V}function pe(){let V=ae;return V>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(V+1)+" texture units while this GPU supports only "+s.maxTextures),ae+=1,V}function re(V){let D=[];return D.push(V.wrapS),D.push(V.wrapT),D.push(V.wrapR||0),D.push(V.magFilter),D.push(V.minFilter),D.push(V.anisotropy),D.push(V.internalFormat),D.push(V.format),D.push(V.type),D.push(V.generateMipmaps),D.push(V.mipmapsAutoUpdate),D.push(V.premultiplyAlpha),D.push(V.flipY),D.push(V.unpackAlignment),D.push(V.colorSpace),D.join()}function Le(V,D){let le=n.get(V);if(V.isVideoTexture&&In(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&le.__version!==V.version){let Ue=V.image;if(Ue===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Ue.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(le,V,D);return}}else V.isExternalTexture&&(le.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,le.__webglTexture,i.TEXTURE0+D)}function Se(V,D){let le=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&le.__version!==V.version){Tt(le,V,D);return}else V.isExternalTexture&&(le.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,le.__webglTexture,i.TEXTURE0+D)}function Ee(V,D){let le=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&le.__version!==V.version){Tt(le,V,D);return}t.bindTexture(i.TEXTURE_3D,le.__webglTexture,i.TEXTURE0+D)}function De(V,D){let le=n.get(V);if(V.version>0&&le.__version!==V.version){Pt(le,V,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture,i.TEXTURE0+D)}let Ke={[Eh]:i.REPEAT,[Ws]:i.CLAMP_TO_EDGE,[Ch]:i.MIRRORED_REPEAT},_t={[Hn]:i.NEAREST,[N1]:i.NEAREST_MIPMAP_NEAREST,[Nc]:i.NEAREST_MIPMAP_LINEAR,[ti]:i.LINEAR,[ef]:i.LINEAR_MIPMAP_NEAREST,[Mr]:i.LINEAR_MIPMAP_LINEAR},je={[B1]:i.NEVER,[um]:i.ALWAYS,[k1]:i.LESS,[lm]:i.LEQUAL,[z1]:i.EQUAL,[cm]:i.GEQUAL,[G1]:i.GREATER,[V1]:i.NOTEQUAL};function vt(V,D){if(D.type===Ui&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===ti||D.magFilter===ef||D.magFilter===Nc||D.magFilter===Mr||D.minFilter===ti||D.minFilter===ef||D.minFilter===Nc||D.minFilter===Mr)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,Ke[D.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,Ke[D.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,Ke[D.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,_t[D.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,_t[D.minFilter]),D.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,je[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Hn||D.minFilter!==Nc&&D.minFilter!==Mr||D.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function zt(V,D){let le=!1;V.__webglInit===void 0&&(V.__webglInit=!0,D.addEventListener("dispose",J),X(D));let Ue=D.source,Ae=x.get(Ue);Ae===void 0&&(Ae={},x.set(Ue,Ae));let Ge=re(D);if(Ge!==V.__cacheKey){Ae[Ge]===void 0&&(Ae[Ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,le=!0),Ae[Ge].usedTimes++;let Be=Ae[V.__cacheKey];Be!==void 0&&(Ae[V.__cacheKey].usedTimes--,Be.usedTimes===0&&se(D)),V.__cacheKey=Ge,V.__webglTexture=Ae[Ge].texture}return le}function rt(V,D,le){return Math.floor(Math.floor(V/le)/D)}function pt(V,D,le,Ue){let Ge=V.updateRanges;if(Ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,le,Ue,D.data);else{Ge.sort((Y,Te)=>Y.start-Te.start);let Be=0;for(let Y=1;Y<Ge.length;Y++){let Te=Ge[Be],ye=Ge[Y],ke=Te.start+Te.count,Ie=rt(ye.start,D.width,4),He=rt(Te.start,D.width,4);ye.start<=ke+1&&Ie===He&&rt(ye.start+ye.count-1,D.width,4)===Ie?Te.count=Math.max(Te.count,ye.start+ye.count-Te.start):(++Be,Ge[Be]=ye)}Ge.length=Be+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),we=t.getParameter(i.UNPACK_SKIP_PIXELS),Ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let Y=0,Te=Ge.length;Y<Te;Y++){let ye=Ge[Y],ke=Math.floor(ye.start/4),Ie=Math.ceil(ye.count/4),He=ke%D.width,tt=Math.floor(ke/D.width),xt=Ie,Oe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(i.TEXTURE_2D,0,He,tt,xt,Oe,le,Ue,D.data)}V.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve)}}function Tt(V,D,le){let Ue=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Ue=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(Ue=i.TEXTURE_3D);let Ae=zt(V,D),Ge=D.source;t.bindTexture(Ue,V.__webglTexture,i.TEXTURE0+le);let Be=n.get(Ge);if(Ge.version!==Be.__version||Ae===!0){if(t.activeTexture(i.TEXTURE0+le),(typeof ImageBitmap<"u"&&D.image instanceof ImageBitmap)===!1){let Oe=Bt.getPrimaries(Bt.workingColorSpace),at=D.colorSpace===br?null:Bt.getPrimaries(D.colorSpace),gt=D.colorSpace===br||Oe===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment);let we=E(D.image,!1,s.maxTextureSize);we=lt(D,we);let Ve=o.convert(D.format,D.colorSpace),Y=o.convert(D.type),Te=z(D.internalFormat,Ve,Y,D.normalized,D.colorSpace,D.isVideoTexture);vt(Ue,D);let ye,ke=D.mipmaps,Ie=D.isVideoTexture!==!0,He=Be.__version===void 0||Ae===!0,tt=Ge.dataReady,xt=L(D,we);if(D.isDepthTexture)Te=A(D.format===Sr,D.type),He&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,Te,we.width,we.height):t.texImage2D(i.TEXTURE_2D,0,Te,we.width,we.height,0,Ve,Y,null));else if(D.isDataTexture)if(ke.length>0){Ie&&He&&t.texStorage2D(i.TEXTURE_2D,xt,Te,ke[0].width,ke[0].height);for(let Oe=0,at=ke.length;Oe<at;Oe++)ye=ke[Oe],Ie?tt&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,ye.width,ye.height,Ve,Y,ye.data):t.texImage2D(i.TEXTURE_2D,Oe,Te,ye.width,ye.height,0,Ve,Y,ye.data);D.generateMipmaps=!1}else Ie?(He&&t.texStorage2D(i.TEXTURE_2D,xt,Te,we.width,we.height),tt&&pt(D,we,Ve,Y)):t.texImage2D(i.TEXTURE_2D,0,Te,we.width,we.height,0,Ve,Y,we.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){Ie&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Te,ke[0].width,ke[0].height,we.depth);for(let Oe=0,at=ke.length;Oe<at;Oe++)if(ye=ke[Oe],D.format!==Es)if(Ve!==null)if(Ie){if(tt)if(D.layerUpdates.size>0){let gt=Mm(ye.width,ye.height,D.format,D.type);for(let qe of D.layerUpdates){let Xt=ye.data.subarray(qe*gt/ye.data.BYTES_PER_ELEMENT,(qe+1)*gt/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,qe,ye.width,ye.height,1,Ve,Xt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,ye.width,ye.height,we.depth,Ve,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Oe,Te,ye.width,ye.height,we.depth,0,ye.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?tt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Oe,0,0,0,ye.width,ye.height,we.depth,Ve,Y,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Oe,Te,ye.width,ye.height,we.depth,0,Ve,Y,ye.data);D.layerUpdates.size>0&&D.clearLayerUpdates()}else{Ie&&He&&t.texStorage2D(i.TEXTURE_2D,xt,Te,ke[0].width,ke[0].height);for(let Oe=0,at=ke.length;Oe<at;Oe++)ye=ke[Oe],D.format!==Es?Ve!==null?Ie?tt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Oe,0,0,ye.width,ye.height,Ve,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,Oe,Te,ye.width,ye.height,0,ye.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?tt&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,ye.width,ye.height,Ve,Y,ye.data):t.texImage2D(i.TEXTURE_2D,Oe,Te,ye.width,ye.height,0,Ve,Y,ye.data)}else if(D.isDataArrayTexture)if(Ie){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,Te,we.width,we.height,we.depth),tt)if(D.layerUpdates.size>0){let Oe=Mm(we.width,we.height,D.format,D.type);for(let at of D.layerUpdates){let gt=we.data.subarray(at*Oe/we.data.BYTES_PER_ELEMENT,(at+1)*Oe/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,we.width,we.height,1,Ve,Y,gt)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ve,Y,we.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,we.width,we.height,we.depth,0,Ve,Y,we.data);else if(D.isData3DTexture)Ie?(He&&t.texStorage3D(i.TEXTURE_3D,xt,Te,we.width,we.height,we.depth),tt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ve,Y,we.data)):t.texImage3D(i.TEXTURE_3D,0,Te,we.width,we.height,we.depth,0,Ve,Y,we.data);else if(D.isFramebufferTexture){if(He)if(Ie)t.texStorage2D(i.TEXTURE_2D,xt,Te,we.width,we.height);else{let Oe=we.width,at=we.height;for(let gt=0;gt<xt;gt++)t.texImage2D(i.TEXTURE_2D,gt,Te,Oe,at,0,Ve,Y,null),Oe>>=1,at>>=1}}else if(D.isHTMLTexture){if("texElementImage2D"in i){let Oe=i.canvas;if(Oe.hasAttribute("layoutsubtree")||Oe.setAttribute("layoutsubtree","true"),we.parentNode!==Oe){Oe.appendChild(we),v.add(D),Oe.onpaint=at=>{let gt=at.changedElements;for(let qe of v)gt.includes(qe.image)&&(qe.needsUpdate=!0)},Oe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,we);else{let gt=i.RGBA,qe=i.RGBA,Xt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,gt,qe,Xt,we)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ke.length>0){if(Ie&&He){let Oe=mt(ke[0]);t.texStorage2D(i.TEXTURE_2D,xt,Te,Oe.width,Oe.height)}for(let Oe=0,at=ke.length;Oe<at;Oe++)ye=ke[Oe],Ie?tt&&t.texSubImage2D(i.TEXTURE_2D,Oe,0,0,Ve,Y,ye):t.texImage2D(i.TEXTURE_2D,Oe,Te,Ve,Y,ye);D.generateMipmaps=!1}else if(Ie){if(He){let Oe=mt(we);t.texStorage2D(i.TEXTURE_2D,xt,Te,Oe.width,Oe.height)}tt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ve,Y,we)}else t.texImage2D(i.TEXTURE_2D,0,Te,Ve,Y,we);I(D)&&D.mipmapsAutoUpdate===!0&&P(Ue),Be.__version=Ge.version,D.onUpdate&&D.onUpdate(D)}V.__version=D.version}function Pt(V,D,le){if(D.image.length!==6)return;let Ue=zt(V,D),Ae=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+le);let Ge=n.get(Ae);if(Ae.version!==Ge.__version||Ue===!0){t.activeTexture(i.TEXTURE0+le);let Be=Bt.getPrimaries(Bt.workingColorSpace),ve=D.colorSpace===br?null:Bt.getPrimaries(D.colorSpace),we=D.colorSpace===br||Be===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ve=D.isCompressedTexture||D.image[0].isCompressedTexture,Y=D.image[0]&&D.image[0].isDataTexture,Te=[];for(let qe=0;qe<6;qe++)!Ve&&!Y?Te[qe]=E(D.image[qe],!0,s.maxCubemapSize):Te[qe]=Y?D.image[qe].image:D.image[qe],Te[qe]=lt(D,Te[qe]);let ye=Te[0],ke=o.convert(D.format,D.colorSpace),Ie=o.convert(D.type),He=z(D.internalFormat,ke,Ie,D.normalized,D.colorSpace),tt=D.isVideoTexture!==!0,xt=Ge.__version===void 0||Ue===!0,Oe=Ae.dataReady,at=L(D,ye);vt(i.TEXTURE_CUBE_MAP,D);let gt;if(D.isDepthTexture){if(He=A(D.format===Sr,D.type),xt)if(tt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,He,ye.width,ye.height);else for(let qe=0;qe<6;qe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,He,ye.width,ye.height,0,ke,Ie,null)}else if(Ve){tt&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,at,He,ye.width,ye.height);for(let qe=0;qe<6;qe++){gt=Te[qe].mipmaps;for(let Xt=0;Xt<gt.length;Xt++){let Ln=gt[Xt];D.format!==Es?ke!==null?tt?Oe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt,0,0,Ln.width,Ln.height,ke,Ln.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt,He,Ln.width,Ln.height,0,Ln.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt,0,0,Ln.width,Ln.height,ke,Ie,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt,He,Ln.width,Ln.height,0,ke,Ie,Ln.data)}}}else{if(gt=D.mipmaps,tt&&xt){gt.length>0&&at++;let qe=mt(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,at,He,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(Y){tt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,Te[qe].width,Te[qe].height,ke,Ie,Te[qe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,He,Te[qe].width,Te[qe].height,0,ke,Ie,Te[qe].data);for(let Xt=0;Xt<gt.length;Xt++){let hi=gt[Xt].image[qe].image;tt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt+1,0,0,hi.width,hi.height,ke,Ie,hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt+1,He,hi.width,hi.height,0,ke,Ie,hi.data)}}else{tt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,ke,Ie,Te[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,He,ke,Ie,Te[qe]);for(let Xt=0;Xt<gt.length;Xt++){let Ln=gt[Xt];tt?Oe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt+1,0,0,ke,Ie,Ln.image[qe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Xt+1,He,ke,Ie,Ln.image[qe])}}}I(D)&&D.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),Ge.__version=Ae.version,D.onUpdate&&D.onUpdate(D)}V.__version=D.version}function It(V,D,le,Ue,Ae,Ge){let Be=o.convert(le.format,le.colorSpace),ve=o.convert(le.type),we=z(le.internalFormat,Be,ve,le.normalized,le.colorSpace),Ve=n.get(D),Y=n.get(le);if(Y.__renderTarget=D,!Ve.__hasExternalTextures){let Te=Math.max(1,D.width>>Ge),ye=Math.max(1,D.height>>Ge);Ae===i.TEXTURE_3D||Ae===i.TEXTURE_2D_ARRAY?t.texImage3D(Ae,Ge,we,Te,ye,D.depth,0,Be,ve,null):t.texImage2D(Ae,Ge,we,Te,ye,0,Be,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),Xe(D)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,Ae,Y.__webglTexture,0,Wt(D)):(Ae===i.TEXTURE_2D||Ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ue,Ae,Y.__webglTexture,Ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Sn(V,D,le){if(i.bindRenderbuffer(i.RENDERBUFFER,V),D.depthBuffer){let Ue=D.depthTexture,Ae=Ue&&Ue.isDepthTexture?Ue.type:null,Ge=A(D.stencilBuffer,Ae),Be=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Xe(D)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(D),Ge,D.width,D.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(D),Ge,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Ge,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Be,i.RENDERBUFFER,V)}else{let Ue=D.textures;for(let Ae=0;Ae<Ue.length;Ae++){let Ge=Ue[Ae],Be=o.convert(Ge.format,Ge.colorSpace),ve=o.convert(Ge.type),we=z(Ge.internalFormat,Be,ve,Ge.normalized,Ge.colorSpace);Xe(D)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt(D),we,D.width,D.height):le?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt(D),we,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,we,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(V,D,le){let Ue=D.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Ae=n.get(D.depthTexture);Ae.__renderTarget=D;let Ge=Ue?D.depthTexture.image[0]:D.depthTexture.image;(!Ae.__webglTexture||Ge.width!==D.width||Ge.height!==D.height)&&(Ge.width=D.width,Ge.height=D.height,D.depthTexture.needsUpdate=!0),Ue?De(D.depthTexture,0):Le(D.depthTexture,0);let Be=Ae.__webglTexture,ve=Wt(D),we=Ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+le:i.TEXTURE_2D,Ve=D.depthTexture.format===Sr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(D.depthTexture.format===gr)Xe(D)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ve,we,Be,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ve,we,Be,0);else if(D.depthTexture.format===Sr)Xe(D)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ve,we,Be,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ve,we,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bn(V){let D=n.get(V),le=V.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==V.depthTexture){let Ue=V.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),Ue){let Ae=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,Ue.removeEventListener("dispose",Ae)};Ue.addEventListener("dispose",Ae),D.__depthDisposeCallback=Ae}D.__boundDepthTexture=Ue}if(V.depthTexture&&!D.__autoAllocateDepthBuffer)if(le)for(let Ue=0;Ue<6;Ue++)Ut(D.__webglFramebuffer[Ue],V,Ue);else V.texture.mipmaps.length>0?Ut(D.__webglFramebuffer[0],V,0):Ut(D.__webglFramebuffer,V,0);else if(le){D.__webglDepthbuffer=[];for(let Ue=0;Ue<6;Ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[Ue]),D.__webglDepthbuffer[Ue]===void 0)D.__webglDepthbuffer[Ue]=i.createRenderbuffer(),Sn(D.__webglDepthbuffer[Ue],V,!1);else{let Ae=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=D.__webglDepthbuffer[Ue];i.bindRenderbuffer(i.RENDERBUFFER,Ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,Ge)}}else if(V.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),Sn(D.__webglDepthbuffer,V,!1);else{let Ae=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ge=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,Ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(V,D,le){let Ue=n.get(V);D!==void 0&&It(Ue.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),le!==void 0&&bn(V)}function Ct(V){let D=V.texture,le=n.get(V),Ue=n.get(D);V.addEventListener("dispose",ne),X(V);let Ae=V.textures,Ge=V.isWebGLCubeRenderTarget===!0,Be=Ae.length>1;if(Be||(Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture()),Ue.__version=D.version,a.memory.textures++),Ge){le.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(D.mipmaps.length>0){le.__webglFramebuffer[ve]=[];for(let we=0;we<D.mipmaps.length;we++)le.__webglFramebuffer[ve][we]=i.createFramebuffer()}else le.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(D.mipmaps.length>0){le.__webglFramebuffer=[];for(let ve=0;ve<D.mipmaps.length;ve++)le.__webglFramebuffer[ve]=i.createFramebuffer()}else le.__webglFramebuffer=i.createFramebuffer();if(Be)for(let ve=0,we=Ae.length;ve<we;ve++){let Ve=n.get(Ae[ve]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(V.samples>0&&Xe(V)===!1){le.__webglMultisampledFramebuffer=i.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let ve=0;ve<Ae.length;ve++){let we=Ae[ve];le.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,le.__webglColorRenderbuffer[ve]);let Ve=o.convert(we.format,we.colorSpace),Y=o.convert(we.type),Te=z(we.internalFormat,Ve,Y,we.normalized,we.colorSpace,V.isXRRenderTarget===!0),ye=Wt(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,Te,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,le.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(le.__webglDepthRenderbuffer=i.createRenderbuffer(),Sn(le.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ge){t.bindTexture(i.TEXTURE_CUBE_MAP,Ue.__webglTexture),vt(i.TEXTURE_CUBE_MAP,D);for(let ve=0;ve<6;ve++)if(D.mipmaps.length>0)for(let we=0;we<D.mipmaps.length;we++)It(le.__webglFramebuffer[ve][we],V,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we);else It(le.__webglFramebuffer[ve],V,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);I(D)?P(i.TEXTURE_CUBE_MAP):D.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}else if(Be){for(let ve=0,we=Ae.length;ve<we;ve++){let Ve=Ae[ve],Y=n.get(Ve),Te=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Te=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,Y.__webglTexture),vt(Te,Ve),It(le.__webglFramebuffer,V,Ve,i.COLOR_ATTACHMENT0+ve,Te,0),I(Ve)&&P(Te)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(ve=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,Ue.__webglTexture),vt(ve,D),D.mipmaps.length>0)for(let we=0;we<D.mipmaps.length;we++)It(le.__webglFramebuffer[we],V,D,i.COLOR_ATTACHMENT0,ve,we);else It(le.__webglFramebuffer,V,D,i.COLOR_ATTACHMENT0,ve,0);I(D)?P(ve):D.mipmaps.length>0&&i.texParameteri(ve,i.TEXTURE_MAX_LEVEL,D.mipmaps.length-1),t.unbindTexture()}V.depthBuffer&&bn(V)}function te(V){let D=V.textures;for(let le=0,Ue=D.length;le<Ue;le++){let Ae=D[le];if(I(Ae)&&Ae.mipmapsAutoUpdate===!0){let Ge=F(V),Be=n.get(Ae).__webglTexture;t.bindTexture(Ge,Be),P(Ge),t.unbindTexture()}}}let ni=[];function Zt(V){if(V.samples>0){if(Xe(V)===!1){let D=V.textures,le=V.width,Ue=V.height,Ae=i.COLOR_BUFFER_BIT,Ge=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Be=n.get(V),ve=D.length>1;if(ve)for(let Ve=0;Ve<D.length;Ve++)t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),V.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let Ve=0;Ve<D.length;Ve++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(Ae|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(Ae|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Ve]);let Y=n.get(D[Ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,le,Ue,0,0,le,Ue,Ae,i.NEAREST),d===!0&&(ni.length=0,ni.push(i.COLOR_ATTACHMENT0+Ve),V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&ni.push(Ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ni))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ve=0;Ve<D.length;Ve++){t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.RENDERBUFFER,Be.__webglColorRenderbuffer[Ve]);let Y=n.get(D[Ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ve,i.TEXTURE_2D,Y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.storeMultisampledDepthBuffer===!1&&d){let D=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Wt(V){return Math.min(s.maxSamples,V.samples)}function Xe(V){let D=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function In(V){let D=a.render.frame;_.get(V)!==D&&(_.set(V,D),V.update())}function lt(V,D){let le=V.colorSpace,Ue=V.format,Ae=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||le!==fc&&le!==br&&(Bt.getTransfer(le)===jt?(Ue!==Es||Ae!==Si)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):yt("WebGLTextures: Unsupported texture color space:",le)),D}function mt(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(p.width=V.naturalWidth||V.width,p.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(p.width=V.displayWidth,p.height=V.displayHeight):(p.width=V.width,p.height=V.height),p}this.allocateTextureUnit=pe,this.resetTextureUnits=oe,this.getTextureUnits=ee,this.setTextureUnits=Re,this.setTexture2D=Le,this.setTexture2DArray=Se,this.setTexture3D=Ee,this.setTextureCube=De,this.rebindTextures=dn,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=bn,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Xe,this.dispose=ie}function c3(i,e){function t(n,s=br){let o,a=Bt.getTransfer(s);if(n===Si)return i.UNSIGNED_BYTE;if(n===nf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===im)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sm)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tm)return i.BYTE;if(n===nm)return i.SHORT;if(n===ol)return i.UNSIGNED_SHORT;if(n===tf)return i.INT;if(n===As)return i.UNSIGNED_INT;if(n===Ui)return i.FLOAT;if(n===Yi)return i.HALF_FLOAT;if(n===rm)return i.ALPHA;if(n===om)return i.RGB;if(n===Es)return i.RGBA;if(n===gr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===rf)return i.RED_INTEGER;if(n===$r)return i.RG;if(n===of)return i.RG_INTEGER;if(n===af)return i.RGBA_INTEGER;if(n===Uc||n===Fc||n===Oc||n===Bc)if(a===jt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Uc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Uc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lf||n===cf||n===uf||n===hf)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===lf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ff||n===df||n===pf||n===mf||n===gf||n===kc||n===xf)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ff||n===df)return a===jt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===pf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===mf)return o.COMPRESSED_R11_EAC;if(n===gf)return o.COMPRESSED_SIGNED_R11_EAC;if(n===kc)return o.COMPRESSED_RG11_EAC;if(n===xf)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_f||n===vf||n===yf||n===Mf||n===Sf||n===bf||n===wf||n===Tf||n===Af||n===Ef||n===Cf||n===Rf||n===Pf||n===If)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===_f)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Af)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ef)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pf)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===If)return a===jt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lf||n===Df||n===Nf)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Lf)return a===jt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Df)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uf||n===Ff||n===zc||n===Of)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Uf)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ff)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Of)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Do?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var u3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h3=`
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

}`,Pm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xi({vertexShader:u3,fragmentShader:h3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new Wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Im=class extends Xs{constructor(e,t){super();let n=this,s=null,o=1,a=null,h="local-floor",d=1,p=null,_=null,v=null,b=null,x=null,m=null,C=typeof XRWebGLBinding<"u",w=new Pm,y={},E=t.getContextAttributes(),I=null,P=null,F=[],z=[],A=new dt,L=null,X=null,W=new Di;W.viewport=new an;let J=new Di;J.viewport=new an;let ne=[W,J],de=new Kh,q=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Le=F[re];return Le===void 0&&(Le=new Xa,F[re]=Le),Le.getTargetRaySpace()},this.getControllerGrip=function(re){let Le=F[re];return Le===void 0&&(Le=new Xa,F[re]=Le),Le.getGripSpace()},this.getHand=function(re){let Le=F[re];return Le===void 0&&(Le=new Xa,F[re]=Le),Le.getHandSpace()};function ue(re){let Le=z.indexOf(re.inputSource);if(Le===-1)return;let Se=F[Le];Se!==void 0&&(Se.update(re.inputSource,re.frame,p||a),Se.dispatchEvent({type:re.type,data:re.inputSource}))}function se(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",Me);for(let re=0;re<F.length;re++){let Le=z[re];Le!==null&&(z[re]=null,F[re].disconnect(Le))}q=null,ie=null,w.reset();for(let re in y)delete y[re];if(e.setRenderTarget(I),x=null,b=null,v=null,s=null,P=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(A.width,A.height,!1),X!==null){let re=X.camera;re.fov=X.fov,re.zoom=X.zoom,re.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){o=re,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){h=re,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||a},this.setReferenceSpace=function(re){p=re},this.getBaseLayer=function(){return b!==null?b:x},this.getBinding=function(){return v===null&&C&&(v=new XRWebGLBinding(s,t)),v},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",se),s.addEventListener("inputsourceschange",Me),E.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(A),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Ee=null,De=null;E.depth&&(De=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=E.stencil?Sr:gr,Ee=E.stencil?Do:As);let Ke={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:o};v=this.getBinding(),b=v.createProjectionLayer(Ke),s.updateRenderState({layers:[b]}),e.setPixelRatio(1),e.setSize(b.textureWidth,b.textureHeight,!1),P=new Mi(b.textureWidth,b.textureHeight,{format:Es,type:Si,depthTexture:new Ts(b.textureWidth,b.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}else{let Se={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),P=new Mi(x.framebufferWidth,x.framebufferHeight,{format:Es,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(d),p=null,a=await s.requestReferenceSpace(h),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function Me(re){for(let Le=0;Le<re.removed.length;Le++){let Se=re.removed[Le],Ee=z.indexOf(Se);Ee>=0&&(z[Ee]=null,F[Ee].disconnect(Se))}for(let Le=0;Le<re.added.length;Le++){let Se=re.added[Le],Ee=z.indexOf(Se);if(Ee===-1){for(let Ke=0;Ke<F.length;Ke++)if(Ke>=z.length){z.push(Se),Ee=Ke;break}else if(z[Ke]===null){z[Ke]=Se,Ee=Ke;break}if(Ee===-1)break}let De=F[Ee];De&&De.connect(Se)}}function ae(re,Le){Le===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Le.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Le=re.near,Se=re.far;w.texture!==null&&(w.depthNear>0&&(Le=w.depthNear),w.depthFar>0&&(Se=w.depthFar)),de.near=J.near=W.near=Le,de.far=J.far=W.far=Se,(q!==de.near||ie!==de.far)&&(s.updateRenderState({depthNear:de.near,depthFar:de.far}),q=de.near,ie=de.far),de.layers.mask=re.layers.mask|6,W.layers.mask=de.layers.mask&-5,J.layers.mask=de.layers.mask&-3;let Ee=re.parent,De=de.cameras;ae(de,Ee);for(let Ke=0;Ke<De.length;Ke++)ae(De[Ke],Ee);de.projectionMatrix.copy(W.projectionMatrix),de.projectionMatrixInverse.copy(W.projectionMatrixInverse),X===null&&re.isPerspectiveCamera&&(X={camera:re,fov:re.fov,zoom:re.zoom}),oe(re,de,Ee)};function oe(re,Le,Se){Se===null?re.matrix.copy(Le.matrixWorld):(re.matrix.copy(Se.matrixWorld),re.matrix.invert(),re.matrix.multiply(Le.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Le.projectionMatrix),re.projectionMatrixInverse.copy(Le.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Va*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return de},this.getFoveation=function(){if(!(b===null&&x===null))return d},this.setFoveation=function(re){d=re,b!==null&&(b.fixedFoveation=re),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=re)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(de)},this.getCameraTexture=function(re){return y[re]};let ee=null;function Re(re,Le){if(_=Le.getViewerPose(p||a),m=Le,_!==null){let Se=_.views;x!==null&&(e.setRenderTargetFramebuffer(P,x.framebuffer),e.setRenderTarget(P));let Ee=!1;Se.length!==de.cameras.length&&(de.cameras.length=0,Ee=!0);for(let je=0;je<Se.length;je++){let vt=Se[je],zt=null;if(x!==null)zt=x.getViewport(vt);else{let pt=v.getViewSubImage(b,vt);zt=pt.viewport,je===0&&(e.setRenderTargetTextures(P,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(P))}let rt=ne[je];rt===void 0&&(rt=new Di,rt.layers.enable(je),rt.viewport=new an,ne[je]=rt),rt.matrix.fromArray(vt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(vt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(zt.x,zt.y,zt.width,zt.height),je===0&&(de.matrix.copy(rt.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale)),Ee===!0&&de.cameras.push(rt)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){v=n.getBinding();let je=v.getDepthInformation(Se[0]);je&&je.isValid&&je.texture&&w.init(je,s.renderState)}if(De&&De.includes("camera-access")&&C){e.state.unbindTexture(),v=n.getBinding();for(let je=0;je<Se.length;je++){let vt=Se[je].camera;if(vt){let zt=y[vt];zt||(zt=new Tc,y[vt]=zt);let rt=v.getCameraImage(vt);zt.sourceTexture=rt}}}}for(let Se=0;Se<F.length;Se++){let Ee=z[Se],De=F[Se];Ee!==null&&De!==void 0&&De.update(Ee,Le,p||a)}ee&&ee(re,Le),Le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Le}),m=null}let pe=new vx;pe.setAnimationLoop(Re),this.setAnimationLoop=function(re){ee=re},this.dispose=function(){}}},f3=new Ft,Rx=new Mt;Rx.set(-1,0,0,0,1,0,0,0,1);function d3(i,e){function t(w,y){w.matrixAutoUpdate===!0&&w.updateMatrix(),y.value.copy(w.matrix)}function n(w,y){y.color.getRGB(w.fogColor.value,_m(i)),y.isFog?(w.fogNear.value=y.near,w.fogFar.value=y.far):y.isFogExp2&&(w.fogDensity.value=y.density)}function s(w,y,E,I,P){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?o(w,y):y.isMeshLambertMaterial?(o(w,y),y.envMap&&(w.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(o(w,y),v(w,y)):y.isMeshPhongMaterial?(o(w,y),_(w,y),y.envMap&&(w.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(o(w,y),b(w,y),y.isMeshPhysicalMaterial&&x(w,y,P)):y.isMeshMatcapMaterial?(o(w,y),m(w,y)):y.isMeshDepthMaterial?o(w,y):y.isMeshDistanceMaterial?(o(w,y),C(w,y)):y.isMeshNormalMaterial?o(w,y):y.isLineBasicMaterial?(a(w,y),y.isLineDashedMaterial&&h(w,y)):y.isPointsMaterial?d(w,y,E,I):y.isSpriteMaterial?p(w,y):y.isShadowMaterial?(w.color.value.copy(y.color),w.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function o(w,y){w.opacity.value=y.opacity,y.color&&w.diffuse.value.copy(y.color),y.emissive&&w.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(w.map.value=y.map,t(y.map,w.mapTransform)),y.alphaMap&&(w.alphaMap.value=y.alphaMap,t(y.alphaMap,w.alphaMapTransform)),y.bumpMap&&(w.bumpMap.value=y.bumpMap,t(y.bumpMap,w.bumpMapTransform),w.bumpScale.value=y.bumpScale,y.side===Pi&&(w.bumpScale.value*=-1)),y.normalMap&&(w.normalMap.value=y.normalMap,t(y.normalMap,w.normalMapTransform),w.normalScale.value.copy(y.normalScale),y.side===Pi&&w.normalScale.value.negate()),y.displacementMap&&(w.displacementMap.value=y.displacementMap,t(y.displacementMap,w.displacementMapTransform),w.displacementScale.value=y.displacementScale,w.displacementBias.value=y.displacementBias),y.emissiveMap&&(w.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,w.emissiveMapTransform)),y.specularMap&&(w.specularMap.value=y.specularMap,t(y.specularMap,w.specularMapTransform)),y.alphaTest>0&&(w.alphaTest.value=y.alphaTest);let E=e.get(y),I=E.envMap,P=E.envMapRotation;I&&(w.envMap.value=I,w.envMapRotation.value.setFromMatrix4(f3.makeRotationFromEuler(P)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&w.envMapRotation.value.premultiply(Rx),w.reflectivity.value=y.reflectivity,w.ior.value=y.ior,w.refractionRatio.value=y.refractionRatio),y.lightMap&&(w.lightMap.value=y.lightMap,w.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,w.lightMapTransform)),y.aoMap&&(w.aoMap.value=y.aoMap,w.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,w.aoMapTransform))}function a(w,y){w.diffuse.value.copy(y.color),w.opacity.value=y.opacity,y.map&&(w.map.value=y.map,t(y.map,w.mapTransform))}function h(w,y){w.dashSize.value=y.dashSize,w.totalSize.value=y.dashSize+y.gapSize,w.scale.value=y.scale}function d(w,y,E,I){w.diffuse.value.copy(y.color),w.opacity.value=y.opacity,w.size.value=y.size*E,w.scale.value=I*.5,y.map&&(w.map.value=y.map,t(y.map,w.uvTransform)),y.alphaMap&&(w.alphaMap.value=y.alphaMap,t(y.alphaMap,w.alphaMapTransform)),y.alphaTest>0&&(w.alphaTest.value=y.alphaTest)}function p(w,y){w.diffuse.value.copy(y.color),w.opacity.value=y.opacity,w.rotation.value=y.rotation,y.map&&(w.map.value=y.map,t(y.map,w.mapTransform)),y.alphaMap&&(w.alphaMap.value=y.alphaMap,t(y.alphaMap,w.alphaMapTransform)),y.alphaTest>0&&(w.alphaTest.value=y.alphaTest)}function _(w,y){w.specular.value.copy(y.specular),w.shininess.value=Math.max(y.shininess,1e-4)}function v(w,y){y.gradientMap&&(w.gradientMap.value=y.gradientMap)}function b(w,y){w.metalness.value=y.metalness,y.metalnessMap&&(w.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,w.metalnessMapTransform)),w.roughness.value=y.roughness,y.roughnessMap&&(w.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,w.roughnessMapTransform)),y.envMap&&(w.envMapIntensity.value=y.envMapIntensity)}function x(w,y,E){w.ior.value=y.ior,y.diffuseRoughness>0&&(w.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(w.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,w.diffuseRoughnessMapTransform))),y.sheen>0&&(w.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),w.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(w.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,w.sheenColorMapTransform)),y.sheenRoughnessMap&&(w.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,w.sheenRoughnessMapTransform))),y.clearcoat>0&&(w.clearcoat.value=y.clearcoat,w.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(w.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,w.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(w.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,w.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(w.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,w.clearcoatNormalMapTransform),w.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Pi&&w.clearcoatNormalScale.value.negate())),y.dispersion>0&&(w.dispersion.value=y.dispersion),y.retroreflectivity>0&&(w.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(w.iridescence.value=y.iridescence,w.iridescenceIOR.value=y.iridescenceIOR,w.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,w.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(w.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,w.iridescenceMapTransform)),y.iridescenceThicknessMap&&(w.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,w.iridescenceThicknessMapTransform))),y.transmission>0&&(w.transmission.value=y.transmission,w.transmissionSamplerMap.value=E.texture,w.transmissionSamplerSize.value.set(E.width,E.height),y.transmissionMap&&(w.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,w.transmissionMapTransform)),w.thickness.value=y.thickness,y.thicknessMap&&(w.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,w.thicknessMapTransform)),w.attenuationDistance.value=y.attenuationDistance,w.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(w.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(w.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,w.anisotropyMapTransform))),w.specularIntensity.value=y.specularIntensity,w.specularColor.value.copy(y.specularColor),y.specularColorMap&&(w.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,w.specularColorMapTransform)),y.specularIntensityMap&&(w.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,w.specularIntensityMapTransform))}function m(w,y){y.matcap&&(w.matcap.value=y.matcap)}function C(w,y){let E=e.get(y).light;w.referencePosition.value.setFromMatrixPosition(E.matrixWorld),w.nearDistance.value=E.shadow.camera.near,w.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p3(i,e,t,n){let s={},o={};function a(E,I){let P=I.program;n.uniformBlockBinding(E,P,s[E.id])}function h(E,I){let P=s[E.id];P===void 0&&(m(E),P=d(E),s[E.id]=P,E.addEventListener("dispose",w));let F=I.program;n.updateUBOMapping(E,F);let z=e.render.frame;o[E.id]!==z&&(p(E),o[E.id]=z)}function d(E){let I=i.createBuffer(),P=E.__size,F=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,P,F),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function p(E){let I=s[E.id],P=E.uniforms,F=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let z=0,A=P.length;z<A;z++){let L=P[z];if(Array.isArray(L))for(let X=0,W=L.length;X<W;X++)_(L[X],z,X,F);else _(L,z,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(E,I,P,F){if(b(E,I,P,F)===!0){let z=E.__offset,A=E.value;if(Array.isArray(A)){let L=0;for(let X=0;X<A.length;X++){let W=A[X],J=C(W,!0);v(W,E.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else v(A,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,z,E.__data)}}function v(E,I,P){typeof E=="number"||typeof E=="boolean"?I[P]=E:E.isMatrix3?(I[P]=E.elements[0],I[P+1]=E.elements[1],I[P+2]=E.elements[2],I[P+3]=0,I[P+4]=E.elements[3],I[P+5]=E.elements[4],I[P+6]=E.elements[5],I[P+7]=0,I[P+8]=E.elements[6],I[P+9]=E.elements[7],I[P+10]=E.elements[8],I[P+11]=0):ArrayBuffer.isView(E)?I.set(E.subarray(0,I.length-P),P):E.toArray(I,P)}function b(E,I,P,F){let z=E.value,A=I+"_"+P;if(Array.isArray(z)){F[A]===void 0&&(F[A]=[]);let L=F[A],X=!1;for(let W=0;W<z.length;W++)x(z[W],L,W)===!0&&(X=!0);return X}return x(z,F,A)}function x(E,I,P){if(I[P]===void 0)return typeof E=="number"||typeof E=="boolean"?I[P]=E:ArrayBuffer.isView(E)?I[P]=E.slice():I[P]=E.clone(),!0;{let F=I[P];if(typeof E=="number"||typeof E=="boolean"){if(F!==E)return I[P]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(F.equals(E)===!1)return F.copy(E),!0}}return!1}function m(E){let I=E.uniforms,P=0,F=16;for(let A=0,L=I.length;A<L;A++){let X=Array.isArray(I[A])?I[A]:[I[A]];for(let W=0,J=X.length;W<J;W++){let ne=X[W],de=Array.isArray(ne.value)?ne.value:[ne.value],q=Array.isArray(I[A])||Array.isArray(ne.value),ie=P;for(let se=0,Me=de.length;se<Me;se++){let ae=de[se],oe=C(ae,q),ee=P%F,Re=ee%oe.boundary,pe=ee+Re;P+=Re,pe!==0&&F-pe<oe.storage&&(P+=F-pe),se===0&&(ie=P),P+=oe.storage}let ue=ne.type==="int"?Int32Array:ne.type==="uint"?Uint32Array:Float32Array;ne.__data=new ue((P-ie)/Float32Array.BYTES_PER_ELEMENT),ne.__offset=ie}}let z=P%F;return z>0&&(P+=F-z),E.__size=P,E.__cache={},this}function C(E,I){let P={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(P.boundary=4,P.storage=4):E.isVector2?(P.boundary=8,P.storage=8):E.isVector3||E.isColor?(P.boundary=16,P.storage=12):E.isVector4?(P.boundary=16,P.storage=16):E.isMatrix3?(P.boundary=16,P.storage=48):E.isMatrix4?(P.boundary=16,P.storage=64):E.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(P.boundary=16,P.storage=E.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",E),I===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function w(E){let I=E.target;I.removeEventListener("dispose",w),i.deleteBuffer(s[I.id]),delete s[I.id],delete o[I.id]}function y(){for(let E in s)i.deleteBuffer(s[E]);s={},o={}}return{bind:a,update:h,dispose:y}}var m3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ks=null;function g3(){return Ks===null&&(Ks=new Gr(m3,16,16,$r,Yi),Ks.name="DFG_LUT",Ks.minFilter=ti,Ks.magFilter=ti,Ks.wrapS=Ws,Ks.wrapT=Ws,Ks.generateMipmaps=!1,Ks.needsUpdate=!0),Ks}var Vf=class{constructor(e={}){let{canvas:t=H1(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:h=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:b=!1,outputBufferType:x=Si}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let C=x,w=new Set([af,of,rf]),y=new Set([Si,As,ol,Do,nf,sf]),E=new Uint32Array(4),I=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[]},F=null,z=null,A=[],L=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Js,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let W=this,J=!1,ne=null,de=null,q=null,ie=null;this._outputColorSpace=Vi;let ue=0,se=0,Me=null,ae=-1,oe=null,ee=new an,Re=new an,pe=null,re=new Je(0),Le=0,Se=t.width,Ee=t.height,De=1,Ke=null,_t=null,je=new an(0,0,Se,Ee),vt=new an(0,0,Se,Ee),zt=!1,rt=new Vr,pt=new Nh,Tt=!1,Pt=!1,It=new Ft,Sn=new Z,Ut=new an,bn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dn=!1;function Ct(){return Me===null?De:1}let te=n;function ni(U,$){return t.getContext(U,$)}let Zt,Wt,Xe,In,lt,mt,V,D,le,Ue,Ae,Ge,Be,ve,we,Ve,Y,Te,ye,ke,Ie,He,tt;try{let U={alpha:!0,depth:s,stencil:o,antialias:h,premultipliedAlpha:d,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",qe,!1),te===null){let $="webgl2";if(te=ni($,U),te===null)throw ni($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(U){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),yt("WebGLRenderer: "+U.message),U}function xt(){Zt=new ES(te),Zt.init(),Ie=new c3(te,Zt),Wt=new gS(te,Zt,e,Ie),Xe=new a3(te,Zt),Wt.reversedDepthBuffer&&b&&Xe.buffers.depth.setReversed(!0),de=te.createFramebuffer(),q=te.createFramebuffer(),ie=te.createFramebuffer(),In=new PS(te),lt=new Yb,mt=new l3(te,Zt,Xe,lt,Wt,Ie,In),V=new AS(W),D=new Ly(te),He=new pS(te,D),le=new CS(te,D,In,He),Ue=new LS(te,le,D,He,In),Te=new IS(te,Wt,mt),we=new xS(lt),Ae=new qb(W,V,Zt,Wt,He,we),Ge=new d3(W,lt),Be=new Jb,ve=new t3(Zt),Y=new dS(W,V,Xe,Ue,m,d),Ve=new o3(W,Ue,Wt),tt=new p3(te,In,Wt,Xe),ye=new mS(te,Zt,In),ke=new RS(te,Zt,In),In.programs=Ae.programs,W.capabilities=Wt,W.extensions=Zt,W.properties=lt,W.renderLists=Be,W.shadowMap=Ve,W.state=Xe,W.info=In}C!==Si&&(X=new NS(C,t.width,t.height,h,s,o));let Oe=new Im(W,te);this.xr=Oe,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let U=Zt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Zt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(U){U!==void 0&&(De=U,this.setSize(Se,Ee,!1))},this.getSize=function(U){return U.set(Se,Ee)},this.setSize=function(U,$,ge=!0){if(Oe.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=U,Ee=$,t.width=Math.floor(U*De),t.height=Math.floor($*De),ge===!0&&(t.style.width=U+"px",t.style.height=$+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,U,$)},this.getDrawingBufferSize=function(U){return U.set(Se*De,Ee*De).floor()},this.setDrawingBufferSize=function(U,$,ge){Se=U,Ee=$,De=ge,t.width=Math.floor(U*ge),t.height=Math.floor($*ge),this.setViewport(0,0,U,$)},this.setEffects=function(U){if(C===Si){yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let $=0;$<U.length;$++)if(U[$].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(ee)},this.getViewport=function(U){return U.copy(je)},this.setViewport=function(U,$,ge,ce){U.isVector4?je.set(U.x,U.y,U.z,U.w):je.set(U,$,ge,ce),Xe.viewport(ee.copy(je).multiplyScalar(Ct()).round())},this.getScissor=function(U){return U.copy(vt)},this.setScissor=function(U,$,ge,ce){U.isVector4?vt.set(U.x,U.y,U.z,U.w):vt.set(U,$,ge,ce),Xe.scissor(Re.copy(vt).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(U){Xe.setScissorTest(zt=U)},this.setOpaqueSort=function(U){Ke=U},this.setTransparentSort=function(U){_t=U},this.getClearColor=function(U){return U.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(U=!0,$=!0,ge=!0){let ce=0;if(U){let he=!1;if(Me!==null){let We=Me.texture.format;he=w.has(We)}if(he){let We=Me.texture.type,me=y.has(We),ze=Y.getClearColor(),Ye=Y.getClearAlpha(),nt=ze.r,bt=ze.g,Dt=ze.b;me?(E[0]=nt,E[1]=bt,E[2]=Dt,E[3]=Ye,te.clearBufferuiv(te.COLOR,0,E)):(I[0]=nt,I[1]=bt,I[2]=Dt,I[3]=Ye,te.clearBufferiv(te.COLOR,0,I))}else ce|=te.COLOR_BUFFER_BIT}$&&(ce|=te.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(ce|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&te.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),ne=U},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),Y.dispose(),Be.dispose(),ve.dispose(),mt.dispose(),lt.dispose(),V.dispose(),Ue.dispose(),le.dispose(),He.dispose(),tt.dispose(),Ae.dispose(),Oe.dispose(),Oe.removeEventListener("sessionstart",Wn),Oe.removeEventListener("sessionend",Qs),fi.stop()};function at(U){U.preventDefault(),mc("WebGLRenderer: Context Lost."),J=!0}function gt(){mc("WebGLRenderer: Context Restored."),J=!1;let U=In.autoReset,$=Ve.enabled,ge=Ve.autoUpdate,ce=Ve.needsUpdate,he=Ve.type;xt(),In.autoReset=U,Ve.enabled=$,Ve.autoUpdate=ge,Ve.needsUpdate=ce,Ve.type=he}function qe(U){yt("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Xt(U){let $=U.target;$.removeEventListener("dispose",Xt),Ln($)}function Ln(U){hi(U),lt.remove(U)}function hi(U){let $=lt.get(U).programs;$!==void 0&&($.forEach(function(ge){Ae.releaseProgram(ge)}),U.isShaderMaterial&&Ae.releaseShaderCache(U))}this.renderBufferDirect=function(U,$,ge,ce,he,We){$===null&&($=bn);let me=he.isMesh&&he.matrixWorld.determinantAffine()<0,ze=gl(U,$,ge,ce,he);Xe.setMaterial(ce,me);let Ye=ge.index,nt=1;if(ce.wireframe===!0){if(Ye=le.getWireframeAttribute(ge),Ye===void 0)return;nt=2}let bt=ge.drawRange,Dt=ge.attributes.position,Qe=bt.start*nt,Nt=(bt.start+bt.count)*nt;We!==null&&(Qe=Math.max(Qe,We.start*nt),Nt=Math.min(Nt,(We.start+We.count)*nt)),Ye!==null?(Qe=Math.max(Qe,0),Nt=Math.min(Nt,Ye.count)):Dt!=null&&(Qe=Math.max(Qe,0),Nt=Math.min(Nt,Dt.count));let Dn=Nt-Qe;if(Dn<0||Dn===1/0)return;He.setup(he,ce,ze,ge,Ye);let Qt,en=ye;if(Ye!==null&&(Qt=D.get(Ye),en=ke,en.setIndex(Qt)),he.isMesh)ce.wireframe===!0?(Xe.setLineWidth(ce.wireframeLinewidth*Ct()),en.setMode(te.LINES)):en.setMode(te.TRIANGLES);else if(he.isLine){let $n=ce.linewidth;$n===void 0&&($n=1),Xe.setLineWidth($n*Ct()),he.isLineSegments?en.setMode(te.LINES):he.isLineLoop?en.setMode(te.LINE_LOOP):en.setMode(te.LINE_STRIP)}else he.isPoints?en.setMode(te.POINTS):he.isSprite&&en.setMode(te.TRIANGLES);if(he.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))en.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let $n=he._multiDrawStarts,et=he._multiDrawCounts,jn=he._multiDrawCount,Gt=Ye?D.get(Ye).bytesPerElement:1,tr=lt.get(ce).currentProgram.getUniforms();for(let Nn=0;Nn<jn;Nn++)tr.setValue(te,"_gl_DrawID",Nn),en.render($n[Nn]/Gt,et[Nn])}else if(he.isInstancedMesh)en.renderInstances(Qe,Dn,he.count);else if(ge.isInstancedBufferGeometry){let $n=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,et=Math.min(ge.instanceCount,$n);en.renderInstances(Qe,Dn,et)}else en.render(Qe,Dn)};function pl(U,$,ge,ce){ne!==null&&U.isNodeMaterial&&ne.setObject(ce,U),Tt===!0&&we.setState(U,ge,!1),U.transparent===!0&&U.side===Rn&&U.forceSinglePass===!1?(U.side=Pi,U.needsUpdate=!0,Er(U,$,ce),U.side=Kr,U.needsUpdate=!0,Er(U,$,ce),U.side=Rn):Er(U,$,ce)}this.compile=function(U,$,ge=null){ge===null&&(ge=U),ne!==null&&ne.renderStart(U,$,ge),z=ve.get(ge),z.init($),L.push(z),ge.traverseVisible(function(he){he.isLight&&he.layers.test($.layers)&&(z.pushLight(he),he.castShadow&&z.pushShadow(he))}),U!==ge&&U.traverseVisible(function(he){he.isLight&&he.layers.test($.layers)&&(z.pushLight(he),he.castShadow&&z.pushShadow(he))}),z.setupLights(),ne!==null&&ne.updateLights(z.state.lightsArray),Pt=this.localClippingEnabled,Tt=we.init(this.clippingPlanes,Pt),Tt===!0&&we.setGlobalState(this.clippingPlanes,$),ne!==null&&Ve.render(z.state.shadowsArray,ge,$);let ce=new Set;return U.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let We=he.material;if(We)if(Array.isArray(We))for(let me=0;me<We.length;me++){let ze=We[me];pl(ze,ge,$,he),ce.add(ze)}else pl(We,ge,$,he),ce.add(We)}),z=L.pop(),ne!==null&&ne.renderEnd(),ce},this.compileAsync=function(U,$,ge=null){let ce=this.compile(U,$,ge);return new Promise(he=>{function We(){if(ce.forEach(function(me){let Ye=lt.get(me).currentProgram;(Ye===void 0||Ye.isReady())&&ce.delete(me)}),ce.size===0){he(U);return}setTimeout(We,10)}Zt.get("KHR_parallel_shader_compile")!==null?We():setTimeout(We,10)})};let on=null;function Jc(U){on&&on(U)}function Wn(){fi.stop()}function Qs(){fi.start()}let fi=new vx;fi.setAnimationLoop(Jc),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(U){on=U,Oe.setAnimationLoop(U),U===null?fi.stop():fi.start()},Oe.addEventListener("sessionstart",Wn),Oe.addEventListener("sessionend",Qs),this.render=function(U,$){if($!==void 0&&$.isCamera!==!0){yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;ne!==null&&ne.renderStart(U,$);let ge=Oe.enabled===!0&&Oe.isPresenting===!0,ce=X!==null&&(Me===null||ge)&&X.begin(W,Me);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Oe.enabled===!0&&Oe.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Oe.cameraAutoUpdate===!0&&Oe.updateCamera($),$=Oe.getCamera()),U.isScene===!0&&U.onBeforeRender(W,U,$,Me),z=ve.get(U,L.length),z.init($),z.state.textureUnits=mt.getTextureUnits(),L.push(z),It.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?pt.setFromArrayCamera($):rt.setFromProjectionMatrix(It,is,$.reversedDepth),Pt=this.localClippingEnabled,Tt=we.init(this.clippingPlanes,Pt),F=Be.get(U,A.length),F.init(),A.push(F),this.info.render.frame++,Oe.enabled===!0&&Oe.isPresenting===!0){let me=W.xr.getDepthSensingMesh();me!==null&&eo(me,$,-1/0,W.sortObjects)}eo(U,$,0,W.sortObjects),F.finish(),ne!==null&&ne.updateLights(z.state.lightsArray),W.sortObjects===!0&&F.sort(Ke,_t),dn=Oe.enabled===!1||Oe.isPresenting===!1||Oe.hasDepthSensing()===!1,dn&&Y.addToRenderList(F,U),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&we.beginShadows();let he=z.state.shadowsArray;if(Ve.render(he,U,$),Tt===!0&&we.endShadows(),(ce&&X.hasRenderPass())===!1){let me=F.opaque,ze=F.transmissive;if(z.setupLights(),$.isArrayCamera){let Ye=$.cameras;if(ze.length>0)for(let nt=0,bt=Ye.length;nt<bt;nt++){let Dt=Ye[nt];Ar(me,ze,U,Dt)}dn&&Y.render(U);for(let nt=0,bt=Ye.length;nt<bt;nt++){let Dt=Ye[nt];er(F,U,Dt,Dt.viewport)}}else ze.length>0&&Ar(me,ze,U,$),dn&&Y.render(U),er(F,U,$)}Me!==null&&se===0&&(mt.updateMultisampleRenderTarget(Me),mt.updateRenderTargetMipmap(Me)),ce&&X.end(W),U.isScene===!0&&U.onAfterRender(W,U,$),He.resetDefaultState(),ae=-1,oe=null,L.pop(),L.length>0?(z=L[L.length-1],mt.setTextureUnits(z.state.textureUnits),Tt===!0&&we.setGlobalState(W.clippingPlanes,z.state.camera)):z=null,A.pop(),A.length>0?F=A[A.length-1]:F=null,ne!==null&&ne.renderEnd()};function eo(U,$,ge,ce){if(U.visible===!1)return;if(U.layers.test($.layers)){if(U.isGroup)ge=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update($);else if(U.isLight)z.pushLight(U),U.castShadow&&z.pushShadow(U);else if(U.isSprite){let me=$.isArrayCamera?pt:rt;if(!U.frustumCulled||U.intersectsFrustum(me)){ce&&Ut.setFromMatrixPosition(U.matrixWorld).applyMatrix4(It);let ze=Ue.update(U),Ye=U.material;Ye.visible&&F.push(U,ze,Ye,ge,Ut.z,null,$)}}else if(U.isMesh||U.isLine||U.isPoints){let me=$.isArrayCamera?pt:rt;if(!U.frustumCulled||U.intersectsFrustum(me)){let ze=Ue.update(U),Ye=U.material;if(ce&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Ut.copy(U.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ut.copy(ze.boundingSphere.center)),Ut.applyMatrix4(U.matrixWorld).applyMatrix4(It)),Array.isArray(Ye)){let nt=ze.groups;for(let bt=0,Dt=nt.length;bt<Dt;bt++){let Qe=nt[bt],Nt=Ye[Qe.materialIndex];Nt&&Nt.visible&&F.push(U,ze,Nt,ge,Ut.z,Qe,$)}}else Ye.visible&&F.push(U,ze,Ye,ge,Ut.z,null,$)}}}let We=U.children;for(let me=0,ze=We.length;me<ze;me++)eo(We[me],$,ge,ce)}function er(U,$,ge,ce){let{opaque:he,transmissive:We,transparent:me}=U;z.setupLightsView(ge),Tt===!0&&we.setGlobalState(W.clippingPlanes,ge),ce&&Xe.viewport(ee.copy(ce)),he.length>0&&wn(he,$,ge),We.length>0&&wn(We,$,ge),me.length>0&&wn(me,$,ge),Xe.buffers.depth.setTest(!0),Xe.buffers.depth.setMask(!0),Xe.buffers.color.setMask(!0),Xe.setPolygonOffset(!1)}function Ar(U,$,ge,ce){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(z.state.transmissionRenderTarget[ce.id]===void 0){let Qe=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");z.state.transmissionRenderTarget[ce.id]=new Mi(1,1,{generateMipmaps:!0,type:Qe?Yi:Si,minFilter:Mr,samples:Math.max(4,Wt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Bt.workingColorSpace})}let We=z.state.transmissionRenderTarget[ce.id],me=ce.viewport||ee;We.setSize(me.z*W.transmissionResolutionScale,me.w*W.transmissionResolutionScale);let ze=W.getRenderTarget(),Ye=W.getActiveCubeFace(),nt=W.getActiveMipmapLevel();W.setRenderTarget(We),W.getClearColor(re),Le=W.getClearAlpha(),Le<1&&W.setClearColor(16777215,.5),W.clear(),dn&&Y.render(ge);let bt=W.toneMapping;W.toneMapping=Js;let Dt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),z.setupLightsView(ce),Tt===!0&&we.setGlobalState(W.clippingPlanes,ce),wn(U,ge,ce),mt.updateMultisampleRenderTarget(We),mt.updateRenderTargetMipmap(We),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Nt=0,Dn=$.length;Nt<Dn;Nt++){let Qt=$[Nt],{object:en,geometry:$n,material:et,group:jn}=Qt;if(et.side===Rn&&en.layers.test(ce.layers)){let Gt=et.side;et.side=Pi,et.needsUpdate=!0,Go(en,ge,ce,$n,et,jn),et.side=Gt,et.needsUpdate=!0,Qe=!0}}Qe===!0&&(mt.updateMultisampleRenderTarget(We),mt.updateRenderTargetMipmap(We))}W.setRenderTarget(ze,Ye,nt),W.setClearColor(re,Le),Dt!==void 0&&(ce.viewport=Dt),W.toneMapping=bt}function wn(U,$,ge){let ce=$.isScene===!0?$.overrideMaterial:null;for(let he=0,We=U.length;he<We;he++){let me=U[he],{object:ze,geometry:Ye,group:nt}=me,bt=me.material;bt.allowOverride===!0&&ce!==null&&(bt=ce),ze.layers.test(ge.layers)&&Go(ze,$,ge,Ye,bt,nt)}}function Go(U,$,ge,ce,he,We){ne!==null&&he.isNodeMaterial&&ne.setObject(U,he),U.onBeforeRender(W,$,ge,ce,he,We),U.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),he.onBeforeRender(W,$,ge,ce,U,We),he.transparent===!0&&he.side===Rn&&he.forceSinglePass===!1?(he.side=Pi,he.needsUpdate=!0,W.renderBufferDirect(ge,$,ce,he,U,We),he.side=Kr,he.needsUpdate=!0,W.renderBufferDirect(ge,$,ce,he,U,We),he.side=Rn):W.renderBufferDirect(ge,$,ce,he,U,We),U.onAfterRender(W,$,ge,ce,he,We)}function Vo(U){let $=0;for(let ge of U)ge.texture!==null&&$++;return $}function Er(U,$,ge){$.isScene!==!0&&($=bn);let ce=lt.get(U),he=z.state.lights,We=z.state.shadowsArray,me=he.state.version,ze=Ae.getParameters(U,he.state,We,$,ge,z.state.lightProbeGridArray),Ye=Ae.getProgramCacheKey(ze),nt=ce.programs;ce.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?$.environment:null,ce.fog=$.fog;let bt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;ce.envMap=V.get(U.envMap||ce.environment,bt),ce.envMapRotation=ce.environment!==null&&U.envMap===null?$.environmentRotation:U.envMapRotation,nt===void 0&&(U.addEventListener("dispose",Xt),nt=new Map,ce.programs=nt,ce.programVariants=new Map);let Dt=nt.get(Ye);if(Dt!==void 0){if(ce.currentProgram===Dt&&ce.lightsStateVersion===me)return Ho(U,ze),Dt}else ze.uniforms=Ae.getUniforms(U),ne!==null&&U.isNodeMaterial&&ne.build(U,ge,ze),U.onBeforeCompile(ze,W),Dt=Ae.acquireProgram(ze,Ye),nt.set(Ye,Dt),ce.uniforms=ze.uniforms;let Qe=ce.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Qe.clippingPlanes=we.uniform),Ho(U,ze),ce.needsLights=jf(U),ce.lightsStateVersion=me,ce.needsLights&&(Qe.ambientLightColor.value=he.state.ambient,Qe.lightProbe.value=he.state.probe,Qe.sunLights.value=he.state.sun,Qe.sunLightShadows.value=he.state.sunShadow,Qe.directionalLights.value=he.state.directional,Qe.directionalLightShadows.value=he.state.directionalShadow,Qe.spotLights.value=he.state.spot,Qe.spotLightShadows.value=he.state.spotShadow,Qe.rectAreaLights.value=he.state.rectArea,Qe.ltc_1.value=he.state.rectAreaLTC1,Qe.ltc_2.value=he.state.rectAreaLTC2,Qe.pointLights.value=he.state.point,Qe.pointLightShadows.value=he.state.pointShadow,Qe.hemisphereLights.value=he.state.hemi,Qe.sunShadowMatrix.value=he.state.sunShadowMatrix,Qe.sunShadowCascade.value=he.state.sunShadowCascade,Qe.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Qe.spotLightMatrix.value=he.state.spotLightMatrix,Qe.spotLightMap.value=he.state.spotLightMap,Qe.pointShadowMatrix.value=he.state.pointShadowMatrix),ce.numLightProbeGrids=Vo(z.state.lightProbeGridArray),ce.currentProgram=Dt,ce.uniformsList=null,Dt}function Kc(U,$,ge,ce,he){let We=lt.get(U),me=We.currentProgram.id+","+ce+","+he,ze=We.programVariants.get(me);return ze===void 0?(ze=Er(U,$,ge),We.programVariants.set(me,ze)):(We.currentProgram=ze,We.uniformsList=null,We.outputColorSpace=ce,We.toneMapping=he),ze}function ml(U){if(U.uniformsList===null){let $=U.currentProgram.getUniforms();U.uniformsList=ll.seqWithValue($.seq,U.uniforms)}return U.uniformsList}function Ho(U,$){let ge=lt.get(U);ge.outputColorSpace=$.outputColorSpace,ge.batching=$.batching,ge.batchingColor=$.batchingColor,ge.instancing=$.instancing,ge.instancingColor=$.instancingColor,ge.instancingMorph=$.instancingMorph,ge.skinning=$.skinning,ge.morphTargets=$.morphTargets,ge.morphNormals=$.morphNormals,ge.morphColors=$.morphColors,ge.morphTargetsCount=$.morphTargetsCount,ge.numClippingPlanes=$.numClippingPlanes,ge.numIntersection=$.numClipIntersection,ge.vertexAlphas=$.vertexAlphas,ge.vertexTangents=$.vertexTangents,ge.toneMapping=$.toneMapping}function gl(U,$,ge,ce,he){$.isScene!==!0&&($=bn),mt.resetTextureUnits();let We=$.fog,me=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?$.environment:null,ze=Me===null?W.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Bt.workingColorSpace,Ye=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,nt=V.get(ce.envMap||me,Ye),bt=ce.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,Dt=!!ge.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Qe=!!ge.morphAttributes.position,Nt=!!ge.morphAttributes.normal,Dn=!!ge.morphAttributes.color,Qt=Js;ce.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Qt=W.toneMapping);let en=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,$n=en!==void 0?en.length:0,et=lt.get(ce),jn=z.state.lights;if(Tt===!0&&(Pt===!0||U!==oe)){let ln=U===oe&&ce.id===ae;we.setState(ce,U,ln)}let Gt=!1,tr=!1;ce.version===et.__version?et.needsLights&&et.lightsStateVersion!==jn.state.version||he.isBatchedMesh&&et.batching===!1||!he.isBatchedMesh&&et.batching===!0||he.isBatchedMesh&&et.batchingColor===!0&&he._colorsTexture===null||he.isBatchedMesh&&et.batchingColor===!1&&he._colorsTexture!==null||he.isInstancedMesh&&et.instancing===!1||!he.isInstancedMesh&&et.instancing===!0||he.isSkinnedMesh&&et.skinning===!1||!he.isSkinnedMesh&&et.skinning===!0||he.isInstancedMesh&&et.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&et.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&et.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&et.instancingMorph===!1&&he.morphTexture!==null||et.envMap!==nt||ce.fog===!0&&et.fog!==We||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==we.numPlanes||et.numIntersection!==we.numIntersection)||et.vertexAlphas!==bt||et.vertexTangents!==Dt||et.morphTargets!==Qe||et.morphNormals!==Nt||et.morphColors!==Dn||et.morphTargetsCount!==$n||et.numLightProbeGrids!==Vo(z.state.lightProbeGridArray)?Gt=!0:(et.outputColorSpace!==ze||et.toneMapping!==Qt)&&(tr=!0):(Gt=!0,et.__version=ce.version);let Nn=et.currentProgram;(Gt===!0||tr===!0)&&(Nn=tr===!0?Kc(ce,$,he,ze,Qt):Er(ce,$,he),ne&&ce.isNodeMaterial&&ne.onUpdateProgram(ce,Nn,et));let Cr=!1,Rs=!1,xn=!1,Ot=Nn.getUniforms(),zn=et.uniforms;if(Xe.useProgram(Nn.program)&&(Cr=!0,Rs=!0,xn=!0),ce.id!==ae&&(ae=ce.id,Rs=!0),Cr||oe!==U){Xe.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Ot.setValue(te,"projectionMatrix",U.projectionMatrix),Ot.setValue(te,"viewMatrix",U.matrixWorldInverse);let Un=Ot.map.cameraPosition;Un!==void 0&&Un.setValue(te,Sn.setFromMatrixPosition(U.matrixWorld)),Wt.logarithmicDepthBuffer&&Ot.setValue(te,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Ot.setValue(te,"isOrthographic",U.isOrthographicCamera===!0),oe!==U&&(oe=U,Rs=!0,xn=!0)}if(et.needsLights&&(jn.state.sunShadowMap.length>0&&Ot.setValue(te,"sunShadowMap",jn.state.sunShadowMap,mt),jn.state.directionalShadowMap.length>0&&Ot.setValue(te,"directionalShadowMap",jn.state.directionalShadowMap,mt),jn.state.spotShadowMap.length>0&&Ot.setValue(te,"spotShadowMap",jn.state.spotShadowMap,mt),jn.state.pointShadowMap.length>0&&Ot.setValue(te,"pointShadowMap",jn.state.pointShadowMap,mt)),he.isSkinnedMesh){Ot.setOptional(te,he,"bindMatrix"),Ot.setOptional(te,he,"bindMatrixInverse");let ln=he.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ot.setValue(te,"boneTexture",ln.boneTexture,mt))}he.isBatchedMesh&&(Ot.setOptional(te,he,"batchingTexture"),Ot.setValue(te,"batchingTexture",he._matricesTexture,mt),Ot.setOptional(te,he,"batchingIdTexture"),Ot.setValue(te,"batchingIdTexture",he._indirectTexture,mt),Ot.setOptional(te,he,"batchingColorTexture"),he._colorsTexture!==null&&Ot.setValue(te,"batchingColorTexture",he._colorsTexture,mt));let Ii=ge.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&Te.update(he,ge,Nn),(Rs||et.receiveShadow!==he.receiveShadow)&&(et.receiveShadow=he.receiveShadow,Ot.setValue(te,"receiveShadow",he.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&$.environment!==null&&(zn.envMapIntensity.value=$.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=g3()),Rs){if(Ot.setValue(te,"toneMappingExposure",W.toneMappingExposure),et.needsLights&&Wo(zn,xn),We&&ce.fog===!0&&Ge.refreshFogUniforms(zn,We),Ge.refreshMaterialUniforms(zn,ce,De,Ee,z.state.transmissionRenderTarget[U.id]),et.needsLights&&et.numLightProbeGrids>0){let ln=P,Un=0;for(let Ji of z.state.lightProbeGridArray)Ji.texture!==null&&(ln.textures[Un]=Ji.texture,ln.min[Un]=Ji.boundingBox.min,ln.max[Un]=Ji.boundingBox.max,ln.resolution[Un]=Ji.resolution,Un++);for(let Ji in ln)ln[Ji].length=Un;zn.probesSH.value=ln.textures,zn.probesMin.value=ln.min,zn.probesMax.value=ln.max,zn.probesResolution.value=ln.resolution}ll.upload(te,ml(et),zn,mt)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(ll.upload(te,ml(et),zn,mt),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Ot.setValue(te,"center",he.center),Ot.setValue(te,"modelViewMatrix",he.modelViewMatrix),Ot.setValue(te,"normalMatrix",he.normalMatrix),Ot.setValue(te,"modelMatrix",he.matrixWorld),ce.uniformsGroups!==void 0){let ln=ce.uniformsGroups;for(let Un=0,Ji=ln.length;Un<Ji;Un++){let Xo=ln[Un];tt.update(Xo,Nn),tt.bind(Xo,Nn)}}return Nn}function Wo(U,$){U.ambientLightColor.needsUpdate=$,U.lightProbe.needsUpdate=$,U.sunLights.needsUpdate=$,U.sunLightShadows.needsUpdate=$,U.directionalLights.needsUpdate=$,U.directionalLightShadows.needsUpdate=$,U.pointLights.needsUpdate=$,U.pointLightShadows.needsUpdate=$,U.spotLights.needsUpdate=$,U.spotLightShadows.needsUpdate=$,U.rectAreaLights.needsUpdate=$,U.hemisphereLights.needsUpdate=$}function jf(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return Me},this.setRenderTargetTextures=function(U,$,ge){let ce=lt.get(U);ce.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),lt.get(U.texture).__webglTexture=$,lt.get(U.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:ge,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,$){let ge=lt.get(U);ge.__webglFramebuffer=$,ge.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(U,$=0,ge=0){Me=U,ue=$,se=ge;let ce=null,he=!1,We=!1;if(U){let ze=lt.get(U);if(ze.__useDefaultFramebuffer!==void 0){Xe.bindFramebuffer(te.FRAMEBUFFER,ze.__webglFramebuffer),ee.copy(U.viewport),Re.copy(U.scissor),pe=U.scissorTest,Xe.viewport(ee),Xe.scissor(Re),Xe.setScissorTest(pe),ae=-1;return}else if(ze.__webglFramebuffer===void 0)mt.setupRenderTarget(U);else if(ze.__hasExternalTextures)mt.rebindTextures(U,lt.get(U.texture).__webglTexture,lt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let bt=U.depthTexture;if(ze.__boundDepthTexture!==bt){if(bt!==null&&lt.has(bt)&&(U.width!==bt.image.width||U.height!==bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(U)}}let Ye=U.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(We=!0);let nt=lt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(nt[$])?ce=nt[$][ge]:ce=nt[$],he=!0):U.samples>0&&mt.useMultisampledRTT(U)===!1?ce=lt.get(U).__webglMultisampledFramebuffer:Array.isArray(nt)?ce=nt[ge]:ce=nt,ee.copy(U.viewport),Re.copy(U.scissor),pe=U.scissorTest}else ee.copy(je).multiplyScalar(De).floor(),Re.copy(vt).multiplyScalar(De).floor(),pe=zt;if(ge!==0&&(ce=de),Xe.bindFramebuffer(te.FRAMEBUFFER,ce)&&Xe.drawBuffers(U,ce),Xe.viewport(ee),Xe.scissor(Re),Xe.setScissorTest(pe),he){let ze=lt.get(U.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+$,ze.__webglTexture,ge)}else if(We){let ze=$;for(let Ye=0;Ye<U.textures.length;Ye++){let nt=lt.get(U.textures[Ye]);te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0+Ye,nt.__webglTexture,ge,ze)}}else if(U!==null&&ge!==0){let ze=lt.get(U.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,ze.__webglTexture,ge)}ae=-1};function $c(U){let $=lt.get(U);return($.__readFormat!==U.format||$.__readType!==U.type)&&($.__readFormat=U.format,$.__readType=U.type,$.__formatReadable=Wt.textureFormatReadable(U.format),$.__typeReadable=Wt.textureTypeReadable(U.type)),$}this.readRenderTargetPixels=function(U,$,ge,ce,he,We,me,ze=0){if(!(U&&U.isWebGLRenderTarget)){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=lt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&me!==void 0&&(Ye=Ye[me],Array.isArray(Ye)&&(Ye=Ye[0])),Ye){Xe.bindFramebuffer(te.FRAMEBUFFER,Ye);try{let nt=U.textures[ze],bt=nt.format,Dt=nt.type;U.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+ze);let Qe=$c(nt);if(Qe.__formatReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=U.width-ce&&ge>=0&&ge<=U.height-he&&te.readPixels($,ge,ce,he,Ie.convert(bt),Ie.convert(Dt),We)}finally{let nt=Me!==null?lt.get(Me).__webglFramebuffer:null;Xe.bindFramebuffer(te.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(U,$,ge,ce,he,We,me,ze=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=lt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&me!==void 0&&(Ye=Ye[me],Array.isArray(Ye)&&(Ye=Ye[0])),Ye)if($>=0&&$<=U.width-ce&&ge>=0&&ge<=U.height-he){Xe.bindFramebuffer(te.FRAMEBUFFER,Ye);let nt=U.textures[ze],bt=nt.format,Dt=nt.type;U.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+ze);let Qe=$c(nt);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,Nt),te.bufferData(te.PIXEL_PACK_BUFFER,We.byteLength,te.STREAM_READ),te.readPixels($,ge,ce,he,Ie.convert(bt),Ie.convert(Dt),0),te.bindBuffer(te.PIXEL_PACK_BUFFER,null);let Dn=Me!==null?lt.get(Me).__webglFramebuffer:null;Xe.bindFramebuffer(te.FRAMEBUFFER,Dn);let Qt=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await X1(te,Qt,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,Nt),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,We),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),te.deleteBuffer(Nt),te.deleteSync(Qt),We}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,$=null,ge=0){let ce=Math.pow(2,-ge),he=Math.floor(U.image.width*ce),We=Math.floor(U.image.height*ce),me=$!==null?$.x:0,ze=$!==null?$.y:0;mt.setTexture2D(U,0),te.copyTexSubImage2D(te.TEXTURE_2D,ge,0,0,me,ze,he,We),Xe.unbindTexture()},this.copyTextureToTexture=function(U,$,ge=null,ce=null,he=0,We=0){let me,ze,Ye,nt,bt,Dt,Qe,Nt,Dn,Qt=U.isCompressedTexture?U.mipmaps[We]:U.image;if(ge!==null)me=ge.max.x-ge.min.x,ze=ge.max.y-ge.min.y,Ye=ge.isBox3?ge.max.z-ge.min.z:1,nt=ge.min.x,bt=ge.min.y,Dt=ge.isBox3?ge.min.z:0;else{let Ot=Math.pow(2,-he);me=Math.floor(Qt.width*Ot),ze=Math.floor(Qt.height*Ot),U.isDataArrayTexture?Ye=Qt.depth:U.isData3DTexture?Ye=Math.floor(Qt.depth*Ot):Ye=1,nt=0,bt=0,Dt=0}ce!==null?(Qe=ce.x,Nt=ce.y,Dn=ce.z):(Qe=0,Nt=0,Dn=0);let en=Ie.convert($.format),$n=Ie.convert($.type),et;$.isData3DTexture?(mt.setTexture3D($,0),et=te.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(mt.setTexture2DArray($,0),et=te.TEXTURE_2D_ARRAY):(mt.setTexture2D($,0),et=te.TEXTURE_2D),Xe.activeTexture(te.TEXTURE0),Xe.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,$.flipY),Xe.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Xe.pixelStorei(te.UNPACK_ALIGNMENT,$.unpackAlignment);let jn=Xe.getParameter(te.UNPACK_ROW_LENGTH),Gt=Xe.getParameter(te.UNPACK_IMAGE_HEIGHT),tr=Xe.getParameter(te.UNPACK_SKIP_PIXELS),Nn=Xe.getParameter(te.UNPACK_SKIP_ROWS),Cr=Xe.getParameter(te.UNPACK_SKIP_IMAGES);Xe.pixelStorei(te.UNPACK_ROW_LENGTH,Qt.width),Xe.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Qt.height),Xe.pixelStorei(te.UNPACK_SKIP_PIXELS,nt),Xe.pixelStorei(te.UNPACK_SKIP_ROWS,bt),Xe.pixelStorei(te.UNPACK_SKIP_IMAGES,Dt);let Rs=U.isDataArrayTexture||U.isData3DTexture,xn=$.isDataArrayTexture||$.isData3DTexture;if(U.isDepthTexture){let Ot=lt.get(U),zn=lt.get($),Ii=lt.get(Ot.__renderTarget),ln=lt.get(zn.__renderTarget);Xe.bindFramebuffer(te.READ_FRAMEBUFFER,Ii.__webglFramebuffer),Xe.bindFramebuffer(te.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let Un=0;Un<Ye;Un++)Rs&&(te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,lt.get(U).__webglTexture,he,Dt+Un),te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,lt.get($).__webglTexture,We,Dn+Un)),te.blitFramebuffer(nt,bt,nt+me,bt+ze,Qe,Nt,Qe+me,Nt+ze,te.DEPTH_BUFFER_BIT,te.NEAREST);Xe.bindFramebuffer(te.READ_FRAMEBUFFER,null),Xe.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else if(he!==0||U.isRenderTargetTexture||lt.has(U)){let Ot=lt.get(U),zn=lt.get($);Xe.bindFramebuffer(te.READ_FRAMEBUFFER,q),Xe.bindFramebuffer(te.DRAW_FRAMEBUFFER,ie);for(let Ii=0;Ii<Ye;Ii++)Rs?te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Ot.__webglTexture,he,Dt+Ii):te.framebufferTexture2D(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Ot.__webglTexture,he),xn?te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,zn.__webglTexture,We,Dn+Ii):te.framebufferTexture2D(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,zn.__webglTexture,We),he!==0?te.blitFramebuffer(nt,bt,nt+me,bt+ze,Qe,Nt,Qe+me,Nt+ze,te.COLOR_BUFFER_BIT,te.NEAREST):xn?te.copyTexSubImage3D(et,We,Qe,Nt,Dn+Ii,nt,bt,me,ze):te.copyTexSubImage2D(et,We,Qe,Nt,nt,bt,me,ze);Xe.bindFramebuffer(te.READ_FRAMEBUFFER,null),Xe.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else xn?U.isDataTexture||U.isData3DTexture?te.texSubImage3D(et,We,Qe,Nt,Dn,me,ze,Ye,en,$n,Qt.data):$.isCompressedArrayTexture?te.compressedTexSubImage3D(et,We,Qe,Nt,Dn,me,ze,Ye,en,Qt.data):te.texSubImage3D(et,We,Qe,Nt,Dn,me,ze,Ye,en,$n,Qt):U.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,We,Qe,Nt,me,ze,en,$n,Qt.data):U.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,We,Qe,Nt,Qt.width,Qt.height,en,Qt.data):te.texSubImage2D(te.TEXTURE_2D,We,Qe,Nt,me,ze,en,$n,Qt);Xe.pixelStorei(te.UNPACK_ROW_LENGTH,jn),Xe.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Gt),Xe.pixelStorei(te.UNPACK_SKIP_PIXELS,tr),Xe.pixelStorei(te.UNPACK_SKIP_ROWS,Nn),Xe.pixelStorei(te.UNPACK_SKIP_IMAGES,Cr),We===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&te.generateMipmap(et),Xe.unbindTexture()},this.initRenderTarget=function(U){lt.get(U).__webglFramebuffer===void 0&&mt.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?mt.setTextureCube(U,0):U.isData3DTexture?mt.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?mt.setTexture2DArray(U,0):mt.setTexture2D(U,0),Xe.unbindTexture()},this.resetState=function(){ue=0,se=0,Me=null,Xe.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}};var Fo=["\u4E91\u6EAA\u8C37","\u955C\u6E56\u5E73\u539F"],Oo=i=>i?79:39.5;function Bo(i,e){return e?32+.31*i+2.3*Math.sin(i*.11)+.6*Math.sin(i*.24):1.2+3.4*Math.sin(.235*i+.5)+.65*Math.sin(.52*i)}function os(i){return 34+4*Math.cos(i*.079+.6)+2*Math.sin(.21*i)+Math.max(0,-i-11)**2*.037}var Lm=i=>i?18:5,Lx=(i,e=Dm(i))=>(i?["\u955C\u6E56\u8349\u5E90","\u82A6\u6C40\u6C34\u5CB8","\u897F\u91CE\u957F\u98CE","\u5317\u539F\u82B3\u7538","\u5357\u6E56\u665A\u7167"]:["\u6EAA\u7554\u5C0F\u9662","\u4E1C\u5CB8\u6843\u6E90","\u897F\u5CAD\u7AF9\u575E","\u5317\u5C71\u4E91\u9E93","\u5357\u6D66\u6674\u5DDD"]).map((t,n)=>[t,n?e[n].area*Lm(i):0]),x3=[[-16,4,-12,12],[4,36,-12,12],[-36,-16,-12,12],[-28,28,-27,-12],[-28,28,12,27]],Dx=i=>i?[12,0,16,17]:[-12,0,10,12];function _3(i,e,t){let[n,s,o,a]=Dx(t);return[(i-n)/o,(e-s)/a]}function v3(i,e,t){let[n,s]=_3(i,e,t);if(n**12+s**12<=1)return 0;let o=Math.atan2(s,n)+.092*Math.sin(2.5*Math.log(Math.hypot(n,s)));return Math.cos(o)>Math.SQRT1_2?1:Math.cos(o)<-Math.SQRT1_2?2:Math.sin(o)<0?3:4}function Nx(i,e,t,n,s=!1){return i.length===5||i.includes(v3(e,t,n))?!0:s&&!n&&i.some(o=>{let[a,h,d,p]=x3[o];return e>=a&&e<=h&&t>=d&&t<=p})}function Dm(i){let[e,t,n,s]=Dx(i),o=Oo(i);function a(v,b){let x=E=>[Math.cos(v-.092*Math.sin(2.5*Math.log(E)))*E,Math.sin(v-.092*Math.sin(2.5*Math.log(E)))*E];function m(E){let I=0,P=12;for(let F=0;F<20;F++){let z=(I+P)/2,[A,L]=x(z);(E?Math.hypot(e+n*A,t+s*L)>o:A**12+L**12>1)?P=z:I=z}return I}let C=m(!1)*(1-b)+m(!0)*b,[w,y]=x(C);return[e+n*w,t+s*y]}let h=(v,b)=>Array.from({length:100},(x,m)=>a(Math.PI*(v*.5-.25+m/198),b)),d=v=>Array.from({length:72},(b,x)=>a(Math.PI*(v*.5-.25),x/71)),p=[0,1,2,3].map(v=>h(v,0)),_=[p.flat()];for(let v of[0,2,3,1])_.push([...p[v],...d(v+1),...h(v,1).reverse(),...d(v).reverse()]);return _.map((v,b)=>{let x=0;for(let w=0;w<v.length;w++){let[y,E]=v[w],[I,P]=v[(w+1)%v.length];x+=y*P-E*I}let[m,C]=b?a([0,0,Math.PI,1.5*Math.PI,.5*Math.PI][b],.48):[e,t];return{pts:v,x:m,z:C,area:Math.round(Math.abs(x/2))}})}var ul=78e4,Uo=ul*5,hl=Uo*4,Xf=[18,42],Qr=(i,e)=>Math.max(0,i-e)%hl>=3*Uo;function qc(i,e){let t=Math.max(0,i-e);return i-Math.floor(t/hl)*Uo-Math.max(0,t%hl-3*Uo)}function qf(i,e){let t=Math.max(0,i-e),n=t%hl/Uo,s=Math.floor(t/(ul/2)),o=Math.floor(n),a=Math.sin((e%99991+s*1337)*.719)*32768,h=[[40,20,0,10,5,25],[50,15,0,5,10,20],[55,10,0,10,0,25],[40,0,25,10,0,25]][o],d=(a-Math.floor(a))*100,p=s===0?0:h.findIndex(v=>(d-=v)<0),_=(t/ul+3.5/24)%1;return{phase:n,hour:_<10/13?6+_*15.6:(18+(_-10/13)*52)%24,weather:p,day:1+Math.floor(t/ul)%5,next:ul/2-t%(ul/2)}}var Ix=[[0,"\u6EAA\u7554\u8349\u5E90"],[100,"\u7530\u56ED\u5C0F\u7B51"],[300,"\u82B1\u6728\u5C0F\u9662"],[800,"\u5C71\u6C34\u4EBA\u5BB6"],[1800,"\u6843\u6E90\u96C5\u5C45"],[3500,"\u4E91\u6EAA\u522B\u82D1"],[7e3,"\u6843\u6E90\u80DC\u5883"],[15e3,"\u4EBA\u95F4\u4ED9\u5883"]];function Yc(i){let e=[50,40,30,20,20,6,2,7,2,9,0,0,0,6,7,15,18,2,0,2,6,10,0,65,200,8,55,20,4,6,5,16,14,4,65,150,3,18,0,0,0,0,0,4,20,45],t=[],n=[0,0,0,0];for(let[a]of i){let h=t[a]=(t[a]||0)+1,d=[14,15,16,21,27,30,43,44,45].includes(a)?3:[3,4,5,17,19,20,25,28,29,31,32,33].includes(a)?2:[6,7,8,9,13,26,34,36].includes(a)?1:0,p=[6,8,36].includes(a)?12:[3,4,5,9,19,20,25,31,32,33].includes(a)?10:1;n[d]+=(e[a]||0)*(h<=5*p?100:h<=10*p?50:h<=20*p?15:0)}let s=n.map(a=>Math.floor(a/100)),o=s.reduce((a,h)=>a+h,0);return{score:o,points:s,rank:Ix.findLast(([a])=>a<=o)[1],next:Ix.find(([a])=>a>o)}}function Ux({scene:i,reflection:e,box:t,tri:n,shape:s,ball:o,finish:a,halos:h,splash:d}){let{sin:p,cos:_,PI:v,hypot:b}=Math,x=new Mn,m=new Mn;i.add(x),e.add(m),m.scale.y=-1,e.fog=i.fog;let C=6765092,w=13802068,y=16772543,E=(ie,ue,se,Me,ae)=>{n(ie,ue,se,Me),n(ie,Me,ae,ue)};function I(ie,ue,se,Me){let[ae,oe,ee]=ue,Re=se[0]-ae,pe=se[1]-oe,re=se[2]-ee;t(ie,ae+Re/2,oe+pe/2,ee+re/2,b(Re,pe,re)+.01,Me,Me,Math.atan2(pe,b(Re,re)),Math.atan2(-re,Re))}function P(ie){let ue=new Mn,se=(Re,pe,re)=>[Re*3,.05+pe*.46+.41*Re**4,re*(.74+.19*pe)*(1-.94*Re*Re)];for(let Re=0;Re<26;Re++){let pe=Re/13-1,re=(Re+1)/13-1;for(let Le of[-1,1]){for(let Se=-1;Se<4;Se++){let Ee=Se*.25,De=Ee+.25;E([3546905,5451551,8471848,6698785,4400929][Se+1],se(pe,Ee,Le),se(re,Ee,Le),se(re,De,Le),se(pe,De,Le))}I(11497790,se(pe,1,Le),se(re,1,Le),.08),I(14593132,se(pe,.76,Le),se(re,.76,Le),.02)}E(Re%2?10051901:11958344,se(pe,.56,1),se(re,.56,1),se(re,.56,-1),se(pe,.56,-1))}for(let Re of[-2.12,-1.54,-.6,.4,1.4,2.06])t(7880997,Re,.51+.35*(Re/3)**4,0,.25,.11,1.77*(1-(Re/3)**2));if(ie){t(C,.52,2.82,0,.12,5.1,.12);let Re=(pe,re)=>[.99-2.88*pe+.62*re*pe,.93+3.9*re-.54*pe*(1-re)+.34*pe*re,.08+.47*p(pe*v)+.07*p(re*v*6)];for(let pe=0;pe<12;pe++)for(let re=0;re<24;re++){let Le=pe/12,Se=(pe+1)/12,Ee=re/24,De=(re+1)/24;E(re%4===0?15256729:y,Re(Le,Ee),Re(Se,Ee),Re(Se,De),Re(Le,De)),(re%4===0||re===23)&&I(9790262,Re(Le,re===23?1:Ee),Re(Se,re===23?1:Ee),.04),(pe===0||pe===11)&&I(w,Re(+!!pe,Ee),Re(+!!pe,De),.036)}for(let pe of[-1,1])I(C,[.52,5.2,0],[2.72*pe,.75,0],.017);n(12339245,[.52,5.34,0],[.52,5.02,0],[-.5,5.22,.17])}else{for(let Re=0;Re<2;Re++){let pe=-1.79+Re*1.46,re=pe+1.54,Le=(Se,Ee,De=0)=>[Se,.49+(1.27+.07*Re+De)*p(Ee*v/22),(.86+.04*Re+De)*_(Ee*v/22)];for(let Se=0;Se<22;Se++){E([3490628,2897721,3753542,3160896][Se%4],Le(pe,Se),Le(re,Se),Le(re,Se+1),Le(pe,Se+1));for(let Ee=0;Ee<=6;Ee++){let De=pe+.254*Ee;I(Ee%3?7692353:12553040,Le(De,Se,.013),Le(De,Se+1,.013),Ee%3?.016:.042)}}for(let Se of[-1,1])t(w,(pe+re)/2,.53,Se*(.86+.04*Re),1.57,.065,.08)}I(8540977,[-1.75,.93,.44],[-3.67,.04,1.28],.059),I(C,[-3.26,.22,1.12],[-3.94,-.06,1.39],.13)}t(C,1.92,1.12,0,.06,1.23,.06),t(w,2.12,1.72,0,.56,.05,.05);for(let Re of[1.21,1.61])t(C,2.31,Re,0,.19,.06,.19);t(10693400,2.31,1.08,0,.046,.23,.046);let Me=a(ue);Me.castShadow=!1,Me.material=Me.material.clone();let ae=new rn(new vr(.18,12,9),new ui({color:15685680}));ae.scale.y=1.17,ae.position.set(2.31,1.41,0),ue.add(ae);let oe=new ws(h);oe.position.copy(ae.position),oe.scale.setScalar(2.04),ue.add(oe);let ee=ue.clone();return m.add(ee),x.add(ue),{frame:ue,echo:ee,lamp:ae,glow:oe}}let F=[P(!1),P(!0)];function z(){let ie=new Mn,ue=16776688;s(o,ue,0,0,0,.36,.133,.14),I(ue,[.16,0,0],[.34,.21,0],.088),s(o,ue,.39,.21,0,.126,.088,.079),n(13931048,[.48,.18,0],[.48,.238,.01],[.75,.18,0]);for(let se of[-1,1])I(4471080,[-.21,0,se*.05],[-.78,-.09,se*.062],.021);a(ie).castShadow=!1;for(let se of[-1,1]){let Me=(ae,oe)=>[.16+.16*p(ae*v)-.34*ae*ae-(oe?.49*(1-ae*ae):0),.2*p(ae*v)-.06*ae,se*(ae*.98+.07)];for(let ae=0;ae<12;ae++){let oe=ae/12,ee=(ae+1)/12;E(ae%3?ue:15001835,Me(oe),Me(ee),Me(ee,!0),Me(oe,!0));let Re=Me(oe,!0);Re[0]-=.12,n(ue,Me(oe,!0),Me(ee,!0),Re)}a(ie).castShadow=!1}return x.add(ie),ie}let A=[z(),z()],L=new Xr(.966,1,38,1,-1.23,2.46),X=F.map(()=>Array.from({length:3},()=>{let ie=new rn(L,new ui({color:14221303,transparent:!0,depthWrite:!1,side:Rn}));return x.add(ie),ie})),W=0,J=0,ne=0,de=-1,q=[];return function(ue,se,Me,ae,oe,ee,Re,pe,re,Le){let Se=Math.min(.1,(ue-J)/1e3);if(J=ue,x.visible=m.visible=se===1&&Me<.58,!x.visible)return-1;W+=Se;let Ee=W;if(de!==Re&&(de=Re,q=ee.filter(([Ke,_t])=>_t>36&&![11,12].includes(Ke))),!(pe.x+re*(1.25+Le)*.75>37))return x.visible=m.visible=!1,-1;for(let[Ke,{frame:_t,echo:je,lamp:vt,glow:zt}]of F.entries()){let rt=Ke?Ee*.037+.3:Ee*.035+.21*p(Ee*.154),pt=Ke?61-5*p(rt):46.5+3.5*p(rt),Tt=Ke?6-13*_(rt):-5+10*_(rt),Pt=pt-os(Tt)+1.5;for(let[,Ut,bn]of q)Pt=Math.min(Pt,b(pt-Ut,Tt-bn));let It=kn.smoothstep(Pt,4.35,6.5);_t.visible=je.visible=It>0;for(let[Ut,bn]of X[Ke].entries())bn.visible=It>0;if(!It)continue;for(let Ut of[_t.children[0],vt])Ut.material.opacity=It,Ut.material.transparent!==It<1&&(Ut.material.transparent=It<1,Ut.material.needsUpdate=!0);let Sn=Math.atan2((Ke?-13:10)*p(rt),(Ke?-5:3.5)*_(rt));if(X[Ke].forEach((Ut,bn)=>{let dn=(Ee*.34+bn/3)%1,Ct=.48+dn*1.25,te=2+dn*1.7;Ut.position.set(pt-te*_(Sn),.033,Tt+te*p(Sn)),Ut.rotation.set(-v/2,Sn+v,0,"YXZ"),Ut.scale.set(Ct,Ct*.97,1),Ut.material.opacity=It*.29*p(dn*v)*(ae?.5:1)}),_t.position.set(pt,.028*p(Ee*1.8+Ke),Tt),_t.rotation.set(.028*p(Ee*1.35+Ke),Sn,.014*p(Ee*1.57),"YXZ"),_t.scale.setScalar(Ke?1.1:1),je.position.copy(_t.position),je.quaternion.copy(_t.quaternion),je.scale.copy(_t.scale),zt.visible=je.children[2].visible=ae&&It>.8,vt.material.color.set(ae?16760646:14830634),Ee>=ne)for(let Ut of[-1,1])d(pt-2.36*_(Sn)+Ut*.51*p(Sn),Tt+2.36*p(Sn)+Ut*.51*_(Sn),.16)}return Ee>=ne&&(ne=Ee+.35,Math.random()<.14&&d(43+Math.random()*16,Math.random()*22-10,.23)),A.forEach((Ke,_t)=>{let je=(Ee+6)%53-_t*.8;if(Ke.visible=!ae&&oe!==4&&je>=0&&je<21,!Ke.visible)return;Ke.position.set(23+je*2.83,2.2+Math.max(0,je-14)*1.3+.58*p(Ee*.9+_t)+.18*_t,2.7+p(je*.53)*2.4-1.5*_t),Ke.rotation.y=-.43*_(je*.53);let vt=p(Ee*6+_t)*(.53+.45*_(Ee*1.4))+.16;Ke.children[1].rotation.x=vt,Ke.children[2].rotation.x=-vt}),Math.floor(Ee*5)}}var fl={14:120,30:60,21:300,43:180},dl=0;function Fx(i){dl=i}var Ox=160,Yf=9,Cs={18:["\u6839",0,20,1],38:["\u68F5",9,45,4],42:["\u9897",18,90,9],40:["\u4E2A",36,180,19],39:["\u4E2A",54,300,30],41:["\u4E2A",90,600,54],28:["\u675F",180,1800,130],29:["\u6735",270,3600,210]},fn={14:["\u9E2D\u86CB","\u679A",120,32,14],30:["\u9E21\u86CB","\u679A",60,14,16],21:["\u725B\u5976","\u58F6",180,58,12],43:["\u8349\u9C7C","\u5C3E",120,31,14]},Bx=[220,260,180,36,40,8,4,18,10,16,0,12,0,30,125,70,120,32,0,3,12,320,0,280,850,10,120,95,0,0,95,18,16,6,160,590,18,140,0,0,0,0,0,135,180,680],Kn=i=>Cs[i]?.[1]??Bx[i],Nm=i=>i===17||Cs[i]?"\u7530":{0:"\u95F4",1:"\u5EA7",2:"\u5EA7",3:"\u682A",4:"\u682A",5:"\u4E1B",6:"\u5757",7:"\u76CF",8:"\u6BB5",9:"\u5757",11:"\u7B14",12:"\u7B14",14:"\u53EA",15:"\u5BF9",16:"\u53EA",19:"\u4E1B",20:"\u4E1B",21:"\u5934",23:"\u5EA7",24:"\u5EA7",25:"\u4E1B",26:"\u5EA7",27:"\u53EA",30:"\u53EA",31:"\u682A",32:"\u682A",33:"\u7247",34:"\u5EA7",35:"\u5EA7",36:"\u6BB5",37:"\u5EA7",43:"\u5C3E",44:"\u53EA",45:"\u53EA"}[i]||"\u4EF6";function js([i,,,e,t,,n]){if(i===17)return Math.floor((n??32)/2);if(i===11||i===12||Cs[i])return 0;if(i===15)return t?.young?14:35;let s=i===17||fn[i]?50:[16,27,44,45].includes(i)?70:80;return Math.floor(Bx[i]*s/100)}function y3([i,e,t,n,s]){let o={0:[1.5,1.31],1:[1.17,1.17],2:[3.15,.84],23:[3.15,.94],24:[2.52,2.52],35:[3.09,2.22],37:[1.72,.98],17:[1,1]};if(i===11||i===12)return[n,n];if(i===8||i===36){let h=n*Math.PI/2,d=(s||1.42)/2+.06;return[Math.abs(Math.cos(h))*d+.19,Math.abs(Math.sin(h))*d+.19]}if(o[i])return n%2?o[i].reverse():o[i];let a=({3:2.25,4:2,5:.63,6:.57,7:.7,9:.87,13:.7,14:.46,15:.49,16:.53,19:.69,20:.82,21:1,25:.57,26:1.89,27:.64,30:.5,31:.46,32:.46,33:.4,34:1.82,43:.59,44:.42,45:.66}[i]||.45)*(s?.size||1);return[a,a]}function Zf(i,e,t=0,n=!1){if(i.length===5)return!0;let[s,o,a]=e,[h,d]=y3(e),p=(_,v)=>Nx(i,_,v,t,n);if(!p(o,a))return!1;if(s===11||s===12){for(let _=0;_<48;_++)if(!p(o+h*Math.cos(_*Math.PI/24),a+d*Math.sin(_*Math.PI/24)))return!1}else for(let _=0;_<=4;_++){let v=h*(_/2-1),b=d*(_/2-1);if(!p(o+v,a-d)||!p(o+v,a+d)||!p(o-h,a+b)||!p(o+h,a+b))return!1}return!0}function Um(i,e){if(!i[5]||!fl[i[0]])return 1;let t=i[0]===43?qc(e,dl)-qc(i[5],dl):e-i[5];return Math.max(0,Math.min(1,t/(fl[i[0]]*1e3)))}var ko=(i,e)=>e?Cs[i][2]*1e3:2e4;function kx(i,e,t){return i[4]?Math.min(3,1+Math.floor(2*Math.max(0,e-i[4])/ko(i[5]??18,t))):0}function zo(i,e,t,n){let[s,,,,o]=i,a=i[5]??18;if(!o)return;if(s===17){let[w,,y,E]=Cs[a],I=Math.max(0,o+ko(a,t)-e);return{kind:a,name:n[a],unit:w,value:E,count:I?0:Yf,wait:I,period:t?y:20,cap:Yf}}if(!t||!fn[s])return;let[h,d,p,_,v]=fn[s],b=s===43,x=w=>b?qc(w,dl):w,m=x(e)-x(o)-(i[5]?fl[s]*1e3:0),C=Math.min(v,Math.max(0,Math.floor(m/(p*1e3))));return{kind:s,name:h,unit:d,period:p,value:_,cap:v,count:C,wait:C===v?0:(C+1)*p*1e3-m,paused:b&&Qr(e,dl),young:m<0}}function zx(i,e,t){if(i[0]===17)return i[6]?[...i.slice(0,4),0,null,i[6]]:[...i.slice(0,4),0];let n=e.period*1e3,s=h=>i[0]===43?qc(h,dl):h,o=e.count===e.cap?0:s(t)-s(i[4])-(i[5]?fl[i[0]]*1e3:0)-e.count*n,a=t-o;if(i[0]===43&&o>0){let h=i[4],d=t;for(;h<d;){let p=h+Math.floor((d-h)/2);s(p)<s(t)-o?h=p+1:d=p}a=h}return[...i.slice(0,4),a]}function Zi(i){let e=Math.ceil(i/1e3);return e<60?e+"\u79D2":(e>=3600?Math.floor(e/3600)+"\u65F6":"")+(Math.floor(e/60)%60?Math.floor(e/60)%60+"\u5206":"")+(e%60?e%60+"\u79D2":"")}function Jf(i){return i<=10?32:i<=20?80:i<=30?180:i<=40?360:i<=60?720:i<=100?1500:3e3}function Kf(i,e){let t=0;for(let n=1;n<=e;n++)t+=Jf(i+n);return t}var Zc=i=>i===21?3:i===14||i===30?1:0;function Gx(i,e,t,n){let s=e.reduce((p,_)=>p+(_?t[_].area:0),0),o=(i?20:10)+Math.floor(s/100),a=(i?15:10)+Math.floor(s/150),h=0,d=0;for(let[p]of n)h+=Zc(p),p===43&&d++;return{used:h,limit:o,fish:d,fishLimit:a}}var Fm=["\u4EAD\u53F0\u9662\u843D","\u5C71\u77F3\u706F\u706B","\u82B1\u6728\u7530\u7574","\u6C34\u5CB8\u751F\u7075"];function Vx(i,e){let t=i?.region?i.other:i,n=i?.region?i:i?.other,{points:s,score:o}=Yc(t?.items||[]),a=[["\u4E91\u6EAA\u8C37\u5730\u5951",t?.plots?.length||1,5],["\u955C\u6E56\u6269\u5730",Math.max(0,(n?.plots?.length||1)-1),1],["\u4E91\u6EAA\u522B\u82D1",o,3500],...Fm.map((p,_)=>[p,s[_],[800,200,200,100][_]])],h=[...new Set(i?.collected||[])],d=[["\u6536\u83B7\u4F5C\u7269",h.filter(p=>Cs[p]).length,6],["\u6536\u53D6\u517B\u6B96\u4EA7\u7269",h.filter(p=>fn[p]).length,3],["\u56DB\u5B63\u6D41\u8F6C",Math.floor(Math.max(0,e-(i?.epoch||i?.seen||e))/hl),1]];return{targets:a,milestones:d,ready:a.every(([,p,_])=>p>=_)}}function Hx(i,e,t,n,s){let o=Oo(i),a=118/o,h=L=>+(170+L*a).toFixed(2),d=L=>+(139+L*a).toFixed(2),p=i?345:603,_=()=>(p=p*16807%2147483647)/2147483647,v="",b="",x="",m="",C="",w="";for(let L=-145;L<=145;L++){let X=L/a;b+=(L===-145?"M":"L")+h(Bo(X,i))+" "+(139+L),x+="L"+h(os(X))+" "+(139+L)}let y=i?'<path d="M360 -6'+x+'L360 284Z" fill="url(#lagoon)" stroke="#447f77" stroke-width="1"/>':"";for(let L=0;L<125;L++){let X=_()*340,W=_()*278;i&&X>h(os((W-139)/a))+6&&(m+='<path d="M'+X+" "+W+'q4 -1 9 0t10 0"/>')}let E=(L,X=!1)=>L.map(([W,J])=>{let ne=Math.atan2(J,W),de=X&&Math.hypot(W,J)>o-.03?1.05+.025*Math.sin(ne*13)+.013*Math.sin(ne*32)+.008*Math.sin(79*ne):1;return h(W*de)+" "+d(J*de)}).join("L"),I=e.map(({pts:L},X)=>{let W=X===s?"url(#ochre)":n.includes(X)?"url(#jade)":["#bbb583","#acbe91","#b6bf8e","#b4c5a0","#c1bd8d"][X];return'<path d="M'+E(L,!0)+'Z" fill="'+W+'" stroke="none"/>'}).join(""),P='<path d="M'+E(e[0].pts)+'Z"/>';for(let{pts:L}of e.slice(1))P+='<path d="M'+E(L.slice(100,172))+'"/>';function F(L,X,W,J,ne){let de="",q="";for(let ie=0;ie<=32;ie++){let ue=ie/16-1,se=Math.pow(1-Math.abs(ue),.73)*(1+.12*Math.sin(ue*8)+.085*_()),Me=L+ue*W,ae=X-J*se;de+=(ie?"L":"M")+Me.toFixed(1)+" "+ae.toFixed(1),ie%2===0&&(q+="M"+Me+" "+ae+"q"+-W*.13+" "+J*se*.4+" "+-W*.38+" "+J*se*.8)}return'<path d="'+de+'Z" fill="url(#hill'+ne+')"/><path d="'+q+'" stroke="#355a4e" opacity=".21" stroke-width=".55" fill="none"/>'}for(let L=0;L<3;L++)for(let X=0;X<34;X++){let W=(X%2?340:0)+(X%2?-1:1)*_()*118,J=_()*315;Math.hypot(W-170,J-139)<143||i&&W>225&&J>85&&J<260||(v+=F(W,J,22+_()*34,24+_()*47,L))}for(let L=0;L<205;L++){let X=L*2.4,W=121+_()*53,J=170+Math.cos(X)*W,ne=139+Math.sin(X)*W;i&&J>h(os((ne-139)/a))||Math.abs(J-h(Bo((ne-139)/a,i)))<6||(C+='<use href="#pine" transform="translate('+J+" "+ne+") scale("+(.32+_()*.69)+')" opacity="'+(.41+_()*.56)+'"/>')}for(let L=0;L<19;L++){let X=L%2?287+_()*44:_()*40,W=_()*278;w+='<path d="M'+X+" "+W+'h33q7 -1 3 -4q-5 -2 -5 2h-8m-7 6h24"/>'}let A=(i?[[185,139],[250,149],[91,139],[173,64],[174,216]]:[[133,139],[230,133],[77,139],[159,67],[160,215]]).map(([L,X],W)=>{let J=W===s,ne=W===0||W===2?54:60;return'<g transform="translate('+L+" "+X+')"><rect data-zone="'+W+'" x="'+-ne/2+'" y="-12" width="'+ne+'" height="24" rx="5" fill="'+(J?"#93472d":n.includes(W)?"#255b4d":"#f7ebca")+'" stroke="'+(J?"#ffe9ab":"#756d4c")+'" stroke-width=".9"/><text data-zone="'+W+'" y="4.4" style="font:600 12.2px KaiTi,serif;fill:'+(J||n.includes(W)?"#fff2cc":"#263f34")+'">'+t[W][0]+"</text></g>"}).join("");return`<svg id="atlas" viewBox="0 0 340 278" aria-label="\u5730\u5951\u5C71\u6C34\u56FE">
 <defs>
 <linearGradient id="paper" x2=".23" y2="1"><stop stop-color="#e5dab4"/><stop offset=".55" stop-color="#ede4c7"/><stop offset="1" stop-color="#cdbf8c"/></linearGradient>
 ${[["jade","#acc293","#68977c"],["ochre","#f5d895","#dda059"],["lagoon","#acd3c0","#529691"],["hill0","#779b8b","#9eb89d"],["hill1","#46786c","#83a591"],["hill2","#244d49","#58806b"]].map(([L,X,W])=>'<linearGradient id="'+L+'" x2=".18" y2="1"><stop stop-color="'+X+'"/><stop offset="1" stop-color="'+W+'" stop-opacity="'+(L.startsWith("hill")?.04:.97)+'"/></linearGradient>').join("")}
 <g id="pine"><path d="M0 0l1 -15" stroke="#604e34"/><path d="M1 -17l-4 7 2 -1 -4 6 3 -1 -4 4 7 -2 6 1 -4 -4 2 1 -3 -6 2 1Z" fill="#285448"/></g>
 </defs><rect width="340" height="278" fill="url(#paper)"/>${I}${y}
 <g fill="none" stroke="#e0f5d9" opacity=".61" stroke-width=".72">${m}</g>
 <path d="${b}" fill="none" stroke="#f7efc6" stroke-width="${13/a*2.8+1}" opacity=".36"/>
 <path d="${b}" fill="none" stroke="#519791" stroke-width="${3.16*a}"/>
 <path d="${b}" fill="none" stroke="#aeceaf" stroke-width=".85"/>
 <g fill="none" stroke="#694c32" stroke-width="1.15" stroke-dasharray="4 2">${P}</g>
 ${v}${C}<g stroke="#fff7dc" stroke-width="1.4" opacity=".65" fill="none">${w}</g>
 <rect x="5" y="5" width="330" height="268" fill="none" stroke="#745d3f" opacity=".62"/>
 <rect x="8" y="8" width="324" height="262" fill="none" stroke="#f2dfad" stroke-width=".8"/>
 <g transform="translate(18 18)"><rect width="21" height="39" rx="3" fill="#9f412e"/><path d="M3 3h15v33H3Z" stroke="#fff3c6" fill="none" stroke-width=".6"/><text x="10.5" y="16" style="font:12px KaiTi;fill:#fff2d0">${i?"\u955C":"\u4E91"}<tspan x="10.5" dy="15">${i?"\u6E56":"\u6EAA"}</tspan></text></g>
 <g transform="translate(303 35)"><circle r="12" fill="#fff5d1" opacity=".72"/><path d="M0 -10L5 7 0 3 -5 7Z" fill="#90452f"/></g>
 ${e.map(({pts:L},X)=>'<path data-zone="'+X+'" fill="transparent" stroke="none" d="M'+E(L)+'Z"/>').join("")}${A}</svg>`}function Wx(i,e,t,n,s){return e.toLocaleString("zh-CN")+" \u5E73\u65B9\u6B65 \xD7 "+Lm(i)+" \u6587"+(s?" \xB7 \u5DF2\u5F00\u5730\u5951":t<n?" \xB7 \u8FD8\u5DEE "+(n-t).toLocaleString("zh-CN")+" \u6587":" \xB7 \u4F59\u989D\u5145\u8DB3")}function wr(i){let e=new Map,t=4,n=2048,s=(d,p)=>Math.round(d*t)+n*Math.round(p*t);for(let[d,p,_,v]of i){if(d!==11&&d!==12)continue;let b=d===11?v-.11:v+.11;for(let x=Math.ceil((p-b)*t);x<=(p+b)*t;x++)for(let m=Math.ceil((_-b)*t);m<=(_+b)*t;m++){if((x/t-p)**2+(m/t-_)**2>b**2)continue;let C=x+n*m;d===11?e.set(C,null):e.delete(C)}}let o=[];for(let[d,p]of e){if(p)continue;let _=[d],v={cells:_,fish:[]};e.set(d,v);for(let b=0;b<_.length;b++)for(let x of[-1,1,-n,n]){let m=_[b]+x;e.get(m)===null&&(_.push(m),e.set(m,v))}v.area=_.length/t**2,v.capacity=Math.min(30,Math.floor(v.area/5)),o.push(v)}let a=(d,p)=>e.get(s(d,p));i.forEach(([d,p,_],v)=>{d===43&&a(p,_)?.fish.push(v)});function h(d){let p=Math.round(d/n);return[(d-p*n)/t,p/t]}return{ponds:o,at:a,position:h}}function Xx({T:i,oval:e,shape:t,cone:n,tri:s,finish:o}){function d(x,m,C,w,y=w){let E=new i.Vector3(...m),I=new i.Vector3(...C),P=I.clone().sub(E),F=new i.Matrix4().makeRotationFromQuaternion(new i.Quaternion().setFromUnitVectors(new i.Vector3(0,1,0),P.clone().normalize())),z=new i.Euler().setFromRotationMatrix(F,"YXZ"),A=new i.CylinderGeometry(y,w,P.length(),7);t(A,x,...E.lerp(I,.5).toArray(),1,1,1,z.z,z.y,z.x),A.dispose()}function p(x,m,C,w,y){let E=o(x);return E.name=m,E.position.set(C,w,y),E}function _(x=0){let m=[14977847,16774889,9008739][x],C=[11094810,3486008,4010801][x],w=14251560,y=new i.Group;if(e(m,0,.338,-.04,.181,.193,.33),e(m,0,.376,.135,.168,.205,.185),e(16774362,0,.305,.213,.134,.16,.112),e(m,0,.34,-.229,.183,.192,.179),x===1)e(C,-.032,.434,-.162,.149,.117,.179),e(w,.11,.39,.039,.082,.146,.119),e(w,-.12,.37,-.26,.067,.133,.116);else for(let I=0;I<5;I++)for(let P of[-1,1])e(C,P*.113,.457,.1-I*.09,.091,.019,.024,-P*.74,0,-.18);e(11939354,0,.486,.201,.161,.033,.159),e(16034865,0,.437,.357,.044,.047,.036),o(y);for(let I of[-1,1])for(let P of[-1,1])e(P<0?m:16774362,0,-.082,0,.063,.131,.073),e(16774362,0,-.206,.026,.061,.049,.079),p(y,"paw",I*.105,.25,P*.208);let E=new i.CatmullRomCurve3([[0,0,0],[.05,.075,-.139],[.107,.32,-.223],[.23,.444,-.245],[.326,.401,-.23]].map(I=>new i.Vector3(...I)));for(let I=0;I<16;I++){let P=E.getPoint(I/16),F=E.getPoint((I+1)/16),z=I>13?16774362:I%4<2?C:x===1?w:m;d(z,P.toArray(),F.toArray(),.045,.045),e(z,...F.toArray(),.046,.046,.046)}p(y,"tail",0,.36,-.32),e(m,0,.026,.025,.208,.186,.177);for(let I of[-1,1]){let P=x===1?I>0?C:w:m;if(x===1&&e(P,I*.095,.089,.094,.113,.116,.113),t(n,P,I*.148,.176,.02,.107,.205,.085,-I*.26),s(16098190,[I*.085,.127,.101],[I*.17,.247,.048],[I*.214,.121,.094]),e(16774362,.079*I,-.028,.154,.101,.085,.071),e(2368298,I*.091,.044,.185,.041,.049,.025),e(11585116,I*.091,.042,.198,.033,.039,.018),e(1777952,I*.091,.046,.211,.017,.035,.012),e(16775663,I*.081,.063,.224,.01,.012,.009),x!==1)for(let F=0;F<2;F++)e(C,I*.175,.012+F*.047,.1,.022,.013,.063,0,-I*.36);for(let F=-1;F<=1;F++)d(16775647,[I*.079,-.031+F*.012,.22],[I*.25,-.028+F*.047,.212],.0035,.001)}for(let I=-1;I<=1;I++)e(C,I*.046,.14,.156,.014,.052,.013,-I*.14,0,-.62);return e(16774362,0,-.064,.146,.096,.065,.074),e(13461852,0,-.015,.229,.026,.017,.015),p(y,"head",0,.563,.258),y}function v(){let x=new i.Group,m=16776947,C=2238257;e(m,0,.817,-.033,.197,.218,.43,0,0,-.05);for(let y of[-1,1]){e(m,y*.137,.854,-.047,.105,.166,.356,0,y*.11,-.08);for(let E=0;E<8;E++){let I=E/8;e(E%2?C:3487558,y*(.076+.09*I),.752+.135*I,-.36+.077*I,.058,.061,.286,0,-y*.067,-.58+I*.4),e(E%2?16382447:14081496,y*(.164+.04*I),.828+.073*I,-.166+.221*I,.052,.047,.182,0,y*.14,-.28)}}o(x);for(let y of[-1,1]){e(m,0,-.061,0,.08,.164,.107),d(C,[0,-.11,0],[0,-.39,-.062],.025,.017),e(C,0,-.39,-.062,.028,.034,.032),d(C,[0,-.39,-.062],[0,-.706,0],.018,.013);for(let E=-1;E<=1;E++)d(C,[0,-.7,0],[E*.047,-.71,.1],.012,.005);p(x,"stilt",y*.073,.716,0)}let w=new i.CatmullRomCurve3([[0,0,0],[0,.159,.088],[0,.452,-.027],[0,.682,.018],[0,.74,.116]].map(y=>new i.Vector3(...y)));for(let y=0;y<22;y++){let E=w.getPoint(y/22),I=w.getPoint((y+1)/22),P=.055+.067*(1-y/22)**4;d(y<4?m:C,E.toArray(),I.toArray(),P,P*.96),d(m,[0,E.y,E.z-P*.76],[0,I.y,I.z-P*.76],P*.54,P*.5)}e(C,0,.747,.119,.073,.082,.139),e(m,0,.782,.082,.075,.063,.119),e(13577758,0,.828,.135,.065,.033,.074),d(11901538,[0,.741,.193],[0,.698,.524],.041,.003);for(let y of[-1,1])e(15705651,y*.066,.762,.155,.017,.018,.018),e(2368298,y*.074,.763,.157,.012,.014,.013);return p(x,"head",0,.906,.231),x}function b(x){let m=new i.Group;e(16767090,0,.227,0,.175,.172,.222);for(let w of[-1,1])e(15246138,w*.147,.249,-.045,.057,.108,.138,0,0,-.29),e(14649123,w*.068,.048,.031,.047,.057,.084);let C=o(x?null:m);e(16771730,0,.08,.01,.169,.169,.171);for(let w of[-1,1])e(2368298,w*.101,.113,.14,.024,.031,.022),e(16774362,w*.109,.125,.156,.008,.009,.008);return x?e(16751908,0,.037,.19,.088,.03,.092):t(n,15502109,0,.056,.2,.05,.11,.05,0,0,Math.PI/2),p(x?C:m,x?"neck":"head",0,.35,.13),x?C:m}return{cat:_,crane:v,juvenile:b}}function qx({shape:i,oval:e,bladeFan:t,tri:n,ball:s,tube:o,rand:a}){let{sin:h,cos:d,PI:p}=Math;return function(v,b=0,x=0,m=0,C=3,w=1){let y=w*[0,.33,.69,1][C],E=v===40,I=v===41,P=E?.62:I?.09:.37;i(o,E?6832728:5863473,b,x+y*P/2,m,.019*y,y*P,.019*y);for(let z=0;z<(I?9:11);z++){let A=z*2.4,L=y*(I?.2:.052),X=b+L*h(A),W=m+L*d(A),J=x+y*P*(.22+z*.074),ne=E?2510905:I?3432761:4813358,de=E?6854732:I?8825922:11385670;t(b,J-.02,m,A,L+.05*y,.017*y,.034*y,ne);for(let q=-1;q<=1;q++)t(X,J,W,A+.58*q,(q?.146:.203)*y,(q?.058:.084)*y,(.07+.048*h(z))*y,ne,de);if(z%3===0&&!I&&C>1){for(let q=0;q<5;q++)t(X,J+.08*y,W,q*1.257,.062*y,.034*y,.025*y,E?14394879:16774894,E?11297496:16775404);i(s,16758321,X,J+.097*y,W,.022*y,.015*y,.022*y)}}if(C===1)return;let F=y*(C===2?.53:1);if(E)for(let z of[-1,1]){let A=b+z*.136*y,L=m+.1*y,X=x+(.37+z*.079)*y;i(o,4611372,b+z*.068*y,X+.145*F,L-.05*y,.013,.19*y,.013,.63*z,-.58*z,.6),e(5710477,A,X,L,.089*F,.162*F,.087*F,.36*z,0,-.22),e(3937373,A+z*.035*F,X-.088*F,L+.025*F,.101*F,.114*F,.096*F),e(11568332,A-.016*F,X+.009*F,L+.083*F,.013*F,.068*F,.008*F,.34*z);for(let W=0;W<6;W++)t(A-.045*z*F,X+.17*F,L-.026*F,W*p/3,.083*F,.04*F,-.078*F,7901760,3430185)}else if(I){for(let z=0;z<10;z++){let A=z*p/5;e(z%2?16747027:15297032,b+.129*F*h(A),x+.178*F,m+.129*F*d(A),.082*F,.17*F,.134*F,0,A)}i(o,6640937,b+.022*F,x+.37*F,m,.037*F,.144*F,.037*F,-.39);for(let z=0;z<6;z++)t(b,x+.33*F,m,z*p/3,.083*F,.023*F,.013*F,7959345)}else for(let z=0;z<4;z++){let A=z*1.57+.45,L=b+.155*F*h(A),X=m+.15*F*d(A),W=x+.045*F;e(z%2?15119704:13208121,L,W,X,.092*F,.086*F,.136*F,0,A+1);for(let J=0;J<4;J++)i(s,8999454,L+.057*F*h(J*2.4),W+.074*F,X+.05*F*d(J*2.4),.013*F,.01*F,.011*F)}}}var Tr={farm:"xishan-v122-farm",free:"xishan-v122-free",mode:"xishan-mode-v122"},Pn=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}};function $f(i){for(let e=15;e>0;e--){let t=Pn("xishan-v"+e);if(!t)continue;let n={harvest:0,weather:0,wind:!0,dusk:!1,phase:.22,cycle:!0,hour:9.5,playDay:!1,...Array.isArray(t)?{items:t}:t,mode:"free"};if(i(n,"free"))return n}}function Yx({validIds:i,styles:e,crops:t,river:n}){let s=(h,d,p)=>Number.isFinite(h)&&h>=d&&h<=p,o=h=>typeof h=="boolean",a=h=>Number.isSafeInteger(h)&&h>=0;return function h(d,p,_=!1){if(d?.scroll!=null&&!o(d.scroll)||d?.collected!=null&&(!Array.isArray(d.collected)||d.collected.length>12||!d.collected.every(m=>Number.isInteger(m)&&(t.has(m)||fn[m]))))return!1;let v=d?.region??0,b=d?.original??d?.region==null;if(![0,1].includes(v)||typeof b!="boolean"||d?.epoch!=null&&(!Number.isSafeInteger(d.epoch)||d.epoch<=0||d.epoch>d.seen)||!_&&d?.other&&(d.other.region!==1-v||!h({...d,items:d.other.items,plots:d.other.plots,region:1-v,original:!!d.other.original,view:d.other.view,other:null},p,!0))||d?.view&&(!Array.isArray(d.view)||d.view.length!==6||!d.view.every(Number.isFinite)||!Number.isInteger(d.view[4])||!s(d.view[4],0,3)||!s(d.view[2],.8,6))||!_&&d?.region===1&&!d.other)return!1;if(d?.accounts){let{income:m,spent:C,carry:w,log:y}=d.accounts;if(!a(m)||!a(C)||!a(w)||w>=100||!Array.isArray(y)||y.length>6||!y.every(E=>Array.isArray(E)&&[0,1].includes(E[0])&&Number.isSafeInteger(E[1])))return!1}let x=p==="farm";if(!d||d.mode!==p||!Array.isArray(d.items)||!a(d.harvest)||!Number.isInteger(d.weather)||!s(d.weather,0,5)||!s(d.phase,0,4)||!s(d.hour,0,24)||![d.wind,d.dusk,d.cycle,d.playDay].every(o)||x&&(!v&&!d.items.some(m=>m?.[0]===17)||!a(d.cash)||d.cash>1e13||!a(d.seen)||d.seen>864e13||!Array.isArray(d.plots)||!d.plots.includes(0)||new Set(d.plots).size!==d.plots.length||!d.plots.every(m=>Number.isInteger(m)&&s(m,0,4))))return!1;for(let m of d.items){if(!Array.isArray(m)||m.length<4||m.length>(m[0]===17?7:6)||m.length===7&&![32,80,180,360,720,1500,3e3].includes(m[6]))return!1;let[C,w,y,E,I,P]=m;if(!i.has(C)||![8,36,11,12].includes(C)&&!Number.isInteger(E)&&x||!s(w,v?-80:-40,v?80:40)||!s(y,v?-80:-40,v?80:40)||!s(E,-4,4)||(C===11||C===12)&&!s(E,.1,4)||x&&(Math.hypot(w,y)>Oo(v)||!Zf(d.plots,m,v,b)||[2,23].includes(C)&&Math.abs(w-Bo(y,v))>.001))return!1;if(C===17){if(I!=null&&!a(I)||x&&I>d.seen||P!=null&&!t.has(P))return!1}else if(C===44){if(![0,1,2].includes(I??0)||P!=null)return!1}else if(x&&fn[C]&&!(C===14&&I==null)){if(P!=null&&(!a(P)||P>d.seen||P!==I)||!a(I)||!I||I>d.seen||C===43&&!d.items.some(F=>F?.[0]===11&&Math.hypot(w-F[1],y-F[2])<F[3]))return!1}else if(I!=null){if(C===8||C===36){if(!s(I,.1,3))return!1}else if(C===15){if(!o(I.young)||I.born!=null&&(!a(I.born)||I.born>d.seen))return!1}else if(!e.includes(C)||!s(I.size,.4,2.2)||!s(I.dense,.3,1.7)||![0,1,2].includes(I.kind)||![0,1,2,3,4,5,6].includes(I.hue))return!1}if(x&&([28,29].includes(C)||C!==17&&!fn[C]&&P!=null))return!1}return!0}}function Zx({$:i,snapshot:e,apply:t,check:n,mode:s,backup:o}){let a=i("saveFile"),h=i("saveInfo"),d=i("acceptSave"),p=null,_=x=>x==="farm"?"\u7ECF\u8425\u517B\u6210":"\u81EA\u7531\u5EFA\u9020";i("exportSave").onclick=()=>{let x=JSON.stringify({game:"\u6EAA\u5C71\u5C0F\u7B51",format:3,state:e()}),m=document.createElement("a");m.href=URL.createObjectURL(new Blob([x],{type:"application/json"})),m.download="\u6EAA\u5C71\u5C0F\u7B51-"+_(s())+"-"+new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")+".json",i("help").append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(m.href),6e4),o(),h.textContent="\u5DF2\u8BF7\u6C42\u5BFC\u51FA\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u7684\u4E0B\u8F7D\u8BB0\u5F55\u4E2D\u67E5\u6536\u3002"};function v(){p=null,d.hidden=!0,h.textContent="",a.value=""}function b(x){if(!n(x,x.mode)||!["farm","free"].includes(x.mode))throw Error();if(x.mode!==s()){h.textContent="\u8FD9\u662F\u300C"+_(x.mode)+"\u300D\u5B58\u6863\u3002\u8BF7\u5148\u5207\u6362\u6A21\u5F0F\uFF0C\u518D\u5BFC\u5165\u3002\u5F53\u524D\u8FDB\u5EA6\u672A\u6539\u53D8\u3002";return}p=x,h.textContent="\u5C06\u66FF\u6362\u300C"+_(s())+"\u300D\u4E24\u5730\u7684 "+(x.items.length+(x.other?.items.length||0))+" \u6761\u5E03\u7F6E"+(s()==="farm"?"\u53CA\u4F59\u989D\u3001\u4EA7\u7269\u548C\u5730\u5951\uFF08\u8F7D\u5165 "+x.cash+" \u6587\uFF09":"\u548C\u6536\u83B7\u8BB0\u5F55")+"\u3002\u53E6\u4E00\u6A21\u5F0F\u4E0D\u53D8\uFF0C\u672C\u6B21\u53EF\u64A4\u9500\u3002",d.hidden=!1}i("help").addEventListener("close",v),i("legacy").onclick=()=>{v();let x=$f(n);x?b(x):h.textContent="\u672A\u627E\u5230\u53EF\u8BFB\u53D6\u7684\u65E7\u7248\u5B58\u6863\u3002"},i("importSave").onclick=()=>{v(),a.click()},a.onchange=async()=>{let x=a.files[0];if(x)try{if(x.size>5*1024*1024)throw Error();let m=JSON.parse(await x.text());if(!a.files.length||x!==a.files[0])return;if(m.game!=="\u6EAA\u5C71\u5C0F\u7B51"||![1,2,3].includes(m.format))throw Error();b(m.format===1?{...m.state,mode:"free"}:m.state)}catch{v(),h.textContent="\u65E0\u6CD5\u8BFB\u53D6\u6B64\u5B58\u6863\uFF0C\u8BF7\u9009\u7528\u6E38\u620F\u5BFC\u51FA\u7684 JSON \u6587\u4EF6\u3002\u5F53\u524D\u5C71\u8C37\u672A\u6539\u53D8\u3002"}},d.onclick=()=>{p&&p.mode===s()&&t(p)}}function Jx(i,e,t,n){let s=i("score"),o=i("musicPanel"),a=i("musicPlay"),h=i("musicVolume"),d=!0,p=22,_=0,v=!1,b="xishan-music-v1";try{let P=JSON.parse(localStorage.getItem(b));P&&Number.isInteger(P.volume)&&(p=Math.max(0,Math.min(100,P.volume))),P?.enabled===!1&&(d=!1)}catch{}let x=()=>{try{localStorage.setItem(b,JSON.stringify({volume:p,enabled:d}))}catch{}};s.volume=0,h.value=p,t.music="M9 17V5l11-2v12M9 8l11-2M9 17a3.5 2.7-18 1 1-7 2 3.5 2.7-18 1 1 7-2M20 15a3.5 2.7-18 1 1-7 2 3.5 2.7-18 1 1 7-2";let m=e(i("nav"),"music","\u914D\u4E50 \xB7 \u6EAA\u5C71\u542C\u665A",()=>C(o.hidden));i("sound").before(m),m.setAttribute("aria-controls","musicPanel");function C(P){o.hidden=!P,m.setAttribute("aria-expanded",String(P))}function w(){let P=d&&v;m.classList.toggle("on",P&&p>0),a.setAttribute("aria-label",P?"\u6682\u505C\u914D\u4E50":"\u64AD\u653E\u914D\u4E50"),a.title=a.getAttribute("aria-label"),i("playMark").setAttribute("d",P?"M6 4h4v16H6zM14 4h4v16h-4z":"M6 3l14 9-14 9z"),i("musicAmount").textContent=p+"%"}function y(P){cancelAnimationFrame(_);let F=performance.now(),z=s.volume,A=d&&v?p/100:0;function L(X){let W=Math.max(0,Math.min(1,(X-F)/P));s.volume=z+(A-z)*W*W*(3-2*W),W<1?_=requestAnimationFrame(L):v||s.pause()}_=requestAnimationFrame(L)}function E(){v=!0,w(),s.play().catch(P=>{P.name==="AbortError"||!v||(v=!1,w(),n("\u8BF7\u70B9\u53F3\u4E0A\u89D2\u97F3\u7B26\uFF0C\u518D\u6309\u64AD\u653E"))}),y(560)}a.onclick=()=>{d=!v,d?(p||(p=22,h.value=p),E()):(v=!1,w(),y(350)),x()},h.oninput=()=>{p=Number(h.value),w(),y(80),x()};function I(){!d||v||E()}document.addEventListener("click",I,{once:!0,capture:!0}),document.addEventListener("pointerdown",P=>{P.target.closest("#music,#musicPanel")||C(!1)}),document.addEventListener("keydown",P=>{P.key==="Escape"&&!o.hidden&&(C(!1),m.focus())}),i("closeMusic").onclick=()=>{C(!1),m.focus()},C(!1),w()}var k=i=>document.getElementById(i),{sin:j,cos:xe,abs:ct,max:ot,min:St,hypot:ut,PI:$e}=Math,Et=kn.clamp;async function M3(){let i=async(r,l)=>{k("bootText").textContent=l+"  \xB7  "+r+"%",k("bootFill").style.transform="scaleX("+r/100+")",await new Promise(u=>requestAnimationFrame(()=>requestAnimationFrame(()=>u())))};await i(5,"\u8FDC\u5C71\u521D\u73B0");let e=matchMedia("(pointer:coarse),(max-width:960px)"),t=matchMedia("(pointer:coarse)"),n="xishan-layout-v1",s="landscape";try{localStorage.getItem(n)==="portrait"&&(s="portrait")}catch{}let o,a,h=0;function d(){let r=window.innerWidth,l=window.innerHeight,u=document.body,c=t.matches?s==="landscape":r>=l;h=c===r>=l?0:c?1:-1,o=h?l:r,a=h?r:l,u.dataset.rotation=String(h),u.classList.toggle("wide",c),u.classList.toggle("narrow",o<356),u.classList.toggle("smallStage",o<625),u.style.setProperty("--vwGame",o+"px"),u.style.setProperty("--vhGame",a+"px"),k("orientationKey").textContent=c?"\u6A2A\u5C4F":"\u7AD6\u5C4F",k("orientationKey").setAttribute("aria-label",c?"\u5207\u6362\u5230\u7AD6\u5C4F":"\u5207\u6362\u5230\u6A2A\u5C4F")}d();function p(r){if(!h)return r;let{pointerId:l,pointerType:u,timeStamp:c,button:f,shiftKey:g,clientX:M,clientY:S}=r;return{pointerId:l,pointerType:u,timeStamp:c,button:f,shiftKey:g,clientX:h===1?S:o-S,clientY:h===1?a-M:M}}function _(r,l){let u=l.getBoundingClientRect(),c=(r.clientX-u.left)/u.width,f=(r.clientY-u.top)/u.height;return h===1?[f,1-c]:h===-1?[1-f,c]:[c,f]}let v=e.matches,b=v?1536:3072,x=33,m=()=>(x=x*16807%2147483647)/2147483647,C=r=>r[Math.floor(m()*r.length)],w=new Vf({alpha:!0,antialias:!v,preserveDrawingBuffer:!v}),y=w.domElement;y.dataset.game="valley",document.body.append(y),w.shadowMap.enabled=!0,w.shadowMap.type=Ro;let E=new xr,I=new yr(-1,1,1,-1,.1,180),P=new Co(16772550,2.18),F=new el(16775663,11914959,1.85);E.add(P,F),P.position.set(-14,23,10),P.castShadow=!0,P.shadow.mapSize.set(b,b),Object.assign(P.shadow.camera,{left:-41,right:41,top:41,bottom:-41,near:.5,far:103}),P.shadow.normalBias=.025,P.shadow.bias=-18e-5,E.fog=new xc(11781307,57,88),E.background=E.fog.color;let z=[],A=[],L=[],X=[],W=[],J=[],ne=new Wr,de=new Cc(1),q=new Zs(.05,1,1,9),ie=new Zs(1,1,1,10),ue=new qr({vertexColors:!0,flatShading:!1,roughness:1,side:Rn}),se=new Z,Me=new Je,ae=new Ft;function oe(r,l,u,c,f,g,M,S,T=0,R=0,N=0){r===de&&L.push([X.length/3,r.attributes.position.count,u,c,f,g,M,S]),ae.makeRotationFromEuler(new Ni(N,R,T,"YXZ")).scale(se.set(g,M,S)).setPosition(u,c,f),Me.set(l);let G=r.attributes.position,O=r.index;r.type==="SphereGeometry"&&A.push([X.length/3,r,new Mt().getNormalMatrix(ae)]);for(let B=0;B<(O?O.count:G.count);B++)se.fromBufferAttribute(G,O?O.getX(B):B).applyMatrix4(ae),X.push(se.x,se.y,se.z),W.push(Me.r,Me.g,Me.b)}let ee=(...r)=>oe(ne,...r),Re=(r,l,u,c,f,g=f,M=f)=>oe(de,r,l,u,c,f,g,M,m()*.4,m()*6);function pe(r,l,u,c){Me.set(r),X.push(...l,...u,...c);for(let f=0;f<3;f++)W.push(Me.r,Me.g,Me.b)}function re(r=E,l=ue){let u=new gn;u.setAttribute("position",new kt(X,3)),u.setAttribute("color",new kt(W,3)),u.computeVertexNormals();for(let[f,g,M,S,T,R,N,G]of L)for(let O=f;O<f+g;O++)se.set((X[O*3]-M)/(R*R),(X[O*3+1]-S)/(N*N),(X[O*3+2]-T)/(G*G)).normalize(),u.attributes.normal.setXYZ(O,se.x,se.y,se.z);for(let[f,g,M]of A)for(let S=0;S<g.index.count;S++)se.fromBufferAttribute(g.attributes.normal,g.index.getX(S)).applyNormalMatrix(M),u.attributes.normal.setXYZ(f+S,se.x,se.y,se.z);for(let[f,g]of z)u.attributes.normal.array.set(g,f);z=[],A=[],L=[],X=[],W=[];let c=new rn(u,l);return c.castShadow=c.receiveShadow=!0,r?.add(c),c}let Le={value:0},Se=0,Ee=39.5,De=null,Ke=!1,_t=0,je=1,vt=r=>Bo(r,Se),zt=r=>1.58+.18*xe(.61*r),rt=(r,l)=>St(ct(r-vt(l))-zt(l),Se?os(l)-r:1/0);function pt(r,l){let u=rt(r,l),c=ut(r,l);return-.42+.82*Et((u+.65)/1.13,0,1)+Et(u/3,0,1)*((Se?.025:.13)*(.12*j(r*.61+l*.33)+.12*xe(l*.79)+.074*j(r*1.15-l*.75))+Et(c-Ee-.1,0,24)*(.21+.092*j(r*.23+l*.09)*xe(l*.24)+.047*xe(l*.38+r*.21)+.026*j(r*.87-l*.46)))}let Tt,Pt,It,Sn;function Ut(){let r=Se?206:128,l=Se?v?528:736:v?384:556;Tt=new Wi(r,r,l,l),Tt.rotateX(-$e/2);let u=c=>c+Math.sign(c)*ot(0,ct(c)-Ee-3.5)**2*.089;Pt=Tt.attributes.position,It=[];for(let c=0;c<Pt.count;c++){let f=u(Pt.getX(c)),g=u(Pt.getZ(c)),M=rt(f,g);Pt.setXYZ(c,f,pt(f,g),g),Me.set(M<-.25?6269080:M<.49?11968891:7705406),M>=.49&&Me.lerp(new Je(2453573),Et(.34+.26*j(f*.55+g*.55)+.23*j(g*.73)+ot(0,ut(f,g)-Ee+1.5)*.036,0,1)),Me.multiplyScalar(.93+m()*.11),It.push(...Me.toArray())}Tt.setAttribute("color",new kt(It,3)),Tt.computeVertexNormals(),Sn=new Float32Array(Pt.count);for(let c=0;c<Pt.count;c++)Sn[c]=Pt.getY(c)}Ut();let bn=new rn(Tt,ue);E.add(bn),bn.receiveShadow=!0;let dn=new rn(new Wi(380,380),new qr({color:5290938,transparent:!0,opacity:.86,roughness:.47}));dn.rotation.x=-$e/2,E.add(dn);let Ct=8799017,te=12730657,ni=4281195,Zt=6913427,Wt=12039329,Xe=new Ja(1,1);function In(r,l,u,c,f,g,M){oe(de,g,r,l,u,c,f,c);let S=new Je(g);for(let T=0;T<M;T++){let R=m()*6.28,N=m()*1.88-.88,G=Math.sqrt(1-N*N),O=.046+c*(.038+m()*.115),B=r+c*G*xe(R),H=l+f*N,K=u+c*G*j(R),fe=S.clone().multiplyScalar((.73+m()*.55)*(1+.47*N)),be=[B-O*.55,H,K],Pe=[B+O*.52,H+O*.26,K+O*.39],Fe=[B+xe(R)*O,H+O*(.58+N*.7),K+j(R)*O];pe(fe,be,Pe,Fe)}}function lt(r,l,u,c){let f=l.clone().sub(r).normalize(),g=new Z(0,0,1).cross(f).normalize(),M=f.clone().cross(g),S=(T,R,N)=>T.clone().addScaledVector(g,N*xe(R)).addScaledVector(M,N*j(R)).toArray();for(let T=0;T<6;T++){let R=T*$e/3,N=R+$e/3,G=C([5454636,6900022,4667695]),O=S(r,R,u),B=S(r,N,u),H=S(l,R,c),K=S(l,N,c);pe(G,O,B,H),pe(G,H,B,K)}}let mt=null;function V(r,l,u,c,f,g){let M=.01+.98*ct(j(l*72.42+u*352.3+c*159.72));for(let S=r;S<X.length/3;S++){let T=S*4,R=mt.pivot,N=mt.twig;R[T]=l,R[T+1]=u,R[T+2]=c,R[T+3]=M,N[T]=f.x,N[T+1]=f.y,N[T+2]=f.z,N[T+3]=+g}}function D(r,l,u,c,f,g=!1,M=null){let S=f===2,T=f===1,R=Z,N=new R(r,l,u),G=m()*6.28,O=(K,fe,be)=>new R(xe(K)*fe*c,be*c,j(K)*fe*c),B=T?[16762296,15108241,16756144,16765634]:S?[2643014,3895889,5537101,2379072]:[7441978,8954696,3761978,5538614],H=N;for(let K=0;K<9;K++){let fe=K/9,be=G+K*2.4,Pe=N.clone().add(O(G,.38*j(fe*4)+fe*.36,(.82+fe*2.37)*(S?1.41:1)));lt(H,Pe,c*(.157-.125*fe),c*(.143-.125*fe)),H=Pe;let Fe=(S?1.63-fe*1.25:1.72-.89*fe)*(.84+m()*.37),Ne=H.clone().add(O(be,.52*Fe,.24+m()*.33));lt(H,Ne,c*.068,c*.043);for(let st=-1;st<=1;st++){let Vt=be+st*.83,sn=Ne.clone().add(O(Vt,.61*Fe,(S?.07:.32)+m()*.42));lt(Ne,sn,c*.039,c*.009);for(let vn=0;vn<(g?1:3);vn++){let ci=sn.clone().add(O(Vt+vn*2.1,vn?.31:0,vn?.03:.17));vn&&lt(sn,ci,.016*c,.006*c);let ga=new Je(M?Qf[M.hue]:C(B)),mo=(g?.61:.31+m()*.23)*c,$l=mo*(S?.32:.72);for(let Bu=0;Bu<(g?v?17:32:Math.round((v?51:88)*(M?.dense||1)));Bu++){let np=m()*$e*2,Rv=Math.sqrt(m()),ku=m()*2-1,Mg=mo*Rv*Math.sqrt(1-ku*ku),zs=ci.x+Mg*xe(np),Gs=ci.z+Mg*j(np),Vs=ci.y+ku*$l,go=(g?v?.25:.201:(v?.065:.046)+m()*.085)*c,Sg=np+m()*1.6,xo=go*xe(Sg),_o=go*j(Sg),ip=ga.clone().multiplyScalar((.69+ku*.42+m()*.54)*(.7+.63*fe)),Pv=X.length/3,zu=S?.34:.56,sp=[zs-xo,Vs-go*.37,Gs-_o],Iv=[zs-_o*zu,Vs+go*.49,Gs+xo*zu],bg=[zs+xo,Vs+go*.48,Gs+_o],Lv=[zs+_o*zu,Vs+go*.09,Gs-xo*zu];if(pe(ip,sp,Iv,bg),pe(ip.multiplyScalar(.86),sp,bg,Lv),!g&&S)for(let xa of[-1,1])pe(ip,sp,[zs+xo-xa*_o*.55,Vs+go*.93,Gs+_o+xa*xo*.55],[zs+xa*_o*.2,Vs,Gs-xa*xo*.2]);if(!g&&T&&(!M||M.hue===0||M.hue===5)&&Bu%4===0){let xa=new Je(M?.hue===5?15517439:Bu%8?16769744:16098974);for(let rp=0;rp<5;rp++){let wg=rp*1.257,Gu=.054*xe(wg),Vu=.054*j(wg);pe(xa,[zs,Vs,Gs],[zs+Gu-.63*Vu,Vs+.034,Gs+Vu+.63*Gu],[zs+Gu+.63*Vu,Vs+.029,Gs+Vu-.63*Gu])}}mt&&V(Pv,zs,Vs,Gs,ci,S)}}}}}let le=new Mn;E.add(le);function Ue(){for(let l of le.children)l.geometry.dispose(),l.dispose?.();le.clear();for(let l=0;l<9;l++){D(0,-.18,0,1,l%3===0?2:0,!0);let u=re(null),c=new _r(u.geometry,ue,42);c.castShadow=c.receiveShadow=!0;let f=0;for(let g=0;g<33;g++){let M=m()*6.28,S=Ee+1.7+m()*14+1.5*j(6*M)**2,T=S*xe(M),R=S*j(M);if(rt(T,R)<.78)continue;let N=.74+m()*.78;c.setMatrixAt(f++,new Ft().makeRotationY(m()*6).scale(new Z(N,N,N)).setPosition(T,pt(T,R)-.12,R))}c.count=f,le.add(c)}for(let l=0;l<465;l++){let u=m()*6.28,c=Ee+.5+m()*4,f=xe(u)*c,g=j(u)*c;if(rt(f,g)<.56)continue;let M=.32+m()*.68;In(f,pt(f,g)+M*.2,g,M,M*.84,C([5343281,3304251,2651220,7051321]),95)}re(le);for(let l=0;l<(Se?1200:480);l++){let u=(m()*80-40)*je,c=vt(u)+(m()<.5?1:-1)*(zt(u)+m()*.8-.44),f=.065+m()**3*.32;Se&&l%2&&(c=os(u)+m()*.75-.46),!(rt(c,u)<-.5)&&ze(c,ot(-.12,pt(c,u)),u,f,f*.69,f*.81,C([7898239,11773842,6713201,13287332]))}re(le);let r=x;for(let l=0;l<6;l++){let u=l%2===0;oe(ie,4799538,0,1.04,0,.115,3.15,.115);let c=C([5343563,4357983,6656585,6917710,4424800]);for(let T=0;T<15;T++){let R=T*2.4+l,N=(1-T/15)*(u?1.36:1.43)+m()*.23,G=1.12+T*(u?.228:.162)+m()*.35,O=xe(R)*N,B=j(R)*N;pe(5587762,[0,G-.43,0],[O,G,B],[0,G-.29,.12]);for(let H=0;H<(v?18:28);H++){let K=m()*6.283,fe=Math.sqrt(m())*(u?.78:.91),be=O+xe(K)*fe,Pe=B+j(K)*fe,Fe=G+(.53-fe)*.62+(m()-.5)*(u?.36:.87),Ne=new Je(c).multiplyScalar((.52+.036*T)*(.5+m()*.73)),st=m()*6.28,Vt=.153+m()*.185,sn=xe(st)*Vt,vn=j(st)*Vt,ci=[be-sn,Fe-.09,Pe-vn],ga=[be-vn*.75,Fe+.14,Pe+sn*.75],mo=[be+sn,Fe+.07,Pe+vn],$l=[be+vn*.85,Fe-.14,Pe-sn*.85];pe(Ne,ci,ga,mo),pe(Ne.multiplyScalar(.77),ci,mo,$l)}}let f=(v?115:215)*(Se?1.56:1)|0,g=re(null),M=new _r(g.geometry,ue,f),S=0;for(let T=0;T<f;T++){let R=(T+m())/f*2*$e,N=Ee+3.4+m()**1.33*31+2*j(7*R)**2,G=xe(R)*N,O=j(R)*N;if(rt(G,O)<1.05)continue;let B=(.66+m()*.73)*(1+.19*j(3*R+O*.36));M.setMatrixAt(S++,new Ft().makeRotationY(m()*6.28).scale(new Z(B,B*(.88+m()*.37),B)).setPosition(G,pt(G,O)-.24,O))}M.count=S,M.receiveShadow=!0,le.add(M)}x=r}Ue(),await i(26,"\u5F15\u6EAA\u5165\u8C37");let Ae=[],Ge="",Be=1.8,ve=v?640:1280,we=document.createElement("canvas");we.width=we.height=ve;let Ve=new Ys(we),Y=we.getContext("2d");Ve.flipY=!1;let Te,ye;function ke(r,l){if(ct(r)>Ee+1||ct(l)>Ee+1)return-4;let u=Tt.parameters.widthSegments,c=u/Tt.parameters.width;return ye?.[Math.round(l*c+u/2)*(u+1)+Math.round(r*c+u/2)]??-4}function Ie(r,l){return ot(-rt(r,l),ke(r,l))}function He(){let r=_e.filter(S=>S[0]===11||S[0]===12),l=JSON.stringify(r);if(l===Ge)return;Ge=l,Ae=r,Y.fillStyle="black",Y.fillRect(0,0,ve,ve);let u=Tt.parameters.widthSegments,c=Tt.parameters.width/u,f=new Float32Array(Pt.count).fill(-4);for(let[S,T,R,N]of r)for(let G=Math.floor(u/2+(R-N-1)/c);G<=u/2+(R+N+1)/c;G++)for(let O=Math.floor(u/2+(T-N-1)/c);O<=u/2+(T+N+1)/c;O++){let B=G*(u+1)+O,H=N-ut(Pt.getX(B)-T,Pt.getZ(B)-R);f[B]=S===11?ot(f[B],H):St(f[B],-H)}let g=u+1;for(let S=0;S<f.length;S++)f[S]<.007&&(f[S]=-4);for(let S of[0,f.length-1]){let T=S===0?1:-1,R=T*g;for(let N=S+T+R;N>g&&N<f.length-g-1;N+=T)f[N]<0&&(f[N]=ot(f[N],St(0,f[N-T])-c,St(0,f[N-R])-c,St(0,f[N-R-T])-1.414*c,St(0,f[N-R+T])-1.414*c))}ye=f;let M=Y.createImageData(ve,ve);for(let S=0;r.length&&S<ve;S++)for(let T=0;T<ve;T++){let R=(S*ve+T)*4,N=ke(T*160/ve-80,S*160/ve-80);M.data[R]=Et((N+.54)*225,0,255),M.data[R+3]=255}Y.putImageData(M,0,0);for(let S=0;S<Pt.count;S++){let T=f[S];Pt.setY(S,T<-.57?Sn[S]:St(Sn[S],-.49*Et(T/.57,-1,1)+ot(0,-T-.36)*1.48)),T>-.39?Tt.attributes.color.setXYZ(S,.52,.38,.22):Tt.attributes.color.setXYZ(S,It[S*3],It[S*3+1],It[S*3+2])}if(Te&&(E.remove(Te),Te.geometry.dispose(),Te=null),r.length){let S=x;for(let T=0;T<f.length;T++){if(f[T]>-.15||f[T]<-.36)continue;x=1+T*683;let R=Pt.getX(T),N=Pt.getY(T),G=Pt.getZ(T);if(m()<.29){let O=.057+.16*m();oe(Xe,C([9014137,11246206,7831932,11841443]),R,N-.025,G,O,O*.71,O*.82,m()*.53,m()*6)}else if(m()<.15)for(let O=0;O<9;O++){let B=R+.16*m(),H=G+.16*m();pe(C([6655288,9480504,3437394]),[B-.024,N-.08,H],[B+.035,N-.08,H+.022],[B+.17*j(O),N+.19+m()*.31,H+.15*xe(O)])}}X.length&&(Te=re()),x=S}Ve.needsUpdate=!0,Pt.needsUpdate=!0,Tt.attributes.color.needsUpdate=!0,Tt.computeVertexNormals()}let tt={value:new an(0,0,0,0)},xt={value:0},Oe={value:0},at=document.createElement("canvas");at.width=at.height=640;let gt=at.getContext("2d"),qe=new Ys(at);qe.flipY=!1;function Xt(r){gt.resetTransform(),gt.translate(160,160),gt.scale(.5,.5),gt.fillStyle="#fff",gt.fillRect(-320,-320,1280,1280),gt.fillStyle="#000";for(let[l,u,c,f]of r){if(l===17){gt.fillRect(320+8*u-8.64,320+8*c-8.64,17.28,17.28);continue}[0,1,6,24,35,37].includes(l)&&(gt.beginPath(),gt.arc(320+8*u,320+8*c,l===35?21:l===6?4.7:l===24?17:l===1?8:11,0,$e*2),gt.fill())}qe.needsUpdate=!0}let Ln=new Ka({vertexColors:!0,side:Rn});Ln.onBeforeCompile=r=>{r.uniforms.puff=tt,r.uniforms.pointer=eu,r.uniforms.lakes={value:Ve},r.uniforms.breeze=ru,r.uniforms.tick=xt,r.uniforms.trim={value:qe},r.vertexShader=`uniform vec4 puff;uniform float tick;uniform vec3 pointer;uniform sampler2D trim;uniform sampler2D lakes;uniform float breeze;attribute float bend;
`+r.vertexShader.replace("#include <begin_vertex>",`
vec3 transformed=position;
float wind=sin(position.z*1.7+position.x*.9+tick*1.8)+.42*sin(4.*position.x+tick*3.);
transformed.x+=bend*wind*.24*breeze;
vec2 fromGust=position.xz-puff.xy;
transformed.xz+=puff.zw*bend*exp(-dot(fromGust,fromGust)*.055)*1.36;
vec2 delta=position.xz-pointer.xy;
transformed.xz+=delta*bend*pointer.z*exp(-dot(delta,delta)*1.6)*1.85;
transformed.y-=smoothstep(.07,.35,texture2D(lakes,position.xz/160.+.5).r)*1.6;
transformed.y-=(1.-texture2D(trim,position.xz/160.+.5).r)*1.72;
`),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
 normal *= faceDirection;`)};let hi;function pl(){hi&&(E.remove(hi),hi.geometry.dispose());let r=[];function l(c,f,g,M,S,T,R){let N=m()*6.28,G=S*xe(N),O=S*j(N);X.push(c-G,f,g-O,c+G,f,g+O,c+T,f+M,g+.16*M),r.push(0,0,M),Me.set(R);let B=.83+m()*.35;for(let H of[.38,.52,1.64])W.push(Me.r*H*B,Me.g*H*B,Me.b*H*B)}for(let c=0;c<(v?78500:216e3);c++){let f=(m()*80-40)*je,g=(m()*80-40)*je,M=rt(f,g);if(M<.28||f*f+g*g>1632*je**2)continue;let S=pt(f,g)-.039,T=j(f*1.44+g*.95)+.65*xe(g*2-f)+.35*j(f*4+g*4),R=(.172+m()*.19)*(1+.27*T)*(M<.8?1.5:1),N=T>.82?9943381:T<-.45?3703892:6723905;for(let G=0;G<(v?3:5);G++)l(f+m()*.16,S,g+m()*.13,R*(.53+m()*.62),(v?.025:.014)+m()*.016,R*(m()*.69-.085),N);if(c%(v?45:76)===0){let G=C([16776166,16763704,16448245,12948223]);for(let O=0;O<5;O++){let B=f+m()*.42,H=g+m()*.43,K=S+R+.08+m()*.13;G===12948223&&(K+=.14);for(let fe=0;fe<4;fe++){let be=xe(fe*1.57)*.065,Pe=j(fe*1.57)*.065;pe(G,[B,K,H],[B+be-Pe*.47,K+.04,H+Pe+be*.47],[B+be+Pe*.47,K+.053,H+Pe-be*.47]),r.push(R,R,R)}}}}for(let c=0;c<540;c++){let f=m()*6.28,g=Ee+.3+m()*3,M=xe(f)*g,S=j(f)*g;if(c<190&&(S=(m()*80-40)*je,M=vt(S)+(zt(S)+.34+m()*.53)*(m()>.5?1:-1)),Se&&c>=190&&c<360&&(M=os(S)-.36-m()*.49),rt(M,S)<.22||ct(S-1)<1.15)continue;let T=pt(M,S)-.08,R=.26+m()*.55;for(let N=0;N<24;N++){let G=N*2.4,O=R*(.38+m()*.67),B=xe(G)*O*.76,H=j(G)*O*.76,K=.04,fe=[M,T,S],be=[M+K,T,S+K],Pe=[M+B*.36,T+O*.69,S+H*.36],Fe=[Pe[0]+K,Pe[1],Pe[2]+K],Ne=[M+B,T+O,S+H],st=C([3700295,6133806,2787686]);pe(st,fe,be,Pe),pe(st,be,Pe,Fe),pe(C([11912524,7976529,7253588]),Pe,Fe,Ne),r.push(0,0,O*.45,0,O*.45,O*.45,O*.45,O*.45,O)}}if(Se)for(let c=0;c<24;c++){let f=-32+c*3.72+m()*2;for(let g=0;g<18;g++){let M=f+m()*2.6,S=os(M)-.26-m()*.53;if(rt(S,M)<.16||ut(S,M)>77)continue;let T=pt(S,M)-.08,R=.45+m()*.88,N=m()*.41-.06,G=[S,T,M],O=[S+.027,T,M+.019],B=[S+N,T+R,M+.12];pe(8886097,G,O,B),r.push(0,0,R);let H=[B[0]-.046,B[1]-.14,B[2]],K=[B[0]+.078,B[1]+.17,B[2]+.05];pe(g%3?13742710:15325085,H,[B[0]+.051,B[1]-.11,B[2]],K),r.push(R*.87,R*.87,R*1.15)}}hi=re(E,Ln),hi.castShadow=!1;let u=hi.geometry.attributes.normal;for(let c=0;c<u.count;c++)u.setXYZ(c,.18*j(c*.34),1,.22);hi.geometry.setAttribute("bend",new kt(r,1)),r.length=0}pl(),bn.receiveShadow=!0,dn.receiveShadow=!0;let on=v?256:384,Jc=160/on,Wn=new Float32Array(on*on),Qs=Wn.slice(),fi=new Uint8Array(Wn.length),eo=-1,er=0,Ar=new Gr(Wn,on,on,al,Ui);Ar.minFilter=Ar.magFilter=w.extensions.has("OES_texture_float_linear")?ti:Hn;let wn={value:0},Go={value:0},Vo={value:new Z},Er={value:1},Kc={value:0},ml={value:0},Ho={value:0},gl=0;function Wo(r,l,u){let c=Math.floor((r/160+.5)*on),f=Math.floor((l/160+.5)*on),g=c+f*on;if(!(c<2||f<2||c>=on-2||f>=on-2||!fi[g]||wn.value>.65)){Wn[g]+=u;for(let M of[-1,1,-on,on])fi[g+M]&&(Wn[g+M]+=u*.34)}}function jf(r){if(eo!==Ge){eo=Ge,Wn.fill(0),Qs.fill(0);for(let l=1;l<on-1;l++)for(let u=1;u<on-1;u++)fi[u+l*on]=+(Ie((u+.5-on/2)*Jc,(l+.5-on/2)*Jc)>.015)}if(wn.value>.98){er=r;return}if(er=ot(r-110,er),!(r-er<32)){for(;r-er>=32;){if(er+=32,Go.value)for(let l=0;l<30;l++)Wo(Math.random()*62-31,Math.random()*62-31,.07);for(let l=on;l<Wn.length-on;l++)if(fi[l]){let u=Wn[l],c=(Wn[l-1]-u)*fi[l-1]+(Wn[l+1]-u)*fi[l+1]+(Wn[l-on]-u)*fi[l-on]+(Wn[l+on]-u)*fi[l+on];Qs[l]=Et((2*u-Qs[l]+.369*c)*.978,-1,1)}[Wn,Qs]=[Qs,Wn]}Ar.image.data=Wn,Ar.needsUpdate=!0}}function $c(r,l){!l||Ie(l.x,l.z)<0||wn.value>.69||r.timeStamp-gl<52||(Wo(l.x,l.z,r.buttons?.48:.21),(r.buttons||r.timeStamp-gl>200)&&Bs("water"),gl=r.timeStamp)}dn.material.transparent=!0,dn.material.opacity=.94,dn.material.roughness=.22,dn.material.onBeforeCompile=r=>{Object.assign(r.uniforms,{plain:Le,lakeMask:{value:Ve},tick:xt,mirrorTex:{value:Yd.texture},viewport:{value:$0},waveMap:{value:Ar},freeze:wn,raining:Go,sunDir:Vo,sunStrength:Er}),r.vertexShader=`varying vec3 riverPos;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
riverPos=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`
uniform sampler2D lakeMask,mirrorTex,waveMap;
uniform vec2 viewport;
uniform float tick,freeze,raining,sunStrength,plain;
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
`+r.fragmentShader.replace("#include <color_fragment>",`
vec2 P0=riverPos.xz;
float z=P0.y,ux=P0.x-1.2-3.4*sin(.235*z+.5)-.65*sin(.52*z);
float lake=texture2D(lakeMask,P0/160.+.5).r;
if(plain>.5){
 ux=P0.x-32.-.31*z-2.3*sin(z*.11)-.6*sin(z*.24);
 float bend=max(0.,-z-11.);
 float shelf=P0.x-34.-4.*cos(z*.079+.6)-2.*sin(.21*z)-bend*bend*.037;
 lake=max(lake,smoothstep(-.28,1.75,shelf));
}
float d=1.58+.18*cos(.61*z)-abs(ux);
float depthMix=max(smoothstep(-.06,1.65,d),smoothstep(.46,1.,lake)*.86);
vec2 uv=mix(vec2(ux,z),P0,lake),q=P0/160.+.5;
vec2 dx=vec2(1./${on}.,0.);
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
 #include <opaque_fragment>`)};function U(r,l,u,c){let f=X.length/3,g=(M,S,T)=>[M*(l-.39*S),r+c*(.78*S*S+.22*S)+.29*M**4*(1-S),T*u*(1-S)];for(let M of[-1,1])for(let S=0;S<24;S++)for(let T=0;T<6;T++){let R=S/12-1,N=T/6,G=g(R,N,M),O=g(R+1/12,N,M),B=g(R+1/12,N+1/6,M),H=g(R,N+1/6,M),K=S%2?ni:4807539;sd(K,G,O,B,H,T,Math.max(.84,u*.93));let fe=G.map((Pe,Fe)=>Pe+[.022,.033,0][Fe]),be=H.map((Pe,Fe)=>Pe+[.022,.033,0][Fe]);if(pe(Zt,G,H,be),pe(Zt,G,fe,be),!T){let Pe=[G[0],G[1]-.12,G[2]],Fe=[O[0],O[1]-.12,O[2]];pe(ni,G,O,Pe),pe(ni,O,Fe,Pe)}if(S===0||S===23){let Pe=S?O:G,Fe=S?B:H;ee(Zt,...Pe,.12,.14,u/5,0,0,M*Math.atan((Fe[1]-Pe[1])*6/u))}}for(let M of[-1,1]){for(let S=-12;S<=12;S++){let T=S/12;oe(ie,5399417,T*l,r+.29*T**4-.05,M*u,.054,.12,.054,0,0,$e/2)}for(let S=-8;S<=8;S++)ee(10311732,S*l/10,r-.138+.095*(S/8)**4,M*u*.86,.068,.096,.35)}ee(Zt,0,r+c,0,2*l-.43,.17,.19);for(let M of[-1,1])ee(ni,M*(l-.22),r+c+.1,0,.45,.15,.18,M*.48);Zo.push([f,X.length/3])}function $(r,l,u){for(let c=0;c<8;c++)ee(16290859,r+.153*xe(c*$e/4),l,u+.153*j(c*$e/4),.016,.31,.019);oe(ie,te,r,l,u,.155,.31,.155);for(let c of[-1,1])ee(16430917,r,l+c*.17,u,.16,.052,.16);ee(te,r,l-.27,u,.04,.19,.04)}function ge(r=!1){ee(Wt,0,-.12,0,3.24,.69,2.56),ee(14866365,0,.25,0,3.32,.12,2.64);for(let l=0;l<3;l++)ee(Wt,0,.21-.094*l,1.38+l*.16,1.25,.15,.24);if(!r){ee(16773329,0,1.1,-.18,2.86,1.67,1.91);for(let l of[-.91,0,.91]){let u=l?.8:1.47,c=l?1.23:1.04;ee(Ct,l,c,.81,.74,u,.09),ee(l?16760164:10768949,l,c,.868,.61,u-.11,.055);for(let f=-2;f<=2;f++)ee(Ct,l+f*.134,c,.91,.036,u,.04);for(let f of[-.17,.17])ee(Ct,l,c+f,.91,.68,.04,.045)}for(let l of[-1,1]){ee(Ct,l*1.45,1.14,-.22,.07,.82,.89),ee(16764021,l*1.49,1.14,-.22,.04,.68,.73);for(let u=-2;u<=2;u++)ee(Ct,l*1.52,1.14,-.22+u*.15,.05,.7,.038)}}for(let l of[-1,1]){for(let u of[-1,1])ee(Ct,l*1.41,1.15,u*1.08,.16,1.79,.16),ee(Wt,l*1.41,.41,u*1.08,.24,.25,.24),ee(te,l*1.41,1.87,u*1.08,.34,.16,.28);if(ee(Ct,0,1.94,l*1.09,3.46,.18,.19),$(l*1.13,1.64,1.28),r)for(let u of[.65,.91])ee(te,l*1.41,u,0,.12,.1,2.14)}ee(Ct,0,2,0,3.2,.14,2.35),U(2.03,1.98,1.56,1.03),r&&(ee(Ct,0,3,0,1.7,.58,1.16),U(3.22,1.28,1.04,.8))}function ce(){for(let r=-12;r<=12;r++){let l=r*.24,u=.91-.51*(r/12)**2,c=-.37*r/12;ee(r%2?12154948:13142613,l,u,0,.238,.14,1.5,c);for(let f of[-1,1])ee(te,l,u+.65,f*.69,.265,.084,.09,c),ee(Ct,l,u+.31,f*.69,.265,.07,.07,c),r%3||(ee(te,l,u+.33,f*.69,.11,.8,.11),ee(16760933,l,u+.76,f*.69,.14,.095,.14),ee(Ct,l,u-.54,f*.59,.17,1,.17))}}function he(){for(let r=0;r<23;r++){let l=m()*.98-.49,u=m()*.93-.465,c=m()*.31+.26,f=C([16764728,16744523,16773583,16756148,16777204]);ee(5669434,l,c/2,u,.014,c,.014);for(let g=0;g<5;g++){let M=1.257*g;oe(de,f,l+.056*xe(M),c,u+.056*j(M),.064,.026,.04,.36,-M)}Re(16755494,l,c+.024,u,.041,.035,.041);for(let g of[-1,1])oe(de,6725683,l+g*.053,c*.54,u,.11,.022,.046,g*.65,r)}}let We=new vr(1,14,10),me=(...r)=>oe(We,...r);function ze(r,l,u,c,f,g,M){let S=new Ja(1,2),T=S.attributes.position,R=m()*5;for(let N=0;N<T.count;N++){let G=T.getX(N),O=T.getY(N),B=T.getZ(N),H=.97+.09*j(G*4+R)*xe(B*3+O*3)+.055*xe(6*B+R);T.setXYZ(N,G*H,Math.tanh(O*1.58)*H,B*H)}S.computeVertexNormals(),oe(S,M,r,l,u,c,f,g,0,m()*.6),S.dispose()}function Ye(){for(let r=0;r<6;r++){let l=r?.09+m()*.21:.54,u=r?.53*xe(r*2):0,c=r?.52*j(r*2):0;if(ze(u,l*.31,c,l,l*(.66+m()*.7),l*.78,C([7764334,9603959,6845048,10658711])),r%2===0)for(let f=0;f<10;f++)Re(7570241,u+l*.82*xe(f),l*.66,c+l*.48*j(f),l*.19,l*.14,l*.17)}}function nt(){let r=C([12956304,12429704,14207145,12236452]);ze(0,.025,0,.486,.097,.39,r);for(let l=0;l<7;l++){let u=m()*6.28;ze(.51*xe(u),.015,.42*j(u),.041+m()*.058,.042,.055,9799541)}}function bt(){for(let[r,l,u]of[[.04,.27,.24],[.2,.201,.095],[.31,.139,.17]])oe(ie,Wt,0,r,0,l,u,l);oe(ie,Ct,0,1,0,.068,1.46,.068),ee(Ct,.22,1.72,0,.81,.09,.096),ee(Ct,.14,1.56,0,.46,.07,.068,.76);for(let r of[.48,1.62,1.8])oe(ie,11434808,0,r,0,.085,.054,.085);me(13054488,.43,1.34,0,.219,.263,.219);for(let r=0;r<12;r++){let l=r*$e/6;me(15816993,.43+.183*xe(l),1.34,.183*j(l),.048,.232,.048)}for(let r of[1.09,1.59])oe(ie,13670201,.43,r,0,.129,.067,.129);for(let r=-3;r<=3;r++)ee(te,.43+r*.012,.95,0,.01,.24,.012,r*.035)}function Dt(){for(let[l,u,c]of[[0,1.92,.32],[.19,1.79,.1],[.27,1.69,.12]])oe(Qe,Wt,0,l,0,u,c,u);for(let l=0;l<6;l++){let u=l*$e/3,c=1.45*j(u),f=1.45*xe(u);oe(ie,9845543,c,1.46,f,.107,2.36,.107);for(let M of[.46,2.48])oe(ie,14725729,c,M,f,.15,.16,.15);let g=u+$e/6;for(let M of l===5||l===0?[2.55]:[.64,1,2.55])ee(Ct,1.26*j(g),M,1.26*xe(g),1.49,.106,.14,0,g)}let r=X.length/3;for(let l=0;l<54;l++){let u=function(c,f){let g=c*$e/27,M=2.24*(1-f)*(.868/xe((c%9/9-.5)*$e/3));return[M*j(g),2.64+1.7*f*f+.38*(1-f)*(.5+.5*xe(6*g))**4,M*xe(g)]};for(let c=0;c<8;c++){let f=u(l,c/8),g=u(l+1,c/8),M=u(l+1,(c+1)/8),S=u(l,(c+1)/8),T=l%9===0?7375247:l%2?2704721:3759205;sd(T,f,g,M,S,c,1.28),c||Re(Zt,...f,.138,.08,.13)}}oe(ie,9990966,0,4.36,0,.09,.56,.09),me(15054423,0,4.61,0,.15,.22,.15),Zo.push([r,X.length/3])}let Qe=new Zs(1,1,1,6);function Nt(){for(let r=0;r<10;r++)ze(.52*xe(r*.628),.066,.52*j(r*.628),.18,.155,.16,6841688);for(let r=0;r<6;r++)oe(ie,5846049,0,.16+r*.042,0,.084,.87,.084,$e/2,r*1.6)}function Dn(){Nn([[-.545,.304,0,0],[-.42,.21,.125,.102],[-.23,.147,.225,.192],[.015,.141,.249,.218],[.225,.179,.193,.19],[.355,.202,.09,.115],[.39,.19,0,0]],(c,f)=>new Je(13285788).lerp(new Je(16774879),.55+f*.44));for(let c of[-1,1]){me(16775921,.17*c,.207,-.064,.103,.141,.302,0,c*.12,-.18);for(let f=0;f<9;f++){let g=f/9;me(f%2?15654853:16774881,c*(.238-.105*g*g),.182+.064*j(g*3),.016-.34*g,.039,.053,.149,0,c*.35,.33)}for(let f=0;f<3;f++)me(16774879,c*(.04+f*.036),.238,-.359,.057,.048,.18,0,-c*.17,.42)}let l=re(null);me(16774879,0,.103,0,.123,.19,.121,0,0,.29),me(16775915,0,.238,.067,.169,.179,.176),me(15108132,0,.197,.263,.094,.042,.121),me(16759606,0,.211,.284,.096,.029,.11);for(let c of[-1,1])me(10180124,c*.032,.239,.246,.009,.006,.016),me(2431255,c*.137,.261,.165,.029,.034,.029),me(16777215,c*.152,.275,.181,.008,.008,.008);let u=re(l);return u.name="neck",u.position.set(0,.278,.193),l}function Qt(r=!1){Nn([[-.417,.052,0,0],[-.36,.054,.035,.051],[-.188,.054,.077,.102],[.044,.054,.13,.129],[.213,.049,.117,.101],[.312,.036,.087,.07],[.388,.028,0,0]],(c,f,g)=>{let M=.5+.5*j(g.z*28+g.x*17+1.2*j(21*g.x)+j(g.z*45)),S=f<-.1||M<.47?16774876:g.z<.01&&g.z>-.12?2565418:15751961;return r&&(S=f<-.26?14801318:f>.53?2184532:6526855),new Je(S).multiplyScalar(.88+.2*f+.12*xe(128*g.z))});for(let c of[-1,1]){me(16760160,c*.091,.078,.266,.031,.034,.031),me(1515814,c*.105,.09,.272,.024,.023,.021),me(16775921,c*.119,.104,.275,.007,.007,.007),me(r?14271095:16755526,c*.157,.061,.044,.057,.013,.112,0,-c*.59);for(let f=0;f<6;f++)me(16770720,c*(.137+f*.009),.073,.058-f*.012,.0026,.003,.07,0,-c*.61)}me(16764557,0,.158,-.027,.014,.055,.146,0,0,-.04);let l=re(null);for(let c of[-1,1])for(let f=0;f<7;f++){let g=f/7;me(r?f%2?4096367:11717772:f%2?16755539:16767121,c*(.04+.052*g),.004,-.088-.027*g,.024,.019,.112+.032*g,0,-c*(.31+.48*g))}let u=re(l);return u.position.set(0,.055,-.344),u.name="fin",l}function en(){let r=Cr(!1,!0);for(let c of["head","tail"])r.remove(r.getObjectByName(c));me(13142600,0,.142,.224,.251,.244,.253),me(16773332,0,.106,.392,.163,.121,.139),me(16773072,0,.246,.435,.037,.111,.033,0,0,-.58),me(2432289,0,.144,.507,.068,.046,.039),me(15499640,0,.021,.476,.042,.054,.022);for(let c of[-1,1])me(8405802,c*.224,.202,.158,.09,.177,.128,c*.31),me(3481884,c*.125,.207,.425,.033,.04,.037),me(16777215,c*.132,.225,.448,.011,.011,.011),me(16041612,c*.124,.286,.385,.053,.021,.029,c*.22);let l=re(r);l.name="head",l.position.set(0,.642,.325);for(let c=0;c<14;c++){let f=c*.189;me(c>9?16772550:14195542,0,.199*j(f),-.161*(1-xe(f))*.33-.168*j(f*1.43),.059,.062,.063)}let u=re(r);return u.name="tail",u.position.set(0,.608,-.475),me(1405540,0,.63,.355,.221,.066,.193),me(15250254,0,.553,.546,.046,.054,.017),re(r),r}function $n(r,l){for(let u of[.61,.46,.31])for(let c=0;c<12;c++){let f=c*$e/6,g=r+xe(f)*u,M=l+j(f)*u;if(si([15,g,M,0])&&Ie(g,M)>.24&&ut(g,M)<Ee-.16&&!_e.some(([S,T,R])=>[14,15,43].includes(S)&&ut(g-T,M-R)<.31))return[15,g,M,0,{young:!0}]}}function et(r,l,u,c,f,g){let M=l===15||l===43,S=!!_e[r.userData.index][4]?.young;if(r.visible=wn.value<.67||l===14,l===14&&wn.value>=.67){if(!r.userData.winter){r.userData.winter=!0;e:for(let Fe=.75;Fe<10;Fe+=.45)for(let Ne=0;Ne<20;Ne++){let st=u+Fe*j(Ne*.314),Vt=c+Fe*xe(Ne*.314);if(Ie(st,Vt)<-.51&&si([14,st,Vt,0])&&ut(st,Vt)<Ee-.5){r.position.set(st,pt(st,Vt),Vt);break e}}}r.position.y=ot(.03,pt(r.position.x,r.position.z)),r.rotation.z=0,r.children[1].visible=!1,r.children[0].rotation.y=.41*j(f*.0016);return}if(l===14&&(r.userData.winter&&(r.userData.winter=!1,r.position.set(u,0,c)),r.children[1].visible=!0),!r.visible)return;let T=f*(M?87e-5:48e-5)+u*2+c,R=r.position,N=u,G=c;for(let Fe of[1,.73,.48,.26]){let Ne=u+xe(T)*Fe,st=c+j(T)*Fe*.86;if(si([l,Ne,st,0])&&Ie(Ne,st)>.3){N=Ne,G=st;break}}let O=N-R.x,B=G-R.z,H=Math.atan2(O,B),K=H-r.rotation.y;ut(O,B)>.03&&(r.rotation.y+=Et(Math.atan2(j(K),xe(K)),-g*3.4,g*3.4));let fe=St(ut(O,B),g*(M?.84:.48)),be=R.x+j(r.rotation.y)*fe,Pe=R.z+xe(r.rotation.y)*fe;if(si([l,be,Pe,0])&&Ie(be,Pe)>.21?(R.x=be,R.z=Pe):r.rotation.y+=g*2.3,R.y=(M?S?-.027:-.055:0)+.012*j(T*12),r.rotation.z=.046*j(9*T),M)r.children[0].rotation.y=.49*j(f*.009+u);else{let Fe=r.children[0];Fe.rotation.x=.08*j(T*11)+1.59*Math.pow(ot(0,xe(T*2.7)),26),Fe.rotation.y=.26*j(4*T),r.children[1].scale.setScalar(1.14+.14*j(9*T)),j(T*8)>.9&&Wo(R.x,R.z,.03)}}function jn(){qt.updateMatrixWorld(!0);let r=qt.children.filter(c=>c.visible&&[14,16,21,27,30,44,45].includes(_e[c.userData.index][0])),l=hs.intersectObjects(r,!0)[0]?.object;for(;l&&l.parent!==qt;)l=l.parent;if(!l){let c=ot(.28,_n/a*9);for(let f of r){let g=hs.ray.distanceToPoint(f.position.clone().addScaledVector(new Z(0,1,0),.59*f.scale.y));g<c&&(l=f,c=g)}}if(!l)return!1;let u=_e[l.userData.index][0];return l.userData.greet=performance.now(),Ds?(ht("\u70B9\u51FB\u53F3\u4E0A\u89D2\u5587\u53ED\uFF0C\u542C"+pn[u]+"\u7684\u53EB\u58F0"),!0):(Ei.state==="suspended"&&Ei.resume(),tr(u),!0)}let Gt=-1e3;function tr(r){let l=Ei,u=l.currentTime;if(u-Gt<.24)return;Gt=u;let c=r===21,f=r===16,g=r===14,M=r===44?[[0,.54,578,895,417]]:r===45?[[0,.49,604,1077,860],[.59,.21,814,1050,855]]:r===30?[[0,.105,490,715,390],[.16,.105,502,760,370],[.32,.21,442,880,306]]:c?[[0,1.45,91,142,84]]:f?[[0,.32,585,1090,608],[.41,.19,713,974,645]]:g?[[0,.19,219,362,227],[.26,.16,258,366,237]]:[[0,.22,185,361,126],[.29,.25,201,327,119]];for(let[S,T,R,N,G]of M){let O=u+S,B=l.createOscillator(),H=l.createGain(),K=l.createBiquadFilter();B.type=f?"triangle":"sawtooth",B.frequency.setValueAtTime(R,O),B.frequency.exponentialRampToValueAtTime(N,O+T*(c?.44:.19)),B.frequency.exponentialRampToValueAtTime(G,O+T),K.type="lowpass",K.frequency.value=r===30?1970:c?539:f?2470:g?1400:911,K.Q.value=g?5:2,H.gain.setValueAtTime(1e-4,O),H.gain.exponentialRampToValueAtTime(f?.095:.18,O+T*.14),H.gain.setValueAtTime(.13,O+T*.49),H.gain.exponentialRampToValueAtTime(1e-4,O+T),B.connect(K).connect(H).connect(da),B.start(O),B.stop(O+T+.01),Yn(S,T,c?195:f?1500:701,1,c?.09:.16,!0)}}function Nn(r,l){let u=6*(r.length-1),c=28,f=[],g=[],M=[];function S(N,G){let O=N/u*(r.length-1),B=St(r.length-2,Math.floor(O)),H=O-B,[K,fe,be,Pe]=r[B].map((Ne,st)=>{let Vt=r[ot(B-1,0)][st],sn=r[B+1][st],vn=r[St(B+2,r.length-1)][st];return Ne+.5*H*(sn-Vt+H*(2*Vt-5*Ne+4*sn-vn+H*(3*(Ne-sn)+vn-Vt)))}),Fe=G*2*$e/c;return new Z(ot(0,be)*xe(Fe),fe+j(Fe)*ot(0,Pe),K)}for(let N=0;N<=u;N++)for(let G=0;G<c;G++){let O=S(N,G),B=S(N,G+1).sub(S(N,G-1)).cross(S(St(N+1,u),G).sub(S(ot(N-1,0),G))).normalize();N===u?B.set(0,0,1):N===0&&r[0][2]===0&&B.set(0,0,-1),f.push(O),g.push(B),M.push(l(N/u,j(G*2*$e/c),O).multiplyScalar(.96+.08*m()))}let T=[];function R(N){X.push(...f[N].toArray()),W.push(...M[N].toArray()),T.push(...g[N].toArray())}z.push([X.length,T]);for(let N=0;N<u;N++)for(let G=0;G<c;G++){let O=N*c+G,B=N*c+(G+1)%c;for(let H of[O,B,B+c,B+c,O+c,O])R(H)}}function Cr(r,l=!1){let u=l?14193230:r?11297074:13324826,c=r?6108453:3351588,f=16772041,g=r?.746:.558,M=r?.424:.341,S=r?.19:l?.144:.119;if(Nn(r?[[-.74,.76,0,0],[-.657,.749,.21,.231],[-.5,.758,.312,.319],[-.27,.722,.318,.326],[.025,.705,.345,.368],[.288,.732,.33,.362],[.441,.793,.304,.367],[.567,.812,.23,.285],[.69,.841,.155,.197],[.764,.9,0,0]]:[[-.574,.582,0,0],[-.481,.574,.138,.166],[-.33,.565,l?.214:.18,.209],[-.166,.576,l?.203:.155,l?.209:.163],[.1,.535,.18,.209],[.29,.554,.21,.239],[.413,.6,.186,.223],[.498,.65,.132,.163],[.55,.671,0,0]],(O,B,H)=>new Je(u).lerp(new Je(r?14986354:f),kn.smoothstep(-B,.52,.94)*(r?.58:.98)).multiplyScalar(1-.26*ot(0,B)**5)),!r)for(let O=0;O<72;O++){let B=O*2.4,H=.14*xe(B),K=.434+.056*j(B);pe(16772046,[H-.033,.643,K],[H+.033,.638,K],[H*.88,.311+.15*m(),K+.033])}if(r){for(let O=0;O<24;O++){let B=O*$e/12;ee(O%3?2249815:14722888,.301*xe(B),.798+.352*j(B),.473,.092,.045,.072,B+$e/2)}oe(q,14651953,0,.435,.586,.087,.126,.087),me(16765537,0,.387,.586,.095,.03,.095),me(4533798,0,.355,.585,.026,.03,.026),me(15839627,0,.401,-.235,.146,.106,.161);for(let O of[-1,1])for(let B of[-1,1])me(14587244,O*.073,.316,-.236+B*.054,.022,.048,.023)}let R=re(null);function N(O,B,H,K,fe){let be=re(O);return be.name=B,be.position.set(H,K,fe),be}for(let O of[-1,1])for(let B of[-1,1]){let H=g-.026,K=H*.52;me(u,0,-K*.39,0,r?.111:.073,K*.82,r?.148:.1,0,0,-O*.16),me(l?15117419:r?8667679:9714711,0,-K*.77,.004,r?.069:.046,K*.43,r?.074:.06,0,0,O*.16);let fe=N(R,"leg"+B+":"+O,S*B,H,O*M),be=H-K;if(me(l?f:c,0,-be*.426,0,r?.051:.035,be*.576,r?.058:.042,0,0,-O*.09),me(r?12618588:c,0,-be*.75,.013,r?.055:.036,.062,.04),r)for(let Pe of[-1,1])me(3747112,Pe*.036,-be+.047,.033,.037,.052,.092);else me(l?f:2497303,0,-be+.038,.03,.046,.042,.075);N(fe,"shin",0,-K,0)}Nn(r?[[0,.075,.136,.171],[.16,.153,.226,.237],[.31,.15,.246,.237],[.442,.098,.193,.188],[.573,.033,.154,.119],[.64,.028,.102,.092],[.66,.027,0,0]]:[[0,.02,.145,.15],[.165,.147,.187,.197],[.273,.17,.203,.198],[.379,.15,.16,.139],[.49,.127,.083,.079],[.591,.119,.048,.05],[.62,.118,0,0]],(O,B,H)=>new Je(u).lerp(new Je(f),kn.smoothstep(-B,.08,.64)).lerp(new Je(r?14524021:16765595),kn.smoothstep(O,.67,.93)*.55)),me(r?5322545:2169122,0,r?.04:.129,r?.625:.594,r?.152:.047,r?.079:.033,r?.064:.042);for(let O of[-1,1]){if(r){me(2694426,O*.076,.058,.681,.027,.019,.012),me(u,O*.289,.263,.205,.134,.061,.078,O*.29),me(14062960,O*.304,.267,.244,.09,.04,.055,O*.29);let fe=new Za([[.141,.299,.237],[.275,.348,.22],[.38,.453,.238],[.406,.553,.299]].map(([be,Pe,Fe])=>new Z(O*be,Pe,Fe)));for(let be=0;be<9;be++){let Pe=be/9,Fe=fe.getPoint(Pe),Ne=fe.getPoint((be+1)/9),st=new Zs(.074*(1-(be+1)/9),.074*(1-Pe),Fe.distanceTo(Ne)*1.05,12);st.applyQuaternion(new Hi().setFromUnitVectors(new Z(0,1,0),Ne.clone().sub(Fe).normalize())),oe(st,be>6?6901822:15324584,...Fe.lerp(Ne,.5).toArray(),1,1,1),st.dispose()}for(let be=0;be<48;be++){let Pe=O*.155*m(),Fe=.33+.041*m();pe(be%2?10048044:12546875,[Pe-.029,Fe,.346],[Pe+.028,Fe,.352],[Pe+.024*O,Fe-.12*m(),.469])}}else{let fe=[O*.045,.313,.307],be=[O*.228,.238,.277],Pe=[O*.181,.527,.202],Fe=[O*.122,.27,.125];pe(c,fe,be,Pe),pe(u,be,Fe,Pe),pe(u,Fe,fe,Pe),pe(15970962,[O*.076,.323,.313],[O*.198,.283,.292],[O*.171,.464,.241]);for(let Ne=0;Ne<32;Ne++){let st=O*(.098+.07*m()),Vt=.13+.06*m();pe(f,[st,Vt,.375],[st,Vt-.049,.341],[st+.086*O,Vt-.088,.235])}}let B=O*(r?.198:.121),H=r?.203:.218,K=r?.408:.399;me(c,B,H,K,.03,.032,.032),me(16034361,B,H-.002,K+.012,.026,.024,.025),me(1117974,B,H+.004,K+.024,.022,.022,.019),me(16777215,B+.008*O,H+.013,K+.04,.008,.008,.008)}return N(R,"head",0,g+.04,M+.012),r?(me(u,0,-.242,-.07,.036,.277,.042,0,0,.24),me(c,0,-.511,-.124,.059,.155,.053)):Nn([[-.862,.121,0,0],[-.72,.079,.1,.095],[-.54,.032,.155,.148],[-.3,.028,.128,.144],[-.1,.051,.077,.081],[.03,.082,0,0]],(O,B,H)=>new Je(u).lerp(new Je(f),1-kn.smoothstep(O,.215,.29))),N(R,"tail",0,g+(r?.089:.015),r?-.714:-M-.15),R}function Rs(r,l,u,c,f,g){let M=l===21,S=r.userData.gait;S||(S=r.userData.gait={heading:u*2.4+c,phase:u+c,life:0,pace:0,turn:0,delay:1.8+ct(j(c)),rest:!1});let T=S;T.life+=g,T.life>T.delay&&(T.life=0,T.rest=!T.rest,T.delay=T.rest?M?3.25:1.62:M?4.35:3.27,T.turn=.57*j(u+c+f*78e-5));let N=ut(u-r.position.x,c-r.position.z)>1.67?Math.atan2(u-r.position.x,c-r.position.z):T.heading+T.turn,G=(Ne,st)=>si([l,Ne,st,0])&&ut(Ne,st)<Ee-.18&&Ie(Ne,st)<-.57&&_e.every(([Vt,sn,vn],ci)=>ci===r.userData.index||![0,1,8,9,13,17,24,26,34,35,36,37].includes(Vt)||ut(Ne-sn,st-vn)>Xn[Vt]+.25),O=Ne=>G(r.position.x+.52*j(Ne),r.position.z+.52*xe(Ne));O(T.heading)?T.blocked=null:(T.blocked||(T.blocked=T.heading+(O(T.heading+1.4)?1.66:-1.92)),N=T.blocked);let B=Math.atan2(j(N-T.heading),xe(N-T.heading));T.heading+=Et(B,-g*2.3,g*2.3);let H=T.rest||ct(B)>1.25?0:l===45?.235:M?.38:.57;T.pace+=(H-T.pace)*St(1,g*6);let K=T.pace*g,fe=r.position.x+K*j(T.heading),be=r.position.z+K*xe(T.heading),Pe=G(fe,be);Pe&&(r.position.x=fe,r.position.z=be,T.phase+=K*(M?7:15.2));let Fe=St(1,T.pace*2)*(Pe?1:0);r.position.y=pt(r.position.x,r.position.z)+.012+Fe*.019*xe(T.phase*2),r.rotation.y=T.heading;for(let Ne of r.children){if(Ne.name==="paw"||Ne.name==="stilt"){let st=Math.sign(Ne.position.x)*(Ne.position.z<0?-1:1);Ne.rotation.x=j(T.phase)*st*Fe*(l===45?.25:.56),l===45&&st>0&&T.rest&&(Ne.rotation.x=-.83*j($e*T.life/T.delay));continue}if(Ne.name==="foot"){Ne.rotation.x=.54*Fe*j(T.phase+Math.sign(Ne.position.x)*$e/2);continue}if(Ne.name.startsWith("leg")){let[st,Vt]=Ne.name.slice(3).split(":").map(Number),sn=T.phase+(st*Vt>0?$e:0)+Vt*(M?.62:.23);Ne.rotation.x=(M?.35:.48)*j(sn)*Fe,Ne.children[0].rotation.x=Vt*.56*ot(0,xe(sn))*Fe,Ne.position.y=(M?.72:.532)+.038*ot(0,xe(sn))*Fe}else if(Ne.name==="tail"){if(l===27){Ne.rotation.z=.62*j(f*.013);continue}Ne.rotation.y=j(f*.0045+u)*.39,Ne.rotation.z=M?.44*j(f*.0032+c):0,Ne.rotation.x=M?0:-.19+.115*j(f*.005)}else if(Ne.name==="head"){let st=f-(r.userData.greet??-5e3)<730?-.12:T.rest?j($e*T.life/T.delay)**.6:0;l===30&&st>0&&(st*=.67+.54*j(f*.016)),Ne.rotation.x=st*(l===44?.69:l===45?1.68:M?1.47:1.17)+.06*j(f*.0041+u)+.045*Fe*j(T.phase*2),Ne.rotation.y=.16*j(f*.002+c)+Et(B,-.27,.27)}}}let xn=new Map(Object.entries(Cs).map(([r,[l]])=>[+r,l])),Ot=qx({shape:oe,oval:me,bladeFan:Fi,tri:pe,ball:de,tube:ie,rand:m});function zn(r=0,l=0,u=0,c=3,f=1){let g=f*[0,.37,.68,1][c];for(let M=0;M<c*4+2;M++){let S=2.4*M,T=M/14,R=(.28-.19*T)*g,N=(.106+.365*T)*g,G=M<5?4227390:M<9?7778112:12638825,O=(B,H)=>{let K=R*(B+.36*j($e*B))+.029*g-H*H*.043*g,fe=H*(.025+.103*j(2.37*B))*g;return[r+K*j(S)+fe*xe(S),l+B*N+g*(.026*H*H-.063*H*H*B*B*B+.009*j(H*8+M)*B),u+K*xe(S)-fe*j(S)]};for(let B=0;B<4;B++){let H=B/4,K=H+.25;for(let Pe=-2;Pe<2;Pe++){let Fe=O(H,Pe/2),Ne=O(K,Pe/2),st=O(K,(Pe+1)/2),Vt=O(H,(Pe+1)/2),sn=B===0?14476708:B===1?11061353:G;pe(sn,Fe,Ne,st),pe(sn,st,Vt,Fe)}let fe=(Pe,Fe)=>{let Ne=O(Pe,Fe);return Ne[1]+=.004*g,Ne},be=.19*(1-H);pe(14872492,fe(H,-be),fe(H,be),fe(K,0))}}c===3&&oe(de,14281364,r,l+.29*g,u,.108*g,.167*g,.105*g)}function Ii(r=0,l=0,u=0,c=3,f=1){for(let S=0;S<c*4;S++){let T=S*2.4,R=(.09+.13*(S%3)/2)*f;for(let N=-1;N<=1;N++)Fi(r+j(T)*R,l+.037,u+xe(T)*R,T+N*.78,.103*f,.056*f,.058,2910001,5411385);oe(ie,5801012,r+j(T)*R/2,l+.023,u+xe(T)*R/2,.009,R+.01,.009,0,T,1.42)}if(c===1)return;let g=(c===2?.076:.216)*f,M=(S,T)=>{let R=S*$e/24,N=$e*T/10,G=j(N)*xe(R),O=j(N)*j(R),B=xe(N);return[r+g*1.13*G,l+g*(1+.97*B-.21*G),u+g*O]};for(let S=0;S<10;S++)for(let T=0;T<48;T++){let R=T%6===0||T%6===1&&S%3!==0?1393963:T%6===2?3634491:7513149,N=M(T,S),G=M(T+1,S),O=M(T+1,S+1),B=M(T,S+1);S&&pe(R,N,G,O),S<9&&pe(R,N,O,B)}oe(ie,8491578,r+.018,l+2*g+.016,u,.014,.089,.014,-.58)}function ln(r,l,u,c,f){let g=.95+m()*.1;if(r>=40)return Ot(r,l,u,c,f,g);if(r===18){f===3&&(oe(q,15955481,l,u-.044,c,.146,.282,.146,$e),me(16747297,l,u+.081,c,.129,.065,.129));for(let T=0;T<f*3;T++){let R=T*2.4,N=.128*f*g;Fi(l,u+.04,c,R,N*.48,.026,N,3174697,8762160);for(let G=1;G<4;G++)for(let O of[-1,1])Fi(l+j(R)*G*.033,u+.04+G*N*.21,c+xe(R)*G*.033,R+.81*O,.096,.033,N*.25,4226344,10012751)}return}if(r===38)return zn(l,u,c,f,g);if(r===39)return Ii(l,u,c,f,g);let M=r===29;if(f===1){for(let T=0;T<5;T++)Fi(l,u,c,T*2.4,.105,.045,.118,4686643,10208578);return}let S=M?1:6;for(let T=0;T<S;T++){let R=T*2.4,N=.093*Math.sqrt(T),G=l+N*j(R),O=c+N*xe(R),B=(M?1.37:.77)*g*(.94+.15*m())*(f===3?1:.48);oe(ie,6849833,G,u+B/2-.025,O,M?.021:.009,B+.05,M?.021:.009);for(let H=0;H<6;H++)Fi(G,u+B*(.13+.119*H),O,R+H*2.4,M?.232:.129,M?.099:.046,.084,3238450,7906619);if(f===2){oe(de,9221954,G,u+B,O,.052,.069,.052);continue}if(M){let H=.3+m()*.25,K=(fe,be)=>[G+be*j(fe),u+B+be*xe(fe)*xe(H),O-be*xe(fe)*j(H)];for(let fe=0;fe<29;fe++){let be=fe*2.4,Pe=K(be,.067),Fe=K(be-.183,.16),Ne=K(be,.2+.052*m()),st=K(be+.183,.16);pe(16755200,Pe,Fe,st),pe(fe%2?16765706:16772424,Fe,Ne,st)}me(13007381,G,u+B,O,.129,.129,.056,0,0,-H),me(5515544,G,u+B+.018,O+.037,.106,.106,.052,0,0,-H);for(let fe=0;fe<22;fe++){let be=K(fe*2.4,.018*Math.sqrt(fe));oe(de,11301691,be[0],be[1]+.032,be[2]+.077,.009,.009,.009)}}else for(let H=0;H<10;H++){let K=H*2.4,fe=.065-H*.006,be=G+fe*j(K),Pe=O+fe*xe(K),Fe=u+B-.13+.015*H;pe(9282861,[G,Fe-.05,O],[G+.013,Fe-.05,O],[be,Fe,Pe]);for(let Ne=0;Ne<4;Ne++)Fi(be,Fe,Pe,K+Ne*$e/2,.046,.028,.024,16760576,16772408)}}}function Un(r=0,l=-5,u=0,c=0,f=18){let g=xe(c*$e/2),M=j(c*$e/2),S=pt(l,u),T=(O,B)=>[l+g*O+M*B,u-M*O+g*B],R=v?18:24;function N(O,B){let[H,K]=T(O,B),fe=ot(ct(O),ct(B)),be=kn.smoothstep(1-fe,0,.105),Pe=.5+.5*xe((B+.027*j(5*H+K)+.014*xe(8*K+H))*3.15*$e),Fe=.011*j(H*34)*xe(K*23)+.009*j(K*51+H*17);return(pt(H,K)-S-.035)*(1-be)+be*(.091+.044*Pe+Fe*.6+.004*j(H*9+K*4))}let G;for(let O=0;O<=R;O++){let B=[];for(let H=0;H<=R;H++){let K=(2*H/R-1)*.993,fe=(2*O/R-1)*.993;if(K*=1-.038*fe**12,fe*=1-.038*K**12,K+=.021*(m()-.5),fe+=.021*(m()-.5),B.push([K,N(K,fe),fe]),!H||!O)continue;let be=St(H,O,R+1-H,R+1-O),Pe=new Je(be===1?8414520:be===2?6897953:7684646).multiplyScalar(.73+.21*xe((fe-1/R+.017*j(K*7))*3.15*$e)+.38*m());pe(Pe,G[H-1],B[H-1],G[H]),pe(Pe.multiplyScalar(.88+.21*m()),G[H],B[H-1],B[H])}G=B}for(let O=0;O<(v?45:95);O++){let B=m()*1.86-.93,H=m()*1.86-.93,K=N(B,H),fe=.012+.032*m(),be=C([4729628,9593148,6305823,12026958]),Pe=[B,K+fe*.68,H],Fe=[B-fe,K-.011,H],Ne=[B,K-.012,H+fe],st=[B+fe*1.36,K-.014,H-fe*.63];pe(be,Fe,Ne,Pe),pe(be,Ne,st,Pe),pe(be,st,Fe,Pe)}if(r)for(let O=-1;O<=1;O++)for(let B=-1;B<=1;B++)ln(f,O*.61,N(O*.61,B*.63),B*.63,r)}function Ji(r){let l=x;return x=1+Math.floor(ct(r[1]*1795+r[2]*619)),Un(0,r[1],r[2],r[3]),x=l,re(null).geometry}let Xo=new Map;function Kx(r,l,u,c){let f=l[5]??18,g=[f,u,+c].join("/");if(r.userData.cropKey===g)return;r.userData.cropKey=g;for(let H of r.children)H.dispose();if(r.clear(),!u)return;let M=x;if(x=341*f,!Xo.has(g)){if(c){for(let H=0;H<6;H++)Fi(0,0,0,H*2.4,.09*u,.05*u,.085*u,3432742,8434999);if(u===3){let H=f===29?1.17:f===28?.66:.2;H>.4&&ee(4288555,0,H/2,0,.037,H,.037),oe(de,{18:16483107,28:16766485,29:16760320,38:13099120,39:5279788,40:6629771,41:16744982,42:14395985}[f],0,H,.06,.19,.17,.2)}}else ln(f,0,0,0,u);Xo.set(g,re(null).geometry)}let S=new _r(Xo.get(g),_l,9),[,T,R,N]=l,G=xe(N*$e/2),O=j(N*$e/2),B=0;for(let H=-1;H<=1;H++)for(let K=-1;K<=1;K++){let fe=.61*H+.028*j(T+H+K),be=.63*K+.021*xe(R+H-K),Pe=.127,Fe=.91+.115*ct(j(T+R*4+B*31));ae.makeRotationY((f===29||f===40?.27:2.8)*j(T*2+B*5+R)).scale(se.set(Fe,Fe,Fe)).setPosition(fe,Pe,be),S.setMatrixAt(B++,ae)}S.receiveShadow=!0,S.castShadow=!c,r.add(S),x=M,w.shadowMap.needsUpdate=!0}function Om(r,l){let u=3.48,c=0,f=0,g=Qo;for(let[M,S,T,R]of _e)if(M===17){let N=ut(r-S,l-T);N<u&&(u=N,c=S,f=T,g=R)}return[c+2*Math.round((r-c)/2),f+2*Math.round((l-f)/2),g]}function $x(){let r=[10132368,8883593,10856088,9868426,12301729],l=c=>.44+1.03*xe($e*c/5.84);for(let c=-14;c<=14;c++){let f=c*.2,g=Math.atan(-.55*j($e*f/5.84)),M=l(f);ee(C(r),f,M-.12,0,.222/xe(g),.24,1.69,g);for(let S of[-1,1]){let T=S*.824;ee(7436917,f,M-.22,T,.23/xe(g),.11,.13,g),ee(11908517,f,M+.08,T,.224/xe(g),.14,.148,g),ee(13092013,f,M+.57,T,.229/xe(g),.112,.126,g),c%4===0||ct(c)===14?(ee(10133394,f,M+.35,T,.159,.78,.169),ee(13683121,f,M+.71,T,.204,.085,.212),me(11974309,f,M+.826,T,.092,.112,.092)):c%2===0&&ee(11843237,f,M+.32,T,.09,.41,.09)}}function u(c,f,g,M,S){pe(c,f,g,M),pe(c,f,M,S)}for(let c=0;c<32;c++){let f=(c-16)*.181,g=f+.181,M=S=>1.035-.217*S*S;for(let S of[-1,1]){let T=S*.834,R=(O,B)=>[O,B,T];u(7239541,R(f,l(f)-.16),R(g,l(g)-.16),R(g,M(g)),R(f,M(f)));let N=(f+g)/2,G=Math.atan(-.434*N);ee(C(r),N,M(N)+.074,T,.179/xe(G),.193,.124,G)}u(5463642,[f,M(f),-.84],[g,M(g),-.84],[g,M(g),.84],[f,M(f),.84])}}function jx(){for(let c=0;c<3;c++)ee(c===2?11971734:8881787,0,c*.17-.07,0,4.28-c*.26,.32,4.28-c*.26);for(let c=0;c<3;c++){let f=1.67-c*.292,g=.4+c*2.28,M=1.62,S=f+.79;ee(15324069,0,g+.85,0,f*1.7,M,f*1.7);for(let T=0;T<4;T++){let R=T*$e/2,N=(B,H,K,fe,be,Pe,Fe)=>ee(B,H*xe(R)+fe*j(R),g+K,fe*xe(R)-H*j(R),be,Pe,Fe,0,R);for(let B=-1;B<=1;B++){let H=B*.56*f;N(8663075,H,.839,f*.86,f*.45,1.24,.104),N(16760678,H,.96,f*.871,f*.372,.81,.117);for(let K=-2;K<=2;K++)N(Ct,H+K*f*.075,.953,f*.927,.028,.84,.042);for(let K of[.72,1.14])N(8663075,H,K,f*.931,.414*f,.038,.039)}for(let B of[-1,-.36,.36,1]){N(8663075,B*f,.86,f,.135,1.72,.135);for(let H of[.14,1.53])N(13870165,B*f,H,f,.191,.116,.196);N(8663075,B*f,1.58,f,.26,.128,.614)}for(let B of[1.56,1.684])N(B>1.6?13870165:8663075,0,B,f,2.4*f,.116,.31);if(c){for(let B of[.18,.52])N(8663075,0,B,f*1.19,2.4*f,.088,.094);for(let B=-6;B<=6;B++)N(8663075,B*.198*f,.34,f*1.19,.047,.51,.06)}let G=X.length/3,O=(B,H)=>{let K=S*(1-H*(c===2?1:.57)),fe=B*K;return[fe*xe(R)+K*j(R),g+1.76+(.27*H+.74*H*H)*(c===2?1.6:1)+.46*B**6*(1-H),K*xe(R)-fe*j(R)]};for(let B=-15;B<15;B++){let H=B/15;for(let K=0;K<6;K++){let fe=O(H,K/6),be=O(H+1/15,K/6),Pe=O(H+1/15,(K+1)/6),Fe=O(H,(K+1)/6),Ne=B%2?3163986:4217184;sd(Ne,fe,be,Pe,Fe,K,c===2?1.88:1.3),B===-15&&lt(new Z(...fe),new Z(...Fe),.083,.083),K||(N(3425610,H*S,fe[1]-g-.06,S,.18,.148,.136),N(13870165,H*S,fe[1]-g-.15,S,.171,.034,.123))}}Zo.push([G,X.length/3]),$(S*(j(R)+xe(R))*.87,g+1.48,S*(xe(R)-j(R))*.87)}}for(let c=0;c<7;c++)me(13870165,0,8.22+c*.13,0,.21-c*.022,.12,.21-c*.022);oe(q,13870165,0,9.25,0,.077,.73,.077)}function Qx(){for(let r=0;r<12;r++){let l=r*2.4,u=.12*Math.sqrt(r)*xe(l),c=.12*Math.sqrt(r)*j(l),f=.45+m()*.45;for(let g=0;g<4;g++)me(4355910,u,f*.33,c,.038,f*.39,.021,.38,g*1.57);oe(ie,6459988,u,f/2,c,.012,f,.012);for(let g=0;g<5;g++){let M=g*1.257;me(r%3?9594057:12820456,u+.068*j(M),f,c+.068*xe(M),.055,.032,.095,0,M,.34),me(14068719,u+.034*j(M),f+.059,c+.034*xe(M),.032,.098,.046,.31,M)}me(16768397,u,f+.08,c,.029,.061,.029)}}function e_(){for(let r=0;r<16;r++){let l=r*2.4,u=.112*Math.sqrt(r),c=u*xe(l),f=u*j(l);for(let g=0;g<12;g++){let M=m()*6.28,S=(.22+m()*.37)*(1-u),T=.12+m()*.27,R=(N,G)=>[c+xe(M)*N*N*T+j(M)*G,S*(1.52*N-.64*N*N),f+j(M)*N*N*T-xe(M)*G];for(let N=0;N<4;N++){let G=R(N/4,-.023),O=R(N/4,.023),B=R((N+1)/4,N===3?0:.019),H=R((N+1)/4,N===3?0:-.019),K=[3562801,5408064,7710785,11716961][N];pe(K,G,O,B),pe(K,G,B,H)}}}}let jc=[3,4,5,19,20,25],qo=[...jc,9,26,34],Qf=[15637667,4424020,8957513,4360832,14132804,11373778,12077101],Bm={};function xl(r){return Bm[r]??={size:1,kind:r===4?1:0,hue:r===4?1:0,dense:1}}function t_(r){let l=new Je(Qf[r.hue]);oe(q,6176046,0,2.03,0,.143,4.48,.143);for(let u=0;u<11;u++){let c=u/11,f=.85+3.14*c;for(let g=0;g<8;g++){let M=g*.7854+u*2.4,S=(1.31-c*1.09)*(.78+.31*m()),T=j(M),R=xe(M),N=new Z(0,f,0),G=new Z(R*S,f-.31*S,T*S);lt(N,G,.036,.008);for(let O=0;O<11;O++)for(let B of[-1,1]){let H=.08+.084*O,K=(.1+.19*(1-H))*S*B,fe=R*S*H,be=T*S*H,Pe=f-S*H*.31+.07*j(H*5);for(let Fe=0;Fe<5*r.dense;Fe++){let Ne=Fe/(5*r.dense),st=R*.26-T*K,Vt=T*.26+R*K,sn=fe+Ne*st,vn=Pe-.13*Ne,ci=be+Ne*Vt,ga=.08+.085*m(),mo=l.clone().multiplyScalar(.55+c*.35+H*.31+m()*.51),$l=X.length/3;pe(mo,[sn-T*.051,vn,ci+R*.051],[sn+T*.051,vn,ci-R*.051],[sn+R*ga-T*K*.33,vn-.12+m()*.09,ci+T*ga+R*K*.33]),V($l,sn,vn,ci,G,!0)}}}}}function n_(r,l){mt={pivot:[],twig:[]};let u=x;x=12341+l*379,r.kind===2?t_(r):D(0,-.16,0,1,r.kind===0?1:2,!1,r),x=u;let c=re(null).geometry;for(let f of["pivot","twig"]){let g=new Float32Array(c.attributes.position.count*4);mt[f].forEach((M,S)=>g[S]=M),c.setAttribute(f,new ei(g,4))}return mt=null,c}let Yo=new Map;function Qc(r){let[l,u,c,f,g]=r;if(l!==3&&l!==4)return to[l].geometry;let M=g||{kind:l===3?0:1,hue:l===3?0:1,dense:1},S=Math.floor(ct(j(u*412+c*107))*3),T=[M.kind,M.hue,M.dense,S].join();return Yo.has(T)||Yo.set(T,n_(M,S)),Yo.get(T)}function km(){if(Yo.size<=9)return;let r=new Set(qt.children.map(l=>l.geometry));it&&r.add(it.geometry);for(let[l,u]of Yo)r.has(u)||(u.dispose(),Yo.delete(l))}let zm=new qr({vertexColors:!0,transparent:!0,opacity:.82,side:Rn,depthWrite:!1}),eu={value:new Z(999,999,0)},ed=ue.clone(),tu=ue.clone(),Gm=new $a({depthPacking:am,side:Rn}),td={value:1},nd={value:new an(999,999,999,0)};function i_(r){Object.assign(r.uniforms,{tick:xt,gust:ru,puff:tt,brush:nd,buds:td}),r.vertexShader=`uniform float tick,gust,buds;
 uniform vec4 brush,puff;
 attribute vec4 pivot,twig;
 mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
 `+r.vertexShader.replace("#include <begin_vertex>",`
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
 `)}tu.onBeforeCompile=Gm.onBeforeCompile=i_,ed.onBeforeCompile=r=>{r.uniforms.tick=xt,r.uniforms.gust=ru,r.uniforms.pointer=eu,r.vertexShader=`uniform float tick;uniform float gust;uniform vec3 pointer;
`+r.vertexShader.replace("#include <begin_vertex>",`
 vec3 transformed=position;
 vec2 d=modelMatrix[3].xz-pointer.xy;
 float phase=tick*1.8+modelMatrix[3].x+modelMatrix[3].z*.7;
 float tilt=.067*gust*sin(phase)+pointer.z*exp(-dot(d,d)*2.2)*.15*sin(phase*3.3);
 transformed.xy=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*position.xy;
 `)};let Zo=[],id=[];function sd(r,l,u,c,f,g,M=1.5){id.push([X.length/3,g*M,(g+1)*M]),pe(r,l,u,c),pe(r,l,c,f)}let rd=ue.clone();rd.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`
 float lampRed=smoothstep(.46,.71,diffuseColor.r)*step(diffuseColor.g,.13);
 outgoingLight+=lampRed*vec3(1.42,.19,.024)*twi;
 #include <opaque_fragment>`)};let od=ue.clone();od.onBeforeCompile=r=>{r.vertexShader=`attribute vec2 courseUV;varying vec2 ceramic;attribute float roofMask;varying float isTile;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
isTile=roofMask;ceramic=courseUV;`);let l=Rt.lights_fragment_begin.replace("getPointLightInfo( pointLight, geometryPosition, directLight );",`$&
 directLight.color *= (1. - isTile);`);r.fragmentShader=`varying vec2 ceramic;varying float isTile;
`+r.fragmentShader.replace("#include <lights_fragment_begin>",l).replace("#include <normal_fragment_maps>",`
 #include <normal_fragment_maps>
 // A rolled cover tile, a shallow pan and a small overlap lip. Fade below pixel resolution.
 if(ceramic.x>=0.){
   vec2 dx=dFdx(ceramic), dy=dFdy(ceramic);
   float lod=1.-smoothstep(.115,.38,max(length(dx),length(dy)));
   if(lod>.002){
     vec3 sx=-dFdx(vViewPosition), sy=-dFdy(vViewPosition);
     float orient=sign(dx.x*dy.y-dy.x*dx.y);
     vec3 across=sx*dy.y-sy*dx.y, up=sy*dx.x-sx*dy.x;
     across*=orient*inversesqrt(max(1.e-13,dot(across,across)));
     up*=orient*inversesqrt(max(1.e-13,dot(up,up)));
     float u=ceramic.x-.5, cover=exp(-u*u*34.);
     float v=fract(ceramic.y+.08*(1.-cover));
     float lip=smoothstep(.76,.93,v)*(1.-smoothstep(.93,1.,v));
     float joint=1.-smoothstep(.0,.14,v);
     normal=normalize(normal+lod*(across*(5.6*u*cover-.22*u)+up*(.6*lip-.27*joint)));
     diffuseColor.rgb*=1.+lod*(.15*cover-.16*smoothstep(.26,.46,abs(u))-.30*joint+.12*lip);
     roughnessFactor=mix(roughnessFactor,.64,lod*cover);
   }
 }
 `).replace("#include <opaque_fragment>",`
 // Preserve the cold ceramic response in deep twilight.
 if(isTile>.5)outgoingLight=mix(outgoingLight,diffuseColor.rgb*vec3(.092,.138,.229)*(.46+.54*abs((vec4(normal,0.)*viewMatrix).y)),smoothstep(.36,1.,twi));
 float glass=step(.97,diffuseColor.r)*step(.47,diffuseColor.g)*(1.-step(.24,diffuseColor.b));
 outgoingLight+=glass*vec3(1.7,.68,.145)*smoothstep(.08,.89,twi)*(1.-isTile);
 #include <opaque_fragment>`)};function nu(r){let l=k("styleBox"),u=[3,4].includes(r);if(l.hidden=!qo.includes(r),l.hidden)return;let c=un>=0?_e[un][4]||{size:1,kind:r===4?1:0,hue:r===4?1:0,dense:1}:xl(r);k("styleTitle").textContent=(un>=0?"\u8C03\u6574 \xB7 ":"\u653E\u7F6E \xB7 ")+pn[r],k("treeOptions").hidden=!u,k("objSize").value=c.size,k("sizeRead").textContent=Math.round(c.size*100)+"%",k("fullness").value=c.dense;for(let f of k("kinds").children)f.classList.toggle("active",+f.dataset.value===c.kind);for(let f of k("swatches").children)f.classList.toggle("active",+f.dataset.value===c.hue)}function iu(r,l){let u=un>=0?_e[un][0]:Q,c=un,f={...c<0?xl(u):_e[c][4]||{size:1,kind:u===4?1:0,hue:u===4?1:0,dense:1},[r]:l};if(c>=0){let g=_e[c].slice();if(g[4]=f,!si(g))return nu(u),du(qt.children.find(M=>M.userData.index===c),_e[c]),ht("\u8D85\u51FA\u5DF2\u5F00\u571F\u5730");cn(),_e[c]=g,as(_e),ra(c)}else Bm[u]=f,it&&((u===3||u===4)&&(it.geometry=Qc([u,0,0,0,f])),it.scale.setScalar(f.size));nu(u),km()}function s_(){for(let[r,l]of Qf.entries()){let u=document.createElement("button");u.dataset.value=r,u.style.background="#"+l.toString(16).padStart(6,"0"),u.title=["\u6843\u7C89","\u677E\u7EFF","\u5AE9\u7EFF","\u9752\u78A7","\u91D1\u9EC4","\u85E4\u7D2B","\u67AB\u7EA2"][r],u.onclick=()=>iu("hue",r),k("swatches").append(u)}for(let[r,l]of["\u82B1\u6811","\u4E91\u677E","\u5782\u6749"].entries()){let u=document.createElement("button");u.dataset.value=r,u.textContent=l,u.onclick=()=>iu("kind",r),k("kinds").append(u)}k("objSize").oninput=r=>{let l=+r.target.value;k("sizeRead").textContent=Math.round(l*100)+"%",un>=0?qt.children.find(u=>u.userData.index===un)?.scale.setScalar(l):it&&it.scale.setScalar(l)},k("objSize").onchange=r=>iu("size",+r.target.value),k("fullness").onchange=r=>iu("dense",+r.target.value)}function r_(r=!1){r&&In(0,.36,0,.66,.54,4355396,240);for(let l=0;l<85;l++){let u=l*2.4,c=m()-.5,f=m()-.5;r?me(l%2?7377720:5538882,c,.59+m()*.24,f,.095,.053,.146,.45,u):pe(l%2?11123543:6591036,[c,.02,f],[c+.06,0,f+.03],[c+.15*xe(u),.23+m()*.32,f+.13*j(u)])}}function o_(){let r=[5792620,7437696,9344397,10725531];function l(u,c,f,g,M,S){let T;for(let R=0;R<=26;R++){let N=R/26,G=[];for(let O=0;O<=24;O++){let B=O*$e/12,H=.15*j(5*B+S+N*2)+.082*j(9*B+S+N*3)+.09*xe(4*B-N*10),K=g*(1-.37*N+H+.093*j(N*23+S))*Math.sqrt(ot(0,1-N**8));if(G.push([u+K*xe(B)+M*N+.073*j(N*7+S),-.21+f*N+.048*j(4*B+S)*(1-N),c+K*.81*j(B)+.14*j(5*N+S)]),R&&O){let fe=new Je(r[Et(Math.floor(1.32+N*1.3+H*3+.5*j(R*.59)),0,3)]).multiplyScalar(.79+m()*.25);pe(fe,T[O-1],G[O-1],G[O]),pe(fe,T[O-1],G[O],T[O])}}T=G}}l(-.49,0,2.99,.51,.26,1),l(.47,-.27,2.05,.38,.26,2),l(-1,.31,1.34,.32,.19,4),l(.82,.43,1.11,.29,-.04,0),l(.06,.48,.7,.43,-.17,3);for(let u=0;u<8;u++){let c=u/7;ze(-.36+c*.99,1.52+.32*j(c*$e),-.1,.29,.21,.245,r[u%3])}for(let u=0;u<19;u++){let c=u*2.4,f=1.04*xe(c),g=.7*j(c),M=.145+.22*m();ze(f,.06,g,M,M*.87,M*.86,C(r));for(let S=0;S<9;S++)Re(C([6649145,7374390,4678455]),f+.15*xe(S),.084+M*.73,g+.15*j(S),.1,.055,.093)}for(let u=0;u<5;u++){let c=-.92+u*.065;for(let f=0;f<15;f++)Re(C([5866046,7902523]),c+.049*j(f),1.08-f*.045,.49+.035*j(f*.8),.047,.058,.04)}}let Rr=r=>r===31||r===32||r===33,ad=(r,l,u)=>ke(l,u)>Xn[r]+.15&&rt(l,u)>0;function Fi(r,l,u,c,f,g,M,S,T=S){let R=(K,fe,be=0)=>[r+j(c)*K+xe(c)*be,l+fe,u+xe(c)*K-j(c)*be],N=R(0,0),G=R(f*.56,M*.37,g),O=R(f,M),B=R(f*.56,M*.37,-g),H=R(f*.54,M*.46+g*.36);pe(S,N,G,H),pe(S,N,H,B),pe(T,H,G,O),pe(T,B,H,O)}function Vm(){for(let r=0;r<10;r++){let l=r*2.4,u=.28*Math.sqrt(r/10),c=u*j(l),f=u*xe(l),g=.66+.4*m();oe(ie,7836714,c,g/2-.04,f,.009,g+.08,.009);for(let M=0;M<4;M++)Fi(c,.15+M*.102,f,l+M*2.4,.15,.055,.1,3633724,9285426);oe(ie,8953126,c,g+.074,f,.006,.15,.006);for(let M=0;M<9;M++){let S=M*2.4,T=.08-M*.006,R=c+T*j(S),N=f+T*xe(S),G=g+M*.018;oe(ie,9742377,(c+R)/2,G-.025,(f+N)/2,.004,ut(T,.05),.004,0,S,Math.atan2(T,.05));for(let O=0;O<4;O++)Fi(R,G,N,S+O*$e/2,.042,.026,.017,M%2?16760320:16768009,16772948)}}}function Hm(){let r=1.32+.42*m();oe(ie,6521122,0,r/2-.05,0,.026,r+.1,.026);for(let u=0;u<7;u++)Fi(0,.23+u*.145,0,u*2.4,.28,.109,.08,3302450,8101161);let l=.25+m()*.36;for(let u=0;u<31;u++){let c=u*2.4,f=.23+.065*m(),g=(N,G)=>[j(c)*N+xe(c)*G,r+(xe(c)*N-j(c)*G)*xe(l),-(xe(c)*N-j(c)*G)*j(l)],M=g(.09,0),S=g(.206,.038),T=g(f,0),R=g(.206,-.038);pe(u%2?16754953:16761867,M,S,R),pe(u%2?16761354:16770629,S,T,R)}me(12215313,0,r,0,.157,.157,.069,0,0,-l),me(5646616,0,r+.04*j(l),.04*xe(l),.13,.13,.063,0,0,-l);for(let u=0;u<39;u++){let c=.017*Math.sqrt(u),f=c*xe(2.4*u);oe(de,11495720,c*j(2.4*u),r+f*xe(l)+.093*j(l),.093*xe(l)-f*j(l),.009,.009,.009)}}function Wm(){qm(!1)}function Xm(){qm(!0)}function qm(r){let l=r?.055:.48+m()*.25,u=C(r?[[9857757,16774911],[6443467,14143231],[15715578,16777215]]:[[15817859,16771021],[15632033,16774125],[14239088,16760526]]),c=r?3:4;for(let f=0;f<c;f++){let g=f*2*$e/c+m()*.48,M=j(g)*.205,S=xe(g)*.205,T=r?.039+f*.006:.055+m()*.23,R=.125+m()*.075;r||oe(ie,5276466,M,T/2,S,.009,T,.009);let N=G=>[M+j(G)*R,T+(r?.002:.04+.013*j(4*G)),S+xe(G)*R];for(let G=0;G<(r?18:20);G++){let O=G*$e/10+g;pe(G%3===0?5542993:r?2585685:4231001,[M,T,S],N(O),N(O+$e/10))}}r||oe(ie,6854980,0,l/2,0,.012,l,.012);for(let f=0;f<3;f++){let g=(r?13:9)-f;for(let M=0;M<g;M++){let S=M*2*$e/g+f*.34;Fi(0,l,0,S,(r?.155:.183)-f*.045,r?.034:.065,(r?.045:.095)+f*.039+m()*.023,u[1],u[0])}}oe(ie,16758309,0,l+.049,0,.047,.061,.047),!r&&m()>.42&&(oe(ie,6521145,.19,l*.36,-.08,.007,l*.72,.007),me(u[0],.19,l*.72,-.08,.047,.097,.047))}function a_(){let r=new Mn;me(16768938,0,.323,0,.194,.19,.27);for(let u of[-1,1]){me(12806955,u*.15,.354,-.037,.065,.135,.193,0,0,-.27);for(let c=0;c<4;c++)me(15903828,u*.199,.302+c*.026,-.08,.018,.022,.106,0,0,.39);for(let c=0;c<4;c++)me([2379848,2111033,6899251,12415283][c],(.03+c*.027)*u,.49-c*.032,-.237,.044,.185-c*.012,.043,u*.17,0,-.55-c*.21);for(let c=0;c<7;c++)me(c%2?16766857:16102487,u*.171,.414-c*.017,.049-c*.031,.039,.039,.064,0,0,-.56)}re(r);for(let u of[-1,1]){oe(ie,15307047,0,-.086,0,.016,.177,.016);for(let f=-1;f<=1;f++)me(16758060,f*.023,-.17,.026,.013,.014,.062,0,f*.51);let c=re(r);c.name="foot",c.position.set(u*.073,.18,0)}me(16772541,0,.102,.061,.123,.164,.12,0,0,.62),me(16772551,0,.21,.138,.118,.123,.119);for(let u=-1;u<=1;u++)me(14493209,0,.336-ct(u)*.02,.124+u*.052,.033,.059,.043);for(let u of[-1,1])me(2496274,u*.091,.226,.207,.023,.026,.022),me(16777215,u*.104,.235,.219,.008,.008,.008);me(12984088,0,.128,.23,.036,.056,.026),oe(q,16751638,0,.195,.277,.055,.119,.046,0,0,$e/2);let l=re(r);return l.name="head",l.position.set(0,.36,.114),r}function Ym(){let r=.045+.095*m(),l=.26+.087*m(),u=m()*$e*2,c=C([4491352,4818005,6396231,3505492]);oe(ie,6324802,0,r*.5,0,.009,r,.009);let f=(g,M)=>[j(g)*l*M,r+M*M*(.045+.017*j(5*g+u)+.013*xe(3*g))+.036*M*xe(g+u),xe(g)*l*M];for(let g=0;g<48;g++){let M=g*$e/24,S=M+$e/24;if(pe(c,[0,r,0],f(M,1),f(S,1)),g%4===0){let T=f(M,.94);T[1]+=.006;let R=f(M-.055,.64);R[1]+=.025,pe(10405237,[0,r+.008,0],R,T)}}me(11000527,.064,r+.012,.054,.026,.017,.025)}function l_(){let r=x;x=729;for(let[l,u,c,f]of[[-.78,.02,3,.77],[.58,-.12,5,.84],[.03,.51,2,.58],[1.18,.28,2,.43]])for(let g=0;g<c;g++){let M=f*(1-g*.075),S=.04+g*.255,T=l+.09*j(g*4+l);if(ze(T,S,u,M,.225,M*.76,[4806493,7569796,5466218,8884620,8821144][g]),g===c-1){for(let R=0;R<9;R++)Re(R%2?7836992:5270837,T+M*.55*xe(R*.64),S+.166,u+.34*M*j(R*.64),.14,.065,.134);for(let R=0;R<17;R++)Fi(T,S+.17,u,R*2.4,.12+m()*.18,.038,.12+m()*.23,4745271,9743936)}}for(let l=0;l<14;l++)ze(1.37*xe(l*2.4),.05,.78*j(l*2.4),.14+m()*.19,.14,.21,6779508);x=r}function c_(){ee(6448481,0,-.09,0,5.37,.68,3.13),ee(13155747,0,.28,0,5.5,.12,3.23),ee(16115400,0,1.32,-.23,5.02,1.98,2.18);for(let r=0;r<4;r++)ee(Wt,0,.29-.085*r,1.66+.138*r,1.59+.063*r,.113,.19);for(let r=-2;r<=2;r++){let l=r*.983;for(let u of[-1,1]){let c=r===0&&u===1,f=c?1.23:1.46,g=u===1?.89:-1.35,M=c?1.76:1.12;ee(Ct,l,f,g,.89,M,.098),ee(c?9649702:16036962,l,f,g+u*.06,.762,M-.151,.04);for(let S=-2;S<=2;S++)ee(Ct,l+S*.13,f,g+u*.09,S===0?.053:.023,M-.085,.043);for(let S of[-.36,-.23,.23,.36])ee(Ct,l,f+S*M,g+u*.107,.8,.031,.036)}}for(let r of[-1,1]){for(let l of[.57,1.61,2.51])ee(7419166,r*l,1.39,1.29,.114,2.16,.128),ee(Wt,r*l,.45,1.29,.197,.24,.197),ee(10108969,r*l,2.31,1.29,.29,.18,.29);for(let l=0;l<10;l++)ee(Ct,r*(.83+.164*l),.573,1.32,.043,.42,.055);ee(9124135,r*1.58,.796,1.32,1.79,.077,.098),ee(6961189,r*.203,1.21,1.017,.38,1.69,.071);for(let l of[.77,1.58])ee(10242345,r*.203,l,1.057,.311,.647,.035),ee(8138783,r*.203,l,1.08,.241,.561,.023);me(15580515,r*.094,1.176,1.107,.046,.05,.034),ee(Ct,r*2.53,1.4,-.23,.06,1.14,1.12),ee(16763257,r*2.57,1.4,-.23,.04,.94,.93);for(let l=-3;l<=3;l++)ee(Ct,r*2.6,1.4,-.23+.136*l,.034,1,.035);$(1.14*r,1.937,1.553)}ee(Ct,0,2.38,0,5.52,.184,3.09),U(2.52,3.02,1.93,1.28);for(let r=0;r<12;r++)ee(r%2?7892065:9142902,1.81,2.96+r*.12,-.68,.39,.121,.39);ee(5525319,1.81,4.36,-.68,.5,.136,.5),ee(2367259,1.81,4.432,-.68,.32,.015,.32)}function u_(){ee(15327947,0,.62,0,1.42,1.42,.207),ee(6514790,0,-.032,0,1.42,.68,.28),ee(9934217,0,.31,0,1.42,.084,.3);for(let r of[-1,1]){ee(14209727,r*.71,.64,0,.132,1.48,.282),ee(4609114,0,1.398,r*.114,1.425,.094,.326,0,0,r*.39);for(let l=-5;l<=5;l++)oe(ie,5529701,l*.129,1.43,r*.125,.047,.333,.047,0,0,$e/2+r*.39)}ee(3358535,0,1.52,0,1.427,.09,.121)}function h_(){for(let r of[-1,1]){ee(15985103,r*.99,.98,0,.54,2.27,.49),ee(5396568,r*.99,.105,0,.6,.45,.59),ee(Ct,r*.68,1.08,0,.136,2.36,.64),ee(9649962,r*.354,.963,-.045,.624,1.88,.11);for(let l=0;l<3;l++)for(let u=0;u<5;u++)me(14198597,r*(.14+l*.213),.24+.358*u,.023,.026,.026,.019);oe(ie,15119176,r*.124,1,.073,.055,.065,.055,0,0,$e/2),$(r*.984,1.65,.456)}ee(Ct,0,2.104,0,2.67,.255,.7),ee(13872477,0,2.092,.382,1.02,.371,.06),ee(2308665,0,2.092,.421,.946,.31,.04);for(let r=-1;r<=1;r++)ee(15253098,.235*r,2.09,.451,.108,.108,.02,$e/4);U(2.28,1.65,.85,.807)}let Oi=r=>r===8||r===36,pn=["\u6C11\u5C45","\u671B\u4EAD","\u6728\u6865","\u6843\u6811","\u9752\u677E","\u82B1\u4E1B","\u77F3\u5F84","\u706F\u7B3C","\u7BF1\u7B06","\u5C71\u77F3","\u79FB\u9664","\u6316\u6E56","\u56DE\u586B","\u8425\u706B","\u767D\u9E2D","\u9526\u9CA4","\u72D0\u72F8","\u5F00\u57A6","\u80E1\u841D\u535C","\u82B3\u8349","\u704C\u6728","\u9EC4\u725B","\u9009\u53D6","\u77F3\u62F1\u6865","\u4E91\u9704\u5854","\u9E22\u5C3E","\u53E0\u7FE0\u5047\u5C71","\u5C0F\u72D7","\u6CB9\u83DC\u82B1","\u5411\u65E5\u8475","\u9E21","\u8377\u82B1","\u7761\u83B2","\u8377\u53F6","\u5C42\u5CA9\u5047\u5C71","\u4E91\u6816\u5B85","\u56F4\u5899","\u95E8\u697C","\u5927\u767D\u83DC","\u897F\u74DC","\u8304\u5B50","\u5357\u74DC","\u571F\u8C46","\u8349\u9C7C\u82D7","\u7530\u56ED\u732B","\u4E39\u9876\u9E64"],Xn=[1.24,.95,1,.68,.64,.29,.26,.25,.56,.46,0,0,0,.62,.29,.22,.31,1.02,0,.26,.53,.53,0,1,2.12,.34,1.12,.36,.32,.27,.26,.47,.39,.34,1.52,2.93,.68,1.26,0,0,0,0,0,.47,.38,.59],_l=ue.clone(),ld=ue.clone();await i(52,"\u8349\u6728\u840C\u53D1");let{cat:f_,crane:d_,juvenile:Zm}=Xx({T:{Group:Mn,Vector3:Z,Matrix4:Ft,Quaternion:Hi,Euler:Ni,CylinderGeometry:Zs,CatmullRomCurve3:Za},oval:me,shape:oe,cone:q,tri:pe,finish:re}),Jm=[0,1,2].map(r=>f_(r)),p_=Zm(!1),m_=Zm(!0),to=[()=>ge(),Dt,ce,()=>D(0,-.16,0,1,1),()=>D(0,-.16,0,1,2),he,nt,bt,()=>{for(let r of[-1,1])ee(Ct,r*.71,.3,0,.11,.91,.11);for(let r of[.29,.58])ee(12419402,0,r,0,1.46,.11,.084)},Ye,Ye,()=>me(4764078,0,0,0,.92,.14,.75),()=>ze(0,0,0,.87,.29,.74,11107154),Nt,Dn,Qt,()=>Cr(!1),()=>Un(),()=>ln(18,0,0,0,3),e_,()=>r_(!0),()=>Cr(!0),Ye,$x,jx,Qx,o_,en,Vm,Hm,a_,Wm,Xm,Ym,l_,c_,u_,h_,zn,Ii,...[40,41,42].map(r=>()=>Ot(r)),()=>Qt(!0),()=>Jm[0],d_].map(r=>{let l=r()||re(null);if(Zo.length){let u=l.geometry,c=new Float32Array(u.attributes.position.count);for(let[g,M]of Zo)c.fill(1,g,M);let f=new Float32Array(c.length*2).fill(-1);for(let[g,M,S]of id)f.set([0,M,1,M,1,S,0,M,1,S,0,S],g*2);id=[],u.setAttribute("courseUV",new ei(f,2)),u.setAttribute("roofMask",new ei(c,1)),Zo=[]}return l}),no={};for(let[r,l]of[[5,he],[6,nt],[9,Ye],[28,Vm],[29,Hm],[31,Wm],[32,Xm],[33,Ym]])no[r]=Array.from({length:8},()=>(l(),re(null)));let Tn=9.5,Ki=!1,Ps=0,cd=!1,Km=-1,ud=["\u6625","\u590F","\u79CB","\u51AC"],g_=9e4,Bi=!0,$i=.22,nr=0,ji=0,vl={value:new an(1,0,0,0)};function x_(r){Tn=r.hour??(r.dusk?22:9.5),Ki=!!r.playDay,Bi=r.cycle!==!1,$i=Number.isFinite(r.phase)?r.phase%4:0,ji=Math.floor($i),nr=0}function yl(){jd(),k("year").textContent=(Bi?"\u8F6E\u8F6C \xB7 ":"")+ud[ji]+" \u25BE",Array.from(k("months").children).forEach((r,l)=>r.classList.toggle("active",Bi?l===0:l===ji+1))}function __(){Nr(xs,"\u6625",()=>{k("months").hidden=!k("months").hidden},"year").title="\u56DB\u5B63\u8F6E\u8F6C\u6216\u56FA\u5B9A\u5B63\u8282",Array.from(k("months").children).forEach((r,l)=>r.onclick=()=>{cn(),Bi=!l,$i=l?l-1:ji,nr=0,ji=Math.floor($i),k("months").hidden=!0,yl(),ls()}),document.addEventListener("pointerdown",r=>{r.target.closest("#months,#year")||(k("months").hidden=!0)}),yl()}function v_(r){if(Ps=nr?Et((r-nr)*.001,0,.25):.033,Ce){let S=qf(Fn(),_t);$i=S.phase,wi=!0,Bi=Ki=!1;let T=wt!==S.weather;wt=S.weather,(T||Math.floor(Tn*60)!==Math.floor(S.hour*60))&&(Tn=S.hour,$o(),k("weather").textContent=["\u6674\u65E5","\u7EC6\u96E8","\u98D8\u96EA","\u8584\u96FE","\u96F7\u96E8","\u591A\u4E91"][wt]+" \u25BE");let R="\u7B2C"+S.day+"\u65E5";k("seasonState").textContent!==R&&(k("seasonState").textContent=R)}!Ce&&Bi&&nr&&($i=($i+St(r-nr,1e3)/g_)%4),nr=r;let l=Math.floor($i);l!==ji&&(ji=l,yl(),ri());let u=kn.smoothstep($i-l,Ce?.95:.68,1);vl.value.set(0,0,0,0).setComponent(l,1-u).setComponent((l+1)%4,u);let c=Ce?+(l===3):vl.value.w,f=cd?kn.damp(wn.value,c,.75,Ps):c;wn.value=f,cd=!0;let g=(1-kn.smoothstep(f,.03,.74))*(Bi&&$i<1?kn.smoothstep($i,0,.135):1);td.value=g;let M=Math.round(g*8);if(M!==Km&&(w.shadowMap.needsUpdate=!0,Km=M,Jd=""),!wt&&!Ce){let S=f>.66?"\u51AC\u96EA \u25BE":"\u6674\u65E5 \u25BE";k("weather").textContent!==S&&(k("weather").textContent=S)}}function y_(r){let l=[[.006,0,.037],[.102,.008,.139],[.183,.015,.146],[.21,.01,.119],[.188,0,.048],[.123,.003,.005],[.148,0,-.044],[.119,.007,-.103],[.063,0,-.111],[.005,0,-.029]],u=(M,S,T=0)=>[M[0]*S,M[1]+T,M[2]*S];for(let M=0;M<l.length;M++){let S=l[M],T=l[(M+1)%l.length];pe(3418425,[0,0,0],S,T),pe(r,[.015,.012,0],u(S,.88,.011),u(T,.88,.011)),pe(6373427,[.007,.018,0],u(S,.79,.015),u(S,.72,.015).map((R,N)=>N===2?R+.008:R))}for(let[M,S]of[[.16,.11],[.185,.094],[.114,-.064]])me(16774093,M,.03,S,.012,.004,.009);let c=re(null,new ui({vertexColors:!0,side:Rn})),f=new Mn,g=c.clone();return g.scale.x=-1,f.add(c,g),me(2563610,0,0,0,.013,.013,.063),re(f),f}let M_=[16757546,6872063,16775344,16744793].map(y_),$m=Array.from({length:27},(r,l)=>{let u=M_[l%4].clone();return E.add(u),u}),ir=new _r(new vr(1,6,4),new ui({color:16762069,side:Rn}),120);ir.frustumCulled=!1,E.add(ir);let su=[],jm=-1;function S_(r){let[l,u,c,f]=vl.value.toArray();jm!==Ai&&(jm=Ai,su=_e.filter(([M])=>[3,5,25].includes(M)));let g=r*.001;for(let M=0;M<$m.length;M++){let S=$m[M];if(S.visible=!ii&&wt!==1&&wt!==2&&wt!==4&&M<Math.round(22*l+27*u+9*c),!S.visible)continue;let T=M<14&&su.length?su[M%su.length]:null,R=M*2.39996,N=3+19*(M*.618%1),G=g*(.56+.14*j(M*14))+R,O=T?T[1]:N*xe(R),B=T?T[2]:N*j(R),H=T?1+.77*xe(M+g*.42):1.85,K=O+H*j(G*1.51)+.44*xe(G*3.17),fe=B+H*xe(G)+.28*j(4*G),be=.83+.35*j(G*3)+.085*j(8*G);S.position.set(K,ot(0,pt(K,fe))+be+(T?.[0]===3?.72:0),fe),S.rotation.y=Math.atan2(1.51*xe(1.51*G),-j(G)),S.rotation.x=.27*xe(G*4),S.rotation.z=.24*j(G*3);let Pe=.54+.79*j(g*(32+j(M)*8)+M*27);S.children[0].rotation.z=Pe,S.children[1].rotation.z=-Pe,S.scale.setScalar(.72+.23*j(M*5))}if(ir.visible=l+c>.2&&wi&&wt!==2,ir.visible){ir.material.color.set(c>l?16752180:16765921),ir.count=Math.floor((l+c)*120);for(let M=0;M<ir.count;M++){let S=M*2.4+g*.24,T=j(M*739)*19+j(S)*1.6,R=xe(M*57)*19+xe(S),N=1-(M*.618+g*.129)%1,G=(c>l?.097:.055)*St(1,N*8,(1-N)*8);ae.makeRotationFromEuler(new Ni(S*5,S*7,S)).scale(se.set(G,.008,G*.56)).setPosition(T,ot(0,pt(T,R))+N*4,R),ir.setMatrixAt(M,ae)}ir.instanceMatrix.needsUpdate=!0}}let wt=0,wi=!0,qn=2,Jo=0,Qm={value:0},ru={value:1},S3=0,hd=Float32Array.from({length:5400},()=>m()),fd=new gn,dd=new gn,e0=new Float32Array(1800*6),t0=new Float32Array(1800*3);fd.setAttribute("position",new ei(e0,3)),dd.setAttribute("position",new ei(t0,3));let pd=new qa(fd,new Hr({color:11919871,transparent:!0,opacity:.36,depthWrite:!1})),ou=new Ya(dd,new Ao({size:.083,color:16777215,transparent:!0,opacity:.91,depthWrite:!1}));ou.material.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <opaque_fragment>",`diffuseColor.a*=1.-smoothstep(.16,.5,length(gl_PointCoord-.5));
#include <opaque_fragment>`)};for(let r of[pd,ou])E.add(r),r.frustumCulled=!1;let Ml=-1e5,Sl=0,n0=-1,Ko=.74,bl=0,wl=!1;function au(){return Tn<5||Tn>=19.5?4:Tn<11?0:Tn<14?1:Tn<17?2:3}function $o(){let r=au()===4,l=Math.floor(Tn*60);k("time").textContent=k("periods").children[au()].textContent+" \u25BE",k("clock").textContent=[Math.floor(l/60),l%60].map(u=>("0"+u).slice(-2)).join(":"),k("hours").value=l,sg(),k("playDay").classList.toggle("on",Ki),k("playDay").textContent=Ki?"\u6682\u505C\u8F6E\u8F6C":"\u65E5\u591C\u8F6E\u8F6C",Array.from(k("periods").children).forEach((u,c)=>u.classList.toggle("on",c===au())),Array.from(k("skies").children).forEach((u,c)=>u.classList.toggle("on",c===wt)),k("orb").style.left=5+Tn/24*90+"%",k("orb").style.top=72-49*Math.max(0,xe((Tn-12)*$e/14))-(r?30:0)+"%",k("orb").style.background=r?"#e3f5ff":"#fff9cd",k("arc").style.background=r?"linear-gradient(#112344,#7684a1)":wt===4?"linear-gradient(#384c5d,#adb5b7)":Tn<8||Tn>16?"linear-gradient(#647e9d,#fcae75 76%,#ffdaac)":"linear-gradient(#548db5,#f0edd1)"}function b_(){let r=k("arc"),l=k("cloud");k("closeSky").onclick=()=>k("skyPanel").hidden=!0,document.addEventListener("pointerdown",S=>{S.target.closest("#skyPanel,#time,#weather,#watch,#clockKey")||(k("skyPanel").hidden=!0)});function u(S){Tn=S,Ki=!1,$o()}function c(S){wt=S,Sl=0,Ur(),ri()}k("hours").onpointerdown=()=>cn(),k("hours").oninput=S=>u(+S.target.value/60),k("hours").onchange=ri,k("playDay").onclick=()=>{cn(),Ki=!Ki,$o(),ri()},Array.from(k("periods").children).forEach((S,T)=>S.onclick=()=>{cn(),u([8,12,15.5,18.12,22][T]),ri()}),Array.from(k("skies").children).forEach((S,T)=>S.onclick=()=>{cn(),c(T)});let f=null,g;function M(S){if(!f||f.id!==S.pointerId)return;let[T,R]=_(S,r);if(!wl){u(Et((T-.05)/.9,0,.9999)*24);return}let N=T-f.x;ct(N)>.018&&(clearTimeout(g),N*f.dir<0&&ct(f.extreme-T)>.055?(f.turns++,f.extreme=T):N*f.dir>=0&&(f.extreme=T),f.dir=N,f.x=T,bl=Et(N*1e3/ot(10,S.timeStamp-f.t),-1.3,1.3),f.t=S.timeStamp,f.turns>=2&&wt!==4?c(4):wt===0&&c(5)),Ko=Et(T,.1,.9),l.style.left=Ko*100+"%",l.style.top=Et(100*R,25,79)+"%"}r.onpointerdown=S=>{if(f)return;cn(),wl=S.target===l,bl=0;let[T]=_(S,r);f={id:S.pointerId,dir:0,turns:0,x:T,extreme:T,t:S.timeStamp},r.setPointerCapture(S.pointerId),wl?g=setTimeout(()=>c(1),530):M(S)},r.onpointermove=M,r.onlostpointercapture=()=>{clearTimeout(g),f=null,wl=!1,ri()}}let md=new Co(14478079,0);md.position.set(-2,5,1),E.add(md);function w_(r){xt.value=r*.001,Ki&&(Tn=(Tn+Ps*.115)%24,$o()),!wl&&ct(bl)>.003&&(Ko=Et(Ko+bl*Ps,.1,.9),bl*=Math.exp(-Ps*3.5),k("cloud").style.left=Ko*100+"%");let l=(Tn-6)*$e/12,u=j(l),c=kn.smoothstep(u,-.33,.19),f=1-kn.smoothstep(u,-.03,.66);ii=c<.68,Oe.value=1-c,Ho.value=f*j($e*c*.93)*(wt===0?1:.45);let g=Math.round(Tn*15);(g!==n0||P.target.position.distanceToSquared(Jt)>100)&&(n0=g,P.target.position.copy(Jt),P.target.updateMatrixWorld(),P.position.set(-xe(l),ot(.215,u*1.29),-.48+.14*j(l*2)).setLength(68).add(Jt),w.shadowMap.needsUpdate=!0),Vo.value.copy(P.position).sub(P.target.position).normalize(),P.color.set(16773846).lerp(new Je(16742187),f).lerp(new Je(11983103),wn.value*.59).lerp(new Je(7970046),1-c),P.intensity=.34+c*(4.33+f*1.81),F.color.set(12639487).lerp(new Je(16758166),f*.63).lerp(new Je(8691171),1-c),F.groundColor.set(11379361).lerp(new Je(6313091),1-c),F.intensity=.31+c*.48,Xd.intensity=.04+.34*c,_s.material.size=(ii?.203:.14)*a/_n*w.getPixelRatio(),_s.material.opacity=ii?.57:.19}let gd=1,jo=0,xd=.12,lu=0;function T_(r){let l=wt===1||wt===4,u=wt===2||!Ce&&!wt&&wn.value>.66,c=(f,g)=>Ce&&!$d?kn.damp(f,g,.32,Ps):g;if(jo=c(jo,+l),Go.value=jo,Qm.value=wt,pd.visible=jo>.015,ou.visible=u,pd.material.opacity=(wt===4?.43:.23)*jo,ou.material.size=St(7,ot(2.4,y.height/_n*.115)),xd=c(xd,wt===5?1:l?.82:.12),Kc.value=xd,gd=c(gd,[1,.26,.53,.42,.68,.22][wt]),lu=c(lu,wt?1:0),P.intensity*=gd,F.intensity*=1+.16*lu,F.color.lerp(new Je(9678280),.56*lu),ml.value=Jt.x+(Ko-.5)*I.right*2,Er.value=St(1,P.intensity/3.7),wt===4&&r>Sl&&(r-Ml>1700&&(Ml=r,Bs("thunder"),P0(oi.includes(kd)?kd:oi[0],r)),Sl=r+5300+Math.random()*5400),md.intensity=wt===4?3.7*Math.exp(-ot(0,r-Ml)/139):0,jo>.015||u){let f=ot(39,I.right*2+8),g=ot(38,_n/j(El())+8);for(let M=0;M<1800;M++){let S=Jt.x+hd[M*3]*f-f/2,T=Jt.z+hd[M*3+1]*g-g/2,R=16-(hd[M*3+2]*16+r*(l?.015:.0018))%16;wi&&(S+=l?-.17*R:j(R+M)),e0.set([S,R,T,S+(wi?.085:0),R-.52,T],M*6),t0.set([S,R,T],M*3)}fd.attributes.position.needsUpdate=dd.attributes.position.needsUpdate=!0}E.fog.near=c(E.fog.near,wt===3?62:l?90:u?94:Et(78+xe(El())*(Ee+Jt.length()),110,132)),E.fog.far=c(E.fog.far,wt===3?123:wt?147:173),E.fog.color.lerp(new Je(ii?1056052:wt?9742510:5798261),c(0,1)),dv(r)}let Tl=new Mn;E.add(Tl);let A_=[16734995,16756768,16773e3].map(r=>new ui({color:r}));function E_(){Tl.clear();for(let[r,l,u,c]of _e)if(r===13&&c!==-1){let f=new Mn;f.position.set(l,pt(l,u)+.28,u);for(let M=0;M<10;M++){let S=new rn(q,A_[M%3]);S.position.set(.207*xe(M*2.4),.23,.207*j(M*2.4)),f.add(S)}let g=new ws(Hl);if(g.scale.setScalar(2.8),g.position.y=.43,f.add(g),Tl.children.length<5){let M=new Eo(16737558,5,4.5);M.position.y=.83,f.add(M)}Tl.add(f)}}let C_=new Xr(.39,.408,40),R_=new ui({color:15400941,transparent:!0,opacity:.44,side:Rn}),cu=document.createElement("canvas");cu.width=cu.height=64;let _d=cu.getContext("2d"),uu=_d.createRadialGradient(32,32,0,32,32,32);uu.addColorStop(0,"#1f180cca"),uu.addColorStop(.4,"#20130c88"),uu.addColorStop(1,"#1f180c00"),_d.fillStyle=uu,_d.fillRect(0,0,64,64);let P_=new Wi(1.3,1.84),I_=new Wi(.65,.83),L_=new ui({map:new Ys(cu),transparent:!0,depthWrite:!1}),i0=0,Al=new Mn;E.add(Al);let hu=new Ys(document.createElement("canvas"));hu.image.width=hu.image.height=96;{let r=hu.image.getContext("2d"),l=r.createRadialGradient(48,48,0,48,48,48);l.addColorStop(0,"#fff"),l.addColorStop(.46,"#fff7"),l.addColorStop(1,"#fff0"),r.fillStyle=l,r.fillRect(0,0,96,96)}let fu=Array.from({length:22},()=>new bo({map:hu,transparent:!0,depthWrite:!1}));function D_(){Al.clear();for(let r of qt.children){if(_e[r.userData.index][0]!==35)continue;let l=new Mn;l.position.set(1.81,4.44,-.68).applyQuaternion(r.quaternion).add(r.position);for(let u of fu)l.add(new ws(u));Al.add(l)}}function N_(r){if(!Al.children.length)return;let l=r*.001;for(let u=0;u<fu.length;u++){let c=(l*.303+u/fu.length)%1,f=fu[u];f.opacity=.28*(1-c)**1.42*St(1,c*19)*(wt===4?.65:1),f.color.set(ii?10463675:16774878);for(let g of Al.children){let M=l*2.23-c*7+g.position.x,S=g.children[u],T=wi?wt===4?2.7:1.16:.094;S.position.set(c*(T*(.36+c)+.28*j(M)),2.86*c,.19*c*xe(M*1.6)),S.scale.setScalar(.265+c*(1.26+.25*xe(M)))}}}function U_(r,l,u,c){let f=Um(u,c);if(l===14||l===30){let g=f<.75;if(g!==!!r.userData.baby){let M=(g?l===14?m_:p_:to[l]).clone(),S=r.children.at(-1);l===14&&(r.geometry=M.geometry),r.clear(),r.add(...M.children,S),r.traverse(T=>{T.isMesh&&T!==S&&(T.material=_l,T.castShadow=!1)}),r.userData.baby=g}r.scale.setScalar((l===14?.72:.86)*(g?.65+.49*f:.84+.16*f))}else if(l===21){r.scale.setScalar(.86*(.53+.47*f));let g=r.getObjectByName("head");g&&g.scale.setScalar(1.26-.26*f)}else l===43&&r.scale.set(1.33,1.29,1.39).multiplyScalar(.37+.63*f)}function F_(r){N_(r);let l=St(.08,(r-i0)/1e3);i0=r,T_(r);for(let c of Tl.children)c.children.forEach((f,g)=>{let M=.5+.5*j(r*.013+g*4.3);g<10&&(f.scale.set(.145,.42+.47*M,.145),f.rotation.z=.32*j(g+r*.007)),f.isLight&&(f.intensity=4.5+M*1.8)});let u=Fn();for(let c of qt.children){let[f,g,M,S,T]=_e[c.userData.index];if(c.userData.index===Yt){c.visible=!1;continue}if(Ce&&fn[f]&&(_e[c.userData.index][5]||c.userData.baby)&&U_(c,f,_e[c.userData.index],u),Ce&&f===15&&T?.born&&c.scale.setScalar(.52+.37*Et((u-T.born)/3e5,0,1)),f===17){if(_e.length>60){let N=se.copy(c.position).project(I);if(c.visible=ct(N.x)<1+1.6/I.right&&ct(N.y)<1+4.5/_n,!c.visible)continue}else c.visible=!0;let R=_e[c.userData.index];Kx(c,R,kx(R,u,Ce),_n>(v?28:34)&&_e.length>65)}if(f===16||f===21||f===27||f===30||f===44||f===45){let R=se.copy(c.position).project(I);c.visible=ct(R.x)<1+2/I.right&&ct(R.y)<1+5/_n,c.visible&&Rs(c,f,g,M,r,l);continue}Rr(f)&&(c.visible=wn.value<.66,c.position.y=.006*j(r*.002+g+M),c.rotation.z=.018*j(g+r*.0025)),(f===14||f===15||f===43)&&et(c,f,g,M,r,l)}}let io=.55,Qi=.06,Ti=v?1.62:1.39,Jt=new Z(v&&o<a?1.34:0,0,0),_n;function El(){return[.96,1.561,.55,io][qn]}function Is(){let r=o,l=a,u=r/l,c=Et(36/u,31,86)/1.62,f=St(64,76/u,c*1.92);_n=v?Ti>=1.62?c*1.62/Ti:c+(f-c)*(1.62-Ti)/.79:St(46,76/u,ot(35,48/u)/Ti),Object.assign(I,{left:-_n*u/2,right:_n*u/2,top:_n/2,bottom:-_n/2}),I.updateProjectionMatrix();let g=El();I.position.set(78*xe(g)*j(Qi),78*j(g),78*xe(g)*xe(Qi)).add(Jt),I.lookAt(Jt),I.updateMatrixWorld(),iv()}function vd(){Yt>=0&&li();let r=o<a;d(),v&&r!==o<a&&Jt.z===0&&Jt.x===(r?1.34:0)&&(Jt.x=r?0:1.34);let l=v?St(1.65,devicePixelRatio,Math.sqrt(93e4/(o*a))):St(1.6,ot(1,1600/o,devicePixelRatio),Math.sqrt(49e5/(o*a)));w.setDrawingBufferSize(o,a,l),y.style.width="100%",y.style.height="100%",Is()}let Ai=0,_e=[],Ls=[],Q=-1,Qo=0,ii=!1,Ds=!0,it,Ht,Lt,Cl,qt=new Mn;E.add(qt);let es,yd=0;function O_(){return{income:0,spent:0,carry:0,log:[]}}function B_(){if(!Ce||!es)return;let r=An-yd;r&&(yd=An,es[r>0?"income":"spent"]+=ct(r),es.log.unshift([Se,r]),es.log.length=St(6,es.log.length))}let di=!1,Ns=!1,Ce=!1,ts=Tr.free,An=0,pi=[0],ea=0,Rl=0,sr=!1,En=0,Md=0,Sd=0;function Fn(){if(!Ce)return Date.now();let r=Date.now(),l=performance.now(),u=Md+Math.floor(l-Sd);return r>=u&&(Md=r,Sd=l),ea=ot(ea,r,u)}let s0=()=>Ce?"\u7530\u56ED\u7ECF\u8425":"\u81EA\u7531\u9020\u666F",k_=[[0,-8,-2,0],[3,-10.1,-3.2,0],[4,-12,-4,0],[3,-2.1,1.4,0],[4,-13.5,4,0],[3,-8,-7,0],[7,-6.33,-.95,0],[5,-9.4,-.89,0],[5,-9.94,-.69,0],[5,-6.8,-.92,0],[6,-8,-.42,0],[6,-8,.22,0],[6,-7.86,.83,0],[6,-7.82,1.53,0],[6,-7.9,2.19,0],[8,-11,1,0],[8,-9.58,1,0],[20,-11.89,.87,0],[17,-6,2,0],[17,-4,2,0],[17,-6,4,0],[17,-4,4,0]];function r0(){return{mode:Ce?"farm":"free",region:0,epoch:Date.now(),items:structuredClone(Ce?k_.map(([r,l,...u])=>[r,l-6,...u]):o0),cash:Ox,plots:[0],seen:Date.now(),harvest:0,weather:0,wind:!0,dusk:!1,phase:.22,cycle:!Ce,hour:9.5,playDay:!1}}function si(r){return!Ce||Zf(pi,r,Se,Ke)}let o0=[[0,-6,2,0],[1,-2.4,.9,0],[23,vt(-4.4),-4.4,0],[24,10,.4,0],[26,4.2,-5,0],[3,-6.4,-5,0],[4,-10,-4,0],[3,-4.4,-10,0],[4,-10,5,0],[3,8,-6,0],[4,6,-10,0],[4,12,6,0],[3,7,9,0]],ta=[[0,-4,-2,0],[1,8,-2,1],[2,0,1,0],[3,-6.4,-3.5,0],[3,-1.55,-2.6,0],[4,-7.7,-1,0],[4,9,-4,0],[3,6.8,-4.6,0],[7,-2.7,.25,0],[7,7.2,1.92,2],[8,-6.6,.4,0],[8,-8,.4,0],[9,-6,1,0],[9,6.5,2.9,0]];for(let r=0;r<9;r++)ta.push([6,-4+r*.67,.01+j(r*.24)*1.04,0]);for(let r=0;r<5;r++)ta.push([5,-7+r*.73,1.14+.23*j(r),0]);ta.push([13,-2.8,2.1,0],[11,-6,3.75,1.97],[11,-7.5,3.4,1.58],[14,-6,3.6,0],[15,-7.42,3.3,0],[14,2.3,-1,0],[16,-3,-4,0],[17,8,3.46,0,1],[17,10,3.46,0,1],[17,8,5.46,0,0],[17,10,5.46,0,1],[20,-5.3,-.44,0]),ta.push([26,-9.5,4.25,0],[16,-3.3,4.45,0],[25,-8.76,5,0],[24,-10,-5,0],[23,vt(-8),-8,0],[21,11,-1,0],[25,-5.6,1,0],[25,6.9,.1,0],[4,-10,1,0,{size:1.13,kind:2,dense:1.2,hue:1}]),ta.push([27,6,4,0],[15,-7,3.7,0,{young:!0}]);let so=null,Pr=[],Us=[],Ir=new rn(new Zs(.085,.1,.94,10),new qr({color:16764770}));E.add(Ir),Ir.visible=!1;function bd(){so=null,Ir.visible=!1,Pr=[];for(let r of Us)E.remove(r);Us=[],Oi(Q)&&it&&(it.visible=!1)}function a0(r,[l,u,c,f,g]){let M=f*$e/2,S=xe(M)*g/2,T=-j(M)*g/2,R=pt(u-S,c-T),N=pt(u+S,c+T);r.matrixAutoUpdate=!1,r.matrix.set(S/.71,0,j(M),u,(N-R)/1.42,1,0,(R+N)/2,T/.71,0,xe(M),c,0,0,0,1),r.matrixWorldNeedsUpdate=!0}function z_(r,l){for(let[S,T,R,N,G=1.42]of _e)if(!(!Oi(S)&&S!==37)){S===37&&(G=2.52);for(let O of[-1,1]){let B=T+O*G*.5*xe(N*$e/2),H=R-O*G*.5*j(N*$e/2);ut(B-r,H-l)<(S===37?.59:.32)&&(r=B,l=H)}}let[u,c]=so||[r,l],f=ut(r-u,l-c),g=ot(1,Math.round(f/1.36)),M=-Math.atan2(l-c,r-u)*2/$e;Ht=!so||f>.33,Pr=[];for(let S=0;S<=Math.ceil(f/.18);S++){let T=S/ot(1,Math.ceil(f/.18)),R=u+(r-u)*T,N=c+(l-c)*T;(ut(R,N)>Ee-.11||Ie(R,N)>-.47)&&(Ht=!1);for(let[G,O,B]of _e)G===37&&ut(R-O,N-B)>=1.19||Oi(G)||G===5||G===6||G===11||G===12||(G===2||G===23?ct(R-vt(B))<3&&ct(N-B)<.77:ut(R-O,N-B)<Xn[G]+.05)&&(Ht=!1)}for(let S of Us)S.visible=!1;if(it.visible=!1,so)for(let S=0;S<g;S++){let T=(S+.5)/g,R=[Q,u+(r-u)*T,c+(l-c)*T,M,f/g];if(_e.some(([N,G,O])=>Oi(N)&&ut(R[1]-G,R[2]-O)<.18)&&(Ht=!1),si(R)||(Ht=!1),Pr.push(R),!Us[S]){let N=to[Q].clone();N.material=ca,N.castShadow=!1,Us.push(N),E.add(N)}Us[S].visible=!0,a0(Us[S],R)}si([Q,r,l,0,.1])||(Ht=!1),Ce&&so&&(k("hint").textContent=Pr.length+"\u6BB5 \xB7 \u5171 "+Pr.length*Kn(Q)+" \u6587"),Lt=[r,l],Ir.visible=!0,Ir.position.set(r,pt(r,l)+.38,l),Ir.material.color.set(Ht?16764770:16724258),ca.color.set(Ht?14614456:16725803)}function G_(){if(!Ht)return ht("\u8BF7\u907F\u5F00\u6CB3\u9053\u3001\u5DF2\u6709\u7269\u4EF6\u548C\u8FB9\u754C");if(so){let r=Pr.length*Kn(Q);if(!ao(r))return;Bs("build"),cn(),Pr.forEach(na),Ce?oo(-r,Q,Pr[0]):ls(),Us.forEach(l=>l.visible=!1)}else ht("\u7EE7\u7EED\u70B9\u9009\u8F6C\u89D2\u6216\u7EC8\u70B9\uFF0C\u53F3\u952E\u7ED3\u675F");so=Lt}function du(r,[l,u,c,f,g]){if(Oi(l)&&g)return a0(r,[l,u,c,f,g]);l<2&&r.scale.setScalar(l===1?.51:.74),l===21&&r.scale.setScalar(.86),l===30&&r.scale.setScalar(.84+.09*j(u*41+c*13)),l===27&&r.scale.setScalar(.68),l===16&&r.scale.setScalar(.56),l===14&&r.scale.setScalar(.72),l===43&&r.scale.set(1.33,1.29,1.39),l===15&&r.scale.setScalar(g?.young?.52:.89),(l===3||l===4)&&(r.scale.setScalar(.76+.17*ct(j(u*13+c*3))),r.rotation.y=0);let M=l===2||l===23;r.position.set(M?vt(c):u,M||l===14||l===15||l===43||Rr(l)?0:pt(u,c),c),r.rotation.y=f*$e/2+(l===3||l===4?u*23+c*47:0),no[l]&&(r.rotation.y+=l===29?.48*j(u*18+c):u*4+c*.4,r.scale.setScalar(.87+.26*ct(j(u*19+c)))),qo.includes(l)&&g&&r.scale.setScalar(g.size),M&&(r.scale.x=(zt(c)+1.16)/2.88)}function na(r){let[l,u,c]=r;if(l!==11&&l!==12){let f=(l===44?Jm[r[4]||0]:no[l]?.[Math.floor(ct(j(13*u+c))*7.99)]||to[l]).clone();if(du(f,r),f.userData.index=_e.length,l===17&&(f.userData.stage=0,f.geometry=Ji(r,0)),(l===3||l===4)&&(f.geometry=Qc(r)),l===3||l===4?(f.material=tu,f.customDepthMaterial=Gm):(jc.includes(l)||l===28||l===29)&&(f.material=ed),[0,1,24,35,37].includes(l)&&(f.material=od),l===7&&(f.material=rd),[9,23,26,34,36].includes(l)&&(f.material=ld),[14,15,16,21,27,30,43,44,45].includes(l)&&f.traverse(g=>{g.isMesh&&(g.material=_l,g.castShadow=!1)}),l===16||l===21||l===27||l===30||l===44||l===45){let g=new rn(l===30||l>=44?I_:P_,L_);g.name="shadow",g.rotation.x=-$e/2,g.position.y=.03,g.raycast=()=>{},f.add(g)}if(l===14){let g=new rn(C_,R_);g.rotation.x=-$e/2,g.position.y=.03,f.add(g)}qt.add(f)}_e.push(r)}function as(r){Lr();for(let l of qt.children)if(l.userData.stage!==void 0){l.geometry.dispose();for(let u of l.children)u.dispose()}qt.clear(),_e=[],r.forEach(na),ls()}function ri(){if(sr)return!1;try{return localStorage.setItem(ts,JSON.stringify(mu())),k("saveAlert").hidden=!0,!0}catch{return k("saveAlert").hidden=!1,!1}}window.addEventListener("storage",r=>{r.key===ts&&r.newValue!==localStorage.getItem(ts)||r.key!==ts||!r.newValue||(sr=!0,k("saveAlert").textContent="\u53E6\u4E00\u7A97\u53E3\u5DF2\u66F4\u65B0\u6B64\u6863 \xB7 \u672C\u9875\u6682\u505C\u4FDD\u5B58\uFF0C\u8BF7\u5BFC\u51FA\u6216\u5237\u65B0",k("saveAlert").hidden=!1)}),window.addEventListener("pagehide",()=>{li(),ri()});function ls(){if(B_(),Ai++,He(),w.shadowMap.needsUpdate=!0,ri(),k("count").textContent=s0()+"  \u25BE",Ce){k("balance").textContent=An.toLocaleString("zh-CN");let r=Xl.get(17)?.querySelector(".price");r&&(r.textContent=Yl(17),Xl.get(17).title=Zl(17)),(Q===17||fn[Q])&&rg(Q)}else k("freeCount").textContent="\u6536\u83B7 "+Jo}let ia=[];function l0(){return[Jt.x,Jt.z,Ti,Qi,qn,io]}function wd(r){if(!r)return Dd();Jt.set(r[0],0,r[1]).clampLength(0,Ee-.75),Ti=Et(r[2],.83,5.6),Qi=r[3],qn=r[4],io=Et(r[5],.45,1.555),Ur(),Is()}function c0(r){if(r===Se)return;Se=r,Le.value=r,je=r+1,Ee=Oo(r);let l=x;x=r?4087:33,Tt.dispose(),Ut(),bn.geometry=Tt,Ue(),pl(),x=l,Ge="",ye=null,Wn.fill(0),Qs.fill(0),eo=-1,E.remove(la),la.geometry.dispose(),la.material.dispose(),la=M0(),ug()}let u0=()=>({region:1,items:[],plots:[0],original:!1});function V_(){li(),mn(-1);let r=De||u0(),l={region:Se,items:_e,plots:pi,original:Ke,view:l0()};c0(r.region),Ke=!!r.original,pi=r.plots||[0],De=l,En=0,Ls.length=ia.length=0,wd(r.view),as(r.items),fa(Ce?"\u519C\u4E8B":"\u8425\u9020"),og()}let pu=new Set,cs=!1,Td=Tr.free+"-scroll",ro=()=>Gx(Se,pi,ma,_e);function Pl(){let r=l=>l.reduce((u,c)=>u+(c[0]===17),0);return r(_e)+r(De?.items||[])}let Ad=()=>Jf(Pl()+1);function h0(){cs=!0;try{localStorage.setItem(Td,"true")}catch{}}function f0(){let r=ro();return"\u672C\u5730\u517B\u6B96 "+r.used+" / "+r.limit+" \u70B9\u3000\u8349\u9C7C "+r.fish+" / "+r.fishLimit+" \u5C3E"}function sa(){let r=Ce?null:Pn(Tr.farm)??[121,13,12,11].map(T=>Pn("xishan-v"+T+"-farm")).find(T=>T&&uo(T,"farm")),l=Ce?{region:Se,items:_e,plots:pi,other:De,collected:[...pu],epoch:_t}:r&&uo(r,"farm")?r:null,u=()=>Vx(l,Ce?Fn():Math.max(Date.now(),l?.seen||0)),{targets:c,milestones:f,ready:g}=u(),M=T=>T.map(([R,N,G])=>'<div class="track '+(N>=G?"done":"")+'"><span>'+R+'</span><progress value="'+N+'" max="'+G+'"></progress><em>'+(N>=G?"\u2713 ":"")+N+" / "+G+"</em></div>").join(""),S=cs?"\u56FE\u5377\u5DF2\u5165\u85CF \xB7 \u81EA\u7531\u9020\u666F\u53EF\u524D\u5F80\u955C\u6E56":g?"\u5C71\u6C34\u5DF2\u6210 \xB7 \u5728\u7530\u56ED\u7ECF\u8425\u4E2D\u9886\u53D6\u56FE\u5377":"\u7ECF\u8425\u8FBE\u6807\u9886\u53D6\u56FE\u5377\uFF0C\u89E3\u9501\u955C\u6E56\u9020\u666F";ks(o<370?"\u955C\u6E56\u56FE\u5377":"\u5BB6\u56ED\u624B\u8BB0 \xB7 \u955C\u6E56\u56FE\u5377",'<div class="chronicle"><p class="scrollNote">'+S+"</p>"+M(c)+"<small>\u666F\u81F4\u53EA\u770B\u4E91\u6EAA\u8C37\u73B0\u6709\u5E03\u7F6E\u3002\u7ECF\u8425\u4E24\u5730\u968F\u65F6\u514D\u8D39\u5F80\u8FD4\u3002</small>"+(Ce?cs?"":'<button class="mainBtn" id="claimScroll" '+(g?"":"disabled")+">\u53D6\u5F97\u955C\u6E56\u56FE\u5377</button>":'<button class="mainBtn" id="goFarm">\u524D\u5F80\u7530\u56ED\u7ECF\u8425</button>')+"<p>\u7530\u56ED\u8DB3\u8FF9 \xB7 \u968F\u5FC3\u8BB0\u5F55\uFF0C\u4E0D\u5F71\u54CD\u89E3\u9501</p>"+M(f)+"<small>\u6536\u83B7\u79CD\u7C7B\u4ECE\u672C\u7248\u8D77\u8BB0\u5F55\u3002\u4E00\u4E2A\u6E38\u620F\u5E74\u4E3A 4 \u5C0F\u65F6 20 \u5206\uFF0C\u542B\u79BB\u7EBF\u65F6\u5149\u3002</small>"+(Ce?"<p>"+f0()+"</p><small>\u9E21\u9E2D\u5404\u5360 1 \u70B9\uFF0C\u725B\u5360 3 \u70B9\u3002\u6269\u5730\u589E\u52A0\u989D\u5EA6\uFF0C\u8349\u9C7C\u8FD8\u9700\u9C7C\u4F4D\u3002<br>\u4E24\u5730\u5171 "+Pl()+" \u7530\uFF0C\u4E0B\u5757 "+Ad()+" \u6587\u3002\u7B2C 11\u300121\u300131\u300141\u300161\u3001101 \u7530\u8D77\u5206\u522B\u4E3A 80\u3001180\u3001360\u3001720\u30011500\u30013000 \u6587\u3002\u56DE\u6536\u8FD4\u539F\u5F00\u57A6\u4EF7\u7684\u4E00\u534A\u3002</small>":"")+"</div>"),Ce||(k("goFarm").onclick=()=>{Uu(),lr.querySelector("[data-mode=farm]").click()}),k("claimScroll")&&(k("claimScroll").onclick=()=>{if(!Ce||!u().ready||sr)return ht("\u8BF7\u5148\u6838\u5BF9\u5730\u5951\u3001\u666F\u81F4\u548C\u5B58\u6863");if(confirm("\u9886\u53D6\u540E\u6C38\u4E45\u5F00\u653E\u81EA\u7531\u9020\u666F\u7684\u955C\u6E56\uFF0C\u5E76\u6E05\u7A7A\u5F53\u524D\u64A4\u9500\u4E0E\u91CD\u505A\u8BB0\u5F55\u3002\u786E\u5B9A\u9886\u53D6\u5417\uFF1F")){if(cs=!0,!ri())return cs=!1,ht("\u4FDD\u5B58\u672A\u5B8C\u6210\uFF0C\u8BF7\u5148\u5907\u4EFD");h0(),Ls.length=ia.length=0,sa()}})}k("growthKey").onclick=()=>{k("help").close(),sa()};function H_(){if(!Ce&&!Se&&!cs&&Pn(Td)===!0&&(cs=!0),!Ce&&!Se&&!cs)return sa();nn.open||(ks("\u5C71\u6CB3\u6E38\u5386","<p>\u73B0\u5C45 \xB7 "+Fo[Se]+'\u3000\u4E24\u5730\u968F\u65F6\u514D\u8D39\u5F80\u8FD4</p><button id="travel" class="wideBtn"><em>'+(Se?"\u6EAF\u6EAA\u800C\u4E0A \xB7 \u4E91\u6EAA\u8C37":"\u987A\u6D41\u800C\u4E0B \xB7 \u955C\u6E56\u5E73\u539F")+"</em><small>"+(Se?"\u5C71\u95F4\u5C0F\u9662\uFF0C\u6EAA\u6865\u6843\u6797":"\u65F7\u91CE\u8FDE\u5929\uFF0C\u4E1C\u5CB8\u5165\u6E56")+"</small></button><p>\u5207\u6362\u524D\u81EA\u52A8\u4FDD\u5B58\uFF0C\u5F80\u8FD4\u540E\u6E05\u7A7A\u64A4\u9500\u5386\u53F2\u3002"+(Ce?"\u4E24\u5730\u5171\u7528\u94DC\u94B1\u4E0E\u65F6\u4EE4\uFF0C\u79BB\u56FE\u7EE7\u7EED\u751F\u957F\u3002":"\u4E24\u5730\u5206\u522B\u4FDD\u7559\u5E03\u7F6E\u3002")+"</p>"+(Ce?'<button id="mapDeed" class="mainBtn">\u672C\u5730\u5730\u5951 \xB7 \u6269\u5730</button>':"")),Ce&&(k("mapDeed").onclick=()=>Ou()),lr.insertAdjacentHTML("beforeend",'<button id="journeyNotes">\u5BB6\u56ED\u624B\u8BB0 \xB7 \u955C\u6E56\u56FE\u5377</button>'+(Se?'<button id="lakeside">\u6E56\u7554\u89C2\u666F</button>':"")),k("journeyNotes").onclick=sa,Se&&(k("lakeside").onclick=()=>{nn.close(),mn(-1),wd([49,-.75,v?o<a?2.55:1.29:1.56,-.09,3,.54]),ri()}),k("travel").onclick=()=>{if(!ri())return ht("\u8BF7\u5148\u5907\u4EFD\u5F53\u524D\u8FDB\u5EA6");nn.close();let r=k("journey");r.textContent=Se?"\u6EAF\u6EAA\u800C\u4E0A \xB7 \u4E91\u6EAA\u8C37":"\u987A\u6D41\u800C\u4E0B \xB7 \u955C\u6E56\u5E73\u539F",r.hidden=!1,r.animate([{opacity:0},{opacity:1}],{duration:320}),setTimeout(()=>{try{V_()}finally{requestAnimationFrame(()=>r.animate([{opacity:1},{opacity:0}],{duration:640}).onfinish=()=>r.hidden=!0)}},340)})}k("waypoint").onclick=k("journeyKey").onclick=H_;function mu(){let r={scroll:cs,collected:[...pu],region:Se,original:Ke,view:l0(),other:structuredClone(De),mode:Ce?"farm":"free",items:structuredClone(_e),harvest:Jo,weather:wt,wind:wi,dusk:ii,phase:$i,cycle:Bi,hour:Tn,playDay:Ki};return Ce&&Object.assign(r,{accounts:structuredClone(es),epoch:_t,cash:An,plots:[...pi],seen:Fn()}),r}function cn(){ia.length=0,Ls.push(mu()),Ls.length>60&&Ls.shift()}function Il(r,l=!1){pu=new Set(r.collected||[]),(r.scroll||!Ce&&(r.region===1||r.other?.items?.length))&&h0();let u=Se!==(r.region||0);if(c0(r.region||0),Ke=r.original??r.region==null,De=structuredClone(r.other||u0()),_t=r.epoch||r.seen||Date.now(),Fx(_t),Ce)for(let c of r.items)c[0]===14&&!c[4]&&(c[4]=r.seen);cd=!1,(l||u)&&wd(r.view),Ce&&(es=structuredClone(r.accounts||O_()),An=yd=r.cash,pi=r.plots.slice(),ea=ot(ea,r.seen),Md=ea,Sd=performance.now()),x_(r),Jo=r.harvest||0,wt=r.weather||0,wi=r.wind!==!1,ii=!!r.dusk,as(r.items),Ur()}function Ll(r=!1){r!==!0&&(r=!1),li(),bd(),Yt>=0&&mn(-1);let l=r?ia:Ls,u=r?Ls:ia;if(l.length&&Bs("undo"),!l.length)return ht(r?"\u6682\u65E0\u53EF\u91CD\u505A\u64CD\u4F5C":"\u6682\u65E0\u53EF\u64A4\u9500\u64CD\u4F5C");u.push(mu()),Il(l.pop()),ht(r?"\u5DF2\u91CD\u505A":"\u5DF2\u64A4\u9500")}let gu={44:"\u7530\u56ED\u732B \xB7 \u9009\u53D6\u53EF\u6362\u82B1\u8272 \xB7 \u86CB\u5976\u6536\u76CA +5%\uFF0C\u540C\u7C7B\u4E0D\u53E0\u52A0",45:"\u4E39\u9876\u9E64 \xB7 \u559C\u5C45\u6C34\u5CB8\u8349\u5730 \xB7 \u666F\u81F4 +45",27:"\u5B88\u7530 \xB7 \u4F5C\u7269\u6536\u76CA +5%\uFF0C\u540C\u7C7B\u4E0D\u53E0\u52A0",33:"\u8377\u53F6 \xB7 \u5728\u6316\u51FA\u7684\u6E56\u4E2D\u70B9\u51FB\u6216\u62D6\u52A8",35:"\u4E91\u6816\u5B85 \xB7 \u9009\u4E00\u7247\u5F00\u9614\u5E73\u5730\uFF0CR \u8F6C\u5411",36:"\u56F4\u5899 \xB7 \u5148\u70B9\u8D77\u70B9\uFF0C\u518D\u70B9\u8F6C\u89D2\u6216\u95E8\u697C\u4E24\u4FA7\uFF0C\u53F3\u952E\u6536\u5C3E",37:"\u95E8\u697C \xB7 R \u8F6C\u5411\uFF0C\u653E\u7F6E\u540E\u53EF\u4ECE\u4E24\u4FA7\u63A5\u5899",30:"\u70B9\u8349\u5730\u653E\u517B\u9E21 \xB7 \u7A7A\u624B\u70B9\u51FB\u542C\u53EB\u58F0",31:"\u8377\u82B1 \xB7 \u4EC5\u53EF\u79CD\u5728\u6316\u51FA\u7684\u6E56\u91CC",32:"\u7761\u83B2 \xB7 \u4EC5\u53EF\u79CD\u5728\u6316\u51FA\u7684\u6E56\u91CC",23:"\u70B9\u51FB\u6CB3\u9762\u67B6\u8BBE\u77F3\u62F1\u6865",25:"\u6309\u4F4F\u62D6\u52A8\u79CD\u690D\u9E22\u5C3E",10:"\u70B9\u9009\u7269\u4EF6\uFF0C\u5728\u4E0B\u65B9\u786E\u8BA4\u79FB\u9664 \xB7 \u6C60\u5858\u8BF7\u7528\u56DE\u586B",11:"\u6309\u4F4F\u62D6\u52A8\u6316\u6E56 \xB7 \u8C03\u8282\u5DE6\u4FA7\u534A\u5F84",12:"\u62D6\u52A8\u586B\u6E56 \xB7 \u6536\u56DE\u79BB\u6C34\u7684\u52A8\u7269\u548C\u6C34\u751F\u82B1\u5349",13:"\u70B9\u51FB\u7A7A\u5730\u751F\u706B \xB7 \u518D\u70B9\u8425\u706B\u7184\u706D",14:"\u70B9\u6C34\u9762\u653E\u9E2D \xB7 \u7528\u79FB\u9664\u5DE5\u5177\u6536\u56DE",15:"\u70B9\u6C34\u9762\u653E\u517B\u4E00\u5927\u4E00\u5C0F\u4E24\u5C3E\u9526\u9CA4",16:"\u70B9\u8349\u5730\u653E\u517B\u72D0\u72F8",17:"\u70B9\u51FB\u5F00\u57A6 \xB7 \u9760\u8FD1\u7530\u8FB9\u81EA\u52A8\u62FC\u63A5 \xB7 \u518D\u70B9\u64AD\u79CD\u6216\u6536\u83B7",18:"\u70B9\u51FB\u7A7A\u7530\u64AD\u79CD \xB7 20 \u79D2\u6210\u719F\u540E\u70B9\u51FB\u6536\u83B7",19:"\u6309\u4F4F\u6D82\u8349",20:"\u70B9\u9009\u79CD\u690D\u704C\u6728",21:"\u70B9\u8349\u5730\u653E\u517B\u9EC4\u725B",22:"\u70B9\u9009\u67E5\u770B \xB7 \u53EF\u79FB\u9664\u3001\u8F6C\u5411\u3001\u70B9\u706B\u6216\u8015\u79CD"};for(let r of xn.keys())gu[r]=pn[r]+" \xB7 \u70B9\u7A7A\u7530\u64AD\u79CD \xB7 20 \u79D2\u540E\u70B9\u7530\u6536\u83B7";let Kt=new rn(new Xr(.946,1,72),new ui({color:16773021,depthTest:!1,transparent:!0,opacity:.92,side:Rn}));Kt.rotation.x=-$e/2,Kt.renderOrder=999,Kt.visible=!1,E.add(Kt);let un=-1,us=!1,$t=-1;function W_(){let r=un;if(_e[r]?.[0]!==17)return;let l=_e.slice(),u=new Set([r]),c=[r],f=0;for(;c.length;){let g=c.shift(),[,M,S,T]=l[g],R=_e[g],N=_e.map((G,O)=>[O,G[1]-R[1],G[2]-R[2]]).filter(([G,O,B])=>_e[G][0]===17&&!u.has(G)&&ut(O,B)<3.22).sort((G,O)=>ut(G[1],G[2])-ut(O[1],O[2]));for(let[G,O,B]of N){let H=M+2*Math.round(O/2),K=S+2*Math.round(B/2);!si([17,H,K,T])||ut(H,K)>Ee-1.42||Ie(H,K)>-1.53||ut(H-_e[G][1],K-_e[G][2])>1.48||l.some(([fe,be,Pe],Fe)=>Fe!==G&&![11,12].includes(fe)&&(fe===17?u.has(Fe)&&ct(be-H)<1.99&&ct(Pe-K)<1.99:ut(be-H,Pe-K)<Xn[fe]+1))||(l[G]=[17,H,K,T,..._e[G].slice(4)],c.push(G),u.add(G),f++)}}if(!f)return ht("\u9644\u8FD1\u6CA1\u6709\u80FD\u5B89\u5168\u62FC\u63A5\u7684\u7530\u5757");for(let g of u)if(l.some(([M,S,T],R)=>M===17&&!u.has(R)&&ct(S-l[g][1])<1.999&&ct(T-l[g][2])<1.999))return ht("\u76F8\u90BB\u7530\u5730\u7A7A\u95F4\u4E0D\u8DB3\uFF0C\u8BF7\u5148\u817E\u51FA\u4F4D\u7F6E");cn(),as(l),ht("\u5DF2\u6574\u7406 "+u.size+" \u5757\u7530 \xB7 \u53EF\u64A4\u9500")}function Lr(){k("styleBox").hidden=!0,un=-1,k("choice").hidden=!0,Kt.visible=!1}function ra(r){if(r<0)return Lr();un=r;let[l,u,c,f,g]=_e[r];nu(l),Q===10&&(k("styleBox").hidden=!0),k("tidy").hidden=l!==17,k("choice").hidden=!1,k("label").textContent=l===11?"\u6E56\u9762\u7B14\u89E6":l===17?g?pn[_e[r][5]??18]+"\u7530":"\u7A7A\u7530":pn[l],k("choice").classList.toggle("removal",Q===10),Q===10&&(k("label").textContent="\u5F85\u79FB\u9664 \xB7 "+k("label").textContent),k("delete").textContent=Ce?"\u56DE\u6536 \xB7 "+js(_e[r])+"\u6587":"\u79FB\u9664",k("relocate").hidden=!_u(l),k("interact").hidden=![13,17].includes(l)&&!(Ce&&fn[l]),k("spin").hidden=!vu(l),k("spin").textContent=l===44?"\u6362\u82B1\u8272":"\u8F6C\u5411",Ce&&fn[l]&&(k("delete").textContent="\u51FA\u552E \xB7 "+js(_e[r])+"\u6587"),Q===10&&(k("delete").textContent=Ce?(fn[l]?"\u786E\u8BA4\u51FA\u552E \xB7 ":"\u786E\u8BA4\u56DE\u6536 \xB7 ")+js(_e[r])+"\u6587":"\u786E\u8BA4\u79FB\u9664"),l===44&&(k("spin").hidden=!1,k("label").textContent=(Q===10?"\u5F85\u79FB\u9664 \xB7 ":"")+["\u6A58\u767D\u732B","\u4E09\u82B1\u732B","\u72F8\u82B1\u732B"][g||0]+(Ce?" \xB7 \u86CB\u5976\u6536\u76CA +5%":"")),Ce&&l===11?(k("delete").hidden=!0,k("label").textContent="\u6C60\u5858 \xB7 \u8BF7\u7528\u5C71\u6C34\u91CC\u7684\u56DE\u586B\u5DE5\u5177"):k("delete").hidden=!1,k("interact").textContent=fn[l]?"\u6536\u53D6\u73B0\u552E":l===13?f===-1?"\u70B9\u706B":"\u7184\u706D":g?"\u6536\u83B7":"\u79CD\u80E1\u841D\u535C"}function oo(r,l,u,c){An+=r,Ce&&Nu(r,l,u),ls(),c&&ht(c)}function ao(r){return!Ce||An>=r?!0:(ht("\u8FD8\u5DEE "+(r-An)+" \u6587 \xB7 \u53EF\u514D\u8D39\u79CD\u80E1\u841D\u535C"),!1)}function d0(r){let l=0,u=0,c=0;for(let{g:T,a:R}of r){let N=T.value*T.count;R[0]===17&&(l+=N),[14,21,30].includes(R[0])&&(u+=N),c+=N}let f=T=>_e.some(R=>R[0]===T)||De?.items.some(R=>R[0]===T),g=(es?.carry||0)+(f(27)?l*5:0)+(f(44)?u*5:0),M=Math.floor(g/100),S=Jo===0&&l?9:0;return{total:c+M+S,extra:M,gift:S,carry:g%100}}function oa(r,l=!1){let u=Fn(),c=[],f=(H,K)=>{let fe=H[K],be=zo(fe,u,Ce,pn);be?.count&&c.push({list:H,i:K,g:be,a:fe})};for(let H of r)f(_e,H);if(l&&De&&De.items.forEach((H,K)=>f(De.items,K)),!c.length)return ht("\u8FD8\u6CA1\u6709\u53EF\u6536\u7684\u4EA7\u7269");cn();let{total:g,extra:M,gift:S,carry:T}=d0(c),R=0,N=new Map;for(let{list:H,i:K,g:fe,a:be}of c)Ce&&pu.add(fe.kind),H[K]=zx(be,fe,u),R+=fe.count,N.set(fe.name,(N.get(fe.name)||0)+fe.count);Jo+=R,Lr();let{g:G,a:O,list:B}=c[0];if(Ce){es.carry=T;let H=[...N].map(([K,fe])=>K+" \xD7 "+fe).join("\u3000");oo(g,G.kind,B===_e?O:[0,Jt.x,Jt.z],H+(M?" \xB7 \u76F8\u4F34 +"+M:"")+(S?" \xB7 \u5F00\u56ED +9":"")+" \xB7 \u5171\u5F97 "+g+" \u6587"),En===2&&(En=3)}else ls(),ht("\u6536\u83B7 "+R+" "+G.unit+G.name);Bs("build")}function Ed(r,l){if(Ce&&Qr(Fn(),_t)&&!Xf.includes(l))return ht("\u51AC\u5929\u53EF\u64AD\u80E1\u841D\u535C\u548C\u571F\u8C46 \xB7 \u5176\u4ED6\u79CD\u5B50\u5F85\u6625\u6696");let u=r.filter(M=>_e[M]?.[0]===17&&!_e[M][4]),c=Kn(l)*u.length;if(!u.length)return ht("\u8BF7\u5148\u5F00\u57A6\u7A7A\u7530");if(!ao(c))return;cn();let f=Fn();for(let M of u)_e[M]=[..._e[M].slice(0,4),f,l,..._e[M].slice(6)];En===1&&(En=2);let g="\u64AD\u4E0B"+u.length+"\u7530"+pn[l]+" \xB7 "+Zi(ko(l,Ce))+"\u540E\u53EF\u6536";Ce?oo(-c,l,_e[u[0]],g):(ls(),ht(g)),Lr(),Bs("build")}function Dl(r){let l=_e[r];if(!l)return;let[u,c,f,g,M]=l;if(Ce&&u===43){let T=wr(_e);return Nl(T.ponds.indexOf(T.at(c,f)))}if(u===13){cn(),_e[r]=[u,c,f,g===-1?0:-1],ls(),ht(g===-1?"\u5DF2\u70B9\u71C3":"\u5DF2\u7184\u706D"),Lr();return}if(u===17&&!M)return Ed([r],xn.has(Q)?Q:18);let S=zo(l,Fn(),Ce,pn);if(S){if(S.count)return oa([r]);ht(S.name+" \xB7 "+(S.paused?"\u51B0\u5C01\u8D8A\u51AC \xB7 ":S.young?"\u5C1A\u5728\u6210\u957F \xB7 ":"")+Zi(S.wait)+"\u540E\u6536\u53D6"+(Ce?" \xB7 \u6BCF"+S.unit+S.value+"\u6587":""))}}function X_(r){if(r<0)return;let l=_e[r];if(Ce&&l[0]===11)return ht("\u8BF7\u4F7F\u7528\u5C71\u6C34\u91CC\u7684\u56DE\u586B\u5DE5\u5177");if(Ce&&!Se&&l[0]===17&&_e.filter(c=>c[0]===17).length===1)return ht("\u4FDD\u7559\u6700\u540E\u4E00\u5757\u7530 \xB7 \u53EF\u514D\u8D39\u642C\u79FB");if(Ce&&un!==r){ra(r);return}if(Ce&&l[0]===17&&l[4]&&!confirm("\u8FD9\u5757\u7530\u8FD8\u79CD\u7740"+pn[l[5]??18]+"\uFF0C\u6536\u56DE\u53EF\u5F97 "+js(l)+" \u6587\u3002\u4F5C\u7269\u548C\u79CD\u5B50\u4F1A\u4E00\u8D77\u5931\u53BB\uFF0C\u786E\u5B9A\u6536\u56DE\u5417\uFF1F")||Ce&&fn[l[0]]&&!confirm("\u786E\u8BA4\u51FA\u552E"+pn[l[0]]+"\uFF0C\u5F97 "+js(l)+" \u6587\uFF1F\u672A\u6536\u7684\u4EA7\u7269\u5C06\u4E00\u540C\u79FB\u9664\u3002"))return;cn();let u=l[0]===11;Ce&&(An+=js(l),Nu(js(l),l[0],l),lo&&ht("\u6536\u56DE "+js(l)+" \u6587 \xB7 \u73B0\u6709 "+An+" \u6587")),as(_e.filter((c,f)=>f!==r)),u&&as(_e.filter(([c,f,g])=>Rr(c)?ad(c,f,g):![14,15,43].includes(c)||Ie(f,g)>.22)),Lr()}function p0(){let r=wr(_e).ponds;ks("\u6E14\u4E8B \xB7 "+Fo[Se],"<p>\u6BCF 5 \u5E73\u65B9\u6B65\u6709\u6548\u6C34\u9762\u53EF\u653E\u4E00\u5C3E\u8349\u9C7C\u82D7\uFF0C\u6BCF\u5858\u6700\u591A 30 \u5C3E\u3002\u76F8\u8FDE\u6C34\u9762\u5408\u7B97\uFF0C\u91CD\u53E0\u6316\u6398\u53EA\u7B97\u4E00\u6B21\u3002</p>"+r.map((l,u)=>'<button class="wideBtn" data-pond="'+u+'">\u9C7C\u5858 '+(u+1)+"\u3000"+l.area.toFixed(1)+" \u5E73\u65B9\u6B65\u3000<em>"+l.fish.length+" / "+l.capacity+" \u5C3E</em></button>").join("")+"<small>\u4ECE\u300C\u5C71\u6C34\u300D\u6316\u6E56\u3002\u7A7A\u624B\u70B9\u6C34\u9762\u7BA1\u7406\u672C\u5858\uFF0C\u5929\u7136\u6EAA\u6E56\u53EF\u653E\u9526\u9CA4\u3002</small>");for(let l of lr.querySelectorAll("[data-pond]"))l.onclick=()=>Nl(+l.dataset.pond)}function Nl(r){let l=wr(_e),u=l.ponds[r];if(!u)return p0();let c=Fn(),f=Qr(c,_t),g=u.fish,M=g.reduce((O,B)=>O+zo(_e[B],c,!0,pn).count,0),S=g.filter(O=>Um(_e[O],c)>=1).length,T=ro(),R=[],N=f?0:St(T.fishLimit-T.fish,u.capacity-g.length,Math.floor(An/Kn(43)));if(N>0)for(let O of u.cells){let[B,H]=l.position(O);if(!(ke(B,H)<=.66||!si([43,B,H,0])||rt(B,H)<=0||ut(B,H)+.47>Ee)&&!(_e.some(([K,fe,be])=>K!==11&&K!==12&&ut(B-fe,H-be)<.95*(.47+Xn[K]))||R.some(([K,fe])=>ut(B-K,H-fe)<1.36))&&(R.push([B,H]),R.length===N))break}ks("\u8377\u5858\u6E14\u8DA3 \xB7 \u7B2C"+(r+1)+"\u5858","<p>\u6709\u6548\u6C34\u9762 "+u.area.toFixed(1)+" \u5E73\u65B9\u6B65\u3000\xB7\u3000\u9C7C\u4F4D "+g.length+" / "+u.capacity+'</p><div class="row"><div>\u6210\u9C7C '+S+" \u5C3E\u3000\u5E7C\u9C7C "+(g.length-S)+" \u5C3E<small>\u5355\u5858\u6BCF 5 \u5E73\u65B9\u6B65 1 \u5C3E\uFF0C\u6700\u591A 30 \u5C3E \xB7 \u672C\u5730 "+T.fish+"/"+T.fishLimit+" \u5C3E</small></div><em>\u9C9C\u9C7C "+M+" \u5C3E</em></div><p>"+(f?"\u6E56\u9762\u51B0\u5C01\uFF0C\u6625\u6696\u540E\u7EE7\u7EED\u751F\u957F\u3002":T.fish>=T.fishLimit?"\u672C\u5730\u8349\u9C7C\u5DF2\u6EE1\uFF0C\u6269\u5730\u53EF\u589E\u517B\u3002":g.length>=u.capacity?"\u9C7C\u4F4D\u5DF2\u6EE1\uFF0C\u5411\u5916\u6316\u6DF1\u6269\u5858\u53EF\u589E\u52A0\u5BB9\u91CF\u3002":R.length?"\u4E09\u5206\u949F\u957F\u5927\uFF0C\u6BCF\u4E24\u5206\u949F\u6536\u4E00\u5C3E\uFF0C\u7559\u79CD\u7EED\u517B\u3002":"\u53EF\u7528\u6DF1\u6C34\u4E0D\u8DB3\u6216\u4F59\u989D\u4E0D\u591F\u3002")+'</p><div class="actionsLine"><button id="oneFry" '+(R.length?"":"disabled")+'>\u653E\u82D7 135\u6587</button><button id="fullFry" '+(R.length?"":"disabled")+">\u653E "+R.length+" \u5C3E \xB7 "+R.length*Kn(43)+'\u6587</button><button id="pullNet" class="mainBtn" '+(M?"":"disabled")+">\u6536\u9C7C +"+M*31+"\u6587</button></div>");function G(O){if(!O||!ao(O*Kn(43)))return;let B=Fn();if(Qr(B,_t))return nn.close(),ht("\u6E56\u9762\u51B0\u5C01\uFF0C\u5F85\u6625\u6696\u518D\u653E\u517B");nn.close(),cn();for(let[H,K]of R.slice(0,O))na([43,H,K,0,B,B]);oo(-O*Kn(43),43,_e.at(-1),"\u653E\u5165\u8349\u9C7C\u82D7 "+O+" \u5C3E")}k("oneFry").onclick=()=>G(1),k("fullFry").onclick=()=>G(R.length),k("pullNet").onclick=()=>{nn.close(),oa(g)}}function q_(r,l){let u=Be;if(Q===11&&_e.some(([f,g,M])=>![11,12,14,15,31,32,33,43].includes(f)&&ut(r-g,l-M)<u+Xn[f]+.27))return!1;let c=ke(r,l);if((Q===11?c>u-.39:c<-u-.22)||Q===12&&!Ae.some(([f,g,M,S])=>f===11&&ut(r-g,l-M)<u+S)||!ao(Kn(Q)))return!1;if(us||(cn(),us=!0),Ce&&Q===11&&(An-=Kn(Q),Nu(-Kn(Q),11,[11,r,l])),Q===12){_e=_e.filter(([g,M,S,T])=>g!==11||ut(r-M,l-S)+T>u+.09);let f=0;_e.forEach(([g],M)=>{g!==11&&g!==12&&(qt.children[f++].userData.index=M)})}return Q===11||_e.some(f=>f[0]===11)?_e.push([Q,r,l,u]):_e=_e.filter(f=>f[0]!==12),Au||m0(r,l),!0}function m0(r,l){if(He(),Q===12){let u=new Set;if(Ce)for(let f of wr(_e).ponds)for(let g of f.fish.slice(f.capacity))u.add(g);let c=_e.filter(([f,g,M],S)=>Rr(f)?ad(f,g,M):f===43?!u.has(S)&&ke(g,M)>.39:![14,15].includes(f)||Ie(g,M)>.22);if(Ce&&c.length!==_e.length){let f=_e.reduce((g,M)=>g+(c.includes(M)?0:js(M)),0);if(!confirm("\u56DE\u586B\u5C06\u6536\u56DE "+(_e.length-c.length)+" \u4E2A\u79BB\u6C34\u6216\u8D85\u5BB9\u91CF\u7684\u751F\u7075\u4E0E\u82B1\u53F6\uFF0C\u8FD4 "+f+" \u6587\u3002\u672A\u6536\u4EA7\u7269\u4F1A\u5931\u53BB\uFF0C\u4ECD\u8981\u56DE\u586B\u5417\uFF1F")){let g=Ls.pop();return g&&Il(g),us=!1,!1}An+=f,ht("\u79BB\u6C34\u751F\u7075\u4E0E\u82B1\u53F6\u5DF2\u6536\u56DE \xB7 \u8FD4 "+f+" \u6587"),Nu(f,12,[12,r,l])}if(!Ae.length||c.length!==_e.length)return as(c),!0}return ls(),!0}function xu(){let r=new Z,l=hs.ray,u=(1.7-l.origin.y)/l.direction.y,c=-l.origin.y/l.direction.y,f=Tt.parameters.widthSegments,g=f/Tt.parameters.width;for(let M=0;M<13;M++){let S=(u+c)*.5;l.at(S,r);let T=g*r.x+f/2,R=g*r.z+f/2,N=Math.floor(T),G=Math.floor(R),O=G*(f+1)+N;if(N<0||N>=f||G<0||G>=f)return;let B=kn.lerp(kn.lerp(Pt.getY(O),Pt.getY(O+1),T-N),kn.lerp(Pt.getY(O+f+1),Pt.getY(O+f+2),T-N),R-G);r.y>ot(0,B)?u=S:c=S}return{point:r}}let Cd=r=>Cs[r][3]*Yf;function Y_(){if(Li||Yt>=0||Q!==17&&!xn.has(Q))return;let r=_e[$t],l=Ce?Zl(Q):gu[Q];if(r?.[0]===17){let[,,,,u,c=18]=r,f=Math.ceil((u+ko(c,Ce)-Fn())/1e3);l=u?pn[c]+" \xB7 "+(f>0?"\u8FD8\u6709 "+f+" \u79D2\u6210\u719F":"\u5DF2\u6210\u719F \xB7 \u70B9\u51FB\u6536\u83B7")+(Ce?" \xB7 \u4E00\u7530\u552E "+Cd(c)+"\u6587":""):"\u7A7A\u7530 \xB7 \u70B9\u51FB\u79CD\u690D"+pn[xn.has(Q)?Q:18]}k("hint").textContent!==l&&(k("hint").textContent=l)}function rr(r){hs.setFromCamera({x:r.clientX/o*2-1,y:1-r.clientY/a*2},I);let l=xu();if(l){let R=l.point;Q<0&&$c(r,R);for(let N of qt.children){if(!jc.includes(_e[N.userData.index][0]))continue;let G=N.position.clone();if(G.y+=([3,4].includes(_e[N.userData.index][0])?2.5:.3)*N.scale.y,hs.ray.distanceToPoint(G)<1.67*N.scale.y){if(N.material===tu){let O=hs.ray.closestPointToPoint(G,new Z);nd.value.set(O.x,O.y,O.z,1)}else R=N.position;break}}eu.value.set(R.x,R.z,1)}if(Q<0||(Ht=!1,$t=-1,!l))return;let{x:u,z:c}=l.point;if((Q===17||xn.has(Q))&&Yt<0&&($t=_e.findIndex(([R,N,G])=>R===17&&ct(u-N)<=1&&ct(c-G)<=1),$t>=0||xn.has(Q))){it&&(it.visible=!1),Kt.visible=!1,$t>=0?zd(_e[$t],!0):_i.visible=!1;return}if([10,22,13].includes(Q)&&Yt<0){qt.updateMatrixWorld(!0);let R=hs.intersectObjects(qt.children,!0)[0]?.object;for(;R&&R.parent!==qt;)R=R.parent;if($t=R?.userData.index??-1,$t<0&&[10,22].includes(Q)){let N=1/0;for(let G of qt.children){let O=G.userData.index,[B,H,K,fe,be]=_e[O];if(!qo.includes(B))continue;let Pe=ut(u-H,c-K);Pe<ot(.23,Xn[B]*(be?.size||1))&&Pe<N&&(N=Pe,$t=O)}}if($t<0&&[10,22].includes(Q)&&ke(u,c)>0&&($t=_e.findLastIndex(([N,G,O,B])=>N===11&&ut(u-G,c-O)<B)),$t<0&&($t=_e.findIndex(([N,G,O])=>[13,17].includes(N)&&ut(u-G,c-O)<Xn[N])),xn.has(Q)&&_e[$t]?.[0]!==17&&($t=-1),xn.has(Q)||[10,22].includes(Q)||$t>=0&&_e[$t][0]===Q){it&&(it.visible=!1),(Q!==22||un<0)&&(Kt.visible=$t>=0,$t>=0&&g0($t));return}}if(Oi(Q))return z_(u,c);if(Q===11||Q===12){Lt=[Q,u,c,Be],Ht=ut(u,c)+Be<Ee&&(Q===12||rt(u,c)>Be+.43),Ht=Ht&&si(Lt),Q===11&&_e.some(([R,N,G])=>![11,12,14,15,31,32,33,43].includes(R)&&ut(u-N,c-G)<Be+Xn[R]+.27)&&(Ht=!1),Kt.visible=!0,Kt.position.set(u,l.point.y+.1,c),Kt.scale.setScalar(Be),Kt.material.color.set(Ht?16773021:16737109);return}Kt.visible=!1;let f=Qo;if(Q===17){[u,c,f]=Om(u,c);let R=[u.toFixed(1),c.toFixed(1),f].join();it.userData.stamp!==R&&(it.userData.stamp&&it.geometry.dispose(),it.geometry=Ji([17,u,c,f],0),it.userData.stamp=R)}let g=rt(u,c),M=Xn[Q]*(qo.includes(Q)?xl(Q).size:1),S=Q===2||Q===23,T=[14,15].includes(Q);S&&(u=vt(c)),Lt=[Q,u,c,S?0:f],qo.includes(Q)&&Lt.push({...xl(Q)}),Yt>=0&&(Lt=[Q,u,c,hn.angle,..._e[Yt].slice(4)],M=Xn[Q]*(Lt[4]?.size||1)),Ht=(!S||!Se||u+3<os(c))&&si(Lt)&&ut(u,c)+(Q===17?1.42:M)<=Ee&&(Q===43?ke(u,c)>.66&&rt(u,c)>0:Rr(Q)?ad(Q,u,c):T?Ie(u,c)>.29:S?g<.55&&ut(ct(u)+zt(c)+1,c)<Ee:Ie(u,c)<-M*(Q===35||Q===37?1:Q<2||Q===17?1.24:.5)-.24);for(let R of _e){if(R===_e[Yt])continue;let[N,G,O,B,H]=R;if(N===11||N===12)continue;(N===2||N===23)&&(G=vt(O));let K=ct(u-G),fe=ct(c-O);if(N===17&&Q===17?K<1.996&&fe<1.996:S||N===2||N===23?K<3.1+(S?Xn[N]:M)&&fe<.76+(S?Xn[N]:M)&&Q!==6&&N!==6:ut(K,fe)<(M+Xn[N]*(H?.size||1))*(Q===6||N===6?.81:.95)){Ht=!1,hn&&(hn.blocker=N===17?"\u7530\u5730":pn[N]);break}}if(Q===17&&zd(Lt,Ht),Yt>=0){(Q===3||Q===4)&&(it.geometry=Qc(Lt)),no[Q]&&(it.geometry=no[Q][Math.floor(ct(j(13*u+c))*7.99)].geometry),du(it,Lt),(fn[Q]||Q===15)&&it.scale.copy(hn.source.scale);return}(Q===30||Q>=43||Q===21)&&it.traverse(R=>{R.isMesh&&(R.material=Ht?zm:ca)}),no[Q]&&(it.geometry=no[Q][Math.floor(ct(j(13*u+c))*7.99)].geometry),(jc.includes(Q)||Q>=28)&&(it.material=Ht?zm:ca),du(it,Lt),it.visible=!0,ca.color.set(Ht?14483408:16726311)}function g0(r){if(_e[r]?.[0]===11){let[,u,c,f]=_e[r];Kt.visible=!0,Kt.position.set(u,.08,c),Kt.scale.setScalar(f);return}let l=qt.children.find(u=>u.userData.index===r);l&&(Kt.material.color.set(16773021),Kt.visible=!0,Kt.scale.setScalar(ot(.46,(Xn[_e[r][0]]||.6)*(_e[r][4]?.size||1))),Kt.position.setFromMatrixPosition(l.matrixWorld),Kt.position.y+=.07)}let lo=!1,Yt=-1,hn=null,Rd=0,Pd=-1,_u=r=>r!=null&&!Oi(r)&&!xn.has(r)&&![2,11,12,23].includes(r),vu=r=>[0,1,7,9,5,3,4,24,25,26,34,35,37].includes(r);function Ul(){clearTimeout(Rd),Rd=0,Pd=-1}function x0(){let r=lo;r&&(k("toast").style.display="none"),document.body.classList.toggle("editing",r),document.body.classList.toggle("carrying",Yt>=0),k("editTitle").classList.remove("bad"),r&&(k("editName").textContent="\u6574\u7406\u9662\u843D",k("editTip").textContent="\u70B9\u9009\u6216\u62D6\u52A8\u7269\u4EF6 \xB7 \u62D6\u7A7A\u5730\u79FB\u666F")}function Z_(){if(Ul(),hn&&(hn.source.visible=!0,it))for(let r of it.children)r.isInstancedMesh&&r.dispose();hn=null,Yt=-1}function co(){hn&&mn(hn.editing?22:-1,!0,hn.editing)}function Id(r,l=null){let u=_e[r],c=u?.[0];if(!_u(c))return;let f=qt.children.find(M=>M.userData.index===r);if(!f)return;let g=lo;if(mn(c,!0),Yt=r,hn={source:f,editing:g,angle:u[3],original:u,grab:l,point:null},x0(),k("styleBox").hidden=!0,k("moveRotate").hidden=!vu(c),k("editName").textContent="\u642C\u79FB \xB7 "+(c===17?"\u7530\u5730":pn[c]),k("toast").style.display="none",E.remove(it),it=f.clone(),it.traverse(M=>{M.castShadow=!1}),it.userData.stamp=null,E.add(it),f.visible=!1,it.visible=!0,it.position.y+=.16,Kt.material.color.set(16765813),Kt.visible=!0,Kt.scale.setScalar(ot(.48,Xn[c]*(u[4]?.size||1))),Kt.position.copy(f.position),Kt.position.y+=.07,k("editTip").textContent="\u62D6\u52A8\u6216\u70B9\u9009\u65B0\u4F4D\u7F6E \xB7 \u514D\u8D39",k("moveApply").disabled=!0,l){let[M,S]=Jl(f.position.x,f.position.y,f.position.z);hn.dx=M-l.clientX,hn.dy=l.pointerType==="touch"?St(-42,S-l.clientY):S-l.clientY}}function aa(r,l=!1){let u=hn;if(!u)return;let c={clientX:r.clientX+(l?u.dx:0),clientY:r.clientY+(l?u.dy:0)};u.point=c,u.blocker=null,Lt=null,_i.visible=!1,rr(c);let f="";if(!Lt||c.clientX<0||c.clientX>o||c.clientY<0||c.clientY>a)f="\u8BF7\u79FB\u56DE\u753B\u9762\u5185";else if(!si(Lt))f="\u8D85\u51FA\u5730\u5951\u8303\u56F4";else if(u.blocker)f="\u8FD9\u91CC\u6709"+u.blocker+" \xB7 \u8BF7\u632A\u5F00";else if(!Ht)f=Q===43?"\u8BF7\u9009\u5858\u5185\u6DF1\u6C34\u7A7A\u4F4D":[14,15].includes(Q)||Rr(Q)?"\u8BF7\u9009\u6C34\u4E2D\u7A7A\u4F4D":"\u8BF7\u907F\u5F00\u6C34\u5CB8\u6216\u7269\u4EF6";else if(Ce&&Q===43){let g=wr(_e).at(Lt[1],Lt[2]);(!g||g.fish.length>=g.capacity&&!g.fish.includes(Yt))&&(f="\u9C7C\u4F4D\u4E0D\u8DB3")}Ht=!f,k("moveApply").disabled=!Ht,k("editTitle").classList.toggle("bad",!Ht),k("editTip").textContent=f||"\u53EF\u653E\u7F6E \xB7 \u514D\u8D39",it.visible=Kt.visible=!!Lt,Lt&&(it.position.y+=.16,Kt.position.copy(it.position),Kt.position.y-=.09,Kt.material.color.set(Ht?16767870:16737616))}function _0(){if(!(!hn||!vu(Q)))if(hn.angle=(hn.angle+1)%4,hn.point)aa(hn.point);else{let[,r,l]=hn.original,[u,c]=Jl(r,ot(0,pt(r,l)),l);aa({clientX:u,clientY:c})}}function J_(){if(!hn?.point||!Ht||ai.size)return;if(_e[Yt]!==hn.original)return co();if(aa(hn.point),!Ht)return;let r=Yt,l=Lt,u=_e[r];if(l[1]===u[1]&&l[2]===u[2]&&l[3]===u[3])return co();cn(),co(),_e[r]=l,as(_e),Bs("build"),ht("\u5DF2\u642C\u79FB \xB7 \u514D\u8D39")}k("relocate").onclick=()=>Id(un),k("moveApply").onclick=J_,k("moveRotate").onclick=_0,k("moveCancel").onclick=co,k("organize").onclick=()=>mn(22,!1,!0),k("editDone").onclick=()=>mn(-1),k("editUndo").onclick=()=>Ll(),k("editRedo").onclick=()=>Ll(!0);function K_(r){r.button||r.shiftKey||di||Ns||Gn||Yt>=0||document.body.classList.contains("clean")||(lo?(rr(r),Pd=$t):Q<0&&(Rd=setTimeout(()=>{if(ki||ai.size!==1||gs!==r||Q>=0||di||Ns||Gn)return;hs.setFromCamera({x:r.clientX/o*2-1,y:1-r.clientY/a*2},I),qt.updateMatrixWorld(!0);let l=hs.intersectObjects(qt.children.filter(c=>c.visible),!0)[0]?.object;for(;l&&l.parent!==qt;)l=l.parent;let u=l?.userData.index;_u(_e[u]?.[0])&&Id(u,r)},450)))}function v0(r,l=!1){if(Yt>=0)return aa(r);if(rr(r),Ce&&Q<0){qt.updateMatrixWorld(!0);let f=hs.intersectObjects(qt.children.filter(S=>fn[_e[S.userData.index][0]]&&S.visible),!0)[0]?.object;for(;f&&f.parent!==qt;)f=f.parent;if(f){let S=f.userData.index;if(_e[S][0]===43){let T=wr(_e),R=_e[S];return Nl(T.ponds.indexOf(T.at(R[1],R[2])))}return jn(),Dl(S)}let g=xu()?.point;if(g&&ke(g.x,g.z)>.12){let S=wr(_e),T=S.at(g.x,g.z);if(T)return Nl(S.ponds.indexOf(T))}let M=g?_e.findIndex(([S,T,R])=>S===17&&ct(T-g.x)<1&&ct(R-g.z)<1):-1;if(M>=0)return Dl(M)}if((Q<0||[14,16,21,27,30].includes(Q))&&jn()||Q<0)return;if(Q===22||Q===10)return ra($t);if(Oi(Q))return G_();if(l&&Q===17&&$t>=0&&_e[$t][0]===17)return;if((xn.has(Q)||[13,17].includes(Q))&&$t>=0&&_e[$t][0]===(Q===13?13:17))return Dl($t);if(Rr(Q)&&wn.value>=.66)return ht("\u6E56\u9762\u7ED3\u51B0\uFF0C\u878D\u5316\u540E\u518D\u79CD\u82B1");if((Q===14||Q===15||Q===43)&&(Ce?Qr(Fn(),_t):wn.value>.66))return ht("\u6C34\u9762\u7ED3\u51B0\uFF0C\u878D\u5316\u540E\u53EF\u653E\u517B");if(xn.has(Q))return ht("\u8BF7\u5148\u5F00\u57A6\u4E00\u5757\u7530\u5730");if(!Ht&&Lt&&Q===11){let[,f,g,M]=Lt;if(ut(f,g)+M>=Ee)return ht("\u9760\u8FD1\u5C71\u8C37\u8FB9\u7F18 \xB7 \u8BF7\u7F29\u5C0F\u7B14\u5237");if(rt(f,g)<=M+.43)return ht("\u8BF7\u4E0E\u5929\u7136\u6CB3\u6E56\u7559\u51FA\u5CB8\u8DDD \xB7 \u53EF\u7F29\u5C0F\u7B14\u5237");if(si(Lt))return ht("\u9644\u8FD1\u6709\u5EFA\u7B51\u6216\u751F\u7075 \xB7 \u8BF7\u7559\u51FA\u7A7A\u5730")}if(!Ht&&Ce&&Lt&&!si(Lt))return ht("\u8D85\u51FA\u5730\u754C \xB7 \u70B9\u5C71\u6CB3\u67E5\u770B\u5730\u5951");if(Ce&&Q===43&&Lt){let f=wr(_e),g=f.at(Lt[1],Lt[2]);if(g)return Nl(f.ponds.indexOf(g))}if(!Ht&&Q===43)return ht("\u8BF7\u5728\u81EA\u6316\u6C60\u5858\u6DF1\u5904\u653E\u517B\u8349\u9C7C\u82D7");if(!Ht){(!l||!us)&&ht(Rr(Q)?"\u8BF7\u5728\u6316\u51FA\u7684\u6E56\u4E2D\u7559\u51FA\u8DB3\u591F\u6C34\u9762":Q===2?"\u8BF7\u5728\u7A7A\u65F7\u6CB3\u9762\u67B6\u6865":Q===11?"\u8BF7\u907F\u5F00\u5DF2\u6709\u7269\u4EF6\u4E0E\u6CB3\u5CB8":Q===14||Q===15?"\u8BF7\u70B9\u51FB\u6C34\u9762":"\u8BF7\u5728\u8303\u56F4\u5185\u9009\u62E9\u7A7A\u5730");return}let u=Q===17&&Ce?Ad():Kn(Q);if(Ce&&Zc(Q)){let f=ro();if(f.used+Zc(Q)>f.limit)return ht("\u517B\u6B96\u989D\u5EA6\u4E0D\u8DB3 \xB7 \u5DF2\u7528 "+f.used+"/"+f.limit+" \u70B9\uFF0C\u6269\u5730\u53EF\u589E\u517B")}if(!ao(u))return;Ce&&Q===17&&(Lt[6]=u);let c=Q===15?$n(Lt[1],Lt[2]):null;if(Q===15&&!c)return ht("\u8FD9\u91CC\u592A\u7A84\uFF0C\u8BF7\u9009\u66F4\u5F00\u9614\u7684\u6C34\u9762");if(Bs([11,12,14,15,31,32,33].includes(Q)?"water":"build"),Q===11||Q===12){q_(Lt[1],Lt[2]);return}if((!l||!us)&&cn(),us=l,Ce&&fn[Q]){let f=Fn();Lt.push(f,f)}Ce&&c&&(c[4].born=Fn()),na(Lt),c&&na(c),Ce?(Q===7&&En===3&&(En=0),oo(-u,Q,Lt)):ls(),it.visible=!1}function ht(r){k("toast").textContent=r,k("toast").style.display="block",clearTimeout(Cl),Cl=setTimeout(()=>k("toast").style.display="none",1800)}let uo=Yx({validIds:new Set(pn.map((r,l)=>l).filter(r=>![10,18,22,38,39,40,41,42].includes(r))),styles:qo,crops:xn,river:vt}),Ld=!1;function y0(r){cs=cs||Pn(Td)===!0||Pn(Tr.farm)?.scroll===!0||Pn(Tr.free)?.scroll===!0,Ce=r==="farm",ts=Tr[r];let l=Pn(ts);if(l===null){let c=!1;try{c=localStorage.getItem(ts)===null}catch{}if(c)for(let f of[121,13,12,11]){let g=Pn("xishan-v"+f+"-"+r);if(g&&uo(g,r)){l=g;break}}}sr=l!=null&&!uo(l,r);try{l===null&&localStorage.getItem(ts)!==null&&(sr=!0)}catch{}sr&&(k("saveAlert").textContent="\u672C\u673A\u8FDB\u5EA6\u5F02\u5E38\uFF0C\u5DF2\u6682\u505C\u5199\u5165 \xB7 \u8BF7\u4ECE\u624B\u8BB0\u5BFC\u5165\u5907\u4EFD",k("saveAlert").hidden=!1,l=null),!Ce&&!l&&!sr&&(l=$f(uo));let u=l||r0();Ld=Ce&&!l,Rl=Ce?u.seen:0,ea=Rl,document.body.classList.toggle("farm",Ce),k("skyPanel").hidden=k("months").hidden=!0,document.body.classList.remove("yearOpen","menu"),k("legacy").hidden=k("demo").hidden=k("blank").hidden=Ce,k("reset").textContent=Ce?"\u91CD\u65B0\u7ECF\u8425":"\u6062\u590D\u521D\u666F",k("resetNote").textContent=Ce?"\u91CD\u65B0\u7ECF\u8425\u4F1A\u66FF\u6362\u9662\u843D\u3001\u94DC\u94B1\u548C\u5730\u5951\u3002\u672C\u6B21\u53EF\u64A4\u9500\u3002":"\u66FF\u6362\u5E03\u7F6E\u540E\uFF0C\u672C\u6B21\u6E38\u620F\u5185\u53EF\u64A4\u9500\u3002",k("saveMode").textContent=s0(),Ls.length=ia.length=0,sr||(k("saveAlert").textContent="\u672C\u673A\u5B58\u6863\u4E0D\u53EF\u7528\uFF0C\u8BF7\u5728\u624B\u8BB0\u4E2D\u5BFC\u51FA");try{localStorage.setItem(Tr.mode,JSON.stringify(r))}catch{}Il(u,!0),fa(Ce?"\u519C\u4E8B":"\u8425\u9020")}function Dd(){qn=2,Qi=.06,Ti=Ce?v?o<a?4.55:3.18:2.91:v?1.62:1.39,Se&&(qn=0,Ti=v?1.62:1.15),Jt.set(Se?18:Ce?Ke?-5.5:-11.5:v&&o<a?1.34:0,0,Ce?2.4:0),document.body.classList.toggle("guiding",Q>=0),Ur(),Is()}function M0(){let r=new To(new gn().setFromPoints(Array.from({length:241},(l,u)=>{let c=Ee*j(u*$e/120),f=Ee*xe(u*$e/120);return new Z(c,ot(0,pt(c,f))+.08,f)})),new ja({color:16449469,dashSize:.26,gapSize:.13}));return r.computeLineDistances(),E.add(r),r}let la=M0(),ca=new ui({transparent:!0,opacity:.55,depthWrite:!1}),hs=new Lc,b3,Nd=k("airBar"),Ud=new xr,oi=[],Gn="",fs=null,ho=0,or=!1,S0=!1,b0={hand:"\u62D6\u52A8\u4E24\u6735\u4E91\u76F8\u78B0\u6253\u96F7 \xB7 \u6309\u4F4F\u4E0B\u96E8 \xB7 \u6447\u4E91\u5F15\u96F7",breathe:"\u626B\u8FC7\u6811\u51A0\u5439\u843D\u53F6\u7247 \xB7 \u63A8\u52A8\u4E91\u96FE",form:"\u6309\u4F4F\u51DD\u4E91 \xB7 \u62D6\u5411\u53E6\u4E00\u6735\u4E91\u5F15\u96F7",mist:"\u5728\u5C71\u8C37\u4E2D\u62D6\u51FA\u96FE\u5E26",clear:"\u5212\u8FC7\u4E91\u96FE\u5373\u53EF\u64E6\u9664"},$_={hand:"M7 13V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-7 7c-4 0-6-4-9-9q-1-3 2-2z",breathe:"M3 8h10a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2.5-2.5M5 16h8a2.5 2.5 0 1 1-2.5 2.5",form:"M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1 3.6 3.6 0 1 1 0 7zM19 2v5m-2.5-2.5h5",mist:"M2 8Q5 5 9 7T16 8T22 7M2 13q3-3 7-1t7 1t6-1M2 18q3-3 7-1t7 1t6-1",clear:"M4 14l10-11 7 7-10 11H9zM8 10l8 7M9 21h12"};function w0(r){clearTimeout(ho),fs=null,Gn=r,document.body.classList.toggle("guiding",!!r||Q>=0||qn===3);for(let l of Nd.children)l.classList.toggle("on",l.dataset.air===r);y.style.cursor=r==="hand"?"grab":r?"crosshair":"",r&&(k("hint").textContent=b0[r]+(e.matches?"":" \xB7 \u53F3\u952E\u9000\u51FA"))}for(let[r,l]of Object.entries({hand:"\u62E8\u4E91",breathe:"\u5439\u98CE",form:"\u805A\u4E91",mist:"\u5E03\u96FE",clear:"\u64E6\u9664"})){let u=document.createElement("button");u.title=b0[r],u.dataset.air=r,u.innerHTML='<svg viewBox="0 0 24 24"><path d="'+$_[r]+'"/></svg>'+l,u.onclick=()=>{let c=Gn===r?"":r;mn(-1),w0(c)},Nd.append(u)}function T0(r,l,u){let c=new Z(2*r-1,1-2*l,0).unproject(I),f=I.getWorldDirection(new Z);return c.addScaledVector(f,(u-c.y)/f.y)}let tn=256,Cn=144,ds=()=>new Float32Array(tn*Cn),mi=ds(),gi=ds(),Fd=ds(),Od=ds(),xi=ds(),Fs=ds(),fo=ds(),ps=ds(),ua=ds(),A0=ds(),j_=ds(),yu=new Uint8Array(tn*Cn*4),Mu=new Gr(yu,tn,Cn);Mu.minFilter=Mu.magFilter=ti;let ha=()=>o/a*Cn/tn;function ar(r,l,u,c,f){u/=ha();for(let g=ot(1,Math.floor(l-c));g<=St(Cn-2,l+c);g++)for(let M=ot(1,Math.floor(r-u));M<=St(tn-2,r+u);M++){let S=(M-r)/u,T=(g-l)/c,R=1-S*S-T*T;R>0&&f(M+g*tn,R*R,S,T)}}function Fl(r,l,u,c,f){let g=tn;for(let M=1;M<Cn-1;M++)for(let S=1,T=M*g+1;S<g-1;S++,T++){let R=Et(S-u*(mi[T]+f),0,g-1.01),N=Et(M-u*gi[T],0,Cn-1.01),G=R|0,O=N|0,B=G+O*g,H=R-G,K=N-O;l[T]=c*((1-K)*((1-H)*r[B]+H*r[B+1])+K*((1-H)*r[B+g]+H*r[B+g+1]))}}function Q_(r,l){let u=tn,c=u*(Cn-1),f=wi?1.38:0,g=Math.exp(-r*1.26);Fl(mi,Fd,r,g,f),Fl(gi,Od,r,g,f),[mi,Fd]=[Fd,mi],[gi,Od]=[Od,gi];for(let S=u+1;S<c-1;S++)ua[S]=.5*(gi[S+1]-gi[S-1]-mi[S+u]+mi[S-u]);for(let S=1;S<Cn-1;S++)for(let T=1,R=S*u+1;T<u-1;T++,R++){let N=ct(ua[R+1])-ct(ua[R-1]),G=ct(ua[R+u])-ct(ua[R-u]),O=r*5*ua[R]/Math.sqrt(.04+N*N+G*G),B=xi[R]+Fs[R];mi[R]+=G*O+r*B*4*j(.48*S+.23*T+l*.83),gi[R]-=N*O+r*B*(1.7+4*xe(.38*T-.19*S-l*1.16))}let M=j_;M.fill(0);for(let S=u+1;S<c-1;S++)A0[S]=.5*(mi[S+1]-mi[S-1]+gi[S+u]-gi[S-u]);for(let S=0;S<6;S++)for(let T=1;T<Cn-1;T++)for(let R=1,N=T*u+1;R<u-1;R++,N++)M[N]=.25*(M[N-1]+M[N+1]+M[N-u]+M[N+u]-A0[N]);for(let S=u+1;S<c-1;S++)mi[S]=Et(mi[S]-.5*(M[S+1]-M[S-1]),-60,60),gi[S]=Et(gi[S]-.5*(M[S+u]-M[S-u]),-60,60);Fl(xi,ps,r,Math.exp(-r*.59),f),[xi,ps]=[ps,xi],Fl(Fs,ps,r,Math.exp(-r*.076),f*.69),[Fs,ps]=[ps,Fs],Fl(fo,ps,r,Math.exp(-r*1.93),f),[fo,ps]=[ps,fo]}let po={field:{value:Mu},time:xt,night:Oe,amber:Ho,storm:{value:0},spark:{value:new Z},aspect:{value:1},sunSide:{value:0}},E0=new rn(new Wi(2,2),new Xi({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:po,vertexShader:"varying vec2 st;void main(){st=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}));E0.frustumCulled=!1,Ud.add(E0);let Ol=[],C0=new WeakMap,Bl=new Bn,Bd=new gn;Bd.setAttribute("position",new kt([-1,0,0,0,.18,0,-.23,-.08,.52,-.23,-.08,.52,0,.18,0,1,.04,0,-1,0,0,-.23,-.08,-.52,0,.18,0,0,.18,0,-.23,-.08,-.52,1,.04,0],3)),Bd.computeVertexNormals();let ms=new _r(Bd,new Ka({side:Rn}),320);ms.count=0,ms.frustumCulled=!1,ms.receiveShadow=!0,E.add(ms);function ev(r,l,u,c){let f=new Dc(r,l),g=new Z,M=new Z;qt.updateMatrixWorld(!0);for(let S of qt.children){let T=S.geometry?.attributes;if(!T?.pivot||!S.visible||c-(C0.get(S)??-1e4)<220||(M.set(0,2.6,0).applyMatrix4(S.matrixWorld).project(I),M.set((M.x+1)*tn/2,(1-M.y)*Cn/2,0),f.closestPointToPoint(M,!0,g),ut((g.x-M.x)*ha(),g.y-M.y)>6+5*S.scale.x))continue;C0.set(S,c);let R=0;for(let N=0;N<240&&R<32&&Ol.length<ms.instanceMatrix.count;N++){let G=Math.floor(Math.random()*T.pivot.count);if(!T.pivot.getW(G)||!T.twig.getW(G)&&td.value<T.pivot.getW(G)*.78+.1)continue;let O=new Z().fromBufferAttribute(T.pivot,G).applyMatrix4(S.matrixWorld),B=new Je().fromBufferAttribute(T.color,G);T.twig.getW(G)||B.lerp(new Je(Math.random()<.5?15627047:16761404),vl.value.z),B.multiplyScalar(1.35);let H=u.clone().multiplyScalar(2.3+Math.random()*5);H.y=.2+Math.random()*2.4,Ol.push({p:O,v:H,color:B,angle:Math.random()*7,r:.1+Math.random()*.091,age:0}),R++}}}function tv(r){let l=0,u=St(Ps,.1);for(let c=Ol.length-1;c>=0;c--){let f=Ol[c],g=f.p,M=f.v,S=f.angle+r*4;if(f.age+=u,M.y+=u*(-5-2.5*M.y+1.8*j(S)),M.x+=u*(2.3*j(S)+(wi?.95:0)-.95*M.x),M.z+=u*(2.4*xe(S)-.95*M.z),g.addScaledVector(M,u),g.y<ot(0,pt(g.x,g.z))+.035||f.age>5){Ol.splice(c,1);continue}Bl.position.copy(g),Bl.rotation.set(S,1.7*S,1.3*j(S)),Bl.scale.setScalar(f.r*St(1,5-f.age)),Bl.updateMatrix(),ms.setMatrixAt(l,Bl.matrix),ms.setColorAt(l++,f.color)}ms.count!==l&&(y.dataset.airborneLeaves=l),ms.count=l,l&&(ms.instanceColor.needsUpdate=!0,ms.instanceMatrix.needsUpdate=!0)}let Dr=document.createElement("canvas"),nv=Dr.getContext("2d");Dr.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none",document.body.append(Dr);let R0=-1e4,kd=null;function P0(r,l){if(!r||!or)return;R0=l;let u=r.x/tn*o,c=r.y/Cn*a;po.spark.value.set(r.x/tn,r.y/Cn,1);let f=nv;Dr.width=o*1.5,Dr.height=a*1.5,f.scale(1.5,1.5),f.shadowColor="#acdeff",f.shadowBlur=15,f.lineJoin="round";function g(M,S,T,R,N){f.beginPath(),f.moveTo(M,S);let G=[];for(let O=1;O<=22;O++){let B=O/22,H=M+T*B+(Math.random()-.5)*R*.12,K=S+R*B;f.lineTo(H,K),N>1&&(O===6||O===13)&&G.push([H,K])}f.lineWidth=N*3,f.strokeStyle="rgba(148,185,255,.5)",f.stroke(),f.lineWidth=N,f.strokeStyle="white",f.stroke();for(let[O,B]of G)g(O,B,(Math.random()-.5)*R*.69,R*.37,.75)}g(u,c,(Math.random()-.5)*a*.13,a*.18,1.75)}function I0(r){clearTimeout(ho),kd=r;let l=performance.now();U0(4),Sl=l+6200,l-Ml>1200&&(Ml=l,Bs("thunder")),P0(r,l),ht("\u4E91\u805A\u6210\u96F7 \xB7 \u53EF\u5728\u5929\u8C61\u4E2D\u5207\u56DE\u6674\u65E5")}function L0(r,l,u){ar(r,l,11,4.6,(c,f,g,M)=>{Fs[c]=St(1.35,Fs[c]+u*f*(.91+.22*j(.5*c))),mi[c]+=.65*M*f,gi[c]-=.72*g*f})}function Su(r,l,u){let{x:c,y:f,r:g,seed:M}=r;for(let S=0;S<8;S++){let T=S/7*2-1,R=j(S*2.31+M+l*.47),N=1-T*T,G=g*(.32+.21*N+.09*R);ar(c+(T*.72+.09*R)*g/ha(),f+(.12-.21*N+.12*xe(M*3+S*2+l*.63))*g,G*1.33,G,(O,B)=>{let H=B*(1.45+.33*N);xi[O]+=ot(0,H-xi[O])*St(1,u*4)})}}function D0(r,l,u){let c={x:r*tn,y:l*Cn,r:u,vx:0,vy:0,seed:Math.random()*19};return oi.length>=18&&oi.shift(),oi.push(c),Su(c,xt.value,1),c}function iv(){let r=!Ce&&Ti<=.831;if(r!==or){if(or=r,Nd.hidden=!r,Ud.visible=r,!r){Dr.style.display="none",Gn&&mn(-1);return}if(!S0){S0=!0;for(let[l,u,c]of[[.206,.231,11],[.56,.253,8.5],[.834,.337,12]])D0(l,u,c);for(let l=0;l<58;l++)L0(l*4.5,37+6*j(l*.37)+3*xe(l*.89),.35)}}}function bu(r,l,u){return ut((l-r.x)*ha(),(u-r.y)*1.55)}function N0(){for(let r=oi.length-1;r>0;r--)for(let l=r-1;l>=0;l--){let u=oi[r],c=oi[l];if(bu(u,c.x,c.y)>.79*(u.r+c.r))continue;u===fs?.o&&([u,c]=[c,u]);let f=u.r*u.r/(u.r*u.r+c.r*c.r);c!==fs?.o&&(c.x+=(u.x-c.x)*f,c.y+=(u.y-c.y)*f),c.vx=(u.vx+c.vx)*.17,c.vy=(u.vy+c.vy)*.17,c.r=St(22,ut(u.r,c.r)*1.09),oi.splice(oi.indexOf(u),1),ar(c.x,c.y,c.r*1.6,c.r,(g,M,S,T)=>{mi[g]-=24*M*T,gi[g]+=20*M*S}),Su(c,xt.value,.18),I0(c);return}}function sv(r){if(tt.value.z*=Math.exp(-Ps*2.2),tt.value.w*=Math.exp(-Ps*2.2),tv(r*.001),!or)return;let l=St(.085,Ps),u=r*.001;for(let g of oi)if(g===fs?.o)Gn==="form"&&(g.r=St(22,g.r+l*5.5)),performance.now()-fs.t>100&&(g.vx*=.7,g.vy*=.7);else{let M=Et(g.x|0,1,tn-2)+Et(g.y|0,1,Cn-2)*tn;g.x+=l*(g.vx+.48*mi[M]+(wi?1.38:0)),g.y+=l*(g.vy+.44*gi[M]+.32*xe(u+g.seed)),g.vx*=Math.exp(-1.9*l),g.vy*=Math.exp(-1.9*l),(g.x>tn+g.r||g.x<-g.r)&&(g.x=g.x>tn?1:tn-1,g.y=19+Math.random()*38),g.y=Et(g.y,7,Cn-6)}N0(),Q_(l,u);for(let g of oi)Su(g,u,l);for(let g=0;g<xi.length;g++)yu[g*4]=St(255,xi[g]*204),yu[g*4+1]=St(255,Fs[g]*227),yu[g*4+2]=St(255,fo[g]*255);Mu.needsUpdate=!0,po.aspect.value=o/a,po.sunSide.value=Vo.value.x,po.storm.value=kn.damp(po.storm.value,wt===4?1:wt===1?.46:0,4,l);let c=ot(0,r-R0),f=wt===4?Math.exp(-c/268)*(.74+.26*xe(c*.048)):0;po.spark.value.z=f*1.64,Dr.style.display=f>.075?"block":"none",Dr.style.opacity=St(1,f*2.4)}function U0(r){wt!==r&&(cn(),wt=r,Sl=0,Ur(),ri())}function rv(r){if(!Gn||!or||r.button!==0||r.shiftKey)return!1;let l=r.clientX/o*tn,u=r.clientY/a*Cn,c;if(Gn==="hand"){if(c=[...oi].reverse().find(f=>bu(f,l,u)<f.r*1.27+2),!c)return ht("\u62D6\u52A8\u4E91\u56E2\uFF0C\u6216\u9009\u62E9\u805A\u4E91\u6DFB\u4E00\u6735"),!0;ho=setTimeout(()=>U0(1),590)}return Gn==="form"&&(c=D0(l/tn,u/Cn,5.4)),y.setPointerCapture(r.pointerId),fs={id:r.pointerId,x:l,y:u,o:c,sign:0,turns:0,t:r.timeStamp,stamp:-1e3,startX:l,startY:u},F0(r),!0}function ov(r,l,u){let c=r.x+l*.5,f=r.y+u*.5,g=2.15*r.r,M=1.55*r.r;ar(c,f,g,M,(S,T)=>{let R=St(1,T*3),N=Et(S%tn-l*R,0,tn-1.01),G=Et(Math.floor(S/tn)-u*R,0,Cn-1.01),O=N|0,B=G|0,H=N-O,K=G-B,fe=O+B*tn,be=(1-K)*(xi[fe]*(1-H)+xi[fe+1]*H)+K*(xi[fe+tn]*(1-H)+xi[fe+tn+1]*H);Fs[S]=St(1.35,Fs[S]+ot(0,xi[S]-be)*.12),ps[S]=be}),ar(c,f,g,M,S=>xi[S]=ps[S])}function F0(r){let l=fs;if(!l||r.pointerId!==l.id)return!1;let u=Et(r.clientX/o*tn,1,tn-2),c=Et(r.clientY/a*Cn,1,Cn-2),f=u-l.x,g=c-l.y,M=ut(f*ha(),g),S=ot(1,Math.ceil(M/1.9)),T=f/ot(.016,(r.timeStamp-l.t)*.001),R=g/ot(.016,(r.timeStamp-l.t)*.001);if(l.o&&M>.01){ut(u-l.startX,c-l.startY)>1&&clearTimeout(ho);let N=St(1,49/ot(.001,ut(T,R)));l.o.vx=T*N,l.o.vy=R*N,Gn==="hand"&&ct(f)>.55&&(f*l.sign<0&&++l.turns===2&&I0(l.o),l.sign=f)}if(Gn==="breathe"&&M>.01){let N=T0(u/tn,c/Cn,2.6),G=N.clone().sub(T0(l.x/tn,l.y/Cn,2.6)).normalize();tt.value.set(N.x,N.z,G.x,G.z),ev(new Z(l.x,l.y,0),new Z(u,c,0),G,r.timeStamp),!Ds&&Ei&&r.timeStamp-l.stamp>370&&(Yn(0,.82,322,.64,.28,!0),l.stamp=r.timeStamp)}for(let N=1;N<=S;N++){let G=l.x+f*N/S,O=l.y+g*N/S;if(l.o){let B=l.o;ov(B,f/S,g/S),B.x+=f/S,B.y+=g/S,ar(B.x,B.y,B.r*1.32,B.r*.93,(H,K)=>{mi[H]+=1.8*K*f/S,gi[H]+=1.8*K*g/S}),N0()}else if(Gn==="mist")L0(G,O,.82);else if(Gn==="clear"){for(let B of[...oi])bu(B,G,O)<B.r+4&&(oi.splice(oi.indexOf(B),1),ar(B.x,B.y,B.r*1.7,B.r,(H,K)=>xi[H]*=ot(0,1-8*K)));ar(G,O,13,12,(B,H)=>{let K=ot(0,1-5*H);xi[B]*=K,Fs[B]*=K,fo[B]*=K})}else if(Gn==="breathe"&&M>.01){ar(G,O,13,13,(B,H,K,fe)=>{let be=12*H/S;mi[B]+=f*be,gi[B]+=g*be;let Pe=(K*g-fe*f*ha())/M;fo[B]=St(1,fo[B]+H*M/S*(.07+.4*Math.pow(xe(Pe*13),10)))});for(let B of oi){let H=ot(0,1-bu(B,G,O)/(B.r+11))*3.1/S;B.vx=Et(B.vx+f*H,-50,50),B.vy=Et(B.vy+g*H,-50,50)}}}return l.o&&M>.1&&Su(l.o,xt.value,.055),l.x=u,l.y=c,l.t=r.timeStamp,!0}function av(r){return fs?.id!==r.pointerId?!1:(clearTimeout(ho),fs=null,!0)}let _i=new qa(new gn,new Hr({color:16767863,transparent:!0,opacity:.91,depthTest:!1}));_i.visible=!1,_i.renderOrder=998,E.add(_i);function zd([,r,l],u){if(_i.userData.tag!==r+":"+l){let c=[];for(let f=-2;f<=2;f++)for(let g=-2;g<=2;g++){let M=r+2*f,S=l+2*g;for(let T of[-1,1])for(let R of[-1,1]){let N=(H,K)=>new Z(H,ot(0,pt(H,K))+.095,K),G=M+T*.95,O=S+R*.95,B=f||g?.12:.73;c.push(N(G,O),N(G-T*B,O),N(G,O),N(G,O-R*B))}}_i.geometry.dispose(),_i.geometry=new gn().setFromPoints(c),_i.userData.tag=r+":"+l}_i.material.color.set(u?16771756:16745834),_i.visible=!0}let ai=new Map,gs,ki=!1,kl=0,Li=!1,wu=!1;function mn(r,l=!1,u=!1){if(typeof di<"u"&&di&&(di=!1,k("move").classList.remove("on"),y.style.cursor=""),!l&&ai.size&&li(),Z_(),_i.visible=!1,document.body.classList.remove("tuning"),$t=-1,w0(""),bd(),Lr(),Q=Q===r&&!u?-1:r,lo=u,x0(),document.body.classList.toggle("guiding",Q>=0||qn===3),la.visible=Q>=0,nu(Q),it?.userData.stamp&&it.geometry.dispose(),it&&E.remove(it),it=null,km(),k("size").hidden=![11,12].includes(Q),Q>=0&&Q<to.length&&!xn.has(Q)&&![10,11,12,22].includes(Q)&&(it=to[Q].clone(),(Q===3||Q===4)&&(it.geometry=Qc([Q,0,0,0,xl(Q)])),it.traverse(c=>{c.material=ca,c.castShadow=!1}),it.visible=!1,E.add(it)),document.querySelectorAll("[data-id]").forEach(c=>c.classList.toggle("on",+c.dataset.id===Q)),!l&&Ce&&Q>=0&&Q!==10&&Q!==22?rg(Q):k("hint").textContent=gu[Q]||(qn===3&&Q===-1?"\u81EA\u7531\u73AF\u7ED5 \xB7 \u5DE6\u952E\u8C03\u6574\u65B9\u5411\u548C\u4FEF\u4EF0 \xB7 \u53F3\u952E\u5E73\u79FB":Q===-1?"V \u5207\u6362\u9884\u8BBE \xB7 \u53F3\u952E\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E \xB7 \u70B9\u89C6\u89D2\u53EF\u81EA\u7531\u73AF\u7ED5":Q===10?"\u70B9\u51FB\u79FB\u9664\u7269\u4EF6  \xB7  Esc \u9000\u51FA":Oi(Q)?"\u70B9\u8D77\u70B9 \u2192 \u8FDE\u70B9\u62D0\u5F2F \xB7 \u53F3\u952E\u6536\u5C3E \xB7 Esc \u9000\u51FA":Q===2?"\u70B9\u51FB\u6EAA\u6C34\u67B6\u6865  \xB7  \u81EA\u52A8\u8FDE\u63A5\u4E24\u5CB8":pn[Q]+([5,6].includes(Q)?"  \xB7  \u6309\u4F4F\u6D82\u753B":"  \xB7  \u70B9\u51FB\u653E\u7F6E  \xB7  R \u8F6C\u5411")+"  \xB7  \u53F3\u952E\u53D6\u6D88"),e.matches){let c=k("hint");c.textContent=Q<0?"\u5355\u6307\u73AF\u7ED5 \xB7 \u53CC\u6307\u5E73\u79FB\u6216\u7F29\u653E":c.textContent.replace(/ *· *右键.*/,"").replace("R \u8F6C\u5411","\u70B9\u65CB\u8F6C").replace("\u6309\u4F4F","\u5355\u6307")}}let Gd={time:"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0",undo:"M9 5L3 11l6 6M4 11h10q7 0 7 8",turn:"M4 10a8 8 0 1 1 2 8M4 4v6h6",remove:"M3 14L14 3l7 7-11 11H9zM8 9l7 7M9 21h12",home:"M3 11l9-8 9 8M6 9v12h12V9M10 21v-7h4v7",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",hide:"M2 12Q12-3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",guide:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M9 9a3 3 0 1 1 5 2l-2 2v1M12 17v.1"};function Os(r,l,u,c){let f=document.createElement("button");return f.title=u,f.setAttribute("aria-label",u),f.id=l,f.innerHTML='<svg viewBox="0 0 24 24"><path d="'+(Gd[l]||"M0 0")+'"/></svg>',f.onclick=c,r.append(f),f}let xs=k("nav");Nr(xs,"\u4E0A\u5348 \u25BE",()=>{k("skyPanel").hidden=!k("skyPanel").hidden},"time").title="\u65E5\u7167\u4E0E\u4E91\u96E8",Os(xs,"home","\u56DE\u5230\u521D\u59CB\u89C6\u89D2",Dd),Os(xs,"guide","\u8425\u9020\u624B\u8BB0\u4E0E\u91CD\u7F6E",()=>k("help").showModal()),Os(xs,"hide","\u9690\u85CF\u6216\u663E\u793A\u754C\u9762",()=>{mn(-1),document.body.classList.toggle("clean")}),Os(xs,"full","\u5168\u5C4F",async()=>{try{await(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())}catch{ht(e.matches?"\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u5141\u8BB8\u5168\u5C4F":"\u6309 F11 \u8FDB\u5165\u5168\u5C4F")}});for(let[r,l]of[["demo",ta],["reset",o0],["blank",[]]])k(r).onclick=()=>{Ce&&r!=="reset"||Ce&&!confirm("\u91CD\u65B0\u7ECF\u8425\u4F1A\u66FF\u6362\u4E24\u5730\u9662\u843D\u3001\u94DC\u94B1\u548C\u5730\u5951\u3002\u81EA\u7531\u5EFA\u9020\u4E0D\u53D7\u5F71\u54CD\u3002\u786E\u5B9A\u91CD\u65B0\u5F00\u59CB\uFF1F")||(cn(),Ce?(En=1,Il(r0()),Dd(),fa("\u519C\u4E8B")):as(Se?l.filter(u=>![2,23,11,12,14,15,31,32,33].includes(u[0])):l),k("help").close(),mn(-1))};await i(76,"\u4FEE\u6865\u7B51\u5C4B");let zl=new xr,Gl=new yr(-3,3,3,-3,.1,50);zl.add(F.clone(),P.clone()),w.setSize(160,140),w.setClearColor(0,0),to.forEach((r,l)=>{let u=r.clone();zl.add(u);let c=new ss().setFromObject(u),f=c.getCenter(new Z),g=c.getSize(new Z);if(Gl.position.set(6,5,11).add(f),Gl.lookAt(f),Gl.zoom=5/ot(g.x+g.z*.35,g.y+g.z*.39),Gl.updateProjectionMatrix(),w.render(zl,Gl),l===10||l===22){zl.remove(u);return}let M=document.createElement("button");M.innerHTML='<img alt="" src="'+y.toDataURL()+'">'+pn[l],M.dataset.id=l,M.onclick=()=>mn(l),k("bar").append(M),zl.remove(u)}),k("bar").insertAdjacentHTML("beforeend",'<i></i><div id="tools"></div>');let O0=()=>{if(Yt>=0)return _0();if(Q===22){un>=0&&vu(_e[un][0])&&k("spin").click();return}if(Oi(Q))return bd();Qo=(Qo+1)%4,it&&(it.rotation.y=Qo*$e/2),ht("\u671D\u5411 "+Qo*90+"\xB0")};Os(k("tools"),"turn","\u65CB\u8F6C\u7269\u4EF6 R",O0),Os(k("tools"),"undo","\u64A4\u9500 Ctrl+Z",Ll),Os(k("tools"),"remove","\u79FB\u9664",()=>mn(10)).dataset.id=10,Os(k("tools"),"move","\u81EA\u7531\u6D4F\u89C8",()=>mn(-1)).innerHTML='<svg viewBox="0 0 24 24"><path d="M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3"/></svg>';let B0={\u8425\u9020:[0,35,37,36,24,1,2,23,8,7,13],\u5C71\u6C34:[6,9,26,34,11,12],\u8349\u6728:[3,4,5,19,20,25,31,32,33],\u751F\u7075:[30,14,21,43,27,44,45,15,16],\u519C\u4E8B:[17,18,38,42,40,39,41,28,29]};function fa(r){document.body.classList.toggle("friends",r==="\u751F\u7075"),k("tray")&&(k("tray").scrollLeft=0,document.body.classList.contains("folded")&&k("fold").click());for(let l of document.querySelectorAll("#bar>button,#tray>button")){let u=B0[r].indexOf(+l.dataset.id);l.hidden=u<0,l.style.order=u}k("tools").style.order=101,k("bar").querySelector("i").style.order=100;for(let l of k("tabs").children)l.classList.toggle("on",l.textContent===r);mn(-1)}function Nr(r,l,u,c){let f=document.createElement("button");return f.textContent=l,f.onclick=u,f.id=c||l,r.append(f),f}for(let r in B0)Nr(k("tabs"),r,()=>fa(r));Nr(k("tools"),"\u91CD\u505A",()=>Ll(!0),"redo"),Nr(k("tools"),"\u9009\u53D6",()=>mn(22),"inspect").dataset.id=22;function Ur(){yl(),k("weather").textContent=["\u6674\u65E5","\u7EC6\u96E8","\u98D8\u96EA","\u8584\u96FE","\u96F7\u96E8","\u591A\u4E91"][wt]+" \u25BE",$o(),k("wind").textContent=wi?"\u6709\u98CE":"\u65E0\u98CE",k("time").classList.toggle("on",ii),k("camera").textContent=["\u659C\u4FEF \u25BE","\u9876\u89C6 \u25BE","\u8FD1\u5730 \u25BE","\u81EA\u7531 \u25BE"][qn],k("camera").classList.toggle("on",qn===3),Array.from(k("views").children).forEach((r,l)=>r.classList.toggle("active",[2,0,1,3][l]===qn))}function Vd(r){r===3&&(qn!==3&&(io=El()),mn(-1)),qn=r,document.body.classList.toggle("guiding",r===3||Q>=0),k("views").hidden=!0,Ur(),Is(),r===3?k("hint").textContent=e.matches?"\u5355\u6307\u73AF\u7ED5 \xB7 \u53CC\u6307\u5E73\u79FB\u6216\u7F29\u653E":"\u81EA\u7531\u73AF\u7ED5 \xB7 \u5DE6\u952E\u62D6\u52A8\u8C03\u6574\u65B9\u5411\u548C\u4FEF\u4EF0 \xB7 \u53F3\u952E\u5E73\u79FB \xB7 \u9009\u5DE5\u5177\u9501\u5B9A\u955C\u5934":Q===-1&&(k("hint").textContent="V \u5207\u6362\u89C6\u89D2 \xB7 \u53F3\u952E\u62D6\u52A8\u5E73\u79FB \xB7 \u6EDA\u8F6E\u7F29\u653E")}Nr(xs,"\u8FD1\u5730",()=>{k("views").hidden=!k("views").hidden},"camera").title="\u9009\u62E9\u89C6\u89D2 \xB7 V \u5207\u6362\u9884\u8BBE",Array.from(k("views").children).forEach((r,l)=>r.onclick=()=>Vd([2,0,1,3][l])),document.addEventListener("pointerdown",r=>{r.target.closest("#views,#camera")||(k("views").hidden=!0)}),s_(),__(),Nr(xs,"\u6674\u65E5",()=>{k("skyPanel").hidden=!k("skyPanel").hidden},"weather").title="\u5207\u6362\u5929\u6C14",b_(),Nr(xs,"\u6709\u98CE",()=>{cn(),wi=!wi,Ur(),ls()},"wind"),k("radius").oninput=r=>{Be=+r.target.value,k("width").textContent=Be.toFixed(1)},k("interact").onclick=()=>Dl(un),k("delete").onclick=()=>X_(un),k("spin").onclick=()=>{if(un<0)return;if(_e[un][0]===44){let c=un;cn(),_e[c][4]=((_e[c][4]||0)+1)%3,as(_e),ra(c);return}let r=_e[un],l=[...r.slice(0,3),(r[3]+1)%4,...r.slice(4)];if(!si(l))return ht("\u8F6C\u5411\u540E\u8D85\u51FA\u5730\u754C");cn(),_e[un]=l;let u=un;as(_e),ra(u)},k("tidy").onclick=W_,k("close").onclick=Lr,Ur(),fa("\u8425\u9020"),mn(-1),vd(),window.onresize=vd;let k0=()=>{let[r,l]=ai.values();return ut(r.clientX-l.clientX,r.clientY-l.clientY)},z0=()=>{let[r,l]=ai.values();return[(r.clientX+l.clientX)/2,(r.clientY+l.clientY)/2]};function Tu(r,l){let u=_n/a,c=l/j(El());Jt.x-=u*(r*xe(Qi)+c*j(Qi)),Jt.z-=u*(-r*j(Qi)+c*xe(Qi)),Jt.clampLength(0,Ee-.75)}let Au=!1,On=[],Vl=new Mn;E.add(Vl);let G0=new ui({transparent:!0,opacity:.37,depthWrite:!1,side:Rn,color:16767877}),lv=new Ac(1,24),cv=new Wi(1.88,1.88),Eu=null,Hd="";function uv(r){hs.setFromCamera({x:r.clientX/o*2-1,y:1-r.clientY/a*2},I);let l=xu()?.point;if(!l)return;Eu||(Eu=[...Om(l.x,l.z),l.x,l.z]);let[u,c,f,g,M]=Eu,S=Et(Math.round((l.x-g)/2),-17,17),T=Et(Math.round((l.z-M)/2),-17,17);if(Hd!==S+","+T){Hd=S+","+T,On.length=0,Vl.clear(),it.visible=!1;for(let R=0;R<=ct(T);R++)for(let N=0;N<=ct(S);N++){let G=u+Math.sign(S)*2*N,O=c+Math.sign(T)*2*R,B=[17,G,O,f];if(ut(G,O)+1.42>Ee||!si(B)||Ie(G,O)>-1.51||_e.some(([K,fe,be,Pe,Fe])=>[11,12].includes(K)?!1:K===17?ct(G-fe)<1.996&&ct(O-be)<1.996:K===2||K===23?ct(G-vt(be))<4.12&&ct(O-be)<1.78:ut(G-fe,O-be)<(1.02+Xn[K]*(Fe?.size||1))*(K===6?.81:.95)))continue;On.push(B);let H=new rn(cv,G0);H.rotation.x=-$e/2,H.position.set(G,pt(G,O)+.13,O),Vl.add(H)}zd([17,u+S*2,c+T*2],On.length&&(!Ce||Kf(Pl(),On.length)<=An)),k("hint").textContent="\u677E\u624B\u5F00\u57A6 "+On.length+" \u7530"+(Ce?" \xB7 \u5171 "+Kf(Pl(),On.length)+" \u6587":""),e.matches&&o>a&&ht(k("hint").textContent)}}function hv(){if(!On.length)return ht("\u8BF7\u5728\u7A7A\u5730\u4E0A\u94FA\u7530");let r=Pl(),l=Kf(r,On.length);if(ao(l)){cn();for(let[u,c]of On.entries())Ce&&(c[6]=Jf(r+u+1)),na(c);Ce?oo(-l,17,On[0],"\u5F00\u57A6 "+On.length+" \u7530 \xB7 \u82B1\u8D39 "+l+" \u6587"):(ls(),ht("\u5F00\u57A6 "+On.length+" \u7530")),Bs("build")}}function Cu(r){if(Q===17)return uv(r);if(rr(r),!Ht||!Lt)return;let[,l,u]=Lt,c=[11,12].includes(Q)?Be*.51:ot(.38,Xn[Q]*1.59);if(On.some(g=>ut(l-g.x,u-g.z)<c)||On.length>=200)return;On.push({clientX:r.clientX,clientY:r.clientY,x:l,z:u});let f=new rn(lv,G0);f.rotation.x=-$e/2,f.position.set(l,ot(0,pt(l,u))+.12,u),f.scale.setScalar([11,12].includes(Q)?Be:Xn[Q]),Vl.add(f),Ce&&(k("hint").textContent="\u9884\u89C8 "+On.length+Nm(Q)+" \xB7 \u6700\u591A "+Kn(Q)*On.length+" \u6587 \xB7 \u677E\u624B\u94FA\u8BBE")}function Ru(){Eu=null,Hd="",On.length=0,Vl.clear()}function li(){Ul(),co(),Ru(),_i.visible=!1,clearTimeout(ho),fs=null,ai.clear(),wu=ki=Li=us=!1,kl=0,it&&(it.visible=!1)}window.addEventListener("blur",li),window.addEventListener("keydown",r=>{r.code==="Space"&&!document.querySelector("dialog[open]")&&!r.target.closest("button,input,select")&&(Ns=!0,r.preventDefault())}),window.addEventListener("keyup",r=>{r.code==="Space"&&(Ns=!1)}),window.addEventListener("blur",()=>Ns=!1),k("move").title="\u79FB\u666F \xB7 \u4FDD\u7559\u5F53\u524D\u5DE5\u5177\uFF0C\u518D\u6309\u4E00\u6B21\u7EE7\u7EED",k("move").onclick=()=>{li(),Gn&&fv(),di=!di,k("move").classList.toggle("on",di),y.style.cursor=di?"grab":"",ht(di?"\u79FB\u666F \xB7 \u62D6\u52A8\u753B\u9762\uFF0C\u518D\u6309\u56DB\u5411\u7BAD\u5934\u8FD4\u56DE":"\u5DF2\u6062\u590D\u5DE5\u5177")};function fv(){mn(-1)}y.oncontextmenu=r=>r.preventDefault(),y.onauxclick=r=>r.preventDefault(),y.ondblclick=r=>{if(Q>=0||Gn||di)return;rr(p(r));let l=xu();l&&(Jt.set(l.point.x,0,l.point.z).clampLength(0,Ee-.75),Is())},y.addEventListener("touchmove",r=>{r.cancelable&&r.preventDefault()},{passive:!1}),y.onpointerdown=r=>{if(r=p(r),!(ai.size>=2)){if(y.setPointerCapture(r.pointerId),ai.set(r.pointerId,r),ai.size===2){Ul(),co(),Ru(),_i.visible=!1,clearTimeout(ho),fs=null,kl=k0(),wu=ki=!0,Li=!1,it&&(it.visible=!1);return}gs=r,ki=!1,us=!1,Li=!1,!(!di&&!Ns&&rv(r))&&(K_(r),Q===17&&Yt<0&&!r.button&&rr(r))}},y.onpointermove=r=>{r=p(r);let l=ai.get(r.pointerId);if(!l){Yt<0&&!di&&!Ns&&!Gn&&r.pointerType!=="touch"&&rr(r);return}if(ai.size===2){let[g,M]=z0();ai.set(r.pointerId,r);let[S,T]=z0(),R=k0();if(kl>2&&R>2){Tu(S-g,T-M);let N=_n;Ti=Et(Ti*R/kl,.83,5.6),Is(),Tu((S-o/2)*(1-N/_n),(T-a/2)*(1-N/_n)),Is()}kl=R;return}if(ai.set(r.pointerId,r),wu||F0(r))return;let u=r.pointerType==="touch",c=r.clientX-l.clientX,f=r.clientY-l.clientY;if(ut(r.clientX-gs.clientX,r.clientY-gs.clientY)>(u?8:5)&&(ki=!0),ki){let g=Pd;Ul(),Q===22&&_u(_e[g]?.[0])&&Id(g,gs)}if(Yt>=0){ki&&!gs.button&&aa(r,!!hn.grab);return}if(!Ns&&!di&&ki&&!Li&&Yt<0&&!gs.button&&!gs.shiftKey&&[5,6,11,12,17,19,25,33].includes(Q)&&!Gn&&(Li=!0,Cu(gs)),Li){if(Q===17)return Cu(r);let g=St(u?4:20,ot(1,Math.ceil(ut(c,f)*_n/a/([11,12].includes(Q)?Be*.51:.24))));for(let M=1;M<=g;M++)Cu({clientX:l.clientX+c*M/g,clientY:l.clientY+f*M/g});return}if(ki){if(Oi(Q)&&(Ir.visible=!1,Us.forEach(g=>g.visible=!1)),it&&(it.visible=!1),gs.button===1||gs.button===2||di||Ns||r.shiftKey||Q===22||(u||Q<0)&&!(qn===3&&Q<0))Tu(c,f);else if(qn===3&&Q<0)Qi-=c*.007,qn===3&&(io=Et(io+f*.005,.45,1.555));else{rr(r);return}Is()}},y.onpointerup=r=>{if(r=p(r),!!ai.delete(r.pointerId)){if(Ul(),wu){ai.size||li();return}if(Yt>=0){r.button===2?co():r.button||((ki||!hn.grab)&&aa(r,ki&&!!hn.grab),hn.grab=null);return}if(!(av(r)||Gn&&r.button===0)){if(Li){if(Cu(r),Q===17){hv(),Ru(),Li=us=!1,_i.visible=!1;return}let l=An;Au=[11,12].includes(Q);try{for(let u of On)v0(u,!0);Au&&us&&m0(On[0].x,On[0].z)}finally{Au=!1}Ce&&l>An&&ht("\u94FA\u8BBE\u5B8C\u6210 \xB7 \u82B1\u8D39 "+(l-An)+" \u6587"),Ru(),Li=us=!1;return}!ki&&r.button===2&&(Q>=0||Gn)?mn(-1):!Ns&&!di&&!ki&&!Li&&!r.button&&!r.shiftKey&&v0(r),Li=!1}}},y.onpointercancel=li,y.onlostpointercapture=r=>{ai.has(r.pointerId)&&li()},y.onpointerleave=()=>{Yt>=0||(_i.visible=!1,(xn.has(Q)||Q===17)&&($t=-1,Kt.visible=!1),it&&(it.visible=!1),Oi(Q)&&(Ir.visible=!1,Us.forEach(r=>r.visible=!1)))},k("markers").onwheel=y.onwheel=r=>{if(ai.size||Yt>=0)return;r.preventDefault();let l=p(r),u=_n;Ti=Et(Ti*Math.exp(-r.deltaY*.001),.83,5.6),Is(),Tu((l.clientX-o/2)*(1-u/_n),(l.clientY-a/2)*(1-u/_n)),Is(),rr(l)},window.onkeydown=r=>{if(!document.querySelector("dialog[open]")){if(r.key==="Escape"){if(Yt>=0){li();return}li(),k("skyPanel").hidden=!0,mn(-1),document.body.classList.remove("clean")}if(r.code==="KeyR"&&O0(),r.code==="KeyV"&&Yt<0&&Vd(qn===3?2:(qn+1)%3),r.ctrlKey&&["KeyZ","KeyY"].includes(r.code)){if(r.preventDefault(),Yt>=0)return li();Ll(r.shiftKey||r.code==="KeyY")}}};let Ei,da,Wd,V0=[],H0=0,W0=-1;function X0(r,l){let u=Ei,c=u.createBufferSource(),f=u.createBiquadFilter(),g=u.createGain();return c.buffer=Wd,c.loop=!0,f.type="bandpass",f.frequency.value=r,f.Q.value=l,c.connect(f).connect(g).connect(da),g.gain.value=0,[c,g.gain]}function Yn(r,l,u,c,f,g=!1){let M=Ei,S=M.currentTime+r,T,R;if(g)[T,R]=X0(u,c);else{T=M.createOscillator();let N=M.createGain();R=N.gain,T.frequency.setValueAtTime(u,S),T.frequency.exponentialRampToValueAtTime(c,S+l),T.connect(N).connect(da)}R.setValueAtTime(1e-5,S),R.linearRampToValueAtTime(f,S+St(.07,l*.18)),R.exponentialRampToValueAtTime(1e-5,S+l),T.start(S),T.stop(S+l+.02)}function Bs(r){if(Ds||!Ei)return;let l=Ei.currentTime;if(r==="thunder"){Yn(.48,2.8,139,.57,1.32,!0),Yn(.65,4.4,64,1.1,1.88,!0),Yn(.78,.81,380,.39,.32,!0),Yn(1.52,3,87,.7,.88,!0);return}l-W0<.105||(W0=l,r==="water"?(Yn(0,.38,1660,.72,.055,!0),Yn(.017,.16,355,791,.037),Yn(.073,.14,493,997,.022)):r==="build"?(Yn(0,.2,640,1,.28,!0),Yn(0,.18,236,105,.12),Yn(.06,.19,658,615,.024)):Yn(0,.21,520,271,.058))}function dv(r){if(Ds||!Ei)return;let l=wt===4?1:wt===1?.59:0,u=(1-wn.value)*(.4+.6*Math.exp(-ct(rt(Jt.x,Jt.z))*.09)),c=[.13*u,.043*u,wi?.1+.044*j(r*.0013)+l*.15:0,l*.16,l*.068];if(V0.forEach((f,g)=>f.setTargetAtTime(c[g],Ei.currentTime,.28)),r>H0){if(H0=r+2200+Math.random()*4400,l||wn.value>.42)return;if(ii)for(let f=0;f<6;f++)Yn(f*.089,.083,3710,3890,.006);else{let f=1670+Math.random()*850;Yn(0,.26,f,f*1.48,.021),Yn(.215,.23,f*1.44,f*.96,.016),Yn(.51,.17,f*1.1,f*1.5,.012)}}}Gd.sound="M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 6q6 6 0 12",Os(xs,"sound","\u73AF\u5883\u58F0\u4E0E\u4EA4\u4E92\u97F3\u6548",async()=>{if(!Ei){let r=Ei=new AudioContext;da=r.createGain(),da.gain.value=.6;let l=r.createDynamicsCompressor();da.connect(l).connect(r.destination),Wd=r.createBuffer(1,r.sampleRate*6,r.sampleRate);let u=Wd.getChannelData(0);for(let c=0;c<u.length;c++)u[c]=Math.random()*2-1;for(let c of[480,2020,193,1200,5350]){let[f,g]=X0(c,.78);V0.push(g),f.start(0,Math.random()*4)}}Ds=!Ds,await(Ds?Ei.suspend():Ei.resume()),k("sound").classList.toggle("on",!Ds),k("sound").setAttribute("aria-pressed",String(!Ds))});let q0=[];for(let r=0;r<52;r++)q0.push(m()*25-12,m()*2+.6,m()*24-12);let _s=new Ya(new gn().setAttribute("position",new kt(q0,3)),new Ao({size:.082,color:16775048,transparent:!0}));E.add(_s);let vs=new Mn;E.add(vs);function pv(){vs.clear();for(let r of qt.children){let l=_e[r.userData.index][0];if(l===24)for(let u=0;u<3;u++)for(let c of[-1,1]){let f=new ws(Hl),g=1.67-u*.292;f.position.set(c*g*.874,1.44+u*2.28,g*.9).applyAxisAngle(new Z(0,1,0),r.rotation.y).add(r.position),f.scale.setScalar(1.45),vs.add(f)}if(l===35||l===37)for(let u of[-1,1]){let c=new ws(Hl);if(c.position.set(u*(l===35?1.14:.984),l===35?1.937:1.65,l===35?1.553:.456).applyQuaternion(r.quaternion).add(r.position),c.scale.setScalar(1.55),vs.add(c),vs.children.filter(f=>f.isLight).length<8){let f=new Eo(16753479,1.8,3.6);f.position.copy(c.position),vs.add(f)}}if([0,7].includes(l))for(let u of l===7?[.43]:[-1.13,1.13]){let c=new rn(mv,gv);c.position.set(u,l===7?1.37:1.64,l===7?0:1.28).multiply(r.scale).applyAxisAngle(new Z(0,1,0),r.rotation.y).add(r.position),vs.add(c);let f=new ws(Hl);if(f.position.copy(c.position),f.position.y+=.08,f.scale.setScalar(1.1),l===7&&vs.add(f),vs.children.filter(g=>g.isLight).length<8){let g=new Eo(16748091,1.45,3.45);g.position.copy(c.position),vs.add(g)}}}}let mv=new vr(.17,10,7),gv=new ui({color:16756025});P.shadow.radius=1.85,P.position.set(-38,30,-14),P.shadow.camera.far=146,P.shadow.camera.updateProjectionMatrix(),F.color.set(12244735),F.groundColor.set(11772111);let Xd=new Co(16768673,.62);Xd.position.set(5,6,8),E.add(Xd);let pa=new Ys(document.createElement("canvas"));pa.image.width=pa.image.height=960,pa.flipY=!1;function xv(){let r=pa.image.getContext("2d");r.fillStyle="white",r.fillRect(0,0,960,960);function l(u,c,f,g){r.save(),r.translate(480+u*6,480+c*6),r.scale(f*6,g*6);let M=r.createRadialGradient(0,0,0,0,0,1);M.addColorStop(0,"#000d"),M.addColorStop(.48,"#0006"),M.addColorStop(1,"#0000"),r.fillStyle=M,r.fillRect(-1,-1,2,2),r.restore()}for(let[u,c,f,g]of _e){if([11,12,14,15,16,17,21,27,30,31,32,33,43].includes(u))continue;let M=u===35?3.86:u===37?1.83:u===34?2.05:u===26?1.88:u===24?3.2:u===23?3.9:[2.1,1.5,3.9,1.83,1.6,.91,.74,.68,1.1,1.11][u]||.92,S=u===2||u===23?1.63:Oi(u)?.42:u===35?2.23:u===37?.87:M*.88;l(u===2||u===23?vt(f):c,f,g%2?S:M,g%2?M:S)}pa.needsUpdate=!0}function _v(r){let l=r.onBeforeCompile;r.onBeforeCompile=u=>{l.call(r,u),u.uniforms.lakeWorld=Le,u.uniforms.yearTint=vl,u.uniforms.snowCover=wn,u.uniforms.cloudTime=xt,u.uniforms.cloudCover=Kc,u.uniforms.shadowCenter=ml,u.uniforms.evening=Ho,u.uniforms.season=Qm,u.uniforms.twi=Oe,u.uniforms.aoTex={value:pa},u.vertexShader=`varying vec3 valley;
`+u.vertexShader.replace("#include <project_vertex>",`
#ifdef USE_INSTANCING
valley=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
valley=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
#include <project_vertex>`),u.fragmentShader=`varying vec3 valley;uniform float lakeWorld,twi;uniform float season;uniform vec4 yearTint;uniform float snowCover,cloudTime,cloudCover,shadowCenter,evening;uniform sampler2D aoTex;
`+u.fragmentShader.replace("#include <opaque_fragment>",`
vec3 P=valley;
float patchLight=.57+.22*sin(.48*P.x+.52*P.z+cloudTime*.065)+.18*cos(.94*P.z-.21*P.x)+.14*sin(.71*P.z-.8*P.x-cloudTime*.046);
float cloud=.53+.26*sin(.34*P.x+.19*P.z-cloudTime*.093)+.24*sin(.43*P.z-.21*P.x-cloudTime*.034);
float shadowDelta=P.x-shadowCenter+2.*sin(P.z*.57+cloudTime*.29);
outgoingLight*=1.-cloudCover*(.34*smoothstep(.35,.77,cloud)+.36*exp(-shadowDelta*shadowDelta*.053));
outgoingLight=outgoingLight*mix(vec3(1.),vec3(1.68,.91,.73),evening)+evening*vec3(.020,.006,.006)*smoothstep(.11,.9,cloud);
float pool=smoothstep(.13,.91,patchLight);
float edge=smoothstep(30.,45.,length(P.xz)/(1.+lakeWorld));
float contact=texture2D(aoTex,P.xz/160.+.5).r;
outgoingLight*=mix(1.,.32+.68*contact,1.-smoothstep(.38,1.68,P.y));
outgoingLight*=mix(vec3(.41,.59,.83),vec3(1.45,1.29,.99),pool);
outgoingLight*=mix(vec3(1.),vec3(.36,.56,.74),edge);
outgoingLight+=vec3(.014,.019,.04)*edge;
float outerMist=smoothstep(6.,38.,length(P.xz)-39.5*(1.+lakeWorld)-P.y);
outgoingLight=mix(outgoingLight,vec3(.28,.41,.42)*(1.-.87*twi),.67*outerMist);
${r===dn.material||r===_l?"#define SKIP_SEASON":""}
#ifndef SKIP_SEASON
vec3 src=diffuseColor.rgb;
float vegetation=smoothstep(.002,.035,src.g-max(src.r,src.b)*.97)*smoothstep(.06,.24,(src.g-src.b)/max(.01,src.g));
float autumn=${r===ld?"0.":"yearTint.z"};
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
#include <opaque_fragment>`)},r.customProgramCacheKey=()=>r.uuid}for(let r of[ue,Ln,dn.material,ed,tu,_l,ld,od,rd])_v(r);let Pu=document.createElement("canvas");Pu.width=Pu.height=128;let qd=Pu.getContext("2d"),Y0=qd.createRadialGradient(64,64,0,64,64,64);for(let[r,l]of[[0,"#ffffffff"],[.075,"#fff9cfef"],[.15,"#ffe99b88"],[.38,"#ffc45b38"],[1,"#ffbb4a00"]])Y0.addColorStop(r,l);qd.fillStyle=Y0,qd.fillRect(0,0,128,128);let Z0=new Ys(Pu);_s.material.map=Z0,_s.material.blending=sl,_s.material.depthWrite=!1;let Hl=new bo({map:Z0,depthTest:!0,depthWrite:!1,blending:sl,opacity:.54}),J0="",K0=0;w.shadowMap.autoUpdate=!1;let Yd=new Mi(640,360),$0=new dt,Zd=new xr,Iu=new Mn,j0=new el(16773071,9218484,1.65);Iu.scale.y=-1,Zd.add(Iu,j0);let vv=Ux({scene:E,reflection:Zd,box:ee,tri:pe,shape:oe,ball:de,finish:re,halos:Hl,splash:Wo}),Q0=-1,eg=-1,Jd="";function yv(r,l){$0.set(r,l);let u=[Q0,Ai,r,l,Qi,qn,ji,io,_n,Jt.x,Jt.z,ii,wt,Math.floor(Tn*2)].join(",");if(Jd!==u){if(Jd=u,eg!==Ai){Iu.clear();for(let c of qt.children)[0,1,2,3,4,7,8,23,24,26,34,35,36,37].includes(_e[c.userData.index][0])&&Iu.add(c.clone());eg=Ai}j0.intensity=ii?.15:1.63,Yd.setSize(Math.round(r*(v?.3:.4)),Math.round(l*(v?.3:.4))),w.setRenderTarget(Yd),w.render(Zd,I)}}let Lu=new Mi(2,2,{samples:v?0:2,depthTexture:new Ts(2,2),type:w.extensions.has("EXT_color_buffer_float")?Yi:Si}),tg=v?6:10,ng=new xr,Mv=new yr(-1,1,1,-1,0,1),Kd={raw:{value:Lu.texture},depthMap:{value:Lu.depthTexture},px:{value:new dt},scale:{value:0}};ng.add(new rn(new Wi(2,2),new Xi({uniforms:Kd,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
varying vec2 p;
uniform sampler2D raw,depthMap;
uniform vec2 px;
uniform float scale;
float depth(vec2 q){return texture2D(depthMap,q).x*179.9;}
void main(){
float z=depth(p);
vec3 c=texture2D(raw,p).rgb,glow=vec3(0.),blur=vec3(0.);
float ao=0.;
const float taps=${tg}.0;
for(int i=0;i<${tg};i++){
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
}`})));function Sv(){let r=y.width,l=y.height;Lu.setSize(r,l),Kd.px.value.set(1/r,1/l),Kd.scale.value=l/_n;let u=w.shadowMap.needsUpdate;w.shadowMap.needsUpdate=!1,yv(r,l),w.shadowMap.needsUpdate=u,w.setRenderTarget(Lu),w.render(E,I),w.setRenderTarget(null),w.render(ng,Mv),or&&(w.autoClear=!1,w.clearDepth(),w.render(Ud,I),w.autoClear=!0)}await i(94,"\u4E91\u5F00\u89C1\u65E5");let $d=!0;function ig(r){if(requestAnimationFrame(ig),r-K0<30)return;K0=r,v_(r),w_(r),sv(r),S_(r);let l=Ai+_e.length+"-"+ii+"-"+Ls.length+"-"+_e.at(-1);J0!==l&&(w.shadowMap.needsUpdate=!0,J0=l,E_(),D_(),pv(),Xt(_e),xv()),vs.visible=ii,_s.visible=wn.value<.44&&wt!==4&&(ii||_e.filter(u=>u[0]===3).length>=3),_s.material.color.set(ii?16774806:16761793),_s.material.opacity=.72+.27*j(r*.003),_s.position.set(.5*j(r*7e-4),.22*j(r*.001),.3*xe(r*7e-4)),_s.rotation.y=r*5e-5,Q0=vv(r,Se,wn.value,ii,wt,_e,Ai,Jt,_n,o/a),jf(r),nd.value.w*=.91,eu.value.z*=.89,ru.value=wt===4?1.8:wi?1:0,F_(r),Y_(),un>=0&&g0(un),Cv(r),Sv(),$d&&($d=!1,i(100,"\u5C0F\u7B51\u5DF2\u5907").then(()=>{let u=k("boot");u.classList.add("out"),setTimeout(()=>u.remove(),450)}))}requestAnimationFrame(ig);function jd(){let r=ud[ji];k("seasonKey").textContent=r+" \u25BE",k("seasonName").textContent=r,k("seasonState").textContent=Bi?"\u8F6E\u8F6C":"\u56FA\u5B9A",k("cycleToggle").setAttribute("aria-pressed",String(Bi)),k("dial").style.setProperty("--angle",ji*90+"deg");for(let l of document.querySelectorAll("[data-season]"))l.setAttribute("aria-pressed",String(+l.dataset.season===ji))}function sg(){k("clockKey").textContent=k("readTime").textContent=k("clock").textContent,k("periodLabel").textContent=k("periods").children[au()].textContent,k("scrub").value=Math.floor(Tn*60),k("dayToggle").innerHTML=Ki?"\u2161":"\u25B6",k("dayToggle").setAttribute("aria-pressed",String(Ki));let r=3+154*Tn/24,l=Et(6+25*((r-80)/52)**2,6,36);k("sunTick").setAttribute("transform","translate("+r+","+l+")")}function bv(){let r=k("bar"),l=document.body,u=document.createElement("div");u.id="tray";let c;u.addEventListener("pointerdown",T=>{!h||T.pointerType!=="touch"||(c={id:T.pointerId,x:p(T).clientX,left:u.scrollLeft})}),u.addEventListener("pointermove",T=>{if(!c||T.pointerId!==c.id)return;let R=p(T).clientX-c.x;!c.dragging&&Math.abs(R)>6&&(c.dragging=!0,u.setPointerCapture(T.pointerId)),c.dragging&&(u.scrollLeft=c.left-R)}),u.addEventListener("pointerup",()=>{c=null}),u.addEventListener("pointercancel",()=>{c=null});let f=k("fold");function g(T){l.classList.toggle("folded",T),f.setAttribute("aria-expanded",String(!T)),f.setAttribute("aria-label",T?"\u5C55\u5F00\u7269\u4EF6\u680F":"\u6536\u8D77\u7269\u4EF6\u680F")}f.onclick=()=>g(!l.classList.contains("folded")),k("orientationKey").onclick=()=>{s=s==="portrait"?"landscape":"portrait";try{localStorage.setItem(n,s)}catch{}li(),vd()},k("full").hidden=!document.fullscreenEnabled,window.addEventListener("orientationchange",li);let M=[...r.querySelectorAll(":scope > button")];function S(){e.matches?(r.insertBefore(u,r.querySelector("i")),u.append(...M)):(u.replaceWith(...M),g(!1),l.classList.remove("menu","yearOpen","tuning"))}S(),e.addEventListener("change",S),k("menuKey").onclick=()=>l.classList.toggle("menu"),k("seasonKey").onclick=()=>l.classList.toggle("yearOpen"),k("clockKey").onclick=()=>k("readTime").click(),k("tune").onclick=()=>l.classList.toggle("tuning"),k("restoreUI").onclick=()=>l.classList.remove("clean"),document.addEventListener("pointerdown",T=>{if(!e.matches)return;let R=N=>T.target.closest(N);R("#menuKey,#nav")||l.classList.remove("menu"),R("#seasonKey,#seasons")||l.classList.remove("yearOpen"),R("#skyPanel,#clockKey,#weather")||(k("skyPanel").hidden=!0),R("#styleBox,#tune")||l.classList.remove("tuning")},!0),xs.addEventListener("click",()=>l.classList.remove("menu")),y.addEventListener("webglcontextlost",T=>{T.preventDefault(),ri(),k("recovery").showModal()}),k("reloadGame").onclick=()=>location.reload(),document.addEventListener("visibilitychange",()=>{document.hidden?(ri(),li()):(nr=0,w.shadowMap.needsUpdate=!0)})}function wv(){let r={\u8349\u6728:"M12 21v-8M3 15l6-7H6l6-6 6 6h-3l6 7H3ZM7 21h10",\u8425\u9020:"M2 10l10-7 10 7M4 10h16M6 10v10m12-10v10M3 20h18M10 20v-6h4v6",\u5C71\u6C34:"M2 16L10 4l6 9 3-4 4 7M3 20q3-2 6-1t6 0 6 0",\u751F\u7075:"M8 13q4-6 8 0t-4 6q-9 0-4-6ZM4 8q3 0 2 4Q2 12 4 8M9 3q3 1 1 5Q6 7 9 3M15 3q3 4-1 5-2-4 1-5M20 8q2 4-2 4-1-4 2-4",\u519C\u4E8B:"M12 20v-7Q5 14 3 6q8 0 9 7 1-10 10-10-1 8-10 10M5 21q7-4 14 0"};for(let M of k("tabs").children)M.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 24 24"><path d="'+r[M.id]+'"/></svg>');for(let[M,S,T]of[["redo","M15 3l6 6-6 6M21 9H11Q3 9 3 20","\u91CD\u505A"],["inspect","M4 3l16 9-7 1 4 7-3 1-4-7-4 5z","\u9009\u53D6"]]){let R=k(M);R.title=T,R.setAttribute("aria-label",T),R.innerHTML='<svg viewBox="0 0 24 24"><path d="'+S+'"/></svg>'}k("nav").prepend(k("camera"),k("weather"),k("wind")),k("nav").append(k("sound"),k("hide"),k("full"),k("guide")),k("year").hidden=!0,k("time").hidden=!0,k("readTime").onclick=()=>k("time").click(),k("dayToggle").onclick=()=>k("playDay").click(),k("scrub").onpointerdown=()=>cn(),k("scrub").oninput=M=>{Tn=M.target.value/60,Ki=!1,$o()},k("scrub").onchange=ri,k("cycleToggle").onclick=()=>{cn(),Bi=!Bi,nr=0,yl(),ri()};function l(M){M===ji&&!Bi||k("months").children[M+1].click()}let u=k("dial"),c=-1,f=-1;function g(M){let[S,T]=_(M,u),R=S-.5,N=T-.5;ut(R,N)<.21||(f=(Math.round(Math.atan2(R,-N)*2/$e)+4)%4,u.style.setProperty("--angle",f*90+"deg"))}u.onpointerdown=M=>{M.target.closest("#cycleToggle")||M.button||(c=M.pointerId,f=-1,u.setPointerCapture(c),g(M))},u.onpointermove=M=>{c===M.pointerId&&g(M)},u.onpointerup=M=>{c===M.pointerId&&(c=-1,f>=0&&l(f))},u.onpointercancel=()=>{c=-1,jd()};for(let M of document.querySelectorAll("[data-season]"))M.onclick=S=>{S.detail||l(+M.dataset.season)};k("hint").setAttribute("aria-live","polite"),sg(),jd()}wv(),Jx(k,Os,Gd,ht),bv();let nn=k("book"),lr=k("pages");function Tv(){let r=qf(Fn(),_t),l=["\u6674\u65E5","\u7EC6\u96E8","\u98D8\u96EA","\u8584\u96FE","\u96F7\u96E8","\u591A\u4E91"],u=qf(Fn()+r.next+100,_t);ks("\u5C71\u4E2D\u5C81\u65F6 \xB7 "+ud[Math.floor(r.phase)]+"\u65E5","<p>"+r.day+" \u65E5\u3000"+k("clock").textContent+"\u3000"+l[r.weather]+"\u3000"+Zi(r.next)+"\u540E \xB7 "+l[u.weather]+"</p><p>\u8DDD\u6362\u5B63\u7EA6 "+Zi((1-r.phase%1)*Uo)+"\u3002\u6BCF\u663C\u591C\u5341\u4E09\u5206\u949F\uFF0C\u4E94\u65E5\u4E00\u5B63\u3002\u4E24\u5730\u5171\u5386\u56DB\u65F6\uFF0C\u79BB\u5F00\u540E\u7167\u5E38\u6D41\u8F6C\u3002</p><small>\u51AC\u5B63\u53EF\u64AD\u80E1\u841D\u535C\u548C\u571F\u8C46\u3002\u5165\u51AC\u524D\u7684\u4F5C\u7269\u7167\u5E38\u6210\u719F\u3002\u51B0\u5C01\u65F6\u8349\u9C7C\u8D8A\u51AC\uFF0C\u539F\u6709\u79EF\u7D2F\u53EF\u6536\uFF0C\u5F00\u6625\u7EE7\u7EED\u751F\u957F\u3002</small>")}for(let r of["pointerdown","click","input"])document.addEventListener(r,l=>{!Ce||!l.target.closest("#weather,#seasonKey,#watch,#seasons,#clockKey,#wind,#year,#months,#time,#skyPanel")||(l.stopImmediatePropagation(),r==="click"&&Tv())},!0);let Wl=()=>_e.map((r,l)=>l),Du=()=>Wl().filter(r=>_e[r][0]===17&&!_e[r][4]),Xl=new Map([...document.querySelectorAll("#bar [data-id]")].map(r=>[+r.dataset.id,r])),ql=r=>r===30||r===14?'<svg viewBox="0 0 24 24"><path fill="#ffebc5" stroke="#cd9053" d="M12 2C7 2 4 12 5 16C7 24 18 24 19 16C20 12 17 2 12 2Z"/><path stroke="white" d="M9 9l1-2"/></svg>':r===21?'<svg viewBox="0 0 24 24"><path fill="#fff5db" d="M9 3h6v5q4 4 4 7v5H5v-5q0-3 4-7Z"/><path fill="#78acac" stroke="#477e7b" d="M6 12h12v5H6Z"/><path stroke="#ce9e62" stroke-width="3" d="M9 3h6"/></svg>':Xl.get(r)?.querySelector("img")?.outerHTML||'<span class="coin"></span>',Yl=r=>r===17?Ad()+"\u6587/\u7530":Kn(r)?Kn(r)+"\u6587/"+Nm(r):"\u514D\u8D39";function Zl(r){if(xn.has(r))return pn[r]+" \xB7 "+Yl(r)+" \xB7 "+Zi(ko(r,!0))+" \xB7 9"+xn.get(r)+"\u552E"+Cd(r)+"\u6587";if(fn[r]){let[l,u,c,f,g]=fn[r];return(r===43?"\u8349\u9C7C "+ro().fish+"/"+ro().fishLimit:"\u517B\u6B96 "+ro().used+"/"+ro().limit+" \u70B9 \xB7 \u5360"+Zc(r)+"\u70B9")+" \xB7 "+(r===43?"\u70B9\u81EA\u6316\u6C60\u5858\u653E\u82D7":r===14?"\u70B9\u6C34\u9762\u517B\u9E2D":"\u70B9\u8349\u5730\u653E\u517B")+" \xB7 "+Zi(fl[r]*1e3)+"\u957F\u5927 \xB7 \u6BCF"+Zi(c*1e3)+"\u4EA71"+u+l+" \xB7 \u552E"+f+"\u6587 \xB7 \u4E0A\u9650"+g}return r===12?"\u514D\u8D39\u56DE\u586B \xB7 \u79BB\u6C34\u7269\u4EF6\u6309\u534A\u4EF7\u6536\u56DE\uFF0C\u672A\u6536\u4EA7\u7269\u4F1A\u5931\u53BB":r===17?"\u6309\u4F4F\u62D6\u51FA\u65B9\u7530 \xB7 "+Yl(17)+" \xB7 \u4FDD\u7559\u6700\u540E\u4E00\u5757\u7530":r===11?"\u6316\u6E56 \xB7 \u6BCF\u7B14"+Kn(11)+"\u6587\uFF0C\u56DE\u586B\u514D\u8D39 \xB7 \u53EF\u653E\u8349\u9C7C\u82D7":pn[r]+" \xB7 "+Yl(r)+" \xB7 "+(gu[r]||"\u9009\u7A7A\u5730\u653E\u7F6E")}function rg(r){k("hint").textContent=Zl(r),e.matches&&o>a&&ht(Zl(r))}function og(){for(let[r,l]of Xl)r===10||r===22||(l.querySelector("span.price")?.remove(),l.title=Ce?Zl(r):pn[r],(fn[r]||[15,16,27,44,45].includes(r))&&(l.dataset.nature=fn[r]?"\u517B\u6B96":r===27||r===44?"\u76F8\u4F34":"\u89C2\u8D4F"),Ce&&l.insertAdjacentHTML("beforeend",'<span class="price">'+Yl(r)+"</span>"))}function Jl(r,l,u){let c=new Z(r,l,u).project(I);return[(c.x+1)*o/2,(1-c.y)*a/2]}let Qd=0;function Nu(r,l,u){if(!Ce||!u||Qd>6||!r)return;let[c,f]=Jl(u[1],ot(0,pt(u[1],u[2]))+.75,u[2]),g=k(lo?"editName":"balance").getBoundingClientRect(),M=p({clientX:g.left+g.width*.5,clientY:g.top+g.height*.5}),S=Et(c,66,o-66),T=Et(f,92,a-65),R=document.createElement("div");R.className="trade"+(r<0?" out":""),R.innerHTML=ql(l)+(r>0?"+":"")+(r?r+" \u6587":"\u5DF2\u529E")+' <span class="coin"></span>',document.body.append(R),R.style.left=S+"px",R.style.top=T+"px";let N=M.clientX-S,G=M.clientY-T,B=matchMedia("(prefers-reduced-motion:reduce)").matches?[{opacity:1},{opacity:0}]:[{opacity:0,translate:"0 12px",scale:.6},{opacity:1,translate:"0 -14px",scale:1.08,offset:.22},{opacity:1,translate:"0 -26px",scale:1,offset:.6},{opacity:0,translate:r>0?N+"px "+G+"px":"0 -66px",scale:.48}];Qd++,R.animate(B,{duration:1240,easing:"ease-out"}).onfinish=()=>{Qd--,R.remove()},k("ledgerKey").animate([{background:"#cfa34877"},{background:"transparent"}],450),r>0&&!Ds&&Ei&&(Yn(0,.45,660,658,.052),Yn(.11,.5,988,990,.043))}function ks(r,l){k("bookTitle").textContent=r,lr.innerHTML=l,nn.open||nn.showModal(),nn.scrollTop=0}nn.querySelector(".closeBook").onclick=()=>nn.close(),nn.addEventListener("click",r=>{!nn.querySelector(".closeBook").hidden&&r.target===nn&&_(r,nn).some(l=>l<0||l>1)&&nn.close()});function Uu(r=!1){ks("\u6EAA\u5C71\u5C0F\u7B51 \xB7 \u62E9\u4E00\u65B9\u5929\u5730",'<div class="gate">'+["free","farm"].map((l,u)=>'<button class="'+(r!==!0&&Ce===!!u?"on":"")+'" data-mode="'+l+'">'+ql(u?0:1)+"<em>"+(u?"\u7530\u56ED\u7ECF\u8425":"\u81EA\u7531\u9020\u666F")+"</em><small>"+(u?"\u79CD\u7530\u517B\u9C7C\uFF0C\u6162\u6162\u6269\u5EFA<br>\u65E5\u6708\u56DB\u5B63\u81EA\u7136\u6D41\u8F6C":"\u65E0\u9650\u8425\u9020\uFF0C\u968F\u5FC3\u5E03\u7F6E<br>\u81EA\u7531\u8C03\u8282\u56DB\u5B63\u5929\u8C61")+"</small></button>").join("")+"</div><p>\u4E24\u79CD\u73A9\u6CD5\u5206\u5F00\u4FDD\u5B58 \xB7 \u70B9\u5DE6\u4E0A\u73A9\u6CD5\u540D\u53EF\u968F\u65F6\u5207\u6362</p>"),nn.querySelector(".closeBook").hidden=r===!0;for(let l of lr.querySelectorAll("[data-mode]"))l.onclick=()=>{nn.querySelector(".closeBook").hidden=!1;try{localStorage.setItem("xishan-chosen-v122","1")}catch{}if(l.dataset.mode!==(Ce?"farm":"free")){if(!ri()&&!confirm("\u5F53\u524D\u8FDB\u5EA6\u5C1A\u672A\u4FDD\u5B58\uFF0C\u4ECD\u8981\u5207\u6362\u5417\uFF1F\u5EFA\u8BAE\u5148\u5BFC\u51FA\u3002"))return;li(),mn(-1),En=0,y0(l.dataset.mode),vg()}nn.close()}}k("modes").onclick=Uu,k("changeMode").onclick=()=>{k("help").close(),Uu()};function Kl(r=!0){let l=new Map,u=Fn(),c=0,f=0,g=0,M=[];for(let S of r&&De?_e.concat(De.items):_e){let T=zo(S,u,Ce,pn);if(!T)continue;l.has(T.kind)||l.set(T.kind,{...T,n:0,count:0,wait:1/0});let R=l.get(T.kind);R.count+=T.count,R.n++,T.wait&&(R.wait=St(R.wait,T.wait)),T.count&&(f++,S[0]===17&&g++),T.count&&M.push({g:T,a:S})}return{group:l,ready:f,fields:g,...d0(M)}}function ag(){let r=Du(),l=Qr(Fn(),_t),u=Pn("xishan-seed-v122")||Pn("xishan-seed-v121")||Pn("xishan-seed-v13")||Pn("xishan-seed-v12")||18,c=r.length;(!Cs[u]||l&&!Xf.includes(u))&&(u=18),ks("\u64AD\u79CD \xB7 \u7A7A\u7530 "+r.length+" \u5757",'<div id="seeds">'+[18,38,42,40,39,41,28,29].map(g=>{let M=l&&!Xf.includes(g);return'<button data-seed="'+g+'" '+(M?"disabled":"")+">"+ql(g)+'<span class="seedLabel">'+pn[g]+"</span><small>"+(M?"\u5F85\u6625\u6696":(Kn(g)?Kn(g)+"\u6587":"\u514D\u8D39")+" \xB7 "+Zi(ko(g,!0)))+"</small></button>"}).join("")+'</div><div class="actionsLine"><button id="less">\u2212</button><em id="seedCount"></em><button id="more">\uFF0B</button><button id="most">\u6700\u591A</button><button id="plantAll" class="mainBtn"></button></div><small id="forecast"></small>');function f(g){let M=Kn(u),S=M?St(r.length,Math.floor(An/M)):r.length;c=g?S:Et(c,S?1:0,S);for(let T of lr.querySelectorAll("[data-seed]"))T.classList.toggle("on",+T.dataset.seed===u);k("seedCount").textContent=c+"\u7530",k("less").disabled=c<2,k("more").disabled=c===S,k("plantAll").disabled=!c,k("plantAll").textContent=c?"\u64AD\u79CD "+c+"\u7530 \xB7 "+M*c+"\u6587":r.length?"\u94DC\u94B1\u4E0D\u8DB3":"\u6682\u65E0\u7A7A\u7530",k("forecast").textContent=pn[u]+" \xB7 \u6BCF\u7530\u51C0\u8D5A "+(Cd(u)-M)+" \u6587 \xB7 \u4F59\u989D "+An+" \u6587"+(S<r.length?" \xB7 \u6700\u591A\u53EF\u64AD "+S+" \u7530":"")}for(let g of lr.querySelectorAll("[data-seed]"))g.onclick=()=>{u=+g.dataset.seed,f(!0)};k("less").onclick=()=>{c--,f()},k("more").onclick=()=>{c++,f()},k("most").onclick=()=>f(!0),k("plantAll").onclick=()=>{try{localStorage.setItem("xishan-seed-v122",u)}catch{}nn.close(),Ed(r.slice(0,c),u)},f(!0)}function lg(){ks("\u7530\u56ED\u8D26\u623F",'<div class="actionsLine"><span id="funds" class="gold"></span><button id="localSell">\u672C\u5730\u6536\u552E</button><button id="sellAll" class="mainBtn"></button></div><div id="receipts"></div><div class="actionsLine"><button id="ledgerSow">\u9009\u79CD\u64AD\u79CD</button><button id="ledgerLand">\u5730\u5951\u6269\u5EFA</button><button id="ledgerPond">\u9C7C\u5858</button></div><p>\u7D2F\u8BA1\u6536\u5165 '+es.income+" \u6587 \xB7 \u652F\u51FA "+es.spent+" \u6587</p><small>\u8FD1\u671F\u6536\u652F\u3000"+(es.log.map(([r,l])=>Fo[r]+(l>0?" +":" ")+l).join("\u3000")||"\u6682\u672A\u6536\u652F")+"</small><p>\u5C0F\u72D7\u5B88\u7530 \xB7 \u4F5C\u7269 +5%\u3000\u732B\u54AA\u76F8\u4F34 \xB7 \u86CB\u5976 +5%<br>\u4E24\u5730\u5171\u4EAB\uFF0C\u540C\u7C7B\u53EA\u8BA1\u4E00\u6B21\uFF0C\u96F6\u5934\u7559\u5230\u4E0B\u7B14\u3002</p>"),k("sellAll").onclick=()=>{nn.close(),oa(Wl(),!0)},k("localSell").onclick=()=>{nn.close(),oa(Wl())},k("ledgerSow").onclick=ag,k("ledgerLand").onclick=()=>Ou(),k("ledgerPond").onclick=p0,lr.insertAdjacentHTML("afterbegin",'<button id="ledgerNotes" class="wideBtn"><em>\u5BB6\u56ED\u624B\u8BB0 \xB7 \u955C\u6E56\u56FE\u5377</em><small>'+f0()+"</small></button>"),k("ledgerNotes").onclick=sa,cg()}function cg(){let{group:r,total:l,extra:u,gift:c}=Kl(),f=Kl(!1).total;k("localSell").disabled=!f,k("localSell").textContent="\u672C\u5730 +"+f,k("funds").textContent="\u73B0\u6709 "+An+" \u6587",k("sellAll").disabled=!l,k("sellAll").textContent=l?"\u4E24\u5730 +"+l+"\u6587":"\u6682\u65E0\u53EF\u6536",k("receipts").innerHTML="<p>\u7D2F\u8BA1 "+Jo+" \u4EF6\u3000\xB7\u3000\u672C\u5730\u7A7A\u7530 "+Du().length+" \u5757\u3000\xB7\u3000\u5730\u5951 "+pi.length+"/5</p><small>\u53EF\u6536\u4F5C\u7269\u3001\u86CB\u3001\u5976\u4E0E\u9C9C\u9C7C"+(c?" \xB7 \u5F00\u56ED +9":"")+(u?" \xB7 \u76F8\u4F34 +"+u:"")+"</small>"+([...r.values()].map(g=>{let M=fn[g.kind]?"\u6BCF"+Zi(g.period*1e3)+"\u4EA71 \xB7 \u5355\u6B21\u4E0A\u9650"+g.cap:"\u6BCF\u75309"+g.unit;return'<div class="row">'+ql(g.kind)+"<div>"+g.name+" \xD7 "+g.count+"\u3000<em>"+g.value+"\u6587/"+g.unit+"</em><small>"+M+" \xB7 "+(g.paused?"\u51B0\u5C01\u8D8A\u51AC":isFinite(g.wait)?(g.young?"\u5E7C\u5E74 \xB7 \u9996\u6536 ":"\u4E0B\u6B21 ")+Zi(g.wait):"\u5F85\u6536")+'</small><progress max="1" value="'+(isFinite(g.wait)?1-g.wait/(g.period*1e3):1)+'"></progress></div><em>+'+g.count*g.value+" \u6587</em></div>"}).join("")||"<p>\u70B9\u64AD\u79CD\uFF0C\u9009\u4E00\u79CD\u559C\u6B22\u7684\u4F5C\u7269\u3002</p>")}k("ledgerKey").onclick=lg,k("artKey").onclick=()=>{let r=Yc(_e);ks(Fo[Se]+" \xB7 "+r.rank,"<p>\u666F\u81F4 "+r.score+"\u3000"+(r.next?"\u518D\u6DFB "+(r.next[0]-r.score)+" \u5165\u300C"+r.next[1]+"\u300D":"\u5DF2\u81FB\u5316\u5883")+"</p>"+r.points.map((l,u)=>'<div class="row">'+Fm[u]+"<em>"+l+"</em></div>").join("")+'<p>\u540C\u7C7B\u524D 5 \u4EF6\u5168\u5206\uFF0C\u968F\u540E 5 \u4EF6\u534A\u5206\uFF0C\u518D 10 \u4EF6\u8BA1 15%\uFF0C\u4E4B\u540E\u4E0D\u52A0\u5206\u3002\u6210\u7247\u82B1\u6728\u3001\u5C71\u77F3\u548C\u6C34\u751F\u690D\u7269\u6309\u5341\u500D\u4EF6\u6570\uFF0C\u77F3\u5F84\u548C\u5899\u7BF1\u6309\u5341\u4E8C\u500D\u3002\u5404\u5730\u5206\u5F00\u8BC4\u666F\u3002</p><button id="artNotes" class="mainBtn">\u5BB6\u56ED\u624B\u8BB0 \xB7 \u955C\u6E56\u56FE\u5377</button>'),k("artNotes").onclick=sa};let Fu=[],ma=[];function ug(){for(let r of Fu)E.remove(r),r.geometry.dispose(),r.material.dispose();ma=Dm(Se),Fu=ma.map(({pts:r})=>{let l=r.map(([c,f])=>new Z(c,ot(0,pt(c,f))+.1,f)),u=new Sc(new gn().setFromPoints(l),new ja({color:16768653,transparent:!0,opacity:.75,depthTest:!1,dashSize:.38,gapSize:.24}));return u.computeLineDistances(),u.renderOrder=997,E.add(u),u.visible=!1,u})}ug();function Ou(r){let l=Lx(Se,ma);r==null&&(r=[1,2,3,4].filter(R=>!pi.includes(R)).sort((R,N)=>l[R][1]-l[N][1])[0]??0);let[u,c]=l[r],{x:f,z:g,area:M}=ma[r],S=pi.includes(r);ks(Fo[Se]+" \xB7 \u5730\u5951",Hx(Se,ma,l,pi,r)+'<div class="parcel"><div><b>'+u+"</b><span>\u73B0\u6709 "+An.toLocaleString("zh-CN")+" \u6587</span></div><small>"+Wx(Se,M,An,c,S)+'</small><div><button id="lookLand">\u67E5\u770B\u4F4D\u7F6E</button><button class="mainBtn" id="buyLand" '+(S||An<c?"disabled":"")+">"+(S?"\u5DF2\u5F00":"\u4E70\u5730 "+c.toLocaleString("zh-CN")+" \u6587")+"</button></div></div><small>\u6309\u5730\u5951\u603B\u9762\u79EF\u8BA1\u4EF7\uFF0C\u542B\u6C34\u57DF\u3002\u70B9\u5730\u540D\u9009\u5730\u3002"+(Ke?"\u65E7\u5951\u8303\u56F4\u989D\u5916\u4FDD\u7559\u3002":"")+"</small>");for(let R of lr.querySelectorAll("[data-zone]"))R.onclick=()=>Ou(+R.dataset.zone);function T(){nn.close(),mn(-1),Jt.set(f,0,g),Ti=v?1.64:1.43,Qi=.06,Vd(0),hg=performance.now()+6500}k("lookLand").onclick=T,k("buyLand").onclick=()=>{if(!(pi.includes(r)||!ao(c))){cn(),pi.push(r),T(),oo(-c,0,[0,Jt.x,Jt.z],u+" \xB7 \u5DF2\u5F00 "+M+" \u5E73\u65B9\u6B65");for(let R=0;R<8;R++){let N=document.createElement("div");N.style.cssText="position:fixed;pointer-events:none;width:42%;height:43%;left:"+(18+R%4*8)+"%;top:"+(16+R%3*10)+"%;background:radial-gradient(ellipse,#fffde8ca,transparent 70%)",document.body.append(N),N.animate([{opacity:.85},{opacity:0,translate:(R%2?-1:1)*o*.52+"px -45px"}],{duration:1250+R*75,easing:"ease-out"}).onfinish=()=>N.remove()}}}}k("deedKey").onclick=()=>Ou(),k("quickSell").onclick=()=>oa(Wl(),!0),k("quickSow").onclick=ag;let hg=0,fg=-1e3,dg=-1,pg="",mg=-1,gg=null,xg="",_g=r=>'<svg viewBox="0 0 24 24"><path d="'+r+'"/></svg>',Av=_g("M2 10h20l-3 10H5ZM7 10l4-7m6 7-4-7M9 14v3m6-3v3"),Ev=_g("M12 21V12M12 15Q2 15 2 6Q12 6 12 15ZM12 12Q12 3 22 3Q22 12 12 12ZM6 21H18");function Cv(r){mg!==Ai&&(mg=Ai,k("artKey").textContent="\u666F\u81F4 "+Yc(_e).score,k("journeyKey").textContent=Fo[Se]+" \u25BE");let l=document.body.classList.contains("clean");la.visible=(!Ce||pi.length===5)&&Q>=0&&!l;for(let O=0;O<Fu.length;O++)Fu[O].visible=Ce&&pi.length<5&&!l&&(r<hg||Q>=0&&pi.includes(O));let u=Se?-61:29,[c,f]=Jl(vt(u),0,u),g=Q<0&&!l&&!nn.open&&Ti<1.9&&c>68&&c<o-70&&f>125&&f<a-160&&!or,M=k("waypoint");if(g){let O=Se?"\u6EAF\u6EAA \xB7 \u4E91\u6EAA\u8C37":"\u987A\u6D41 \xB7 \u955C\u6E56";M.textContent!==O&&(M.textContent=O),M.style.left=c+"px",M.style.top=f+"px"}if(M.hidden=!g,!Ce){k("coach").hidden=!0,k("markers").childElementCount&&k("markers").replaceChildren();return}let S=Fn();if(r-fg>300||dg!==Ai){fg=r,dg=Ai,nn.open&&k("receipts")&&cg();let O=_e[un],B=O&&zo(O,S,!0,pn);B&&!lo&&Q!==10&&(k("label").textContent=B.name+" \xB7 "+(B.count?B.count+B.unit+"\u53EF\u552E "+B.count*B.value+"\u6587":Zi(B.wait)+"\u540E\u53EF\u6536")+" \xB7 \u79FB\u9664\u4F1A\u653E\u5F03\u4EA7\u7269",k("interact").textContent="\u6536\u53D6\u73B0\u552E");let{total:H}=Kl(),K=Du().length;Q!==22&&Yt<0&&gg===0&&H>0&&!nn.open&&!l&&!En&&!Li&&ht("\u7530\u56ED\u6709\u6536\u6210 \xB7 \u53EF\u552E "+H+" \u6587"),gg=H,xg!==H+"/"+K&&(xg=H+"/"+K,k("quickSell").disabled=!H,k("quickSell").innerHTML=Av+(H?"\u6536\u83B7 +"+H:"\u6536\u83B7"),k("quickSow").disabled=!K,k("quickSow").innerHTML=Ev+(K?"\u64AD\u79CD "+K+"\u7530":"\u64AD\u79CD")),En===2&&!_e.some(be=>be[0]===17&&be[4])&&(En=1);let fe=["","\u9009\u80E1\u841D\u535C\u70B9\u7A7A\u7530\uFF0C\u6216\u70B9\u8FD9\u91CC\u514D\u8D39\u64AD\u79CD",H?"\u70B9\u8FD9\u91CC\u6536\u552E \xB7 +"+H+" \u6587":"\u5E84\u7A3C\u5728\u957F \xB7 \u70B9\u8FD9\u91CC\u770B\u8FDB\u5EA6","\u6536\u6210\u53EF\u6362\u4E00\u76CF\u706F\u7B3C \xB7 \u53BB\u6311\u9009"][En];k("coach").hidden=!fe||or,fe!==pg&&(k("nextStep").textContent=fe,pg=fe)}if(l||or||Yt>=0||[10,11,12,17,22].includes(Q)||Li){k("markers").hidden=!0;return}k("markers").hidden=!1;let T=0,R=_e.length>28||_n>17,N=v?R?3:5:R?5:9,G=[];for(let O of qt.children){if(T>=N)break;let B=O.userData.index,H=_e[B],K=H[0];if(K!==17&&!fn[K]||!O.visible)continue;let fe=zo(H,S,!0,pn),be=K===17&&!fe;if(be&&(!En||T||En>1||xn.has(Q))||fe&&!fe.count||_n>37)continue;let[Pe,Fe]=Jl(O.position.x,O.position.y+(K===17?fe?.kind===29?1.7:fe?.kind===28?1.16:.78:K===21?1.54:K===43?.4:.89),O.position.z);if(Pe<30||Pe>o-30||Fe<75||Fe>a-(e.matches?122:175)||G.some(([vn,ci])=>ct(vn-Pe)<(R?90:e.matches?54:68)&&ct(ci-Fe)<(R?66:36)))continue;G.push([Pe,Fe]);let Ne=k("markers").children[T++];Ne||(Ne=document.createElement("button"),Ne.className="pin",Ne.onclick=()=>{let vn=+Ne.dataset.index;Ne.dataset.rev==Ai&&Dl(vn)},k("markers").append(Ne));let st=fe?.count>0,Vt=be?"\u64AD\u79CD":st?"\u6536\u53D6":Zi(fe.wait),sn=(fe?.kind??18)+"/"+Vt+"/"+R;Ne.dataset.stamp!==sn&&(Ne.dataset.stamp=sn,Ne.classList.toggle("ready",st||be),Ne.innerHTML=(!fe||st?ql(fe?.kind??18):"")+(st&&R?"":Vt),Ne.title=be?"\u514D\u8D39\u79CD\u80E1\u841D\u535C":fe.name+" \xB7 "+(st?"\u552E "+fe.count*fe.value+"\u6587":Vt)),Ne.dataset.index!==String(B)&&(Ne.dataset.index=B),+Ne.dataset.rev!==Ai&&(Ne.dataset.rev=Ai),Ne.style.left!==Math.round(Pe)+"px"&&(Ne.style.left=Math.round(Pe)+"px"),Ne.style.top!==Math.round(Fe)+"px"&&(Ne.style.top=Math.round(Fe)+"px")}for(;k("markers").children.length>T;)k("markers").lastChild.remove()}k("skip").onclick=()=>{En=0,k("coach").hidden=!0},k("nextStep").onclick=()=>{En===1?(mn(-1),Ed(Du().slice(0,1),18)):En===2?Kl().total?oa(Wl(),!0):lg():(En=0,fa("\u8425\u9020"),mn(7),Xl.get(7).scrollIntoView({block:"nearest",inline:"nearest"}))};function ep(){if(k("boot")){setTimeout(ep,400);return}if(!Ce||!Rl||Fn()-Rl<15e3)return;let{total:r,group:l,fields:u}=Kl();if(!r)return;let c=[...l.values()].filter(f=>fn[f.kind]&&f.count).map(f=>f.name+f.count+f.unit);ht("\u5F52\u56ED \xB7 "+[u?"\u6210\u719F\u7530"+u+"\u5757":"",...c,"\u53EF\u552E "+r+"\u6587"].filter(Boolean).join(" \xB7 ")),clearTimeout(Cl),Cl=setTimeout(()=>k("toast").style.display="none",5200)}function tp(){try{localStorage.setItem(ts+"-reminder",JSON.stringify(Date.now()))}catch{}k("saved").hidden=!0}k("dismiss").onclick=tp,k("backupKey").onclick=()=>{k("help").showModal(),k("saved").hidden=!0};function vg(){clearTimeout(Cl),k("toast").style.display="none",og(),En=Ld?1:0,Ld=!1,k("saved").hidden=!0;let r=ts;!En&&Date.now()-(Pn(ts+"-reminder")||0)>6048e5&&setTimeout(()=>{ts===r&&!En&&!nn.open&&!document.querySelector("dialog[open]")&&Q<0&&(tp(),k("saved").hidden=!1,setTimeout(()=>k("saved").hidden=!0,7800))},12e3),ep()}document.addEventListener("visibilitychange",()=>{document.hidden?Rl=Fn():ep()});let yg=Pn(Tr.mode)||Pn("xishan-mode-v121")||Pn("xishan-mode-v13")||Pn("xishan-mode-v12");if(y0(yg==="free"||!yg&&$f(uo)?"free":"farm"),vg(),!Pn("xishan-chosen-v122")&&!Pn("xishan-chosen-v121")&&!Pn("xishan-chosen-v13")&&!Pn("xishan-chosen-v12")){Uu(!0);let r=l=>{nn.querySelector(".closeBook").hidden&&l.preventDefault()};nn.addEventListener("cancel",r)}Zx({$:k,snapshot:mu,check:uo,mode:()=>Ce?"farm":"free",backup:tp,apply(r){cn(),mn(-1),En=0,sr=!1,Il(r,!0),k("help").close(),ht("\u5DF2\u8F7D\u5165\u5C71\u8C37 \xB7 \u53EF\u64A4\u9500")}})}M3().catch(i=>{throw k("bootText").textContent="\u5C71\u8C37\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5 WebGL 2 \u548C\u786C\u4EF6\u52A0\u901F",k("retry").hidden=!1,console.error(i),i});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
