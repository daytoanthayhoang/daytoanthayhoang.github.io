var si={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_c=0,Da=1,xc=2;var Us=1,yc=2,Ki=3,Mn=0,Ge=1,je=2,vi=0,ji=1,Na=2,Fa=3,Oa=4,vc=5;var Si=100,Sc=101,Mc=102,bc=103,wc=104,Ec=200,Tc=201,Ac=202,Rc=203,Ba=204,za=205,Cc=206,Uc=207,Lc=208,Pc=209,Ic=210,Dc=211,Nc=212,Fc=213,Oc=214,Ar=0,Rr=1,Cr=2,Vi=3,Ur=4,Lr=5,Pr=6,Ir=7,ka=0,Bc=1,zc=2,bn=0,Ga=1,Va=2,Ha=3,Wa=4,Xa=5,qa=6,Ya=7;var Za=300,Mi=301,Qi=302,oo=303,ao=304,Dr=1e3,_n=1001,Nr=1002,Ce=1003,kc=1004;var Ls=1005;var ke=1006,lo=1007;var kn=1008;var Qe=1009,$a=1010,Ja=1011,ts=1012,co=1013,dn=1014,fn=1015,pn=1016,ho=1017,uo=1018,bi=1020,Ka=35902,ja=35899,Qa=1021,tl=1022,mn=1023,On=1026,Gn=1027,el=1028,fo=1029,oi=1030,po=1031;var mo=1033,Ps=33776,Is=33777,Ds=33778,Ns=33779,go=35840,_o=35841,xo=35842,yo=35843,vo=36196,So=37492,Mo=37496,bo=37488,wo=37489,Fs=37490,Eo=37491,To=37808,Ao=37809,Ro=37810,Co=37811,Uo=37812,Lo=37813,Po=37814,Io=37815,Do=37816,No=37817,Fo=37818,Oo=37819,Bo=37820,zo=37821,ko=36492,Go=36494,Vo=36495,Ho=36283,Wo=36284,Os=36285,Xo=36286;var fs=2300,Fr=2301,Er=2302,Ra=2303,Ca=2400,Ua=2401,La=2402;var Gc=3200;var nl=0,Vc=1,Vn="",Le="srgb",ps="srgb-linear",ms="linear",he="srgb";var Tr=7680;var Hc=519,Wc=512,Xc=513,qc=514,il=515,Yc=516,Zc=517,sl=518,rl=519,$c=35044;var ol="300 es",sn=2e3,gs=2001;function lu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function _s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jc(){let i=_s("canvas");return i.style.display="block",i}var Wl={},Hi=null;function al(...i){let t="THREE."+i.shift();Hi?Hi("log",t,...i):console.log(t,...i)}function Kc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Kc(i);let t="THREE."+i.shift();if(Hi)Hi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Kc(i);let t="THREE."+i.shift();if(Hi)Hi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function us(...i){let t=i.join(" ");t in Wl||(Wl[t]=!0,Vt(...i))}function jc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qc={[Ar]:Ar,[Cr]:Pr,[Ur]:Ur,[Vi]:Lr,[Rr]:Rr,[Pr]:Cr,[Ir]:Ir,[Lr]:Vi},hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xl=1234567,ki=Math.PI/180,Wi=180/Math.PI;function es(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[i&255]+De[i>>8&255]+De[i>>16&255]+De[i>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function ll(i,t){return(i%t+t)%t}function hu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function uu(i,t,e){return i!==t?(e-i)/(t-i):0}function ds(i,t,e){return(1-e)*i+e*t}function du(i,t,e,n){return ds(i,t,1-Math.exp(-e*n))}function fu(i,t=1){return t-Math.abs(ll(i,t*2)-t)}function pu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function mu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _u(i,t){return i+Math.random()*(t-i)}function xu(i){return i*(.5-Math.random())}function yu(i){i!==void 0&&(Xl=i);let t=Xl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vu(i){return i*ki}function Su(i){return i*Wi}function Mu(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wu(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),h=o(e/2),l=r((t+n)/2),u=o((t+n)/2),m=r((t-n)/2),f=o((t-n)/2),c=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*u,h*m,h*f,a*l);break;case"YZY":i.set(h*f,a*u,h*m,a*l);break;case"ZXZ":i.set(h*m,h*f,a*u,a*l);break;case"XZX":i.set(a*u,h*_,h*c,a*l);break;case"YXY":i.set(h*c,a*u,h*_,a*l);break;case"ZYZ":i.set(h*_,h*c,a*u,a*l);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function th(i,t){if(t.constructor===Float32Array)return i;let e=hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function eh(i,t){if(t.constructor===Float32Array)return i;let e=hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ul={DEG2RAD:ki,RAD2DEG:Wi,generateUUID:es,clamp:te,euclideanModulo:ll,mapLinear:hu,inverseLerp:uu,lerp:ds,damp:du,pingpong:fu,smoothstep:pu,smootherstep:mu,randInt:gu,randFloat:_u,randFloatSpread:xu,seededRandom:yu,degToRad:vu,radToDeg:Su,isPowerOfTwo:Mu,ceilPowerOfTwo:bu,floorPowerOfTwo:cl,setQuaternionFromProperEuler:wu,normalize:eh,denormalize:th},Ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let h=n[s+0],l=n[s+1],u=n[s+2],m=n[s+3],f=r[o+0],c=r[o+1],_=r[o+2],v=r[o+3];if(m!==v||h!==f||l!==c||u!==_){let d=h*f+l*c+u*_+m*v;d<0&&(f=-f,c=-c,_=-_,v=-v,d=-d);let p=1-a;if(d<.9995){let M=Math.acos(d),A=Math.sin(M);p=Math.sin(p*M)/A,a=Math.sin(a*M)/A,h=h*p+f*a,l=l*p+c*a,u=u*p+_*a,m=m*p+v*a}else{h=h*p+f*a,l=l*p+c*a,u=u*p+_*a,m=m*p+v*a;let M=1/Math.sqrt(h*h+l*l+u*u+m*m);h*=M,l*=M,u*=M,m*=M}}t[e]=h,t[e+1]=l,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],h=n[s+1],l=n[s+2],u=n[s+3],m=r[o],f=r[o+1],c=r[o+2],_=r[o+3];return t[e]=a*_+u*m+h*c-l*f,t[e+1]=h*_+u*f+l*m-a*c,t[e+2]=l*_+u*c+a*f-h*m,t[e+3]=u*_-a*m-h*f-l*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,h=Math.sin,l=a(n/2),u=a(s/2),m=a(r/2),f=h(n/2),c=h(s/2),_=h(r/2);switch(o){case"XYZ":this._x=f*u*m+l*c*_,this._y=l*c*m-f*u*_,this._z=l*u*_+f*c*m,this._w=l*u*m-f*c*_;break;case"YXZ":this._x=f*u*m+l*c*_,this._y=l*c*m-f*u*_,this._z=l*u*_-f*c*m,this._w=l*u*m+f*c*_;break;case"ZXY":this._x=f*u*m-l*c*_,this._y=l*c*m+f*u*_,this._z=l*u*_+f*c*m,this._w=l*u*m-f*c*_;break;case"ZYX":this._x=f*u*m-l*c*_,this._y=l*c*m+f*u*_,this._z=l*u*_-f*c*m,this._w=l*u*m+f*c*_;break;case"YZX":this._x=f*u*m+l*c*_,this._y=l*c*m+f*u*_,this._z=l*u*_-f*c*m,this._w=l*u*m-f*c*_;break;case"XZY":this._x=f*u*m-l*c*_,this._y=l*c*m-f*u*_,this._z=l*u*_+f*c*m,this._w=l*u*m+f*c*_;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],h=e[9],l=e[2],u=e[6],m=e[10],f=n+a+m;if(f>0){let c=.5/Math.sqrt(f+1);this._w=.25/c,this._x=(u-h)*c,this._y=(r-l)*c,this._z=(o-s)*c}else if(n>a&&n>m){let c=2*Math.sqrt(1+n-a-m);this._w=(u-h)/c,this._x=.25*c,this._y=(s+o)/c,this._z=(r+l)/c}else if(a>m){let c=2*Math.sqrt(1+a-n-m);this._w=(r-l)/c,this._x=(s+o)/c,this._y=.25*c,this._z=(h+u)/c}else{let c=2*Math.sqrt(1+m-n-a);this._w=(o-s)/c,this._x=(r+l)/c,this._y=(h+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,h=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*h,this._y=s*u+o*h+r*a-n*l,this._z=r*u+o*l+n*h-s*a,this._w=o*u-n*a-s*h-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let h=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);h=Math.sin(h*l)/u,e=Math.sin(e*l)/u,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,h=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+h*l+o*m-a*u,this.y=n+h*u+a*l-r*m,this.z=s+h*m+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,h=e.z;return this.x=s*h-r*a,this.y=r*o-n*h,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new z,ql=new Ze,Xt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,h,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l)}set(t,e,n,s,r,o,a,h,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=h,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],h=n[6],l=n[1],u=n[4],m=n[7],f=n[2],c=n[5],_=n[8],v=s[0],d=s[3],p=s[6],M=s[1],A=s[4],E=s[7],C=s[2],R=s[5],x=s[8];return r[0]=o*v+a*M+h*C,r[3]=o*d+a*A+h*R,r[6]=o*p+a*E+h*x,r[1]=l*v+u*M+m*C,r[4]=l*d+u*A+m*R,r[7]=l*p+u*E+m*x,r[2]=f*v+c*M+_*C,r[5]=f*d+c*A+_*R,r[8]=f*p+c*E+_*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*h+s*r*l-s*o*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8],m=u*o-a*l,f=a*h-u*r,c=l*r-o*h,_=e*m+n*f+s*c;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=m*v,t[1]=(s*l-u*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(u*e-s*h)*v,t[5]=(s*r-a*e)*v,t[6]=c*v,t[7]=(n*h-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*o+l*a)+o+t,-s*l,s*h,-s*(-l*o+h*a)+a+e,0,0,1),this}scale(t,e){return us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(la.makeScale(t,e)),this}rotate(t){return us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(la.makeRotation(-t)),this}translate(t,e){return us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},la=new Xt,Yl=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eu(){let i={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===he&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===he&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?ms:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ps]:{primaries:t,whitePoint:n,transfer:ms,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:he,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var se=Eu();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ai,Or=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ai===void 0&&(Ai=_s("canvas")),Ai.width=t.width,Ai.height=t.height;let s=Ai.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ai}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tu=0,Xi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ca(s[o].image)):r.push(ca(s[o]))}else r=ca(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Or.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var Au=0,ha=new z,Ve=class i extends hn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_n,s=_n,r=ke,o=kn,a=mn,h=Qe,l=i.DEFAULT_ANISOTROPY,u=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=es(),this.name="",this.source=new Xi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=h,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ha).x}get height(){return this.source.getSize(ha).y}get depth(){return this.source.getSize(ha).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Za)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dr:t.x=t.x-Math.floor(t.x);break;case _n:t.x=t.x<0?0:1;break;case Nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dr:t.y=t.y-Math.floor(t.y);break;case _n:t.y=t.y<0?0:1;break;case Nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Za;Ve.DEFAULT_ANISOTROPY=1;var le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,l=h[0],u=h[4],m=h[8],f=h[1],c=h[5],_=h[9],v=h[2],d=h[6],p=h[10];if(Math.abs(u-f)<.01&&Math.abs(m-v)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(m+v)<.1&&Math.abs(_+d)<.1&&Math.abs(l+c+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,E=(c+1)/2,C=(p+1)/2,R=(u+f)/4,x=(m+v)/4,w=(_+d)/4;return A>E&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=R/n,r=x/n):E>C?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=R/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=w/r),this.set(n,s,r,e),this}let M=Math.sqrt((d-_)*(d-_)+(m-v)*(m-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(d-_)/M,this.y=(m-v)/M,this.z=(f-u)/M,this.w=Math.acos((l+c+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Br=class extends hn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ve({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends Br{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xs=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,h,l,u,m,f,c,_,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,h,l,u,m,f,c,_,v,d)}set(t,e,n,s,r,o,a,h,l,u,m,f,c,_,v,d){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=h,p[2]=l,p[6]=u,p[10]=m,p[14]=f,p[3]=c,p[7]=_,p[11]=v,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ri.setFromMatrixColumn(t,0).length(),r=1/Ri.setFromMatrixColumn(t,1).length(),o=1/Ri.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),h=Math.cos(s),l=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=o*u,c=o*m,_=a*u,v=a*m;e[0]=h*u,e[4]=-h*m,e[8]=l,e[1]=c+_*l,e[5]=f-v*l,e[9]=-a*h,e[2]=v-f*l,e[6]=_+c*l,e[10]=o*h}else if(t.order==="YXZ"){let f=h*u,c=h*m,_=l*u,v=l*m;e[0]=f+v*a,e[4]=_*a-c,e[8]=o*l,e[1]=o*m,e[5]=o*u,e[9]=-a,e[2]=c*a-_,e[6]=v+f*a,e[10]=o*h}else if(t.order==="ZXY"){let f=h*u,c=h*m,_=l*u,v=l*m;e[0]=f-v*a,e[4]=-o*m,e[8]=_+c*a,e[1]=c+_*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*l,e[6]=a,e[10]=o*h}else if(t.order==="ZYX"){let f=o*u,c=o*m,_=a*u,v=a*m;e[0]=h*u,e[4]=_*l-c,e[8]=f*l+v,e[1]=h*m,e[5]=v*l+f,e[9]=c*l-_,e[2]=-l,e[6]=a*h,e[10]=o*h}else if(t.order==="YZX"){let f=o*h,c=o*l,_=a*h,v=a*l;e[0]=h*u,e[4]=v-f*m,e[8]=_*m+c,e[1]=m,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=c*m+_,e[10]=f-v*m}else if(t.order==="XZY"){let f=o*h,c=o*l,_=a*h,v=a*l;e[0]=h*u,e[4]=-m,e[8]=l*u,e[1]=f*m+v,e[5]=o*u,e[9]=c*m-_,e[2]=_*m-c,e[6]=a*u,e[10]=v*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ru,t,Cu)}lookAt(t,e,n){let s=this.elements;return Xe.subVectors(t,e),Xe.lengthSq()===0&&(Xe.z=1),Xe.normalize(),Yn.crossVectors(n,Xe),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Xe.x+=1e-4:Xe.z+=1e-4,Xe.normalize(),Yn.crossVectors(n,Xe)),Yn.normalize(),tr.crossVectors(Xe,Yn),s[0]=Yn.x,s[4]=tr.x,s[8]=Xe.x,s[1]=Yn.y,s[5]=tr.y,s[9]=Xe.y,s[2]=Yn.z,s[6]=tr.z,s[10]=Xe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],h=n[8],l=n[12],u=n[1],m=n[5],f=n[9],c=n[13],_=n[2],v=n[6],d=n[10],p=n[14],M=n[3],A=n[7],E=n[11],C=n[15],R=s[0],x=s[4],w=s[8],k=s[12],D=s[1],B=s[5],V=s[9],tt=s[13],I=s[2],j=s[6],et=s[10],X=s[14],at=s[3],J=s[7],it=s[11],st=s[15];return r[0]=o*R+a*D+h*I+l*at,r[4]=o*x+a*B+h*j+l*J,r[8]=o*w+a*V+h*et+l*it,r[12]=o*k+a*tt+h*X+l*st,r[1]=u*R+m*D+f*I+c*at,r[5]=u*x+m*B+f*j+c*J,r[9]=u*w+m*V+f*et+c*it,r[13]=u*k+m*tt+f*X+c*st,r[2]=_*R+v*D+d*I+p*at,r[6]=_*x+v*B+d*j+p*J,r[10]=_*w+v*V+d*et+p*it,r[14]=_*k+v*tt+d*X+p*st,r[3]=M*R+A*D+E*I+C*at,r[7]=M*x+A*B+E*j+C*J,r[11]=M*w+A*V+E*et+C*it,r[15]=M*k+A*tt+E*X+C*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],h=t[9],l=t[13],u=t[2],m=t[6],f=t[10],c=t[14],_=t[3],v=t[7],d=t[11],p=t[15],M=h*c-l*f,A=a*c-l*m,E=a*f-h*m,C=o*c-l*u,R=o*f-h*u,x=o*m-a*u;return e*(v*M-d*A+p*E)-n*(_*M-d*C+p*R)+s*(_*A-v*C+p*x)-r*(_*E-v*R+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],h=t[2],l=t[6],u=t[10];return e*(o*u-a*l)-n*(r*u-a*h)+s*(r*l-o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],h=t[6],l=t[7],u=t[8],m=t[9],f=t[10],c=t[11],_=t[12],v=t[13],d=t[14],p=t[15],M=e*a-n*o,A=e*h-s*o,E=e*l-r*o,C=n*h-s*a,R=n*l-r*a,x=s*l-r*h,w=u*v-m*_,k=u*d-f*_,D=u*p-c*_,B=m*d-f*v,V=m*p-c*v,tt=f*p-c*d,I=M*tt-A*V+E*B+C*D-R*k+x*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/I;return t[0]=(a*tt-h*V+l*B)*j,t[1]=(s*V-n*tt-r*B)*j,t[2]=(v*x-d*R+p*C)*j,t[3]=(f*R-m*x-c*C)*j,t[4]=(h*D-o*tt-l*k)*j,t[5]=(e*tt-s*D+r*k)*j,t[6]=(d*E-_*x-p*A)*j,t[7]=(u*x-f*E+c*A)*j,t[8]=(o*V-a*D+l*w)*j,t[9]=(n*D-e*V-r*w)*j,t[10]=(_*R-v*E+p*M)*j,t[11]=(m*E-u*R-c*M)*j,t[12]=(a*k-o*B-h*w)*j,t[13]=(e*B-n*k+s*w)*j,t[14]=(v*A-_*C-d*M)*j,t[15]=(u*C-m*A+f*M)*j,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,h=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*h,l*h+s*a,0,l*a+s*h,u*a+n,u*h-s*o,0,l*h-s*a,u*h+s*o,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,h=e._w,l=r+r,u=o+o,m=a+a,f=r*l,c=r*u,_=r*m,v=o*u,d=o*m,p=a*m,M=h*l,A=h*u,E=h*m,C=n.x,R=n.y,x=n.z;return s[0]=(1-(v+p))*C,s[1]=(c+E)*C,s[2]=(_-A)*C,s[3]=0,s[4]=(c-E)*R,s[5]=(1-(f+p))*R,s[6]=(d+M)*R,s[7]=0,s[8]=(_+A)*x,s[9]=(d-M)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ri.set(s[0],s[1],s[2]).length(),a=Ri.set(s[4],s[5],s[6]).length(),h=Ri.set(s[8],s[9],s[10]).length();r<0&&(o=-o),an.copy(this);let l=1/o,u=1/a,m=1/h;return an.elements[0]*=l,an.elements[1]*=l,an.elements[2]*=l,an.elements[4]*=u,an.elements[5]*=u,an.elements[6]*=u,an.elements[8]*=m,an.elements[9]*=m,an.elements[10]*=m,e.setFromRotationMatrix(an),n.x=o,n.y=a,n.z=h,this}makePerspective(t,e,n,s,r,o,a=sn,h=!1){let l=this.elements,u=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),c=(n+s)/(n-s),_,v;if(h)_=r/(o-r),v=o*r/(o-r);else if(a===sn)_=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===gs)_=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=m,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=sn,h=!1){let l=this.elements,u=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),c=-(n+s)/(n-s),_,v;if(h)_=1/(o-r),v=o/(o-r);else if(a===sn)_=-2/(o-r),v=-(o+r)/(o-r);else if(a===gs)_=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=m,l[9]=0,l[13]=c,l[2]=0,l[6]=0,l[10]=_,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ri=new z,an=new ue,Ru=new z(0,0,0),Cu=new z(1,1,1),Yn=new z,tr=new z,Xe=new z,$l=new ue,Jl=new Ze,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],h=s[1],l=s[5],u=s[9],m=s[2],f=s[6],c=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,c),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,c),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,c),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,c),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,c));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,c),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $l.makeRotationFromQuaternion(t),this.setFromRotationMatrix($l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Uu=0,Kl=new z,Ci=new Ze,Un=new ue,er=new z,os=new z,Lu=new z,Pu=new Ze,jl=new z(1,0,0),Ql=new z(0,1,0),tc=new z(0,0,1),ec={type:"added"},Iu={type:"removed"},Ui={type:"childadded",child:null},ua={type:"childremoved",child:null},He=class i extends hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new jn,n=new Ze,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Xt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(Ql,t)}rotateZ(t){return this.rotateOnAxis(tc,t)}translateOnAxis(t,e){return Kl.copy(t).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(Ql,t)}translateZ(t){return this.translateOnAxis(tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?er.copy(t):er.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(os,er,this.up):Un.lookAt(er,os,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(Un),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ec),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Iu),ua.child=t,this.dispatchEvent(ua),ua.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ec),Ui.child=t,this.dispatchEvent(Ui),Ui.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(os,Pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,h){return a[h.uuid]===void 0&&(a[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let h=a.shapes;if(Array.isArray(h))for(let l=0,u=h.length;l<u;l++){let m=h[l];r(t.shapes,m)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let h=0,l=this.material.length;h<l;h++)a.push(r(t.materials,this.material[h]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let h=this.animations[a];s.animations.push(r(t.animations,h))}}if(e){let a=o(t.geometries),h=o(t.materials),l=o(t.textures),u=o(t.images),m=o(t.shapes),f=o(t.skeletons),c=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),c.length>0&&(n.animations=c),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let h=[];for(let l in a){let u=a[l];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new z(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},Du={type:"move"},qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),p=this._getHandJoint(l,v);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}let u=l.joints["index-finger-tip"],m=l.joints["thumb-tip"],f=u.position.distanceTo(m.position),c=.02,_=.005;l.inputState.pinching&&f>c+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=c-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Du)))}return a!==null&&(a.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},nr={h:0,s:0,l:0};function da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=ll(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=da(o,r,t+1/3),this.g=da(o,r,t),this.b=da(o,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=nh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return se.workingToColorSpace(Ne.copy(this),t),Math.round(te(Ne.r*255,0,255))*65536+Math.round(te(Ne.g*255,0,255))*256+Math.round(te(Ne.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(Ne.copy(this),e);let n=Ne.r,s=Ne.g,r=Ne.b,o=Math.max(n,s,r),a=Math.min(n,s,r),h,l,u=(a+o)/2;if(a===o)h=0,l=0;else{let m=o-a;switch(l=u<=.5?m/(o+a):m/(2-o-a),o){case n:h=(s-r)/m+(s<r?6:0);break;case s:h=(r-n)/m+2;break;case r:h=(n-s)/m+4;break}h/=6}return t.h=h,t.s=l,t.l=u,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(Ne.copy(this),e),t.r=Ne.r,t.g=Ne.g,t.b=Ne.b,t}getStyle(t=Le){se.workingToColorSpace(Ne.copy(this),t);let e=Ne.r,n=Ne.g,s=Ne.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(nr);let n=ds(Zn.h,nr.h,e),s=ds(Zn.s,nr.s,e),r=ds(Zn.l,nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ne=new qt;qt.NAMES=nh;var vs=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ln=new z,Ln=new z,fa=new z,Pn=new z,Li=new z,Pi=new z,nc=new z,pa=new z,ma=new z,ga=new z,_a=new le,xa=new le,ya=new le,Nn=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ln.subVectors(t,e),s.cross(ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ln.subVectors(s,e),Ln.subVectors(n,e),fa.subVectors(t,e);let o=ln.dot(ln),a=ln.dot(Ln),h=ln.dot(fa),l=Ln.dot(Ln),u=Ln.dot(fa),m=o*l-a*a;if(m===0)return r.set(0,0,0),null;let f=1/m,c=(l*h-a*u)*f,_=(o*u-a*h)*f;return r.set(1-c-_,_,c)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,s,r,o,a,h){return this.getBarycoord(t,e,n,s,Pn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Pn.x),h.addScaledVector(o,Pn.y),h.addScaledVector(a,Pn.z),h)}static getInterpolatedAttribute(t,e,n,s,r,o){return _a.setScalar(0),xa.setScalar(0),ya.setScalar(0),_a.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,n),ya.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_a,r.x),o.addScaledVector(xa,r.y),o.addScaledVector(ya,r.z),o}static isFrontFacing(t,e,n,s){return ln.subVectors(n,e),Ln.subVectors(t,e),ln.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),ln.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Li.subVectors(s,n),Pi.subVectors(r,n),pa.subVectors(t,n);let h=Li.dot(pa),l=Pi.dot(pa);if(h<=0&&l<=0)return e.copy(n);ma.subVectors(t,s);let u=Li.dot(ma),m=Pi.dot(ma);if(u>=0&&m<=u)return e.copy(s);let f=h*m-u*l;if(f<=0&&h>=0&&u<=0&&h-u>0)return o=h/(h-u),e.copy(n).addScaledVector(Li,o);ga.subVectors(t,r);let c=Li.dot(ga),_=Pi.dot(ga);if(_>=0&&c<=_)return e.copy(r);let v=c*l-h*_;if(v<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Pi,a);let d=u*_-c*m;if(d<=0&&m-u>=0&&c-_>=0)return nc.subVectors(r,s),a=(m-u)/(m-u+(c-_)),e.copy(s).addScaledVector(nc,a);let p=1/(d+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(Li,o).addScaledVector(Pi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(as),sr.subVectors(this.max,as),Ii.subVectors(t.a,as),Di.subVectors(t.b,as),Ni.subVectors(t.c,as),$n.subVectors(Di,Ii),Jn.subVectors(Ni,Di),ui.subVectors(Ii,Ni);let e=[0,-$n.z,$n.y,0,-Jn.z,Jn.y,0,-ui.z,ui.y,$n.z,0,-$n.x,Jn.z,0,-Jn.x,ui.z,0,-ui.x,-$n.y,$n.x,0,-Jn.y,Jn.x,0,-ui.y,ui.x,0];return!va(e,Ii,Di,Ni,sr)||(e=[1,0,0,0,1,0,0,0,1],!va(e,Ii,Di,Ni,sr))?!1:(rr.crossVectors($n,Jn),e=[rr.x,rr.y,rr.z],va(e,Ii,Di,Ni,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},In=[new z,new z,new z,new z,new z,new z,new z,new z],cn=new z,ir=new un,Ii=new z,Di=new z,Ni=new z,$n=new z,Jn=new z,ui=new z,as=new z,sr=new z,rr=new z,di=new z;function va(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);let a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),h=t.dot(di),l=e.dot(di),u=n.dot(di);if(Math.max(-Math.max(h,l,u),Math.min(h,l,u))>a)return!1}return!0}var be=new z,or=new Ht,Nu=0,yn=class extends hn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$c,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=t!==void 0?hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):th(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):eh(t,this.array)}};var Ss=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ms=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ze=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fu=new un,ls=new z,Sa=new z,mi=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);let e=ls.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ls,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(Sa)),this.expandByPoint(ls.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ou=0,nn=new ue,Ma=new He,Fi=new z,qe=new un,cs=new un,Re=new z,vn=class i extends hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lu(t)?Ms:Ss)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Ma.lookAt(t),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fi).negate(),this.translate(Fi.x,Fi.y,Fi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qe.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Re.addVectors(qe.min,cs.min),qe.expandByPoint(Re),Re.addVectors(qe.max,cs.max),qe.expandByPoint(Re)):(qe.expandByPoint(cs.min),qe.expandByPoint(cs.max))}qe.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Re.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Re));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],h=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Re.fromBufferAttribute(a,l),h&&(Fi.fromBufferAttribute(t,l),Re.add(Fi)),s=Math.max(s,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],h=[],l=new Uint8Array(n.count);for(let k=0;k<n.count;k++)a[k]=new z,h[k]=new z;let u=new z,m=new z,f=new z,c=new Ht,_=new Ht,v=new Ht,d=new z,p=new z;function M(k,D,B){l[k]=l[D]=l[B]=1,u.fromBufferAttribute(n,k),m.fromBufferAttribute(n,D),f.fromBufferAttribute(n,B),c.fromBufferAttribute(r,k),_.fromBufferAttribute(r,D),v.fromBufferAttribute(r,B),m.sub(u),f.sub(u),_.sub(c),v.sub(c);let V=1/(_.x*v.y-v.x*_.y);isFinite(V)&&(d.copy(m).multiplyScalar(v.y).addScaledVector(f,-_.y).multiplyScalar(V),p.copy(f).multiplyScalar(_.x).addScaledVector(m,-v.x).multiplyScalar(V),a[k].add(d),a[D].add(d),a[B].add(d),h[k].add(p),h[D].add(p),h[B].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let k=0,D=A.length;k<D;++k){let B=A[k],V=B.start,tt=B.count;for(let I=V,j=V+tt;I<j;I+=3)M(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let E=new z,C=new z,R=new z,x=new z;function w(k){R.fromBufferAttribute(s,k),x.copy(R);let D=a[k];E.copy(D),E.sub(R.multiplyScalar(R.dot(D))).normalize(),C.crossVectors(x,D);let V=C.dot(h[k])<0?-1:1;o.setXYZW(k,E.x,E.y,E.z,V)}for(let k=0,D=n.count;k<D;++k)l[k]&&w(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,c=n.count;f<c;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,h=new z,l=new z,u=new z,m=new z;if(t)for(let f=0,c=t.count;f<c;f+=3){let _=t.getX(f+0),v=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,d),u.subVectors(o,r),m.subVectors(s,r),u.cross(m),a.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),l.fromBufferAttribute(n,d),a.add(u),h.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,h.x,h.y,h.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let f=0,c=e.count;f<c;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),m.subVectors(s,r),u.cross(m),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(a,h){let l=a.array,u=a.itemSize,m=a.normalized,f=new l.constructor(h.length*u),c=0,_=0;for(let v=0,d=h.length;v<d;v++){a.isInterleavedBufferAttribute?c=h[v]*a.data.stride+a.offset:c=h[v]*u;for(let p=0;p<u;p++)f[_++]=l[c++]}return new yn(f,u,m)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let h=s[a],l=t(h,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let h=[],l=r[a];for(let u=0,m=l.length;u<m;u++){let f=l[u],c=t(f,n);h.push(c)}e.morphAttributes[a]=h}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,h=o.length;a<h;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let l=n[h];t.data.attributes[h]=l.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],u=[];for(let m=0,f=l.length;m<f;m++){let c=l[m];u.push(c.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],m=r[l];for(let f=0,c=m.length;f<c;f++)u.push(m[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let m=o[l];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ba=new z,Bu=new z,zu=new Xt,Ye=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ba.subVectors(n,e).cross(Bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ba),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zu.getNormalMatrix(t),s=this.coplanarPoint(ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ku=0,Qn=class extends hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=es(),this.name="",this.type="Material",this.blending=ji,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=za,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let h=r[a];delete h.metadata,o.push(h)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ye().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Dn=new z,wa=new z,ar=new z,lr=new z,gi=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wa.copy(t).add(e).multiplyScalar(.5),ar.copy(e).sub(t).normalize(),lr.copy(this.origin).sub(wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ar),a=lr.dot(this.direction),h=-lr.dot(ar),l=lr.lengthSq(),u=Math.abs(1-o*o),m,f,c,_;if(u>0)if(m=o*h-a,f=o*a-h,_=r*u,m>=0)if(f>=-_)if(f<=_){let v=1/u;m*=v,f*=v,c=m*(m+o*f+2*a)+f*(o*m+f+2*h)+l}else f=r,m=Math.max(0,-(o*f+a)),c=-m*m+f*(f+2*h)+l;else f=-r,m=Math.max(0,-(o*f+a)),c=-m*m+f*(f+2*h)+l;else f<=-_?(m=Math.max(0,-(-o*r+a)),f=m>0?-r:Math.min(Math.max(-r,-h),r),c=-m*m+f*(f+2*h)+l):f<=_?(m=0,f=Math.min(Math.max(-r,-h),r),c=f*(f+2*h)+l):(m=Math.max(0,-(o*r+a)),f=m>0?r:Math.min(Math.max(-r,-h),r),c=-m*m+f*(f+2*h)+l);else f=o>0?-r:r,m=Math.max(0,-(o*f+a)),c=-m*m+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(wa).addScaledVector(ar,f),c}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,h=n+o;return h<0?null:a<0?this.at(h,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,h,l=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-f.z)*m,h=(t.max.z-f.z)*m):(a=(t.max.z-f.z)*m,h=(t.min.z-f.z)*m),n>h||a>s)||((a>n||n!==n)&&(n=a),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,h=a.x,l=a.y,u=a.z,m=t.x-o.x,f=t.y-o.y,c=t.z-o.z,_=e.x-o.x,v=e.y-o.y,d=e.z-o.z,p=n.x-o.x,M=n.y-o.y,A=n.z-o.z,E=Math.abs(h),C=Math.abs(l),R=Math.abs(u),x,w,k,D,B,V,tt,I,j,et,X,at;if(E>=C&&E>=R?(k=h,V=m,j=_,at=p,h>=0?(x=l,w=u,D=f,B=c,tt=v,I=d,et=M,X=A):(x=u,w=l,D=c,B=f,tt=d,I=v,et=A,X=M)):C>=R?(k=l,V=f,j=v,at=M,l>=0?(x=u,w=h,D=c,B=m,tt=d,I=_,et=A,X=p):(x=h,w=u,D=m,B=c,tt=_,I=d,et=p,X=A)):(k=u,V=c,j=d,at=A,u>=0?(x=h,w=l,D=m,B=f,tt=_,I=v,et=p,X=M):(x=l,w=h,D=f,B=m,tt=v,I=_,et=M,X=p)),k===0)return null;let J=x/k,it=w/k,st=1/k,bt=D-J*V,Et=B-it*V,nt=tt-J*j,ct=I-it*j,St=et-J*at,Dt=X-it*at,yt=St*ct-Dt*nt,Wt=bt*Dt-Et*St,pe=nt*Et-ct*bt;if(s){if(yt<0||Wt<0||pe<0)return null}else if((yt<0||Wt<0||pe<0)&&(yt>0||Wt>0||pe>0))return null;let zt=yt+Wt+pe;if(zt===0)return null;let Zt=st*(yt*V+Wt*j+pe*at);return(zt>0?Zt<0:Zt>0)?null:this.at(Zt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_i=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ic=new ue,fi=new gi,cr=new mi,sc=new z,hr=new z,ur=new z,dr=new z,Ea=new z,fr=new z,rc=new z,pr=new z,Je=class extends He{constructor(t=new vn,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){fr.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let u=a[h],m=r[h];u!==0&&(Ea.fromBufferAttribute(m,t),o?fr.addScaledVector(Ea,u):fr.addScaledVector(Ea.sub(e),u))}e.add(fr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(cr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(cr,sc)===null||fi.origin.distanceToSquared(sc)>(t.far-t.near)**2))&&(ic.copy(r).invert(),fi.copy(t.ray).applyMatrix4(ic),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,h=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,f=r.groups,c=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){let d=f[_],p=o[d.materialIndex],M=Math.max(d.start,c.start),A=Math.min(a.count,Math.min(d.start+d.count,c.start+c.count));for(let E=M,C=A;E<C;E+=3){let R=a.getX(E),x=a.getX(E+1),w=a.getX(E+2);s=mr(this,p,t,n,l,u,m,R,x,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,c.start),v=Math.min(a.count,c.start+c.count);for(let d=_,p=v;d<p;d+=3){let M=a.getX(d),A=a.getX(d+1),E=a.getX(d+2);s=mr(this,o,t,n,l,u,m,M,A,E),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){let d=f[_],p=o[d.materialIndex],M=Math.max(d.start,c.start),A=Math.min(h.count,Math.min(d.start+d.count,c.start+c.count));for(let E=M,C=A;E<C;E+=3){let R=E,x=E+1,w=E+2;s=mr(this,p,t,n,l,u,m,R,x,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,c.start),v=Math.min(h.count,c.start+c.count);for(let d=_,p=v;d<p;d+=3){let M=d,A=d+1,E=d+2;s=mr(this,o,t,n,l,u,m,M,A,E),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Gu(i,t,e,n,s,r,o,a){let h;if(t.side===Ge?h=n.intersectTriangle(o,r,s,!0,a):h=n.intersectTriangle(s,r,o,t.side===Mn,a),h===null)return null;pr.copy(a),pr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(pr);return l<e.near||l>e.far?null:{distance:l,point:pr.clone(),object:i}}function mr(i,t,e,n,s,r,o,a,h,l){i.getVertexPosition(a,hr),i.getVertexPosition(h,ur),i.getVertexPosition(l,dr);let u=Gu(i,t,e,n,hr,ur,dr,rc);if(u){let m=new z;Nn.getBarycoord(rc,hr,ur,dr,m),s&&(u.uv=Nn.getInterpolatedAttribute(s,a,h,l,m,new Ht)),r&&(u.uv1=Nn.getInterpolatedAttribute(r,a,h,l,m,new Ht)),o&&(u.normal=Nn.getInterpolatedAttribute(o,a,h,l,m,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:h,c:l,normal:new z,materialIndex:0};Nn.getNormal(hr,ur,dr,f.normal),u.face=f,u.barycoord=m}return u}var kr=class extends Ve{constructor(t=null,e=1,n=1,s,r,o,a,h,l=Ce,u=Ce,m,f){super(null,o,a,h,l,u,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=new mi,Vu=new Ht(.5,.5),gr=new z,Bn=class{constructor(t=new Ye,e=new Ye,n=new Ye,s=new Ye,r=new Ye,o=new Ye){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=sn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],h=r[2],l=r[3],u=r[4],m=r[5],f=r[6],c=r[7],_=r[8],v=r[9],d=r[10],p=r[11],M=r[12],A=r[13],E=r[14],C=r[15];if(s[0].setComponents(l-o,c-u,p-_,C-M).normalize(),s[1].setComponents(l+o,c+u,p+_,C+M).normalize(),s[2].setComponents(l+a,c+m,p+v,C+A).normalize(),s[3].setComponents(l-a,c-m,p-v,C-A).normalize(),n)s[4].setComponents(h,f,d,E).normalize(),s[5].setComponents(l-h,c-f,p-d,C-E).normalize();else if(s[4].setComponents(l-h,c-f,p-d,C-E).normalize(),e===sn)s[5].setComponents(l+h,c+f,p+d,C+E).normalize();else if(e===gs)s[5].setComponents(h,f,d,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){pi.center.set(0,0,0);let e=Vu.distanceTo(t.center);return pi.radius=.7071067811865476+e,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(gr.x=s.normal.x>0?t.max.x:t.min.x,gr.y=s.normal.y>0?t.max.y:t.min.y,gr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oc=new ue,Gr=class i{constructor(){this.coordinateSystem=sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];oc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bn),n[s].setFromProjectionMatrix(oc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yi=class extends Qn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vr=new z,Hr=new z,ac=new ue,hs=new gi,_r=new mi,Ta=new z,lc=new z,Wr=class extends He{constructor(t=new vn,e=new Yi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vr.fromBufferAttribute(e,s-1),Hr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vr.distanceTo(Hr);t.setAttribute("lineDistance",new ze(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,t.ray.intersectsSphere(_r)===!1)return;ac.copy(s).invert(),hs.copy(t.ray).applyMatrix4(ac);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let c=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let v=c,d=_-1;v<d;v+=l){let p=u.getX(v),M=u.getX(v+1),A=xr(this,t,hs,h,p,M,v);A&&e.push(A)}if(this.isLineLoop){let v=u.getX(_-1),d=u.getX(c),p=xr(this,t,hs,h,v,d,_-1);p&&e.push(p)}}else{let c=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let v=c,d=_-1;v<d;v+=l){let p=xr(this,t,hs,h,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=xr(this,t,hs,h,_-1,c,_-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xr(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Vr.fromBufferAttribute(a,s),Hr.fromBufferAttribute(a,r),e.distanceSqToSegment(Vr,Hr,Ta,lc)>n)return;Ta.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ta);if(!(l<t.near||l>t.far))return{distance:l,point:lc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var cc=new z,hc=new z,bs=class extends Wr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cc.fromBufferAttribute(e,s),hc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cc.distanceTo(hc);t.setAttribute("lineDistance",new ze(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ws=class extends Ve{constructor(t=[],e=Mi,n,s,r,o,a,h,l,u){super(t,e,n,s,r,o,a,h,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var zn=class extends Ve{constructor(t,e,n=dn,s,r,o,a=Ce,h=Ce,l,u=On,m=1){if(u!==On&&u!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,o,a,h,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Es=class extends zn{constructor(t,e=dn,n=Mi,s,r,o=Ce,a=Ce,h,l=On){let u={width:t,height:t,depth:1},m=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,h,l),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ts=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ti=class i extends vn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let h=[],l=[],u=[],m=[],f=0,c=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(m,2));function _(v,d,p,M,A,E,C,R,x,w,k){let D=E/x,B=C/w,V=E/2,tt=C/2,I=R/2,j=x+1,et=w+1,X=0,at=0,J=new z;for(let it=0;it<et;it++){let st=it*B-tt;for(let bt=0;bt<j;bt++){let Et=bt*D-V;J[v]=Et*M,J[d]=st*A,J[p]=I,l.push(J.x,J.y,J.z),J[v]=0,J[d]=0,J[p]=R>0?1:-1,u.push(J.x,J.y,J.z),m.push(bt/x),m.push(1-it/w),X+=1}}for(let it=0;it<w;it++)for(let st=0;st<x;st++){let bt=f+st+j*it,Et=f+st+j*(it+1),nt=f+(st+1)+j*(it+1),ct=f+(st+1)+j*it;h.push(bt,Et,ct),h.push(Et,nt,ct),at+=6}a.addGroup(c,at,k),c+=at,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var yr=new z,vr=new z,Aa=new z,Sr=new Nn,As=class extends vn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ki*e),o=t.getIndex(),a=t.getAttribute("position"),h=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],m=new Array(3),f=new Map,c=[];for(let _=0;_<h;_+=3){o?(l[0]=o.getX(_),l[1]=o.getX(_+1),l[2]=o.getX(_+2)):(l[0]=_,l[1]=_+1,l[2]=_+2);let{a:v,b:d,c:p}=Sr;if(v.fromBufferAttribute(a,l[0]),d.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Sr.getNormal(Aa),m[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,m[1]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,m[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(m[0]===m[1]||m[1]===m[2]||m[2]===m[0]))for(let M=0;M<3;M++){let A=(M+1)%3,E=m[M],C=m[A],R=Sr[u[M]],x=Sr[u[A]],w=`${E}_${C}`,k=`${C}_${E}`,D=f.get(k);D?(Aa.dot(D.normal)<=r&&(c.push(R.x,R.y,R.z),c.push(x.x,x.y,x.z)),f.set(k,null)):f.has(w)||f.set(w,{index0:l[M],index1:l[A],normal:Aa.clone()})}}for(let _ of f.values())if(_){let{index0:v,index1:d}=_;yr.fromBufferAttribute(a,v),vr.fromBufferAttribute(a,d),c.push(yr.x,yr.y,yr.z),c.push(vr.x,vr.y,vr.z)}this.setAttribute("position",new ze(c,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var xi=class i extends vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),h=Math.floor(s),l=a+1,u=h+1,m=t/a,f=e/h,c=[],_=[],v=[],d=[];for(let p=0;p<u;p++){let M=p*f-o;for(let A=0;A<l;A++){let E=A*m-r;_.push(E,-M,0),v.push(0,0,1),d.push(A/a),d.push(1-p/h)}}for(let p=0;p<h;p++)for(let M=0;M<a;M++){let A=M+l*p,E=M+l*(p+1),C=M+1+l*(p+1),R=M+1+l*p;c.push(A,E,R),c.push(E,C,R)}this.setIndex(c),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function wi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(uc(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(uc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Fe(i){let t={};for(let e=0;e<i.length;e++){let n=wi(i[e]);for(let s in n)t[s]=n[s]}return t}function uc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var ih={clone:wi,merge:Fe},Wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wu,this.fragmentShader=Xu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wi(t.uniforms),this.uniformsGroups=Hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new le().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xr=class extends Sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qr=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yr=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Oi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Mr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ei=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Zr=class extends ei{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ca,endingEnd:Ca}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],h=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ua:r=t,a=2*e-n;break;case La:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Ua:o=t,h=2*n-e;break;case La:o=1,h=n+s[1]-s[0];break;default:o=t-1,h=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(h-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,u=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,c=this._weightNext,_=(n-e)/(s-e),v=_*_,d=v*_,p=-f*d+2*f*v-f*_,M=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*_+1,A=(-1-c)*d+(1.5+c)*v+.5*_,E=c*d-c*v;for(let C=0;C!==a;++C)r[C]=p*o[u+C]+M*o[l+C]+A*o[h+C]+E*o[m+C];return r}},$r=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,u=(n-e)/(s-e),m=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*m+o[h+f]*u;return r}},Jr=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Kr=class extends ei{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=t*a,l=h-a,u=this.inTangents,m=this.outTangents;if(!u||!m){let _=(n-e)/(s-e),v=1-_;for(let d=0;d!==a;++d)r[d]=o[l+d]*v+o[h+d]*_;return r}let f=a*2,c=t-1;for(let _=0;_!==a;++_){let v=o[l+_],d=o[h+_],p=c*f+_*2,M=m[p],A=m[p+1],E=t*f+_*2,C=u[E],R=u[E+1],x=Yu(n,e,M,C,s);r[_]=sh(x,v,A,R,d)}return r}};function sh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Yu(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=sh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let h=qu(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-a/h))}return r}var Ke=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oi(e,this.TimeBufferType),this.values=Oi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oi(t.times,Array),values:Oi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Mr(t.settings)&&(n.settings={inTangents:Oi(t.settings.inTangents,Array),outTangents:Oi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $r(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Zr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Kr(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case fs:e=this.InterpolantFactoryMethodDiscrete;break;case Fr:e=this.InterpolantFactoryMethodLinear;break;case Er:e=this.InterpolantFactoryMethodSmooth;break;case Ra:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fs;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Er;case this.InterpolantFactoryMethodBezier:return Ra}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Mr(this.settings)&&(dc(this.settings.inTangents,t),dc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Mr(this.settings)&&(fc(this.settings.inTangents,t),fc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let h=n[a];if(typeof h=="number"&&isNaN(h)){$t("KeyframeTrack: Time is not a valid number.",this,a,h),t=!1;break}if(o!==null&&o>h){$t("KeyframeTrack: Out of order keys.",this,a,h,o),t=!1;break}o=h}if(s!==void 0&&cu(s))for(let a=0,h=s.length;a!==h;++a){let l=s[a];if(isNaN(l)){$t("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Er,r=t.length-1,o=1;for(let a=1;a<r;++a){let h=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)h=!0;else{let m=a*n,f=m-n,c=m+n;for(let _=0;_!==n;++_){let v=e[m+_];if(v!==e[f+_]||v!==e[c+_]){h=!0;break}}}if(h){if(a!==o){t[o]=t[a];let m=a*n,f=o*n;for(let c=0;c!==n;++c)e[f+c]=e[m+c]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,h=o*n,l=0;l!==n;++l)e[h+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Mr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ke.prototype.ValueTypeName="";Ke.prototype.TimeBufferType=Float32Array;Ke.prototype.ValueBufferType=Float32Array;Ke.prototype.DefaultInterpolation=Fr;var ni=class extends Ke{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=fs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};jr.prototype.ValueTypeName="color";var Qr=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};Qr.prototype.ValueTypeName="number";var to=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,h=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ze.slerpFlat(r,0,o,l-a,o,l,h);return r}},Rs=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new to(this.times,this.values,this.getValueSize(),t)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Ke{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=fs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends Ke{constructor(t,e,n,s){super(t,e,n,s)}};eo.prototype.ValueTypeName="vector";var no=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,m){return l.push(u,m),this},this.removeHandler=function(u){let m=l.indexOf(u);return m!==-1&&l.splice(m,2),this},this.getHandler=function(u){for(let m=0,f=l.length;m<f;m+=2){let c=l[m],_=l[m+1];if(c.global&&(c.lastIndex=0),c.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rh=new no,io=class{constructor(t){this.manager=t!==void 0?t:rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};io.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=new z,wr=new Ze,gn=new z,yi=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(br,wr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,wr,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(br,wr,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(br,wr,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Kn=new z,pc=new Ht,mc=new Ht,Be=class extends yi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ki*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(ki*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,pc,mc),e.subVectors(mc,pc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ki*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let h=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/h,e-=o.offsetY*n/l,s*=o.width/h,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var so=class extends yi{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,h=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Bi=-90,zi=1,Zi=class extends He{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Bi,zi,t,e);s.layers=this.layers,this.add(s);let r=new Be(Bi,zi,t,e);r.layers=this.layers,this.add(r);let o=new Be(Bi,zi,t,e);o.layers=this.layers,this.add(o);let a=new Be(Bi,zi,t,e);a.layers=this.layers,this.add(a);let h=new Be(Bi,zi,t,e);h.layers=this.layers,this.add(h);let l=new Be(Bi,zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,h]=e;for(let l of e)this.remove(l);if(t===sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,h,l,u]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),c=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(m,f,c),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ro=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fl="\\[\\]\\.:\\/",Zu=new RegExp("["+fl+"]","g"),pl="[^"+fl+"]",$u="[^"+fl.replace("\\.","")+"]",Ju=/((?:WC+[\/:])*)/.source.replace("WC",pl),Ku=/(WCOD+)?/.source.replace("WCOD",$u),ju=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pl),Qu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pl),td=new RegExp("^"+Ju+Ku+ju+Qu+"$"),ed=["material","materials","bones","map"],Pa=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zu,"")}static parseTrackName(t){let e=td.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ed.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let h=n(a.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(h=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Pa;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f0=new Float32Array(1);var $i=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(te(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ia=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},gc=new Ht,Ji=class{constructor(t=new Ht(1/0,1/0),e=new Ht(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=gc.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gc).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}};var Cs=class extends hn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ml(i,t,e,n){let s=nd(n);switch(e){case Qa:return i*t;case el:return i*t/s.components*s.byteLength;case fo:return i*t/s.components*s.byteLength;case oi:return i*t*2/s.components*s.byteLength;case po:return i*t*2/s.components*s.byteLength;case tl:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case mo:return i*t*4/s.components*s.byteLength;case Ps:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ds:case Ns:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:case yo:return Math.max(i,16)*Math.max(t,8)/4;case go:case xo:return Math.max(i,8)*Math.max(t,8)/2;case vo:case So:case bo:case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case Fs:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ko:case Go:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Os:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nd(i){switch(i){case Qe:case $a:return{byteLength:1,components:1};case ts:case Ja:case pn:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case dn:case co:case fn:return{byteLength:4,components:1};case Ka:case ja:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ah(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sd(i){let t=new WeakMap;function e(a,h){let l=a.array,u=a.usage,m=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,u),a.onUploadCallback();let c;if(l instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)c=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?c=i.HALF_FLOAT:c=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)c=i.SHORT;else if(l instanceof Uint32Array)c=i.UNSIGNED_INT;else if(l instanceof Int32Array)c=i.INT;else if(l instanceof Int8Array)c=i.BYTE;else if(l instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:c,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,h,l){let u=h.array,m=h.updateRanges;if(i.bindBuffer(l,a),m.length===0)i.bufferSubData(l,0,u);else{m.sort((c,_)=>c.start-_.start);let f=0;for(let c=1;c<m.length;c++){let _=m[f],v=m[c];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,m[f]=v)}m.length=f+1;for(let c=0,_=m.length;c<_;c++){let v=m[c];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let h=t.get(a);h&&(i.deleteBuffer(h.buffer),t.delete(a))}function o(a,h){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,h));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,h),l.version=a.version}}return{get:s,remove:r,update:o}}var rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,od=`#ifdef USE_ALPHAHASH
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
#endif`,ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ud=`#ifdef USE_AOMAP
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
#endif`,dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fd=`#ifdef USE_BATCHING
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
#endif`,pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xd=`#ifdef USE_IRIDESCENCE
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
#endif`,yd=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ed=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Td=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ad=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rd=`#define PI 3.141592653589793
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
} // validated`,Cd=`vec3 transformedNormal = objectNormal;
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
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xd=`#ifdef USE_GRADIENTMAP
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
}`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ef=`PhysicalMaterial material;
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
#endif`,nf=`uniform sampler2D dfgLUT;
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
}`,sf=`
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
#endif`,rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,af=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,df=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mf=`#if defined( USE_POINTS_UV )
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
#endif`,gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yf=`#if defined( USE_MORPHCOLORS )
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
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,Mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rf=`#ifdef USE_NORMALMAP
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
#endif`,Cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Df=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ff=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wf=`float getShadowMask() {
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
}`,Xf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zf=`#ifdef USE_SKINNING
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
#endif`,$f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,op=`uniform sampler2D t2D;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform float backgroundBlurriness;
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`#include <common>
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
}`,dp=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,pp=`#define DISTANCE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`uniform float scale;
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
}`,xp=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,vp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,Ep=`#define NORMAL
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
}`,Tp=`#define NORMAL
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
}`,Ap=`#define PHONG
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
}`,Rp=`#define PHONG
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
}`,Cp=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Lp=`#define TOON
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
}`,Pp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,Fp=`uniform vec3 color;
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
}`,Op=`uniform float rotation;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:rd,alphahash_pars_fragment:od,alphamap_fragment:ad,alphamap_pars_fragment:ld,alphatest_fragment:cd,alphatest_pars_fragment:hd,aomap_fragment:ud,aomap_pars_fragment:dd,batching_pars_vertex:fd,batching_vertex:pd,begin_vertex:md,beginnormal_vertex:gd,bsdfs:_d,iridescence_fragment:xd,bumpmap_pars_fragment:yd,clipping_planes_fragment:vd,clipping_planes_pars_fragment:Sd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:bd,color_fragment:wd,color_pars_fragment:Ed,color_pars_vertex:Td,color_vertex:Ad,common:Rd,defaultnormal_vertex:Cd,displacementmap_pars_vertex:Ud,displacementmap_vertex:Ld,emissivemap_fragment:Pd,emissivemap_pars_fragment:Id,colorspace_fragment:Dd,colorspace_pars_fragment:Nd,envmap_fragment:Fd,envmap_common_pars_fragment:Od,envmap_pars_fragment:Bd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Jd,envmap_vertex:kd,fog_vertex:Gd,fog_pars_vertex:Vd,fog_fragment:Hd,fog_pars_fragment:Wd,gradientmap_pars_fragment:Xd,lightmap_pars_fragment:qd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Zd,lights_pars_begin:$d,lights_toon_fragment:Kd,lights_toon_pars_fragment:jd,lights_phong_fragment:Qd,lights_phong_pars_fragment:tf,lights_physical_fragment:ef,lights_physical_pars_fragment:nf,lights_fragment_begin:sf,lights_fragment_maps:rf,lights_fragment_end:of,lightprobes_pars_fragment:af,logdepthbuf_fragment:lf,logdepthbuf_pars_fragment:cf,logdepthbuf_pars_vertex:hf,logdepthbuf_vertex:uf,map_fragment:df,map_pars_fragment:ff,map_particle_fragment:pf,map_particle_pars_fragment:mf,metalnessmap_fragment:gf,metalnessmap_pars_fragment:_f,morphinstance_vertex:xf,morphcolor_vertex:yf,morphnormal_vertex:vf,morphtarget_pars_vertex:Sf,morphtarget_vertex:Mf,normal_fragment_begin:bf,normal_fragment_maps:wf,normal_pars_fragment:Ef,normal_pars_vertex:Tf,normal_vertex:Af,normalmap_pars_fragment:Rf,clearcoat_normal_fragment_begin:Cf,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Pf,opaque_fragment:If,packing:Df,premultiplied_alpha_fragment:Nf,project_vertex:Ff,dithering_fragment:Of,dithering_pars_fragment:Bf,roughnessmap_fragment:zf,roughnessmap_pars_fragment:kf,shadowmap_pars_fragment:Gf,shadowmap_pars_vertex:Vf,shadowmap_vertex:Hf,shadowmask_pars_fragment:Wf,skinbase_vertex:Xf,skinning_pars_vertex:qf,skinning_vertex:Yf,skinnormal_vertex:Zf,specularmap_fragment:$f,specularmap_pars_fragment:Jf,tonemapping_fragment:Kf,tonemapping_pars_fragment:jf,transmission_fragment:Qf,transmission_pars_fragment:tp,uv_pars_fragment:ep,uv_pars_vertex:np,uv_vertex:ip,worldpos_vertex:sp,background_vert:rp,background_frag:op,backgroundCube_vert:ap,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:up,depth_frag:dp,distance_vert:fp,distance_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:_p,linedashed_frag:xp,meshbasic_vert:yp,meshbasic_frag:vp,meshlambert_vert:Sp,meshlambert_frag:Mp,meshmatcap_vert:bp,meshmatcap_frag:wp,meshnormal_vert:Ep,meshnormal_frag:Tp,meshphong_vert:Ap,meshphong_frag:Rp,meshphysical_vert:Cp,meshphysical_frag:Up,meshtoon_vert:Lp,meshtoon_frag:Pp,points_vert:Ip,points_frag:Dp,shadow_vert:Np,shadow_frag:Fp,sprite_vert:Op,sprite_frag:Bp},wt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},En={basic:{uniforms:Fe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Fe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Fe([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Fe([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Fe([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Fe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Fe([wt.points,wt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Fe([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Fe([wt.common,wt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Fe([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Fe([wt.sprite,wt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Fe([wt.common,wt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Fe([wt.lights,wt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};En.physical={uniforms:Fe([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var qo={r:0,b:0,g:0},zp=new ue,Rh=new Xt;Rh.set(-1,0,0,0,1,0,0,0,1);function kp(i,t,e,n,s,r){let o=new qt(0),a=s===!0?0:1,h,l,u=null,m=0,f=null;function c(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){let E=M.backgroundBlurriness>0;A=t.get(A,E)}return A}function _(M){let A=!1,E=c(M);E===null?d(o,a):E&&E.isColor&&(d(E,1),A=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(M,A){let E=c(A);E&&E.isCubeTexture?(l===void 0&&(l=new Je(new ti(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:wi(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,R,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(A.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Rh),l.material.toneMapped=se.getTransfer(E.colorSpace)!==he,(u!==E||m!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,m=E.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(h===void 0&&(h=new Je(new xi(2,2),new Sn({name:"BackgroundMaterial",uniforms:wi(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=E,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=se.getTransfer(E.colorSpace)!==he,E.matrixAutoUpdate===!0&&E.updateMatrix(),h.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||m!==E.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,m=E.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function d(M,A){M.getRGB(qo,dl(i)),e.buffers.color.setClear(qo.r,qo.g,qo.b,A,r)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,A=1){o.set(M),a=A,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,d(o,a)},render:_,addToRenderList:v,dispose:p}}function Gp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(B,V,tt,I,j){let et=!1,X=m(B,I,tt,V);r!==X&&(r=X,l(r.object)),et=c(B,I,tt,j),et&&_(B,I,tt,j),j!==null&&t.update(j,i.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,E(B,V,tt,I),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function h(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function m(B,V,tt,I){let j=I.wireframe===!0,et=n[V.id];et===void 0&&(et={},n[V.id]=et);let X=B.isInstancedMesh===!0?B.id:0,at=et[X];at===void 0&&(at={},et[X]=at);let J=at[tt.id];J===void 0&&(J={},at[tt.id]=J);let it=J[j];return it===void 0&&(it=f(h()),J[j]=it),it}function f(B){let V=[],tt=[],I=[];for(let j=0;j<e;j++)V[j]=0,tt[j]=0,I[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:tt,attributeDivisors:I,object:B,attributes:{},index:null}}function c(B,V,tt,I){let j=r.attributes,et=V.attributes,X=0,at=tt.getAttributes();for(let J in at)if(at[J].location>=0){let st=j[J],bt=et[J];if(bt===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(bt=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(bt=B.instanceColor)),st===void 0||st.attribute!==bt||bt&&st.data!==bt.data)return!0;X++}return r.attributesNum!==X||r.index!==I}function _(B,V,tt,I){let j={},et=V.attributes,X=0,at=tt.getAttributes();for(let J in at)if(at[J].location>=0){let st=et[J];st===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(st=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(st=B.instanceColor));let bt={};bt.attribute=st,st&&st.data&&(bt.data=st.data),j[J]=bt,X++}r.attributes=j,r.attributesNum=X,r.index=I}function v(){let B=r.newAttributes;for(let V=0,tt=B.length;V<tt;V++)B[V]=0}function d(B){p(B,0)}function p(B,V){let tt=r.newAttributes,I=r.enabledAttributes,j=r.attributeDivisors;tt[B]=1,I[B]===0&&(i.enableVertexAttribArray(B),I[B]=1),j[B]!==V&&(i.vertexAttribDivisor(B,V),j[B]=V)}function M(){let B=r.newAttributes,V=r.enabledAttributes;for(let tt=0,I=V.length;tt<I;tt++)V[tt]!==B[tt]&&(i.disableVertexAttribArray(tt),V[tt]=0)}function A(B,V,tt,I,j,et,X){X===!0?i.vertexAttribIPointer(B,V,tt,j,et):i.vertexAttribPointer(B,V,tt,I,j,et)}function E(B,V,tt,I){v();let j=I.attributes,et=tt.getAttributes(),X=V.defaultAttributeValues;for(let at in et){let J=et[at];if(J.location>=0){let it=j[at];if(it===void 0&&(at==="instanceMatrix"&&B.instanceMatrix&&(it=B.instanceMatrix),at==="instanceColor"&&B.instanceColor&&(it=B.instanceColor)),it!==void 0){let st=it.normalized,bt=it.itemSize,Et=t.get(it);if(Et===void 0)continue;let nt=Et.buffer,ct=Et.type,St=Et.bytesPerElement,Dt=ct===i.INT||ct===i.UNSIGNED_INT||it.gpuType===co;if(it.isInterleavedBufferAttribute){let yt=it.data,Wt=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,pe=it.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let zt=0;zt<J.locationSize;zt++)p(J.location+zt,yt.meshPerAttribute);B.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let zt=0;zt<J.locationSize;zt++)d(J.location+zt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let zt=0;zt<J.locationSize;zt++)A(J.location+zt,bt/J.locationSize,ct,st,Wt*St,(pe+bt/J.locationSize*zt)*St,Dt)}else{if(it.isInstancedBufferAttribute){for(let yt=0;yt<J.locationSize;yt++)p(J.location+yt,it.meshPerAttribute);B.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let yt=0;yt<J.locationSize;yt++)d(J.location+yt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let yt=0;yt<J.locationSize;yt++)A(J.location+yt,bt/J.locationSize,ct,st,bt*St,bt/J.locationSize*yt*St,Dt)}}else if(X!==void 0){let st=X[at];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(J.location,st);break;case 3:i.vertexAttrib3fv(J.location,st);break;case 4:i.vertexAttrib4fv(J.location,st);break;default:i.vertexAttrib1fv(J.location,st)}}}}M()}function C(){k();for(let B in n){let V=n[B];for(let tt in V){let I=V[tt];for(let j in I){let et=I[j];for(let X in et)u(et[X].object),delete et[X];delete I[j]}}delete n[B]}}function R(B){if(n[B.id]===void 0)return;let V=n[B.id];for(let tt in V){let I=V[tt];for(let j in I){let et=I[j];for(let X in et)u(et[X].object),delete et[X];delete I[j]}}delete n[B.id]}function x(B){for(let V in n){let tt=n[V];for(let I in tt){let j=tt[I];if(j[B.id]===void 0)continue;let et=j[B.id];for(let X in et)u(et[X].object),delete et[X];delete j[B.id]}}}function w(B){for(let V in n){let tt=n[V],I=B.isInstancedMesh===!0?B.id:0,j=tt[I];if(j!==void 0){for(let et in j){let X=j[et];for(let at in X)u(X[at].object),delete X[at];delete j[et]}delete tt[I],Object.keys(tt).length===0&&delete n[V]}}}function k(){D(),o=!0,r!==s&&(r=s,l(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:k,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:M}}function Vp(i,t,e){let n;function s(h){n=h}function r(h,l){i.drawArrays(n,h,l),e.update(l,n,1)}function o(h,l,u){u!==0&&(i.drawArraysInstanced(n,h,l,u),e.update(l,n,u))}function a(h,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,u);let f=0;for(let c=0;c<u;c++)f+=l[c];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==mn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let w=x===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Qe&&x!==fn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=h(l);u!==l&&(Vt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let c=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:c,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:E,maxSamples:C,samples:R}}function Wp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ye,a=new Xt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let c=m.length!==0||f||n!==0||s;return s=f,n=m.length,c},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=u(m,f,0)},this.setState=function(m,f,c){let _=m.clippingPlanes,v=m.clipIntersection,d=m.clipShadows,p=i.get(m);if(!s||_===null||_.length===0||r&&!d)r?u(null):l();else{let M=r?0:n,A=M*4,E=p.clippingState||null;h.value=E,E=u(_,f,A,c);for(let C=0;C!==A;++C)E[C]=e[C];p.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,f,c,_){let v=m!==null?m.length:0,d=null;if(v!==0){if(d=h.value,_!==!0||d===null){let p=c+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<p)&&(d=new Float32Array(p));for(let A=0,E=c;A!==v;++A,E+=4)o.copy(m[A]).applyMatrix4(M,a),o.normal.toArray(d,E),d[E+3]=o.constant}h.value=d,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var ks=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ws(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:vi});r.uniforms.tEquirect.value=e;let o=new Je(s,r),a=e.minFilter;return e.minFilter===kn&&(e.minFilter=ke),new Zi(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oh=256,Xp=3,qp=20,Ch=256,Uh=16,Yp=3,Zp=new z,$p=new qt,Zo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zi(1,10,null),this._boxMesh=new Je(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zp}=r,h=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let m=h.autoClear,f=h.autoClearColor,c=h.autoClearDepth,_=h.autoClearStencil,v=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,v===null&&(t.background=h.getClearColor($p));let d=new Zi(n,s,u);return d.position.copy(a),d.update(h,t),h.autoClear=m,h.autoClearColor=f,h.autoClearDepth=c,h.autoClearStencil=_,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(oh,cl(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===Qi?this._setSize(t.image.length===0?oh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ah(t,!1,!1),n=Math.log2(t)-Xp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ah(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Mi||t.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lh()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jp(),this._integrationMaterial=Kp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Yp)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let h=a>0?Math.log2(e)+.5*Math.log2(6/(Ch*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=h,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function ah(i,t,e){return new ks(i,{minFilter:kn,generateMipmaps:t,type:pn,colorSpace:ps,depthBuffer:e})}function Gs(i,t,e){return new Sn({name:i,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:e,side:Ge,blending:vi,depthTest:!1,depthWrite:!1})}function Jp(){return Gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ch}u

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
	`)}function Kp(){return Gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uh}},`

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
	`)}function jp(){return Gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qp}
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
	`)}function lh(){return Gs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ch(){return Gs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Qp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,c=!1){return f==null?null:c?o(f):r(f)}function r(f){if(f&&f.isTexture){let c=f.mapping;if(c===oo||c===ao)if(t.has(f)){let _=t.get(f).texture;return a(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let v=new ks(_.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",l),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let c=f.mapping,_=c===oo||c===ao,v=c===Mi||c===Qi;if(_||v){let d=e.get(f),p=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Zo(i)),d=_?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let M=f.image;return _&&M&&M.height>0||v&&M&&h(M)?(n===null&&(n=new Zo(i)),d=_?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",u),d.texture):null}}}return f}function a(f,c){return c===oo?f.mapping=Mi:c===ao&&(f.mapping=Qi),f}function h(f){let c=0,_=6;for(let v=0;v<_;v++)f[v]!==void 0&&c++;return c===_}function l(f){let c=f.target;c.removeEventListener("dispose",l);let _=t.get(c);_!==void 0&&(t.delete(c),_.dispose())}function u(f){let c=f.target;c.removeEventListener("dispose",u);let _=e.get(c);_!==void 0&&(e.delete(c),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function tm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&us("WebGLRenderer: "+n+" extension not supported."),s}}}function em(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function a(_){h(_.target)}function h(_){_.index!==null&&t.remove(_.index);for(let d in _.attributes)t.remove(_.attributes[d]);_.removeEventListener("dispose",a),delete s[_.id],o.unregister(_);let v=r.get(_);v&&(t.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function l(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(_){let v=_.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function m(_){let v=_.index,d=_.attributes.position,p=0;if(d===void 0)return;let M=v!==null?v.array.length:d.array.length/3-1,A=d.count>=65535?Ms:Ss,E=new A(Math.ceil(M/3)*6,1),C=E.array;if(v!==null){let x=v.array;p=v.version;for(let w=0,k=0;w<M;w+=3){let D=x[w+0],B=x[w+1],V=x[w+2];C[k++]=D,C[k++]=B,C[k++]=B,C[k++]=V,C[k++]=V,C[k++]=D}}else{p=d.version;for(let x=0,w=0;x<M;x+=3){let k=x+0,D=x+1,B=x+2;C[w++]=k,C[w++]=D,C[w++]=D,C[w++]=B,C[w++]=B,C[w++]=k}}E.version=p;let R=r.get(_);R&&t.remove(R),r.set(_,E)}function f(_){let v=r.get(_);if(v){let d=_.index;d!==null&&v.version<d.version&&m(_)}else m(_);return r.get(_)}function c(){for(let _ in s){let v=s[_].deref();v!==void 0&&h(v)}}return{get:l,update:u,getWireframeAttribute:f,dispose:c}}function nm(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function h(m,f){i.drawElements(n,f,r,m*o),e.update(f,n,1)}function l(m,f,c){c!==0&&(i.drawElementsInstanced(n,f,r,m*o,c),e.update(f,n,c))}function u(m,f,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,c);let v=0;for(let d=0;d<c;d++)v+=f[d];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=h,this.renderInstances=l,this.renderMultiDraw=u}function im(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sm(i,t,e){let n=new WeakMap,s=new le;function r(o,a,h){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==m){let k=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",k)};f!==void 0&&f.texture.dispose();let c=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],A=0;c===!0&&(A=1),_===!0&&(A=2),v===!0&&(A=3);let E=a.attributes.position.count*A,C=1;E>t.maxTextureSize&&(C=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let R=new Float32Array(E*C*4*m),x=new xs(R,E,C,m);x.type=fn,x.needsUpdate=!0;let w=A*4;for(let D=0;D<m;D++){let B=d[D],V=p[D],tt=M[D],I=E*C*4*D;for(let j=0;j<B.count;j++){let et=j*w;c===!0&&(s.fromBufferAttribute(B,j),R[I+et+0]=s.x,R[I+et+1]=s.y,R[I+et+2]=s.z,R[I+et+3]=0),_===!0&&(s.fromBufferAttribute(V,j),R[I+et+4]=s.x,R[I+et+5]=s.y,R[I+et+6]=s.z,R[I+et+7]=0),v===!0&&(s.fromBufferAttribute(tt,j),R[I+et+8]=s.x,R[I+et+9]=s.y,R[I+et+10]=s.z,R[I+et+11]=tt.itemSize===4?s.w:1)}}f={count:m,texture:x,size:new Ht(E,C)},n.set(a,f),a.addEventListener("dispose",k)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let c=0;for(let v=0;v<l.length;v++)c+=l[v];let _=a.morphTargetsRelative?1:1-c;h.getUniforms().setValue(i,"morphTargetBaseInfluence",_),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rm(i,t,e,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,m=l.geometry,f=t.get(l,m);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",h)===!1&&l.addEventListener("dispose",h),r.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let c=l.skeleton;r.get(c)!==u&&(c.update(),r.set(c,u))}return f}function a(){r=new WeakMap}function h(l){let u=l.target;u.removeEventListener("dispose",h),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var om={[Ga]:"LINEAR_TONE_MAPPING",[Va]:"REINHARD_TONE_MAPPING",[Ha]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[qa]:"AGX_TONE_MAPPING",[Ya]:"NEUTRAL_TONE_MAPPING",[Xa]:"CUSTOM_TONE_MAPPING"};function am(i,t,e,n,s,r){let o=new $e(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,h=null,l=null,u=new vn;u.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ze([0,2,0,0,2,0],2));let m=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Je(u,m),c=new so(-1,1,1,-1,0,1),_=null,v=null,d=!1,p,M=null,A=[],E=!1;this.setSize=function(C,R){o.setSize(C,R),a!==null&&a.setSize(C,R),h!==null&&h.setSize(C,R);for(let x=0;x<A.length;x++){let w=A[x];w.setSize&&w.setSize(C,R)}},this.setEffects=function(C){A=C,E=A.length>0&&A[0].isRenderPass===!0;let R=o.width,x=o.height;A.length>0&&a===null&&(a=new $e(R,x,{type:pn,depthBuffer:!1,stencilBuffer:!1}),h=new $e(R,x,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&A.some(k=>k.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&l===null&&(l=new zn(R,x),r===!0&&(l.format=Gn,l.type=bi)),o.dispose(),o.depthTexture=w?l:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let k=0;k<A.length;k++){let D=A[k];D.setSize&&D.setSize(R,x),w&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(C,R){if(d||C.toneMapping===bn&&A.length===0)return!1;if(M=R,R!==null){let x=R.width,w=R.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return E===!1&&C.setRenderTarget(o),p=C.toneMapping,C.toneMapping=bn,!0},this.hasRenderPass=function(){return E},this.end=function(C,R){C.toneMapping=p,d=!0;let x=o,w=a;for(let k=0;k<A.length;k++){let D=A[k];D.enabled!==!1&&(D.render(C,w,x,R),D.needsSwap!==!1&&(x=w,w=w===a?h:a))}if(_!==C.outputColorSpace||v!==C.toneMapping){_=C.outputColorSpace,v=C.toneMapping,m.defines={},se.getTransfer(_)===he&&(m.defines.SRGB_TRANSFER="");let k=om[v];k&&(m.defines[k]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(M),C.render(f,c),M=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),h!==null&&h.dispose(),u.dispose(),m.dispose()}}var Lh=new Ve,Ph=new zn(1,1),Ih=new Es(1),Dh=new xs,Nh=new zr,Fh=new ws,hh=[],uh=[],dh=new Float32Array(16),fh=new Float32Array(9),ph=new Float32Array(4);function is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=hh[s];if(r===void 0&&(r=new Float32Array(s),hh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function we(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ee(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jo(i,t){let e=uh[t];e===void 0&&(e=new Int32Array(t),uh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2fv(this.addr,t),Ee(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;i.uniform3fv(this.addr,t),Ee(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4fv(this.addr,t),Ee(e,t)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;ph.set(n),i.uniformMatrix2fv(this.addr,!1,ph),Ee(e,n)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;fh.set(n),i.uniformMatrix3fv(this.addr,!1,fh),Ee(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(we(e,n))return;dh.set(n),i.uniformMatrix4fv(this.addr,!1,dh),Ee(e,n)}}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2iv(this.addr,t),Ee(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3iv(this.addr,t),Ee(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4iv(this.addr,t),Ee(e,t)}}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;i.uniform2uiv(this.addr,t),Ee(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;i.uniform3uiv(this.addr,t),Ee(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;i.uniform4uiv(this.addr,t),Ee(e,t)}}function Ko(i){return i.version===0&&(i.compareFunction=rl,i.needsUpdate=!0),i}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ko(Ph):r=Lh,e.setTexture2D(t||r,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Nh,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ko(Ih):r=Fh,e.setTextureCube(t||r,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Dh,s)}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return ym;case 36294:return vm;case 36295:return Sm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){let e=is(t,this.size,2);i.uniform2fv(this.addr,e)}function Um(i,t){let e=is(t,this.size,3);i.uniform3fv(this.addr,e)}function Lm(i,t){let e=is(t,this.size,4);i.uniform4fv(this.addr,e)}function Pm(i,t){let e=is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Im(i,t){let e=is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dm(i,t){let e=is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nm(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function km(i,t){i.uniform2uiv(this.addr,t)}function Gm(i,t){i.uniform3uiv(this.addr,t)}function Vm(i,t){i.uniform4uiv(this.addr,t)}function Hm(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ko(Ph):o=Lh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Wm(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Nh,r[o])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ko(Ih):o=Fh;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qm(i,t,e){let n=this.cache,s=t.length,r=Jo(e,s);we(n,r)||(i.uniform1iv(this.addr,r),Ee(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Dh,r[o])}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Um;case 35666:return Lm;case 35674:return Pm;case 35675:return Im;case 35676:return Dm;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Gm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},vl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gl=/(\w+)(\])?(\[|\.)?/g;function mh(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){let n=i.name,s=n.length;for(gl.lastIndex=0;;){let r=gl.exec(n),o=gl.lastIndex,a=r[1],h=r[2]==="]",l=r[3];if(h&&(a=a|0),l===void 0||l==="["&&o+2===s){mh(e,l===void 0?new xl(a,i,t):new yl(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new vl(a),mh(e,m)),e=m}}}var ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),h=t.getUniformLocation(e,a.name);Zm(a,h,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],h=n[a.id];h.needsUpdate!==!1&&a.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function gh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $m=37297,Jm=0;function Km(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var _h=new Xt;function jm(i){se._getMatrix(_h,se.workingColorSpace,i);let t=`mat3( ${_h.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case ms:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Km(i.getShaderSource(t),a)}else return r}function Qm(i,t){let e=jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tg={[Ga]:"Linear",[Va]:"Reinhard",[Ha]:"Cineon",[Wa]:"ACESFilmic",[qa]:"AgX",[Ya]:"Neutral",[Xa]:"Custom"};function eg(i,t){let e=tg[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new z;function ng(){se.getLuminanceCoefficients(Yo);let i=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zs).join(`
`)}function sg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function rg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function zs(i){return i!==""}function yh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(i){return i.replace(og,ag)}function ag(i,t){let e=Qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sl(e)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(i){return i.replace(lg,cg)}function cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var hg={[Us]:"SHADOWMAP_TYPE_PCF",[Ki]:"SHADOWMAP_TYPE_VSM"};function ug(i){return hg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dg={[Qi]:"ENVMAP_MODE_REFRACTION"};function fg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pg={[ka]:"ENVMAP_BLENDING_MULTIPLY",[Bc]:"ENVMAP_BLENDING_MIX",[zc]:"ENVMAP_BLENDING_ADD"};function mg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":pg[i.combine]||"ENVMAP_BLENDING_NONE"}function gg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,h=ug(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fg(e),m=mg(e),f=ig(e),c=sg(r),_=s.createProgram(),v,d,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c].filter(zs).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c].filter(zs).join(`
`),d.length>0&&(d+=`
`)):(v=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zs).join(`
`),d=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,c,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?Qt.tonemapping_pars_fragment:"",e.toneMapping!==bn?eg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(zs).join(`
`)),o=Sl(o),o=yh(o,e),o=vh(o,e),a=Sl(a),a=yh(a,e),a=vh(a,e),o=Sh(o),a=Sh(a),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let M=p+v+o,A=p+d+a,E=gh(s,s.VERTEX_SHADER,M),C=gh(s,s.FRAGMENT_SHADER,A);s.attachShader(_,E),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(D){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(E)||"",tt=s.getShaderInfoLog(C)||"",I=B.trim(),j=V.trim(),et=tt.trim(),X=!0,at=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,C);else{let J=xh(s,E,"vertex"),it=xh(s,C,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+I+`
`+J+`
`+it)}else I!==""?Vt("WebGLProgram: Program Info Log:",I):(j===""||et==="")&&(at=!1);at&&(D.diagnostics={runnable:X,programLog:I,vertexShader:{log:j,prefix:v},fragmentShader:{log:et,prefix:d}})}s.deleteShader(E),s.deleteShader(C),x=new ns(s,_),w=rg(s,_)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(_,$m)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=C,this}var _g=0,Ml=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bl(t),e.set(t,n)),n}},bl=class{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}};function xg(i){return i===oi||i===Fs||i===Os}function yg(i,t,e,n,s,r){let o=new ys,a=new Ml,h=new Set,l=[],u=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function c(x){return h.add(x),x===0?"uv":`uv${x}`}function _(x,w,k,D,B,V){let tt=D.fog,I=B.geometry,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,et=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||j,et),at=f[x.type],J=n.precision;x.precision!==null&&(J=n.getMaxPrecision(x.precision),J!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let it=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,st=it!==void 0?it.length:0,bt=0;I.morphAttributes.position!==void 0&&(bt=1),I.morphAttributes.normal!==void 0&&(bt=2),I.morphAttributes.color!==void 0&&(bt=3);let Et,nt,ct,St;if(at){let xt=En[at];Et=xt.vertexShader,nt=xt.fragmentShader}else{Et=x.vertexShader,nt=x.fragmentShader;let xt=a.getVertexShaderStage(x),ee=a.getFragmentShaderStage(x);a.update(x,xt,ee),ct=xt.id,St=ee.id}let Dt=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Wt=B.isInstancedMesh===!0,pe=B.isBatchedMesh===!0,zt=!!x.map,Zt=!!x.matcap,re=!!X,Jt=re&&X.isPMREMTexture===!0,me=!!x.aoMap,_e=!!x.lightMap,ve=!!x.bumpMap&&x.wireframe===!1,q=!!x.normalMap,rt=!!x.displacementMap,ft=!!x.emissiveMap,mt=!!x.metalnessMap,ht=!!x.roughnessMap,Ot=x.anisotropy>0,U=x.clearcoat>0,kt=x.diffuseRoughness>0,Bt=x.dispersion>0,Rt=x.retroreflectivity>0,lt=x.iridescence>0,Ut=x.sheen>0,gt=x.transmission>0,At=Ot&&!!x.anisotropyMap,S=U&&!!x.clearcoatMap,g=U&&!!x.clearcoatNormalMap,N=U&&!!x.clearcoatRoughnessMap,Q=kt&&!!x.diffuseRoughnessMap,Y=lt&&!!x.iridescenceMap,b=lt&&!!x.iridescenceThicknessMap,P=Ut&&!!x.sheenColorMap,L=Ut&&!!x.sheenRoughnessMap,O=!!x.specularMap,Z=!!x.specularColorMap,T=!!x.specularIntensityMap,$=gt&&!!x.transmissionMap,H=gt&&!!x.thicknessMap,dt=!!x.gradientMap,ut=!!x.alphaMap,_t=x.alphaTest>0,Nt=!!x.alphaHash,Kt=!!x.extensions,ot=bn;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ot=i.toneMapping);let Ct=Jt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Gt={shaderID:at,shaderType:x.type,shaderName:x.name,vertexShader:Et,fragmentShader:nt,defines:x.defines,customVertexShaderID:ct,customFragmentShaderID:St,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:pe,batchingColor:pe&&B._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&B.instanceColor!==null,instancingMorph:Wt&&B.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:Zt,envMap:re,envMapMode:re&&X.mapping,envMapPMREM:Jt,envMapMaxLod:Jt?Ct.length-1:null,envMapSize:Jt?Ct[0].width:null,aoMap:me,lightMap:_e,bumpMap:ve,normalMap:q,displacementMap:rt,emissiveMap:ft,normalMapObjectSpace:q&&x.normalMapType===Vc,normalMapTangentSpace:q&&x.normalMapType===nl,packedNormalMap:q&&x.normalMapType===nl&&xg(x.normalMap.format),metalnessMap:mt,roughnessMap:ht,anisotropy:Ot,anisotropyMap:At,clearcoat:U,clearcoatMap:S,clearcoatNormalMap:g,clearcoatRoughnessMap:N,diffuseRoughness:kt,diffuseRoughnessMap:Q,dispersion:Bt,retroreflection:Rt,iridescence:lt,iridescenceMap:Y,iridescenceThicknessMap:b,sheen:Ut,sheenColorMap:P,sheenRoughnessMap:L,specularMap:O,specularColorMap:Z,specularIntensityMap:T,transmission:gt,transmissionMap:$,thicknessMap:H,gradientMap:dt,opaque:x.transparent===!1&&x.blending===ji&&x.alphaToCoverage===!1,alphaMap:ut,alphaTest:_t,alphaHash:Nt,combine:x.combine,mapUv:zt&&c(x.map.channel),aoMapUv:me&&c(x.aoMap.channel),lightMapUv:_e&&c(x.lightMap.channel),bumpMapUv:ve&&c(x.bumpMap.channel),normalMapUv:q&&c(x.normalMap.channel),displacementMapUv:rt&&c(x.displacementMap.channel),emissiveMapUv:ft&&c(x.emissiveMap.channel),metalnessMapUv:mt&&c(x.metalnessMap.channel),roughnessMapUv:ht&&c(x.roughnessMap.channel),anisotropyMapUv:At&&c(x.anisotropyMap.channel),clearcoatMapUv:S&&c(x.clearcoatMap.channel),clearcoatNormalMapUv:g&&c(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&c(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&c(x.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&c(x.iridescenceMap.channel),iridescenceThicknessMapUv:b&&c(x.iridescenceThicknessMap.channel),sheenColorMapUv:P&&c(x.sheenColorMap.channel),sheenRoughnessMapUv:L&&c(x.sheenRoughnessMap.channel),specularMapUv:O&&c(x.specularMap.channel),specularColorMapUv:Z&&c(x.specularColorMap.channel),specularIntensityMapUv:T&&c(x.specularIntensityMap.channel),transmissionMapUv:$&&c(x.transmissionMap.channel),thicknessMapUv:H&&c(x.thicknessMap.channel),alphaMapUv:ut&&c(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(q||Ot),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!I.attributes.uv&&(zt||ut),fog:!!tt,useFog:x.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&q===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:yt,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:bt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:V.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&se.getTransfer(x.map.colorSpace)===he,decodeVideoTextureEmissive:ft&&x.emissiveMap.isVideoTexture===!0&&se.getTransfer(x.emissiveMap.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===je,flipSided:x.side===Ge,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=h.has(1),Gt.vertexUv2s=h.has(2),Gt.vertexUv3s=h.has(3),h.clear(),Gt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let k in x.defines)w.push(k),w.push(x.defines[k]);return x.isRawShaderMaterial===!1&&(d(w,x),p(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function d(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function M(x){let w=f[x.type],k;if(w){let D=En[w];k=ih.clone(D.uniforms)}else k=x.uniforms;return k}function A(x,w){let k=u.get(w);return k!==void 0?++k.usedTimes:(k=new gg(i,w,x,s),l.push(k),u.set(w,k)),k}function E(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function C(x){a.remove(x)}function R(){a.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:M,acquireProgram:A,releaseProgram:E,releaseShaderCache:C,programs:l,dispose:R}}function vg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,h){i.get(o)[a]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let c=0;return f.isInstancedMesh&&(c+=2),f.isSkinnedMesh&&(c+=1),c}function a(f,c,_,v,d,p){let M=i[t];return M===void 0?(M={id:f.id,object:f,geometry:c,material:_,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:d,group:p},i[t]=M):(M.id=f.id,M.object=f,M.geometry=c,M.material=_,M.materialVariant=o(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=d,M.group=p),t++,M}function h(f,c,_,v,d,p,M){M.reversedDepth===!0&&(d=-d);let A=a(f,c,_,v,d,p);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function l(f,c,_,v,d,p){let M=a(f,c,_,v,d,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function u(f,c){e.length>1&&e.sort(f||Sg),n.length>1&&n.sort(c||bh),s.length>1&&s.sort(c||bh)}function m(){for(let f=t,c=i.length;f<c;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:l,finish:m,sort:u}}function Mg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new wh,i.set(n,[o])):s>=r.length?(o=new wh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new qt};break;case"SpotLight":e={position:new z,direction:new z,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Eg=0;function Tg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ag(i){let t=new bg,e=wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new ue,o=new ue;function a(l){let u=0,m=0,f=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let c=0,_=0,v=0,d=0,p=0,M=0,A=0,E=0,C=0,R=0,x=0,w=0,k=0,D=0;l.sort(Tg);for(let V=0,tt=l.length;V<tt;V++){let I=l[V],j=I.color,et=I.intensity,X=I.distance,at=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===oi?at=I.shadow.map.texture:at=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=j.r*et,m+=j.g*et,f+=j.b*et;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],et);D++}else if(I.isSunLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,st=e.get(I);st.shadowIntensity=it.intensity,st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[_]=st,n.sunShadowMap[_]=at;let bt=it.getViewportCount();for(let Et=0;Et<bt;Et++)n.sunShadowMatrix[v+Et]=it.getMatrix(Et),n.sunShadowCascade[v+Et]=it._cascadeData[Et];v+=bt,_++}n.sun[c]=J,c++}else if(I.isDirectionalLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let it=I.shadow,st=e.get(I);st.shadowIntensity=it.intensity,st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize=it.mapSize,n.directionalShadow[d]=st,n.directionalShadowMap[d]=at,n.directionalShadowMatrix[d]=I.shadow.matrix,C++}n.directional[d]=J,d++}else if(I.isSpotLight){let J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(j).multiplyScalar(et),J.distance=X,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[M]=J;let it=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,it.updateMatrices(I),I.castShadow&&k++),n.spotLightMatrix[M]=it.matrix,I.castShadow){let st=e.get(I);st.shadowIntensity=it.intensity,st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize=it.mapSize,n.spotShadow[M]=st,n.spotShadowMap[M]=at,x++}M++}else if(I.isRectAreaLight){let J=t.get(I);J.color.copy(j).multiplyScalar(et),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[A]=J,A++}else if(I.isPointLight){let J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){let it=I.shadow,st=e.get(I);st.shadowIntensity=it.intensity,st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize=it.mapSize,st.shadowCameraNear=it.camera.near,st.shadowCameraFar=it.camera.far,n.pointShadow[p]=st,n.pointShadowMap[p]=at,n.pointShadowMatrix[p]=I.shadow.matrix,R++}n.point[p]=J,p++}else if(I.isHemisphereLight){let J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(et),J.groundColor.copy(I.groundColor).multiplyScalar(et),n.hemi[E]=J,E++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=f;let B=n.hash;(B.sunLength!==c||B.directionalLength!==d||B.pointLength!==p||B.spotLength!==M||B.rectAreaLength!==A||B.hemiLength!==E||B.numSunShadows!==_||B.numDirectionalShadows!==C||B.numPointShadows!==R||B.numSpotShadows!==x||B.numSpotMaps!==w||B.numLightProbes!==D)&&(n.sun.length=c,n.directional.length=d,n.spot.length=M,n.rectArea.length=A,n.point.length=p,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-k,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=D,B.sunLength=c,B.directionalLength=d,B.pointLength=p,B.spotLength=M,B.rectAreaLength=A,B.hemiLength=E,B.numSunShadows=_,B.numDirectionalShadows=C,B.numPointShadows=R,B.numSpotShadows=x,B.numSpotMaps=w,B.numLightProbes=D,n.version=Eg++)}function h(l,u){let m=0,f=0,c=0,_=0,v=0,d=0,p=u.matrixWorldInverse;for(let M=0,A=l.length;M<A;M++){let E=l[M];if(E.isSunLight){let C=n.sun[m];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(p),m++}else if(E.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),f++}else if(E.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),_++}else if(E.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),C.halfWidth.set(E.width*.5,0,0),C.halfHeight.set(0,E.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let C=n.point[c];C.position.setFromMatrixPosition(E.matrixWorld),C.position.applyMatrix4(p),c++}else if(E.isHemisphereLight){let C=n.hemi[d];C.direction.setFromMatrixPosition(E.matrixWorld),C.direction.transformDirection(p),d++}}}return{setup:a,setupView:h,state:n}}function Eh(i){let t=new Ag(i),e=[],n=[],s=[];function r(m){u.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function h(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function l(m){t.setupView(e,m)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:h,setupLightsView:l,pushLight:o,pushShadow:a}}function Rg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Eh(i),t.set(s,[a])):r>=o.length?(a=new Eh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ug=`uniform sampler2D shadow_pass;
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
}`,Lg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Pg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Th=new ue,Bs=new z,_l=new z;function Ig(i,t,e){let n=new Bn,s=new Ht,r=new Ht,o=new le,a=new qr,h=new Yr,l={},u=e.maxTextureSize,m={[Mn]:Ge,[Ge]:Mn,[je]:je},f=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Cg,fragmentShader:Ug}),c=f.clone();c.defines.HORIZONTAL_PASS=1;let _=new vn;_.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Je(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Us;let p=this.type;this.render=function(R,x,w){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;this.type===yc&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Us);let k=i.getRenderTarget(),D=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),V=i.state;V.setBlending(vi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let tt=p!==this.type;tt&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(j=>j.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,j=R.length;I<j;I++){let et=R[I],X=et.shadow;if(X===void 0){Vt("WebGLShadowMap:",et,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let at=X.getFrameExtents();s.multiply(at),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/at.x),s.x=r.x*at.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/at.y),s.y=r.y*at.y,X.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||tt===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ki){if(et.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new $e(s.x,s.y,{format:oi,type:pn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),X.map.texture.name=et.name+".shadowMap",X.map.depthTexture=new zn(s.x,s.y,fn),X.map.depthTexture.name=et.name+".shadowMapDepth",X.map.depthTexture.format=On,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ce,X.map.depthTexture.magFilter=Ce}else et.isPointLight?(X.map=new ks(s.x),X.map.depthTexture=new Es(s.x,dn)):(X.map=new $e(s.x,s.y),X.map.depthTexture=new zn(s.x,s.y,dn)),X.map.depthTexture.name=et.name+".shadowMap",X.map.depthTexture.format=On,this.type===Us?(X.map.depthTexture.compareFunction=J?sl:il,X.map.depthTexture.minFilter=ke,X.map.depthTexture.magFilter=ke):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ce,X.map.depthTexture.magFilter=Ce);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let it=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();et.isPointLight!==!0&&X.updateMatrices(et,w);let st=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let bt=0;bt<it;bt++){let Et=X.getCamera(bt);if(et.isPointLight){let nt=X.camera,ct=X.matrix,St=et.distance||nt.far;St!==nt.far&&(nt.far=St,nt.updateProjectionMatrix()),Bs.setFromMatrixPosition(et.matrixWorld),nt.position.copy(Bs),_l.copy(nt.position),_l.add(Lg[bt]),nt.up.copy(Pg[bt]),nt.lookAt(_l),nt.updateMatrixWorld(),ct.makeTranslation(-Bs.x,-Bs.y,-Bs.z),Th.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Th,nt.coordinateSystem,nt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(X.map),i.clear());let nt=X.getViewport(bt);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),V.viewport(o)}n=X.getFrustum(bt),E(x,w,Et,et,st,this.type)}X.isPointLightShadow!==!0&&this.type===Ki&&M(X,w),X.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(k,D,B)};function M(R,x){let w=t.update(v);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,c.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,c.needsUpdate=!0),R.mapPass===null?R.mapPass=new $e(s.x,s.y,{format:oi,type:pn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,v,null),c.uniforms.shadow_pass.value=R.mapPass.texture,c.uniforms.resolution.value.set(R.map.width,R.map.height),c.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(x,null,w,c,v,null)}function A(R,x,w,k){let D=null,B=w.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(B!==void 0)D=B;else if(D=w.isPointLight===!0?h:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=D.uuid,tt=x.uuid,I=l[V];I===void 0&&(I={},l[V]=I);let j=I[tt];j===void 0&&(j=D.clone(),I[tt]=j,x.addEventListener("dispose",C)),D=j}if(D.visible=x.visible,D.wireframe=x.wireframe,k===Ki?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:m[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,w.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let V=i.properties.get(D);V.light=w}return D}function E(R,x,w,k,D,B){if(R.visible===!1)return;if(R.layers.test(D)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&B===Ki)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,R.matrixWorld);let I=t.update(R),j=R.material;if(Array.isArray(j)){let et=I.groups;for(let X=0,at=et.length;X<at;X++){let J=et[X],it=j[J.materialIndex];if(it&&it.visible){let st=A(R,it,k,B);R.onBeforeShadow(i,R,x,w,I,st,J),i.renderBufferDirect(w,null,I,st,R,J),R.onAfterShadow(i,R,x,w,I,st,J)}}}else if(j.visible){let et=A(R,j,k,B);R.onBeforeShadow(i,R,x,w,I,et,null),i.renderBufferDirect(w,null,I,et,R,null),R.onAfterShadow(i,R,x,w,I,et,null)}}let tt=R.children;for(let I=0,j=tt.length;I<j;I++)E(tt[I],x,w,k,D,B)}function C(R){R.target.removeEventListener("dispose",C);for(let w in l){let k=l[w],D=R.target.uuid;D in k&&(k[D].dispose(),delete k[D])}}}function Dg(i,t){function e(){let T=!1,$=new le,H=null,dt=new le(0,0,0,0);return{setMask:function(ut){H!==ut&&!T&&(i.colorMask(ut,ut,ut,ut),H=ut)},setLocked:function(ut){T=ut},setClear:function(ut,_t,Nt,Kt,ot){ot===!0&&(ut*=Kt,_t*=Kt,Nt*=Kt),$.set(ut,_t,Nt,Kt),dt.equals($)===!1&&(i.clearColor(ut,_t,Nt,Kt),dt.copy($))},reset:function(){T=!1,H=null,dt.set(-1,0,0,0)}}}function n(){let T=!1,$=!1,H=null,dt=null,ut=null;return{setReversed:function(_t){if($!==_t){let Nt=t.get("EXT_clip_control");_t?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),$=_t;let Kt=ut;ut=null,this.setClear(Kt)}},getReversed:function(){return $},setTest:function(_t){_t?yt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(_t){H!==_t&&!T&&(i.depthMask(_t),H=_t)},setFunc:function(_t){if($&&(_t=Qc[_t]),dt!==_t){switch(_t){case Ar:i.depthFunc(i.NEVER);break;case Rr:i.depthFunc(i.ALWAYS);break;case Cr:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case Ur:i.depthFunc(i.EQUAL);break;case Lr:i.depthFunc(i.GEQUAL);break;case Pr:i.depthFunc(i.GREATER);break;case Ir:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=_t}},setLocked:function(_t){T=_t},setClear:function(_t){ut!==_t&&(ut=_t,$&&(_t=1-_t),i.clearDepth(_t))},reset:function(){T=!1,H=null,dt=null,ut=null,$=!1}}}function s(){let T=!1,$=null,H=null,dt=null,ut=null,_t=null,Nt=null,Kt=null,ot=null;return{setTest:function(Ct){T||(Ct?yt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(Ct){$!==Ct&&!T&&(i.stencilMask(Ct),$=Ct)},setFunc:function(Ct,Gt,xt){(H!==Ct||dt!==Gt||ut!==xt)&&(i.stencilFunc(Ct,Gt,xt),H=Ct,dt=Gt,ut=xt)},setOp:function(Ct,Gt,xt){(_t!==Ct||Nt!==Gt||Kt!==xt)&&(i.stencilOp(Ct,Gt,xt),_t=Ct,Nt=Gt,Kt=xt)},setLocked:function(Ct){T=Ct},setClear:function(Ct){ot!==Ct&&(i.clearStencil(Ct),ot=Ct)},reset:function(){T=!1,$=null,H=null,dt=null,ut=null,_t=null,Nt=null,Kt=null,ot=null}}}let r=new e,o=new n,a=new s,h={},l=new WeakMap,u={},m={},f={},c=new WeakMap,_=[],v=null,d=!1,p=null,M=null,A=null,E=null,C=null,R=null,x=null,w=new qt(0,0,0),k=0,D=!1,B=null,V=null,tt=null,I=null,j=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,at=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=at>=1):J.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=at>=2);let it=null,st={},bt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),nt=new le().fromArray(bt),ct=new le().fromArray(Et);function St(T,$,H,dt){let ut=new Uint8Array(4),_t=i.createTexture();i.bindTexture(T,_t),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<H;Nt++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D($+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return _t}let Dt={};Dt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),yt(i.DEPTH_TEST),o.setFunc(Vi),ve(!1),q(Da),yt(i.CULL_FACE),me(vi);function yt(T){u[T]!==!0&&(i.enable(T),u[T]=!0)}function Wt(T){u[T]!==!1&&(i.disable(T),u[T]=!1)}function pe(T,$){return f[T]!==$?(i.bindFramebuffer(T,$),f[T]=$,T===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=$),T===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=$),!0):!1}function zt(T,$){let H=_,dt=!1;if(T){H=c.get($),H===void 0&&(H=[],c.set($,H));let ut=T.textures;if(H.length!==ut.length||H[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Nt=ut.length;_t<Nt;_t++)H[_t]=i.COLOR_ATTACHMENT0+_t;H.length=ut.length,dt=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,dt=!0);dt&&i.drawBuffers(H)}function Zt(T){return v!==T?(i.useProgram(T),v=T,!0):!1}let re={[Si]:i.FUNC_ADD,[Sc]:i.FUNC_SUBTRACT,[Mc]:i.FUNC_REVERSE_SUBTRACT};re[bc]=i.MIN,re[wc]=i.MAX;let Jt={[Ec]:i.ZERO,[Tc]:i.ONE,[Ac]:i.SRC_COLOR,[Ba]:i.SRC_ALPHA,[Ic]:i.SRC_ALPHA_SATURATE,[Lc]:i.DST_COLOR,[Cc]:i.DST_ALPHA,[Rc]:i.ONE_MINUS_SRC_COLOR,[za]:i.ONE_MINUS_SRC_ALPHA,[Pc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[Dc]:i.CONSTANT_COLOR,[Nc]:i.ONE_MINUS_CONSTANT_COLOR,[Fc]:i.CONSTANT_ALPHA,[Oc]:i.ONE_MINUS_CONSTANT_ALPHA};function me(T,$,H,dt,ut,_t,Nt,Kt,ot,Ct){if(T===vi){d===!0&&(Wt(i.BLEND),d=!1);return}if(d===!1&&(yt(i.BLEND),d=!0),T!==vc){if(T!==p||Ct!==D){if((M!==Si||C!==Si)&&(i.blendEquation(i.FUNC_ADD),M=Si,C=Si),Ct)switch(T){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Na:i.blendFunc(i.ONE,i.ONE);break;case Fa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oa:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",T);break}else switch(T){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fa:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oa:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",T);break}A=null,E=null,R=null,x=null,w.set(0,0,0),k=0,p=T,D=Ct}return}ut=ut||$,_t=_t||H,Nt=Nt||dt,($!==M||ut!==C)&&(i.blendEquationSeparate(re[$],re[ut]),M=$,C=ut),(H!==A||dt!==E||_t!==R||Nt!==x)&&(i.blendFuncSeparate(Jt[H],Jt[dt],Jt[_t],Jt[Nt]),A=H,E=dt,R=_t,x=Nt),(Kt.equals(w)===!1||ot!==k)&&(i.blendColor(Kt.r,Kt.g,Kt.b,ot),w.copy(Kt),k=ot),p=T,D=!1}function _e(T,$){T.side===je?Wt(i.CULL_FACE):yt(i.CULL_FACE);let H=T.side===Ge;$&&(H=!H),ve(H),T.blending===ji&&T.transparent===!1?me(vi):me(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let dt=T.stencilWrite;a.setTest(dt),dt&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ft(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(T){B!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),B=T)}function q(T){T!==_c?(yt(i.CULL_FACE),T!==V&&(T===Da?i.cullFace(i.BACK):T===xc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),V=T}function rt(T){T!==tt&&(X&&i.lineWidth(T),tt=T)}function ft(T,$,H){T?(yt(i.POLYGON_OFFSET_FILL),(I!==$||j!==H)&&(I=$,j=H,o.getReversed()&&($=-$,H=-H),i.polygonOffset($,H))):Wt(i.POLYGON_OFFSET_FILL)}function mt(T){T?yt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function ht(T){T===void 0&&(T=i.TEXTURE0+et-1),it!==T&&(i.activeTexture(T),it=T)}function Ot(T,$,H){H===void 0&&(it===null?H=i.TEXTURE0+et-1:H=it);let dt=st[H];dt===void 0&&(dt={type:void 0,texture:void 0},st[H]=dt),(dt.type!==T||dt.texture!==$)&&(it!==H&&(i.activeTexture(H),it=H),i.bindTexture(T,$||Dt[T]),dt.type=T,dt.texture=$)}function U(){let T=st[it];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(T){$t("WebGLState:",T)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(T){$t("WebGLState:",T)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(T){$t("WebGLState:",T)}}function lt(){try{i.texSubImage3D(...arguments)}catch(T){$t("WebGLState:",T)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(T){$t("WebGLState:",T)}}function gt(){try{i.compressedTexSubImage3D(...arguments)}catch(T){$t("WebGLState:",T)}}function At(){try{i.texStorage2D(...arguments)}catch(T){$t("WebGLState:",T)}}function S(){try{i.texStorage3D(...arguments)}catch(T){$t("WebGLState:",T)}}function g(){try{i.texImage2D(...arguments)}catch(T){$t("WebGLState:",T)}}function N(){try{i.texImage3D(...arguments)}catch(T){$t("WebGLState:",T)}}function Q(T){return m[T]!==void 0?m[T]:i.getParameter(T)}function Y(T,$){m[T]!==$&&(i.pixelStorei(T,$),m[T]=$)}function b(T){nt.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),nt.copy(T))}function P(T){ct.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),ct.copy(T))}function L(T,$){let H=l.get($);H===void 0&&(H=new WeakMap,l.set($,H));let dt=H.get(T);dt===void 0&&(dt=i.getUniformBlockIndex($,T.name),i.uniformBlockBinding($,dt,dt),H.set(T,dt))}function O(T,$,H){let ut=l.get($).get(T);h[ut]!==H&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,H),h[ut]=H)}function Z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},it=null,st={},f={},h={},c=new WeakMap,_=[],v=null,d=!1,p=null,M=null,A=null,E=null,C=null,R=null,x=null,w=new qt(0,0,0),k=0,D=!1,B=null,V=null,tt=null,I=null,j=null,nt.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:yt,disable:Wt,bindFramebuffer:pe,drawBuffers:zt,useProgram:Zt,setBlending:me,setMaterial:_e,setFlipSided:ve,setCullFace:q,setLineWidth:rt,setPolygonOffset:ft,setScissorTest:mt,activeTexture:ht,bindTexture:Ot,unbindTexture:U,compressedTexImage2D:kt,compressedTexImage3D:Bt,texImage2D:g,texImage3D:N,pixelStorei:Y,getParameter:Q,updateUBOMapping:L,uniformBlockBinding:O,texStorage2D:At,texStorage3D:S,texSubImage2D:Rt,texSubImage3D:lt,compressedTexSubImage2D:Ut,compressedTexSubImage3D:gt,scissor:b,viewport:P,reset:Z}}function Ng(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,u=new WeakMap,m=new Set,f,c=new WeakMap,_=new Set,v=new FinalizationRegistry(S=>_.delete(S)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(S,g){return d?new OffscreenCanvas(S,g):_s("canvas")}function M(S,g,N){let Q=1,Y=At(S);if((Y.width>N||Y.height>N)&&(Q=N/Math.max(Y.width,Y.height)),Q<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let b=Math.floor(Q*Y.width),P=Math.floor(Q*Y.height);f===void 0&&(f=p(b,P));let L=g?p(b,P):f;return L.width=b,L.height=P,L.getContext("2d").drawImage(S,0,0,b,P),Vt("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+b+"x"+P+")."),L}else return"data"in S&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),S;return S}function A(S){return S.generateMipmaps}function E(S){i.generateMipmap(S)}function C(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(S,g,N,Q,Y,b=!1){if(S!==null){if(i[S]!==void 0)return i[S];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let P;Q&&(P=t.get("EXT_texture_norm16"),P||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let L=g;if(g===i.RED&&(N===i.FLOAT&&(L=i.R32F),N===i.HALF_FLOAT&&(L=i.R16F),N===i.UNSIGNED_BYTE&&(L=i.R8),N===i.UNSIGNED_SHORT&&P&&(L=P.R16_EXT),N===i.SHORT&&P&&(L=P.R16_SNORM_EXT)),g===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(L=i.R8UI),N===i.UNSIGNED_SHORT&&(L=i.R16UI),N===i.UNSIGNED_INT&&(L=i.R32UI),N===i.BYTE&&(L=i.R8I),N===i.SHORT&&(L=i.R16I),N===i.INT&&(L=i.R32I)),g===i.RG&&(N===i.FLOAT&&(L=i.RG32F),N===i.HALF_FLOAT&&(L=i.RG16F),N===i.UNSIGNED_BYTE&&(L=i.RG8),N===i.UNSIGNED_SHORT&&P&&(L=P.RG16_EXT),N===i.SHORT&&P&&(L=P.RG16_SNORM_EXT)),g===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(L=i.RG8UI),N===i.UNSIGNED_SHORT&&(L=i.RG16UI),N===i.UNSIGNED_INT&&(L=i.RG32UI),N===i.BYTE&&(L=i.RG8I),N===i.SHORT&&(L=i.RG16I),N===i.INT&&(L=i.RG32I)),g===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(L=i.RGB8UI),N===i.UNSIGNED_SHORT&&(L=i.RGB16UI),N===i.UNSIGNED_INT&&(L=i.RGB32UI),N===i.BYTE&&(L=i.RGB8I),N===i.SHORT&&(L=i.RGB16I),N===i.INT&&(L=i.RGB32I)),g===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(L=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(L=i.RGBA16UI),N===i.UNSIGNED_INT&&(L=i.RGBA32UI),N===i.BYTE&&(L=i.RGBA8I),N===i.SHORT&&(L=i.RGBA16I),N===i.INT&&(L=i.RGBA32I)),g===i.RGB&&(N===i.UNSIGNED_SHORT&&P&&(L=P.RGB16_EXT),N===i.SHORT&&P&&(L=P.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(L=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(L=i.R11F_G11F_B10F)),g===i.RGBA){let O=b?ms:se.getTransfer(Y);N===i.FLOAT&&(L=i.RGBA32F),N===i.HALF_FLOAT&&(L=i.RGBA16F),N===i.UNSIGNED_BYTE&&(L=O===he?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&P&&(L=P.RGBA16_EXT),N===i.SHORT&&P&&(L=P.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(L=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(L=i.RGB5_A1)}return(L===i.R16F||L===i.R32F||L===i.RG16F||L===i.RG32F||L===i.RGBA16F||L===i.RGBA32F)&&t.get("EXT_color_buffer_float"),L}function x(S,g){let N;return S?g===null||g===dn||g===bi?N=i.DEPTH24_STENCIL8:g===fn?N=i.DEPTH32F_STENCIL8:g===ts&&(N=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===dn||g===bi?N=i.DEPTH_COMPONENT24:g===fn?N=i.DEPTH_COMPONENT32F:g===ts&&(N=i.DEPTH_COMPONENT16),N}function w(S,g){return A(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ce&&S.minFilter!==ke?Math.log2(Math.max(g.width,g.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?g.mipmaps.length:1}function k(S){let g=new WeakRef(S);n.get(S).__ref=g,_.add(g),v.register(S,g,g)}function D(S){let g=n.get(S).__ref;g!==void 0&&(_.delete(g),v.unregister(g))}function B(S){tt(S.target)}function V(S){I(S.target)}function tt(S){S.removeEventListener("dispose",B),D(S),et(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&m.delete(S)}function I(S){S.removeEventListener("dispose",V),D(S),at(S)}function j(){for(let S of _){let g=S.deref();g!==void 0&&(g.isRenderTarget===!0?I(g):tt(g))}_.clear(),m.clear()}function et(S){let g=n.get(S);if(g.__webglInit===void 0)return;let N=S.source,Q=c.get(N);if(Q){let Y=Q[g.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&X(S),Object.keys(Q).length===0&&c.delete(N)}n.remove(S)}function X(S){let g=n.get(S);i.deleteTexture(g.__webglTexture);let N=S.source,Q=c.get(N);delete Q[g.__cacheKey],o.memory.textures--}function at(S){let g=n.get(S);g.__depthDisposeCallback&&g.__depthDisposeCallback();let N=S.depthTexture;if(N&&N.renderTarget===S&&tt(N),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(g.__webglFramebuffer[Y]))for(let b=0;b<g.__webglFramebuffer[Y].length;b++)i.deleteFramebuffer(g.__webglFramebuffer[Y][b]);else i.deleteFramebuffer(g.__webglFramebuffer[Y]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[Y])}else{if(Array.isArray(g.__webglFramebuffer))for(let Y=0;Y<g.__webglFramebuffer.length;Y++)i.deleteFramebuffer(g.__webglFramebuffer[Y]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let Y=0;Y<g.__webglColorRenderbuffer.length;Y++)g.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[Y]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let Q=S.textures;for(let Y=0,b=Q.length;Y<b;Y++){let P=n.get(Q[Y]);P.__webglTexture&&(i.deleteTexture(P.__webglTexture),o.memory.textures--),n.remove(Q[Y])}n.remove(S)}let J=0;function it(){J=0}function st(){return J}function bt(S){J=S}function Et(){let S=J;return S>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,S}function nt(S){let g=[];return g.push(S.wrapS),g.push(S.wrapT),g.push(S.wrapR||0),g.push(S.magFilter),g.push(S.minFilter),g.push(S.anisotropy),g.push(S.internalFormat),g.push(S.format),g.push(S.type),g.push(S.generateMipmaps),g.push(S.mipmapsAutoUpdate),g.push(S.premultiplyAlpha),g.push(S.flipY),g.push(S.unpackAlignment),g.push(S.colorSpace),g.join()}function ct(S,g){let N=n.get(S);if(S.isVideoTexture&&Ut(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&N.__version!==S.version){let Q=S.image;if(Q===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(N,S,g);return}}else S.isExternalTexture&&(N.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+g)}function St(S,g){let N=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){_e(N,S,g);return}else S.isExternalTexture&&(N.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+g)}function Dt(S,g){let N=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){_e(N,S,g);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+g)}function yt(S,g){let N=n.get(S);if(S.version>0&&N.__version!==S.version){ve(N,S,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+g)}let Wt={[Dr]:i.REPEAT,[_n]:i.CLAMP_TO_EDGE,[Nr]:i.MIRRORED_REPEAT},pe={[Ce]:i.NEAREST,[kc]:i.NEAREST_MIPMAP_NEAREST,[Ls]:i.NEAREST_MIPMAP_LINEAR,[ke]:i.LINEAR,[lo]:i.LINEAR_MIPMAP_NEAREST,[kn]:i.LINEAR_MIPMAP_LINEAR},zt={[Wc]:i.NEVER,[rl]:i.ALWAYS,[Xc]:i.LESS,[il]:i.LEQUAL,[qc]:i.EQUAL,[sl]:i.GEQUAL,[Yc]:i.GREATER,[Zc]:i.NOTEQUAL};function Zt(S,g){if(g.type===fn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===ke||g.magFilter===lo||g.magFilter===Ls||g.magFilter===kn||g.minFilter===ke||g.minFilter===lo||g.minFilter===Ls||g.minFilter===kn)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,Wt[g.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Wt[g.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Wt[g.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,pe[g.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,pe[g.minFilter]),g.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,zt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Ce||g.minFilter!==Ls&&g.minFilter!==kn||g.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function re(S,g){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,g.addEventListener("dispose",B),k(g));let Q=g.source,Y=c.get(Q);Y===void 0&&(Y={},c.set(Q,Y));let b=nt(g);if(b!==S.__cacheKey){Y[b]===void 0&&(Y[b]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),Y[b].usedTimes++;let P=Y[S.__cacheKey];P!==void 0&&(Y[S.__cacheKey].usedTimes--,P.usedTimes===0&&X(g)),S.__cacheKey=b,S.__webglTexture=Y[b].texture}return N}function Jt(S,g,N){return Math.floor(Math.floor(S/N)/g)}function me(S,g,N,Q){let b=S.updateRanges;if(b.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,N,Q,g.data);else{b.sort((T,$)=>T.start-$.start);let P=0;for(let T=1;T<b.length;T++){let $=b[P],H=b[T],dt=$.start+$.count,ut=Jt(H.start,g.width,4),_t=Jt($.start,g.width,4);H.start<=dt+1&&ut===_t&&Jt(H.start+H.count-1,g.width,4)===ut?$.count=Math.max($.count,H.start+H.count-$.start):(++P,b[P]=H)}b.length=P+1;let L=e.getParameter(i.UNPACK_ROW_LENGTH),O=e.getParameter(i.UNPACK_SKIP_PIXELS),Z=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let T=0,$=b.length;T<$;T++){let H=b[T],dt=Math.floor(H.start/4),ut=Math.ceil(H.count/4),_t=dt%g.width,Nt=Math.floor(dt/g.width),Kt=ut,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,_t,Nt,Kt,ot,N,Q,g.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,L),e.pixelStorei(i.UNPACK_SKIP_PIXELS,O),e.pixelStorei(i.UNPACK_SKIP_ROWS,Z)}}function _e(S,g,N){let Q=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(Q=i.TEXTURE_3D);let Y=re(S,g),b=g.source;e.bindTexture(Q,S.__webglTexture,i.TEXTURE0+N);let P=n.get(b);if(b.version!==P.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&g.image instanceof ImageBitmap)===!1){let ot=se.getPrimaries(se.workingColorSpace),Ct=g.colorSpace===Vn?null:se.getPrimaries(g.colorSpace),Gt=g.colorSpace===Vn||ot===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment);let O=M(g.image,!1,s.maxTextureSize);O=gt(g,O);let Z=r.convert(g.format,g.colorSpace),T=r.convert(g.type),$=R(g.internalFormat,Z,T,g.normalized,g.colorSpace,g.isVideoTexture);Zt(Q,g);let H,dt=g.mipmaps,ut=g.isVideoTexture!==!0,_t=P.__version===void 0||Y===!0,Nt=b.dataReady,Kt=w(g,O);if(g.isDepthTexture)$=x(g.format===Gn,g.type),_t&&(ut?e.texStorage2D(i.TEXTURE_2D,1,$,O.width,O.height):e.texImage2D(i.TEXTURE_2D,0,$,O.width,O.height,0,Z,T,null));else if(g.isDataTexture)if(dt.length>0){ut&&_t&&e.texStorage2D(i.TEXTURE_2D,Kt,$,dt[0].width,dt[0].height);for(let ot=0,Ct=dt.length;ot<Ct;ot++)H=dt[ot],ut?Nt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,H.width,H.height,Z,T,H.data):e.texImage2D(i.TEXTURE_2D,ot,$,H.width,H.height,0,Z,T,H.data);g.generateMipmaps=!1}else ut?(_t&&e.texStorage2D(i.TEXTURE_2D,Kt,$,O.width,O.height),Nt&&me(g,O,Z,T)):e.texImage2D(i.TEXTURE_2D,0,$,O.width,O.height,0,Z,T,O.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ut&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,$,dt[0].width,dt[0].height,O.depth);for(let ot=0,Ct=dt.length;ot<Ct;ot++)if(H=dt[ot],g.format!==mn)if(Z!==null)if(ut){if(Nt)if(g.layerUpdates.size>0){let Gt=ml(H.width,H.height,g.format,g.type);for(let xt of g.layerUpdates){let ee=H.data.subarray(xt*Gt/H.data.BYTES_PER_ELEMENT,(xt+1)*Gt/H.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,xt,H.width,H.height,1,Z,ee)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,H.width,H.height,O.depth,Z,H.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,$,H.width,H.height,O.depth,0,H.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,H.width,H.height,O.depth,Z,T,H.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,$,H.width,H.height,O.depth,0,Z,T,H.data);g.layerUpdates.size>0&&g.clearLayerUpdates()}else{ut&&_t&&e.texStorage2D(i.TEXTURE_2D,Kt,$,dt[0].width,dt[0].height);for(let ot=0,Ct=dt.length;ot<Ct;ot++)H=dt[ot],g.format!==mn?Z!==null?ut?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,H.width,H.height,Z,H.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,$,H.width,H.height,0,H.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?Nt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,H.width,H.height,Z,T,H.data):e.texImage2D(i.TEXTURE_2D,ot,$,H.width,H.height,0,Z,T,H.data)}else if(g.isDataArrayTexture)if(ut){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,$,O.width,O.height,O.depth),Nt)if(g.layerUpdates.size>0){let ot=ml(O.width,O.height,g.format,g.type);for(let Ct of g.layerUpdates){let Gt=O.data.subarray(Ct*ot/O.data.BYTES_PER_ELEMENT,(Ct+1)*ot/O.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ct,O.width,O.height,1,Z,T,Gt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,Z,T,O.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,O.width,O.height,O.depth,0,Z,T,O.data);else if(g.isData3DTexture)ut?(_t&&e.texStorage3D(i.TEXTURE_3D,Kt,$,O.width,O.height,O.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,Z,T,O.data)):e.texImage3D(i.TEXTURE_3D,0,$,O.width,O.height,O.depth,0,Z,T,O.data);else if(g.isFramebufferTexture){if(_t)if(ut)e.texStorage2D(i.TEXTURE_2D,Kt,$,O.width,O.height);else{let ot=O.width,Ct=O.height;for(let Gt=0;Gt<Kt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,$,ot,Ct,0,Z,T,null),ot>>=1,Ct>>=1}}else if(g.isHTMLTexture){if("texElementImage2D"in i){let ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),O.parentNode!==ot){ot.appendChild(O),m.add(g),ot.onpaint=Ct=>{let Gt=Ct.changedElements;for(let xt of m)Gt.includes(xt.image)&&(xt.needsUpdate=!0)},ot.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,O);else{let Gt=i.RGBA,xt=i.RGBA,ee=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Gt,xt,ee,O)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(ut&&_t){let ot=At(dt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,$,ot.width,ot.height)}for(let ot=0,Ct=dt.length;ot<Ct;ot++)H=dt[ot],ut?Nt&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Z,T,H):e.texImage2D(i.TEXTURE_2D,ot,$,Z,T,H);g.generateMipmaps=!1}else if(ut){if(_t){let ot=At(O);e.texStorage2D(i.TEXTURE_2D,Kt,$,ot.width,ot.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Z,T,O)}else e.texImage2D(i.TEXTURE_2D,0,$,Z,T,O);A(g)&&g.mipmapsAutoUpdate===!0&&E(Q),P.__version=b.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function ve(S,g,N){if(g.image.length!==6)return;let Q=re(S,g),Y=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+N);let b=n.get(Y);if(Y.version!==b.__version||Q===!0){e.activeTexture(i.TEXTURE0+N);let P=se.getPrimaries(se.workingColorSpace),L=g.colorSpace===Vn?null:se.getPrimaries(g.colorSpace),O=g.colorSpace===Vn||P===L?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let Z=g.isCompressedTexture||g.image[0].isCompressedTexture,T=g.image[0]&&g.image[0].isDataTexture,$=[];for(let xt=0;xt<6;xt++)!Z&&!T?$[xt]=M(g.image[xt],!0,s.maxCubemapSize):$[xt]=T?g.image[xt].image:g.image[xt],$[xt]=gt(g,$[xt]);let H=$[0],dt=r.convert(g.format,g.colorSpace),ut=r.convert(g.type),_t=R(g.internalFormat,dt,ut,g.normalized,g.colorSpace),Nt=g.isVideoTexture!==!0,Kt=b.__version===void 0||Q===!0,ot=Y.dataReady,Ct=w(g,H);Zt(i.TEXTURE_CUBE_MAP,g);let Gt;if(g.isDepthTexture){if(_t=x(g.format===Gn,g.type),Kt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,_t,H.width,H.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,_t,H.width,H.height,0,dt,ut,null)}else if(Z){Nt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,_t,H.width,H.height);for(let xt=0;xt<6;xt++){Gt=$[xt].mipmaps;for(let ee=0;ee<Gt.length;ee++){let Se=Gt[ee];g.format!==mn?dt!==null?Nt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,0,0,Se.width,Se.height,dt,Se.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,_t,Se.width,Se.height,0,Se.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,0,0,Se.width,Se.height,dt,ut,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee,_t,Se.width,Se.height,0,dt,ut,Se.data)}}}else{if(Gt=g.mipmaps,Nt&&Kt){Gt.length>0&&Ct++;let xt=At($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,_t,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(T){Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,$[xt].width,$[xt].height,dt,ut,$[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,_t,$[xt].width,$[xt].height,0,dt,ut,$[xt].data);for(let ee=0;ee<Gt.length;ee++){let Rn=Gt[ee].image[xt].image;Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,0,0,Rn.width,Rn.height,dt,ut,Rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,_t,Rn.width,Rn.height,0,dt,ut,Rn.data)}}else{Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,dt,ut,$[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,_t,dt,ut,$[xt]);for(let ee=0;ee<Gt.length;ee++){let Se=Gt[ee];Nt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,0,0,dt,ut,Se.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ee+1,_t,dt,ut,Se.image[xt])}}}A(g)&&g.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),b.__version=Y.version,g.onUpdate&&g.onUpdate(g)}S.__version=g.version}function q(S,g,N,Q,Y,b){let P=r.convert(N.format,N.colorSpace),L=r.convert(N.type),O=R(N.internalFormat,P,L,N.normalized,N.colorSpace),Z=n.get(g),T=n.get(N);if(T.__renderTarget=g,!Z.__hasExternalTextures){let $=Math.max(1,g.width>>b),H=Math.max(1,g.height>>b);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,b,O,$,H,g.depth,0,P,L,null):e.texImage2D(Y,b,O,$,H,0,P,L,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),lt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,Y,T.__webglTexture,0,Rt(g)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,Y,T.__webglTexture,b),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(S,g,N){if(i.bindRenderbuffer(i.RENDERBUFFER,S),g.depthBuffer){let Q=g.depthTexture,Y=Q&&Q.isDepthTexture?Q.type:null,b=x(g.stencilBuffer,Y),P=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(g),b,g.width,g.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(g),b,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,b,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,S)}else{let Q=g.textures;for(let Y=0;Y<Q.length;Y++){let b=Q[Y],P=r.convert(b.format,b.colorSpace),L=r.convert(b.type),O=R(b.internalFormat,P,L,b.normalized,b.colorSpace);lt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(g),O,g.width,g.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(g),O,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,O,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(S,g,N){let Q=g.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(g.depthTexture);Y.__renderTarget=g;let b=Q?g.depthTexture.image[0]:g.depthTexture.image;(!Y.__webglTexture||b.width!==g.width||b.height!==g.height)&&(b.width=g.width,b.height=g.height,g.depthTexture.needsUpdate=!0),Q?yt(g.depthTexture,0):ct(g.depthTexture,0);let P=Y.__webglTexture,L=Rt(g),O=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,Z=g.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(g.depthTexture.format===On)lt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,O,P,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,Z,O,P,0);else if(g.depthTexture.format===Gn)lt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,O,P,0,L):i.framebufferTexture2D(i.FRAMEBUFFER,Z,O,P,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(S){let g=n.get(S),N=S.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==S.depthTexture){let Q=S.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),Q){let Y=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,Q.removeEventListener("dispose",Y)};Q.addEventListener("dispose",Y),g.__depthDisposeCallback=Y}g.__boundDepthTexture=Q}if(S.depthTexture&&!g.__autoAllocateDepthBuffer)if(N)for(let Q=0;Q<6;Q++)ft(g.__webglFramebuffer[Q],S,Q);else S.texture.mipmaps.length>0?ft(g.__webglFramebuffer[0],S,0):ft(g.__webglFramebuffer,S,0);else if(N){g.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[Q]),g.__webglDepthbuffer[Q]===void 0)g.__webglDepthbuffer[Q]=i.createRenderbuffer(),rt(g.__webglDepthbuffer[Q],S,!1);else{let Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=g.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,b),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,b)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),rt(g.__webglDepthbuffer,S,!1);else{let Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,b=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,b),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,b)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(S,g,N){let Q=n.get(S);g!==void 0&&q(Q.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&mt(S)}function Ot(S){let g=S.texture,N=n.get(S),Q=n.get(g);S.addEventListener("dispose",V),k(S);let Y=S.textures,b=S.isWebGLCubeRenderTarget===!0,P=Y.length>1;if(P||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=g.version,o.memory.textures++),b){N.__webglFramebuffer=[];for(let L=0;L<6;L++)if(g.mipmaps.length>0){N.__webglFramebuffer[L]=[];for(let O=0;O<g.mipmaps.length;O++)N.__webglFramebuffer[L][O]=i.createFramebuffer()}else N.__webglFramebuffer[L]=i.createFramebuffer()}else{if(g.mipmaps.length>0){N.__webglFramebuffer=[];for(let L=0;L<g.mipmaps.length;L++)N.__webglFramebuffer[L]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(P)for(let L=0,O=Y.length;L<O;L++){let Z=n.get(Y[L]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&lt(S)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let L=0;L<Y.length;L++){let O=Y[L];N.__webglColorRenderbuffer[L]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[L]);let Z=r.convert(O.format,O.colorSpace),T=r.convert(O.type),$=R(O.internalFormat,Z,T,O.normalized,O.colorSpace,S.isXRRenderTarget===!0),H=Rt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,$,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,N.__webglColorRenderbuffer[L])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(N.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(b){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Zt(i.TEXTURE_CUBE_MAP,g);for(let L=0;L<6;L++)if(g.mipmaps.length>0)for(let O=0;O<g.mipmaps.length;O++)q(N.__webglFramebuffer[L][O],S,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,O);else q(N.__webglFramebuffer[L],S,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);A(g)?E(i.TEXTURE_CUBE_MAP):g.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}else if(P){for(let L=0,O=Y.length;L<O;L++){let Z=Y[L],T=n.get(Z),$=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&($=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,T.__webglTexture),Zt($,Z),q(N.__webglFramebuffer,S,Z,i.COLOR_ATTACHMENT0+L,$,0),A(Z)&&E($)}e.unbindTexture()}else{let L=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(L=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,Q.__webglTexture),Zt(L,g),g.mipmaps.length>0)for(let O=0;O<g.mipmaps.length;O++)q(N.__webglFramebuffer[O],S,g,i.COLOR_ATTACHMENT0,L,O);else q(N.__webglFramebuffer,S,g,i.COLOR_ATTACHMENT0,L,0);A(g)?E(L):g.mipmaps.length>0&&i.texParameteri(L,i.TEXTURE_MAX_LEVEL,g.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&mt(S)}function U(S){let g=S.textures;for(let N=0,Q=g.length;N<Q;N++){let Y=g[N];if(A(Y)&&Y.mipmapsAutoUpdate===!0){let b=C(S),P=n.get(Y).__webglTexture;e.bindTexture(b,P),E(b),e.unbindTexture()}}}let kt=[];function Bt(S){if(S.samples>0){if(lt(S)===!1){let g=S.textures,N=S.width,Q=S.height,Y=i.COLOR_BUFFER_BIT,b=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,P=n.get(S),L=g.length>1;if(L)for(let Z=0;Z<g.length;Z++)e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,P.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,P.__webglFramebuffer);for(let Z=0;Z<g.length;Z++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),L){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,P.__webglColorRenderbuffer[Z]);let T=n.get(g[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,N,Q,0,0,N,Q,Y,i.NEAREST),h===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+Z),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&kt.push(b),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),L)for(let Z=0;Z<g.length;Z++){e.bindFramebuffer(i.FRAMEBUFFER,P.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,P.__webglColorRenderbuffer[Z]);let T=n.get(g[Z]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,T,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,P.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&h){let g=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Rt(S){return Math.min(s.maxSamples,S.samples)}function lt(S){let g=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ut(S){let g=o.render.frame;u.get(S)!==g&&(u.set(S,g),S.update())}function gt(S,g){let N=S.colorSpace,Q=S.format,Y=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==ps&&N!==Vn&&(se.getTransfer(N)===he?(Q!==mn||Y!==Qe)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",N)),g}function At(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=Et,this.resetTextureUnits=it,this.getTextureUnits=st,this.setTextureUnits=bt,this.setTexture2D=ct,this.setTexture2DArray=St,this.setTexture3D=Dt,this.setTextureCube=yt,this.rebindTextures=ht,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=lt,this.dispose=j}function Fg(i,t){function e(n,s=Vn){let r,o=se.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===ho)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ka)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ja)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$a)return i.BYTE;if(n===Ja)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===dn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Qa)return i.ALPHA;if(n===tl)return i.RGB;if(n===mn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===oi)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===Ps||n===Is||n===Ds||n===Ns)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ps)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ps)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ns)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===_o||n===xo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vo||n===So||n===Mo||n===bo||n===wo||n===Fs||n===Eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vo||n===So)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bo)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fs)return r.COMPRESSED_RG11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===To||n===Ao||n===Ro||n===Co||n===Uo||n===Lo||n===Po||n===Io||n===Do||n===No||n===Fo||n===Oo||n===Bo||n===zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ro)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Co)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Go||n===Vo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Wo||n===Os||n===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Os)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bg=`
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

}`,wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ts(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:Og,fragmentShader:Bg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Je(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},El=class extends hn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",h=1,l=null,u=null,m=null,f=null,c=null,_=null,v=typeof XRWebGLBinding<"u",d=new wl,p={},M=e.getContextAttributes(),A=null,E=null,C=[],R=[],x=new Ht,w=null,k=null,D=new Be;D.viewport=new le;let B=new Be;B.viewport=new le;let V=[D,B],tt=new ro,I=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ct=C[nt];return ct===void 0&&(ct=new qi,C[nt]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let ct=C[nt];return ct===void 0&&(ct=new qi,C[nt]=ct),ct.getGripSpace()},this.getHand=function(nt){let ct=C[nt];return ct===void 0&&(ct=new qi,C[nt]=ct),ct.getHandSpace()};function et(nt){let ct=R.indexOf(nt.inputSource);if(ct===-1)return;let St=C[ct];St!==void 0&&(St.update(nt.inputSource,nt.frame,l||o),St.dispatchEvent({type:nt.type,data:nt.inputSource}))}function X(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",at);for(let nt=0;nt<C.length;nt++){let ct=R[nt];ct!==null&&(R[nt]=null,C[nt].disconnect(ct))}I=null,j=null,d.reset();for(let nt in p)delete p[nt];if(t.setRenderTarget(A),c=null,f=null,m=null,s=null,E=null,Et.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),k!==null){let nt=k.camera;nt.fov=k.fov,nt.zoom=k.zoom,nt.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return f!==null?f:c},this.getBinding=function(){return m===null&&v&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",X),s.addEventListener("inputsourceschange",at),M.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Dt=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?Gn:On,Dt=M.stencil?bi:dn);let Wt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new $e(f.textureWidth,f.textureHeight,{format:mn,type:Qe,depthTexture:new zn(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};c=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:c}),t.setPixelRatio(1),t.setSize(c.framebufferWidth,c.framebufferHeight,!1),E=new $e(c.framebufferWidth,c.framebufferHeight,{format:mn,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(h),l=null,o=await s.requestReferenceSpace(a),Et.setContext(s),Et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function at(nt){for(let ct=0;ct<nt.removed.length;ct++){let St=nt.removed[ct],Dt=R.indexOf(St);Dt>=0&&(R[Dt]=null,C[Dt].disconnect(St))}for(let ct=0;ct<nt.added.length;ct++){let St=nt.added[ct],Dt=R.indexOf(St);if(Dt===-1){for(let Wt=0;Wt<C.length;Wt++)if(Wt>=R.length){R.push(St),Dt=Wt;break}else if(R[Wt]===null){R[Wt]=St,Dt=Wt;break}if(Dt===-1)break}let yt=C[Dt];yt&&yt.connect(St)}}function J(nt,ct){ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let ct=nt.near,St=nt.far;d.texture!==null&&(d.depthNear>0&&(ct=d.depthNear),d.depthFar>0&&(St=d.depthFar)),tt.near=B.near=D.near=ct,tt.far=B.far=D.far=St,(I!==tt.near||j!==tt.far)&&(s.updateRenderState({depthNear:tt.near,depthFar:tt.far}),I=tt.near,j=tt.far),tt.layers.mask=nt.layers.mask|6,D.layers.mask=tt.layers.mask&-5,B.layers.mask=tt.layers.mask&-3;let Dt=nt.parent,yt=tt.cameras;J(tt,Dt);for(let Wt=0;Wt<yt.length;Wt++)J(yt[Wt],Dt);tt.projectionMatrix.copy(D.projectionMatrix),tt.projectionMatrixInverse.copy(D.projectionMatrixInverse),k===null&&nt.isPerspectiveCamera&&(k={camera:nt,fov:nt.fov,zoom:nt.zoom}),it(nt,tt,Dt)};function it(nt,ct,St){St===null?nt.matrix.copy(ct.matrixWorld):(nt.matrix.copy(St.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ct.projectionMatrix),nt.projectionMatrixInverse.copy(ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Wi*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(f===null&&c===null))return h},this.setFoveation=function(nt){h=nt,f!==null&&(f.fixedFoveation=nt),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=nt)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(tt)},this.getCameraTexture=function(nt){return p[nt]};let st=null;function bt(nt,ct){if(u=ct.getViewerPose(l||o),_=ct,u!==null){let St=u.views;c!==null&&(t.setRenderTargetFramebuffer(E,c.framebuffer),t.setRenderTarget(E));let Dt=!1;St.length!==tt.cameras.length&&(tt.cameras.length=0,Dt=!0);for(let zt=0;zt<St.length;zt++){let Zt=St[zt],re=null;if(c!==null)re=c.getViewport(Zt);else{let me=m.getViewSubImage(f,Zt);re=me.viewport,zt===0&&(t.setRenderTargetTextures(E,me.colorTexture,me.depthStencilTexture),t.setRenderTarget(E))}let Jt=V[zt];Jt===void 0&&(Jt=new Be,Jt.layers.enable(zt),Jt.viewport=new le,V[zt]=Jt),Jt.matrix.fromArray(Zt.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Zt.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(re.x,re.y,re.width,re.height),zt===0&&(tt.matrix.copy(Jt.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),Dt===!0&&tt.cameras.push(Jt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){m=n.getBinding();let zt=m.getDepthInformation(St[0]);zt&&zt.isValid&&zt.texture&&d.init(zt,s.renderState)}if(yt&&yt.includes("camera-access")&&v){t.state.unbindTexture(),m=n.getBinding();for(let zt=0;zt<St.length;zt++){let Zt=St[zt].camera;if(Zt){let re=p[Zt];re||(re=new Ts,p[Zt]=re);let Jt=m.getCameraImage(Zt);re.sourceTexture=Jt}}}}for(let St=0;St<C.length;St++){let Dt=R[St],yt=C[St];Dt!==null&&yt!==void 0&&yt.update(Dt,ct,l||o)}st&&st(nt,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),_=null}let Et=new Ah;Et.setAnimationLoop(bt),this.setAnimationLoop=function(nt){st=nt},this.dispose=function(){}}},zg=new ue,Oh=new Xt;Oh.set(-1,0,0,0,1,0,0,0,1);function kg(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,dl(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function s(d,p,M,A,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(d,p):p.isMeshLambertMaterial?(r(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(d,p),m(d,p)):p.isMeshPhongMaterial?(r(d,p),u(d,p),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(d,p),f(d,p),p.isMeshPhysicalMaterial&&c(d,p,E)):p.isMeshMatcapMaterial?(r(d,p),_(d,p)):p.isMeshDepthMaterial?r(d,p):p.isMeshDistanceMaterial?(r(d,p),v(d,p)):p.isMeshNormalMaterial?r(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?h(d,p,M,A):p.isSpriteMaterial?l(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===Ge&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===Ge&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);let M=t.get(p),A=M.envMap,E=M.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Oh),d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function h(d,p,M,A){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*M,d.scale.value=A*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function u(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function m(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function f(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function c(d,p,M){d.ior.value=p.ior,p.diffuseRoughness>0&&(d.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.retroreflectivity>0&&(d.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,p){p.matcap&&(d.matcap.value=p.matcap)}function v(d,p){let M=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gg(i,t,e,n){let s={},r={};function o(M,A){let E=A.program;n.uniformBlockBinding(M,E,s[M.id])}function a(M,A){let E=s[M.id];E===void 0&&(_(M),E=h(M),s[M.id]=E,M.addEventListener("dispose",d));let C=A.program;n.updateUBOMapping(M,C);let R=t.render.frame;r[M.id]!==R&&(l(M),r[M.id]=R)}function h(M){let A=i.createBuffer(),E=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function l(M){let A=s[M.id],E=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let R=0,x=E.length;R<x;R++){let w=E[R];if(Array.isArray(w))for(let k=0,D=w.length;k<D;k++)u(w[k],R,k,C);else u(w,R,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,E,C){if(f(M,A,E,C)===!0){let R=M.__offset,x=M.value;if(Array.isArray(x)){let w=0;for(let k=0;k<x.length;k++){let D=x[k],B=v(D,!0);m(D,M.__data,w),w+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,M.__data)}}function m(M,A,E){typeof M=="number"||typeof M=="boolean"?A[E]=M:M.isMatrix3?(A[E]=M.elements[0],A[E+1]=M.elements[1],A[E+2]=M.elements[2],A[E+3]=0,A[E+4]=M.elements[3],A[E+5]=M.elements[4],A[E+6]=M.elements[5],A[E+7]=0,A[E+8]=M.elements[6],A[E+9]=M.elements[7],A[E+10]=M.elements[8],A[E+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-E),E):M.toArray(A,E)}function f(M,A,E,C){let R=M.value,x=A+"_"+E;if(Array.isArray(R)){C[x]===void 0&&(C[x]=[]);let w=C[x],k=!1;for(let D=0;D<R.length;D++)c(R[D],w,D)===!0&&(k=!0);return k}return c(R,C,x)}function c(M,A,E){if(A[E]===void 0)return typeof M=="number"||typeof M=="boolean"?A[E]=M:ArrayBuffer.isView(M)?A[E]=M.slice():A[E]=M.clone(),!0;{let C=A[E];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return A[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function _(M){let A=M.uniforms,E=0,C=16;for(let x=0,w=A.length;x<w;x++){let k=Array.isArray(A[x])?A[x]:[A[x]];for(let D=0,B=k.length;D<B;D++){let V=k[D],tt=Array.isArray(V.value)?V.value:[V.value],I=Array.isArray(A[x])||Array.isArray(V.value),j=E;for(let X=0,at=tt.length;X<at;X++){let J=tt[X],it=v(J,I),st=E%C,bt=st%it.boundary,Et=st+bt;E+=bt,Et!==0&&C-Et<it.storage&&(E+=C-Et),X===0&&(j=E),E+=it.storage}let et=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new et((E-j)/Float32Array.BYTES_PER_ELEMENT),V.__offset=j}}let R=E%C;return R>0&&(E+=C-R),M.__size=E,M.__cache={},this}function v(M,A){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function d(M){let A=M.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:p}}var Vg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wn=null;function Hg(){return wn===null&&(wn=new kr(Vg,16,16,oi,pn),wn.name="DFG_LUT",wn.minFilter=ke,wn.magFilter=ke,wn.wrapS=_n,wn.wrapT=_n,wn.generateMipmaps=!1,wn.needsUpdate=!0),wn}var $o=class{constructor(t={}){let{canvas:e=Jc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:c=Qe}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let v=c,d=new Set([mo,po,fo]),p=new Set([Qe,dn,ts,bi,ho,uo]),M=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},C=null,R=null,x=[],w=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,B=!1,V=null,tt=null,I=null,j=null;this._outputColorSpace=Le;let et=0,X=0,at=null,J=-1,it=null,st=new le,bt=new le,Et=null,nt=new qt(0),ct=0,St=e.width,Dt=e.height,yt=1,Wt=null,pe=null,zt=new le(0,0,St,Dt),Zt=new le(0,0,St,Dt),re=!1,Jt=new Bn,me=new Gr,_e=!1,ve=!1,q=new ue,rt=new z,ft=new le,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function Ot(){return at===null?yt:1}let U=n;function kt(y,F){return e.getContext(y,F)}let Bt,Rt,lt,Ut,gt,At,S,g,N,Q,Y,b,P,L,O,Z,T,$,H,dt,ut,_t,Nt;try{let y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),U===null){let F="webgl2";if(U=kt(F,y),U===null)throw kt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(y){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),$t("WebGLRenderer: "+y.message),y}function Kt(){Bt=new tm(U),Bt.init(),ut=new Fg(U,Bt),Rt=new Hp(U,Bt,t,ut),lt=new Dg(U,Bt),Rt.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),tt=U.createFramebuffer(),I=U.createFramebuffer(),j=U.createFramebuffer(),Ut=new im(U),gt=new vg,At=new Ng(U,Bt,lt,gt,Rt,ut,Ut),S=new Qp(D),g=new sd(U),_t=new Gp(U,g),N=new em(U,g,Ut,_t),Q=new rm(U,N,g,_t,Ut),$=new sm(U,Rt,At),O=new Wp(gt),Y=new yg(D,S,Bt,Rt,_t,O),b=new kg(D,gt),P=new Mg,L=new Rg(Bt),T=new kp(D,S,lt,Q,_,h),Z=new Ig(D,Q,Rt),Nt=new Gg(U,Ut,Rt,lt),H=new Vp(U,Bt,Ut),dt=new nm(U,Bt,Ut),Ut.programs=Y.programs,D.capabilities=Rt,D.extensions=Bt,D.properties=gt,D.renderLists=P,D.shadowMap=Z,D.state=lt,D.info=Ut}v!==Qe&&(k=new am(v,e.width,e.height,a,s,r));let ot=new El(D,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=Bt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Bt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(y){y!==void 0&&(yt=y,this.setSize(St,Dt,!1))},this.getSize=function(y){return y.set(St,Dt)},this.setSize=function(y,F,K=!0){if(ot.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=y,Dt=F,e.width=Math.floor(y*yt),e.height=Math.floor(F*yt),K===!0&&(e.style.width=y+"px",e.style.height=F+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(St*yt,Dt*yt).floor()},this.setDrawingBufferSize=function(y,F,K){St=y,Dt=F,yt=K,e.width=Math.floor(y*K),e.height=Math.floor(F*K),this.setViewport(0,0,y,F)},this.setEffects=function(y){if(v===Qe){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let F=0;F<y.length;F++)if(y[F].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(st)},this.getViewport=function(y){return y.copy(zt)},this.setViewport=function(y,F,K,G){y.isVector4?zt.set(y.x,y.y,y.z,y.w):zt.set(y,F,K,G),lt.viewport(st.copy(zt).multiplyScalar(Ot()).round())},this.getScissor=function(y){return y.copy(Zt)},this.setScissor=function(y,F,K,G){y.isVector4?Zt.set(y.x,y.y,y.z,y.w):Zt.set(y,F,K,G),lt.scissor(bt.copy(Zt).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(y){lt.setScissorTest(re=y)},this.setOpaqueSort=function(y){Wt=y},this.setTransparentSort=function(y){pe=y},this.getClearColor=function(y){return y.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,K=!0){let G=0;if(y){let W=!1;if(at!==null){let Mt=at.texture.format;W=d.has(Mt)}if(W){let Mt=at.texture.type,Lt=p.has(Mt),vt=T.getClearColor(),Tt=T.getClearAlpha(),Ft=vt.r,jt=vt.g,ne=vt.b;Lt?(M[0]=Ft,M[1]=jt,M[2]=ne,M[3]=Tt,U.clearBufferuiv(U.COLOR,0,M)):(A[0]=Ft,A[1]=jt,A[2]=ne,A[3]=Tt,U.clearBufferiv(U.COLOR,0,A))}else G|=U.COLOR_BUFFER_BIT}F&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),V=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),T.dispose(),P.dispose(),L.dispose(),At.dispose(),gt.dispose(),S.dispose(),Q.dispose(),N.dispose(),_t.dispose(),Nt.dispose(),Y.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Dl),ot.removeEventListener("sessionend",Nl),li.stop()};function Ct(y){y.preventDefault(),al("WebGLRenderer: Context Lost."),B=!0}function Gt(){al("WebGLRenderer: Context Restored."),B=!1;let y=Ut.autoReset,F=Z.enabled,K=Z.autoUpdate,G=Z.needsUpdate,W=Z.type;Kt(),Ut.autoReset=y,Z.enabled=F,Z.autoUpdate=K,Z.needsUpdate=G,Z.type=W}function xt(y){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ee(y){let F=y.target;F.removeEventListener("dispose",ee),Se(F)}function Se(y){Rn(y),gt.remove(y)}function Rn(y){let F=gt.get(y).programs;F!==void 0&&(F.forEach(function(K){Y.releaseProgram(K)}),y.isShaderMaterial&&Y.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,K,G,W,Mt){F===null&&(F=mt);let Lt=W.isMesh&&W.matrixWorld.determinantAffine()<0,vt=ru(y,F,K,G,W);lt.setMaterial(G,Lt);let Tt=K.index,Ft=1;if(G.wireframe===!0){if(Tt=N.getWireframeAttribute(K),Tt===void 0)return;Ft=2}let jt=K.drawRange,ne=K.attributes.position,Pt=jt.start*Ft,ie=(jt.start+jt.count)*Ft;Mt!==null&&(Pt=Math.max(Pt,Mt.start*Ft),ie=Math.min(ie,(Mt.start+Mt.count)*Ft)),Tt!==null?(Pt=Math.max(Pt,0),ie=Math.min(ie,Tt.count)):ne!=null&&(Pt=Math.max(Pt,0),ie=Math.min(ie,ne.count));let Me=ie-Pt;if(Me<0||Me===1/0)return;_t.setup(W,G,vt,K,Tt);let ge,de=H;if(Tt!==null&&(ge=g.get(Tt),de=dt,de.setIndex(ge)),W.isMesh)G.wireframe===!0?(lt.setLineWidth(G.wireframeLinewidth*Ot()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(W.isLine){let Pe=G.linewidth;Pe===void 0&&(Pe=1),lt.setLineWidth(Pe*Ot()),W.isLineSegments?de.setMode(U.LINES):W.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else W.isPoints?de.setMode(U.POINTS):W.isSprite&&de.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Pe=W._multiDrawStarts,It=W._multiDrawCounts,Oe=W._multiDrawCount,ae=Tt?g.get(Tt).bytesPerElement:1,ci=gt.get(G).currentProgram.getUniforms();for(let Ie=0;Ie<Oe;Ie++)ci.setValue(U,"_gl_DrawID",Ie),de.render(Pe[Ie]/ae,It[Ie])}else if(W.isInstancedMesh)de.renderInstances(Pt,Me,W.count);else if(K.isInstancedBufferGeometry){let Pe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,It=Math.min(K.instanceCount,Pe);de.renderInstances(Pt,Me,It)}else de.render(Pt,Me)};function Il(y,F,K,G){V!==null&&y.isNodeMaterial&&V.setObject(G,y),_e===!0&&O.setState(y,K,!1),y.transparent===!0&&y.side===je&&y.forceSinglePass===!1?(y.side=Ge,y.needsUpdate=!0,rs(y,F,G),y.side=Mn,y.needsUpdate=!0,rs(y,F,G),y.side=je):rs(y,F,G)}this.compile=function(y,F,K=null){K===null&&(K=y),V!==null&&V.renderStart(y,F,K),R=L.get(K),R.init(F),w.push(R),K.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(R.pushLight(W),W.castShadow&&R.pushShadow(W))}),y!==K&&y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(R.pushLight(W),W.castShadow&&R.pushShadow(W))}),R.setupLights(),V!==null&&V.updateLights(R.state.lightsArray),ve=this.localClippingEnabled,_e=O.init(this.clippingPlanes,ve),_e===!0&&O.setGlobalState(this.clippingPlanes,F),V!==null&&Z.render(R.state.shadowsArray,K,F);let G=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Mt=W.material;if(Mt)if(Array.isArray(Mt))for(let Lt=0;Lt<Mt.length;Lt++){let vt=Mt[Lt];Il(vt,K,F,W),G.add(vt)}else Il(Mt,K,F,W),G.add(Mt)}),R=w.pop(),V!==null&&V.renderEnd(),G},this.compileAsync=function(y,F,K=null){let G=this.compile(y,F,K);return new Promise(W=>{function Mt(){if(G.forEach(function(Lt){let Tt=gt.get(Lt).currentProgram;(Tt===void 0||Tt.isReady())&&G.delete(Lt)}),G.size===0){W(y);return}setTimeout(Mt,10)}Bt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ra=null;function iu(y){ra&&ra(y)}function Dl(){li.stop()}function Nl(){li.start()}let li=new Ah;li.setAnimationLoop(iu),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(y){ra=y,ot.setAnimationLoop(y),y===null?li.stop():li.start()},ot.addEventListener("sessionstart",Dl),ot.addEventListener("sessionend",Nl),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;V!==null&&V.renderStart(y,F);let K=ot.enabled===!0&&ot.isPresenting===!0,G=k!==null&&(at===null||K)&&k.begin(D,at);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(F),F=ot.getCamera()),y.isScene===!0&&y.onBeforeRender(D,y,F,at),R=L.get(y,w.length),R.init(F),R.state.textureUnits=At.getTextureUnits(),w.push(R),q.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?me.setFromArrayCamera(F):Jt.setFromProjectionMatrix(q,sn,F.reversedDepth),ve=this.localClippingEnabled,_e=O.init(this.clippingPlanes,ve),C=P.get(y,x.length),C.init(),x.push(C),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Lt=D.xr.getDepthSensingMesh();Lt!==null&&oa(Lt,F,-1/0,D.sortObjects)}oa(y,F,0,D.sortObjects),C.finish(),V!==null&&V.updateLights(R.state.lightsArray),D.sortObjects===!0&&C.sort(Wt,pe),ht=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,ht&&T.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),_e===!0&&O.beginShadows();let W=R.state.shadowsArray;if(Z.render(W,y,F),_e===!0&&O.endShadows(),(G&&k.hasRenderPass())===!1){let Lt=C.opaque,vt=C.transmissive;if(R.setupLights(),F.isArrayCamera){let Tt=F.cameras;if(vt.length>0)for(let Ft=0,jt=Tt.length;Ft<jt;Ft++){let ne=Tt[Ft];Ol(Lt,vt,y,ne)}ht&&T.render(y);for(let Ft=0,jt=Tt.length;Ft<jt;Ft++){let ne=Tt[Ft];Fl(C,y,ne,ne.viewport)}}else vt.length>0&&Ol(Lt,vt,y,F),ht&&T.render(y),Fl(C,y,F)}at!==null&&X===0&&(At.updateMultisampleRenderTarget(at),At.updateRenderTargetMipmap(at)),G&&k.end(D),y.isScene===!0&&y.onAfterRender(D,y,F),_t.resetDefaultState(),J=-1,it=null,w.pop(),w.length>0?(R=w[w.length-1],At.setTextureUnits(R.state.textureUnits),_e===!0&&O.setGlobalState(D.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,V!==null&&V.renderEnd()};function oa(y,F,K,G){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)K=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)R.pushLight(y),y.castShadow&&R.pushShadow(y);else if(y.isSprite){let Lt=F.isArrayCamera?me:Jt;if(!y.frustumCulled||y.intersectsFrustum(Lt)){G&&ft.setFromMatrixPosition(y.matrixWorld).applyMatrix4(q);let vt=Q.update(y),Tt=y.material;Tt.visible&&C.push(y,vt,Tt,K,ft.z,null,F)}}else if(y.isMesh||y.isLine||y.isPoints){let Lt=F.isArrayCamera?me:Jt;if(!y.frustumCulled||y.intersectsFrustum(Lt)){let vt=Q.update(y),Tt=y.material;if(G&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),ft.copy(y.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ft.copy(vt.boundingSphere.center)),ft.applyMatrix4(y.matrixWorld).applyMatrix4(q)),Array.isArray(Tt)){let Ft=vt.groups;for(let jt=0,ne=Ft.length;jt<ne;jt++){let Pt=Ft[jt],ie=Tt[Pt.materialIndex];ie&&ie.visible&&C.push(y,vt,ie,K,ft.z,Pt,F)}}else Tt.visible&&C.push(y,vt,Tt,K,ft.z,null,F)}}}let Mt=y.children;for(let Lt=0,vt=Mt.length;Lt<vt;Lt++)oa(Mt[Lt],F,K,G)}function Fl(y,F,K,G){let{opaque:W,transmissive:Mt,transparent:Lt}=y;R.setupLightsView(K),_e===!0&&O.setGlobalState(D.clippingPlanes,K),G&&lt.viewport(st.copy(G)),W.length>0&&js(W,F,K),Mt.length>0&&js(Mt,F,K),Lt.length>0&&js(Lt,F,K),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Ol(y,F,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[G.id]===void 0){let Pt=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[G.id]=new $e(1,1,{generateMipmaps:!0,type:Pt?pn:Qe,minFilter:kn,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let Mt=R.state.transmissionRenderTarget[G.id],Lt=G.viewport||st;Mt.setSize(Lt.z*D.transmissionResolutionScale,Lt.w*D.transmissionResolutionScale);let vt=D.getRenderTarget(),Tt=D.getActiveCubeFace(),Ft=D.getActiveMipmapLevel();D.setRenderTarget(Mt),D.getClearColor(nt),ct=D.getClearAlpha(),ct<1&&D.setClearColor(16777215,.5),D.clear(),ht&&T.render(K);let jt=D.toneMapping;D.toneMapping=bn;let ne=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),R.setupLightsView(G),_e===!0&&O.setGlobalState(D.clippingPlanes,G),js(y,K,G),At.updateMultisampleRenderTarget(Mt),At.updateRenderTargetMipmap(Mt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ie=0,Me=F.length;ie<Me;ie++){let ge=F[ie],{object:de,geometry:Pe,material:It,group:Oe}=ge;if(It.side===je&&de.layers.test(G.layers)){let ae=It.side;It.side=Ge,It.needsUpdate=!0,Bl(de,K,G,Pe,It,Oe),It.side=ae,It.needsUpdate=!0,Pt=!0}}Pt===!0&&(At.updateMultisampleRenderTarget(Mt),At.updateRenderTargetMipmap(Mt))}D.setRenderTarget(vt,Tt,Ft),D.setClearColor(nt,ct),ne!==void 0&&(G.viewport=ne),D.toneMapping=jt}function js(y,F,K){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,Mt=y.length;W<Mt;W++){let Lt=y[W],{object:vt,geometry:Tt,group:Ft}=Lt,jt=Lt.material;jt.allowOverride===!0&&G!==null&&(jt=G),vt.layers.test(K.layers)&&Bl(vt,F,K,Tt,jt,Ft)}}function Bl(y,F,K,G,W,Mt){V!==null&&W.isNodeMaterial&&V.setObject(y,W),y.onBeforeRender(D,F,K,G,W,Mt),y.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(D,F,K,G,y,Mt),W.transparent===!0&&W.side===je&&W.forceSinglePass===!1?(W.side=Ge,W.needsUpdate=!0,D.renderBufferDirect(K,F,G,W,y,Mt),W.side=Mn,W.needsUpdate=!0,D.renderBufferDirect(K,F,G,W,y,Mt),W.side=je):D.renderBufferDirect(K,F,G,W,y,Mt),y.onAfterRender(D,F,K,G,W,Mt)}function zl(y){let F=0;for(let K of y)K.texture!==null&&F++;return F}function rs(y,F,K){F.isScene!==!0&&(F=mt);let G=gt.get(y),W=R.state.lights,Mt=R.state.shadowsArray,Lt=W.state.version,vt=Y.getParameters(y,W.state,Mt,F,K,R.state.lightProbeGridArray),Tt=Y.getProgramCacheKey(vt),Ft=G.programs;G.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let jt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;G.envMap=S.get(y.envMap||G.environment,jt),G.envMapRotation=G.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Ft===void 0&&(y.addEventListener("dispose",ee),Ft=new Map,G.programs=Ft,G.programVariants=new Map);let ne=Ft.get(Tt);if(ne!==void 0){if(G.currentProgram===ne&&G.lightsStateVersion===Lt)return Gl(y,vt),ne}else vt.uniforms=Y.getUniforms(y),V!==null&&y.isNodeMaterial&&V.build(y,K,vt),y.onBeforeCompile(vt,D),ne=Y.acquireProgram(vt,Tt),Ft.set(Tt,ne),G.uniforms=vt.uniforms;let Pt=G.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Pt.clippingPlanes=O.uniform),Gl(y,vt),G.needsLights=au(y),G.lightsStateVersion=Lt,G.needsLights&&(Pt.ambientLightColor.value=W.state.ambient,Pt.lightProbe.value=W.state.probe,Pt.sunLights.value=W.state.sun,Pt.sunLightShadows.value=W.state.sunShadow,Pt.directionalLights.value=W.state.directional,Pt.directionalLightShadows.value=W.state.directionalShadow,Pt.spotLights.value=W.state.spot,Pt.spotLightShadows.value=W.state.spotShadow,Pt.rectAreaLights.value=W.state.rectArea,Pt.ltc_1.value=W.state.rectAreaLTC1,Pt.ltc_2.value=W.state.rectAreaLTC2,Pt.pointLights.value=W.state.point,Pt.pointLightShadows.value=W.state.pointShadow,Pt.hemisphereLights.value=W.state.hemi,Pt.sunShadowMatrix.value=W.state.sunShadowMatrix,Pt.sunShadowCascade.value=W.state.sunShadowCascade,Pt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Pt.spotLightMatrix.value=W.state.spotLightMatrix,Pt.spotLightMap.value=W.state.spotLightMap,Pt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=zl(R.state.lightProbeGridArray),G.currentProgram=ne,G.uniformsList=null,ne}function su(y,F,K,G,W){let Mt=gt.get(y),Lt=Mt.currentProgram.id+","+G+","+W,vt=Mt.programVariants.get(Lt);return vt===void 0?(vt=rs(y,F,K),Mt.programVariants.set(Lt,vt)):(Mt.currentProgram=vt,Mt.uniformsList=null,Mt.outputColorSpace=G,Mt.toneMapping=W),vt}function kl(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=ns.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Gl(y,F){let K=gt.get(y);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function ru(y,F,K,G,W){F.isScene!==!0&&(F=mt),At.resetTextureUnits();let Mt=F.fog,Lt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,vt=at===null?D.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:se.workingColorSpace,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ft=S.get(G.envMap||Lt,Tt),jt=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ne=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pt=!!K.morphAttributes.position,ie=!!K.morphAttributes.normal,Me=!!K.morphAttributes.color,ge=bn;G.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ge=D.toneMapping);let de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Pe=de!==void 0?de.length:0,It=gt.get(G),Oe=R.state.lights;if(_e===!0&&(ve===!0||y!==it)){let ye=y===it&&G.id===J;O.setState(G,y,ye)}let ae=!1,ci=!1;G.version===It.__version?It.needsLights&&It.lightsStateVersion!==Oe.state.version||W.isBatchedMesh&&It.batching===!1||!W.isBatchedMesh&&It.batching===!0||W.isBatchedMesh&&It.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&It.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&It.instancing===!1||!W.isInstancedMesh&&It.instancing===!0||W.isSkinnedMesh&&It.skinning===!1||!W.isSkinnedMesh&&It.skinning===!0||W.isInstancedMesh&&It.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&It.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&It.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&It.instancingMorph===!1&&W.morphTexture!==null||It.envMap!==Ft||G.fog===!0&&It.fog!==Mt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==O.numPlanes||It.numIntersection!==O.numIntersection)||It.vertexAlphas!==jt||It.vertexTangents!==ne||It.morphTargets!==Pt||It.morphNormals!==ie||It.morphColors!==Me||It.morphTargetsCount!==Pe||It.numLightProbeGrids!==zl(R.state.lightProbeGridArray)?ae=!0:(It.outputColorSpace!==vt||It.toneMapping!==ge)&&(ci=!0):(ae=!0,It.__version=G.version);let Ie=It.currentProgram;(ae===!0||ci===!0)&&(Ie=ci===!0?su(G,F,W,vt,ge):rs(G,F,W),V&&G.isNodeMaterial&&V.onUpdateProgram(G,Ie,It));let Qs=!1,qn=!1,hi=!1,oe=Ie.getUniforms(),Ue=It.uniforms;if(lt.useProgram(Ie.program)&&(Qs=!0,qn=!0,hi=!0),G.id!==J&&(J=G.id,qn=!0),Qs||it!==y){lt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),oe.setValue(U,"projectionMatrix",y.projectionMatrix),oe.setValue(U,"viewMatrix",y.matrixWorldInverse);let Ae=oe.map.cameraPosition;Ae!==void 0&&Ae.setValue(U,rt.setFromMatrixPosition(y.matrixWorld)),Rt.logarithmicDepthBuffer&&oe.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&oe.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),it!==y&&(it=y,qn=!0,hi=!0)}if(It.needsLights&&(Oe.state.sunShadowMap.length>0&&oe.setValue(U,"sunShadowMap",Oe.state.sunShadowMap,At),Oe.state.directionalShadowMap.length>0&&oe.setValue(U,"directionalShadowMap",Oe.state.directionalShadowMap,At),Oe.state.spotShadowMap.length>0&&oe.setValue(U,"spotShadowMap",Oe.state.spotShadowMap,At),Oe.state.pointShadowMap.length>0&&oe.setValue(U,"pointShadowMap",Oe.state.pointShadowMap,At)),W.isSkinnedMesh){oe.setOptional(U,W,"bindMatrix"),oe.setOptional(U,W,"bindMatrixInverse");let ye=W.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),oe.setValue(U,"boneTexture",ye.boneTexture,At))}W.isBatchedMesh&&(oe.setOptional(U,W,"batchingTexture"),oe.setValue(U,"batchingTexture",W._matricesTexture,At),oe.setOptional(U,W,"batchingIdTexture"),oe.setValue(U,"batchingIdTexture",W._indirectTexture,At),oe.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&oe.setValue(U,"batchingColorTexture",W._colorsTexture,At));let on=K.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&$.update(W,K,Ie),(qn||It.receiveShadow!==W.receiveShadow)&&(It.receiveShadow=W.receiveShadow,oe.setValue(U,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Ue.envMapIntensity.value=F.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=Hg()),qn){if(oe.setValue(U,"toneMappingExposure",D.toneMappingExposure),It.needsLights&&ou(Ue,hi),Mt&&G.fog===!0&&b.refreshFogUniforms(Ue,Mt),b.refreshMaterialUniforms(Ue,G,yt,Dt,R.state.transmissionRenderTarget[y.id]),It.needsLights&&It.numLightProbeGrids>0){let ye=E,Ae=0;for(let Cn of R.state.lightProbeGridArray)Cn.texture!==null&&(ye.textures[Ae]=Cn.texture,ye.min[Ae]=Cn.boundingBox.min,ye.max[Ae]=Cn.boundingBox.max,ye.resolution[Ae]=Cn.resolution,Ae++);for(let Cn in ye)ye[Cn].length=Ae;Ue.probesSH.value=ye.textures,Ue.probesMin.value=ye.min,Ue.probesMax.value=ye.max,Ue.probesResolution.value=ye.resolution}ns.upload(U,kl(It),Ue,At)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ns.upload(U,kl(It),Ue,At),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&oe.setValue(U,"center",W.center),oe.setValue(U,"modelViewMatrix",W.modelViewMatrix),oe.setValue(U,"normalMatrix",W.normalMatrix),oe.setValue(U,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let ye=G.uniformsGroups;for(let Ae=0,Cn=ye.length;Ae<Cn;Ae++){let Hl=ye[Ae];Nt.update(Hl,Ie),Nt.bind(Hl,Ie)}}return Ie}function ou(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.sunLights.needsUpdate=F,y.sunLightShadows.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function au(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(y,F,K){let G=gt.get(y);G.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),gt.get(y.texture).__webglTexture=F,gt.get(y.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let K=gt.get(y);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(y,F=0,K=0){at=y,et=F,X=K;let G=null,W=!1,Mt=!1;if(y){let vt=gt.get(y);if(vt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(U.FRAMEBUFFER,vt.__webglFramebuffer),st.copy(y.viewport),bt.copy(y.scissor),Et=y.scissorTest,lt.viewport(st),lt.scissor(bt),lt.setScissorTest(Et),J=-1;return}else if(vt.__webglFramebuffer===void 0)At.setupRenderTarget(y);else if(vt.__hasExternalTextures)At.rebindTextures(y,gt.get(y.texture).__webglTexture,gt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let jt=y.depthTexture;if(vt.__boundDepthTexture!==jt){if(jt!==null&&gt.has(jt)&&(y.width!==jt.image.width||y.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(y)}}let Tt=y.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(Mt=!0);let Ft=gt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?G=Ft[F][K]:G=Ft[F],W=!0):y.samples>0&&At.useMultisampledRTT(y)===!1?G=gt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ft)?G=Ft[K]:G=Ft,st.copy(y.viewport),bt.copy(y.scissor),Et=y.scissorTest}else st.copy(zt).multiplyScalar(yt).floor(),bt.copy(Zt).multiplyScalar(yt).floor(),Et=re;if(K!==0&&(G=tt),lt.bindFramebuffer(U.FRAMEBUFFER,G)&&lt.drawBuffers(y,G),lt.viewport(st),lt.scissor(bt),lt.setScissorTest(Et),W){let vt=gt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,K)}else if(Mt){let vt=F;for(let Tt=0;Tt<y.textures.length;Tt++){let Ft=gt.get(y.textures[Tt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Tt,Ft.__webglTexture,K,vt)}}else if(y!==null&&K!==0){let vt=gt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vt.__webglTexture,K)}J=-1};function Vl(y){let F=gt.get(y);return(F.__readFormat!==y.format||F.__readType!==y.type)&&(F.__readFormat=y.format,F.__readType=y.type,F.__formatReadable=Rt.textureFormatReadable(y.format),F.__typeReadable=Rt.textureTypeReadable(y.type)),F}this.readRenderTargetPixels=function(y,F,K,G,W,Mt,Lt,vt=0){if(!(y&&y.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){lt.bindFramebuffer(U.FRAMEBUFFER,Tt);try{let Ft=y.textures[vt],jt=Ft.format,ne=Ft.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let Pt=Vl(Ft);if(Pt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-G&&K>=0&&K<=y.height-W&&U.readPixels(F,K,G,W,ut.convert(jt),ut.convert(ne),Mt)}finally{let Ft=at!==null?gt.get(at).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(y,F,K,G,W,Mt,Lt,vt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=gt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Lt!==void 0&&(Tt=Tt[Lt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(F>=0&&F<=y.width-G&&K>=0&&K<=y.height-W){lt.bindFramebuffer(U.FRAMEBUFFER,Tt);let Ft=y.textures[vt],jt=Ft.format,ne=Ft.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+vt);let Pt=Vl(Ft);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.bufferData(U.PIXEL_PACK_BUFFER,Mt.byteLength,U.STREAM_READ),U.readPixels(F,K,G,W,ut.convert(jt),ut.convert(ne),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Me=at!==null?gt.get(at).__webglFramebuffer:null;lt.bindFramebuffer(U.FRAMEBUFFER,Me);let ge=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await jc(U,ge,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ie),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Mt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ie),U.deleteSync(ge),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,K=0){let G=Math.pow(2,-K),W=Math.floor(y.image.width*G),Mt=Math.floor(y.image.height*G),Lt=F!==null?F.x:0,vt=F!==null?F.y:0;At.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Lt,vt,W,Mt),lt.unbindTexture()},this.copyTextureToTexture=function(y,F,K=null,G=null,W=0,Mt=0){let Lt,vt,Tt,Ft,jt,ne,Pt,ie,Me,ge=y.isCompressedTexture?y.mipmaps[Mt]:y.image;if(K!==null)Lt=K.max.x-K.min.x,vt=K.max.y-K.min.y,Tt=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,jt=K.min.y,ne=K.isBox3?K.min.z:0;else{let oe=Math.pow(2,-W);Lt=Math.floor(ge.width*oe),vt=Math.floor(ge.height*oe),y.isDataArrayTexture?Tt=ge.depth:y.isData3DTexture?Tt=Math.floor(ge.depth*oe):Tt=1,Ft=0,jt=0,ne=0}G!==null?(Pt=G.x,ie=G.y,Me=G.z):(Pt=0,ie=0,Me=0);let de=ut.convert(F.format),Pe=ut.convert(F.type),It;F.isData3DTexture?(At.setTexture3D(F,0),It=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(At.setTexture2DArray(F,0),It=U.TEXTURE_2D_ARRAY):(At.setTexture2D(F,0),It=U.TEXTURE_2D),lt.activeTexture(U.TEXTURE0),lt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),lt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),lt.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let Oe=lt.getParameter(U.UNPACK_ROW_LENGTH),ae=lt.getParameter(U.UNPACK_IMAGE_HEIGHT),ci=lt.getParameter(U.UNPACK_SKIP_PIXELS),Ie=lt.getParameter(U.UNPACK_SKIP_ROWS),Qs=lt.getParameter(U.UNPACK_SKIP_IMAGES);lt.pixelStorei(U.UNPACK_ROW_LENGTH,ge.width),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ge.height),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ft),lt.pixelStorei(U.UNPACK_SKIP_ROWS,jt),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,ne);let qn=y.isDataArrayTexture||y.isData3DTexture,hi=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let oe=gt.get(y),Ue=gt.get(F),on=gt.get(oe.__renderTarget),ye=gt.get(Ue.__renderTarget);lt.bindFramebuffer(U.READ_FRAMEBUFFER,on.__webglFramebuffer),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ae=0;Ae<Tt;Ae++)qn&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(y).__webglTexture,W,ne+Ae),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(F).__webglTexture,Mt,Me+Ae)),U.blitFramebuffer(Ft,jt,Ft+Lt,jt+vt,Pt,ie,Pt+Lt,ie+vt,U.DEPTH_BUFFER_BIT,U.NEAREST);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||gt.has(y)){let oe=gt.get(y),Ue=gt.get(F);lt.bindFramebuffer(U.READ_FRAMEBUFFER,I),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,j);for(let on=0;on<Tt;on++)qn?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,oe.__webglTexture,W,ne+on):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,oe.__webglTexture,W),hi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ue.__webglTexture,Mt,Me+on):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,Mt),W!==0?U.blitFramebuffer(Ft,jt,Ft+Lt,jt+vt,Pt,ie,Pt+Lt,ie+vt,U.COLOR_BUFFER_BIT,U.NEAREST):hi?U.copyTexSubImage3D(It,Mt,Pt,ie,Me+on,Ft,jt,Lt,vt):U.copyTexSubImage2D(It,Mt,Pt,ie,Ft,jt,Lt,vt);lt.bindFramebuffer(U.READ_FRAMEBUFFER,null),lt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else hi?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(It,Mt,Pt,ie,Me,Lt,vt,Tt,de,Pe,ge.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(It,Mt,Pt,ie,Me,Lt,vt,Tt,de,ge.data):U.texSubImage3D(It,Mt,Pt,ie,Me,Lt,vt,Tt,de,Pe,ge):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Mt,Pt,ie,Lt,vt,de,Pe,ge.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Mt,Pt,ie,ge.width,ge.height,de,ge.data):U.texSubImage2D(U.TEXTURE_2D,Mt,Pt,ie,Lt,vt,de,Pe,ge);lt.pixelStorei(U.UNPACK_ROW_LENGTH,Oe),lt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),lt.pixelStorei(U.UNPACK_SKIP_PIXELS,ci),lt.pixelStorei(U.UNPACK_SKIP_ROWS,Ie),lt.pixelStorei(U.UNPACK_SKIP_IMAGES,Qs),Mt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(It),lt.unbindTexture()},this.initRenderTarget=function(y){gt.get(y).__webglFramebuffer===void 0&&At.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?At.setTextureCube(y,0):y.isData3DTexture?At.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?At.setTexture2DArray(y,0):At.setTexture2D(y,0),lt.unbindTexture()},this.resetState=function(){et=0,X=0,at=null,lt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var zh={type:"change"},Al={type:"start"},Gh={type:"end"},jo=new gi,kh=new Ye,Wg=Math.cos(70*ul.DEG2RAD),Te=new z,We=2*Math.PI,ce={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Tl=1e-6,Qo=class extends Cs{constructor(t,e=null){super(t,e),this.state=ce.NONE,this.target=new z,this.cursor=new z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:si.ROTATE,MIDDLE:si.DOLLY,RIGHT:si.PAN},this.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new z,this._lastQuaternion=new Ze,this._lastTargetPosition=new z,this._quat=new Ze().setFromUnitVectors(t.up,new z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $i,this._sphericalDelta=new $i,this._scale=1,this._panOffset=new z,this._rotateStart=new Ht,this._rotateEnd=new Ht,this._rotateDelta=new Ht,this._panStart=new Ht,this._panEnd=new Ht,this._panDelta=new Ht,this._dollyStart=new Ht,this._dollyEnd=new Ht,this._dollyDelta=new Ht,this._dollyDirection=new z,this._mouse=new Ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qg.bind(this),this._onPointerDown=Xg.bind(this),this._onPointerUp=Yg.bind(this),this._onContextMenu=t0.bind(this),this._onMouseWheel=Jg.bind(this),this._onKeyDown=Kg.bind(this),this._onTouchStart=jg.bind(this),this._onTouchMove=Qg.bind(this),this._onMouseDown=Zg.bind(this),this._onMouseMove=$g.bind(this),this._interceptControlDown=e0.bind(this),this._interceptControlUp=n0.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ce.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(zh),this.update(),this.state=ce.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Te.copy(e).sub(this.target),Te.applyQuaternion(this._quat),this._spherical.setFromVector3(Te),this.autoRotate&&this.state===ce.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=We:n>Math.PI&&(n-=We),s<-Math.PI?s+=We:s>Math.PI&&(s-=We),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Te.setFromSpherical(this._spherical),Te.applyQuaternion(this._quatInverse),e.copy(this.target).add(Te),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Te.length();o=this._clampDistance(a*this._scale);let h=a-o;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let a=new z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let l=new z(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Te.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(jo.origin.copy(this.object.position),jo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jo.direction))<Wg?this.object.lookAt(this.target):(kh.setFromNormalAndCoplanarPoint(this.object.up,this.target),jo.intersectPlane(kh,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Tl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Tl||this._lastTargetPosition.distanceToSquared(this.target)>Tl?(this.dispatchEvent(zh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?We/60*this.autoRotateSpeed*t:We/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Te.setFromMatrixColumn(e,0),Te.multiplyScalar(-t),this._panOffset.add(Te)}_panUp(t,e){this.screenSpacePanning===!0?Te.setFromMatrixColumn(e,1):(Te.setFromMatrixColumn(e,0),Te.crossVectors(this.object.up,Te)),Te.multiplyScalar(t),this._panOffset.add(Te)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Te.copy(s).sub(this.target);let r=Te.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-We*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(We*this._rotateDelta.x/e.clientHeight),this._rotateUp(We*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Xg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Yg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gh),this.state=ce.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case si.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ce.DOLLY;break;case si.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}break;case si.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ce.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ce.PAN}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(Al)}function $g(i){switch(this.state){case ce.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ce.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ce.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Jg(i){this.enabled===!1||this.enableZoom===!1||this.state!==ce.NONE||(i.preventDefault(),this.dispatchEvent(Al),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Gh))}function Kg(i){this.enabled!==!1&&this._handleKeyDown(i)}function jg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ri.ROTATE:if(this.enableRotate===!1){this.state=ce.NONE;break}this._handleTouchStartRotate(i),this.state=ce.TOUCH_ROTATE;break;case ri.PAN:if(this.enablePan===!1){this.state=ce.NONE;break}this._handleTouchStartPan(i),this.state=ce.TOUCH_PAN;break;default:this.state=ce.NONE}break;case 2:switch(this.touches.TWO){case ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ce.TOUCH_DOLLY_PAN;break;case ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ce.TOUCH_DOLLY_ROTATE;break;default:this.state=ce.NONE}break;default:this.state=ce.NONE}this.state!==ce.NONE&&this.dispatchEvent(Al)}function Qg(i){switch(this._trackPointer(i),this.state){case ce.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ce.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ce.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ce.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ce.NONE}}function t0(i){this.enabled!==!1&&i.preventDefault()}function e0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function n0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Rl=class{constructor(){this.id=0,this.object=null,this.z=0,this.renderOrder=0}},Vs=class{constructor(){this.id=0,this.v1=new Hn,this.v2=new Hn,this.v3=new Hn,this.normalModel=new z,this.vertexNormalsModel=[new z,new z,new z],this.vertexNormalsLength=0,this.color=new qt,this.material=null,this.uvs=[new Ht,new Ht,new Ht],this.z=0,this.renderOrder=0}},Hn=class{constructor(){this.position=new z,this.positionWorld=new z,this.positionScreen=new le,this.visible=!0}copy(t){this.positionWorld.copy(t.positionWorld),this.positionScreen.copy(t.positionScreen)}},Hs=class{constructor(){this.id=0,this.v1=new Hn,this.v2=new Hn,this.vertexColors=[new qt,new qt],this.material=null,this.z=0,this.renderOrder=0}},Ws=class{constructor(){this.id=0,this.object=null,this.x=0,this.y=0,this.z=0,this.rotation=0,this.scale=new Ht,this.material=null,this.renderOrder=0}},ta=class{constructor(){let t,e,n=0,s,r,o=0,a,h,l=0,u,m,f=0,c,_,v=0,d,p=[],M=[],A={objects:[],lights:[],elements:[]},E=new z,C=new le,R=new un(new z(-1,-1,-1),new z(1,1,1)),x=new un,w=new Array(3),k=new ue,D=new ue,B=new ue,V=new Bn,tt=[],I=[],j=[],et=[],X=[],at=[],J=new le,it=new le,st=new le,bt=[],Et=[null,null,null],nt=[{sign:1},{sign:-1}];function ct(){let q=[],rt=[],ft=[],mt=null,ht=new Xt;function Ot(g){mt=g,ht.getNormalMatrix(mt.matrixWorld),q.length=0,rt.length=0,ft.length=0}function U(g){let N=g.position,Q=g.positionWorld,Y=g.positionScreen;Q.copy(N).applyMatrix4(d),Y.copy(Q).applyMatrix4(D);let b=1/Y.w;Y.x*=b,Y.y*=b,Y.z*=b,g.visible=Y.x>=-1&&Y.x<=1&&Y.y>=-1&&Y.y<=1&&Y.z>=-1&&Y.z<=1}function kt(g,N,Q){s=zt(),s.position.set(g,N,Q),U(s)}function Bt(g,N,Q){q.push(g,N,Q)}function Rt(g,N,Q){rt.push(g,N,Q)}function lt(g,N){ft.push(g,N)}function Ut(g,N,Q){return g.visible===!0||N.visible===!0||Q.visible===!0?!0:(w[0]=g.positionScreen,w[1]=N.positionScreen,w[2]=Q.positionScreen,R.intersectsBox(x.setFromPoints(w)))}function gt(g,N,Q){return(Q.positionScreen.x-g.positionScreen.x)*(N.positionScreen.y-g.positionScreen.y)-(Q.positionScreen.y-g.positionScreen.y)*(N.positionScreen.x-g.positionScreen.x)<0}function At(g,N){let Q=I[g],Y=I[N];Q.positionScreen.copy(Q.position).applyMatrix4(B),Y.positionScreen.copy(Y.position).applyMatrix4(B),ve(Q.positionScreen,Y.positionScreen)===!0&&(Q.positionScreen.multiplyScalar(1/Q.positionScreen.w),Y.positionScreen.multiplyScalar(1/Y.positionScreen.w),u=re(),u.id=mt.id,u.v1.copy(Q),u.v2.copy(Y),u.z=Math.max(Q.positionScreen.z,Y.positionScreen.z),u.renderOrder=mt.renderOrder,u.material=mt.material,mt.material.vertexColors&&(u.vertexColors[0].fromArray(rt,g*3),u.vertexColors[1].fromArray(rt,N*3)),A.elements.push(u))}function S(g,N,Q,Y){let b=I[g],P=I[N],L=I[Q],O=b.positionScreen.w,Z=P.positionScreen.w,T=L.positionScreen.w,$=O*(b.positionScreen.z+1),H=Z*(P.positionScreen.z+1),dt=T*(L.positionScreen.z+1),ut=O*(1-b.positionScreen.z),_t=Z*(1-P.positionScreen.z),Nt=T*(1-L.positionScreen.z);if($<0&&H<0&&dt<0||ut<0&&_t<0&&Nt<0)return;if($>=0&&H>=0&&dt>=0&&ut>=0&&_t>=0&&Nt>=0){if(Ut(b,P,L)===!1)return;if(Y.side===je||gt(b,P,L)===!0){a=Zt(),a.id=mt.id,a.v1.copy(b),a.v2.copy(P),a.v3.copy(L),a.z=(b.positionScreen.z+P.positionScreen.z+L.positionScreen.z)/3,a.renderOrder=mt.renderOrder,E.subVectors(L.position,P.position),C.subVectors(b.position,P.position),E.cross(C),a.normalModel.copy(E),a.normalModel.applyMatrix3(ht).normalize();for(let ot=0;ot<3;ot++){let Ct=a.vertexNormalsModel[ot];Ct.fromArray(q,arguments[ot]*3),Ct.applyMatrix3(ht).normalize(),a.uvs[ot].fromArray(ft,arguments[ot]*2)}a.vertexNormalsLength=3,a.material=Y,Y.vertexColors&&a.color.fromArray(rt,g*3),A.elements.push(a)}return}J.set(b.positionScreen.x*O,b.positionScreen.y*O,b.positionScreen.z*O,O),it.set(P.positionScreen.x*Z,P.positionScreen.y*Z,P.positionScreen.z*Z,Z),st.set(L.positionScreen.x*T,L.positionScreen.y*T,L.positionScreen.z*T,T),Et[0]=J,Et[1]=it,Et[2]=st;let Kt=_e(Et);if(!(Kt<3)){for(let ot=0;ot<Kt;ot++){let Ct=p[ot],Gt=bt[ot];Gt||(Gt=new Hn,bt[ot]=Gt);let xt=1/Ct.w;Gt.positionScreen.set(Ct.x*xt,Ct.y*xt,Ct.z*xt,1),Gt.positionWorld.copy(b.positionWorld),Gt.visible=!0}for(let ot=1;ot<Kt-1;ot++){let Ct=bt[0],Gt=bt[ot],xt=bt[ot+1];if(Y.side===je||gt(Ct,Gt,xt)===!0){a=Zt(),a.id=mt.id,a.v1.copy(Ct),a.v2.copy(Gt),a.v3.copy(xt),a.z=(Ct.positionScreen.z+Gt.positionScreen.z+xt.positionScreen.z)/3,a.renderOrder=mt.renderOrder,E.subVectors(L.position,P.position),C.subVectors(b.position,P.position),E.cross(C),a.normalModel.copy(E),a.normalModel.applyMatrix3(ht).normalize();for(let ee=0;ee<3;ee++){let Se=a.vertexNormalsModel[ee];Se.fromArray(q,arguments[ee]*3),Se.applyMatrix3(ht).normalize(),a.uvs[ee].fromArray(ft,arguments[ee]*2)}a.vertexNormalsLength=3,a.material=Y,Y.vertexColors&&a.color.fromArray(rt,g*3),A.elements.push(a)}}}}return{setObject:Ot,projectVertex:U,checkTriangleVisibility:Ut,checkBackfaceCulling:gt,pushVertex:kt,pushNormal:Bt,pushColor:Rt,pushUv:lt,pushLine:At,pushTriangle:S}}let St=new ct;function Dt(q){if(q.visible===!1)return;if(q.isLight)A.lights.push(q);else if(q.isMesh||q.isLine||q.isPoints){if(q.material.visible===!1||q.frustumCulled===!0&&V.intersectsObject(q)===!1)return;yt(q)}else if(q.isSprite){if(q.material.visible===!1||q.frustumCulled===!0&&V.intersectsSprite(q)===!1)return;yt(q)}let rt=q.children;for(let ft=0,mt=rt.length;ft<mt;ft++)Dt(rt[ft])}function yt(q){t=pe(),t.id=q.id,t.object=q,E.setFromMatrixPosition(q.matrixWorld),E.applyMatrix4(D),t.z=E.z,t.renderOrder=q.renderOrder,A.objects.push(t)}this.projectScene=function(q,rt,ft,mt){h=0,m=0,_=0,A.elements.length=0,q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),k.copy(rt.matrixWorldInverse),D.multiplyMatrices(rt.projectionMatrix,k),V.setFromProjectionMatrix(D),e=0,A.objects.length=0,A.lights.length=0,Dt(q),ft===!0&&A.objects.sort(me);let ht=A.objects;for(let Ot=0,U=ht.length;Ot<U;Ot++){let kt=ht[Ot].object,Bt=kt.geometry;if(St.setObject(kt),d=kt.matrixWorld,r=0,kt.isMesh){let Rt=kt.material,lt=Array.isArray(Rt),Ut=Bt.attributes,gt=Bt.groups;if(Ut.position===void 0)continue;let At=Ut.position.array;for(let S=0,g=At.length;S<g;S+=3){let N=At[S],Q=At[S+1],Y=At[S+2],b=Bt.morphAttributes.position;if(b!==void 0){let P=Bt.morphTargetsRelative,L=kt.morphTargetInfluences;for(let O=0,Z=b.length;O<Z;O++){let T=L[O];if(T===0)continue;let $=b[O];P?(N+=$.getX(S/3)*T,Q+=$.getY(S/3)*T,Y+=$.getZ(S/3)*T):(N+=($.getX(S/3)-At[S])*T,Q+=($.getY(S/3)-At[S+1])*T,Y+=($.getZ(S/3)-At[S+2])*T)}}St.pushVertex(N,Q,Y)}if(Ut.normal!==void 0){let S=Ut.normal.array;for(let g=0,N=S.length;g<N;g+=3)St.pushNormal(S[g],S[g+1],S[g+2])}if(Ut.color!==void 0){let S=Ut.color.array;for(let g=0,N=S.length;g<N;g+=3)St.pushColor(S[g],S[g+1],S[g+2])}if(Ut.uv!==void 0){let S=Ut.uv.array;for(let g=0,N=S.length;g<N;g+=2)St.pushUv(S[g],S[g+1])}if(Bt.index!==null){let S=Bt.index.array;if(gt.length>0)for(let g=0;g<gt.length;g++){let N=gt[g];if(Rt=lt===!0?kt.material[N.materialIndex]:kt.material,Rt!==void 0)for(let Q=N.start,Y=N.start+N.count;Q<Y;Q+=3)St.pushTriangle(S[Q],S[Q+1],S[Q+2],Rt)}else for(let g=0,N=S.length;g<N;g+=3)St.pushTriangle(S[g],S[g+1],S[g+2],Rt)}else if(gt.length>0)for(let S=0;S<gt.length;S++){let g=gt[S];if(Rt=lt===!0?kt.material[g.materialIndex]:kt.material,Rt!==void 0)for(let N=g.start,Q=g.start+g.count;N<Q;N+=3)St.pushTriangle(N,N+1,N+2,Rt)}else for(let S=0,g=At.length/3;S<g;S+=3)St.pushTriangle(S,S+1,S+2,Rt)}else if(kt.isLine){B.multiplyMatrices(D,d);let Rt=Bt.attributes;if(Rt.position!==void 0){let lt=Rt.position.array;for(let Ut=0,gt=lt.length;Ut<gt;Ut+=3)St.pushVertex(lt[Ut],lt[Ut+1],lt[Ut+2]);if(Rt.color!==void 0){let Ut=Rt.color.array;for(let gt=0,At=Ut.length;gt<At;gt+=3)St.pushColor(Ut[gt],Ut[gt+1],Ut[gt+2])}if(Bt.index!==null){let Ut=Bt.index.array;for(let gt=0,At=Ut.length;gt<At;gt+=2)St.pushLine(Ut[gt],Ut[gt+1])}else{let Ut=kt.isLineSegments?2:1;for(let gt=0,At=lt.length/3-1;gt<At;gt+=Ut)St.pushLine(gt,gt+1)}}}else if(kt.isPoints){B.multiplyMatrices(D,d);let Rt=Bt.attributes;if(Rt.position!==void 0){let lt=Rt.position.array;for(let Ut=0,gt=lt.length;Ut<gt;Ut+=3)C.set(lt[Ut],lt[Ut+1],lt[Ut+2],1),C.applyMatrix4(B),Wt(C,kt,rt)}}else kt.isSprite&&(kt.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,kt.matrixWorld),C.set(d.elements[12],d.elements[13],d.elements[14],1),C.applyMatrix4(D),Wt(C,kt,rt))}return mt===!0&&A.elements.sort(me),A};function Wt(q,rt,ft){let mt=1/q.w;q.z*=mt,q.z>=-1&&q.z<=1&&(c=Jt(),c.id=rt.id,c.x=q.x*mt,c.y=q.y*mt,c.z=q.z,c.renderOrder=rt.renderOrder,c.object=rt,c.rotation=rt.rotation,c.scale.x=rt.scale.x*Math.abs(c.x-(q.x+ft.projectionMatrix.elements[0])/(q.w+ft.projectionMatrix.elements[12])),c.scale.y=rt.scale.y*Math.abs(c.y-(q.y+ft.projectionMatrix.elements[5])/(q.w+ft.projectionMatrix.elements[13])),c.material=rt.material,A.elements.push(c))}function pe(){if(e===n){let q=new Rl;return tt.push(q),n++,e++,q}return tt[e++]}function zt(){if(r===o){let q=new Hn;return I.push(q),o++,r++,q}return I[r++]}function Zt(){if(h===l){let q=new Vs;return j.push(q),l++,h++,q}return j[h++]}function re(){if(m===f){let q=new Hs;return et.push(q),f++,m++,q}return et[m++]}function Jt(){if(_===v){let q=new Ws;return X.push(q),v++,_++,q}return X[_++]}function me(q,rt){return q.renderOrder!==rt.renderOrder?q.renderOrder-rt.renderOrder:q.z!==rt.z?rt.z-q.z:q.id!==rt.id?q.id-rt.id:0}function _e(q){p[0]=q[0],p[1]=q[1],p[2]=q[2];let rt=3,ft=0;for(let mt=0;mt<nt.length;mt++){let ht=nt[mt];if(ft=0,rt===0)break;for(let U=0;U<rt;U++){let kt=p[U],Bt=p[(U+1)%rt],Rt=ht.sign*kt.z+kt.w,lt=ht.sign*Bt.z+Bt.w,Ut=Rt>=0,gt=lt>=0;if(Ut&&gt)M[ft++]=kt;else if(Ut&&!gt){M[ft++]=kt;let At=Rt/(Rt-lt),S=at[ft];S||(S=new le,at[ft]=S),S.lerpVectors(kt,Bt,At),M[ft++]=S}else if(!Ut&&gt){let At=Rt/(Rt-lt),S=at[ft];S||(S=new le,at[ft]=S),S.lerpVectors(kt,Bt,At),M[ft++]=S}}let Ot=p;p=M,M=Ot,rt=ft}return rt}function ve(q,rt){let ft=0,mt=1,ht=q.z+q.w,Ot=rt.z+rt.w,U=-q.z+q.w,kt=-rt.z+rt.w;return ht>=0&&Ot>=0&&U>=0&&kt>=0?!0:ht<0&&Ot<0||U<0&&kt<0?!1:(ht<0?ft=Math.max(ft,ht/(ht-Ot)):Ot<0&&(mt=Math.min(mt,ht/(ht-Ot))),U<0?ft=Math.max(ft,U/(U-kt)):kt<0&&(mt=Math.min(mt,U/(U-kt))),mt<ft?!1:(q.lerp(rt,ft),rt.lerp(q,1-mt),!0))}}};var ea=class{constructor(){let t,e,n,s,r,o,a,h,l,u,m,f=0,c=0,_=0,v=null,d=1,p,M,A=this,E=new Ji,C=new Ji,R=new qt,x=new qt,w=new qt,k=new qt,D=new qt,B=new qt,V=new z,tt=new z,I=new z,j=new z,et=new Xt,X=new ue,at=new ue,J=[],it=[],st=[],bt=new ta,Et=document.createElementNS("http://www.w3.org/2000/svg","svg");this.domElement=Et,this.autoClear=!0,this.sortObjects=!0,this.sortElements=!0,this.overdraw=.5,this.outputColorSpace=Le,this.info={render:{vertices:0,faces:0}},this.setQuality=function(q){switch(q){case"high":d=1;break;case"low":d=0;break}},this.setClearColor=function(q){B.set(q)},this.setPixelRatio=function(){},this.setSize=function(q,rt){s=q,r=rt,o=s/2,a=r/2,Et.setAttribute("viewBox",-o+" "+-a+" "+s+" "+r),Et.setAttribute("width",s),Et.setAttribute("height",r),E.min.set(-o,-a),E.max.set(o,a)},this.getSize=function(){return{width:s,height:r}},this.setPrecision=function(q){v=q};function nt(){for(f=0;Et.childNodes.length>0;)Et.removeChild(Et.childNodes[0])}function ct(q){return v!==null?q.toFixed(v):q}function St(q,rt){let ft=q.data.renderOrder!==void 0?q.data.renderOrder:0,mt=rt.data.renderOrder!==void 0?rt.data.renderOrder:0;if(ft!==mt)return ft-mt;{let ht=q.data.z!==void 0?q.data.z:0;return(rt.data.z!==void 0?rt.data.z:0)-ht}}this.clear=function(){nt(),Et.style.backgroundColor=B.getStyle(A.outputColorSpace)},this.render=function(q,rt){if(!(rt instanceof yi)){console.error("THREE.SVGRenderer.render: camera is not an instance of Camera.");return}let ft=q.background;ft&&ft.isColor?(nt(),Et.style.backgroundColor=ft.getStyle(A.outputColorSpace)):this.autoClear===!0&&this.clear(),A.info.render.vertices=0,A.info.render.faces=0,X.copy(rt.matrixWorldInverse),at.multiplyMatrices(rt.projectionMatrix,X),t=bt.projectScene(q,rt,this.sortObjects,this.sortElements),e=t.elements,n=t.lights,et.getNormalMatrix(rt.matrixWorldInverse),Dt(n),_=0;for(let mt=0,ht=e.length;mt<ht;mt++){let Ot=e[mt],U=Ot.material;U===void 0||U.opacity===0||ve(_++,"element",Ot,U)}c=0,q.traverseVisible(function(mt){if(mt.isSVGObject){if(V.setFromMatrixPosition(mt.matrixWorld),V.applyMatrix4(at),V.z<-1||V.z>1)return;let ht=V.x*o,Ot=-V.y*a,U=_e(c++);U.node=mt.node,U.x=ht,U.y=Ot,U.z=V.z,U.renderOrder=mt.renderOrder,ve(_++,"svgObject",U,null)}}),st.length=_,this.sortElements&&c>0&&st.sort(St),p="",M="";for(let mt=0;mt<_;mt++){let ht=st[mt];if(ht.type==="svgObject"){Jt();let Ot=ht.data,U=Ot.node;U.setAttribute("transform","translate("+Ot.x+","+Ot.y+")"),Et.appendChild(U)}else{let Ot=ht.data,U=ht.material;C.makeEmpty(),Ot instanceof Ws?(h=Ot,h.x*=o,h.y*=-a,Wt(h,Ot,U)):Ot instanceof Hs?(h=Ot.v1,l=Ot.v2,h.positionScreen.x*=o,h.positionScreen.y*=-a,l.positionScreen.x*=o,l.positionScreen.y*=-a,C.setFromPoints([h.positionScreen,l.positionScreen]),E.intersectsBox(C)===!0&&pe(h,l,U)):Ot instanceof Vs&&(h=Ot.v1,l=Ot.v2,u=Ot.v3,h.positionScreen.x*=o,h.positionScreen.y*=-a,l.positionScreen.x*=o,l.positionScreen.y*=-a,u.positionScreen.x*=o,u.positionScreen.y*=-a,this.overdraw>0&&(Zt(h.positionScreen,l.positionScreen,this.overdraw),Zt(l.positionScreen,u.positionScreen,this.overdraw),Zt(u.positionScreen,h.positionScreen,this.overdraw)),C.setFromPoints([h.positionScreen,l.positionScreen,u.positionScreen]),E.intersectsBox(C)===!0&&zt(h,l,u,Ot,U))}}Jt()};function Dt(q){w.setRGB(0,0,0),k.setRGB(0,0,0),D.setRGB(0,0,0);for(let rt=0,ft=q.length;rt<ft;rt++){let mt=q[rt],ht=mt.color;mt.isAmbientLight?(w.r+=ht.r,w.g+=ht.g,w.b+=ht.b):mt.isDirectionalLight?(k.r+=ht.r,k.g+=ht.g,k.b+=ht.b):mt.isPointLight&&(D.r+=ht.r,D.g+=ht.g,D.b+=ht.b)}}function yt(q,rt,ft,mt){for(let ht=0,Ot=q.length;ht<Ot;ht++){let U=q[ht],kt=U.color;if(U.isDirectionalLight){let Bt=V.setFromMatrixPosition(U.matrixWorld).sub(tt.setFromMatrixPosition(U.target.matrixWorld)).normalize(),Rt=ft.dot(Bt);if(Rt<=0)continue;Rt*=U.intensity,mt.r+=kt.r*Rt,mt.g+=kt.g*Rt,mt.b+=kt.b*Rt}else if(U.isPointLight){let Bt=V.setFromMatrixPosition(U.matrixWorld),Rt=ft.dot(V.subVectors(Bt,rt).normalize());if(Rt<=0||(Rt*=U.distance==0?1:1-Math.min(rt.distanceTo(Bt)/U.distance,1),Rt==0))continue;Rt*=U.intensity,mt.r+=kt.r*Rt,mt.g+=kt.g*Rt,mt.b+=kt.b*Rt}}}function Wt(q,rt,ft){let mt=rt.scale.x*o,ht=rt.scale.y*a;ft.isPointsMaterial&&(mt*=ft.size,ht*=ft.size);let Ot="M"+ct(q.x-mt*.5)+","+ct(q.y-ht*.5)+"h"+ct(mt)+"v"+ct(ht)+"h"+ct(-mt)+"z",U="";(ft.isSpriteMaterial||ft.isPointsMaterial)&&(U="fill:"+ft.color.getStyle(A.outputColorSpace)+";fill-opacity:"+ft.opacity),re(U,Ot)}function pe(q,rt,ft){let mt="M"+ct(q.positionScreen.x)+","+ct(q.positionScreen.y)+"L"+ct(rt.positionScreen.x)+","+ct(rt.positionScreen.y);if(ft.isLineBasicMaterial){let ht="fill:none;stroke:"+ft.color.getStyle(A.outputColorSpace)+";stroke-opacity:"+ft.opacity+";stroke-width:"+ft.linewidth+";stroke-linecap:"+ft.linecap;ft.isLineDashedMaterial&&(ht=ht+";stroke-dasharray:"+ft.dashSize+","+ft.gapSize),re(ht,mt)}}function zt(q,rt,ft,mt,ht){A.info.render.vertices+=3,A.info.render.faces++;let Ot="M"+ct(q.positionScreen.x)+","+ct(q.positionScreen.y)+"L"+ct(rt.positionScreen.x)+","+ct(rt.positionScreen.y)+"L"+ct(ft.positionScreen.x)+","+ct(ft.positionScreen.y)+"z",U="";ht.isMeshBasicMaterial?(R.copy(ht.color),ht.vertexColors&&R.multiply(mt.color)):ht.isMeshLambertMaterial||ht.isMeshPhongMaterial||ht.isMeshStandardMaterial?(x.copy(ht.color),ht.vertexColors&&x.multiply(mt.color),R.copy(w),I.copy(q.positionWorld).add(rt.positionWorld).add(ft.positionWorld).divideScalar(3),yt(n,I,mt.normalModel,R),R.multiply(x).add(ht.emissive)):ht.isMeshNormalMaterial&&(j.copy(mt.normalModel).applyMatrix3(et).normalize(),R.setRGB(j.x,j.y,j.z).multiplyScalar(.5).addScalar(.5)),ht.wireframe?U="fill:none;stroke:"+R.getStyle(A.outputColorSpace)+";stroke-opacity:"+ht.opacity+";stroke-width:"+ht.wireframeLinewidth+";stroke-linecap:"+ht.wireframeLinecap+";stroke-linejoin:"+ht.wireframeLinejoin:U="fill:"+R.getStyle(A.outputColorSpace)+";fill-opacity:"+ht.opacity,re(U,Ot)}function Zt(q,rt,ft){let mt=rt.x-q.x,ht=rt.y-q.y,Ot=mt*mt+ht*ht;if(Ot===0)return;let U=ft/Math.sqrt(Ot);mt*=U,ht*=U,rt.x+=mt,rt.y+=ht,q.x-=mt,q.y-=ht}function re(q,rt){M===q?p+=rt:(Jt(),M=q,p=rt)}function Jt(){p&&(m=me(f++),m.setAttribute("d",p),m.setAttribute("style",M),Et.appendChild(m)),p="",M=""}function me(q){let rt=J[q];return rt===void 0&&(rt=document.createElementNS("http://www.w3.org/2000/svg","path"),d==0&&rt.setAttribute("shape-rendering","crispEdges"),J[q]=rt),rt}function _e(q){let rt=it[q];return rt===void 0&&(rt={node:null,x:0,y:0,z:0,renderOrder:0},it[q]=rt),rt}function ve(q,rt,ft,mt){let ht=st[q];return ht===void 0?(ht={type:rt,data:ft,material:mt},st[q]=ht,ht):(ht.type=rt,ht.data=ft,ht.material=mt,ht)}}};var Ei=i=>Object.freeze(i),fe=Object.freeze({R:Ei([1,0,0]),L:Ei([-1,0,0]),U:Ei([0,1,0]),D:Ei([0,-1,0]),F:Ei([0,0,1]),B:Ei([0,0,-1])}),Vh=Object.freeze(Object.fromEntries(Object.entries({F:[[1,0,0],[0,1,0]],B:[[-1,0,0],[0,1,0]],R:[[0,0,-1],[0,1,0]],L:[[0,0,1],[0,1,0]],U:[[1,0,0],[0,0,-1]],D:[[1,0,0],[0,0,1]]}).map(([i,t])=>[i,Object.freeze(t.map(Ei))]))),Hh=Object.freeze(Object.keys(fe)),Cl=Object.freeze(["U","R","F","D","L","B"]),Xs=(i,t)=>i.every((e,n)=>e===t[n]),Wn=(i,t)=>i.reduce((e,n,s)=>e+n*t[s],0),Wh=i=>i.replace(/[’′]/g,"'"),na=(i,t)=>`${i.join(",")}/${t.join(",")}`;function Ll(i){if(!Number.isInteger(i)||i<2||i>5)throw new RangeError("Cube size must be an integer from 2 through 5.")}function Xh(i){if(typeof i!="string"||!Object.hasOwn(fe,i))throw new TypeError(`Unknown face: ${String(i)}. Use U, R, F, D, L, or B.`);return i}function ai(i){if(typeof i!="string")throw new TypeError("An algorithm must be a string.");let t=Wh(i),e=0;for(let n of t)if(n==="("&&e++,n===")"&&--e<0)throw new SyntaxError("Unmatched algorithm parenthesis.");if(e!==0)throw new SyntaxError("Unmatched algorithm parenthesis.");return t.replace(/[()|]/g," ").trim().split(/\s+/).filter(Boolean)}function qh(i){if(typeof i!="string")throw new TypeError("A move must be a string.");let t=Wh(i.trim()),e=/^(\d*)([URFDLBurfdlbMESxyz])(w?)(2'?|'?)$/.exec(t);if(!e)throw new SyntaxError(`Invalid move: ${i}.`);let[,n,s,r,o]=e;if(n&&!/^[1-9]\d*$/.test(n))throw new SyntaxError(`Invalid layer number: ${i}.`);let a=n?Number(n):void 0;if(a!==void 0&&!Number.isSafeInteger(a))throw new RangeError(`Layer number is too large: ${i}.`);if(/[xyzMES]/.test(s)&&(n||r))throw new SyntaxError(`Rotations and slice moves cannot have a layer number or w: ${i}.`);if(/[urfdlb]/.test(s)&&(n||r))throw new SyntaxError(`Lowercase means the second layer only. Use 2R or Rw style notation: ${i}.`);return{token:t,prefix:n,count:a,face:s,wide:!!r,ending:o,power:o.includes("2")?2:o==="'"?-1:1}}function Ti(i,t){Ll(t);let e=qh(i),{face:n,prefix:s,count:r,wide:o,power:a}=e,h=t-1,l,u,m,f,c,_;if("xyz".includes(n))l="xyz".indexOf(n),u=-a,m=()=>!0,f="rotation";else if("MES".includes(n)){if(t%2===0)throw new RangeError(`${n} requires an odd cube; use numbered layers on ${t}\xD7${t}.`);l={M:0,E:1,S:2}[n],u=a*("ME".includes(n)?1:-1),m=v=>v[l]===0,f="slice"}else{let v=fe[n.toUpperCase()];l=v.findIndex(p=>p!==0);let d=v[l];if(u=-d*a,o){if(_=r??2,_<2||_>t)throw new RangeError(`Wide move width must be 2 through ${t}: ${e.token}.`);let p=h-2*(_-1);m=M=>d*M[l]>=p,f="wide"}else if(s||n!==n.toUpperCase()){if(c=r??2,c<1||c>t)throw new RangeError(`Layer depth must be 1 through ${t}: ${e.token}.`);let p=h-2*(c-1);m=M=>d*M[l]===p,f="layer"}else c=1,m=p=>d*p[l]===h,f="outer"}return{token:e.token,axis:l,q:u,selected:m,kind:f,depth:c,width:_}}function qs(i){return ai(i).reverse().map(t=>{let e=qh(t);return e.power===2?e.token.replace(/'$/,""):e.ending==="'"?e.token.slice(0,-1):`${e.token}'`}).join(" ")}function Ul(i,t,e){if(![0,1,2].includes(t)||!Number.isInteger(e))throw new TypeError("Invalid integer rotation.");let[n,s,r]=i;for(let o=(e%4+4)%4;o>0;o--)t===0?[s,r]=[-r,s]:t===1?[n,r]=[r,-n]:[n,s]=[-s,n];return[n||0,s||0,r||0]}function ss(i,t,e,n=!1){if(!Array.isArray(i)||i.length!==3||!i.every(Number.isInteger))throw new TypeError(`Sticker ${t} must be an integer vector of length three.`);if(n?i.reduce((s,r)=>s+Math.abs(r),0)!==1:i.some(s=>Math.abs(s)>e-1||(s+e-1)%2!==0))throw new RangeError(`Sticker ${t} is outside the ${e}\xD7${e} coordinate grid.`);return i.map(s=>s||0)}function i0(i,t){if(!i||typeof i!="object")throw new TypeError("A sticker must be an object.");let e=ss(i.pos,"pos",t),n=ss(i.normal,"normal",t,!0),s=ss(i.tangent,"tangent",t,!0),r=ss(i.home,"home",t),o=ss(i.homeNormal??i.home_normal,"homeNormal",t,!0),a=ss(i.homeTangent??i.home_tangent,"homeTangent",t,!0),h=Xh(i.color);if(Wn(e,n)!==t-1||Wn(r,o)!==t-1||Wn(n,s)!==0||Wn(o,a)!==0)throw new RangeError("Sticker normal, tangent, and position are inconsistent.");if(!Xs(o,fe[h]))throw new RangeError("Sticker color must match its fixed home face.");let l=i.id??na(r,o);if(typeof l!="string"&&typeof l!="number"||String(l).length===0||typeof l=="number"&&!Number.isFinite(l))throw new TypeError("Sticker id must be a nonempty string or finite number.");return{id:l,pos:e,normal:n,tangent:s,color:h,home:r,homeNormal:o,homeTangent:a}}var rn=class i{constructor(t=3){Ll(t),this.n=t,this.s=t-1,this.stickers=[];let e=Array.from({length:t},(n,s)=>-this.s+2*s);for(let n of Hh){let s=fe[n],[r,o]=Vh[n];for(let a of[...e].reverse())for(let h of e){let l=s.map((u,m)=>this.s*u+h*r[m]+a*o[m]);this.stickers.push({id:na(l,s),pos:l,normal:[...s],tangent:[...o],color:n,home:[...l],homeNormal:[...s],homeTangent:[...o]})}}}static fromState(t,e){Ll(t);let n=Array.isArray(e)?e:e?.stickers;if(!Array.isArray(n)||n.length!==6*t*t)throw new RangeError(`Expected ${6*t*t} stickers for a ${t}\xD7${t} cube.`);let s=new i(t),r=new Set,o=new Set,a=new Set;return s.stickers=n.map(h=>{let l=i0(h,t),u=na(l.pos,l.normal),m=na(l.home,l.homeNormal);if(r.has(String(l.id)))throw new RangeError(`Duplicate sticker id: ${l.id}.`);if(o.has(u))throw new RangeError(`Duplicate sticker location: ${u}.`);if(a.has(m))throw new RangeError(`Duplicate sticker home: ${m}.`);return r.add(String(l.id)),o.add(u),a.add(m),l}),s}clone(){return i.fromState(this.n,this.stickers)}apply(t){let e=ai(t).map(n=>Ti(n,this.n));for(let n of e)this._applyMove(n);return this}move(t){return this._applyMove(Ti(t,this.n))}_applyMove({axis:t,q:e,selected:n}){for(let s of this.stickers)n(s.pos)&&(s.pos=Ul(s.pos,t,e),s.normal=Ul(s.normal,t,e),s.tangent=Ul(s.tangent,t,e));return this}face(t){Xh(t);let e=fe[t],[n,s]=Vh[t];return this.stickers.filter(r=>Xs(r.normal,e)).sort((r,o)=>Wn(o.pos,s)-Wn(r.pos,s)||Wn(r.pos,n)-Wn(o.pos,n))}matrix(t){let e=this.face(t).map(n=>n.color);return Array.from({length:this.n},(n,s)=>e.slice(s*this.n,(s+1)*this.n))}isUniform(){return Hh.every(t=>new Set(this.face(t).map(e=>e.color)).size===1)}isSolved(t=!1){return this.stickers.every(e=>Xs(e.normal,e.homeNormal)&&(!t||Xs(e.tangent,e.homeTangent)))}fingerprint(t=!1){return JSON.stringify(this.stickers.map(e=>[e.pos,e.normal,t?e.tangent:null]))}toFacelets(){if(this.n!==3)throw new RangeError("cubejs facelet serialization is only supported for 3\xD73.");return Cl.flatMap(t=>this.face(t).map(e=>e.color)).join("")}hasFixedCenters(){return this.n===3&&Cl.every(t=>this.face(t)[4].color===t)}solverReady(){if(this.n!==3)return!1;let t={};for(let r of Cl)t[this.face(r)[4].color]=fe[r];if(Object.keys(t).length!==6)return!1;for(let[r,o]of[["R","L"],["U","D"],["F","B"]])if(Wn(t[r],t[o])!==-1)return!1;let[e,n]=[t.R,t.U],s=[e[1]*n[2]-e[2]*n[1],e[2]*n[0]-e[0]*n[2],e[0]*n[1]-e[1]*n[0]];return Xs(s,t.F)}toJSON(){return{n:this.n,stickers:this.stickers.map(t=>({...t,pos:[...t.pos],normal:[...t.normal],tangent:[...t.tangent],home:[...t.home],homeNormal:[...t.homeNormal],homeTangent:[...t.homeTangent]}))}}};var Ys={U:"#ffd500",D:"#f6f6f2",F:"#14a04a",B:"#1f5fd6",R:"#ff7f1a",L:"#e02a2f"},Xn={U:"v\xE0ng",D:"tr\u1EAFng",F:"xanh l\xE1",B:"xanh d\u01B0\u01A1ng",R:"cam",L:"\u0111\u1ECF"},s0=i=>i.join(","),r0=[new z(1,0,0),new z(0,1,0),new z(0,0,1)],ia=class{constructor(t,{size:e=2.7}={}){this.n=t,this.root=new xn,this.root.scale.setScalar(e/(2*t)),this.groups=new Map,this.cube=null,this.bodyMat=new _i({color:"#1a2220"}),this.bodyGeo=new ti(1.96,1.96,1.96),this.stickerGeo=new xi(1.72,1.72)}dispose(){for(let t of this.groups.values())t.traverse(e=>{e.material&&e.material!==this.bodyMat&&e.material.dispose()}),this.root.remove(t);this.groups.clear()}setState(t,{highlight:e=null,context:n=null,dim:s=!0}={}){this.dispose(),this.cube=t.clone();let r=new qt("#d6dad4"),o=new Map;for(let a of this.cube.stickers){let h=s0(a.pos);o.has(h)||o.set(h,[]),o.get(h).push(a)}for(let[a,h]of o){let l=new xn;l.userData.pos=h[0].pos,this.groups.set(a,l),this.root.add(l);let u=new Je(this.bodyGeo,this.bodyMat);u.position.set(...h[0].pos),l.add(u);for(let m of h){let f=new z(...m.normal),c=.86+.14*Math.max(0,f.x*.3+f.y*.8+f.z*.52),_=new qt(Ys[m.color]).multiplyScalar(c);s&&e&&e.size&&!e.has(m.id)&&_.lerp(r,n&&n.has(m.id)?.22:.68);let v=new Je(this.stickerGeo,new _i({color:_,side:Mn}));if(v.position.set(...m.pos).addScaledVector(f,1),v.lookAt(v.position.clone().add(f)),v.userData={kind:"sticker",id:m.id,normal:m.normal},l.add(v),e&&e.has(m.id)){let d=new bs(new As(this.stickerGeo),new Yi({color:"#111111"}));d.position.copy(v.position).addScaledVector(f,.01),d.quaternion.copy(v.quaternion),d.scale.setScalar(1.04),l.add(d)}}}return this}previewMove(t,e){let n=Ti(t,this.n),s=n.q*Math.PI/2*e;for(let r of this.groups.values())r.quaternion.identity(),n.selected(r.userData.pos)&&r.quaternion.setFromAxisAngle(r0[n.axis],s)}turnSize(t){return Math.abs(Ti(t,this.n).q)}};function Yh(i,t){let e=(h,l)=>[h[1]*l[2]-h[2]*l[1],h[2]*l[0]-h[0]*l[2],h[0]*l[1]-h[1]*l[0]],n=h=>Object.keys(fe).find(l=>fe[l].every((u,m)=>u===h[m])),s=fe[i],r=fe[t],o=e(s,r),a=h=>h.map(l=>-l||0);return{U:i,F:t,R:n(o),D:n(a(s)),B:n(a(r)),L:n(a(o))}}var o0={x:"R",y:"U",z:"F"},a0={R:["x",1],L:["x",-1],U:["y",1],D:["y",-1],F:["z",1],B:["z",-1]};function Pl(i,t){let e=/^(\d*)([URFDLBurfdlbxyz])(w?)(2'?|'?)$/.exec(i);if(!e)throw new Error("N\u01B0\u1EDBc kh\xF4ng h\u1EE3p l\u1EC7: "+i);let[,n,s,r,o]=e;if("xyz".includes(s)){let[l,u]=a0[t[o0[s]]],m=o;return u<0&&(m=o==="'"?"":o===""?"'":o==="2"?"2":"2'"),l+m}let a=s.toUpperCase(),h=t[a];return n+(s===a?h:h.toLowerCase())+r+o}function Zh(i){return Object.fromEntries(Object.entries(i).map(([t,e])=>[e,t]))}var sv=Object.freeze(["U","R","F","D","L","B"]),rv=Object.freeze(["UF","UR","UB","UL","DF","DR","DB","DL","FR","FL","BR","BL"]),ov=Object.freeze(["UFR","URB","UBL","ULF","DFR","DRB","DBL","DLF"]);var Tn=i=>i.join(","),uv=Object.keys(fe),An=["F","R","B","L"];function l0(i){let t=new Map;for(let e of i.stickers){let n=Tn(e.home);t.has(n)||t.set(n,[]),t.get(n).push(e)}return t}var c0=(i,t=3)=>{let e=[0,0,0];for(let n of i)fe[n].forEach((s,r)=>{s&&(e[r]=s*(t-1))});return Tn(e)},h0=i=>i.every(t=>Tn(t.pos)===Tn(t.home)&&Tn(t.normal)===Tn(t.homeNormal));function Zs(i,t,e){return i.stickers.find(n=>Tn(n.pos)===Tn(t)&&Tn(n.normal)===Tn(fe[e]))}var $h=(...i)=>i.reduce((t,e)=>t.map((n,s)=>n+e[s]),[0,0,0]),$s=(i,t)=>i.map(e=>e*t);function Ks(i,t){let e=i.n-1,n=$h($s(fe.U,e),$s(fe[t],e));return{up:Zs(i,n,"U"),side:Zs(i,n,t)}}function sa(i,t,e){let n=i.n-1,s=$h($s(fe.U,n),$s(fe[t],n),$s(fe[e],n));return{up:Zs(i,s,"U"),a:Zs(i,s,t),b:Zs(i,s,e)}}var Js=[["F","R"],["R","B"],["B","L"],["L","F"]];function Jh(i){let t=l0(i),e=l=>h0(t.get(c0(l))),n=["F","R","B","L"].every(l=>e(["D",l])),s=n&&Js.every(([l,u])=>e(["D",l,u])),r=s&&Js.every(([l,u])=>e([l,u])),o=r&&An.every(l=>Ks(i,l).up.color==="U"),a=o&&An.every(l=>Ks(i,l).side.color===l),h=a&&Js.every(([l,u])=>{let m=sa(i,l,u);return[m.up.color,m.a.color,m.b.color].sort().join()===["U",l,u].sort().join()});return{cross:n,firstLayer:s,f2l:r,yellowCross:o,yellowEdges:a,cornersPlaced:h,solved:i.isSolved()}}var Yt=i=>document.getElementById(i),pt=(i,t={},...e)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="class"?n.className=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):r!=null&&r!==!1&&n.setAttribute(s,r===!0?"":r);for(let s of e.flat())s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(s));return n},Kh={U:"tr\xEAn",D:"d\u01B0\u1EDBi",F:"tr\u01B0\u1EDBc",B:"sau",R:"ph\u1EA3i",L:"tr\xE1i"},u0=["U","D","F","B","R","L"];function jh(i){let{n:t,STEPS:e,GRIPS:n,DATA:s,metrics:r,PROGRESS:o,DRILLS:a,hint:h,storeKey:l,intro:u}=i,m={get(b,P){try{return JSON.parse(localStorage.getItem(l+b))??P}catch{return P}},set(b,P){try{localStorage.setItem(l+b,JSON.stringify(P))}catch{}}},f=Object.fromEntries(s.steps.flatMap(b=>b.cases.map(P=>[P.id,P]))),c={tab:"intro",stepIndex:m.get("step",0),learned:new Set(m.get("learned",[])),drillCount:m.get("drills",{}),gripKey:"G",front:"F",map:null,inv:null,puzzle:new rn(t),highlight:null,context:null,dim:!0,labels:!0,seq:null,anim:null,queue:[],playing:!1,speed:1,mode:"view",dirCcw:!1,history:[],practice:null,activeCase:null},_=new vs;_.background=new qt("#eef1eb");let v=new Be(34,1,.1,100),d=new ia(t);_.add(d.root);let p=1.35,M=Yt("view"),A,E,C;function R(b=!1){if(A?.domElement?.remove(),C?.dispose(),!b)try{A=new $o({antialias:!0}),A.setPixelRatio(Math.min(devicePixelRatio||1,2)),A.outputColorSpace=Le,E="webgl"}catch{b=!0}b&&(A=new ea,E="svg"),A.domElement.classList.add("puzzle-renderer"),M.prepend(A.domElement),A.domElement.addEventListener?.("webglcontextlost",P=>{P.preventDefault(),R(!0),B()},{once:!0}),x(),D()}function x(){C?.dispose(),C=new Qo(v,A.domElement),C.enablePan=!1,C.enableDamping=!0,C.minDistance=4,C.maxDistance=16}let w=()=>Math.max(8.8,8.8/Math.min(1,v.aspect*.95));function k(b=!1){let P=c.map,L=new z(...fe[P.U]),O=new z(...fe[P.F]),Z=new z(...fe[P.R]),T=b?O.clone().sub(L.clone().multiplyScalar(.9)).add(Z.clone().multiplyScalar(.6)):O.clone().add(L.clone().multiplyScalar(.75)).add(Z.clone().multiplyScalar(.62));v.up.copy(L),v.position.copy(T.normalize().multiplyScalar(w())),v.lookAt(0,0,0),x(),C.update()}function D(){let b=M.getBoundingClientRect();A.setSize(Math.max(1,b.width),Math.max(1,b.height)),v.aspect=Math.max(1,b.width)/Math.max(1,b.height),v.updateProjectionMatrix()}new ResizeObserver(()=>A&&D()).observe(M);function B(){d.setState(c.puzzle,{highlight:c.highlight,context:c.context,dim:c.dim})}let V=new Map;function tt(){let b=Yt("faceLabels");if(b.hidden=!c.labels,!c.labels)return;let P=M.getBoundingClientRect(),L=v.position.clone(),O=c.anim?I(c.anim.token):null;for(let Z of u0){let T=V.get(Z);T||(T=pt("span",{class:"face-label"}),V.set(Z,T),b.append(T));let $=new z(...fe[Z]),H=$.clone().multiplyScalar(p*1.08);if($.dot(L.clone().sub(H).normalize())<.12){T.hidden=!0;continue}let ut=H.clone().project(v);T.hidden=!1,T.innerHTML=`<i style="background:${Ys[Z]}"></i>${c.inv[Z]}`,T.style.left=(ut.x+1)/2*P.width+"px",T.style.top=(1-ut.y)/2*P.height+"px",T.classList.toggle("active",Z===O)}}let I=b=>{let P=/^\d*([URFDLBurfdlb])/.exec(b);return P?P[1].toUpperCase():null},j=performance.now();function et(b){let P=Math.min(64,b-j);if(j=b,c.anim){c.anim.t+=P*c.speed*c.anim.rate;let L=Math.min(1,c.anim.t/c.anim.dur),O=L*L*(3-2*L);if(d.previewMove(c.anim.token,O),L>=1){let Z=c.anim;c.anim=null,c.puzzle=c.puzzle.clone().move(Z.token),B(),Z.done?.(),at()}}else at();C?.update(),A?.render(_,v),tt(),requestAnimationFrame(et)}let X=(b,{done:P,rate:L=1}={})=>c.queue.push({token:b,done:P,rate:L});function at(){if(c.anim||!c.queue.length)return;let b=c.queue.shift(),P=Math.abs(Ti(b.token,t).q);c.anim={token:b.token,t:0,dur:330+150*(P-1),rate:b.rate,done:b.done}}function J(){c.queue=[],c.anim&&(c.puzzle=c.puzzle.clone().move(c.anim.token),c.anim=null),c.playing=!1}function it(b,P=null,{camera:L=!0}={}){c.gripKey=b;let O=n[b];c.front=P||O.F,c.map=Yh(O.U,c.front),c.inv=Zh(c.map),Yt("gripName").textContent=`${O.name} \xB7 tr\u01B0\u1EDBc l\xE0 ${Xn[c.map.F]}`,Yt("gripTop").style.background=Ys[c.map.U],L&&k(),Jt()}let st=b=>Pl(b,c.map),bt=b=>Pl(b,c.inv);function Et(b,P=""){let L=Yt("toast");L.textContent=b,L.className="toast show "+P,clearTimeout(Et.h),Et.h=setTimeout(()=>L.classList.remove("show"),2800)}let nt=()=>new Set(c.puzzle.stickers.filter(b=>b.pos[1]===t-1).map(b=>b.id));function ct(b,{practice:P=!1}={}){let L=f[b],O=e.find(H=>H.cases.some(dt=>dt.id===b)),Z=O.cases.find(H=>H.id===b);J(),clearInterval(c.practice?.tick),it(Z.grip||O.grip);let T=[],$=[];L.groups.forEach((H,dt)=>{for(let ut of ai(H.world))T.push(ut),$.push(dt)}),c.seq={setup:L.setup,tokens:T,groupOf:$,groups:L.groups,index:0,caseId:b,def:Z,step:O},c.puzzle=new rn(t).apply(L.setup),L.moved==="top"?(c.highlight=nt(),c.context=new Set(c.puzzle.stickers.map(H=>H.id))):(c.highlight=new Set(L.moved),c.context=St(O)),c.activeCase=b,P?rt():(c.mode="view",c.practice=null,Yt("pad").hidden=!0,Yt("player").hidden=!1),B(),Zt(),document.querySelectorAll(".case").forEach(H=>H.classList.toggle("active",H.dataset.id===b))}function St(b){let P=new Set,L=e.indexOf(b);for(let O of c.puzzle.stickers){let Z=O.pos.filter($=>Math.abs($)===t-1).length===1,T=O.pos[1]===-(t-1);(Z||L>0&&T)&&P.add(O.id)}return P}function Dt(b){let P=c.seq;J(),P.index=Math.max(0,Math.min(P.tokens.length,b)),c.puzzle=new rn(t).apply(P.setup),P.index&&c.puzzle.apply(P.tokens.slice(0,P.index).join(" ")),B(),Zt()}function yt(b){let P=c.seq;if(!P||P.index>=P.tokens.length){c.playing=!1,Zt();return}let L=P.tokens[P.index];P.index++,Zt(),X(L,{done:()=>{Zt(),b?.()}})}function Wt(){let b=c.seq;!b||b.index<=0||(b.index--,Zt(),X(qs(b.tokens[b.index]),{done:Zt}))}function pe(){let b=c.seq;if(!b)return;b.index>=b.tokens.length&&Dt(0),c.playing=!0,Zt();let P=()=>{if(c.playing){if(c.seq.index>=c.seq.tokens.length){c.playing=!1,Zt(),Et(c.seq.def?.next||"Xong! B\u1EA5m \u201CT\u1EF1 l\xE0m\u201D \u0111\u1EC3 t\u1EF1 b\u1EA5m l\u1EA1i.","ok");return}setTimeout(()=>c.playing&&yt(P),160/c.speed)}};yt(P)}function zt(b){let P=bt(b),L=/^(\d*)([URFDLBurfdlbxyz])(w?)(2'?|'?)$/.exec(P);if(!L)return"";let[,O,Z,T,$]=L,H=Z.toUpperCase(),dt=$.startsWith("2")?"n\u1EEDa v\xF2ng (180\xB0)":"m\u1ED9t ph\u1EA7n t\u01B0 v\xF2ng (90\xB0)",ut=$.endsWith("'")?"ng\u01B0\u1EE3c chi\u1EC1u kim \u0111\u1ED3ng h\u1ED3":"theo chi\u1EC1u kim \u0111\u1ED3ng h\u1ED3";return"xyz".includes(Z)?`Xoay <b>c\u1EA3 kh\u1ED1i</b> ${dt}, ${ut} khi nh\xECn t\u1EEB m\u1EB7t ${Z==="x"?"R":Z==="y"?"U":"F"}.`:`Xoay ${O?`<b>l\xE1t th\u1EE9 ${O}</b> t\xEDnh t\u1EEB m\u1EB7t ${H}`:T?`<b>hai l\xE1t ngo\xE0i</b> ph\xEDa m\u1EB7t ${H}`:`m\u1EB7t <b>${H}</b> (${Kh[H]}, t\xE2m ${Xn[c.map[H]]})`} ${dt}, ${ut} khi nh\xECn th\u1EB3ng v\xE0o m\u1EB7t ${H}.`}function Zt(){let b=c.seq;if(!b)return;let P=b.tokens[b.index];Yt("nowMove").textContent=P?bt(P):"\u2713",Yt("nowText").innerHTML=P?zt(P):`<b>Ho\xE0n th\xE0nh th\u1EBF n\xE0y.</b> ${b.def?.next||""}`;let L=Yt("formula");L.replaceChildren();let O=0;b.groups.forEach((Z,T)=>{let $=pt("div",{class:"moves"});for(let H of ai(Z.world)){let dt=O++;$.append(pt("button",{type:"button",class:"mv"+(dt<b.index?" done":"")+(dt===b.index?" cur":""),onclick:()=>Dt(dt)},bt(H)))}L.append(pt("div",{class:"fgroup"+(b.groupOf[b.index]===T?" cur":"")},pt("small",{},Z.label),$))}),Yt("pPlay").textContent=c.playing?"\u23F8 D\u1EEBng":b.index>=b.tokens.length?"\u21BA Xem l\u1EA1i":"\u25B6 Xem xoay",Yt("pPrev").disabled=b.index===0,Yt("pNext").disabled=b.index>=b.tokens.length}Yt("pPlay").onclick=()=>{c.playing?(c.playing=!1,Zt()):pe()},Yt("pNext").onclick=()=>{c.playing=!1,c.anim||yt()},Yt("pPrev").onclick=()=>{c.playing=!1,c.anim||Wt()},Yt("pStart").onclick=()=>Dt(0),Yt("pSpeed").onchange=b=>{c.speed=Number(b.target.value)};let re=t===4?["U","F","R","L","D","B","2U","2R","2L","Rw","Lw","Uw","x"]:["U","F","R","L","D","B"];function Jt(){let b=Yt("faces");b.replaceChildren();for(let P of re){let L=I(P),O=L?c.map[L]:null;b.append(pt("button",{type:"button",style:O?`--c:${Ys[O]}`:"--c:#8a958f",title:O?`${P}: ${Kh[L]}, t\xE2m ${Xn[O]}`:"Xoay c\u1EA3 kh\u1ED1i",onclick:()=>_e(P)},P+(c.dirCcw?"'":""),pt("small",{},O?Xn[O]:"c\u1EA3 kh\u1ED1i")))}}function me(b){c.dirCcw=b,Yt("dirCw").setAttribute("aria-pressed",String(!b)),Yt("dirCcw").setAttribute("aria-pressed",String(b)),Jt()}Yt("dirCw").onclick=()=>me(!1),Yt("dirCcw").onclick=()=>me(!0);function _e(b){if(c.queue.length>1)return;let P=st(b+(c.dirCcw?"'":""));if(c.mode==="practice")return mt(P);c.history.push(P),X(P,{rate:1.4,done:Bt})}let ve=b=>Yt("padActions").replaceChildren(...b.map(([P,L,O])=>pt("button",{type:"button",class:O||"",onclick:L},P))),q=b=>b.flatMap(P=>{let L=/^(.*?)(2)?('?)$/.exec(P);return Array(L[2]?2:1).fill(L[1]+L[3])});function rt(){let b=c.seq;c.mode="practice",Yt("player").hidden=!0,Yt("pad").hidden=!1,me(!1),c.practice={expected:q(b.tokens),pos:0,wrong:null,t0:null,errors:0},b.index=0,c.puzzle=new rn(t).apply(b.setup),B(),ve([["\u21B6 Ho\xE0n t\xE1c",ht],["G\u1EE3i \xFD n\u01B0\u1EDBc ti\u1EBFp",()=>{let P=c.practice.expected[c.practice.pos];P&&Et("N\u01B0\u1EDBc ti\u1EBFp: "+bt(P))}],["B\u1EAFt \u0111\u1EA7u l\u1EA1i",()=>ct(b.caseId,{practice:!0})],["Xem m\u1EABu",()=>ct(b.caseId)]]),ft()}function ft(){let b=c.practice,P=c.seq,L=Yt("practiceBar");L.hidden=!1;let O=P.groups.map(T=>ai(T.world).map(bt).join(" ")).join("  \xB7  "),Z=b.t0?((performance.now()-b.t0)/1e3).toFixed(1):"0.0";L.innerHTML=`<b>T\u1EF1 l\xE0m:</b> <span style="font-family:ui-monospace,monospace;font-weight:700">${O}</span><span class="spacer"></span> \u0110\xE3 \u0111\xFAng <b>${b.pos}/${b.expected.length}</b> \xB7 <span class="timer">${Z}s</span>`}function mt(b){let P=c.practice;if(P.wrong){Et("B\u1EA5m \u201CHo\xE0n t\xE1c\u201D tr\u01B0\u1EDBc \u0111\xE3.","bad");return}P.t0||(P.t0=performance.now(),P.tick=setInterval(ft,200));let L=P.expected[P.pos];b===L?(P.pos++,X(b,{rate:1.5,done:()=>{ft(),P.pos===P.expected.length&&Ot()}})):(P.wrong=b,P.errors++,X(b,{rate:1.5}),Et(`Ch\u01B0a \u0111\xFAng: c\u1EA7n ${bt(L)}. B\u1EA5m Ho\xE0n t\xE1c.`,"bad")),ft()}function ht(){let b=c.practice;c.anim||c.queue.length||(b.wrong?(X(qs(b.wrong),{rate:1.6}),b.wrong=null):b.pos>0&&(b.pos--,X(qs(b.expected[b.pos]),{rate:1.6})),ft())}function Ot(){let b=c.practice;clearInterval(b.tick);let P=((performance.now()-b.t0)/1e3).toFixed(1),L=c.seq.caseId;c.drillCount[L]=(c.drillCount[L]||0)+1,m.set("drills",c.drillCount),c.learned.add(c.seq.step.id),m.set("learned",[...c.learned]),Et(`\u0110\xFAng h\u1EBFt! ${P} gi\xE2y${b.errors?`, ${b.errors} l\u1EA7n b\u1EA5m nh\u1EA7m`:""}. L\u1EA7n luy\u1EC7n th\u1EE9 ${c.drillCount[L]}.`,"ok"),ft(),c.tab==="drill"&&Q()}function U(){J(),c.mode="free",c.seq=null,c.highlight=null,c.activeCase=null,Yt("player").hidden=!0,Yt("pad").hidden=!1,Yt("practiceBar").hidden=!0,ve([["\u21B6 Ho\xE0n t\xE1c",()=>{c.anim||c.queue.length||!c.history.length||X(qs(c.history.pop()),{rate:1.6,done:Bt})}],["X\xE1o tr\u1ED9n",kt,"primary"],["V\u1EC1 kh\u1ED1i \u0111\xE3 gi\u1EA3i",()=>{J(),c.puzzle=new rn(t),c.history=[],B(),Bt()}]]),B(),Bt()}function kt(){J();let b=t===4?["U","D","F","B","R","L","2R","2U","2F","Rw","Uw","Fw"]:["U","D","F","B","R","L"],P=null,L=[];for(let O=0;O<(t===4?40:25);O++){let Z;do Z=b[Math.floor(Math.random()*b.length)];while(Z===P);P=Z,L.push(Z+["","2","'"][Math.floor(Math.random()*3)])}c.puzzle=new rn(t).apply(L.join(" ")),c.history=[],B(),Bt(),Et("\u0110\xE3 x\xE1o tr\u1ED9n. B\u1EAFt \u0111\u1EA7u th\xF4i!")}function Bt(){if(c.mode!=="free"||c.tab!=="free")return;let b=Yt("progressList");if(!b)return;let P=r(c.puzzle),L=o.findIndex(([O])=>!P[O]);b.replaceChildren(...o.map(([O,Z],T)=>pt("li",{class:(P[O]?"ok":"")+(T===L?" now":"")},`${T+1}. ${Z}`))),Yt("hintBox").innerHTML=h({m:P,stage:L,puzzle:c.puzzle,S:c,toLocal:bt,STEPS:e})}window.__goStep=b=>{c.stepIndex=b,Ut("learn")},window.__front=b=>{it("G",b),Bt(),Et(`M\u1EB7t ${Xn[b]} \u0111\xE3 \u1EDF tr\u01B0\u1EDBc.`)},window.__grip=b=>{it(b),Bt()};let Rt=Yt("panel"),lt=(...b)=>Rt.replaceChildren(...b.flat().filter(P=>P!=null&&P!==!1));function Ut(b){c.tab=b,document.querySelectorAll(".tabs button").forEach(P=>P.setAttribute("aria-selected",String(P.dataset.tab===b))),Rt.setAttribute("aria-labelledby","tab-"+b),{intro:At,learn:S,free:N,drill:Q}[b]()}document.querySelectorAll(".tabs button").forEach(b=>b.onclick=()=>Ut(b.dataset.tab));function gt(b){J(),c.mode="view",c.highlight=null,c.seq=null,Yt("player").hidden=!0,Yt("pad").hidden=!0,c.puzzle=new rn(t),B(),b.forEach(P=>X(P,{rate:.7}))}function At(){it("G"),J(),c.mode="view",c.seq=null,c.highlight=null,c.puzzle=new rn(t),Yt("player").hidden=!0,Yt("pad").hidden=!0,B();let b=u.notation.map(([L,O])=>pt("button",{type:"button",onclick:()=>gt(ai(L).map(st))},pt("b",{},L),pt("small",{},O))),P=e.map((L,O)=>pt("button",{type:"button",onclick:()=>{c.stepIndex=O,Ut("learn")}},pt("b",{},String(O+1)),pt("span",{},L.short,pt("small",{},L.tier))));lt(pt("h2",{},u.title),...u.paragraphs.map(L=>pt("p",{},L)),pt("div",{class:"box idea"},pt("b",{},u.boxTitle),u.box),pt("h3",{},"K\xFD hi\u1EC7u: b\u1EA5m \u0111\u1EC3 xem"),pt("div",{class:"notation"},b),pt("p",{},u.notationNote),pt("h3",{},"L\u1ED9 tr\xECnh"),pt("div",{class:"roadmap"},P),u.extra?pt("div",{class:"box check"},pt("b",{},u.extra[0]),u.extra[1]):null)}function S(){let b=e[c.stepIndex];m.set("step",c.stepIndex);let P=n[b.grip],L=pt("div",{class:"stepper"},e.map((Z,T)=>pt("button",{type:"button",class:c.learned.has(Z.id)?"learned":"","aria-current":T===c.stepIndex?"step":!1,onclick:()=>{c.stepIndex=T,S()}},pt("b",{},String(T+1)),Z.short))),O=b.cases.map(Z=>{let T=f[Z.id];return pt("article",{class:"case"+(c.activeCase===Z.id?" active":""),"data-id":Z.id},pt("div",{class:"case-head"},pt("h4",{},Z.name),pt("span",{class:"tag alt"},Z.tag)),pt("p",{},Z.recog),pt("code",{class:"alg"},Z.groups.map(([,$])=>$).join("  ")," ",pt("span",{},`(${T.moves} n\u01B0\u1EDBc)`)),pt("div",{class:"case-actions"},pt("button",{type:"button",class:"primary",onclick:()=>{ct(Z.id),g()}},"\u25B6 Xem"),pt("button",{type:"button",onclick:()=>{ct(Z.id,{practice:!0}),g()}},"\u270B T\u1EF1 l\xE0m"),c.drillCount[Z.id]?pt("span",{class:"tag"},`\u0110\xE3 luy\u1EC7n ${c.drillCount[Z.id]} l\u1EA7n`):null))});lt(L,pt("p",{class:"eyebrow"},b.tier),pt("h2",{},b.title),pt("div",{class:"box idea"},pt("b",{},"\xDD ch\xEDnh"),b.idea),pt("div",{class:"grip-row"},pt("span",{},"\u270B C\xE1ch c\u1EA7m: ",pt("b",{},P.name),". ",P.text),pt("button",{type:"button",class:"pill",onclick:()=>{it(b.grip),Et("\u0110\xE3 xoay m\xF4 h\xECnh v\u1EC1 c\xE1ch c\u1EA7m n\xE0y")}},"Xem c\xE1ch c\u1EA7m")),pt("h3",{},"L\xE0m th\u1EBF n\xE0o"),pt("ol",{},b.how.map(Z=>pt("li",{},Z))),b.link?pt("p",{},pt("a",{href:b.link[0]},b.link[1])):null,pt("h3",{},`C\xE1c th\u1EBF c\u1EA7n nh\u1EADn d\u1EA1ng (${b.cases.length})`),pt("div",{class:"cases"},O),pt("div",{class:"box check"},pt("b",{},"T\u1EF1 ki\u1EC3m khi xong b\u01B0\u1EDBc"),b.check),pt("div",{class:"box warn"},pt("b",{},"L\u1ED7i hay g\u1EB7p"),pt("ul",{},b.mistakes.map(Z=>pt("li",{},Z)))),pt("div",{class:"step-nav"},pt("button",{type:"button",disabled:c.stepIndex===0,onclick:()=>{c.stepIndex--,S()}},"\u2190 B\u01B0\u1EDBc tr\u01B0\u1EDBc"),pt("button",{type:"button",class:"primary",onclick:()=>{c.learned.add(b.id),m.set("learned",[...c.learned]),c.stepIndex<e.length-1?(c.stepIndex++,S()):Ut("free")}},c.stepIndex<e.length-1?"\u0110\xE3 hi\u1EC3u, b\u01B0\u1EDBc ti\u1EBFp \u2192":"\u0110\xE3 hi\u1EC3u, sang T\u1EF1 xoay \u2192"))),(!c.activeCase||!b.cases.some(Z=>Z.id===c.activeCase))&&ct(b.cases[0].id)}let g=()=>{innerWidth<=980&&Yt("viewerCard").scrollIntoView({behavior:"smooth",block:"start"})};function N(){it("G",c.gripKey==="G"?c.front:null);let b=pt("input",{type:"text",class:"alg-input",placeholder:"V\xED d\u1EE5: R U R' U'","aria-label":"Nh\u1EADp c\xF4ng th\u1EE9c"}),P=()=>{try{let L=ai(b.value).map(st);new rn(t).apply(L.join(" ")),c.history.push(...L),L.forEach(O=>X(O,{done:Bt}))}catch(L){Et("C\xF4ng th\u1EE9c ch\u01B0a h\u1EE3p l\u1EC7: "+L.message,"bad")}};lt(pt("h2",{},"T\u1EF1 xoay v\xE0 gi\u1EA3i c\u1EA3 kh\u1ED1i"),pt("p",{},"K\xE9o tr\xEAn m\xF4 h\xECnh \u0111\u1EC3 nh\xECn quanh; b\u1EA5m n\xFAt t\xEAn m\u1EB7t b\xEAn d\u01B0\u1EDBi m\xF4 h\xECnh \u0111\u1EC3 xoay. Trang t\u1EF1 ki\u1EC3m em \u0111ang \u1EDF b\u01B0\u1EDBc n\xE0o v\xE0 g\u1EE3i \xFD."),pt("div",{class:"grip-row"},pt("span",{},"M\u1EB7t tr\u01B0\u1EDBc (v\xE0ng tr\xEAn):"),...An.map(L=>pt("button",{type:"button",class:"pill",onclick:()=>{it("G",L),Bt()}},Xn[L])),n.W?pt("button",{type:"button",class:"pill",onclick:()=>{it("W"),Bt()}},"Tr\u1EAFng tr\xEAn"):null,n.Y?pt("button",{type:"button",class:"pill",onclick:()=>{it("Y"),Bt()}},"L\u1EADt ng\u01B0\u1EE3c: v\xE0ng d\u01B0\u1EDBi"):null),pt("h3",{},"Ti\u1EBFn \u0111\u1ED9"),pt("ul",{class:"progress-list",id:"progressList"}),pt("h3",{},"G\u1EE3i \xFD"),pt("div",{class:"hint-box",id:"hintBox"}),pt("h3",{},"Ch\u1EA1y m\u1ED9t c\xF4ng th\u1EE9c"),pt("div",{class:"row"},b,pt("button",{type:"button",class:"primary",onclick:P},"Ch\u1EA1y"))),U()}function Q(){lt(pt("h2",{},"Luy\u1EC7n c\xF4ng th\u1EE9c cho quen tay"),pt("p",{},"B\u1EA5m \u201CLuy\u1EC7n\u201D, r\u1ED3i t\u1EF1 b\u1EA5m t\u1EEBng n\u01B0\u1EDBc tr\xEAn b\xE0n ph\xEDm xoay. Trang ki\u1EC3m \u0111\xFAng sai v\xE0 b\u1EA5m gi\u1EDD. L\xE0m \u0111\xFAng 5 l\u1EA7n li\u1EC1n r\u1ED3i m\u1EDBi t\u0103ng t\u1ED1c tr\xEAn kh\u1ED1i th\u1EADt."),pt("div",{class:"drills"},a.map(([b,P,L,O])=>pt("div",{class:"drill"},pt("div",{},pt("h4",{},b),pt("p",{},L),c.drillCount[O]?pt("span",{class:"count"},`\u0110\xE3 luy\u1EC7n ${c.drillCount[O]} l\u1EA7n`):null),pt("div",{class:"row"},pt("button",{type:"button",onclick:()=>{ct(O),g()}},"Xem"),pt("button",{type:"button",class:"primary",onclick:()=>{ct(O,{practice:!0}),g()}},"Luy\u1EC7n")),pt("div",{class:"alg"},P)))),pt("div",{class:"box idea"},pt("b",{},"M\u1EB9o n\xE2ng t\u1ED1c"),i.speedTip)),c.seq||ct(a[0][3])}Yt("camGrip").onclick=()=>k(!1),Yt("camFlip").onclick=()=>k(!0),Yt("labelsBtn").onclick=b=>{c.labels=!c.labels,b.currentTarget.setAttribute("aria-pressed",String(c.labels))},Yt("dimBtn").onclick=b=>{c.dim=!c.dim,b.currentTarget.setAttribute("aria-pressed",String(c.dim)),B()},Yt("collapseBtn").onclick=b=>{let P=Yt("viewerCard").classList.toggle("collapsed");b.currentTarget.setAttribute("aria-expanded",String(!P)),b.currentTarget.textContent=P?"M\u1EDF r\u1ED9ng":"Thu g\u1ECDn"},Yt("presentBtn").onclick=b=>{let P=document.body.classList.toggle("present");b.currentTarget.setAttribute("aria-pressed",String(P)),setTimeout(()=>{D(),k()},60)},Yt("fullBtn").onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()},document.addEventListener("keydown",b=>{b.target.closest("input,select,textarea")||(b.key===" "&&c.seq&&c.mode==="view"&&(b.preventDefault(),Yt("pPlay").click()),b.key==="ArrowRight"&&c.mode==="view"&&Yt("pNext").click(),b.key==="ArrowLeft"&&c.mode==="view"&&Yt("pPrev").click())}),it("G",null,{camera:!1}),R(!1),k(),B();let Y=new URLSearchParams(location.search).get("tab")||"intro";Ut(["intro","learn","free","drill"].includes(Y)?Y:"intro"),requestAnimationFrame(et),window.__cube={S:c,loadCase:ct}}function Qh({m:i,stage:t,puzzle:e,S:n,toLocal:s,STEPS:r}){if(t<0)return"<b>Kh\u1ED1i \u0111\xE3 \u0111\u01B0\u1EE3c gi\u1EA3i!</b> B\u1EA5m \u201CX\xE1o tr\u1ED9n\u201D \u0111\u1EC3 luy\u1EC7n ti\u1EBFp.";let o=c=>`<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__goStep(${c})">Xem b\xE0i: ${r[c].title}</button></div>`;if(t<3)return`Em \u0111ang \u1EDF <b>${r[t].title}</b>. ${r[t].idea}${o(t)}`;if(t===6){let c=`<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__grip('Y')">C\xE1ch 1: l\u1EADt ng\u01B0\u1EE3c (v\xE0ng d\u01B0\u1EDBi)</button><button type="button" class="pill" onclick="window.__grip('G')">C\xE1ch 2: gi\u1EEF v\xE0ng tr\xEAn</button></div>`;if(n.gripKey==="W")return"B\u01B0\u1EDBc l\u1EADt g\xF3c: ch\u1ECDn m\u1ED9t trong hai c\xE1ch c\u1EA7m."+c;let _=n.gripKey==="Y",v=sa(e,n.map.F,n.map.R),d=_?"d\u01B0\u1EDBi-tr\u01B0\u1EDBc-ph\u1EA3i":"tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i",p=_?"R U R' U'":"R' D' R D",M=_?"D":"U";return v.up.color==="U"?`G\xF3c ${d} \u0111\xE3 \u0111\xFAng h\u01B0\u1EDBng. <b>Ch\u1EC9 xoay ${M}</b> \u0111\u1EC3 \u0111\u01B0a g\xF3c ch\u01B0a \u0111\xFAng t\u1EDBi ${d} (ho\u1EB7c xoay ${M} cho kh\u1EDBp n\u1EBFu xong h\u1EBFt).`+c:`\xD4 v\xE0ng c\u1EE7a g\xF3c ${d} nh\xECn ${v.a.color==="U"?"ra tr\u01B0\u1EDBc: l\xE0m <b>4 l\u1EA7n</b>":"sang ph\u1EA3i: l\xE0m <b>2 l\u1EA7n</b>"} ${p}.`+c}if(n.gripKey!=="G")return`\u0110\u1ED5i sang c\xE1ch c\u1EA7m v\xE0ng tr\xEAn \u0111\u1EC3 l\xE0m t\u1EA7ng cu\u1ED1i. <div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__grip('G')">C\u1EA7m v\xE0ng tr\xEAn</button></div>`;let a=["","U","U2","U'"],h=c=>c.map((_,v)=>c[(v+An.indexOf(n.front))%4]),l=(c,_)=>{for(let v=0;v<4;v++){let d=e.clone();if(v&&d.apply(a[v]),_(h(c(d))))return v}return-1},u=c=>An.map(_=>Ks(c,_).up.color==="U"),m=c=>An.map(_=>Ks(c,_).side.color===_),f=c=>c===n.front?"":`<div class="row" style="margin-top:8px"><button type="button" class="pill" onclick="window.__front('${c}')">Xoay kh\u1ED1i \u0111\u1EC3 m\u1EB7t ${Xn[c]} \u1EDF tr\u01B0\u1EDBc</button></div>`;if(t===3){let c=u(e).filter(Boolean).length;if(c%2)return"S\u1ED1 c\u1EA1nh v\xE0ng ng\u1EEDa l\xE0 s\u1ED1 l\u1EBB: \u0111\xE2y l\xE0 <b>parity</b> c\u1EE7a 4\xD74 (ho\u1EB7c kh\u1ED1i b\u1ECB th\xE1o l\u1EAFp sai). Xem b\u01B0\u1EDBc Parity l\u1EADt c\u1EA1nh.";if(c===0)return"Th\u1EBF <b>Ch\u1EA5m</b>: l\xE0m <b>F R U R' U' F'</b> \u1EDF \u0111\xE2u c\u0169ng \u0111\u01B0\u1EE3c."+o(3);let _=l(u,d=>!d[0]&&!d[1]&&d[2]&&d[3]);if(_>=0)return`Th\u1EBF <b>Ch\u1EEF L</b>. ${_?`Xoay <b>${s(a[_])}</b> \u0111\u1EC3 L \u1EDF sau \u2013 tr\xE1i, r\u1ED3i`:"L \u0111\xE3 \u1EDF sau \u2013 tr\xE1i:"} l\xE0m <b>F R U R' U' F'</b>.`;let v=l(u,d=>!d[0]&&d[1]&&!d[2]&&d[3]);if(v>=0)return`Th\u1EBF <b>\u0110\u01B0\u1EDDng th\u1EB3ng</b>. ${v?`Xoay <b>${s(a[v])}</b> cho \u0111\u01B0\u1EDDng n\u1EB1m ngang, r\u1ED3i`:"\u0110\u01B0\u1EDDng \u0111\xE3 n\u1EB1m ngang:"} l\xE0m <b>F R U R' U' F'</b>.`}if(t===4){let c={c:-1};for(let v=0;v<4;v++){let d=e.clone();v&&d.apply(a[v]);let p=m(d),M=p.filter(Boolean).length;M>c.c&&(c={c:M,k:v,p})}if(c.k)return`Xoay <b>${s(a[c.k])}</b> \u0111\u1EC3 c\xF3 ${c.c} c\u1EA1nh kh\u1EDBp t\xE2m, r\u1ED3i xem l\u1EA1i g\u1EE3i \xFD.`;if(c.c===2&&c.p[0]===c.p[2])return"Hai c\u1EA1nh kh\u1EDBp <b>\u0111\u1ED1i di\u1EC7n</b>: l\xE0m <b>R U R' U R U2 R' U</b> m\u1ED9t l\u1EA7n, r\u1ED3i xoay U kh\u1EDBp l\u1EA1i.";let _=An.find(v=>{let d=c.p.map((p,M)=>c.p[(M+An.indexOf(v))%4]);return d[1]&&d[2]});return`Hai c\u1EA1nh kh\u1EDBp <b>k\u1EC1 nhau</b>: c\u1EA7m \u0111\u1EC3 ch\xFAng \u1EDF ph\u1EA3i v\xE0 sau, l\xE0m <b>R U R' U R U2 R' U</b>.${f(_)}`}if(t===5){let c=(v,[d,p])=>{let M=sa(v,d,p);return[M.up.color,M.a.color,M.b.color].sort().join()===["U",d,p].sort().join()},_=An.find((v,d)=>c(e,Js[d]));return _?`G\xF3c \u1EDF khe tr\u01B0\u1EDBc-ph\u1EA3i c\u1EE7a m\u1EB7t ${Xn[_]} \u0111\xE3 \u0111\xFAng v\u1ECB tr\xED. C\u1EA7m m\u1EB7t \u0111\xF3 \u1EDF tr\u01B0\u1EDBc r\u1ED3i l\xE0m <b>U R U' L' U R' U' L</b> (1\u20132 l\u1EA7n).${f(_)}`:"Ch\u01B0a c\xF3 g\xF3c n\xE0o \u0111\xFAng v\u1ECB tr\xED: l\xE0m <b>U R U' L' U R' U' L</b> m\u1ED9t l\u1EA7n \u1EDF \u0111\xE2u c\u0169ng \u0111\u01B0\u1EE3c."}return o(Math.max(0,t))}var tu={G:{name:"V\xE0ng tr\xEAn",U:"U",F:"F",text:"M\u1EB7t v\xE0ng \u1EDF tr\xEAn, m\u1EB7t tr\u1EAFng \u1EDF d\u01B0\u1EDBi, m\u1EB7t xanh l\xE1 \u1EDF tr\u01B0\u1EDBc."},W:{name:"Tr\u1EAFng tr\xEAn",U:"D",F:"F",text:"M\u1EB7t tr\u1EAFng \u1EDF tr\xEAn, m\u1EB7t v\xE0ng \u1EDF d\u01B0\u1EDBi, m\u1EB7t xanh l\xE1 v\u1EABn \u1EDF tr\u01B0\u1EDBc."},Y:{name:"L\u1EADt ng\u01B0\u1EE3c \xB7 v\xE0ng d\u01B0\u1EDBi",U:"D",F:"F",text:"L\u1EADt ng\u01B0\u1EE3c kh\u1ED1i: m\u1EB7t v\xE0ng xu\u1ED1ng d\u01B0\u1EDBi, m\u1EB7t xanh l\xE1 v\u1EABn \u1EDF tr\u01B0\u1EDBc. Nh\u1EDD v\u1EADy d\xF9ng l\u1EA1i \u0111\xFAng nh\u1ECBp R U R' U'."}},tn=(i,t,e="Nh\u1ECBp")=>Array.from({length:t},(n,s)=>[`${e} ${s+1}`,i]),en={SEXY:"R U R' U'",TWIST:"R' D' R D",RIGHT:"U R U' R' U' F' U F",LEFT:"U' L' U L U F U' F'",EO:"F R U R' U' F'",SUNE:"R U R' U R U2 R'",CP:"U R U' L' U R' U' L"},eu=[{id:"cong-trang",short:"D\u1EA5u c\u1ED9ng tr\u1EAFng",title:"B\u01B0\u1EDBc 1 \xB7 D\u1EA5u c\u1ED9ng tr\u1EAFng",grip:"W",goal:"cross",tier:"T\u1EA7ng 1",idea:"Gh\xE9p 4 c\u1EA1nh tr\u1EAFng quanh t\xE2m tr\u1EAFng th\xE0nh d\u1EA5u c\u1ED9ng. Kh\xF4ng ch\u1EC9 4 \xF4 tr\u1EAFng: m\xE0u b\xEAn c\u1EE7a m\u1ED7i c\u1EA1nh ph\u1EA3i tr\xF9ng v\u1EDBi t\xE2m b\xEAn d\u01B0\u1EDBi.",how:["C\u1EA7m tr\u1EAFng \u1EDF tr\xEAn. Ch\u1ECDn m\u1ED9t c\u1EA1nh tr\u1EAFng, nh\xECn m\xE0u c\xF2n l\u1EA1i c\u1EE7a n\xF3.","Xoay c\u1EA3 kh\u1ED1i (gi\u1EEF tr\u1EAFng tr\xEAn) \u0111\u1EC3 t\xE2m c\xF9ng m\xE0u ra ph\xEDa tr\u01B0\u1EDBc (F).","\u0110\u01B0a c\u1EA1nh v\xE0o m\u1EB7t F r\u1ED3i d\xF9ng m\u1ED9t trong c\xE1c th\u1EBF d\u01B0\u1EDBi \u0111\xE2y.","Ki\u1EC3m: m\xE0u b\xEAn c\u1EE7a c\u1EA1nh tr\xF9ng t\xE2m F. Sang c\u1EA1nh k\u1EBF ti\u1EBFp."],check:"Nh\xECn t\u1EEB tr\xEAn: d\u1EA5u c\u1ED9ng tr\u1EAFng. Nh\xECn quanh: 4 m\xE0u b\xEAn tr\xF9ng 4 t\xE2m.",mistakes:["C\xF3 d\u1EA5u c\u1ED9ng tr\u1EAFng nh\u01B0ng m\xE0u b\xEAn l\u1EC7ch t\xE2m: xoay U th\u1EED; n\u1EBFu v\u1EABn l\u1EC7ch ph\u1EA3i th\xE1o c\u1EA1nh sai ra.","Xoay U \u0111\u1EC3 tr\xE1nh r\u1ED3i qu\xEAn tr\u1EA3 U."],cases:[{id:"a1",name:"C\u1EA1nh \u1EDF t\u1EA7ng d\u01B0\u1EDBi, tr\u1EAFng nh\xECn xu\u1ED1ng",recog:"C\u1EA1nh n\u1EB1m ngay d\u01B0\u1EDBi m\u1EB7t F (t\u1EA7ng d\u01B0\u1EDBi c\xF9ng), \xF4 tr\u1EAFng n\u1EB1m \u1EDF m\u1EB7t \u0111\xE1y.",groups:[["\u0110\u01B0a l\xEAn","F2"]],tag:"F2"},{id:"a2",name:"T\u1EA7ng gi\u1EEFa b\xEAn ph\u1EA3i, tr\u1EAFng nh\xECn sang ph\u1EA3i",recog:"C\u1EA1nh \u1EDF m\xE9p ph\u1EA3i c\u1EE7a F, \xF4 tr\u1EAFng n\u1EB1m \u1EDF m\u1EB7t R.",groups:[["\u0110\u01B0a l\xEAn","F'"]],tag:"M\u1ED9t n\u01B0\u1EDBc"},{id:"a3",name:"T\u1EA7ng gi\u1EEFa b\xEAn tr\xE1i, tr\u1EAFng nh\xECn sang tr\xE1i",recog:"C\u1EA1nh \u1EDF m\xE9p tr\xE1i c\u1EE7a F, \xF4 tr\u1EAFng n\u1EB1m \u1EDF m\u1EB7t L.",groups:[["\u0110\u01B0a l\xEAn","F"]],tag:"M\u1ED9t n\u01B0\u1EDBc"},{id:"a4",name:"T\u1EA7ng gi\u1EEFa b\xEAn ph\u1EA3i, tr\u1EAFng nh\xECn ra tr\u01B0\u1EDBc",recog:"C\u1EA1nh \u1EDF m\xE9p ph\u1EA3i c\u1EE7a F nh\u01B0ng \xF4 tr\u1EAFng n\u1EB1m \u1EDF m\u1EB7t F.",groups:[["Tr\xE1nh","U'"],["\u0110\u01B0a l\xEAn","R"],["Tr\u1EA3","U"]],tag:"Tr\xE1nh \u2013 \u0111\u01B0a \u2013 tr\u1EA3"},{id:"a5",name:"T\u1EA7ng gi\u1EEFa b\xEAn tr\xE1i, tr\u1EAFng nh\xECn ra tr\u01B0\u1EDBc",recog:"C\u1EA1nh \u1EDF m\xE9p tr\xE1i c\u1EE7a F, \xF4 tr\u1EAFng n\u1EB1m \u1EDF m\u1EB7t F.",groups:[["Tr\xE1nh","U"],["\u0110\u01B0a l\xEAn","L'"],["Tr\u1EA3","U'"]],tag:"Tr\xE1nh \u2013 \u0111\u01B0a \u2013 tr\u1EA3"},{id:"a6",name:"T\u1EA7ng d\u01B0\u1EDBi, tr\u1EAFng nh\xECn ra tr\u01B0\u1EDBc",recog:"C\u1EA1nh \u1EDF ngay d\u01B0\u1EDBi m\u1EB7t F, \xF4 tr\u1EAFng n\u1EB1m \u1EDF m\u1EB7t F.",groups:[["\u0110\u01B0a l\xEAn gi\u1EEFa","F'"],["Tr\xE1nh","U'"],["\u0110\u01B0a l\xEAn","R"],["Tr\u1EA3","U"]],tag:"4 n\u01B0\u1EDBc"},{id:"a7",name:"\u0110\xFAng ch\u1ED7 nh\u01B0ng b\u1ECB l\u1EADt",recog:"C\u1EA1nh \u1EDF tr\xEAn-tr\u01B0\u1EDBc nh\u01B0ng \xF4 tr\u1EAFng nh\xECn ra tr\u01B0\u1EDBc.",groups:[["H\u1EA1 xu\u1ED1ng","F"],["Tr\xE1nh","U'"],["\u0110\u01B0a l\xEAn","R"],["Tr\u1EA3","U"]],tag:"F U' R U"}]},{id:"goc-trang",short:"G\xF3c tr\u1EAFng",title:"B\u01B0\u1EDBc 2 \xB7 B\u1ED1n g\xF3c tr\u1EAFng",grip:"G",goal:"firstLayer",tier:"T\u1EA7ng 1",idea:"L\u1EADt kh\u1ED1i: tr\u1EAFng xu\u1ED1ng d\u01B0\u1EDBi. \u0110\u01B0a t\u1EEBng g\xF3c tr\u1EAFng l\xEAn ngay tr\xEAn khe c\u1EE7a n\xF3 r\u1ED3i l\u1EB7p nh\u1ECBp R U R' U' (l\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1) \u0111\u1EBFn khi g\xF3c v\xE0o \u0111\xFAng.",how:["T\xECm g\xF3c c\xF3 m\xE0u tr\u1EAFng \u1EDF t\u1EA7ng tr\xEAn, \u0111\u1ECDc hai m\xE0u c\xF2n l\u1EA1i.","Xoay U \u0111\u1EC3 g\xF3c n\u1EB1m ngay tr\xEAn khe gi\u1EEFa hai t\xE2m c\xF9ng m\xE0u; xoay c\u1EA3 kh\u1ED1i \u0111\u1EC3 khe \u0111\xF3 \u1EDF tr\u01B0\u1EDBc-ph\u1EA3i.","L\u1EB7p R U R' U' theo s\u1ED1 l\u1EA7n \u1EDF th\u1EBF b\xEAn d\u01B0\u1EDBi.","G\xF3c k\u1EB9t sai \u1EDF t\u1EA7ng d\u01B0\u1EDBi: l\xE0m 1 nh\u1ECBp \u0111\u1EC3 k\xE9o n\xF3 l\xEAn tr\u01B0\u1EDBc."],check:"M\u1EB7t tr\u1EAFng \u0111\u1EA7y \u0111\u1EE7; h\xE0ng d\u01B0\u1EDBi c\u1EE7a 4 m\u1EB7t b\xEAn kh\u1EDBp t\xE2m.",mistakes:["Ng\u1EAFt nh\u1ECBp gi\u1EEFa ch\u1EEBng: lu\xF4n l\xE0m \u0111\u1EE7 4 n\u01B0\u1EDBc.","Xoay c\u1EA3 kh\u1ED1i gi\u1EEFa c\xE1c nh\u1ECBp c\u1EE7a c\xF9ng m\u1ED9t g\xF3c."],cases:[{id:"b1",name:"Tr\u1EAFng nh\xECn sang ph\u1EA3i",recog:"G\xF3c \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, \xF4 tr\u1EAFng n\u1EB1m \u1EDF m\u1EB7t R.",groups:tn(en.SEXY,1),tag:"1 nh\u1ECBp"},{id:"b2",name:"Tr\u1EAFng nh\xECn l\xEAn",recog:"G\xF3c \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, \xF4 tr\u1EAFng n\u1EB1m \u1EDF m\u1EB7t tr\xEAn.",groups:tn(en.SEXY,3),tag:"3 nh\u1ECBp"},{id:"b3",name:"Tr\u1EAFng nh\xECn ra tr\u01B0\u1EDBc",recog:"G\xF3c \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, \xF4 tr\u1EAFng n\u1EB1m \u1EDF m\u1EB7t F.",groups:tn(en.SEXY,5),tag:"5 nh\u1ECBp"},{id:"b4",name:"K\u1EB9t trong khe, tr\u1EAFng nh\xECn sang ph\u1EA3i",recog:"G\xF3c \u0111\xE3 \u1EDF khe d\u01B0\u1EDBi nh\u01B0ng \xF4 tr\u1EAFng nh\xECn sang R.",groups:tn(en.SEXY,2),tag:"2 nh\u1ECBp"},{id:"b5",name:"K\u1EB9t trong khe, tr\u1EAFng nh\xECn ra tr\u01B0\u1EDBc",recog:"G\xF3c \u0111\xE3 \u1EDF khe d\u01B0\u1EDBi nh\u01B0ng \xF4 tr\u1EAFng nh\xECn ra F.",groups:tn(en.SEXY,4),tag:"4 nh\u1ECBp"}]},{id:"tang-2",short:"T\u1EA7ng 2",title:"B\u01B0\u1EDBc 3 \xB7 T\u1EA7ng gi\u1EEFa",grip:"G",goal:"f2l",tier:"T\u1EA7ng 2",idea:"T\xECm c\u1EA1nh KH\xD4NG c\xF3 m\xE0u v\xE0ng \u1EDF t\u1EA7ng tr\xEAn. Xoay U \u0111\u1EC3 m\xE0u tr\u01B0\u1EDBc c\u1EE7a c\u1EA1nh kh\u1EDBp t\xE2m tr\u01B0\u1EDBc m\u1EB7t, r\u1ED3i nh\xECn m\xE0u tr\xEAn c\u1EE7a c\u1EA1nh \u0111\u1EC3 bi\u1EBFt ch\xE8n sang tr\xE1i hay sang ph\u1EA3i.",how:["T\xECm c\u1EA1nh \u1EDF t\u1EA7ng tr\xEAn kh\xF4ng c\xF3 m\xE0u v\xE0ng.","Xoay U cho \xF4 \u1EDF m\u1EB7t b\xEAn tr\xF9ng m\xE0u t\xE2m m\u1EB7t \u0111\xF3; xoay c\u1EA3 kh\u1ED1i \u0111\u1EC3 m\u1EB7t \u0111\xF3 \u1EDF tr\u01B0\u1EDBc.","\xD4 tr\xEAn tr\xF9ng t\xE2m ph\u1EA3i \u2192 ch\xE8n ph\u1EA3i. Tr\xF9ng t\xE2m tr\xE1i \u2192 ch\xE8n tr\xE1i.","C\u1EA1nh k\u1EB9t sai trong t\u1EA7ng gi\u1EEFa: ch\xE8n m\u1ED9t c\u1EA1nh b\u1EA5t k\u1EF3 v\xE0o khe \u0111\xF3 \u0111\u1EC3 k\xE9o n\xF3 ra."],check:"Hai t\u1EA7ng d\u01B0\u1EDBi ho\xE0n ch\u1EC9nh, ch\u1EC9 c\xF2n m\u1EB7t v\xE0ng.",mistakes:["Ch\u1ECDn c\u1EA1nh c\xF3 m\xE0u v\xE0ng: c\u1EA1nh \u0111\xF3 thu\u1ED9c t\u1EA7ng cu\u1ED1i.","Nh\u1EA7m h\u01B0\u1EDBng ch\xE8n: nh\xECn m\xE0u tr\xEAn c\u1EE7a c\u1EA1nh, kh\xF4ng nh\xECn m\xE0u tr\u01B0\u1EDBc."],cases:[{id:"m1",name:"Ch\xE8n sang ph\u1EA3i",recog:"C\u1EA1nh \u1EDF tr\xEAn-tr\u01B0\u1EDBc, \xF4 tr\u01B0\u1EDBc kh\u1EDBp t\xE2m F, \xF4 tr\xEAn tr\xF9ng m\xE0u t\xE2m R.",groups:[["Nh\u1ECBp \u0111i","U R U' R'"],["Nh\u1ECBp v\u1EC1","U' F' U F"]],tag:"U R U' R' U' F' U F"},{id:"m2",name:"Ch\xE8n sang tr\xE1i",recog:"C\u1EA1nh \u1EDF tr\xEAn-tr\u01B0\u1EDBc, \xF4 tr\u01B0\u1EDBc kh\u1EDBp t\xE2m F, \xF4 tr\xEAn tr\xF9ng m\xE0u t\xE2m L.",groups:[["Nh\u1ECBp \u0111i","U' L' U L"],["Nh\u1ECBp v\u1EC1","U F U' F'"]],tag:"U' L' U L U F U' F'"}]},{id:"cong-vang",short:"D\u1EA5u c\u1ED9ng v\xE0ng",title:"B\u01B0\u1EDBc 4 \xB7 D\u1EA5u c\u1ED9ng v\xE0ng",grip:"G",goal:"yellowCross",tier:"T\u1EA7ng cu\u1ED1i",idea:"Nh\xECn m\u1EB7t v\xE0ng theo chu\u1ED7i ch\u1EA5m \u2192 L \u2192 \u0111\u01B0\u1EDDng th\u1EB3ng \u2192 d\u1EA5u c\u1ED9ng. Ch\u1EC9 m\u1ED9t c\xF4ng th\u1EE9c F R U R' U' F'. Ch\u01B0a c\u1EA7n m\xE0u b\xEAn kh\u1EDBp.",how:["Ch\u1EC9 \u0111\u1EBFm c\xE1c c\u1EA1nh c\xF3 \xF4 v\xE0ng h\u01B0\u1EDBng l\xEAn (b\u1ECF qua g\xF3c).","Ch\u1EA5m: l\xE0m \u1EDF \u0111\xE2u c\u0169ng \u0111\u01B0\u1EE3c.","Ch\u1EEF L: xoay U \u0111\u1EC3 L n\u1EB1m \u1EDF sau v\xE0 tr\xE1i (nh\u01B0 kim \u0111\u1ED3ng h\u1ED3 ch\u1EC9 9 gi\u1EDD 12 gi\u1EDD).","\u0110\u01B0\u1EDDng th\u1EB3ng: xoay U cho \u0111\u01B0\u1EDDng n\u1EB1m ngang (tr\xE1i \u2013 ph\u1EA3i)."],check:"D\u1EA5u c\u1ED9ng v\xE0ng tr\xEAn m\u1EB7t tr\xEAn.",mistakes:["\u0110\u1EB7t L sai h\u01B0\u1EDBng: c\xF4ng th\u1EE9c v\u1EABn ch\u1EA1y nh\u01B0ng quay v\u1EC1 ch\u1EEF L kh\xE1c."],cases:[{id:"o1",name:"Ch\u1EA5m",recog:"Kh\xF4ng c\u1EA1nh n\xE0o c\xF3 v\xE0ng h\u01B0\u1EDBng l\xEAn.",groups:[["M\u1EDF","F"],["Nh\u1ECBp quen tay","R U R' U'"],["\u0110\xF3ng","F'"]],tag:"Ch\u1EA5m \u2192 L"},{id:"o2",name:"Ch\u1EEF L",recog:"Hai c\u1EA1nh v\xE0ng \u1EDF sau v\xE0 tr\xE1i t\u1EA1o ch\u1EEF L.",groups:[["M\u1EDF","F"],["Nh\u1ECBp quen tay","R U R' U'"],["\u0110\xF3ng","F'"]],tag:"L \u2192 \u0111\u01B0\u1EDDng"},{id:"o3",name:"\u0110\u01B0\u1EDDng th\u1EB3ng",recog:"Hai c\u1EA1nh v\xE0ng \u1EDF tr\xE1i v\xE0 ph\u1EA3i t\u1EA1o \u0111\u01B0\u1EDDng ngang.",groups:[["M\u1EDF","F"],["Nh\u1ECBp quen tay","R U R' U'"],["\u0110\xF3ng","F'"]],tag:"\u0110\u01B0\u1EDDng \u2192 d\u1EA5u c\u1ED9ng"}]},{id:"canh-vang",short:"Ho\xE1n v\u1ECB c\u1EA1nh",title:"B\u01B0\u1EDBc 5 \xB7 Ho\xE1n v\u1ECB c\u1EA1nh v\xE0ng",grip:"G",goal:"yellowEdges",tier:"T\u1EA7ng cu\u1ED1i",idea:"C\xF3 d\u1EA5u c\u1ED9ng r\u1ED3i th\xEC cho m\xE0u b\xEAn c\u1EE7a 4 c\u1EA1nh kh\u1EDBp t\xE2m. Xoay U t\xECm nhi\u1EC1u c\u1EA1nh kh\u1EDBp nh\u1EA5t, r\u1ED3i d\xF9ng R U R' U R U2 R' U.",how:["Xoay U \u0111\u1EBFn khi c\xF3 \xEDt nh\u1EA5t 2 c\u1EA1nh kh\u1EDBp t\xE2m.","Hai c\u1EA1nh kh\u1EDBp k\u1EC1 nhau: c\u1EA7m \u0111\u1EC3 ch\xFAng \u1EDF ph\u1EA3i v\xE0 sau, l\xE0m c\xF4ng th\u1EE9c.","Hai c\u1EA1nh kh\u1EDBp \u0111\u1ED1i di\u1EC7n: l\xE0m c\xF4ng th\u1EE9c m\u1ED9t l\u1EA7n \u1EDF \u0111\xE2u c\u0169ng \u0111\u01B0\u1EE3c, r\u1ED3i th\xE0nh th\u1EBF k\u1EC1 nhau."],check:"D\u1EA5u c\u1ED9ng v\xE0ng v\xE0 4 m\xE0u b\xEAn kh\u1EDBp t\xE2m.",mistakes:["Qu\xEAn n\u01B0\u1EDBc U cu\u1ED1i c\xF4ng th\u1EE9c."],cases:[{id:"p1",name:"Hai c\u1EA1nh kh\u1EDBp k\u1EC1 nhau",recog:"Hai c\u1EA1nh kh\u1EDBp t\xE2m n\u1EB1m \u1EDF ph\u1EA3i (R) v\xE0 sau (B).",groups:[["C\xF4ng th\u1EE9c","R U R' U R U2 R'"],["Tr\u1EA3","U"]],tag:"Xong lu\xF4n"},{id:"p2",name:"Hai c\u1EA1nh kh\u1EDBp \u0111\u1ED1i di\u1EC7n",recog:"Hai c\u1EA1nh kh\u1EDBp t\xE2m n\u1EB1m \u0111\u1ED1i di\u1EC7n nhau (tr\u01B0\u1EDBc \u2013 sau).",groups:[["C\xF4ng th\u1EE9c","R U R' U R U2 R'"],["Tr\u1EA3","U"]],tag:"Th\xE0nh k\u1EC1 nhau"}]},{id:"dat-goc",short:"\u0110\u01B0a g\xF3c v\u1EC1 ch\u1ED7",title:"B\u01B0\u1EDBc 6 \xB7 \u0110\u01B0a g\xF3c v\u1EC1 \u0111\xFAng v\u1ECB tr\xED",grip:"G",goal:"cornersPlaced",tier:"T\u1EA7ng cu\u1ED1i",idea:"G\xF3c \u0111\xFAng v\u1ECB tr\xED l\xE0 g\xF3c c\xF3 \u0111\u1EE7 ba m\xE0u c\u1EE7a khe, CH\u01AFA c\u1EA7n v\xE0ng ng\u1EEDa \u2014 \u0111\xF3 l\xE0 vi\u1EC7c c\u1EE7a b\u01B0\u1EDBc cu\u1ED1i. C\xF4ng th\u1EE9c U R U' L' U R' U' L gi\u1EEF y\xEAn g\xF3c tr\u01B0\u1EDBc-ph\u1EA3i, \u0111\u1ED5i v\xF2ng ba g\xF3c c\xF2n l\u1EA1i.",how:["T\xECm m\u1ED9t g\xF3c \u0111\xE3 \u0111\xFAng v\u1ECB tr\xED. C\u1EA7m \u0111\u1EC3 n\xF3 \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i.","L\xE0m c\xF4ng th\u1EE9c 1 ho\u1EB7c 2 l\u1EA7n \u0111\u1EBFn khi c\u1EA3 4 g\xF3c \u0111\xFAng v\u1ECB tr\xED.","Ch\u01B0a c\xF3 g\xF3c n\xE0o \u0111\xFAng: l\xE0m m\u1ED9t l\u1EA7n \u1EDF \u0111\xE2u c\u0169ng \u0111\u01B0\u1EE3c, r\u1ED3i t\xECm l\u1EA1i."],check:"M\u1ED7i g\xF3c n\u1EB1m \u0111\xFAng khe theo ba m\xE0u (c\xF3 th\u1EC3 c\xF2n xoay l\u1EC7ch).",mistakes:["Cho r\u1EB1ng g\xF3c sai v\xEC v\xE0ng ch\u01B0a ng\u1EEDa."],cases:[{id:"q1",name:"M\u1ED9t g\xF3c \u0111\xFAng \u1EDF tr\u01B0\u1EDBc-ph\u1EA3i \xB7 1 l\u1EA7n",recog:"G\xF3c tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i \u0111\xFAng v\u1ECB tr\xED; ba g\xF3c c\xF2n l\u1EA1i \u0111\u1ED5i v\xF2ng.",groups:[["C\xF4ng th\u1EE9c","U R U' L' U R' U' L"]],tag:"1 l\u1EA7n"},{id:"q2",name:"M\u1ED9t g\xF3c \u0111\xFAng \u1EDF tr\u01B0\u1EDBc-ph\u1EA3i \xB7 2 l\u1EA7n",recog:"Nh\u01B0 tr\xEAn nh\u01B0ng ba g\xF3c kia quay v\xF2ng chi\u1EC1u ng\u01B0\u1EE3c l\u1EA1i.",groups:[["L\u1EA7n 1","U R U' L' U R' U' L"],["L\u1EA7n 2","U R U' L' U R' U' L"]],tag:"2 l\u1EA7n"}]},{id:"lat-goc",short:"L\u1EADt g\xF3c",title:"B\u01B0\u1EDBc 7 \xB7 L\u1EADt g\xF3c, ho\xE0n th\xE0nh",grip:"Y",goal:"solved",tier:"T\u1EA7ng cu\u1ED1i",idea:"C\xF3 hai c\xE1ch, ch\u1ECDn theo s\u1EDF th\xEDch \u2014 b\u1EA3n ch\u1EA5t l\xE0 m\u1ED9t. C\xE1ch 1 (khuy\xEAn d\xF9ng cho ng\u01B0\u1EDDi m\u1EDBi): l\u1EADt ng\u01B0\u1EE3c kh\u1ED1i cho v\xE0ng xu\u1ED1ng d\u01B0\u1EDBi, d\xF9ng l\u1EA1i nh\u1ECBp R U R' U' (l\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1) nh\u01B0 g\xF3c tr\u1EAFng, l\u1EB7p 2 ho\u1EB7c 4 l\u1EA7n; ch\u1EC9 xoay D \u0111\u1EC3 chuy\u1EC3n g\xF3c. C\xE1ch 2: gi\u1EEF v\xE0ng tr\xEAn, d\xF9ng R' D' R D, ch\u1EC9 xoay U \u0111\u1EC3 chuy\u1EC3n g\xF3c. Gi\u1EEFa ch\u1EEBng c\xE1c t\u1EA7ng kh\xE1c tr\xF4ng nh\u01B0 b\u1ECB ph\xE1: l\xE0m ti\u1EBFp, \u0111\u1EEBng d\u1EEBng.",how:["C\xE1ch 1: l\u1EADt ng\u01B0\u1EE3c kh\u1ED1i (v\xE0ng d\u01B0\u1EDBi), g\xF3c c\u1EA7n l\u1EADt \u1EDF d\u01B0\u1EDBi-tr\u01B0\u1EDBc-ph\u1EA3i, l\u1EB7p R U R' U' \u0111\u1EBFn khi v\xE0ng nh\xECn xu\u1ED1ng; ch\u1EC9 xoay D \u0111\u1EC3 \u0111\u01B0a g\xF3c k\u1EBF t\u1EDBi.","C\xE1ch 2: gi\u1EEF v\xE0ng tr\xEAn, g\xF3c c\u1EA7n l\u1EADt \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, l\u1EB7p R' D' R D \u0111\u1EBFn khi v\xE0ng ng\u1EEDa; ch\u1EC9 xoay U \u0111\u1EC3 \u0111\u01B0a g\xF3c k\u1EBF t\u1EDBi.","C\u1EA3 hai c\xE1ch: gi\u1EEF nguy\xEAn c\xE1ch c\u1EA7m su\u1ED1t b\u01B0\u1EDBc, m\u1ED7i g\xF3c 2 ho\u1EB7c 4 nh\u1ECBp.","Xong h\u1EBFt th\xEC xoay D (c\xE1ch 1) ho\u1EB7c U (c\xE1ch 2) cho kh\u1EDBp."],check:"S\xE1u m\u1EB7t m\u1ED9t m\xE0u.",mistakes:["Xoay c\u1EA3 kh\u1ED1i gi\u1EEFa ch\u1EEBng: ph\u1EA7n tr\xEAn s\u1EBD kh\xF4ng t\u1EF1 tr\u1EDF v\u1EC1.","Xoay U thay v\xEC D \u0111\u1EC3 chuy\u1EC3n g\xF3c.","D\u1EEBng khi th\u1EA5y ph\u1EA7n tr\xEAn r\u1ED1i: ph\u1EA3i l\xE0m \u0111\u1EE7 nh\u1ECBp cho g\xF3c \u0111ang l\u1EADt."],cases:[{id:"r1",name:"C\xE1ch 1 \xB7 v\xE0ng nh\xECn sang ph\u1EA3i tr\u01B0\u1EDBc",recog:"L\u1EADt ng\u01B0\u1EE3c kh\u1ED1i. G\xF3c \u1EDF d\u01B0\u1EDBi-tr\u01B0\u1EDBc-ph\u1EA3i, \xF4 v\xE0ng n\u1EB1m \u1EDF m\u1EB7t R: 2 l\u1EA7n; g\xF3c k\u1EBF ti\u1EBFp c\u1EA7n 4 l\u1EA7n.",groups:[...tn(en.SEXY,2,"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1"),["\u0110\u01B0a g\xF3c k\u1EBF t\u1EDBi","D'"],...tn(en.SEXY,4,"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1"),["Xoay D v\u1EC1","D"]],tag:"2 \u2192 D' \u2192 4"},{id:"r2",name:"C\xE1ch 1 \xB7 v\xE0ng nh\xECn ra tr\u01B0\u1EDBc tr\u01B0\u1EDBc",recog:"L\u1EADt ng\u01B0\u1EE3c kh\u1ED1i. G\xF3c \u1EDF d\u01B0\u1EDBi-tr\u01B0\u1EDBc-ph\u1EA3i, \xF4 v\xE0ng n\u1EB1m \u1EDF m\u1EB7t F: 4 l\u1EA7n; g\xF3c k\u1EBF ti\u1EBFp c\u1EA7n 2 l\u1EA7n.",groups:[...tn(en.SEXY,4,"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1"),["\u0110\u01B0a g\xF3c k\u1EBF t\u1EDBi","D'"],...tn(en.SEXY,2,"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1"),["Xoay D v\u1EC1","D"]],tag:"4 \u2192 D' \u2192 2"},{id:"r3",grip:"G",name:"C\xE1ch 2 \xB7 v\xE0ng nh\xECn sang ph\u1EA3i tr\u01B0\u1EDBc",recog:"Gi\u1EEF v\xE0ng tr\xEAn. G\xF3c \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, \xF4 v\xE0ng n\u1EB1m \u1EDF m\u1EB7t R: 2 nh\u1ECBp; g\xF3c k\u1EBF ti\u1EBFp c\u1EA7n 4 nh\u1ECBp.",groups:[...tn(en.TWIST,2),["\u0110\u01B0a g\xF3c k\u1EBF t\u1EDBi","U'"],...tn(en.TWIST,4),["Xoay U v\u1EC1","U"]],tag:"R' D' R D"},{id:"r4",grip:"G",name:"C\xE1ch 2 \xB7 v\xE0ng nh\xECn ra tr\u01B0\u1EDBc tr\u01B0\u1EDBc",recog:"Gi\u1EEF v\xE0ng tr\xEAn. G\xF3c \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, \xF4 v\xE0ng n\u1EB1m \u1EDF m\u1EB7t F: 4 nh\u1ECBp; g\xF3c k\u1EBF ti\u1EBFp c\u1EA7n 2 nh\u1ECBp.",groups:[...tn(en.TWIST,4),["\u0110\u01B0a g\xF3c k\u1EBF t\u1EDBi","U'"],...tn(en.TWIST,2),["Xoay U v\u1EC1","U"]],tag:"R' D' R D"}]},{id:"nang-toc",short:"N\xE2ng t\u1ED1c",title:"N\xE2ng t\u1ED1c \xB7 F2L tr\u1EF1c gi\xE1c",grip:"G",goal:"f2l",tier:"N\xE2ng t\u1ED1c",idea:'Gh\xE9p g\xF3c tr\u1EAFng v\u1EDBi c\u1EA1nh t\u1EA7ng 2 th\xE0nh m\u1ED9t c\u1EB7p r\u1ED3i \u0111\u01B0a v\xE0o c\xF9ng l\xFAc, thay v\xEC l\xE0m g\xF3c r\u1ED3i m\u1EDBi l\xE0m c\u1EA1nh. B\u1EAFt \u0111\u1EA7u t\u1EEB 4 th\u1EBF d\u1EC5 nh\u1EADn ra; t\u1EA5t c\u1EA3 \u0111\u1EC1u l\xE0 bi\u1EBFn th\u1EC3 "l\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1". M\u1EE5c ti\xEAu: 45\u201355 gi\xE2y \u2192 d\u01B0\u1EDBi 20 gi\xE2y, r\u1ED3i m\u1EDBi t\xEDnh d\u01B0\u1EDBi 10.',how:["L\xE0m d\u1EA5u c\u1ED9ng tr\u1EAFng \u1EDF m\u1EB7t d\u01B0\u1EDBi ngay t\u1EEB \u0111\u1EA7u (t\u1EADp quan s\xE1t tr\u01B0\u1EDBc khi xoay).","Nh\xECn c\u1EB7p g\xF3c tr\u1EAFng + c\u1EA1nh c\xF9ng m\xE0u \u1EDF t\u1EA7ng tr\xEAn.","N\u1EBFu c\u1EB7p \u0111\xE3 \u1EDF th\u1EBF d\u1EC5: \u0111\u01B0a v\xE0o b\u1EB1ng 3\u20134 n\u01B0\u1EDBc.","Xoay ch\u1EADm m\xE0 kh\xF4ng d\u1EEBng; v\u1EEBa xoay v\u1EEBa t\xECm c\u1EB7p ti\u1EBFp theo."],check:"Hai t\u1EA7ng d\u01B0\u1EDBi xong v\u1EDBi \xEDt n\u01B0\u1EDBc h\u01A1n c\xE1ch c\u0169.",mistakes:["T\u1EADp nhanh khi ch\u01B0a nh\u1EADn d\u1EA1ng ch\u1EAFc: n\xEAn ch\u1EADm v\xE0 li\xEAn t\u1EE5c tr\u01B0\u1EDBc."],cases:[{id:"f1",name:"G\xF3c tr\u1EAFng nh\xECn ph\u1EA3i, c\u1EA1nh \u1EDF sau",recog:"G\xF3c \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, tr\u1EAFng nh\xECn sang ph\u1EA3i. C\u1EA1nh c\xF9ng c\u1EB7p \u1EDF tr\xEAn-sau, m\xE0u xanh l\xE1 nh\xECn l\xEAn.",groups:[["L\xEAn \u2013 qua \u2013 xu\u1ED1ng","R U R'"]],tag:"3 n\u01B0\u1EDBc"},{id:"f2",name:"G\xF3c tr\u1EAFng nh\xECn tr\u01B0\u1EDBc, c\u1EA1nh \u1EDF tr\xE1i",recog:"G\xF3c \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, tr\u1EAFng nh\xECn ra tr\u01B0\u1EDBc. C\u1EA1nh c\xF9ng c\u1EB7p \u1EDF tr\xEAn-tr\xE1i, m\xE0u cam nh\xECn l\xEAn.",groups:[["L\xEAn \u2013 qua \u2013 xu\u1ED1ng","F' U' F"]],tag:"3 n\u01B0\u1EDBc"},{id:"f3",name:"G\xF3c tr\u1EAFng nh\xECn tr\u01B0\u1EDBc, c\u1EA1nh \u1EDF ph\u1EA3i",recog:"G\xF3c \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, tr\u1EAFng nh\xECn ra tr\u01B0\u1EDBc. C\u1EA1nh c\xF9ng c\u1EB7p \u1EDF tr\xEAn-ph\u1EA3i, m\xE0u cam nh\xECn sang ph\u1EA3i.",groups:[["\u0110\u1EA9y","U"],["L\xEAn \u2013 qua \u2013 xu\u1ED1ng","R U' R'"]],tag:"U R U' R'"},{id:"f4",name:"G\xF3c tr\u1EAFng nh\xECn ph\u1EA3i, c\u1EA1nh \u1EDF tr\u01B0\u1EDBc",recog:"G\xF3c \u1EDF tr\xEAn-tr\u01B0\u1EDBc-ph\u1EA3i, tr\u1EAFng nh\xECn sang ph\u1EA3i. C\u1EA1nh c\xF9ng c\u1EB7p \u1EDF tr\xEAn-tr\u01B0\u1EDBc, m\xE0u xanh l\xE1 nh\xECn ra tr\u01B0\u1EDBc.",groups:[["\u0110\u1EA9y","U'"],["L\xEAn \u2013 qua \u2013 xu\u1ED1ng","F' U F"]],tag:"U' F' U F"}]}];var nu={n:3,grips:{G:{name:"V\xE0ng tr\xEAn",U:"U",F:"F",text:"M\u1EB7t v\xE0ng \u1EDF tr\xEAn, m\u1EB7t tr\u1EAFng \u1EDF d\u01B0\u1EDBi, m\u1EB7t xanh l\xE1 \u1EDF tr\u01B0\u1EDBc.",map:{U:"U",F:"F",R:"R",D:"D",B:"B",L:"L"}},W:{name:"Tr\u1EAFng tr\xEAn",U:"D",F:"F",text:"M\u1EB7t tr\u1EAFng \u1EDF tr\xEAn, m\u1EB7t v\xE0ng \u1EDF d\u01B0\u1EDBi, m\u1EB7t xanh l\xE1 v\u1EABn \u1EDF tr\u01B0\u1EDBc.",map:{U:"D",F:"F",R:"L",D:"U",B:"B",L:"R"}},Y:{name:"L\u1EADt ng\u01B0\u1EE3c \xB7 v\xE0ng d\u01B0\u1EDBi",U:"D",F:"F",text:"L\u1EADt ng\u01B0\u1EE3c kh\u1ED1i: m\u1EB7t v\xE0ng xu\u1ED1ng d\u01B0\u1EDBi, m\u1EB7t xanh l\xE1 v\u1EABn \u1EDF tr\u01B0\u1EDBc. Nh\u1EDD v\u1EADy d\xF9ng l\u1EA1i \u0111\xFAng nh\u1ECBp R U R' U'.",map:{U:"D",F:"F",R:"L",D:"U",B:"B",L:"R"}}},steps:[{id:"cong-trang",cases:[{id:"a1",setup:"U R' U R B' U B U2 R U R' L' U L U L U L' B' U B U2 U L' U L U R U' R' F2",groups:[{label:"\u0110\u01B0a l\xEAn",local:"F2",world:"F2"}],moved:["2,-2,2/1,0,0","-2,0,2/-1,0,0","0,2,2/0,1,0","0,-2,2/0,-1,0","2,-2,2/0,-1,0","0,2,2/0,0,1","-2,0,2/0,0,1","0,-2,2/0,0,1","2,-2,2/0,0,1"],moves:1},{id:"a2",setup:"R' U R U2 U2 U2 R U' R' F' U F R U R' F U F' U R' U R L U L' U L U L' F U' F' F",groups:[{label:"\u0110\u01B0a l\xEAn",local:"F'",world:"F'"}],moved:["0,-2,2/0,-1,0","0,-2,2/0,0,1"],moves:1},{id:"a3",setup:"L U' L' U R U R' B U B' F U' F' B' U B F' U F F' U F U U F' U F B U' B' F U F' U2 F'",groups:[{label:"\u0110\u01B0a l\xEAn",local:"F",world:"F"}],moved:["0,2,2/0,1,0","0,-2,2/0,-1,0","0,2,2/0,0,1","0,-2,2/0,0,1"],moves:1},{id:"a4",setup:"B' U B R' U R F U F' U U2 L' U L L U' L' F' U F R U R' U U2 U B U B' R' U R D' L' D",groups:[{label:"Tr\xE1nh",local:"U'",world:"D'"},{label:"\u0110\u01B0a l\xEAn",local:"R",world:"L"},{label:"Tr\u1EA3",local:"U",world:"D"}],moved:["-2,0,-2/-1,0,0","0,-2,2/0,-1,0","0,-2,2/0,0,1","-2,0,-2/0,0,-1"],moves:3},{id:"a5",setup:"U2 U R U' R' B' U B F' U F U2 B U' B' R' U R U U2 B U' B' U U2 U D R D'",groups:[{label:"Tr\xE1nh",local:"U",world:"D"},{label:"\u0110\u01B0a l\xEAn",local:"L'",world:"R'"},{label:"Tr\u1EA3",local:"U'",world:"D'"}],moved:["-2,-2,2/-1,0,0","-2,-2,2/0,-1,0","0,-2,2/0,-1,0","-2,-2,2/0,0,1","0,-2,2/0,0,1"],moves:3},{id:"a6",setup:"B U' B' F U F' U2 F U F' U2 R' U R R U R' U U R' U R L' U L L' U L F U' F' R U R' D' L' D F",groups:[{label:"\u0110\u01B0a l\xEAn gi\u1EEFa",local:"F'",world:"F'"},{label:"Tr\xE1nh",local:"U'",world:"D'"},{label:"\u0110\u01B0a l\xEAn",local:"R",world:"L"},{label:"Tr\u1EA3",local:"U",world:"D"}],moved:["-2,0,-2/-1,0,0","0,-2,2/0,-1,0","0,-2,2/0,0,1","-2,0,-2/0,0,-1"],moves:4},{id:"a7",setup:"R U R' U B' U B L U' L' L U' L' B' U B L' U L U R U' R' R' U R U F' U F B' U B U D' L' D F'",groups:[{label:"H\u1EA1 xu\u1ED1ng",local:"F",world:"F"},{label:"Tr\xE1nh",local:"U'",world:"D'"},{label:"\u0110\u01B0a l\xEAn",local:"R",world:"L"},{label:"Tr\u1EA3",local:"U",world:"D"}],moved:["0,-2,2/0,-1,0","0,-2,2/0,0,1"],moves:4}]},{id:"goc-trang",cases:[{id:"b1",setup:"U' B' U B U L U' L' U' B' U B U L U' L' U' F' U F U R U' R' U' F' U F U R U' R' U U U R U' R' U' F' U F U2 U U R U' R' U' F' U F U R U' R'",groups:[{label:"Nh\u1ECBp 1",local:"R U R' U'",world:"R U R' U'"}],moved:["2,2,-2/1,0,0","2,-2,2/1,0,0","-2,2,-2/-1,0,0","-2,2,-2/0,1,0","2,2,-2/0,1,0","2,-2,2/0,-1,0","2,-2,2/0,0,1","2,2,-2/0,0,-1","-2,2,-2/0,0,-1"],moves:4},{id:"b2",setup:"U' R' U R U B U' B' U U U L U' L' U' B' U B L U L' U L U2 L' U2 F U F' U F U2 F' U2 U U2 U R U' R' U R U' R' U R U' R'",groups:[{label:"Nh\u1ECBp 1",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 2",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 3",local:"R U R' U'",world:"R U R' U'"}],moved:["2,-2,2/1,0,0","2,-2,2/0,-1,0","2,-2,2/0,0,1"],moves:12},{id:"b3",setup:"U U' R' U R U B U' B' U' L' U L U F U' F' U' L' U L U F U' F' U' R' U R U B U' B' R U R' U R U2 R' U2 U' R' U R U B U' B' U2 U' R' U R U B U' B' U R U' R' U R U' R' U R U' R' U R U' R' U R U' R'",groups:[{label:"Nh\u1ECBp 1",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 2",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 3",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 4",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 5",local:"R U R' U'",world:"R U R' U'"}],moved:["2,0,2/1,0,0","2,-2,2/1,0,0","0,2,-2/0,1,0","2,-2,2/0,-1,0","2,0,2/0,0,1","2,-2,2/0,0,1","0,2,-2/0,0,-1"],moves:20},{id:"b4",setup:"U' L' U L U F U' F' U' R' U R U B U' B' L U L' U L U2 L' L U L' U L U2 L' U' F' U F U R U' R' U' F' U F U R U' R' U U B U' B' U' R' U R U' F' U F U R U' R' U R U' R' U' F' U F U R U' R' U R U' R'",groups:[{label:"Nh\u1ECBp 1",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 2",local:"R U R' U'",world:"R U R' U'"}],moved:["2,2,-2/1,0,0","2,-2,2/1,0,0","2,2,-2/0,1,0","2,-2,2/0,-1,0","2,-2,2/0,0,1","2,2,-2/0,0,-1"],moves:8},{id:"b5",setup:"U F U' F' U' L' U L U2 U U' R' U R U B U' B' U B U' B' U' R' U R U R U' R' U' F' U F U L U' L' U' B' U B U2 F U F' U F U2 F' U' B' U B U L U' L' U R U' R' U R U' R' U R U' R' U R U' R'",groups:[{label:"Nh\u1ECBp 1",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 2",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 3",local:"R U R' U'",world:"R U R' U'"},{label:"Nh\u1ECBp 4",local:"R U R' U'",world:"R U R' U'"}],moved:["2,-2,2/1,0,0","2,-2,2/0,-1,0","2,-2,2/0,0,1"],moves:16}]},{id:"tang-2",cases:[{id:"m1",setup:"U2 U B L U L' U' B' B U B' U B U2 B' R U R' U R U2 R' R B U B' U' R' U R U' L' U R' U' L U U L F U F' U' L' F' U' F U R U R' U'",groups:[{label:"Nh\u1ECBp \u0111i",local:"U R U' R'",world:"U R U' R'"},{label:"Nh\u1ECBp v\u1EC1",local:"U' F' U F",world:"U' F' U F"}],moved:["2,0,2/1,0,0","2,0,2/0,0,1"],moves:8},{id:"m2",setup:"U2 B L U L' U' B' U2 U B U' F' U B' U' F U2 U F U' B' U F' U' B B L U L' U' B' R B U B' U' R' F U F' U F U2 F' U F U F' U' L' U' L U",groups:[{label:"Nh\u1ECBp \u0111i",local:"U' L' U L",world:"U' L' U L"},{label:"Nh\u1ECBp v\u1EC1",local:"U F U' F'",world:"U F U' F'"}],moved:["2,2,-2/1,0,0","-2,0,2/-1,0,0","2,2,-2/0,1,0","-2,0,2/0,0,1","2,2,-2/0,0,-1"],moves:8}]},{id:"cong-vang",cases:[{id:"o1",setup:"U U R B U B' U' R' U L U' R' U L' U' R F R U R' U' F' L F U F' U' L' U U U F U F' U F U2 F' F U R U' R' F'",groups:[{label:"M\u1EDF",local:"F",world:"F"},{label:"Nh\u1ECBp quen tay",local:"R U R' U'",world:"R U R' U'"},{label:"\u0110\xF3ng",local:"F'",world:"F'"}],moved:"top",moves:6},{id:"o2",setup:"R B U B' U' R' F U F' U F U2 F' U L F U F' U' L' R U R' U R U2 R' U R U' L' U R' U' L B L U L' U' B' L U L' U L U2 L' U R U' L' U R' U' L U F U' B' U F' U' B F U R U' R' F'",groups:[{label:"M\u1EDF",local:"F",world:"F"},{label:"Nh\u1ECBp quen tay",local:"R U R' U'",world:"R U R' U'"},{label:"\u0110\xF3ng",local:"F'",world:"F'"}],moved:"top",moves:6},{id:"o3",setup:"R U R' U R U2 R' U F R U R' U' F' U L U' R' U L' U' R L U L' U L U2 L' U F U' B' U F' U' B U F R U R' U' F' U B U B' U B U2 B' F U R U' R' F'",groups:[{label:"M\u1EDF",local:"F",world:"F"},{label:"Nh\u1ECBp quen tay",local:"R U R' U'",world:"R U R' U'"},{label:"\u0110\xF3ng",local:"F'",world:"F'"}],moved:"top",moves:6}]},{id:"canh-vang",cases:[{id:"p1",setup:"U B U' F' U B' U' F U B U' F' U B' U' F R U R' U R U2 R' U U U B U' F' U B' U' F L U L' U L U2 L' L U L' U L U2 L' U U U' R U2 R' U' R U' R'",groups:[{label:"C\xF4ng th\u1EE9c",local:"R U R' U R U2 R'",world:"R U R' U R U2 R'"},{label:"Tr\u1EA3",local:"U",world:"U"}],moved:"top",moves:8},{id:"p2",setup:"U R U R' U R U2 R' B U B' U B U2 B' U R U' L' U R' U' L R U R' U R U2 R' U U U U L U' R' U L' U' R U R U' L' U R' U' L U' R U2 R' U' R U' R'",groups:[{label:"C\xF4ng th\u1EE9c",local:"R U R' U R U2 R'",world:"R U R' U R U2 R'"},{label:"Tr\u1EA3",local:"U",world:"U"}],moved:"top",moves:8}]},{id:"dat-goc",cases:[{id:"q1",setup:"U R U' L' U R' U' L U2 U F U' B' U F' U' B U R U' L' U R' U' L U2 U F U' B' U F' U' B L' U R U' L U R' U'",groups:[{label:"C\xF4ng th\u1EE9c",local:"U R U' L' U R' U' L",world:"U R U' L' U R' U' L"}],moved:"top",moves:8},{id:"q2",setup:"U2 U2 U2 U2 U2 U2 L' U R U' L U R' U' L' U R U' L U R' U'",groups:[{label:"L\u1EA7n 1",local:"U R U' L' U R' U' L",world:"U R U' L' U R' U' L"},{label:"L\u1EA7n 2",local:"U R U' L' U R' U' L",world:"U R U' L' U R' U' L"}],moved:"top",moves:16}]},{id:"lat-goc",cases:[{id:"r1",setup:"U' D L D' L' D L D' L' D L D' L' D L D' L' U D L D' L' D L D' L'",groups:[{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 1",local:"R U R' U'",world:"L D L' D'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 2",local:"R U R' U'",world:"L D L' D'"},{label:"\u0110\u01B0a g\xF3c k\u1EBF t\u1EDBi",local:"D'",world:"U'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 1",local:"R U R' U'",world:"L D L' D'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 2",local:"R U R' U'",world:"L D L' D'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 3",local:"R U R' U'",world:"L D L' D'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 4",local:"R U R' U'",world:"L D L' D'"},{label:"Xoay D v\u1EC1",local:"D",world:"U"}],moved:"top",moves:26},{id:"r2",setup:"U' D L D' L' D L D' L' U D L D' L' D L D' L' D L D' L' D L D' L'",groups:[{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 1",local:"R U R' U'",world:"L D L' D'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 2",local:"R U R' U'",world:"L D L' D'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 3",local:"R U R' U'",world:"L D L' D'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 4",local:"R U R' U'",world:"L D L' D'"},{label:"\u0110\u01B0a g\xF3c k\u1EBF t\u1EDBi",local:"D'",world:"U'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 1",local:"R U R' U'",world:"L D L' D'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1 2",local:"R U R' U'",world:"L D L' D'"},{label:"Xoay D v\u1EC1",local:"D",world:"U"}],moved:"top",moves:26},{id:"r3",setup:"U' D' R' D R D' R' D R D' R' D R D' R' D R U D' R' D R D' R' D R",groups:[{label:"Nh\u1ECBp 1",local:"R' D' R D",world:"R' D' R D"},{label:"Nh\u1ECBp 2",local:"R' D' R D",world:"R' D' R D"},{label:"\u0110\u01B0a g\xF3c k\u1EBF t\u1EDBi",local:"U'",world:"U'"},{label:"Nh\u1ECBp 1",local:"R' D' R D",world:"R' D' R D"},{label:"Nh\u1ECBp 2",local:"R' D' R D",world:"R' D' R D"},{label:"Nh\u1ECBp 3",local:"R' D' R D",world:"R' D' R D"},{label:"Nh\u1ECBp 4",local:"R' D' R D",world:"R' D' R D"},{label:"Xoay U v\u1EC1",local:"U",world:"U"}],moved:"top",moves:26},{id:"r4",setup:"U' D' R' D R D' R' D R U D' R' D R D' R' D R D' R' D R D' R' D R",groups:[{label:"Nh\u1ECBp 1",local:"R' D' R D",world:"R' D' R D"},{label:"Nh\u1ECBp 2",local:"R' D' R D",world:"R' D' R D"},{label:"Nh\u1ECBp 3",local:"R' D' R D",world:"R' D' R D"},{label:"Nh\u1ECBp 4",local:"R' D' R D",world:"R' D' R D"},{label:"\u0110\u01B0a g\xF3c k\u1EBF t\u1EDBi",local:"U'",world:"U'"},{label:"Nh\u1ECBp 1",local:"R' D' R D",world:"R' D' R D"},{label:"Nh\u1ECBp 2",local:"R' D' R D",world:"R' D' R D"},{label:"Xoay U v\u1EC1",local:"U",world:"U"}],moved:"top",moves:26}]},{id:"nang-toc",cases:[{id:"f1",setup:"U L U' R' U L' U' R R B U B' U' R' U F U F' U F U2 F' U U R U' L' U R' U' L L F U F' U' L' L F U F' U' L' R U' R'",groups:[{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng",local:"R U R'",world:"R U R'"}],moved:["2,0,2/1,0,0","2,-2,2/1,0,0","-2,2,0/-1,0,0","-2,2,0/0,1,0","2,-2,2/0,-1,0","2,0,2/0,0,1","2,-2,2/0,0,1"],moves:3},{id:"f2",setup:"U F U F' U F U2 F' F R U R' U' F' U U U U L U L' U L U2 L' F' U F",groups:[{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng",local:"F' U' F",world:"F' U' F"}],moved:["2,0,2/1,0,0","2,-2,2/1,0,0","-2,2,-2/-1,0,0","-2,2,-2/0,1,0","2,-2,2/0,-1,0","2,0,2/0,0,1","2,-2,2/0,0,1","-2,2,-2/0,0,-1"],moves:3},{id:"f3",setup:"F R U R' U' F' R U R' U R U2 R' U U L U' R' U L' U' R U L U' R' U L' U' R R B U B' U' R' U B U' F' U B' U' F B U B' U B U2 B' R U R' U'",groups:[{label:"\u0110\u1EA9y",local:"U",world:"U"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng",local:"R U' R'",world:"R U' R'"}],moved:["2,0,2/1,0,0","2,-2,2/1,0,0","2,-2,2/0,-1,0","2,0,2/0,0,1","2,-2,2/0,0,1"],moves:4},{id:"f4",setup:"R B U B' U' R' B U B' U B U2 B' L U L' U L U2 L' F R U R' U' F' U R U' L' U R' U' L U L U' R' U L' U' R U L U' R' U L' U' R U L U' R' U L' U' R F' U' F U",groups:[{label:"\u0110\u1EA9y",local:"U'",world:"U'"},{label:"L\xEAn \u2013 qua \u2013 xu\u1ED1ng",local:"F' U F",world:"F' U F"}],moved:["2,0,2/1,0,0","2,-2,2/1,0,0","2,-2,2/0,-1,0","2,0,2/0,0,1","2,-2,2/0,0,1"],moves:4}]}]};jh({n:3,STEPS:eu,GRIPS:tu,DATA:nu,metrics:Jh,hint:Qh,storeKey:"c3:",PROGRESS:[["cross","D\u1EA5u c\u1ED9ng tr\u1EAFng"],["firstLayer","G\xF3c tr\u1EAFng (xong t\u1EA7ng 1)"],["f2l","T\u1EA7ng gi\u1EEFa"],["yellowCross","D\u1EA5u c\u1ED9ng v\xE0ng"],["yellowEdges","C\u1EA1nh v\xE0ng \u0111\xFAng ch\u1ED7"],["cornersPlaced","G\xF3c v\xE0ng \u0111\xFAng v\u1ECB tr\xED"],["solved","Ho\xE0n th\xE0nh"]],DRILLS:[["L\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1","R U R' U'","G\xF3c tr\u1EAFng (b\u01B0\u1EDBc 2) v\xE0 l\u1EADt g\xF3c khi l\u1EADt ng\u01B0\u1EE3c kh\u1ED1i (b\u01B0\u1EDBc 7)","b1"],["Ch\xE8n ph\u1EA3i","U R U' R' U' F' U F","T\u1EA7ng gi\u1EEFa","m1"],["Ch\xE8n tr\xE1i","U' L' U L U F U' F'","T\u1EA7ng gi\u1EEFa","m2"],["D\u1EA5u c\u1ED9ng v\xE0ng","F R U R' U' F'","Ch\u1EA5m \u2192 L \u2192 \u0111\u01B0\u1EDDng \u2192 d\u1EA5u c\u1ED9ng","o3"],["Ho\xE1n v\u1ECB c\u1EA1nh","R U R' U R U2 R' U","B\u01B0\u1EDBc 5","p1"],["\u0110\u01B0a g\xF3c v\u1EC1 ch\u1ED7","U R U' L' U R' U' L","B\u01B0\u1EDBc 6","q1"],["L\u1EADt g\xF3c \xB7 c\xE1ch 1 (l\u1EADt ng\u01B0\u1EE3c)","R U R' U'","B\u01B0\u1EDBc 7: v\xE0ng d\u01B0\u1EDBi, d\xF9ng l\u1EA1i nh\u1ECBp l\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1","r1"],["L\u1EADt g\xF3c \xB7 c\xE1ch 2 (v\xE0ng tr\xEAn)","R' D' R D","B\u01B0\u1EDBc 7: kh\xF4ng c\u1EA7n l\u1EADt kh\u1ED1i","r3"],["F2L: l\xEAn \u2013 qua \u2013 xu\u1ED1ng","R U R'","N\xE2ng t\u1ED1c","f1"]],speedTip:`\u0110\u1ECDc c\xF4ng th\u1EE9c th\xE0nh nh\u1ECBp: R U R' U' l\xE0 "l\xEAn \u2013 qua \u2013 xu\u1ED1ng \u2013 v\u1EC1". Xoay ch\u1EADm m\xE0 kh\xF4ng d\u1EEBng, v\u1EEBa xoay v\u1EEBa t\xECm vi\xEAn ti\u1EBFp theo. \u0110i t\u1EEB 45\u201355 gi\xE2y xu\u1ED1ng d\u01B0\u1EDBi 20 gi\xE2y b\u1EB1ng F2L tr\u1EF1c gi\xE1c, r\u1ED3i m\u1EDBi t\xEDnh d\u01B0\u1EDBi 10.`,intro:{title:"L\xE0m quen v\u1EDBi 3\xD73",paragraphs:["Kh\u1ED1i 3\xD73 c\xF3 6 t\xE2m (kh\xF4ng \u0111\u1ED5i ch\u1ED7), 12 c\u1EA1nh (2 m\xE0u) v\xE0 8 g\xF3c (3 m\xE0u). M\xE0u c\u1EE7a t\xE2m quy\u1EBFt \u0111\u1ECBnh m\xE0u c\u1EE7a m\u1EB7t.","C\xE1ch h\u1ECDc \u1EDF \u0111\xE2y: gi\u1EA3i t\u1EEBng t\u1EA7ng, m\u1ED7i b\u01B0\u1EDBc d\xF9ng m\u1ED9t nh\xF3m \u0111\u1ED9ng t\xE1c quen tay. Ch\u01B0a c\u1EA7n CFOP; ph\u1EA7n N\xE2ng t\u1ED1c s\u1EBD \u0111i ti\u1EBFp t\u1EEB n\u1EC1n n\xE0y."],boxTitle:"Ba t\u1EA7ng",box:"T\u1EA7ng 1: d\u1EA5u c\u1ED9ng tr\u1EAFng \u2192 ki\u1EC3m m\xE0u b\xEAn \u2192 b\u1ED1n g\xF3c tr\u1EAFng. T\u1EA7ng 2: c\u1EA1nh kh\xF4ng c\xF3 v\xE0ng, ch\xE8n tr\xE1i ho\u1EB7c ph\u1EA3i. T\u1EA7ng cu\u1ED1i: ch\u1EA5m \u2192 L \u2192 \u0111\u01B0\u1EDDng \u2192 d\u1EA5u c\u1ED9ng, r\u1ED3i ho\xE1n v\u1ECB c\u1EA1nh \u2192 \u0111\u01B0a g\xF3c v\u1EC1 v\u1ECB tr\xED \u2192 l\u1EADt ng\u01B0\u1EE3c kh\u1ED1i \u0111\u1EC3 l\u1EADt g\xF3c b\u1EB1ng ch\xEDnh nh\u1ECBp R U R' U'.",notation:[["R","Ph\u1EA3i, thu\u1EADn"],["R'","Ph\u1EA3i, ng\u01B0\u1EE3c"],["U","Tr\xEAn, thu\u1EADn"],["R2","N\u1EEDa v\xF2ng"]],notationNote:"Chi\u1EC1u kim \u0111\u1ED3ng h\u1ED3 lu\xF4n t\xEDnh khi nh\xECn th\u1EB3ng v\xE0o m\u1EB7t \u0111\xF3. D\u1EA5u ph\u1EA9y (') l\xE0 ng\u01B0\u1EE3c chi\u1EC1u; s\u1ED1 2 l\xE0 xoay n\u1EEDa v\xF2ng.",extra:["C\xE1ch h\u1ECDc tr\xEAn trang","M\u1ED7i b\u01B0\u1EDBc: \u0111\u1ECDc \xFD ch\xEDnh \u2192 b\u1EA5m \u201CXem\u201D \u0111\u1EC3 th\u1EA5y t\u1EEBng n\u01B0\u1EDBc \u2192 b\u1EA5m \u201CT\u1EF1 l\xE0m\u201D \u0111\u1EC3 t\u1EF1 b\u1EA5m, trang ki\u1EC3m \u0111\xFAng sai \u2192 sang T\u1EF1 xoay \u0111\u1EC3 gi\u1EA3i c\u1EA3 kh\u1ED1i, c\xF3 g\u1EE3i \xFD."]}});
/*! For license information please see app3.bundle.js.LEGAL.txt */
