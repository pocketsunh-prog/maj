var xh=0,_c=1,bh=2;var Oi=1,_h=2,Cs=3,mi=0,Qt=1,Dn=2,Bi=0,Rs=1,zi=2,vc=3,yc=4,vh=5;var Gi=100,yh=101,Mh=102,Sh=103,wh=104,Th=200,Eh=201,Ah=202,Ch=203,Mc=204,Sc=205,Rh=206,Ih=207,Ph=208,Lh=209,Dh=210,kh=211,Nh=212,Uh=213,Fh=214,Na=0,Ua=1,Fa=2,us=3,Oa=4,Ba=5,za=6,Ga=7,wc=0,Oh=1,Bh=2,kn=0,Tc=1,Ec=2,Ac=3,zr=4,Cc=5,Rc=6,Ic=7;var Pc=300,Hi=301,Is=302,_o=303,vo=304,Ha=1e3,An=1001,Va=1002,kt=1003,zh=1004;var Gr=1005;var Kt=1006,yo=1007;var Zn=1008;var tn=1009,Lc=1010,Dc=1011,Ps=1012,Mo=1013,vn=1014,yn=1015,Mn=1016,So=1017,wo=1018,Vi=1020,kc=35902,Nc=35899,Uc=1021,Fc=1022,Sn=1023,Xn=1026,Jn=1027,Oc=1028,To=1029,gi=1030,Eo=1031;var Ao=1033,Hr=33776,Vr=33777,Wr=33778,$r=33779,Co=35840,Ro=35841,Io=35842,Po=35843,Lo=36196,Do=37492,ko=37496,No=37488,Uo=37489,Xr=37490,Fo=37491,Oo=37808,Bo=37809,zo=37810,Go=37811,Ho=37812,Vo=37813,Wo=37814,$o=37815,Xo=37816,qo=37817,Yo=37818,Zo=37819,Jo=37820,Ko=37821,jo=36492,Qo=36494,el=36495,tl=36283,nl=36284,qr=36285,il=36286;var or=2300,Wa=2301,Da=2302,sc=2303,rc=2400,ac=2401,oc=2402;var Gh=3200;var sl=0,Hh=1,Kn="",Wt="srgb",lr="srgb-linear",cr="linear",ht="srgb";var ka=7680;var Vh=519,Wh=512,$h=513,Xh=514,Bc=515,qh=516,Yh=517,zc=518,Gc=519,Hc=35044;var Vc="300 es",pn=2e3,ps=2001;function tf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function nf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){let i=dr("canvas");return i.style.display="block",i}var Nd={},fs=null;function hr(...i){let e="THREE."+i.shift();fs?fs("log",e,...i):console.log(e,...i)}function Jh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Jh(i);let e="THREE."+i.shift();if(fs)fs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Jh(i);let e="THREE."+i.shift();if(fs)fs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function sr(...i){let e=i.join(" ");e in Nd||(Nd[e]=!0,Ge(...i))}function Kh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jh={[Na]:Na,[Fa]:za,[Oa]:Oa,[us]:Ba,[Ua]:Ua,[za]:Fa,[Ga]:Ga,[Ba]:us},Cn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,ur=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function sf(i,e){return(i%e+e)%e}function Dl(i,e,t){return(1-t)*i+t*e}function Qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eu(i,e){if(e.constructor===Float32Array)return i;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tu(i,e){if(e.constructor===Float32Array)return i;let t=rl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==u||c!==p||d!==g){let m=l*u+c*p+d*g+h*_;m<0&&(u=-u,p=-p,g=-g,_=-_,m=-m);let f=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);f=Math.sin(f*v)/T,o=Math.sin(o*v)/T,l=l*f+u*o,c=c*f+p*o,d=d*f+g*o,h=h*f+_*o}else{l=l*f+u*o,c=c*f+p*o,d=d*f+g*o,h=h*f+_*o;let v=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=v,c*=v,d*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*h+l*p-c*u,e[t+1]=l*g+d*u+c*h-o*p,e[t+2]=c*g+d*p+o*u-l*h,e[t+3]=d*g-o*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(r/2),u=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kl.copy(this).projectOnVector(e),this.sub(kl)}reflect(e){return this.sub(kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kl=new D,Ud=new Rn,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],v=s[1],T=s[4],M=s[7],C=s[2],A=s[5],x=s[8];return r[0]=a*_+o*v+l*C,r[3]=a*m+o*T+l*A,r[6]=a*f+o*M+l*x,r[1]=c*_+d*v+h*C,r[4]=c*m+d*T+h*A,r[7]=c*f+d*M+h*x,r[2]=u*_+p*v+g*C,r[5]=u*m+p*T+g*A,r[8]=u*f+p*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*r,p=c*r-a*l,g=t*h+n*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nl.makeScale(e,t)),this}rotate(e){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nl.makeRotation(-e)),this}translate(e,t){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nl=new Ve,Fd=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Od=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Kn?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:Fd,fromXYZ:Od,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}}),i}var rt=rf();function $n(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yi,$a=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yi===void 0&&(Yi=dr("canvas")),Yi.width=e.width,Yi.height=e.height;let s=Yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor($n(t[n]/255)*255):t[n]=$n(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},af=0,ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ul(s[a].image)):r.push(Ul(s[a]))}else r=Ul(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ul(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var of=0,Fl=new D,jt=class i extends Cn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Kt,a=Zn,o=Sn,l=tn,c=i.DEFAULT_ANISOTROPY,d=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=xi(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ha:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case Va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ha:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case Va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Pc;jt.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(p+1)/2,C=(f+1)/2,A=(d+u)/4,x=(h+_)/4,w=(g+m)/4;return T>M&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=x/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(u-d)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Cn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,h,u,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,h,u,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,d,h,u,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),r=1/Zi.setFromMatrixColumn(e,1).length(),a=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,p=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*d,p=l*h,g=c*d,_=c*h;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*d,p=l*h,g=c*d,_=c*h;t[0]=u-_*o,t[4]=-a*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*d,p=a*h,g=o*d,_=o*h;t[0]=l*d,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-u*h,t[8]=g*h+p,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*h+g,t[10]=u-_*h}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+_,t[5]=a*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lf,e,cf)}lookAt(e,t,n){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),ni.crossVectors(n,an),ni.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ni.crossVectors(n,an)),ni.normalize(),aa.crossVectors(an,ni),s[0]=ni.x,s[4]=aa.x,s[8]=an.x,s[1]=ni.y,s[5]=aa.y,s[9]=an.y,s[2]=ni.z,s[6]=aa.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],T=n[7],M=n[11],C=n[15],A=s[0],x=s[4],w=s[8],U=s[12],R=s[1],L=s[5],F=s[9],V=s[13],I=s[2],G=s[6],$=s[10],H=s[14],ne=s[3],X=s[7],Q=s[11],te=s[15];return r[0]=a*A+o*R+l*I+c*ne,r[4]=a*x+o*L+l*G+c*X,r[8]=a*w+o*F+l*$+c*Q,r[12]=a*U+o*V+l*H+c*te,r[1]=d*A+h*R+u*I+p*ne,r[5]=d*x+h*L+u*G+p*X,r[9]=d*w+h*F+u*$+p*Q,r[13]=d*U+h*V+u*H+p*te,r[2]=g*A+_*R+m*I+f*ne,r[6]=g*x+_*L+m*G+f*X,r[10]=g*w+_*F+m*$+f*Q,r[14]=g*U+_*V+m*H+f*te,r[3]=v*A+T*R+M*I+C*ne,r[7]=v*x+T*L+M*G+C*X,r[11]=v*w+T*F+M*$+C*Q,r[15]=v*U+T*V+M*H+C*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15],v=l*p-c*u,T=o*p-c*h,M=o*u-l*h,C=a*p-c*d,A=a*u-l*d,x=a*h-o*d;return t*(_*v-m*T+f*M)-n*(g*v-m*C+f*A)+s*(g*T-_*C+f*x)-r*(g*M-_*A+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=t*o-n*a,T=t*l-s*a,M=t*c-r*a,C=n*l-s*o,A=n*c-r*o,x=s*c-r*l,w=d*_-h*g,U=d*m-u*g,R=d*f-p*g,L=h*m-u*_,F=h*f-p*_,V=u*f-p*m,I=v*V-T*F+M*L+C*R-A*U+x*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/I;return e[0]=(o*V-l*F+c*L)*G,e[1]=(s*F-n*V-r*L)*G,e[2]=(_*x-m*A+f*C)*G,e[3]=(u*A-h*x-p*C)*G,e[4]=(l*R-a*V-c*U)*G,e[5]=(t*V-s*R+r*U)*G,e[6]=(m*M-g*x-f*T)*G,e[7]=(d*x-u*M+p*T)*G,e[8]=(a*F-o*R+c*w)*G,e[9]=(n*R-t*F-r*w)*G,e[10]=(g*A-_*M+f*v)*G,e[11]=(h*M-d*A-p*v)*G,e[12]=(o*U-a*L-l*w)*G,e[13]=(t*L-n*U+s*w)*G,e[14]=(_*T-g*C-m*v)*G,e[15]=(d*C-h*T+u*v)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,h=o+o,u=r*c,p=r*d,g=r*h,_=a*d,m=a*h,f=o*h,v=l*c,T=l*d,M=l*h,C=n.x,A=n.y,x=n.z;return s[0]=(1-(_+f))*C,s[1]=(p+M)*C,s[2]=(g-T)*C,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(u+f))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+T)*x,s[9]=(m-v)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Zi.set(s[0],s[1],s[2]).length(),o=Zi.set(s[4],s[5],s[6]).length(),l=Zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,d=1/o,h=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=d,gn.elements[5]*=d,gn.elements[6]*=d,gn.elements[8]*=h,gn.elements[9]*=h,gn.elements[10]*=h,t.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===pn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ps)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===pn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ps)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new D,gn=new ft,lf=new D(0,0,0),cf=new D(1,1,1),ni=new D,aa=new D,an=new D,Bd=new ft,zd=new Rn,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zd.setFromEuler(this),this.setFromQuaternion(zd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},df=0,Gd=new D,Ji=new Rn,Bn=new ft,oa=new D,Js=new D,hf=new D,uf=new Rn,Hd=new D(1,0,0),Vd=new D(0,1,0),Wd=new D(0,0,1),$d={type:"added"},pf={type:"removed"},Ki={type:"childadded",child:null},Ol={type:"childremoved",child:null},At=class i extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:df++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new qn,n=new Rn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Ve}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(Hd,e)}rotateY(e){return this.rotateOnAxis(Vd,e)}rotateZ(e){return this.rotateOnAxis(Wd,e)}translateOnAxis(e,t){return Gd.copy(e).applyQuaternion(this.quaternion),this.position.add(Gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hd,e)}translateY(e){return this.translateOnAxis(Vd,e)}translateZ(e){return this.translateOnAxis(Wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Js,oa,this.up):Bn.lookAt(oa,Js,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Bn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($d),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pf),Ol.child=e,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($d),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,hf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,uf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};At.DEFAULT_UP=new D(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},ff={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ff)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},la={h:0,s:0,l:0};function Bl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=sf(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Bl(a,r,e+1/3),this.g=Bl(a,r,e),this.b=Bl(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){let n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return rt.workingToColorSpace(Vt.copy(this),e),Math.round(tt(Vt.r*255,0,255))*65536+Math.round(tt(Vt.g*255,0,255))*256+Math.round(tt(Vt.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Wt){rt.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(la);let n=Dl(ii.h,la.h,t),s=Dl(ii.s,la.s,t),r=Dl(ii.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new $e;$e.NAMES=nu;var fr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},mr=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xn=new D,zn=new D,zl=new D,Gn=new D,ji=new D,Qi=new D,Xd=new D,Gl=new D,Hl=new D,Vl=new D,Wl=new vt,$l=new vt,Xl=new vt,Wn=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),xn.subVectors(e,t),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){xn.subVectors(s,t),zn.subVectors(n,t),zl.subVectors(e,t);let a=xn.dot(xn),o=xn.dot(zn),l=xn.dot(zl),c=zn.dot(zn),d=zn.dot(zl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(c*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gn.x),l.addScaledVector(a,Gn.y),l.addScaledVector(o,Gn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wl.setScalar(0),$l.setScalar(0),Xl.setScalar(0),Wl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,n),Xl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector($l,r.y),a.addScaledVector(Xl,r.z),a}static isFrontFacing(e,t,n,s){return xn.subVectors(n,t),zn.subVectors(e,t),xn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),xn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ji.subVectors(s,n),Qi.subVectors(r,n),Gl.subVectors(e,n);let l=ji.dot(Gl),c=Qi.dot(Gl);if(l<=0&&c<=0)return t.copy(n);Hl.subVectors(e,s);let d=ji.dot(Hl),h=Qi.dot(Hl);if(d>=0&&h<=d)return t.copy(s);let u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(ji,a);Vl.subVectors(e,r);let p=ji.dot(Vl),g=Qi.dot(Vl);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Qi,o);let m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return Xd.subVectors(r,s),o=(h-d)/(h-d+(p-g)),t.copy(s).addScaledVector(Xd,o);let f=1/(m+_+u);return a=_*f,o=u*f,t.copy(n).addScaledVector(ji,a).addScaledVector(Qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),da.subVectors(this.max,Ks),es.subVectors(e.a,Ks),ts.subVectors(e.b,Ks),ns.subVectors(e.c,Ks),si.subVectors(ts,es),ri.subVectors(ns,ts),Ei.subVectors(es,ns);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Ei.z,Ei.y,si.z,0,-si.x,ri.z,0,-ri.x,Ei.z,0,-Ei.x,-si.y,si.x,0,-ri.y,ri.x,0,-Ei.y,Ei.x,0];return!ql(t,es,ts,ns,da)||(t=[1,0,0,0,1,0,0,0,1],!ql(t,es,ts,ns,da))?!1:(ha.crossVectors(si,ri),t=[ha.x,ha.y,ha.z],ql(t,es,ts,ns,da))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new D,new D,new D,new D,new D,new D,new D,new D],bn=new D,ca=new oi,es=new D,ts=new D,ns=new D,si=new D,ri=new D,Ei=new D,Ks=new D,da=new D,ha=new D,Ai=new D;function ql(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);let o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),d=n.dot(Ai);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Et=new D,ua=new re,mf=0,ln=class extends Cn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hc,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=e!==void 0?rl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):eu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tu(e,this.array)}};var gr=class extends ln{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xr=class extends ln{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends ln{constructor(e,t,n){super(new Float32Array(e),t,n)}},gf=new oi,js=new D,Yl=new D,Pi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(Yl)),this.expandByPoint(js.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xf=0,un=new ft,Zl=new At,is=new D,on=new oi,Qs=new oi,Dt=new D,Nt=class i extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tf(e)?xr:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Zl.lookAt(e),Zl.updateMatrix(),this.applyMatrix4(Zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(on.min,Qs.min),on.expandByPoint(Dt),Dt.addVectors(on.max,Qs.max),on.expandByPoint(Dt)):(on.expandByPoint(Qs.min),on.expandByPoint(Qs.max))}on.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Dt.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(e,c),Dt.add(is)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new D,l[U]=new D;let d=new D,h=new D,u=new D,p=new re,g=new re,_=new re,m=new D,f=new D;function v(U,R,L){c[U]=c[R]=c[L]=1,d.fromBufferAttribute(n,U),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,L),p.fromBufferAttribute(r,U),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,L),h.sub(d),u.sub(d),g.sub(p),_.sub(p);let F=1/(g.x*_.y-_.x*g.y);isFinite(F)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(F),f.copy(u).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(F),o[U].add(m),o[R].add(m),o[L].add(m),l[U].add(f),l[R].add(f),l[L].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,R=T.length;U<R;++U){let L=T[U],F=L.start,V=L.count;for(let I=F,G=F+V;I<G;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let M=new D,C=new D,A=new D,x=new D;function w(U){A.fromBufferAttribute(s,U),x.copy(A);let R=o[U];M.copy(R),M.sub(A.multiplyScalar(A.dot(R))).normalize(),C.crossVectors(x,R);let F=C.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,F)}for(let U=0,R=n.count;U<R;++U)c[U]&&w(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,d=new D,h=new D;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let f=0;f<d;f++)u[g++]=c[p++]}return new ln(u,d,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){let u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){let p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],h=r[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Zt=new D,br=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?rl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ln(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):eu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tu(e,this.data.array)}},Jl=new D,bf=new D,_f=new Ve,_n=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Jl.subVectors(n,t).cross(bf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Jl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_f.getNormalMatrix(e),s=this.coplanarPoint(Jl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vf=0,In=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Rs,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Sc,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bs=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ss,er=new D,rs=new D,as=new D,os=new re,tr=new re,iu=new ft,pa=new D,nr=new D,fa=new D,Yd=new re,Kl=new re,Zd=new re,_r=class extends At{constructor(e=new bs){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new Nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ya(t,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new br(n,3,0,!1)),ss.setAttribute("uv",new br(n,2,3,!1))}this.geometry=ss,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),iu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ma(pa.set(-.5,-.5,0),as,a,rs,s,r),ma(nr.set(.5,-.5,0),as,a,rs,s,r),ma(fa.set(.5,.5,0),as,a,rs,s,r),Yd.set(0,0),Kl.set(1,0),Zd.set(1,1);let o=e.ray.intersectTriangle(pa,nr,fa,!1,er);if(o===null&&(ma(nr.set(-.5,.5,0),as,a,rs,s,r),Kl.set(0,1),o=e.ray.intersectTriangle(pa,fa,nr,!1,er),o===null))return;let l=e.ray.origin.distanceTo(er);l<e.near||l>e.far||t.push({distance:l,point:er.clone(),uv:Wn.getInterpolation(er,pa,nr,fa,Yd,Kl,Zd,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ma(i,e,t,n,s,r){os.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(tr.x=r*os.x-s*os.y,tr.y=s*os.x+r*os.y):tr.copy(os),i.copy(e),i.x+=tr.x,i.y+=tr.y,i.applyMatrix4(iu)}var Vn=new D,jl=new D,ga=new D,xa=new D,_s=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),ga.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ga),o=xa.dot(this.direction),l=-xa.dot(ga),c=xa.lengthSq(),d=Math.abs(1-a*a),h,u,p,g;if(d>0)if(h=a*l-o,u=a*o-l,g=r*d,h>=0)if(u>=-g)if(u<=g){let _=1/d;h*=_,u*=_,p=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(jl).addScaledVector(ga,u),p}intersectSphere(e,t){if(e.radius<0)return null;Vn.subVectors(e.center,this.origin);let n=Vn.dot(this.direction),s=Vn.dot(Vn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,f=n.x-a.x,v=n.y-a.y,T=n.z-a.z,M=Math.abs(l),C=Math.abs(c),A=Math.abs(d),x,w,U,R,L,F,V,I,G,$,H,ne;if(M>=C&&M>=A?(U=l,F=h,G=g,ne=f,l>=0?(x=c,w=d,R=u,L=p,V=_,I=m,$=v,H=T):(x=d,w=c,R=p,L=u,V=m,I=_,$=T,H=v)):C>=A?(U=c,F=u,G=_,ne=v,c>=0?(x=d,w=l,R=p,L=h,V=m,I=g,$=T,H=f):(x=l,w=d,R=h,L=p,V=g,I=m,$=f,H=T)):(U=d,F=p,G=m,ne=T,d>=0?(x=l,w=c,R=h,L=u,V=g,I=_,$=f,H=v):(x=c,w=l,R=u,L=h,V=_,I=g,$=v,H=f)),U===0)return null;let X=x/U,Q=w/U,te=1/U,Te=R-X*F,Oe=L-Q*F,Y=V-X*G,be=I-Q*G,Ee=$-X*ne,Ne=H-Q*ne,_e=Ee*be-Ne*Y,Ue=Te*Ne-Oe*Ee,bt=Y*Oe-be*Te;if(s){if(_e<0||Ue<0||bt<0)return null}else if((_e<0||Ue<0||bt<0)&&(_e>0||Ue>0||bt>0))return null;let Be=_e+Ue+bt;if(Be===0)return null;let Je=te*(_e*F+Ue*G+bt*ne);return(Be>0?Je<0:Je>0)?null:this.at(Je/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jd=new ft,Ci=new _s,ba=new Pi,Kd=new D,_a=new D,va=new D,ya=new D,Ql=new D,Ma=new D,jd=new D,Sa=new D,at=class extends At{constructor(e=new Nt,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],h=r[l];d!==0&&(Ql.fromBufferAttribute(h,e),a?Ma.addScaledVector(Ql,d):Ma.addScaledVector(Ql.sub(t),d))}t.add(Ma)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(ba.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(ba,Kd)===null||Ci.origin.distanceToSquared(Kd)>(e.far-e.near)**2))&&(Jd.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(Jd),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,C=T;M<C;M+=3){let A=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=wa(this,f,e,n,c,d,h,A,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let v=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=wa(this,a,e,n,c,d,h,v,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],f=a[m.materialIndex],v=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=v,C=T;M<C;M+=3){let A=M,x=M+1,w=M+2;s=wa(this,f,e,n,c,d,h,A,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let v=m,T=m+1,M=m+2;s=wa(this,a,e,n,c,d,h,v,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function yf(i,e,t,n,s,r,a,o){let l;if(e.side===Qt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===mi,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:i}}function wa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,_a),i.getVertexPosition(l,va),i.getVertexPosition(c,ya);let d=yf(i,e,t,n,_a,va,ya,jd);if(d){let h=new D;Wn.getBarycoord(jd,_a,va,ya,h),s&&(d.uv=Wn.getInterpolatedAttribute(s,o,l,c,h,new re)),r&&(d.uv1=Wn.getInterpolatedAttribute(r,o,l,c,h,new re)),a&&(d.normal=Wn.getInterpolatedAttribute(a,o,l,c,h,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};Wn.getNormal(_a,va,ya,u.normal),d.face=u,d.barycoord=h}return d}var Za=class extends jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,d=kt,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=new Pi,Mf=new re(.5,.5),Ta=new D,li=class{constructor(e=new _n,t=new _n,n=new _n,s=new _n,r=new _n,a=new _n){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],v=r[12],T=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-a,p-d,f-g,C-v).normalize(),s[1].setComponents(c+a,p+d,f+g,C+v).normalize(),s[2].setComponents(c+o,p+h,f+_,C+T).normalize(),s[3].setComponents(c-o,p-h,f-_,C-T).normalize(),n)s[4].setComponents(l,u,m,M).normalize(),s[5].setComponents(c-l,p-u,f-m,C-M).normalize();else if(s[4].setComponents(c-l,p-u,f-m,C-M).normalize(),t===pn)s[5].setComponents(c+l,p+u,f+m,C+M).normalize();else if(t===ps)s[5].setComponents(l,u,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){Ri.center.set(0,0,0);let t=Mf.distanceTo(e.center);return Ri.radius=.7071067811865476+t,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ta.x=s.normal.x>0?e.max.x:e.min.x,Ta.y=s.normal.y>0?e.max.y:e.min.y,Ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qd=new ft,Ja=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new li),n[s].setFromProjectionMatrix(Qd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vs=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},eh=new ft,lc=new _s,Ea=new Pi,Aa=new D,vr=class extends At{constructor(e=new Nt,t=new vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ea.copy(n.boundingSphere),Ea.applyMatrix4(s),Ea.radius+=r,e.ray.intersectsSphere(Ea)===!1)return;eh.copy(s).invert(),lc.copy(e.ray).applyMatrix4(eh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,_=p;g<_;g++){let m=c.getX(g);Aa.fromBufferAttribute(h,m),th(Aa,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,_=p;g<_;g++)Aa.fromBufferAttribute(h,g),th(Aa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function th(i,e,t,n,s,r,a){let o=lc.distanceSqToPoint(i);if(o<t){let l=new D;lc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var yr=class extends jt{constructor(e=[],t=Hi,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mr=class extends jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yn=class extends jt{constructor(e,t,n=vn,s,r,a,o=kt,l=kt,c,d=Xn,h=1){if(d!==Xn&&d!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sr=class extends Yn{constructor(e,t=vn,n=Hi,s,r,a=kt,o=kt,l,c=Xn){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wr=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ci=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],h=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(h,2));function g(_,m,f,v,T,M,C,A,x,w,U){let R=M/x,L=C/w,F=M/2,V=C/2,I=A/2,G=x+1,$=w+1,H=0,ne=0,X=new D;for(let Q=0;Q<$;Q++){let te=Q*L-V;for(let Te=0;Te<G;Te++){let Oe=Te*R-F;X[_]=Oe*v,X[m]=te*T,X[f]=I,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[f]=A>0?1:-1,d.push(X.x,X.y,X.z),h.push(Te/x),h.push(1-Q/w),H+=1}}for(let Q=0;Q<w;Q++)for(let te=0;te<x;te++){let Te=u+te+G*Q,Oe=u+te+G*(Q+1),Y=u+(te+1)+G*(Q+1),be=u+(te+1)+G*Q;l.push(Te,Oe,be),l.push(Oe,Y,be),ne+=6}o.addGroup(p,ne,U),p+=ne,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Di=class i extends Nt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new D,d=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){let p=n+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},di=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],p=[],g=0,_=[],m=n/2,f=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new pt(h,3)),this.setAttribute("normal",new pt(u,3)),this.setAttribute("uv",new pt(p,2));function v(){let M=new D,C=new D,A=0,x=(t-e)/n;for(let w=0;w<=r;w++){let U=[],R=w/r,L=R*(t-e)+e;for(let F=0;F<=s;F++){let V=F/s,I=V*l+o,G=Math.sin(I),$=Math.cos(I);C.x=L*G,C.y=-R*n+m,C.z=L*$,h.push(C.x,C.y,C.z),M.set(G,x,$).normalize(),u.push(M.x,M.y,M.z),p.push(V,1-R),U.push(g++)}_.push(U)}for(let w=0;w<s;w++)for(let U=0;U<r;U++){let R=_[U][w],L=_[U+1][w],F=_[U+1][w+1],V=_[U][w+1];(e>0||U!==0)&&(d.push(R,L,V),A+=3),(t>0||U!==r-1)&&(d.push(L,F,V),A+=3)}c.addGroup(f,A,0),f+=A}function T(M){let C=g,A=new re,x=new D,w=0,U=M===!0?e:t,R=M===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,m*R,0),u.push(0,R,0),p.push(.5,.5),g++;let L=g;for(let F=0;F<=s;F++){let I=F/s*l+o,G=Math.cos(I),$=Math.sin(I);x.x=U*$,x.y=m*R,x.z=U*G,h.push(x.x,x.y,x.z),u.push(0,R,0),A.x=G*.5+.5,A.y=$*.5*R+.5,p.push(A.x,A.y),g++}for(let F=0;F<s;F++){let V=C+F,I=L+F;M===!0?d.push(I,I+1,V):d.push(I+1,I,V),w+=3}c.addGroup(f,w,M===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ka=class i extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new D,M=new D,C=new D;for(let A=0;A<t.length;A+=3)p(t[A+0],T),p(t[A+1],M),p(t[A+2],C),l(T,M,C,v)}function l(v,T,M,C){let A=C+1,x=[];for(let w=0;w<=A;w++){x[w]=[];let U=v.clone().lerp(M,w/A),R=T.clone().lerp(M,w/A),L=A-w;for(let F=0;F<=L;F++)F===0&&w===A?x[w][F]=U:x[w][F]=U.clone().lerp(R,F/L)}for(let w=0;w<A;w++)for(let U=0;U<2*(A-w)-1;U++){let R=Math.floor(U/2);U%2===0?(u(x[w][R+1]),u(x[w+1][R]),u(x[w][R])):(u(x[w][R+1]),u(x[w+1][R+1]),u(x[w+1][R]))}}function c(v){let T=new D;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(v),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function d(){let v=new D;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let M=m(v)/2/Math.PI+.5,C=f(v)/Math.PI+.5;a.push(M,1-C)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){let T=a[v+0],M=a[v+2],C=a[v+4],A=Math.max(T,M,C),x=Math.min(T,M,C);A>.9&&x<.1&&(T<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),C<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,T){let M=v*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function g(){let v=new D,T=new D,M=new D,C=new D,A=new re,x=new re,w=new re;for(let U=0,R=0;U<r.length;U+=9,R+=6){v.set(r[U+0],r[U+1],r[U+2]),T.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),A.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),C.copy(v).add(T).add(M).divideScalar(3);let L=m(C);_(A,R+0,v,L),_(x,R+2,T,L),_(w,R+4,M,L)}}function _(v,T,M,C){C<0&&v.x===1&&(a[T]=v.x-1),M.x===0&&M.z===0&&(a[T]=C/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,p=(a-d)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],a=[],o=new D,l=new ft;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(tt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(tt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ys=class extends dn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*d-p*h+this.aX,c=u*h+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ja=class extends ys{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,h){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+h)+(l-o)/h;u*=d,p*=d,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var nh=new D,ih=new D,ec=new Wc,tc=new Wc,nc=new Wc,Qa=class extends dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(ih.subVectors(s[0],s[1]).add(s[0]),c=ih);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(nh.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=nh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ec.initNonuniformCatmullRom(c.x,h.x,u.x,d.x,g,_,m),tc.initNonuniformCatmullRom(c.y,h.y,u.y,d.y,g,_,m),nc.initNonuniformCatmullRom(c.z,h.z,u.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(ec.initCatmullRom(c.x,h.x,u.x,d.x,this.tension),tc.initCatmullRom(c.y,h.y,u.y,d.y,this.tension),nc.initCatmullRom(c.z,h.z,u.z,d.z,this.tension));return n.set(ec.calc(l),tc.calc(l),nc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Sf(i,e){let t=1-i;return t*t*e}function wf(i,e){return 2*(1-i)*i*e}function Tf(i,e){return i*i*e}function rr(i,e,t,n){return Sf(i,e)+wf(i,t)+Tf(i,n)}function Ef(i,e){let t=1-i;return t*t*t*e}function Af(i,e){let t=1-i;return 3*t*t*i*e}function Cf(i,e){return 3*(1-i)*i*i*e}function Rf(i,e){return i*i*i*e}function ar(i,e,t,n,s){return Ef(i,e)+Af(i,t)+Cf(i,n)+Rf(i,s)}var Tr=class extends dn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends dn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ar(e,s.x,r.x,a.x,o.x),ar(e,s.y,r.y,a.y,o.y),ar(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Er=class extends dn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends dn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ar=class extends dn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends dn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(rr(e,s.x,r.x,a.x),rr(e,s.y,r.y,a.y),rr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(sh(o,l.x,c.x,d.x,h.x),sh(o,l.y,c.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:Qa,CubicBezierCurve:Tr,CubicBezierCurve3:eo,EllipseCurve:ys,LineCurve:Er,LineCurve3:to,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:no,SplineCurve:Cr}),io=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ki=class extends io{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Er(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ar(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Tr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Cr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ys(e,t,n,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ni=class extends ki{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ki().fromJSON(s))}return this}};function If(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=su(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Nf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,h=l;for(let u=t;u<s;u+=t){let p=i[u],g=i[u+1];p<o&&(o=p),g<l&&(l=g),p>d&&(d=p),g>h&&(h=g)}c=Math.max(d-o,h-l),c=c!==0?32767/c:0}return Rr(r,a,t,o,l,c,0),a}function su(i,e,t,n,s){let r;if(s===Xf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=rh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=rh(a/n|0,i[a],i[a+1],r);return r&&Ms(r,r.next)&&(Pr(r),r=r.next),r}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ms(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Pr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&zf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Lf(i,n,s,r):Pf(i)){e.push(l.i,i.i,c.i),Pr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Df(Ui(i),e),Rr(i,e,t,n,s,r,2)):a===2&&kf(i,e,t,n,s,r):Rr(Ui(i),e,t,n,s,r,1);break}}}function Pf(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=u&&g.y>=h&&g.y<=p&&ir(s,o,r,l,a,c,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Mt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,h=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(d,h,u),_=Math.max(o,l,c),m=Math.max(d,h,u),f=dc(p,g,e,t,n),v=dc(_,m,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=f&&M&&M.z<=v;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&ir(o,d,l,h,c,u,T.x,T.y)&&Mt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ir(o,d,l,h,c,u,M.x,M.y)&&Mt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=f;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&ir(o,d,l,h,c,u,T.x,T.y)&&Mt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&ir(o,d,l,h,c,u,M.x,M.y)&&Mt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Df(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ms(n,s)&&au(n,t,t.next,s)&&Ir(n,s)&&Ir(s,n)&&(e.push(n.i,t.i,s.i),Pr(t),Pr(t.next),t=i=s),t=t.next}while(t!==i);return Ui(t)}function kf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vf(a,o)){let l=ou(a,o);a=Ui(a,a.next),l=Ui(l,l.next),Rr(a,e,t,n,s,r,0),Rr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Nf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=su(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hf(c))}s.sort(Uf);for(let r=0;r<s.length;r++)t=Ff(s[r],t);return t}function Uf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ff(i,e){let t=Of(i,e);if(!t)return e;let n=ou(t,i);return Ui(n,n.next),Ui(t,t.next)}function Of(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ms(i,t))return t;do{if(Ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ru(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ir(t,i)&&(h<d||h===d&&(t.x>a.x||t.x===a.x&&Bf(a,t)))&&(a=t,d=h)}t=t.next}while(t!==o);return a}function Bf(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function zf(i,e,t,n){let s=i;do s.z===0&&(s.z=dc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Gf(s)}function Gf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function dc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ru(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ir(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ru(i,e,t,n,s,r,a,o)}function Vf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wf(i,e)&&(Ir(i,e)&&Ir(e,i)&&$f(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||Ms(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ms(i,e){return i.x===e.x&&i.y===e.y}function au(i,e,t,n){let s=Ra(Mt(i,e,t)),r=Ra(Mt(i,e,n)),a=Ra(Mt(t,n,i)),o=Ra(Mt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ca(i,t,e)||r===0&&Ca(i,n,e)||a===0&&Ca(t,i,n)||o===0&&Ca(t,e,n))}function Ca(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ra(i){return i>0?1:i<0?-1:0}function Wf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&au(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ir(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function $f(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ou(i,e){let t=hc(i.i,i.x,i.y),n=hc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rh(i,e,t,n){let s=hc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var uc=class{static triangulate(e,t,n=2){return If(e,t,n)}},Ii=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];ah(e),oh(n,e);let a=e.length;t.forEach(ah);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,oh(n,t[l]);let o=uc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function ah(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function oh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var hi=class i extends Nt{constructor(e=new Ni([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:qf,T,M=!1,C,A,x,w;if(f){T=f.getSpacedPoints(d),M=!0,u=!1;let ee=f.isCatmullRomCurve3?f.closed:!1;C=f.computeFrenetFrames(d,ee),A=new D,x=new D,w=new D}u||(m=0,p=0,g=0,_=0);let U=o.extractPoints(c),R=U.shape,L=U.holes;if(!Ii.isClockWise(R)){R=R.reverse();for(let ee=0,de=L.length;ee<de;ee++){let oe=L[ee];Ii.isClockWise(oe)&&(L[ee]=oe.reverse())}}function V(ee){let oe=10000000000000001e-36,Se=ee[0];for(let xe=1;xe<=ee.length;xe++){let Xe=xe%ee.length,Pe=ee[Xe],et=Pe.x-Se.x,nt=Pe.y-Se.y,ct=et*et+nt*nt,N=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(Se.x),Math.abs(Se.y)),wt=oe*N*N;if(ct<=wt){ee.splice(Xe,1),xe--;continue}Se=Pe}}V(R),L.forEach(V);let I=L.length,G=R;for(let ee=0;ee<I;ee++){let de=L[ee];R=R.concat(de)}function $(ee,de,oe){return de||ze("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(de,oe)}let H=R.length;function ne(ee,de,oe){let Se,xe,Xe,Pe=ee.x-de.x,et=ee.y-de.y,nt=oe.x-ee.x,ct=oe.y-ee.y,N=Pe*Pe+et*et,wt=Pe*ct-et*nt;if(Math.abs(wt)>Number.EPSILON){let je=Math.sqrt(N),mt=Math.sqrt(nt*nt+ct*ct),fe=de.x-et/je,St=de.y+Pe/je,Fe=oe.x-ct/mt,He=oe.y+nt/mt,E=((Fe-fe)*ct-(He-St)*nt)/(Pe*ct-et*nt);Se=fe+Pe*E-ee.x,xe=St+et*E-ee.y;let b=Se*Se+xe*xe;if(b<=2)return new re(Se,xe);Xe=Math.sqrt(b/2)}else{let je=!1;Pe>Number.EPSILON?nt>Number.EPSILON&&(je=!0):Pe<-Number.EPSILON?nt<-Number.EPSILON&&(je=!0):Math.sign(et)===Math.sign(ct)&&(je=!0),je?(Se=-et,xe=Pe,Xe=Math.sqrt(N)):(Se=Pe,xe=et,Xe=Math.sqrt(N/2))}return new re(Se/Xe,xe/Xe)}let X=[];for(let ee=0,de=G.length,oe=de-1,Se=ee+1;ee<de;ee++,oe++,Se++)oe===de&&(oe=0),Se===de&&(Se=0),X[ee]=ne(G[ee],G[oe],G[Se]);let Q=[],te,Te=X.concat();for(let ee=0,de=I;ee<de;ee++){let oe=L[ee];te=[];for(let Se=0,xe=oe.length,Xe=xe-1,Pe=Se+1;Se<xe;Se++,Xe++,Pe++)Xe===xe&&(Xe=0),Pe===xe&&(Pe=0),te[Se]=ne(oe[Se],oe[Xe],oe[Pe]);Q.push(te),Te=Te.concat(te)}let Oe;if(m===0)Oe=Ii.triangulateShape(G,L);else{let ee=[],de=[];for(let oe=0;oe<m;oe++){let Se=oe/m,xe=p*Math.cos(Se*Math.PI/2),Xe=g*Math.sin(Se*Math.PI/2)+_;for(let Pe=0,et=G.length;Pe<et;Pe++){let nt=$(G[Pe],X[Pe],Xe);Ue(nt.x,nt.y,-xe),Se===0&&ee.push(nt)}for(let Pe=0,et=I;Pe<et;Pe++){let nt=L[Pe];te=Q[Pe];let ct=[];for(let N=0,wt=nt.length;N<wt;N++){let je=$(nt[N],te[N],Xe);Ue(je.x,je.y,-xe),Se===0&&ct.push(je)}Se===0&&de.push(ct)}}Oe=Ii.triangulateShape(ee,de)}let Y=Oe.length,be=g+_;for(let ee=0;ee<H;ee++){let de=u?$(R[ee],Te[ee],be):R[ee];M?(x.copy(C.normals[0]).multiplyScalar(de.x),A.copy(C.binormals[0]).multiplyScalar(de.y),w.copy(T[0]).add(x).add(A),Ue(w.x,w.y,w.z)):Ue(de.x,de.y,0)}for(let ee=1;ee<=d;ee++)for(let de=0;de<H;de++){let oe=u?$(R[de],Te[de],be):R[de];M?(x.copy(C.normals[ee]).multiplyScalar(oe.x),A.copy(C.binormals[ee]).multiplyScalar(oe.y),w.copy(T[ee]).add(x).add(A),Ue(w.x,w.y,w.z)):Ue(oe.x,oe.y,h/d*ee)}for(let ee=m-1;ee>=0;ee--){let de=ee/m,oe=p*Math.cos(de*Math.PI/2),Se=g*Math.sin(de*Math.PI/2)+_;for(let xe=0,Xe=G.length;xe<Xe;xe++){let Pe=$(G[xe],X[xe],Se);Ue(Pe.x,Pe.y,h+oe)}for(let xe=0,Xe=L.length;xe<Xe;xe++){let Pe=L[xe];te=Q[xe];for(let et=0,nt=Pe.length;et<nt;et++){let ct=$(Pe[et],te[et],Se);M?Ue(ct.x,ct.y+T[d-1].y,T[d-1].x+oe):Ue(ct.x,ct.y,h+oe)}}}Ee(),Ne();function Ee(){let ee=s.length/3;if(u){let de=0,oe=H*de;for(let Se=0;Se<Y;Se++){let xe=Oe[Se];bt(xe[2]+oe,xe[1]+oe,xe[0]+oe)}de=d+m*2,oe=H*de;for(let Se=0;Se<Y;Se++){let xe=Oe[Se];bt(xe[0]+oe,xe[1]+oe,xe[2]+oe)}}else{for(let de=0;de<Y;de++){let oe=Oe[de];bt(oe[2],oe[1],oe[0])}for(let de=0;de<Y;de++){let oe=Oe[de];bt(oe[0]+H*d,oe[1]+H*d,oe[2]+H*d)}}n.addGroup(ee,s.length/3-ee,0)}function Ne(){let ee=s.length/3,de=0;_e(G,de),de+=G.length;for(let oe=0,Se=L.length;oe<Se;oe++){let xe=L[oe];_e(xe,de),de+=xe.length}n.addGroup(ee,s.length/3-ee,1)}function _e(ee,de){let oe=ee.length;for(;--oe>=0;){let Se=oe,xe=oe-1;xe<0&&(xe=ee.length-1);for(let Xe=0,Pe=d+m*2;Xe<Pe;Xe++){let et=H*Xe,nt=H*(Xe+1),ct=de+Se+et,N=de+xe+et,wt=de+xe+nt,je=de+Se+nt;Be(ct,N,wt,je)}}}function Ue(ee,de,oe){l.push(ee),l.push(de),l.push(oe)}function bt(ee,de,oe){Je(ee),Je(de),Je(oe);let Se=s.length/3,xe=v.generateTopUV(n,s,Se-3,Se-2,Se-1);Qe(xe[0]),Qe(xe[1]),Qe(xe[2])}function Be(ee,de,oe,Se){Je(ee),Je(de),Je(Se),Je(de),Je(oe),Je(Se);let xe=s.length/3,Xe=v.generateSideWallUV(n,s,xe-6,xe-3,xe-2,xe-1);Qe(Xe[0]),Qe(Xe[1]),Qe(Xe[3]),Qe(Xe[1]),Qe(Xe[2]),Qe(Xe[3])}function Je(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function Qe(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yf(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cc[s.type]().fromJSON(s)),new i(n,e.options)}},qf={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],h=e[n*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-h),new re(u,1-g),new re(_,1-f)]:[new re(o,1-l),new re(d,1-h),new re(p,1-g),new re(m,1-f)]}};function Yf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Lr=class i extends Ka{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Pn=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<d;f++){let v=f*u-a;for(let T=0;T<c;T++){let M=T*h-r;g.push(M,-v,0),_.push(0,0,1),m.push(T/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<o;v++){let T=v+c*f,M=v+c*(f+1),C=v+1+c*(f+1),A=v+1+c*f;p.push(T,M,A),p.push(M,C,A)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ss=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],h=new D,u=new D,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let v=[],T=f/n,M=a+T*o,C=e*Math.cos(M),A=Math.sqrt(e*e-C*C),x=0;f===0&&a===0?x=.5/t:f===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let U=w/t,R=s+U*r;h.x=-A*Math.cos(R),h.y=C,h.z=A*Math.sin(R),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(U+x,1-T),v.push(c++)}d.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){let T=d[f][v+1],M=d[f][v],C=d[f+1][v],A=d[f+1][v+1];(f!==0||a>0)&&p.push(T,M,A),(f!==n-1||l<Math.PI)&&p.push(M,C,A)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ws=class i extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],h=[],u=new D,p=new D,g=new D;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let f=0;f<=s;f++){let v=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(v),p.y=(e+t*Math.cos(m))*Math.sin(v),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),g.subVectors(p,u).normalize(),d.push(g.x,g.y,g.z),h.push(f/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let f=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(f,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(lh(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let s in n)e[s]=n[s]}return e}function lh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var lu={clone:Wi,merge:$t},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=Kf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=Zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},so=class extends Ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ut=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ro=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ui=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends ui{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:r=e,o=2*t-n;break;case oc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:a=e,l=2*n-t;break;case oc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,f=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-p)*m+(1.5+p)*_+.5*g,M=p*m-p*_;for(let C=0;C!==o;++C)r[C]=f*a[d+C]+v*a[c+C]+T*a[l+C]+M*a[h+C];return r}},lo=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}},co=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends ui{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],f=p*u+g*2,v=h[f],T=h[f+1],M=e*u+g*2,C=d[M],A=d[M+1],x=Qf(n,t,v,C,s);r[g]=cu(x,_,T,A,m)}return r}};function cu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function jf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Qf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=cu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=jf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ls(t,this.TimeBufferType),this.values=ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ls(e.times,Array),values:ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ia(e.settings)&&(n.settings={inTangents:ls(e.settings.inTangents,Array),outTangents:ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Da:t=this.InterpolantFactoryMethodSmooth;break;case sc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Da;case this.InterpolantFactoryMethodBezier:return sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ia(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ia(this.settings)&&(dh(this.settings.inTangents,e),dh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&nf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Da,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,u=h-n,p=h+n;for(let g=0;g!==n;++g){let _=t[h+g];if(_!==t[u+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ch(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function dh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Wa;var pi=class extends hn{constructor(e,t,n){super(e,t,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=or;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="color";var po=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};po.prototype.ValueTypeName="number";var fo=class extends ui{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Dr=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var fi=class extends hn{constructor(e,t,n){super(e,t,n)}};fi.prototype.ValueTypeName="string";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=or;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends hn{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="vector";var go=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){let h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},du=new go,xo=class{constructor(e){this.manager=e!==void 0?e:du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi=class extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},kr=class extends Fi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ic=new ft,hh=new D,uh=new D,Ts=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=tn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new li,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(hh),uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ic.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ic,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ps||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ic)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pa=new D,La=new Rn,En=new D,Nr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pa,La,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,En.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Pa,La,En),En.x===1&&En.y===1&&En.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pa,La,En.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ai=new D,ph=new re,fh=new re,Bt=class extends Nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ur*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ur*2*Math.atan(Math.tan(Ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ai.x,ai.y).multiplyScalar(-e/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-e/ai.z)}getViewSize(e,t){return this.getViewBounds(e,ph,fh),t.subVectors(fh,ph)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pc=class extends Ts{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ur*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ur=class extends Fi{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fc=class extends Ts{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0}},Fr=class extends Fi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Or=class extends Nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends Ts{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends Fi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cs=-90,ds=1,As=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bt(cs,ds,e,t);s.layers=this.layers,this.add(s);let r=new Bt(cs,ds,e,t);r.layers=this.layers,this.add(r);let a=new Bt(cs,ds,e,t);a.layers=this.layers,this.add(a);let o=new Bt(cs,ds,e,t);o.layers=this.layers,this.add(o);let l=new Bt(cs,ds,e,t);l.layers=this.layers,this.add(l);let c=new Bt(cs,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},bo=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xc="\\[\\]\\.:\\/",em=new RegExp("["+Xc+"]","g"),qc="[^"+Xc+"]",tm="[^"+Xc.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",qc),im=/(WCOD+)?/.source.replace("WCOD",tm),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),am=new RegExp("^"+nm+im+sm+rm+"$"),om=["material","materials","bones","map"],gc=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(em,"")}static parseTrackName(e){let t=am.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);om.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=gc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M_=new Float32Array(1);var mh=new ft,Br=class{constructor(e,t,n=0,s=1/0){this.ray=new _s(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mh),this}intersectObject(e,t=!0,n=[]){return xc(e,this,n,t),n.sort(gh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xc(e[s],this,n,t);return n.sort(gh),n}};function gh(i,e){return i.distance-e.distance}function xc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xc(r[a],e,t,!0)}}var bc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Yc(i,e,t,n){let s=lm(n);switch(t){case Uc:return i*e;case Oc:return i*e/s.components*s.byteLength;case To:return i*e/s.components*s.byteLength;case gi:return i*e*2/s.components*s.byteLength;case Eo:return i*e*2/s.components*s.byteLength;case Fc:return i*e*3/s.components*s.byteLength;case Sn:return i*e*4/s.components*s.byteLength;case Ao:return i*e*4/s.components*s.byteLength;case Hr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:case Po:return Math.max(i,16)*Math.max(e,8)/4;case Co:case Io:return Math.max(i,8)*Math.max(e,8)/2;case Lo:case Do:case No:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:case Xr:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*16;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case qr:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lm(i){switch(i){case tn:case Lc:return{byteLength:1,components:1};case Ps:case Dc:case Mn:return{byteLength:2,components:1};case So:case wo:return{byteLength:2,components:4};case vn:case Mo:case yn:return{byteLength:4,components:1};case kc:case Nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Lu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dm(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){let g=h[u],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){let _=h[p];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,c0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Z0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform float backgroundBlurriness;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Ag=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Fg=`#define TOON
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
}`,Og=`uniform float size;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,zg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:pm,alphamap_pars_fragment:fm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:bm,batching_pars_vertex:_m,batching_vertex:vm,begin_vertex:ym,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:Am,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Rm,color_fragment:Im,color_pars_fragment:Pm,color_pars_vertex:Lm,color_vertex:Dm,common:km,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Um,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:Gm,envmap_fragment:Hm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Wm,envmap_pars_vertex:$m,envmap_physical_pars_fragment:n0,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:Zm,fog_pars_fragment:Jm,gradientmap_pars_fragment:Km,lightmap_pars_fragment:jm,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:e0,lights_pars_begin:t0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:d0,lights_fragment_end:h0,lightprobes_pars_fragment:u0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:b0,map_particle_fragment:_0,map_particle_pars_fragment:v0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:w0,morphnormal_vertex:T0,morphtarget_pars_vertex:E0,morphtarget_vertex:A0,normal_fragment_begin:C0,normal_fragment_maps:R0,normal_pars_fragment:I0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:G0,dithering_fragment:H0,dithering_pars_fragment:V0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:$0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:Z0,skinbase_vertex:J0,skinning_pars_vertex:K0,skinning_vertex:j0,skinnormal_vertex:Q0,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:sg,transmission_pars_fragment:rg,uv_pars_fragment:ag,uv_pars_vertex:og,uv_vertex:lg,worldpos_vertex:cg,background_vert:dg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:pg,cube_vert:fg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distance_vert:bg,distance_frag:_g,equirect_vert:vg,equirect_frag:yg,linedashed_vert:Mg,linedashed_frag:Sg,meshbasic_vert:wg,meshbasic_frag:Tg,meshlambert_vert:Eg,meshlambert_frag:Ag,meshmatcap_vert:Cg,meshmatcap_frag:Rg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:kg,meshphysical_frag:Ng,meshtoon_vert:Ug,meshtoon_frag:Fg,points_vert:Og,points_frag:Bg,shadow_vert:zg,shadow_frag:Gg,sprite_vert:Hg,sprite_frag:Vg},ye={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Un={basic:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:$t([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:$t([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:$t([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new $e(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:$t([ye.points,ye.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:$t([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:$t([ye.common,ye.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:$t([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:$t([ye.sprite,ye.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:$t([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:$t([ye.lights,ye.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Un.physical={uniforms:$t([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var al={r:0,b:0,g:0},Wg=new ft,Du=new Ve;Du.set(-1,0,0,0,1,0,0,0,1);function $g(i,e,t,n,s,r){let a=new $e(0),o=s===!0?0:1,l,c,d=null,h=0,u=null;function p(v){let T=v.isScene===!0?v.background:null;if(T&&T.isTexture){let M=v.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(v){let T=!1,M=p(v);M===null?m(a,o):M&&M.isColor&&(m(M,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,T){let M=p(T);M&&M.isCubeTexture?(c===void 0&&(c=new at(new ci(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Wi(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Du),c.material.toneMapped=rt.getTransfer(M.colorSpace)!==ht,(d!==M||h!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,h=M.version,u=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new at(new Pn(2,2),new Ln({name:"BackgroundMaterial",uniforms:Wi(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=rt.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||h!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,h=M.version,u=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,T){v.getRGB(al,$c(i)),t.buffers.color.setClear(al.r,al.g,al.b,T,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,T=1){a.set(v),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:_,dispose:f}}function Xg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(L,F,V,I,G){let $=!1,H=h(L,I,V,F);r!==H&&(r=H,c(r.object)),$=p(L,I,V,G),$&&g(L,I,V,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(L,F,V,I),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function d(L){return i.deleteVertexArray(L)}function h(L,F,V,I){let G=I.wireframe===!0,$=n[F.id];$===void 0&&($={},n[F.id]=$);let H=L.isInstancedMesh===!0?L.id:0,ne=$[H];ne===void 0&&(ne={},$[H]=ne);let X=ne[V.id];X===void 0&&(X={},ne[V.id]=X);let Q=X[G];return Q===void 0&&(Q=u(l()),X[G]=Q),Q}function u(L){let F=[],V=[],I=[];for(let G=0;G<t;G++)F[G]=0,V[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:I,object:L,attributes:{},index:null}}function p(L,F,V,I){let G=r.attributes,$=F.attributes,H=0,ne=V.getAttributes();for(let X in ne)if(ne[X].location>=0){let te=G[X],Te=$[X];if(Te===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(Te=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(Te=L.instanceColor)),te===void 0||te.attribute!==Te||Te&&te.data!==Te.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function g(L,F,V,I){let G={},$=F.attributes,H=0,ne=V.getAttributes();for(let X in ne)if(ne[X].location>=0){let te=$[X];te===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(te=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(te=L.instanceColor));let Te={};Te.attribute=te,te&&te.data&&(Te.data=te.data),G[X]=Te,H++}r.attributes=G,r.attributesNum=H,r.index=I}function _(){let L=r.newAttributes;for(let F=0,V=L.length;F<V;F++)L[F]=0}function m(L){f(L,0)}function f(L,F){let V=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;V[L]=1,I[L]===0&&(i.enableVertexAttribArray(L),I[L]=1),G[L]!==F&&(i.vertexAttribDivisor(L,F),G[L]=F)}function v(){let L=r.newAttributes,F=r.enabledAttributes;for(let V=0,I=F.length;V<I;V++)F[V]!==L[V]&&(i.disableVertexAttribArray(V),F[V]=0)}function T(L,F,V,I,G,$,H){H===!0?i.vertexAttribIPointer(L,F,V,G,$):i.vertexAttribPointer(L,F,V,I,G,$)}function M(L,F,V,I){_();let G=I.attributes,$=V.getAttributes(),H=F.defaultAttributeValues;for(let ne in $){let X=$[ne];if(X.location>=0){let Q=G[ne];if(Q===void 0&&(ne==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),ne==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let te=Q.normalized,Te=Q.itemSize,Oe=e.get(Q);if(Oe===void 0)continue;let Y=Oe.buffer,be=Oe.type,Ee=Oe.bytesPerElement,Ne=be===i.INT||be===i.UNSIGNED_INT||Q.gpuType===Mo;if(Q.isInterleavedBufferAttribute){let _e=Q.data,Ue=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,bt=Q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Be=0;Be<X.locationSize;Be++)f(X.location+Be,_e.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Be=0;Be<X.locationSize;Be++)m(X.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Be=0;Be<X.locationSize;Be++)T(X.location+Be,Te/X.locationSize,be,te,Ue*Ee,(bt+Te/X.locationSize*Be)*Ee,Ne)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)f(X.location+_e,Q.meshPerAttribute);L.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let _e=0;_e<X.locationSize;_e++)T(X.location+_e,Te/X.locationSize,be,te,Te*Ee,Te/X.locationSize*_e*Ee,Ne)}}else if(H!==void 0){let te=H[ne];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(X.location,te);break;case 3:i.vertexAttrib3fv(X.location,te);break;case 4:i.vertexAttrib4fv(X.location,te);break;default:i.vertexAttrib1fv(X.location,te)}}}}v()}function C(){U();for(let L in n){let F=n[L];for(let V in F){let I=F[V];for(let G in I){let $=I[G];for(let H in $)d($[H].object),delete $[H];delete I[G]}}delete n[L]}}function A(L){if(n[L.id]===void 0)return;let F=n[L.id];for(let V in F){let I=F[V];for(let G in I){let $=I[G];for(let H in $)d($[H].object),delete $[H];delete I[G]}}delete n[L.id]}function x(L){for(let F in n){let V=n[F];for(let I in V){let G=V[I];if(G[L.id]===void 0)continue;let $=G[L.id];for(let H in $)d($[H].object),delete $[H];delete G[L.id]}}}function w(L){for(let F in n){let V=n[F],I=L.isInstancedMesh===!0?L.id:0,G=V[I];if(G!==void 0){for(let $ in G){let H=G[$];for(let ne in H)d(H[ne].object),delete H[ne];delete G[$]}delete V[I],Object.keys(V).length===0&&delete n[F]}}}function U(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function qg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let p=0;p<d;p++)u+=c[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Sn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==tn&&x!==yn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(Ge("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:C,samples:A}}function Zg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new _n,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){let g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{let v=r?0:n,T=v*4,M=f.clippingState||null;l.value=M,M=d(g,u,T,p);for(let C=0;C!==T;++C)M[C]=t[C];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,p,g){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,M=p;T!==_;++T,M+=4)a.copy(h[T]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Jr=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Bi});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Kt),new As(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},hu=256,Jg=3,Kg=20,ku=256,Nu=16,jg=3,Qg=new D,ex=new $e,ll=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new As(1,10,null),this._boxMesh=new at(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Qg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(ex));let m=new As(n,s,d);return m.position.copy(o),m.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hu,Qh(e))}_fromTexture(e,t){e.mapping===Hi||e.mapping===Is?this._setSize(e.image.length===0?hu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uu(e,!1,!1),n=Math.log2(e)-Jg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hi||e.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=fu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tx(),this._integrationMaterial=nx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Nu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-jg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ku*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ix());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function uu(i,e,t){return new Jr(i,{minFilter:Zn,generateMipmaps:e,type:Mn,colorSpace:lr,depthBuffer:t})}function Kr(i,e,t){return new Ln({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Qt,blending:Bi,depthTest:!1,depthWrite:!1})}function tx(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ku}u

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
	`)}function nx(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nu}},`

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
	`)}function ix(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Kg}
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
	`)}function pu(){return Kr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fu(){return Kr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===_o||p===vo)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Jr(g.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===_o||p===vo,_=p===Hi||p===Is;if(g||_){let m=t.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new ll(i)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new ll(i)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,p){return p===_o?u.mapping=Hi:p===vo&&(u.mapping=Is),u}function l(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function rx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&sr("WebGLRenderer: "+n+" extension not supported."),s}}}function ax(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(g){let _=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?xr:gr,M=new T(Math.ceil(v/3)*6,1),C=M.array;if(_!==null){let x=_.array;f=_.version;for(let w=0,U=0;w<v;w+=3){let R=x[w+0],L=x[w+1],F=x[w+2];C[U++]=R,C[U++]=L,C[U++]=L,C[U++]=F,C[U++]=F,C[U++]=R}}else{f=m.version;for(let x=0,w=0;x<v;x+=3){let U=x+0,R=x+1,L=x+2;C[w++]=U,C[w++]=R,C[w++]=R,C[w++]=L,C[w++]=L,C[w++]=U}}M.version=f;let A=r.get(g);A&&e.remove(A),r.set(g,M)}function u(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&h(g)}else h(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:u,dispose:p}}function ox(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function c(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,h*a,p),t.update(u,n,p))}function d(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,p);let _=0;for(let m=0;m<p;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function cx(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let U=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",U)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*C*4*h),x=new pr(A,M,C,h);x.type=yn,x.needsUpdate=!0;let w=T*4;for(let R=0;R<h;R++){let L=m[R],F=f[R],V=v[R],I=M*C*4*R;for(let G=0;G<L.count;G++){let $=G*w;p===!0&&(s.fromBufferAttribute(L,G),A[I+$+0]=s.x,A[I+$+1]=s.y,A[I+$+2]=s.z,A[I+$+3]=0),g===!0&&(s.fromBufferAttribute(F,G),A[I+$+4]=s.x,A[I+$+5]=s.y,A[I+$+6]=s.z,A[I+$+7]=0),_===!0&&(s.fromBufferAttribute(V,G),A[I+$+8]=s.x,A[I+$+9]=s.y,A[I+$+10]=s.z,A[I+$+11]=V.itemSize===4?s.w:1)}}u={count:h,texture:x,size:new re(M,C)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dx(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var hx={[Tc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[zr]:"ACES_FILMIC_TONE_MAPPING",[Rc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function ux(i,e,t,n,s,r){let a=new cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Nt;d.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new pt([0,2,0,0,2,0],2));let h=new so({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new at(d,h),p=new Or(-1,1,1,-1,0,1),g=null,_=null,m=!1,f,v=null,T=[],M=!1;this.setSize=function(C,A){a.setSize(C,A),o!==null&&o.setSize(C,A),l!==null&&l.setSize(C,A);for(let x=0;x<T.length;x++){let w=T[x];w.setSize&&w.setSize(C,A)}},this.setEffects=function(C){T=C,M=T.length>0&&T[0].isRenderPass===!0;let A=a.width,x=a.height;T.length>0&&o===null&&(o=new cn(A,x,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(A,x,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(U=>U.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Yn(A,x),r===!0&&(c.format=Jn,c.type=Vi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let U=0;U<T.length;U++){let R=T[U];R.setSize&&R.setSize(A,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(C,A){if(m||C.toneMapping===kn&&T.length===0)return!1;if(v=A,A!==null){let x=A.width,w=A.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&C.setRenderTarget(a),f=C.toneMapping,C.toneMapping=kn,!0},this.hasRenderPass=function(){return M},this.end=function(C,A){C.toneMapping=f,m=!0;let x=a,w=o;for(let U=0;U<T.length;U++){let R=T[U];R.enabled!==!1&&(R.render(C,w,x,A),R.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==C.outputColorSpace||_!==C.toneMapping){g=C.outputColorSpace,_=C.toneMapping,h.defines={},rt.getTransfer(g)===ht&&(h.defines.SRGB_TRANSFER="");let U=hx[_];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(v),C.render(u,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}var Uu=new jt,Fu=new Yn(1,1),Ou=new Sr(1),Bu=new pr,zu=new qa,Gu=new yr,mu=[],gu=[],xu=new Float32Array(16),bu=new Float32Array(9),_u=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=mu[s];if(r===void 0&&(r=new Float32Array(s),mu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dl(i,e){let t=gu[e];t===void 0&&(t=new Int32Array(e),gu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;_u.set(n),i.uniformMatrix2fv(this.addr,!1,_u),Rt(t,n)}}function bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;bu.set(n),i.uniformMatrix3fv(this.addr,!1,bu),Rt(t,n)}}function _x(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),Rt(t,n)}}function vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function Sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function hl(i){return i.version===0&&(i.compareFunction=Gc,i.needsUpdate=!0),i}function Cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=hl(Fu):r=Uu,t.setTexture2D(e||r,s)}function Rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zu,s)}function Ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=hl(Ou):r=Gu,t.setTextureCube(e||r,s)}function Px(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bu,s)}function Lx(i){switch(i){case 5126:return px;case 35664:return fx;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return bx;case 35676:return _x;case 5124:case 35670:return vx;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Tx;case 36295:return Ex;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}function Dx(i,e){i.uniform1fv(this.addr,e)}function kx(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function Nx(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Ux(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function Fx(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ox(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bx(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zx(i,e){i.uniform1iv(this.addr,e)}function Gx(i,e){i.uniform2iv(this.addr,e)}function Hx(i,e){i.uniform3iv(this.addr,e)}function Vx(i,e){i.uniform4iv(this.addr,e)}function Wx(i,e){i.uniform1uiv(this.addr,e)}function $x(i,e){i.uniform2uiv(this.addr,e)}function Xx(i,e){i.uniform3uiv(this.addr,e)}function qx(i,e){i.uniform4uiv(this.addr,e)}function Yx(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=hl(Fu):a=Uu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Zx(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zu,r[a])}function Jx(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=hl(Ou):a=Gu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Kx(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bu,r[a])}function jx(i){switch(i){case 5126:return Dx;case 35664:return kx;case 35665:return Nx;case 35666:return Ux;case 35674:return Fx;case 35675:return Ox;case 35676:return Bx;case 5124:case 35670:return zx;case 35667:case 35671:return Gx;case 35668:case 35672:return Hx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return $x;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Yx;case 35679:case 36299:case 36307:return Zx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Kx}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lx(t.type)}},jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jx(t.type)}},Qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Zc=/(\w+)(\])?(\[|\.)?/g;function vu(i,e){i.seq.push(e),i.map[e.id]=e}function Qx(i,e,t){let n=i.name,s=n.length;for(Zc.lastIndex=0;;){let r=Zc.exec(n),a=Zc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){vu(t,c===void 0?new Kc(o,i,e):new jc(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Qc(o),vu(t,h)),t=h}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Qx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function yu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var eb=37297,tb=0;function nb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Mu=new Ve;function ib(i){rt._getMatrix(Mu,rt.workingColorSpace,i);let e=`mat3( ${Mu.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Su(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nb(i.getShaderSource(e),o)}else return r}function sb(i,e){let t=ib(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var rb={[Tc]:"Linear",[Ec]:"Reinhard",[Ac]:"Cineon",[zr]:"ACESFilmic",[Rc]:"AgX",[Ic]:"Neutral",[Cc]:"Custom"};function ab(i,e){let t=rb[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ol=new D;function ob(){rt.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zr).join(`
`)}function cb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function db(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Zr(i){return i!==""}function wu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Tu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ed(i){return i.replace(hb,ub)}function ub(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ed(t)}var pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eu(i){return i.replace(pb,fb)}function fb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Au(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var mb={[Oi]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function gb(i){return mb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xb={[Is]:"ENVMAP_MODE_REFRACTION"};function bb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _b={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Oh]:"ENVMAP_BLENDING_MIX",[Bh]:"ENVMAP_BLENDING_ADD"};function vb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_b[i.combine]||"ENVMAP_BLENDING_NONE"}function yb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=gb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=bb(t),h=vb(t),u=lb(t),p=cb(r),g=s.createProgram(),_,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Zr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Zr).join(`
`),m.length>0&&(m+=`
`)):(_=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zr).join(`
`),m=[Au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?Ze.tonemapping_pars_fragment:"",t.toneMapping!==kn?ab("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,sb("linearToOutputTexel",t.outputColorSpace),ob(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Zr).join(`
`)),a=ed(a),a=wu(a,t),a=Tu(a,t),o=ed(o),o=wu(o,t),o=Tu(o,t),a=Eu(a),o=Eu(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=f+_+a,T=f+m+o,M=yu(s,s.VERTEX_SHADER,v),C=yu(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(M)||"",V=s.getShaderInfoLog(C)||"",I=L.trim(),G=F.trim(),$=V.trim(),H=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,C);else{let X=Su(s,M,"vertex"),Q=Su(s,C,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+X+`
`+Q)}else I!==""?Ge("WebGLProgram: Program Info Log:",I):(G===""||$==="")&&(ne=!1);ne&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:G,prefix:_},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(C),x=new Ls(s,g),w=db(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,eb)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=C,this}var Mb=0,td=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nd(e),t.set(e,n)),n}},nd=class{constructor(e){this.id=Mb++,this.code=e,this.usedTimes=0}};function Sb(i){return i===gi||i===Xr||i===qr}function wb(i,e,t,n,s,r){let a=new gs,o=new td,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,U,R,L,F){let V=R.fog,I=L.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||G,$),ne=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,te=Q!==void 0?Q.length:0,Te=0;I.morphAttributes.position!==void 0&&(Te=1),I.morphAttributes.normal!==void 0&&(Te=2),I.morphAttributes.color!==void 0&&(Te=3);let Oe,Y,be,Ee;if(ne){let ve=Un[ne];Oe=ve.vertexShader,Y=ve.fragmentShader}else{Oe=x.vertexShader,Y=x.fragmentShader;let ve=o.getVertexShaderStage(x),ut=o.getFragmentShaderStage(x);o.update(x,ve,ut),be=ve.id,Ee=ut.id}let Ne=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Ue=L.isInstancedMesh===!0,bt=L.isBatchedMesh===!0,Be=!!x.map,Je=!!x.matcap,Qe=!!H,ee=Qe&&H.isPMREMTexture===!0,de=!!x.aoMap,oe=!!x.lightMap,Se=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,Xe=!!x.displacementMap,Pe=!!x.emissiveMap,et=!!x.metalnessMap,nt=!!x.roughnessMap,ct=x.anisotropy>0,N=x.clearcoat>0,wt=x.diffuseRoughness>0,je=x.dispersion>0,mt=x.retroreflectivity>0,fe=x.iridescence>0,St=x.sheen>0,Fe=x.transmission>0,He=ct&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,b=N&&!!x.clearcoatNormalMap,B=N&&!!x.clearcoatRoughnessMap,ie=wt&&!!x.diffuseRoughnessMap,j=fe&&!!x.iridescenceMap,le=fe&&!!x.iridescenceThicknessMap,me=St&&!!x.sheenColorMap,Z=St&&!!x.sheenRoughnessMap,J=!!x.specularMap,he=!!x.specularColorMap,P=!!x.specularIntensityMap,K=Fe&&!!x.transmissionMap,q=Fe&&!!x.thicknessMap,ue=!!x.gradientMap,ae=!!x.alphaMap,ce=x.alphaTest>0,Le=!!x.alphaHash,Ye=!!x.extensions,se=kn;x.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(se=i.toneMapping);let ke=ee?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,qe={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:Oe,fragmentShader:Y,defines:x.defines,customVertexShaderID:be,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:bt,batchingColor:bt&&L._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&L.instanceColor!==null,instancingMorph:Ue&&L.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:Je,envMap:Qe,envMapMode:Qe&&H.mapping,envMapPMREM:ee,envMapMaxLod:ee?ke.length-1:null,envMapSize:ee?ke[0].width:null,aoMap:de,lightMap:oe,bumpMap:Se,normalMap:xe,displacementMap:Xe,emissiveMap:Pe,normalMapObjectSpace:xe&&x.normalMapType===Hh,normalMapTangentSpace:xe&&x.normalMapType===sl,packedNormalMap:xe&&x.normalMapType===sl&&Sb(x.normalMap.format),metalnessMap:et,roughnessMap:nt,anisotropy:ct,anisotropyMap:He,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:wt,diffuseRoughnessMap:ie,dispersion:je,retroreflection:mt,iridescence:fe,iridescenceMap:j,iridescenceThicknessMap:le,sheen:St,sheenColorMap:me,sheenRoughnessMap:Z,specularMap:J,specularColorMap:he,specularIntensityMap:P,transmission:Fe,transmissionMap:K,thicknessMap:q,gradientMap:ue,opaque:x.transparent===!1&&x.blending===Rs&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:ce,alphaHash:Le,combine:x.combine,mapUv:Be&&p(x.map.channel),aoMapUv:de&&p(x.aoMap.channel),lightMapUv:oe&&p(x.lightMap.channel),bumpMapUv:Se&&p(x.bumpMap.channel),normalMapUv:xe&&p(x.normalMap.channel),displacementMapUv:Xe&&p(x.displacementMap.channel),emissiveMapUv:Pe&&p(x.emissiveMap.channel),metalnessMapUv:et&&p(x.metalnessMap.channel),roughnessMapUv:nt&&p(x.roughnessMap.channel),anisotropyMapUv:He&&p(x.anisotropyMap.channel),clearcoatMapUv:E&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(x.sheenRoughnessMap.channel),specularMapUv:J&&p(x.specularMap.channel),specularColorMapUv:he&&p(x.specularColorMap.channel),specularIntensityMapUv:P&&p(x.specularIntensityMap.channel),transmissionMapUv:K&&p(x.transmissionMap.channel),thicknessMapUv:q&&p(x.thicknessMap.channel),alphaMapUv:ae&&p(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(xe||ct),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!I.attributes.uv&&(Be||ae),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Te,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:F.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&rt.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:Pe&&x.emissiveMap.isVideoTexture===!0&&rt.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dn,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ye&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&x.extensions.multiDraw===!0||bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)w.push(U),w.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(w,x),f(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function f(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=u[x.type],U;if(w){let R=Un[w];U=lu.clone(R.uniforms)}else U=x.uniforms;return U}function T(x,w){let U=d.get(w);return U!==void 0?++U.usedTimes:(U=new yb(i,w,x,s),c.push(U),d.set(w,U)),U}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:A}}function Tb(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Eb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Cu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ru(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,_,m,f){let v=i[e];return v===void 0?(v={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:f},i[e]=v):(v.id=u.id,v.object=u,v.geometry=p,v.material=g,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=f),e++,v}function l(u,p,g,_,m,f,v){v.reversedDepth===!0&&(m=-m);let T=o(u,p,g,_,m,f);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,p,g,_,m,f){let v=o(u,p,g,_,m,f);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function d(u,p){t.length>1&&t.sort(u||Eb),n.length>1&&n.sort(p||Cu),s.length>1&&s.sort(p||Cu)}function h(){for(let u=e,p=i.length;u<p;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function Ab(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ru,i.set(n,[a])):s>=r.length?(a=new Ru,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Cb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new $e};break;case"SpotLight":t={position:new D,direction:new D,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Rb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ib=0;function Pb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Lb(i){let e=new Cb,t=Rb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ft,a=new ft;function o(c){let d=0,h=0,u=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,T=0,M=0,C=0,A=0,x=0,w=0,U=0,R=0;c.sort(Pb);for(let F=0,V=c.length;F<V;F++){let I=c[F],G=I.color,$=I.intensity,H=I.distance,ne=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===gi?ne=I.shadow.map.texture:ne=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=G.r*$,h+=G.g*$,u+=G.b*$;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],$);R++}else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,te=t.get(I);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=te,n.sunShadowMap[g]=ne;let Te=Q.getViewportCount();for(let Oe=0;Oe<Te;Oe++)n.sunShadowMatrix[_+Oe]=Q.getMatrix(Oe),n.sunShadowCascade[_+Oe]=Q._cascadeData[Oe];_+=Te,g++}n.sun[p]=X,p++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Q=I.shadow,te=t.get(I);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=I.shadow.matrix,C++}n.directional[m]=X,m++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(G).multiplyScalar($),X.distance=H,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[v]=X;let Q=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,Q.updateMatrices(I),I.castShadow&&U++),n.spotLightMatrix[v]=Q.matrix,I.castShadow){let te=t.get(I);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,n.spotShadow[v]=te,n.spotShadowMap[v]=ne,x++}v++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(G).multiplyScalar($),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=X,T++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let Q=I.shadow,te=t.get(I);te.shadowIntensity=Q.intensity,te.shadowBias=Q.bias,te.shadowNormalBias=Q.normalBias,te.shadowRadius=Q.radius,te.shadowMapSize=Q.mapSize,te.shadowCameraNear=Q.camera.near,te.shadowCameraFar=Q.camera.far,n.pointShadow[f]=te,n.pointShadowMap[f]=ne,n.pointShadowMatrix[f]=I.shadow.matrix,A++}n.point[f]=X,f++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar($),X.groundColor.copy(I.groundColor).multiplyScalar($),n.hemi[M]=X,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let L=n.hash;(L.sunLength!==p||L.directionalLength!==m||L.pointLength!==f||L.spotLength!==v||L.rectAreaLength!==T||L.hemiLength!==M||L.numSunShadows!==g||L.numDirectionalShadows!==C||L.numPointShadows!==A||L.numSpotShadows!==x||L.numSpotMaps!==w||L.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=f,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-U,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=R,L.sunLength=p,L.directionalLength=m,L.pointLength=f,L.spotLength=v,L.rectAreaLength=T,L.hemiLength=M,L.numSunShadows=g,L.numDirectionalShadows=C,L.numPointShadows=A,L.numSpotShadows=x,L.numSpotMaps=w,L.numLightProbes=R,n.version=Ib++)}function l(c,d){let h=0,u=0,p=0,g=0,_=0,m=0,f=d.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),h++}else if(M.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),u++}else if(M.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let e=new Lb(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Db(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Iu(i),e.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nb=`uniform sampler2D shadow_pass;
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
}`,Ub=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Fb=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Pu=new ft,Yr=new D,Jc=new D;function Ob(i,e,t){let n=new li,s=new re,r=new re,a=new vt,o=new ro,l=new ao,c={},d=t.maxTextureSize,h={[mi]:Qt,[Qt]:mi,[Dn]:Dn},u=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:kb,fragmentShader:Nb}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new at(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oi;let f=this.type;this.render=function(A,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===_h&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oi);let U=i.getRenderTarget(),R=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Bi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=f!==this.type;V&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(G=>G.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,G=A.length;I<G;I++){let $=A[I],H=$.shadow;if(H===void 0){Ge("WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ne=H.getFrameExtents();s.multiply(ne),r.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||V===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Cs){if($.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new cn(s.x,s.y,{format:gi,type:Mn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),H.map.texture.name=$.name+".shadowMap",H.map.depthTexture=new Yn(s.x,s.y,yn),H.map.depthTexture.name=$.name+".shadowMapDepth",H.map.depthTexture.format=Xn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt}else $.isPointLight?(H.map=new Jr(s.x),H.map.depthTexture=new Sr(s.x,vn)):(H.map=new cn(s.x,s.y),H.map.depthTexture=new Yn(s.x,s.y,vn)),H.map.depthTexture.name=$.name+".shadowMap",H.map.depthTexture.format=Xn,this.type===Oi?(H.map.depthTexture.compareFunction=X?zc:Bc,H.map.depthTexture.minFilter=Kt,H.map.depthTexture.magFilter=Kt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let Q=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();$.isPointLight!==!0&&H.updateMatrices($,w);let te=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let Te=0;Te<Q;Te++){let Oe=H.getCamera(Te);if($.isPointLight){let Y=H.camera,be=H.matrix,Ee=$.distance||Y.far;Ee!==Y.far&&(Y.far=Ee,Y.updateProjectionMatrix()),Yr.setFromMatrixPosition($.matrixWorld),Y.position.copy(Yr),Jc.copy(Y.position),Jc.add(Ub[Te]),Y.up.copy(Fb[Te]),Y.lookAt(Jc),Y.updateMatrixWorld(),be.makeTranslation(-Yr.x,-Yr.y,-Yr.z),Pu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Pu,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Te),i.clear();else{Te===0&&(i.setRenderTarget(H.map),i.clear());let Y=H.getViewport(Te);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}n=H.getFrustum(Te),M(x,w,Oe,$,te,this.type)}H.isPointLightShadow!==!0&&this.type===Cs&&v(H,w),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(U,R,L)};function v(A,x){let w=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new cn(s.x,s.y,{format:gi,type:Mn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,w,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,w,p,_,null)}function T(A,x,w,U){let R=null,L=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,V=x.uuid,I=c[F];I===void 0&&(I={},c[F]=I);let G=I[V];G===void 0&&(G=R.clone(),I[V]=G,x.addEventListener("dispose",C)),R=G}if(R.visible=x.visible,R.wireframe=x.wireframe,U===Cs?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=w}return R}function M(A,x,w,U,R,L){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===Cs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let I=e.update(A),G=A.material;if(Array.isArray(G)){let $=I.groups;for(let H=0,ne=$.length;H<ne;H++){let X=$[H],Q=G[X.materialIndex];if(Q&&Q.visible){let te=T(A,Q,U,L);A.onBeforeShadow(i,A,x,w,I,te,X),i.renderBufferDirect(w,null,I,te,A,X),A.onAfterShadow(i,A,x,w,I,te,X)}}}else if(G.visible){let $=T(A,G,U,L);A.onBeforeShadow(i,A,x,w,I,$,null),i.renderBufferDirect(w,null,I,$,A,null),A.onAfterShadow(i,A,x,w,I,$,null)}}let V=A.children;for(let I=0,G=V.length;I<G;I++)M(V[I],x,w,U,R,L)}function C(A){A.target.removeEventListener("dispose",C);for(let w in c){let U=c[w],R=A.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function Bb(i,e){function t(){let P=!1,K=new vt,q=null,ue=new vt(0,0,0,0);return{setMask:function(ae){q!==ae&&!P&&(i.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){P=ae},setClear:function(ae,ce,Le,Ye,se){se===!0&&(ae*=Ye,ce*=Ye,Le*=Ye),K.set(ae,ce,Le,Ye),ue.equals(K)===!1&&(i.clearColor(ae,ce,Le,Ye),ue.copy(K))},reset:function(){P=!1,q=null,ue.set(-1,0,0,0)}}}function n(){let P=!1,K=!1,q=null,ue=null,ae=null;return{setReversed:function(ce){if(K!==ce){let Le=e.get("EXT_clip_control");ce?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),K=ce;let Ye=ae;ae=null,this.setClear(Ye)}},getReversed:function(){return K},setTest:function(ce){ce?_e(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(ce){q!==ce&&!P&&(i.depthMask(ce),q=ce)},setFunc:function(ce){if(K&&(ce=jh[ce]),ue!==ce){switch(ce){case Na:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=ce}},setLocked:function(ce){P=ce},setClear:function(ce){ae!==ce&&(ae=ce,K&&(ce=1-ce),i.clearDepth(ce))},reset:function(){P=!1,q=null,ue=null,ae=null,K=!1}}}function s(){let P=!1,K=null,q=null,ue=null,ae=null,ce=null,Le=null,Ye=null,se=null;return{setTest:function(ke){P||(ke?_e(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(ke){K!==ke&&!P&&(i.stencilMask(ke),K=ke)},setFunc:function(ke,qe,ve){(q!==ke||ue!==qe||ae!==ve)&&(i.stencilFunc(ke,qe,ve),q=ke,ue=qe,ae=ve)},setOp:function(ke,qe,ve){(ce!==ke||Le!==qe||Ye!==ve)&&(i.stencilOp(ke,qe,ve),ce=ke,Le=qe,Ye=ve)},setLocked:function(ke){P=ke},setClear:function(ke){se!==ke&&(i.clearStencil(ke),se=ke)},reset:function(){P=!1,K=null,q=null,ue=null,ae=null,ce=null,Le=null,Ye=null,se=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,d={},h={},u={},p=new WeakMap,g=[],_=null,m=!1,f=null,v=null,T=null,M=null,C=null,A=null,x=null,w=new $e(0,0,0),U=0,R=!1,L=null,F=null,V=null,I=null,G=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=ne>=2);let Q=null,te={},Te=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Y=new vt().fromArray(Te),be=new vt().fromArray(Oe);function Ee(P,K,q,ue){let ae=new Uint8Array(4),ce=i.createTexture();i.bindTexture(P,ce),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<q;Le++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(K+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return ce}let Ne={};Ne[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(us),Se(!1),xe(_c),_e(i.CULL_FACE),de(Bi);function _e(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function Ue(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function bt(P,K){return u[P]!==K?(i.bindFramebuffer(P,K),u[P]=K,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=K),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Be(P,K){let q=g,ue=!1;if(P){q=p.get(K),q===void 0&&(q=[],p.set(K,q));let ae=P.textures;if(q.length!==ae.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Le=ae.length;ce<Le;ce++)q[ce]=i.COLOR_ATTACHMENT0+ce;q.length=ae.length,ue=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,ue=!0);ue&&i.drawBuffers(q)}function Je(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let Qe={[Gi]:i.FUNC_ADD,[yh]:i.FUNC_SUBTRACT,[Mh]:i.FUNC_REVERSE_SUBTRACT};Qe[Sh]=i.MIN,Qe[wh]=i.MAX;let ee={[Th]:i.ZERO,[Eh]:i.ONE,[Ah]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[Ph]:i.DST_COLOR,[Rh]:i.DST_ALPHA,[Ch]:i.ONE_MINUS_SRC_COLOR,[Sc]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Ih]:i.ONE_MINUS_DST_ALPHA,[kh]:i.CONSTANT_COLOR,[Nh]:i.ONE_MINUS_CONSTANT_COLOR,[Uh]:i.CONSTANT_ALPHA,[Fh]:i.ONE_MINUS_CONSTANT_ALPHA};function de(P,K,q,ue,ae,ce,Le,Ye,se,ke){if(P===Bi){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(_e(i.BLEND),m=!0),P!==vh){if(P!==f||ke!==R){if((v!==Gi||C!==Gi)&&(i.blendEquation(i.FUNC_ADD),v=Gi,C=Gi),ke)switch(P){case Rs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",P);break}else switch(P){case Rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",P);break}T=null,M=null,A=null,x=null,w.set(0,0,0),U=0,f=P,R=ke}return}ae=ae||K,ce=ce||q,Le=Le||ue,(K!==v||ae!==C)&&(i.blendEquationSeparate(Qe[K],Qe[ae]),v=K,C=ae),(q!==T||ue!==M||ce!==A||Le!==x)&&(i.blendFuncSeparate(ee[q],ee[ue],ee[ce],ee[Le]),T=q,M=ue,A=ce,x=Le),(Ye.equals(w)===!1||se!==U)&&(i.blendColor(Ye.r,Ye.g,Ye.b,se),w.copy(Ye),U=se),f=P,R=!1}function oe(P,K){P.side===Dn?Ue(i.CULL_FACE):_e(i.CULL_FACE);let q=P.side===Qt;K&&(q=!q),Se(q),P.blending===Rs&&P.transparent===!1?de(Bi):de(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ue=P.stencilWrite;o.setTest(ue),ue&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Pe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(P){L!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),L=P)}function xe(P){P!==xh?(_e(i.CULL_FACE),P!==F&&(P===_c?i.cullFace(i.BACK):P===bh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),F=P}function Xe(P){P!==V&&(H&&i.lineWidth(P),V=P)}function Pe(P,K,q){P?(_e(i.POLYGON_OFFSET_FILL),(I!==K||G!==q)&&(I=K,G=q,a.getReversed()&&(K=-K,q=-q),i.polygonOffset(K,q))):Ue(i.POLYGON_OFFSET_FILL)}function et(P){P?_e(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function nt(P){P===void 0&&(P=i.TEXTURE0+$-1),Q!==P&&(i.activeTexture(P),Q=P)}function ct(P,K,q){q===void 0&&(Q===null?q=i.TEXTURE0+$-1:q=Q);let ue=te[q];ue===void 0&&(ue={type:void 0,texture:void 0},te[q]=ue),(ue.type!==P||ue.texture!==K)&&(Q!==q&&(i.activeTexture(q),Q=q),i.bindTexture(P,K||Ne[P]),ue.type=P,ue.texture=K)}function N(){let P=te[Q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function wt(){try{i.compressedTexImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function je(){try{i.compressedTexImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function mt(){try{i.texSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function fe(){try{i.texSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function He(){try{i.texStorage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function E(){try{i.texStorage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function b(){try{i.texImage2D(...arguments)}catch(P){ze("WebGLState:",P)}}function B(){try{i.texImage3D(...arguments)}catch(P){ze("WebGLState:",P)}}function ie(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function j(P,K){h[P]!==K&&(i.pixelStorei(P,K),h[P]=K)}function le(P){Y.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Y.copy(P))}function me(P){be.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),be.copy(P))}function Z(P,K){let q=c.get(K);q===void 0&&(q=new WeakMap,c.set(K,q));let ue=q.get(P);ue===void 0&&(ue=i.getUniformBlockIndex(K,P.name),i.uniformBlockBinding(K,ue,ue),q.set(P,ue))}function J(P,K,q){let ae=c.get(K).get(P);l[ae]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,q),l[ae]=q)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},Q=null,te={},u={},l={},p=new WeakMap,g=[],_=null,m=!1,f=null,v=null,T=null,M=null,C=null,A=null,x=null,w=new $e(0,0,0),U=0,R=!1,L=null,F=null,V=null,I=null,G=null,Y.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Ue,bindFramebuffer:bt,drawBuffers:Be,useProgram:Je,setBlending:de,setMaterial:oe,setFlipSided:Se,setCullFace:xe,setLineWidth:Xe,setPolygonOffset:Pe,setScissorTest:et,activeTexture:nt,bindTexture:ct,unbindTexture:N,compressedTexImage2D:wt,compressedTexImage3D:je,texImage2D:b,texImage3D:B,pixelStorei:j,getParameter:ie,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:He,texStorage3D:E,texSubImage2D:mt,texSubImage3D:fe,compressedTexSubImage2D:St,compressedTexSubImage3D:Fe,scissor:le,viewport:me,reset:he}}function zb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,d=new WeakMap,h=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,b){return m?new OffscreenCanvas(E,b):dr("canvas")}function v(E,b,B){let ie=1,j=He(E);if((j.width>B||j.height>B)&&(ie=B/Math.max(j.width,j.height)),ie<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(ie*j.width),me=Math.floor(ie*j.height);u===void 0&&(u=f(le,me));let Z=b?f(le,me):u;return Z.width=le,Z.height=me,Z.getContext("2d").drawImage(E,0,0,le,me),Ge("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+le+"x"+me+")."),Z}else return"data"in E&&Ge("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.generateMipmaps}function M(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,b,B,ie,j,le=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let me;ie&&(me=e.get("EXT_texture_norm16"),me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8),B===i.UNSIGNED_SHORT&&me&&(Z=me.R16_EXT),B===i.SHORT&&me&&(Z=me.R16_SNORM_EXT)),b===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),b===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8),B===i.UNSIGNED_SHORT&&me&&(Z=me.RG16_EXT),B===i.SHORT&&me&&(Z=me.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(B===i.UNSIGNED_SHORT&&me&&(Z=me.RGB16_EXT),B===i.SHORT&&me&&(Z=me.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let J=le?cr:rt.getTransfer(j);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=J===ht?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&me&&(Z=me.RGBA16_EXT),B===i.SHORT&&me&&(Z=me.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(E,b){let B;return E?b===null||b===vn||b===Vi?B=i.DEPTH24_STENCIL8:b===yn?B=i.DEPTH32F_STENCIL8:b===Ps&&(B=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===vn||b===Vi?B=i.DEPTH_COMPONENT24:b===yn?B=i.DEPTH_COMPONENT32F:b===Ps&&(B=i.DEPTH_COMPONENT16),B}function w(E,b){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==kt&&E.minFilter!==Kt?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function U(E){let b=new WeakRef(E);n.get(E).__ref=b,g.add(b),_.register(E,b,b)}function R(E){let b=n.get(E).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function L(E){V(E.target)}function F(E){I(E.target)}function V(E){E.removeEventListener("dispose",L),R(E),$(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&h.delete(E)}function I(E){E.removeEventListener("dispose",F),R(E),ne(E)}function G(){for(let E of g){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?I(b):V(b))}g.clear(),h.clear()}function $(E){let b=n.get(E);if(b.__webglInit===void 0)return;let B=E.source,ie=p.get(B);if(ie){let j=ie[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&H(E),Object.keys(ie).length===0&&p.delete(B)}n.remove(E)}function H(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let B=E.source,ie=p.get(B);delete ie[b.__cacheKey],a.memory.textures--}function ne(E){let b=n.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&V(B),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(b.__webglFramebuffer[j]))for(let le=0;le<b.__webglFramebuffer[j].length;le++)i.deleteFramebuffer(b.__webglFramebuffer[j][le]);else i.deleteFramebuffer(b.__webglFramebuffer[j]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[j])}else{if(Array.isArray(b.__webglFramebuffer))for(let j=0;j<b.__webglFramebuffer.length;j++)i.deleteFramebuffer(b.__webglFramebuffer[j]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let j=0;j<b.__webglColorRenderbuffer.length;j++)b.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[j]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ie=E.textures;for(let j=0,le=ie.length;j<le;j++){let me=n.get(ie[j]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ie[j])}n.remove(E)}let X=0;function Q(){X=0}function te(){return X}function Te(E){X=E}function Oe(){let E=X;return E>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,E}function Y(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function be(E,b){let B=n.get(E);if(E.isVideoTexture&&St(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let ie=E.image;if(ie===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(B,E,b);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+b)}function Ee(E,b){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){oe(B,E,b);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+b)}function Ne(E,b){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){oe(B,E,b);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+b)}function _e(E,b){let B=n.get(E);if(E.version>0&&B.__version!==E.version){Se(B,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+b)}let Ue={[Ha]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},bt={[kt]:i.NEAREST,[zh]:i.NEAREST_MIPMAP_NEAREST,[Gr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[yo]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},Be={[Wh]:i.NEVER,[Gc]:i.ALWAYS,[$h]:i.LESS,[Bc]:i.LEQUAL,[Xh]:i.EQUAL,[zc]:i.GEQUAL,[qh]:i.GREATER,[Yh]:i.NOTEQUAL};function Je(E,b){if(b.type===yn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Kt||b.magFilter===yo||b.magFilter===Gr||b.magFilter===Zn||b.minFilter===Kt||b.minFilter===yo||b.minFilter===Gr||b.minFilter===Zn)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Ue[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ue[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ue[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,bt[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,bt[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==Gr&&b.minFilter!==Zn||b.type===yn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Qe(E,b){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",L),U(b));let ie=b.source,j=p.get(ie);j===void 0&&(j={},p.set(ie,j));let le=Y(b);if(le!==E.__cacheKey){j[le]===void 0&&(j[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[le].usedTimes++;let me=j[E.__cacheKey];me!==void 0&&(j[E.__cacheKey].usedTimes--,me.usedTimes===0&&H(b)),E.__cacheKey=le,E.__webglTexture=j[le].texture}return B}function ee(E,b,B){return Math.floor(Math.floor(E/B)/b)}function de(E,b,B,ie){let le=E.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,B,ie,b.data);else{le.sort((P,K)=>P.start-K.start);let me=0;for(let P=1;P<le.length;P++){let K=le[me],q=le[P],ue=K.start+K.count,ae=ee(q.start,b.width,4),ce=ee(K.start,b.width,4);q.start<=ue+1&&ae===ce&&ee(q.start+q.count-1,b.width,4)===ae?K.count=Math.max(K.count,q.start+q.count-K.start):(++me,le[me]=q)}le.length=me+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let P=0,K=le.length;P<K;P++){let q=le[P],ue=Math.floor(q.start/4),ae=Math.ceil(q.count/4),ce=ue%b.width,Le=Math.floor(ue/b.width),Ye=ae,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,ce,Le,Ye,se,B,ie,b.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function oe(E,b,B){let ie=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=i.TEXTURE_3D);let j=Qe(E,b),le=b.source;t.bindTexture(ie,E.__webglTexture,i.TEXTURE0+B);let me=n.get(le);if(le.version!==me.__version||j===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let se=rt.getPrimaries(rt.workingColorSpace),ke=b.colorSpace===Kn?null:rt.getPrimaries(b.colorSpace),qe=b.colorSpace===Kn||se===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=v(b.image,!1,s.maxTextureSize);J=Fe(b,J);let he=r.convert(b.format,b.colorSpace),P=r.convert(b.type),K=A(b.internalFormat,he,P,b.normalized,b.colorSpace,b.isVideoTexture);Je(ie,b);let q,ue=b.mipmaps,ae=b.isVideoTexture!==!0,ce=me.__version===void 0||j===!0,Le=le.dataReady,Ye=w(b,J);if(b.isDepthTexture)K=x(b.format===Jn,b.type),ce&&(ae?t.texStorage2D(i.TEXTURE_2D,1,K,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,he,P,null));else if(b.isDataTexture)if(ue.length>0){ae&&ce&&t.texStorage2D(i.TEXTURE_2D,Ye,K,ue[0].width,ue[0].height);for(let se=0,ke=ue.length;se<ke;se++)q=ue[se],ae?Le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,q.width,q.height,he,P,q.data):t.texImage2D(i.TEXTURE_2D,se,K,q.width,q.height,0,he,P,q.data);b.generateMipmaps=!1}else ae?(ce&&t.texStorage2D(i.TEXTURE_2D,Ye,K,J.width,J.height),Le&&de(b,J,he,P)):t.texImage2D(i.TEXTURE_2D,0,K,J.width,J.height,0,he,P,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,K,ue[0].width,ue[0].height,J.depth);for(let se=0,ke=ue.length;se<ke;se++)if(q=ue[se],b.format!==Sn)if(he!==null)if(ae){if(Le)if(b.layerUpdates.size>0){let qe=Yc(q.width,q.height,b.format,b.type);for(let ve of b.layerUpdates){let ut=q.data.subarray(ve*qe/q.data.BYTES_PER_ELEMENT,(ve+1)*qe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ve,q.width,q.height,1,he,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,J.depth,he,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,K,q.width,q.height,J.depth,0,q.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,J.depth,he,P,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,K,q.width,q.height,J.depth,0,he,P,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ae&&ce&&t.texStorage2D(i.TEXTURE_2D,Ye,K,ue[0].width,ue[0].height);for(let se=0,ke=ue.length;se<ke;se++)q=ue[se],b.format!==Sn?he!==null?ae?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,q.width,q.height,he,q.data):t.compressedTexImage2D(i.TEXTURE_2D,se,K,q.width,q.height,0,q.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,q.width,q.height,he,P,q.data):t.texImage2D(i.TEXTURE_2D,se,K,q.width,q.height,0,he,P,q.data)}else if(b.isDataArrayTexture)if(ae){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,K,J.width,J.height,J.depth),Le)if(b.layerUpdates.size>0){let se=Yc(J.width,J.height,b.format,b.type);for(let ke of b.layerUpdates){let qe=J.data.subarray(ke*se/J.data.BYTES_PER_ELEMENT,(ke+1)*se/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,J.width,J.height,1,he,P,qe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,P,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,he,P,J.data);else if(b.isData3DTexture)ae?(ce&&t.texStorage3D(i.TEXTURE_3D,Ye,K,J.width,J.height,J.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,P,J.data)):t.texImage3D(i.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,he,P,J.data);else if(b.isFramebufferTexture){if(ce)if(ae)t.texStorage2D(i.TEXTURE_2D,Ye,K,J.width,J.height);else{let se=J.width,ke=J.height;for(let qe=0;qe<Ye;qe++)t.texImage2D(i.TEXTURE_2D,qe,K,se,ke,0,he,P,null),se>>=1,ke>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),J.parentNode!==se){se.appendChild(J),h.add(b),se.onpaint=ke=>{let qe=ke.changedElements;for(let ve of h)qe.includes(ve.image)&&(ve.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let qe=i.RGBA,ve=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qe,ve,ut,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ue.length>0){if(ae&&ce){let se=He(ue[0]);t.texStorage2D(i.TEXTURE_2D,Ye,K,se.width,se.height)}for(let se=0,ke=ue.length;se<ke;se++)q=ue[se],ae?Le&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,he,P,q):t.texImage2D(i.TEXTURE_2D,se,K,he,P,q);b.generateMipmaps=!1}else if(ae){if(ce){let se=He(J);t.texStorage2D(i.TEXTURE_2D,Ye,K,se.width,se.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,P,J)}else t.texImage2D(i.TEXTURE_2D,0,K,he,P,J);T(b)&&b.mipmapsAutoUpdate===!0&&M(ie),me.__version=le.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Se(E,b,B){if(b.image.length!==6)return;let ie=Qe(E,b),j=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let le=n.get(j);if(j.version!==le.__version||ie===!0){t.activeTexture(i.TEXTURE0+B);let me=rt.getPrimaries(rt.workingColorSpace),Z=b.colorSpace===Kn?null:rt.getPrimaries(b.colorSpace),J=b.colorSpace===Kn||me===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let he=b.isCompressedTexture||b.image[0].isCompressedTexture,P=b.image[0]&&b.image[0].isDataTexture,K=[];for(let ve=0;ve<6;ve++)!he&&!P?K[ve]=v(b.image[ve],!0,s.maxCubemapSize):K[ve]=P?b.image[ve].image:b.image[ve],K[ve]=Fe(b,K[ve]);let q=K[0],ue=r.convert(b.format,b.colorSpace),ae=r.convert(b.type),ce=A(b.internalFormat,ue,ae,b.normalized,b.colorSpace),Le=b.isVideoTexture!==!0,Ye=le.__version===void 0||ie===!0,se=j.dataReady,ke=w(b,q);Je(i.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(ce=x(b.format===Jn,b.type),Ye)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ce,q.width,q.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,q.width,q.height,0,ue,ae,null)}else if(he){Le&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,ce,q.width,q.height);for(let ve=0;ve<6;ve++){qe=K[ve].mipmaps;for(let ut=0;ut<qe.length;ut++){let Pt=qe[ut];b.format!==Sn?ue!==null?Le?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,0,0,Pt.width,Pt.height,ue,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,ce,Pt.width,Pt.height,0,Pt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,0,0,Pt.width,Pt.height,ue,ae,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,ce,Pt.width,Pt.height,0,ue,ae,Pt.data)}}}else{if(qe=b.mipmaps,Le&&Ye){qe.length>0&&ke++;let ve=He(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,ce,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(P){Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,K[ve].width,K[ve].height,ue,ae,K[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,K[ve].width,K[ve].height,0,ue,ae,K[ve].data);for(let ut=0;ut<qe.length;ut++){let ei=qe[ut].image[ve].image;Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,0,0,ei.width,ei.height,ue,ae,ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,ce,ei.width,ei.height,0,ue,ae,ei.data)}}else{Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ue,ae,K[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ce,ue,ae,K[ve]);for(let ut=0;ut<qe.length;ut++){let Pt=qe[ut];Le?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,0,0,ue,ae,Pt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,ce,ue,ae,Pt.image[ve])}}}T(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),le.__version=j.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function xe(E,b,B,ie,j,le){let me=r.convert(B.format,B.colorSpace),Z=r.convert(B.type),J=A(B.internalFormat,me,Z,B.normalized,B.colorSpace),he=n.get(b),P=n.get(B);if(P.__renderTarget=b,!he.__hasExternalTextures){let K=Math.max(1,b.width>>le),q=Math.max(1,b.height>>le);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,le,J,K,q,b.depth,0,me,Z,null):t.texImage2D(j,le,J,K,q,0,me,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),fe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,j,P.__webglTexture,0,mt(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,j,P.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(E,b,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let ie=b.depthTexture,j=ie&&ie.isDepthTexture?ie.type:null,le=x(b.stencilBuffer,j),me=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(b),le,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(b),le,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,le,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,E)}else{let ie=b.textures;for(let j=0;j<ie.length;j++){let le=ie[j],me=r.convert(le.format,le.colorSpace),Z=r.convert(le.type),J=A(le.internalFormat,me,Z,le.normalized,le.colorSpace);fe(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(b),J,b.width,b.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(E,b,B){let ie=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let le=ie?b.depthTexture.image[0]:b.depthTexture.image;(!j.__webglTexture||le.width!==b.width||le.height!==b.height)&&(le.width=b.width,le.height=b.height,b.depthTexture.needsUpdate=!0),ie?_e(b.depthTexture,0):be(b.depthTexture,0);let me=j.__webglTexture,Z=mt(b),J=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,he=b.depthTexture.format===Jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Xn)fe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,J,me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,he,J,me,0);else if(b.depthTexture.format===Jn)fe(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,J,me,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,he,J,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(E){let b=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ie=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",j)};ie.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=ie}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)Pe(b.__webglFramebuffer[ie],E,ie);else E.texture.mipmaps.length>0?Pe(b.__webglFramebuffer[0],E,0):Pe(b.__webglFramebuffer,E,0);else if(B){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=i.createRenderbuffer(),Xe(b.__webglDepthbuffer[ie],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Xe(b.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(E,b,B){let ie=n.get(E);b!==void 0&&xe(ie.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&et(E)}function ct(E){let b=E.texture,B=n.get(E),ie=n.get(b);E.addEventListener("dispose",F),U(E);let j=E.textures,le=E.isWebGLCubeRenderTarget===!0,me=j.length>1;if(me||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=b.version,a.memory.textures++),le){B.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){B.__webglFramebuffer[Z]=[];for(let J=0;J<b.mipmaps.length;J++)B.__webglFramebuffer[Z][J]=i.createFramebuffer()}else B.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)B.__webglFramebuffer[Z]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(me)for(let Z=0,J=j.length;Z<J;Z++){let he=n.get(j[Z]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&fe(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Z=0;Z<j.length;Z++){let J=j[Z];B.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Z]);let he=r.convert(J.format,J.colorSpace),P=r.convert(J.type),K=A(J.internalFormat,he,P,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),q=mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,B.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Xe(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Je(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)xe(B.__webglFramebuffer[Z][J],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else xe(B.__webglFramebuffer[Z],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Z=0,J=j.length;Z<J;Z++){let he=j[Z],P=n.get(he),K=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,P.__webglTexture),Je(K,he),xe(B.__webglFramebuffer,E,he,i.COLOR_ATTACHMENT0+Z,K,0),T(he)&&M(K)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ie.__webglTexture),Je(Z,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)xe(B.__webglFramebuffer[J],E,b,i.COLOR_ATTACHMENT0,Z,J);else xe(B.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,Z,0);T(b)?M(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&et(E)}function N(E){let b=E.textures;for(let B=0,ie=b.length;B<ie;B++){let j=b[B];if(T(j)&&j.mipmapsAutoUpdate===!0){let le=C(E),me=n.get(j).__webglTexture;t.bindTexture(le,me),M(le),t.unbindTexture()}}}let wt=[];function je(E){if(E.samples>0){if(fe(E)===!1){let b=E.textures,B=E.width,ie=E.height,j=i.COLOR_BUFFER_BIT,le=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(E),Z=b.length>1;if(Z)for(let he=0;he<b.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let he=0;he<b.length;he++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[he]);let P=n.get(b[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,B,ie,0,0,B,ie,j,i.NEAREST),l===!0&&(wt.length=0,wt.push(i.COLOR_ATTACHMENT0+he),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&wt.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let he=0;he<b.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,me.__webglColorRenderbuffer[he]);let P=n.get(b[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function fe(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function St(E){let b=a.render.frame;d.get(E)!==b&&(d.set(E,b),E.update())}function Fe(E,b){let B=E.colorSpace,ie=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==lr&&B!==Kn&&(rt.getTransfer(B)===ht?(ie!==Sn||j!==tn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",B)),b}function He(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Oe,this.resetTextureUnits=Q,this.getTextureUnits=te,this.setTextureUnits=Te,this.setTexture2D=be,this.setTexture2DArray=Ee,this.setTexture3D=Ne,this.setTextureCube=_e,this.rebindTextures=nt,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=fe,this.dispose=G}function Gb(i,e){function t(n,s=Kn){let r,a=rt.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===So)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lc)return i.BYTE;if(n===Dc)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===Mo)return i.INT;if(n===vn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===Uc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===Sn)return i.RGBA;if(n===Xn)return i.DEPTH_COMPONENT;if(n===Jn)return i.DEPTH_STENCIL;if(n===Oc)return i.RED;if(n===To)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Eo)return i.RG_INTEGER;if(n===Ao)return i.RGBA_INTEGER;if(n===Hr||n===Vr||n===Wr||n===$r)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Ro||n===Io||n===Po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Do||n===ko||n===No||n===Uo||n===Xr||n===Fo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Do)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===No)return r.COMPRESSED_R11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xr)return r.COMPRESSED_RG11_EAC;if(n===Fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oo||n===Bo||n===zo||n===Go||n===Ho||n===Vo||n===Wo||n===$o||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===Ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===Qo||n===el)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===nl||n===qr||n===il)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vb=`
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

}`,id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ln({vertexShader:Hb,fragmentShader:Vb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},sd=class extends Cn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new id,f={},v=t.getContextAttributes(),T=null,M=null,C=[],A=[],x=new re,w=null,U=null,R=new Bt;R.viewport=new vt;let L=new Bt;L.viewport=new vt;let F=[R,L],V=new bo,I=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let be=C[Y];return be===void 0&&(be=new xs,C[Y]=be),be.getTargetRaySpace()},this.getControllerGrip=function(Y){let be=C[Y];return be===void 0&&(be=new xs,C[Y]=be),be.getGripSpace()},this.getHand=function(Y){let be=C[Y];return be===void 0&&(be=new xs,C[Y]=be),be.getHandSpace()};function $(Y){let be=A.indexOf(Y.inputSource);if(be===-1)return;let Ee=C[be];Ee!==void 0&&(Ee.update(Y.inputSource,Y.frame,c||a),Ee.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<C.length;Y++){let be=A[Y];be!==null&&(A[Y]=null,C[Y].disconnect(be))}I=null,G=null,m.reset();for(let Y in f)delete f[Y];if(e.setRenderTarget(T),p=null,u=null,h=null,s=null,M=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),U!==null){let Y=U.camera;Y.fov=U.fov,Y.zoom=U.zoom,Y.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ne),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ne=null,_e=null;v.depth&&(_e=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=v.stencil?Jn:Xn,Ne=v.stencil?Vi:vn);let Ue={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Ue),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new cn(u.textureWidth,u.textureHeight,{format:Sn,type:tn,depthTexture:new Yn(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ee={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new cn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:tn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Y){for(let be=0;be<Y.removed.length;be++){let Ee=Y.removed[be],Ne=A.indexOf(Ee);Ne>=0&&(A[Ne]=null,C[Ne].disconnect(Ee))}for(let be=0;be<Y.added.length;be++){let Ee=Y.added[be],Ne=A.indexOf(Ee);if(Ne===-1){for(let Ue=0;Ue<C.length;Ue++)if(Ue>=A.length){A.push(Ee),Ne=Ue;break}else if(A[Ue]===null){A[Ue]=Ee,Ne=Ue;break}if(Ne===-1)break}let _e=C[Ne];_e&&_e.connect(Ee)}}function X(Y,be){be===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(be.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let be=Y.near,Ee=Y.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),V.near=L.near=R.near=be,V.far=L.far=R.far=Ee,(I!==V.near||G!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),I=V.near,G=V.far),V.layers.mask=Y.layers.mask|6,R.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;let Ne=Y.parent,_e=V.cameras;X(V,Ne);for(let Ue=0;Ue<_e.length;Ue++)X(_e[Ue],Ne);V.projectionMatrix.copy(R.projectionMatrix),V.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&Y.isPerspectiveCamera&&(U={camera:Y,fov:Y.fov,zoom:Y.zoom}),Q(Y,V,Ne)};function Q(Y,be,Ee){Ee===null?Y.matrix.copy(be.matrixWorld):(Y.matrix.copy(Ee.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(be.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(be.projectionMatrix),Y.projectionMatrixInverse.copy(be.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ur*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(Y){return f[Y]};let te=null;function Te(Y,be){if(d=be.getViewerPose(c||a),g=be,d!==null){let Ee=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ne=!1;Ee.length!==V.cameras.length&&(V.cameras.length=0,Ne=!0);for(let Be=0;Be<Ee.length;Be++){let Je=Ee[Be],Qe=null;if(p!==null)Qe=p.getViewport(Je);else{let de=h.getViewSubImage(u,Je);Qe=de.viewport,Be===0&&(e.setRenderTargetTextures(M,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(M))}let ee=F[Be];ee===void 0&&(ee=new Bt,ee.layers.enable(Be),ee.viewport=new vt,F[Be]=ee),ee.matrix.fromArray(Je.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Je.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Qe.x,Qe.y,Qe.width,Qe.height),Be===0&&(V.matrix.copy(ee.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ne===!0&&V.cameras.push(ee)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Be=h.getDepthInformation(Ee[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Be=0;Be<Ee.length;Be++){let Je=Ee[Be].camera;if(Je){let Qe=f[Je];Qe||(Qe=new wr,f[Je]=Qe);let ee=h.getCameraImage(Je);Qe.sourceTexture=ee}}}}for(let Ee=0;Ee<C.length;Ee++){let Ne=A[Ee],_e=C[Ee];Ne!==null&&_e!==void 0&&_e.update(Ne,be,c||a)}te&&te(Y,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),g=null}let Oe=new Lu;Oe.setAnimationLoop(Te),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}},Wb=new ft,Hu=new Ve;Hu.set(-1,0,0,0,1,0,0,0,1);function $b(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,$c(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,v,T,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,v,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Qt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Qt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let v=e.get(f),T=v.envMap,M=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hu),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Qt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xb(i,e,t,n){let s={},r={};function a(v,T){let M=T.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,T){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let C=T.program;n.updateUBOMapping(v,C);let A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let T=i.createBuffer(),M=v.__size,C=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,C=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,x=M.length;A<x;A++){let w=M[A];if(Array.isArray(w))for(let U=0,R=w.length;U<R;U++)d(w[U],A,U,C);else d(w,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,T,M,C){if(u(v,T,M,C)===!0){let A=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let U=0;U<x.length;U++){let R=x[U],L=_(R,!0);h(R,v.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function h(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function u(v,T,M,C){let A=v.value,x=T+"_"+M;if(Array.isArray(A)){C[x]===void 0&&(C[x]=[]);let w=C[x],U=!1;for(let R=0;R<A.length;R++)p(A[R],w,R)===!0&&(U=!0);return U}return p(A,C,x)}function p(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let C=T[M];if(typeof v=="number"||typeof v=="boolean"){if(C!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(C.equals(v)===!1)return C.copy(v),!0}}return!1}function g(v){let T=v.uniforms,M=0,C=16;for(let x=0,w=T.length;x<w;x++){let U=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,L=U.length;R<L;R++){let F=U[R],V=Array.isArray(F.value)?F.value:[F.value],I=Array.isArray(T[x])||Array.isArray(F.value),G=M;for(let H=0,ne=V.length;H<ne;H++){let X=V[H],Q=_(X,I),te=M%C,Te=te%Q.boundary,Oe=te+Te;M+=Te,Oe!==0&&C-Oe<Q.storage&&(M+=C-Oe),H===0&&(G=M),M+=Q.storage}let $=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new $((M-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let A=M%C;return A>0&&(M+=C-A),v.__size=M,v.__cache={},this}function _(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Nn=null;function Yb(){return Nn===null&&(Nn=new Za(qb,16,16,gi,Mn),Nn.name="DFG_LUT",Nn.minFilter=Kt,Nn.magFilter=Kt,Nn.wrapS=An,Nn.wrapT=An,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}var cl=class{constructor(e={}){let{canvas:t=Zh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=tn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=p,m=new Set([Ao,Eo,To]),f=new Set([tn,vn,Ps,Vi,So,wo]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},C=null,A=null,x=[],w=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,F=null,V=null,I=null,G=null;this._outputColorSpace=Wt;let $=0,H=0,ne=null,X=-1,Q=null,te=new vt,Te=new vt,Oe=null,Y=new $e(0),be=0,Ee=t.width,Ne=t.height,_e=1,Ue=null,bt=null,Be=new vt(0,0,Ee,Ne),Je=new vt(0,0,Ee,Ne),Qe=!1,ee=new li,de=new Ja,oe=!1,Se=!1,xe=new ft,Xe=new D,Pe=new vt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ct(){return ne===null?_e:1}let N=n;function wt(y,k){return t.getContext(y,k)}let je,mt,fe,St,Fe,He,E,b,B,ie,j,le,me,Z,J,he,P,K,q,ue,ae,ce,Le;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){let k="webgl2";if(N=wt(k,y),N===null)throw wt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(y){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),ze("WebGLRenderer: "+y.message),y}function Ye(){je=new rx(N),je.init(),ae=new Gb(N,je),mt=new Yg(N,je,e,ae),fe=new Bb(N,je),mt.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),V=N.createFramebuffer(),I=N.createFramebuffer(),G=N.createFramebuffer(),St=new lx(N),Fe=new Tb,He=new zb(N,je,fe,Fe,mt,ae,St),E=new sx(R),b=new dm(N),ce=new Xg(N,b),B=new ax(N,b,St,ce),ie=new dx(N,B,b,ce,St),K=new cx(N,mt,He),J=new Zg(Fe),j=new wb(R,E,je,mt,ce,J),le=new $b(R,Fe),me=new Ab,Z=new Db(je),P=new $g(R,E,fe,ie,g,l),he=new Ob(R,ie,mt),Le=new Xb(N,St,mt,fe),q=new qg(N,je,St),ue=new ox(N,je,St),St.programs=j.programs,R.capabilities=mt,R.extensions=je,R.properties=Fe,R.renderLists=me,R.shadowMap=he,R.state=fe,R.info=St}_!==tn&&(U=new ux(_,t.width,t.height,o,s,r));let se=new sd(R,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=je.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=je.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(y){y!==void 0&&(_e=y,this.setSize(Ee,Ne,!1))},this.getSize=function(y){return y.set(Ee,Ne)},this.setSize=function(y,k,W=!0){if(se.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=y,Ne=k,t.width=Math.floor(y*_e),t.height=Math.floor(k*_e),W===!0&&(t.style.width=y+"px",t.style.height=k+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(Ee*_e,Ne*_e).floor()},this.setDrawingBufferSize=function(y,k,W){Ee=y,Ne=k,_e=W,t.width=Math.floor(y*W),t.height=Math.floor(k*W),this.setViewport(0,0,y,k)},this.setEffects=function(y){if(_===tn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let k=0;k<y.length;k++)if(y[k].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(te)},this.getViewport=function(y){return y.copy(Be)},this.setViewport=function(y,k,W,O){y.isVector4?Be.set(y.x,y.y,y.z,y.w):Be.set(y,k,W,O),fe.viewport(te.copy(Be).multiplyScalar(ct()).round())},this.getScissor=function(y){return y.copy(Je)},this.setScissor=function(y,k,W,O){y.isVector4?Je.set(y.x,y.y,y.z,y.w):Je.set(y,k,W,O),fe.scissor(Te.copy(Je).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(y){fe.setScissorTest(Qe=y)},this.setOpaqueSort=function(y){Ue=y},this.setTransparentSort=function(y){bt=y},this.getClearColor=function(y){return y.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,W=!0){let O=0;if(y){let z=!1;if(ne!==null){let ge=ne.texture.format;z=m.has(ge)}if(z){let ge=ne.texture.type,Ae=f.has(ge),pe=P.getClearColor(),Me=P.getClearAlpha(),Ie=pe.r,We=pe.g,it=pe.b;Ae?(v[0]=Ie,v[1]=We,v[2]=it,v[3]=Me,N.clearBufferuiv(N.COLOR,0,v)):(T[0]=Ie,T[1]=We,T[2]=it,T[3]=Me,N.clearBufferiv(N.COLOR,0,T))}else O|=N.COLOR_BUFFER_BIT}k&&(O|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(O|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&N.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),F=y},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),P.dispose(),me.dispose(),Z.dispose(),He.dispose(),Fe.dispose(),E.dispose(),ie.dispose(),B.dispose(),ce.dispose(),Le.dispose(),j.dispose(),se.dispose(),se.removeEventListener("sessionstart",Td),se.removeEventListener("sessionend",Ed),Si.stop()};function ke(y){y.preventDefault(),hr("WebGLRenderer: Context Lost."),L=!0}function qe(){hr("WebGLRenderer: Context Restored."),L=!1;let y=St.autoReset,k=he.enabled,W=he.autoUpdate,O=he.needsUpdate,z=he.type;Ye(),St.autoReset=y,he.enabled=k,he.autoUpdate=W,he.needsUpdate=O,he.type=z}function ve(y){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ut(y){let k=y.target;k.removeEventListener("dispose",ut),Pt(k)}function Pt(y){ei(y),Fe.remove(y)}function ei(y){let k=Fe.get(y).programs;k!==void 0&&(k.forEach(function(W){j.releaseProgram(W)}),y.isShaderMaterial&&j.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,W,O,z,ge){k===null&&(k=et);let Ae=z.isMesh&&z.matrixWorld.determinantAffine()<0,pe=jp(y,k,W,O,z);fe.setMaterial(O,Ae);let Me=W.index,Ie=1;if(O.wireframe===!0){if(Me=B.getWireframeAttribute(W),Me===void 0)return;Ie=2}let We=W.drawRange,it=W.attributes.position,Ce=We.start*Ie,st=(We.start+We.count)*Ie;ge!==null&&(Ce=Math.max(Ce,ge.start*Ie),st=Math.min(st,(ge.start+ge.count)*Ie)),Me!==null?(Ce=Math.max(Ce,0),st=Math.min(st,Me.count)):it!=null&&(Ce=Math.max(Ce,0),st=Math.min(st,it.count));let Tt=st-Ce;if(Tt<0||Tt===1/0)return;ce.setup(z,O,pe,W,Me);let xt,gt=q;if(Me!==null&&(xt=b.get(Me),gt=ue,gt.setIndex(xt)),z.isMesh)O.wireframe===!0?(fe.setLineWidth(O.wireframeLinewidth*ct()),gt.setMode(N.LINES)):gt.setMode(N.TRIANGLES);else if(z.isLine){let zt=O.linewidth;zt===void 0&&(zt=1),fe.setLineWidth(zt*ct()),z.isLineSegments?gt.setMode(N.LINES):z.isLineLoop?gt.setMode(N.LINE_LOOP):gt.setMode(N.LINE_STRIP)}else z.isPoints?gt.setMode(N.POINTS):z.isSprite&&gt.setMode(N.TRIANGLES);if(z.isBatchedMesh)if(je.get("WEBGL_multi_draw"))gt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let zt=z._multiDrawStarts,Re=z._multiDrawCounts,Yt=z._multiDrawCount,dt=Me?b.get(Me).bytesPerElement:1,wi=Fe.get(O).currentProgram.getUniforms();for(let Gt=0;Gt<Yt;Gt++)wi.setValue(N,"_gl_DrawID",Gt),gt.render(zt[Gt]/dt,Re[Gt])}else if(z.isInstancedMesh)gt.renderInstances(Ce,Tt,z.count);else if(W.isInstancedBufferGeometry){let zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Re=Math.min(W.instanceCount,zt);gt.renderInstances(Ce,Tt,Re)}else gt.render(Ce,Tt)};function wd(y,k,W,O){F!==null&&y.isNodeMaterial&&F.setObject(O,y),oe===!0&&J.setState(y,W,!1),y.transparent===!0&&y.side===Dn&&y.forceSinglePass===!1?(y.side=Qt,y.needsUpdate=!0,Zs(y,k,O),y.side=mi,y.needsUpdate=!0,Zs(y,k,O),y.side=Dn):Zs(y,k,O)}this.compile=function(y,k,W=null){W===null&&(W=y),F!==null&&F.renderStart(y,k,W),A=Z.get(W),A.init(k),w.push(A),W.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),y!==W&&y.traverseVisible(function(z){z.isLight&&z.layers.test(k.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),Se=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Se),oe===!0&&J.setGlobalState(this.clippingPlanes,k),F!==null&&he.render(A.state.shadowsArray,W,k);let O=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ge=z.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){let pe=ge[Ae];wd(pe,W,k,z),O.add(pe)}else wd(ge,W,k,z),O.add(ge)}),A=w.pop(),F!==null&&F.renderEnd(),O},this.compileAsync=function(y,k,W=null){let O=this.compile(y,k,W);return new Promise(z=>{function ge(){if(O.forEach(function(Ae){let Me=Fe.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&O.delete(Ae)}),O.size===0){z(y);return}setTimeout(ge,10)}je.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Il=null;function Jp(y){Il&&Il(y)}function Td(){Si.stop()}function Ed(){Si.start()}let Si=new Lu;Si.setAnimationLoop(Jp),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(y){Il=y,se.setAnimationLoop(y),y===null?Si.stop():Si.start()},se.addEventListener("sessionstart",Td),se.addEventListener("sessionend",Ed),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(y,k);let W=se.enabled===!0&&se.isPresenting===!0,O=U!==null&&(ne===null||W)&&U.begin(R,ne);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(k),k=se.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,k,ne),A=Z.get(y,w.length),A.init(k),A.state.textureUnits=He.getTextureUnits(),w.push(A),xe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?de.setFromArrayCamera(k):ee.setFromProjectionMatrix(xe,pn,k.reversedDepth),Se=this.localClippingEnabled,oe=J.init(this.clippingPlanes,Se),C=me.get(y,x.length),C.init(),x.push(C),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();Ae!==null&&Pl(Ae,k,-1/0,R.sortObjects)}Pl(y,k,0,R.sortObjects),C.finish(),F!==null&&F.updateLights(A.state.lightsArray),R.sortObjects===!0&&C.sort(Ue,bt),nt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,nt&&P.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),oe===!0&&J.beginShadows();let z=A.state.shadowsArray;if(he.render(z,y,k),oe===!0&&J.endShadows(),(O&&U.hasRenderPass())===!1){let Ae=C.opaque,pe=C.transmissive;if(A.setupLights(),k.isArrayCamera){let Me=k.cameras;if(pe.length>0)for(let Ie=0,We=Me.length;Ie<We;Ie++){let it=Me[Ie];Cd(Ae,pe,y,it)}nt&&P.render(y);for(let Ie=0,We=Me.length;Ie<We;Ie++){let it=Me[Ie];Ad(C,y,it,it.viewport)}}else pe.length>0&&Cd(Ae,pe,y,k),nt&&P.render(y),Ad(C,y,k)}ne!==null&&H===0&&(He.updateMultisampleRenderTarget(ne),He.updateRenderTargetMipmap(ne)),O&&U.end(R),y.isScene===!0&&y.onAfterRender(R,y,k),ce.resetDefaultState(),X=-1,Q=null,w.pop(),w.length>0?(A=w[w.length-1],He.setTextureUnits(A.state.textureUnits),oe===!0&&J.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,F!==null&&F.renderEnd()};function Pl(y,k,W,O){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){let Ae=k.isArrayCamera?de:ee;if(!y.frustumCulled||y.intersectsFrustum(Ae)){O&&Pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(xe);let pe=ie.update(y),Me=y.material;Me.visible&&C.push(y,pe,Me,W,Pe.z,null,k)}}else if(y.isMesh||y.isLine||y.isPoints){let Ae=k.isArrayCamera?de:ee;if(!y.frustumCulled||y.intersectsFrustum(Ae)){let pe=ie.update(y),Me=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pe.copy(y.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Pe.copy(pe.boundingSphere.center)),Pe.applyMatrix4(y.matrixWorld).applyMatrix4(xe)),Array.isArray(Me)){let Ie=pe.groups;for(let We=0,it=Ie.length;We<it;We++){let Ce=Ie[We],st=Me[Ce.materialIndex];st&&st.visible&&C.push(y,pe,st,W,Pe.z,Ce,k)}}else Me.visible&&C.push(y,pe,Me,W,Pe.z,null,k)}}}let ge=y.children;for(let Ae=0,pe=ge.length;Ae<pe;Ae++)Pl(ge[Ae],k,W,O)}function Ad(y,k,W,O){let{opaque:z,transmissive:ge,transparent:Ae}=y;A.setupLightsView(W),oe===!0&&J.setGlobalState(R.clippingPlanes,W),O&&fe.viewport(te.copy(O)),z.length>0&&sa(z,k,W),ge.length>0&&sa(ge,k,W),Ae.length>0&&sa(Ae,k,W),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Cd(y,k,W,O){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[O.id]===void 0){let Ce=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[O.id]=new cn(1,1,{generateMipmaps:!0,type:Ce?Mn:tn,minFilter:Zn,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let ge=A.state.transmissionRenderTarget[O.id],Ae=O.viewport||te;ge.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let pe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(Y),be=R.getClearAlpha(),be<1&&R.setClearColor(16777215,.5),R.clear(),nt&&P.render(W);let We=R.toneMapping;R.toneMapping=kn;let it=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),A.setupLightsView(O),oe===!0&&J.setGlobalState(R.clippingPlanes,O),sa(y,W,O),He.updateMultisampleRenderTarget(ge),He.updateRenderTargetMipmap(ge),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let st=0,Tt=k.length;st<Tt;st++){let xt=k[st],{object:gt,geometry:zt,material:Re,group:Yt}=xt;if(Re.side===Dn&&gt.layers.test(O.layers)){let dt=Re.side;Re.side=Qt,Re.needsUpdate=!0,Rd(gt,W,O,zt,Re,Yt),Re.side=dt,Re.needsUpdate=!0,Ce=!0}}Ce===!0&&(He.updateMultisampleRenderTarget(ge),He.updateRenderTargetMipmap(ge))}R.setRenderTarget(pe,Me,Ie),R.setClearColor(Y,be),it!==void 0&&(O.viewport=it),R.toneMapping=We}function sa(y,k,W){let O=k.isScene===!0?k.overrideMaterial:null;for(let z=0,ge=y.length;z<ge;z++){let Ae=y[z],{object:pe,geometry:Me,group:Ie}=Ae,We=Ae.material;We.allowOverride===!0&&O!==null&&(We=O),pe.layers.test(W.layers)&&Rd(pe,k,W,Me,We,Ie)}}function Rd(y,k,W,O,z,ge){F!==null&&z.isNodeMaterial&&F.setObject(y,z),y.onBeforeRender(R,k,W,O,z,ge),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(R,k,W,O,y,ge),z.transparent===!0&&z.side===Dn&&z.forceSinglePass===!1?(z.side=Qt,z.needsUpdate=!0,R.renderBufferDirect(W,k,O,z,y,ge),z.side=mi,z.needsUpdate=!0,R.renderBufferDirect(W,k,O,z,y,ge),z.side=Dn):R.renderBufferDirect(W,k,O,z,y,ge),y.onAfterRender(R,k,W,O,z,ge)}function Id(y){let k=0;for(let W of y)W.texture!==null&&k++;return k}function Zs(y,k,W){k.isScene!==!0&&(k=et);let O=Fe.get(y),z=A.state.lights,ge=A.state.shadowsArray,Ae=z.state.version,pe=j.getParameters(y,z.state,ge,k,W,A.state.lightProbeGridArray),Me=j.getProgramCacheKey(pe),Ie=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,O.fog=k.fog;let We=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=E.get(y.envMap||O.environment,We),O.envMapRotation=O.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,Ie===void 0&&(y.addEventListener("dispose",ut),Ie=new Map,O.programs=Ie,O.programVariants=new Map);let it=Ie.get(Me);if(it!==void 0){if(O.currentProgram===it&&O.lightsStateVersion===Ae)return Ld(y,pe),it}else pe.uniforms=j.getUniforms(y),F!==null&&y.isNodeMaterial&&F.build(y,W,pe),y.onBeforeCompile(pe,R),it=j.acquireProgram(pe,Me),Ie.set(Me,it),O.uniforms=pe.uniforms;let Ce=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ce.clippingPlanes=J.uniform),Ld(y,pe),O.needsLights=ef(y),O.lightsStateVersion=Ae,O.needsLights&&(Ce.ambientLightColor.value=z.state.ambient,Ce.lightProbe.value=z.state.probe,Ce.sunLights.value=z.state.sun,Ce.sunLightShadows.value=z.state.sunShadow,Ce.directionalLights.value=z.state.directional,Ce.directionalLightShadows.value=z.state.directionalShadow,Ce.spotLights.value=z.state.spot,Ce.spotLightShadows.value=z.state.spotShadow,Ce.rectAreaLights.value=z.state.rectArea,Ce.ltc_1.value=z.state.rectAreaLTC1,Ce.ltc_2.value=z.state.rectAreaLTC2,Ce.pointLights.value=z.state.point,Ce.pointLightShadows.value=z.state.pointShadow,Ce.hemisphereLights.value=z.state.hemi,Ce.sunShadowMatrix.value=z.state.sunShadowMatrix,Ce.sunShadowCascade.value=z.state.sunShadowCascade,Ce.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ce.spotLightMatrix.value=z.state.spotLightMatrix,Ce.spotLightMap.value=z.state.spotLightMap,Ce.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Id(A.state.lightProbeGridArray),O.currentProgram=it,O.uniformsList=null,it}function Kp(y,k,W,O,z){let ge=Fe.get(y),Ae=ge.currentProgram.id+","+O+","+z,pe=ge.programVariants.get(Ae);return pe===void 0?(pe=Zs(y,k,W),ge.programVariants.set(Ae,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=O,ge.toneMapping=z),pe}function Pd(y){if(y.uniformsList===null){let k=y.currentProgram.getUniforms();y.uniformsList=Ls.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Ld(y,k){let W=Fe.get(y);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function jp(y,k,W,O,z){k.isScene!==!0&&(k=et),He.resetTextureUnits();let ge=k.fog,Ae=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?k.environment:null,pe=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:rt.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ie=E.get(O.envMap||Ae,Me),We=O.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,it=!!W.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ce=!!W.morphAttributes.position,st=!!W.morphAttributes.normal,Tt=!!W.morphAttributes.color,xt=kn;O.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(xt=R.toneMapping);let gt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,zt=gt!==void 0?gt.length:0,Re=Fe.get(O),Yt=A.state.lights;if(oe===!0&&(Se===!0||y!==Q)){let yt=y===Q&&O.id===X;J.setState(O,y,yt)}let dt=!1,wi=!1;O.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Yt.state.version||z.isBatchedMesh&&Re.batching===!1||!z.isBatchedMesh&&Re.batching===!0||z.isBatchedMesh&&Re.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Re.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Re.instancing===!1||!z.isInstancedMesh&&Re.instancing===!0||z.isSkinnedMesh&&Re.skinning===!1||!z.isSkinnedMesh&&Re.skinning===!0||z.isInstancedMesh&&Re.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Re.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Re.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Re.instancingMorph===!1&&z.morphTexture!==null||Re.envMap!==Ie||O.fog===!0&&Re.fog!==ge||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==J.numPlanes||Re.numIntersection!==J.numIntersection)||Re.vertexAlphas!==We||Re.vertexTangents!==it||Re.morphTargets!==Ce||Re.morphNormals!==st||Re.morphColors!==Tt||Re.morphTargetsCount!==zt||Re.numLightProbeGrids!==Id(A.state.lightProbeGridArray)?dt=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==xt)&&(wi=!0):(dt=!0,Re.__version=O.version);let Gt=Re.currentProgram;(dt===!0||wi===!0)&&(Gt=wi===!0?Kp(O,k,z,pe,xt):Zs(O,k,z),F&&O.isNodeMaterial&&F.onUpdateProgram(O,Gt,Re));let ra=!1,ti=!1,Ti=!1,lt=Gt.getUniforms(),Ot=Re.uniforms;if(fe.useProgram(Gt.program)&&(ra=!0,ti=!0,Ti=!0),O.id!==X&&(X=O.id,ti=!0),ra||Q!==y){fe.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),lt.setValue(N,"projectionMatrix",y.projectionMatrix),lt.setValue(N,"viewMatrix",y.matrixWorldInverse);let Lt=lt.map.cameraPosition;Lt!==void 0&&Lt.setValue(N,Xe.setFromMatrixPosition(y.matrixWorld)),mt.logarithmicDepthBuffer&&lt.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&lt.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),Q!==y&&(Q=y,ti=!0,Ti=!0)}if(Re.needsLights&&(Yt.state.sunShadowMap.length>0&&lt.setValue(N,"sunShadowMap",Yt.state.sunShadowMap,He),Yt.state.directionalShadowMap.length>0&&lt.setValue(N,"directionalShadowMap",Yt.state.directionalShadowMap,He),Yt.state.spotShadowMap.length>0&&lt.setValue(N,"spotShadowMap",Yt.state.spotShadowMap,He),Yt.state.pointShadowMap.length>0&&lt.setValue(N,"pointShadowMap",Yt.state.pointShadowMap,He)),z.isSkinnedMesh){lt.setOptional(N,z,"bindMatrix"),lt.setOptional(N,z,"bindMatrixInverse");let yt=z.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),lt.setValue(N,"boneTexture",yt.boneTexture,He))}z.isBatchedMesh&&(lt.setOptional(N,z,"batchingTexture"),lt.setValue(N,"batchingTexture",z._matricesTexture,He),lt.setOptional(N,z,"batchingIdTexture"),lt.setValue(N,"batchingIdTexture",z._indirectTexture,He),lt.setOptional(N,z,"batchingColorTexture"),z._colorsTexture!==null&&lt.setValue(N,"batchingColorTexture",z._colorsTexture,He));let mn=W.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&K.update(z,W,Gt),(ti||Re.receiveShadow!==z.receiveShadow)&&(Re.receiveShadow=z.receiveShadow,lt.setValue(N,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&k.environment!==null&&(Ot.envMapIntensity.value=k.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=Yb()),ti){if(lt.setValue(N,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Qp(Ot,Ti),ge&&O.fog===!0&&le.refreshFogUniforms(Ot,ge),le.refreshMaterialUniforms(Ot,O,_e,Ne,A.state.transmissionRenderTarget[y.id]),Re.needsLights&&Re.numLightProbeGrids>0){let yt=M,Lt=0;for(let On of A.state.lightProbeGridArray)On.texture!==null&&(yt.textures[Lt]=On.texture,yt.min[Lt]=On.boundingBox.min,yt.max[Lt]=On.boundingBox.max,yt.resolution[Lt]=On.resolution,Lt++);for(let On in yt)yt[On].length=Lt;Ot.probesSH.value=yt.textures,Ot.probesMin.value=yt.min,Ot.probesMax.value=yt.max,Ot.probesResolution.value=yt.resolution}Ls.upload(N,Pd(Re),Ot,He)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ls.upload(N,Pd(Re),Ot,He),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&lt.setValue(N,"center",z.center),lt.setValue(N,"modelViewMatrix",z.modelViewMatrix),lt.setValue(N,"normalMatrix",z.normalMatrix),lt.setValue(N,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let yt=O.uniformsGroups;for(let Lt=0,On=yt.length;Lt<On;Lt++){let kd=yt[Lt];Le.update(kd,Gt),Le.bind(kd,Gt)}}return Gt}function Qp(y,k){y.ambientLightColor.needsUpdate=k,y.lightProbe.needsUpdate=k,y.sunLights.needsUpdate=k,y.sunLightShadows.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function ef(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(y,k,W){let O=Fe.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Fe.get(y.texture).__webglTexture=k,Fe.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:W,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){let W=Fe.get(y);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(y,k=0,W=0){ne=y,$=k,H=W;let O=null,z=!1,ge=!1;if(y){let pe=Fe.get(y);if(pe.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(N.FRAMEBUFFER,pe.__webglFramebuffer),te.copy(y.viewport),Te.copy(y.scissor),Oe=y.scissorTest,fe.viewport(te),fe.scissor(Te),fe.setScissorTest(Oe),X=-1;return}else if(pe.__webglFramebuffer===void 0)He.setupRenderTarget(y);else if(pe.__hasExternalTextures)He.rebindTextures(y,Fe.get(y.texture).__webglTexture,Fe.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let We=y.depthTexture;if(pe.__boundDepthTexture!==We){if(We!==null&&Fe.has(We)&&(y.width!==We.image.width||y.height!==We.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(y)}}let Me=y.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);let Ie=Fe.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[k])?O=Ie[k][W]:O=Ie[k],z=!0):y.samples>0&&He.useMultisampledRTT(y)===!1?O=Fe.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?O=Ie[W]:O=Ie,te.copy(y.viewport),Te.copy(y.scissor),Oe=y.scissorTest}else te.copy(Be).multiplyScalar(_e).floor(),Te.copy(Je).multiplyScalar(_e).floor(),Oe=Qe;if(W!==0&&(O=V),fe.bindFramebuffer(N.FRAMEBUFFER,O)&&fe.drawBuffers(y,O),fe.viewport(te),fe.scissor(Te),fe.setScissorTest(Oe),z){let pe=Fe.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,pe.__webglTexture,W)}else if(ge){let pe=k;for(let Me=0;Me<y.textures.length;Me++){let Ie=Fe.get(y.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Ie.__webglTexture,W,pe)}}else if(y!==null&&W!==0){let pe=Fe.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,pe.__webglTexture,W)}X=-1};function Dd(y){let k=Fe.get(y);return(k.__readFormat!==y.format||k.__readType!==y.type)&&(k.__readFormat=y.format,k.__readType=y.type,k.__formatReadable=mt.textureFormatReadable(y.format),k.__typeReadable=mt.textureTypeReadable(y.type)),k}this.readRenderTargetPixels=function(y,k,W,O,z,ge,Ae,pe=0){if(!(y&&y.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me){fe.bindFramebuffer(N.FRAMEBUFFER,Me);try{let Ie=y.textures[pe],We=Ie.format,it=Ie.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Ce=Dd(Ie);if(Ce.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-O&&W>=0&&W<=y.height-z&&N.readPixels(k,W,O,z,ae.convert(We),ae.convert(it),ge)}finally{let Ie=ne!==null?Fe.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(y,k,W,O,z,ge,Ae,pe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Fe.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me)if(k>=0&&k<=y.width-O&&W>=0&&W<=y.height-z){fe.bindFramebuffer(N.FRAMEBUFFER,Me);let Ie=y.textures[pe],We=Ie.format,it=Ie.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+pe);let Ce=Dd(Ie);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),N.readPixels(k,W,O,z,ae.convert(We),ae.convert(it),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Tt=ne!==null?Fe.get(ne).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Tt);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kh(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,st),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(st),N.deleteSync(xt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,W=0){let O=Math.pow(2,-W),z=Math.floor(y.image.width*O),ge=Math.floor(y.image.height*O),Ae=k!==null?k.x:0,pe=k!==null?k.y:0;He.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Ae,pe,z,ge),fe.unbindTexture()},this.copyTextureToTexture=function(y,k,W=null,O=null,z=0,ge=0){let Ae,pe,Me,Ie,We,it,Ce,st,Tt,xt=y.isCompressedTexture?y.mipmaps[ge]:y.image;if(W!==null)Ae=W.max.x-W.min.x,pe=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Ie=W.min.x,We=W.min.y,it=W.isBox3?W.min.z:0;else{let lt=Math.pow(2,-z);Ae=Math.floor(xt.width*lt),pe=Math.floor(xt.height*lt),y.isDataArrayTexture?Me=xt.depth:y.isData3DTexture?Me=Math.floor(xt.depth*lt):Me=1,Ie=0,We=0,it=0}O!==null?(Ce=O.x,st=O.y,Tt=O.z):(Ce=0,st=0,Tt=0);let gt=ae.convert(k.format),zt=ae.convert(k.type),Re;k.isData3DTexture?(He.setTexture3D(k,0),Re=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(He.setTexture2DArray(k,0),Re=N.TEXTURE_2D_ARRAY):(He.setTexture2D(k,0),Re=N.TEXTURE_2D),fe.activeTexture(N.TEXTURE0),fe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),fe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),fe.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Yt=fe.getParameter(N.UNPACK_ROW_LENGTH),dt=fe.getParameter(N.UNPACK_IMAGE_HEIGHT),wi=fe.getParameter(N.UNPACK_SKIP_PIXELS),Gt=fe.getParameter(N.UNPACK_SKIP_ROWS),ra=fe.getParameter(N.UNPACK_SKIP_IMAGES);fe.pixelStorei(N.UNPACK_ROW_LENGTH,xt.width),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt.height),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,Ie),fe.pixelStorei(N.UNPACK_SKIP_ROWS,We),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,it);let ti=y.isDataArrayTexture||y.isData3DTexture,Ti=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){let lt=Fe.get(y),Ot=Fe.get(k),mn=Fe.get(lt.__renderTarget),yt=Fe.get(Ot.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,mn.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Lt=0;Lt<Me;Lt++)ti&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(y).__webglTexture,z,it+Lt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.get(k).__webglTexture,ge,Tt+Lt)),N.blitFramebuffer(Ie,We,Ie+Ae,We+pe,Ce,st,Ce+Ae,st+pe,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||Fe.has(y)){let lt=Fe.get(y),Ot=Fe.get(k);fe.bindFramebuffer(N.READ_FRAMEBUFFER,I),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let mn=0;mn<Me;mn++)ti?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,lt.__webglTexture,z,it+mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,lt.__webglTexture,z),Ti?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ot.__webglTexture,ge,Tt+mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ot.__webglTexture,ge),z!==0?N.blitFramebuffer(Ie,We,Ie+Ae,We+pe,Ce,st,Ce+Ae,st+pe,N.COLOR_BUFFER_BIT,N.NEAREST):Ti?N.copyTexSubImage3D(Re,ge,Ce,st,Tt+mn,Ie,We,Ae,pe):N.copyTexSubImage2D(Re,ge,Ce,st,Ie,We,Ae,pe);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ti?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Re,ge,Ce,st,Tt,Ae,pe,Me,gt,zt,xt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Re,ge,Ce,st,Tt,Ae,pe,Me,gt,xt.data):N.texSubImage3D(Re,ge,Ce,st,Tt,Ae,pe,Me,gt,zt,xt):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,Ce,st,Ae,pe,gt,zt,xt.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,Ce,st,xt.width,xt.height,gt,xt.data):N.texSubImage2D(N.TEXTURE_2D,ge,Ce,st,Ae,pe,gt,zt,xt);fe.pixelStorei(N.UNPACK_ROW_LENGTH,Yt),fe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt),fe.pixelStorei(N.UNPACK_SKIP_PIXELS,wi),fe.pixelStorei(N.UNPACK_SKIP_ROWS,Gt),fe.pixelStorei(N.UNPACK_SKIP_IMAGES,ra),ge===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&N.generateMipmap(Re),fe.unbindTexture()},this.initRenderTarget=function(y){Fe.get(y).__webglFramebuffer===void 0&&He.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?He.setTextureCube(y,0):y.isData3DTexture?He.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?He.setTexture2DArray(y,0):He.setTexture2D(y,0),fe.unbindTexture()},this.resetState=function(){$=0,H=0,ne=null,fe.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var jr=new D;function fn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;jr.copy(e),jr[n]=0,jr.normalize();let c=.5*a/(a+o),d=1-jr.angleTo(i)/l;return Math.sign(jr[t])===1?d*c:o/(a+o)+c+c*(1-d)}var Qr=class i extends ci{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new D,c=new D,d=new D(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=h.length/6,_=new D,m=.5/a;for(let f=0,v=0;f<h.length;f+=3,v+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[f+0]=d.x*Math.sign(l.x)+c.x*r,h[f+1]=d.y*Math.sign(l.y)+c.y*r,h[f+2]=d.z*Math.sign(l.z)+c.z*r,u[f+0]=c.x,u[f+1]=c.y,u[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),p[v+0]=fn(_,c,"z","y",r,n),p[v+1]=1-fn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[v+0]=1-fn(_,c,"z","y",r,n),p[v+1]=1-fn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[v+0]=1-fn(_,c,"x","z",r,e),p[v+1]=fn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[v+0]=1-fn(_,c,"x","z",r,e),p[v+1]=1-fn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[v+0]=1-fn(_,c,"x","y",r,e),p[v+1]=1-fn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[v+0]=fn(_,c,"x","y",r,e),p[v+1]=1-fn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var $u='"Noto Serif TC", "Songti TC", "KaiTi", "DFKai-SB", "PMingLiU", serif',Jb=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u4E03","\u516B","\u4E5D"],Xu="#1b2d3a",ld="#b2272f",Vu="#1c7352",Wu="#224f7f",Kb="#b48a42";var rd=new Map,ad=null;function wn(i,e,t,n,s,r){let a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function qu(i=192,e=256){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function jb(i,e,t,n=24){i.clearRect(0,0,e,t);let s=i.createLinearGradient(0,0,0,t);s.addColorStop(0,"#fffaf0"),s.addColorStop(.55,"#f7ecd5"),s.addColorStop(1,"#ecdcbe"),wn(i,4,4,e-8,t-8,n),i.fillStyle=s,i.fill(),wn(i,7,7,e-14,t-14,n-4),i.strokeStyle="rgba(122, 88, 46, 0.32)",i.lineWidth=2,i.stroke(),wn(i,15,15,e-30,t-30,n-11),i.strokeStyle="rgba(181, 146, 91, 0.34)",i.lineWidth=1.3,i.stroke(),i.save(),i.globalAlpha=.05;let r=17,a=()=>(r=r*16807%2147483647,(r-1)/2147483646);for(let o=0;o<70;o++)i.fillStyle=o%2?"#7a5a32":"#ffffff",i.beginPath(),i.ellipse(12+a()*(e-24),12+a()*(t-24),1.4,.45,a()*Math.PI,0,Math.PI*2),i.fill();i.restore(),i.fillStyle="rgba(164, 123, 61, 0.55)";for(let[o,l]of[[24,24],[e-24,24],[24,t-24],[e-24,t-24]])i.beginPath(),i.arc(o,l,2.1,0,Math.PI*2),i.fill()}function Ns(i,e,t,n,s,r,a={}){if(i.save(),i.font=`${a.weight||900} ${s}px ${a.font||$u}`,i.textAlign="center",i.textBaseline="middle",a.shadow!==!1&&(i.shadowColor=a.shadowColor||"rgba(60, 32, 15, 0.25)",i.shadowBlur=a.shadowBlur??3,i.shadowOffsetY=a.shadowOffsetY??2),a.stroke&&(i.lineWidth=a.strokeWidth||4,i.strokeStyle=a.stroke,i.lineJoin="round",i.strokeText(e,t,n)),a.gradient){let o=i.createLinearGradient(0,n-s*.55,0,n+s*.55);o.addColorStop(0,a.gradient[0]),o.addColorStop(1,a.gradient[1]),i.fillStyle=o}else i.fillStyle=r;i.fillText(e,t,n),i.restore()}function Qb(i,e){let t=Jb[e];Ns(i,t,96,78,86,Xu,{gradient:["#233c50","#10202c"],shadowBlur:2.4}),i.strokeStyle="rgba(164, 123, 61, 0.5)",i.lineWidth=1.5,i.beginPath(),i.moveTo(60,123),i.lineTo(132,123),i.stroke(),i.fillStyle=Kb,i.beginPath(),i.arc(96,123,3,0,Math.PI*2),i.fill(),Ns(i,"\u842C",96,187,104,ld,{gradient:["#cd3a3d","#9a1c27"],shadowBlur:3,shadowOffsetY:2.5})}function e1(i,e,t,n,s,r){i.save();let a=i.createRadialGradient(e-n*.3,t-n*.35,n*.1,e,t,n);a.addColorStop(0,s.light||s.color),a.addColorStop(1,s.color),i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fillStyle=a,i.fill(),i.lineWidth=1.8,i.strokeStyle="rgba(25, 25, 25, 0.28)",i.stroke(),i.beginPath(),i.arc(e,t,n*.7,0,Math.PI*2),i.fillStyle="#f9f0dc",i.fill(),i.lineWidth=1.2,i.strokeStyle="rgba(89, 62, 33, 0.25)",i.stroke(),i.beginPath(),i.arc(e,t,n*.48,0,Math.PI*2),i.fillStyle=r,i.fill(),i.beginPath(),i.arc(e,t,n*.19,0,Math.PI*2),i.fillStyle="#f5deb0",i.fill(),i.beginPath(),i.arc(e-n*.26,t-n*.3,n*.11,0,Math.PI*2),i.fillStyle="rgba(255, 255, 255, 0.7)",i.fill(),i.restore()}var ks=[{color:"#b52b32",light:"#e05a59"},{color:"#1f7757",light:"#51aa7e"},{color:"#254e83",light:"#5985bf"}];function t1(i,e){let n={0:[[96,128,42]],1:[[96,72,27],[96,184,27]],2:[[48,66,23],[96,128,23],[144,190,23]],3:[[58,76,24],[134,76,24],[58,180,24],[134,180,24]],4:[[54,68,22],[138,68,22],[96,128,22],[54,188,22],[138,188,22]],5:[[56,66,21],[136,66,21],[56,128,21],[136,128,21],[56,190,21],[136,190,21]],6:[[48,62,18],[96,62,18],[144,62,18],[96,128,21],[48,192,18],[96,192,18],[144,192,18]],7:[[54,54,18.5],[138,54,18.5],[54,101,18.5],[138,101,18.5],[54,154,18.5],[138,154,18.5],[54,201,18.5],[138,201,18.5]],8:[[51,62,19],[96,62,19],[141,62,19],[51,128,19],[96,128,19],[141,128,19],[51,194,19],[96,194,19],[141,194,19]]}[e];n.forEach(([s,r,a],o)=>{let l=ks[(o+e)%3],c=ks[(o+e+1)%3];e===0&&(l=ks[2],c=ks[0]),e===4&&n.length===5&&o===2&&(l=ks[0],c=ks[1]),e1(i,s,r,a,l,c.color)}),e===0&&(i.beginPath(),i.arc(96,128,49,0,Math.PI*2),i.strokeStyle="rgba(180, 142, 74, 0.5)",i.lineWidth=1.6,i.stroke())}function n1(i,e,t,n,s,r="green"){let a={green:{dark:"#15553d",main:"#237b56",light:"#67b283",pale:"#a8d6a7"},red:{dark:"#86252d",main:"#b83a3e",light:"#e37b70",pale:"#f0b7a3"},blue:{dark:"#1b3b66",main:"#2d5e91",light:"#6c9dcc",pale:"#b4cee3"}}[r],o=e-n/2,l=t-s/2;i.save();let c=i.createLinearGradient(o,0,o+n,0);c.addColorStop(0,a.dark),c.addColorStop(.35,a.light),c.addColorStop(.58,a.main),c.addColorStop(1,a.dark),wn(i,o,l,n,s,n*.46),i.fillStyle=c,i.fill(),i.lineWidth=1.5,i.strokeStyle="rgba(15, 40, 28, 0.55)",i.stroke();let d=[l+s*.3,l+s*.7];for(let h of d)wn(i,o-n*.08,h-s*.028,n*1.16,s*.056,n*.2),i.fillStyle=a.pale,i.globalAlpha=.8,i.fill(),i.globalAlpha=1,i.strokeStyle=a.dark,i.lineWidth=1.2,i.stroke(),i.beginPath(),i.moveTo(o+n*.2,h+s*.04),i.lineTo(o+n*.8,h+s*.04),i.strokeStyle="rgba(16, 48, 35, 0.35)",i.lineWidth=1,i.stroke();i.beginPath(),i.ellipse(e,l+s*.055,n*.32,s*.032,0,0,Math.PI*2),i.fillStyle=a.pale,i.globalAlpha=.8,i.fill(),i.globalAlpha=1,i.beginPath(),i.moveTo(o+n*.28,l+s*.12),i.lineTo(o+n*.28,l+s*.9),i.strokeStyle="rgba(255, 255, 255, 0.22)",i.lineWidth=Math.max(1.2,n*.08),i.lineCap="round",i.stroke(),i.restore()}function i1(i){i.save();let e=[{x:78,y:182,rx:19,ry:51,rot:-.36,c:"#1f7454"},{x:97,y:188,rx:21,ry:56,rot:.05,c:"#2b8a64"},{x:117,y:182,rx:19,ry:50,rot:.42,c:"#195f49"}];for(let n of e)i.save(),i.translate(n.x,n.y),i.rotate(n.rot),i.beginPath(),i.ellipse(0,0,n.rx,n.ry,0,0,Math.PI*2),i.fillStyle=n.c,i.fill(),i.strokeStyle="#103f32",i.lineWidth=2,i.stroke(),i.beginPath(),i.ellipse(0,-6,n.rx*.38,n.ry*.68,0,0,Math.PI*2),i.fillStyle="rgba(155, 210, 152, 0.45)",i.fill(),i.beginPath(),i.arc(0,13,n.rx*.3,0,Math.PI*2),i.fillStyle="#d7b45b",i.fill(),i.restore();i.beginPath(),i.ellipse(98,144,36,49,-.2,0,Math.PI*2);let t=i.createLinearGradient(60,100,130,195);t.addColorStop(0,"#3ba077"),t.addColorStop(1,"#135a46"),i.fillStyle=t,i.fill(),i.strokeStyle="#0f4637",i.lineWidth=2.4,i.stroke(),i.beginPath(),i.ellipse(100,152,18,31,-.15,0,Math.PI*2),i.fillStyle="#e5bf6c",i.fill(),i.save(),i.translate(111,142),i.rotate(-.38),i.beginPath(),i.ellipse(0,0,20,36,0,0,Math.PI*2),i.fillStyle="#1b6a56",i.fill(),i.strokeStyle="#0b3f34",i.lineWidth=1.8,i.stroke();for(let n=-1;n<=1;n++)i.beginPath(),i.ellipse(n*8,5,4.2,25,.15,0,Math.PI*2),i.strokeStyle="rgba(226, 192, 112, 0.65)",i.lineWidth=1.4,i.stroke();i.restore(),i.beginPath(),i.ellipse(84,92,23,22,-.15,0,Math.PI*2),i.fillStyle="#2e8e69",i.fill(),i.strokeStyle="#0f4637",i.lineWidth=2.2,i.stroke();for(let n=0;n<3;n++)i.beginPath(),i.moveTo(79+n*6,75),i.quadraticCurveTo(74+n*10,50-n*3,63+n*13,38-n*2),i.strokeStyle=n===1?"#c13438":"#d5a84c",i.lineWidth=4.5,i.lineCap="round",i.stroke(),i.beginPath(),i.arc(63+n*13,38-n*2,4,0,Math.PI*2),i.fillStyle="#c13438",i.fill();i.beginPath(),i.moveTo(66,91),i.lineTo(41,99),i.lineTo(67,104),i.closePath(),i.fillStyle="#d9a638",i.fill(),i.strokeStyle="#8c641e",i.lineWidth=1.5,i.stroke(),i.beginPath(),i.arc(77,89,6.5,0,Math.PI*2),i.fillStyle="#fcf4df",i.fill(),i.beginPath(),i.arc(75.5,89,3.1,0,Math.PI*2),i.fillStyle="#122a28",i.fill(),i.beginPath(),i.arc(74.3,87.7,1.1,0,Math.PI*2),i.fillStyle="#ffffff",i.fill();for(let n of[-9,11])i.beginPath(),i.moveTo(96+n,186),i.lineTo(94+n,211),i.moveTo(94+n,204),i.lineTo(83+n,214),i.moveTo(94+n,204),i.lineTo(104+n,213),i.strokeStyle="#a86e2a",i.lineWidth=4,i.lineCap="round",i.stroke();for(let[n,s,r]of[[36,155,4],[153,92,3.5],[131,56,2.8]]){i.save(),i.translate(n,s),i.fillStyle="rgba(190, 145, 64, 0.85)",i.beginPath();for(let a=0;a<8;a++){let o=a%2?r*.42:r,l=Math.PI*a/4;i.lineTo(Math.cos(l)*o,Math.sin(l)*o)}i.closePath(),i.fill(),i.restore()}i.restore()}function s1(i,e){if(e===0){i1(i);return}({1:[[96,82,66,95],[96,178,66,95]],2:[[96,66,60,80],[62,181,58,82],[130,181,58,82]],3:[[62,76,60,86],[130,76,60,86],[62,182,60,86],[130,182,60,86]],4:[[60,77,55,84],[132,77,55,84],[96,130,50,70],[60,183,55,84],[132,183,55,84]],5:[[58,66,46,64],[134,66,46,64],[58,129,46,64],[134,129,46,64],[58,192,46,64],[134,192,46,64]],6:[[50,62,34,50],[96,62,34,50],[142,62,34,50],[96,132,38,56],[50,198,34,50],[96,198,34,50],[142,198,34,50]],7:[[46,62,30,46],[78,62,30,46],[114,62,30,46],[150,62,30,46],[49,181,30,46],[78,181,30,46],[114,181,30,46],[150,181,30,46]],8:[[54,64,34,50],[96,64,34,50],[138,64,34,50],[54,128,34,50],[96,128,34,50],[138,128,34,50],[54,194,34,50],[96,194,34,50],[138,194,34,50]]})[e].forEach(([s,r,a,o],l)=>{let c="green";e===2&&l===1&&(c="red"),e===4&&l===2&&(c="red"),e===5&&l===3&&(c="red"),e===6&&l===3&&(c="red"),e===7&&(l===2||l===5)&&(c="blue"),e===8&&l%2===1&&(c="red"),n1(i,s,r,a,o,c)}),e===6&&(i.beginPath(),i.arc(96,128,17,0,Math.PI*2),i.fillStyle="rgba(178, 39, 47, 0.1)",i.fill())}function cd(i,e,t){i.save(),i.strokeStyle=e,i.lineWidth=4,i.beginPath(),i.arc(96,128,86,0,Math.PI*2),i.stroke(),i.strokeStyle=t,i.lineWidth=1.5,i.beginPath(),i.arc(96,128,77,0,Math.PI*2),i.stroke();for(let n=0;n<4;n++){let s=Math.PI/4+n*Math.PI/2;i.save(),i.translate(96+Math.cos(s)*86,128+Math.sin(s)*86),i.rotate(s+Math.PI/4),i.fillStyle=e,i.fillRect(-4,-4,8,8),i.restore()}i.restore()}function r1(i,e,t){cd(i,"rgba(36, 61, 82, 0.72)","rgba(178, 138, 70, 0.75)"),Ns(i,e,96,130,122,Xu,{gradient:["#2d4a60","#10212e"],shadowBlur:3,shadowOffsetY:3}),i.fillStyle=t,i.beginPath(),i.arc(96,220,4,0,Math.PI*2),i.fill()}function a1(i){cd(i,"rgba(168, 40, 46, 0.68)","rgba(180, 138, 70, 0.7)"),Ns(i,"\u4E2D",96,131,132,ld,{gradient:["#d33d3e","#961b26"],shadowBlur:4,shadowOffsetY:3}),i.fillStyle=ld,i.beginPath(),i.arc(96,219,4.5,0,Math.PI*2),i.fill()}function o1(i){cd(i,"rgba(32, 111, 80, 0.68)","rgba(180, 138, 70, 0.7)"),Ns(i,"\u767C",96,131,124,Vu,{gradient:["#2c996c","#12553f"],shadowBlur:4,shadowOffsetY:3}),i.fillStyle=Vu,i.beginPath(),i.arc(96,219,4.5,0,Math.PI*2),i.fill()}function l1(i){let e=(t,n,s)=>{wn(i,t,t+4,192-t*2,248-t*2,16),i.strokeStyle=s,i.lineWidth=n,i.stroke()};e(34,11,Wu),e(52,2.4,"rgba(34, 79, 127, 0.75)");for(let[t,n]of[[1,1],[-1,1],[1,-1],[-1,-1]]){i.save(),i.translate(96+t*63,128+n*84),i.rotate(t*n*Math.PI/4),i.fillStyle="rgba(180, 138, 70, 0.8)",i.beginPath();for(let s=0;s<8;s++){let r=s%2?3:8,a=Math.PI*s/4;i.lineTo(Math.cos(a)*r,Math.sin(a)*r)}i.closePath(),i.fill(),i.restore()}i.save(),i.globalAlpha=.08,Ns(i,"\u767D",96,128,90,Wu,{shadow:!1}),i.restore()}function c1(i){let e=qu(),t=e.getContext("2d");return jb(t,192,256),i<9?Qb(t,i):i<18?t1(t,i-9):i<27?s1(t,i-18):i<31?r1(t,["\u6771","\u5357","\u897F","\u5317"][i-27],["#b2272f","#224f7f","#b48a42","#1c7352"][i-27]):i===31?a1(t):i===32?o1(t):l1(t),e}function dd(i){return rd.has(i)||rd.set(i,c1(i)),rd.get(i)}var od=new Map;function ul(i){return od.has(i)||od.set(i,dd(i).toDataURL("image/png")),od.get(i)}function Yu(){if(ad)return ad;let i=192,e=256,t=qu(i,e),n=t.getContext("2d"),s=n.createLinearGradient(0,0,i,e);s.addColorStop(0,"#1d8b78"),s.addColorStop(.5,"#0e6358"),s.addColorStop(1,"#083f3b"),wn(n,3,3,i-6,e-6,25),n.fillStyle=s,n.fill(),wn(n,4,4,i-8,e-8,24),n.strokeStyle="rgba(7, 32, 30, 0.7)",n.lineWidth=5,n.stroke(),wn(n,14,14,i-28,e-28,18),n.strokeStyle="rgba(222, 183, 103, 0.9)",n.lineWidth=3,n.stroke(),wn(n,22,22,i-44,e-44,13),n.strokeStyle="rgba(222, 183, 103, 0.35)",n.lineWidth=1.3,n.stroke(),n.save(),wn(n,14,14,i-28,e-28,18),n.clip(),n.strokeStyle="rgba(217, 194, 132, 0.085)",n.lineWidth=1.2;for(let a=-e;a<i+e;a+=22)n.beginPath(),n.moveTo(a,0),n.lineTo(a+e,e),n.stroke(),n.beginPath(),n.moveTo(a,e),n.lineTo(a+e,0),n.stroke();n.restore(),n.save(),n.translate(96,128),n.strokeStyle="rgba(230, 192, 111, 0.86)",n.fillStyle="rgba(5, 42, 38, 0.4)",n.lineWidth=2.2,n.beginPath(),n.arc(0,0,55,0,Math.PI*2),n.fill(),n.stroke(),n.lineWidth=1.1,n.beginPath(),n.arc(0,0,46,0,Math.PI*2),n.stroke();for(let a=0;a<8;a++)n.save(),n.rotate(Math.PI*a/4),n.beginPath(),n.moveTo(0,-47),n.lineTo(7,-30),n.lineTo(0,-22),n.lineTo(-7,-30),n.closePath(),n.fillStyle="rgba(230, 192, 111, 0.18)",n.fill(),n.strokeStyle="rgba(230, 192, 111, 0.6)",n.lineWidth=1.2,n.stroke(),n.restore();n.font=`900 54px ${$u}`,n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(0, 0, 0, 0.35)",n.shadowBlur=4,n.shadowOffsetY=2;let r=n.createLinearGradient(0,-28,0,28);r.addColorStop(0,"#f6dfab"),r.addColorStop(1,"#c19852"),n.fillStyle=r,n.fillText("\u96C0",0,2),n.restore();for(let[a,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.save(),n.translate(96+a*58,128+o*82),n.scale(a,o),n.strokeStyle="rgba(230, 192, 111, 0.62)",n.lineWidth=2,n.beginPath(),n.moveTo(0,8),n.bezierCurveTo(-4,-2,6,-10,14,-6),n.bezierCurveTo(19,-3,17,4,11,4),n.stroke(),n.restore();return ad=t,t}var d1='"Noto Serif TC", "Songti TC", "KaiTi", "DFKai-SB", "PMingLiU", serif';function Us(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function ud(i){let e=i>>>0;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function hd(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function Zu(){let e=Us(1024,1024),t=e.getContext("2d"),n=t.createRadialGradient(1024*.5,1024*.46,70,1024*.5,1024*.5,1024*.72);n.addColorStop(0,"#126350"),n.addColorStop(.52,"#0d5144"),n.addColorStop(1,"#082e2c"),t.fillStyle=n,t.fillRect(0,0,1024,1024);let s=ud(8371);t.save();for(let c=0;c<2400;c++){let d=s()*1024,h=s()*1024,u=6+s()*26;t.strokeStyle=c%3===0?"rgba(255, 255, 255, 0.025)":"rgba(0, 0, 0, 0.035)",t.lineWidth=.7+s()*.8,t.beginPath(),t.moveTo(d,h),t.lineTo(d+(s()-.5)*6,h+u),t.stroke()}t.restore(),t.save(),t.translate(1024/2,1024/2),t.strokeStyle="rgba(228, 196, 121, 0.08)",t.lineWidth=3;for(let c of[170,235,355])t.beginPath(),t.arc(0,0,c,0,Math.PI*2),t.stroke();for(let c=0;c<12;c++)t.save(),t.rotate(Math.PI*2*c/12),t.beginPath(),t.moveTo(0,-150),t.bezierCurveTo(80,-230,105,-330,0,-395),t.bezierCurveTo(-105,-330,-80,-230,0,-150),t.stroke(),t.beginPath(),t.ellipse(0,-122,30,50,0,0,Math.PI*2),t.stroke(),t.restore();t.restore(),t.save(),t.strokeStyle="rgba(239, 204, 132, 0.045)",t.lineWidth=1.5;let r=64;for(let c=-1024;c<1024*2;c+=r)t.beginPath(),t.moveTo(c,0),t.lineTo(c+1024,1024),t.stroke(),t.beginPath(),t.moveTo(c,1024),t.lineTo(c+1024,0),t.stroke();t.restore();let a=42;hd(t,a,a,1024-a*2,1024-a*2,28),t.strokeStyle="rgba(222, 184, 105, 0.46)",t.lineWidth=4,t.stroke(),hd(t,a+15,a+15,1024-(a+15)*2,1024-(a+15)*2,19),t.strokeStyle="rgba(222, 184, 105, 0.24)",t.lineWidth=1.5,t.stroke();let o=(c,d,h)=>{t.save(),t.translate(c,d),t.rotate(h),t.strokeStyle="rgba(230, 196, 126, 0.46)",t.fillStyle="rgba(230, 196, 126, 0.45)",t.lineWidth=2.4,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(16,-24,44,-26,58,-8),t.bezierCurveTo(40,-12,24,-3,20,12),t.stroke(),t.beginPath(),t.arc(0,0,5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(62,-6,3.2,0,Math.PI*2),t.fill(),t.restore()},l=70;o(l,l,0),o(1024-l,l,Math.PI/2),o(1024-l,1024-l,Math.PI),o(l,1024-l,-Math.PI/2);for(let[c,d,h]of[[1024/2,l-8,0],[1024/2,1024-l+8,Math.PI],[l-8,1024/2,-Math.PI/2],[1024-l+8,1024/2,Math.PI/2]])o(c,d,h);return e}function Ju(){let e=Us(1024,1024),t=e.getContext("2d"),n=t.createRadialGradient(1024/2,1024/2,40,1024/2,1024/2,1024/2);n.addColorStop(0,"#50131c"),n.addColorStop(.45,"#360c13"),n.addColorStop(.82,"#22070b"),n.addColorStop(1,"#170508"),t.fillStyle=n,t.fillRect(0,0,1024,1024),t.save(),t.translate(1024/2,1024/2);for(let r=0;r<64;r++)t.save(),t.rotate(Math.PI*2*r/64),t.strokeStyle=r%2===0?"rgba(211, 167, 86, 0.12)":"rgba(0, 0, 0, 0.18)",t.lineWidth=r%2===0?2:5,t.beginPath(),t.moveTo(0,168),t.lineTo(0,508),t.stroke(),t.restore();for(let[r,a,o,l]of[[168,.55,5,null],[181,.32,2,[3,12]],[344,.38,3,null],[354,.36,1.5,[12,10]],[474,.62,6,null],[486,.38,2,null],[498,.16,10,[2,9]]])t.beginPath(),t.arc(0,0,r,0,Math.PI*2),t.strokeStyle=`rgba(218, 173, 91, ${a})`,t.lineWidth=o,t.setLineDash(l||[]),t.stroke(),t.setLineDash([]);for(let r=0;r<32;r++)t.save(),t.rotate(Math.PI*2*r/32),t.fillStyle="rgba(217, 168, 85, 0.16)",t.beginPath(),t.moveTo(0,-195),t.lineTo(17,-278),t.lineTo(0,-330),t.lineTo(-17,-278),t.closePath(),t.fill(),t.restore();for(let r=0;r<48;r++)t.save(),t.rotate(Math.PI*2*r/48),t.translate(0,-414),t.strokeStyle="rgba(220, 175, 95, 0.38)",t.lineWidth=3,t.strokeRect(-11,-11,22,22),t.strokeStyle="rgba(220, 175, 95, 0.2)",t.strokeRect(-5,-5,10,10),t.restore();t.restore();let s=ud(921);for(let r=0;r<2800;r++)t.fillStyle=r%2?"rgba(255, 222, 170, 0.025)":"rgba(0, 0, 0, 0.04)",t.fillRect(s()*1024,s()*1024,1.5,1.5);return e}function Ku(){let e=Us(640,640),t=e.getContext("2d"),n=640/2,s=t.createRadialGradient(n,n,30,n,n,310);s.addColorStop(0,"#123c35"),s.addColorStop(.65,"#0a2725"),s.addColorStop(1,"#061817"),t.fillStyle=s,t.fillRect(0,0,640,640),t.save(),t.translate(n,n);for(let a=0;a<24;a++)t.save(),t.rotate(Math.PI*2*a/24),t.fillStyle=a%2===0?"rgba(216, 177, 103, 0.17)":"rgba(216, 177, 103, 0.08)",t.beginPath(),t.moveTo(0,-88),t.lineTo(24,-255),t.lineTo(0,-305),t.lineTo(-24,-255),t.closePath(),t.fill(),t.restore();for(let[a,o,l]of[[304,.85,7],[288,.5,2.5],[233,.38,2],[86,.8,4],[76,.38,1.5]])t.beginPath(),t.arc(0,0,a,0,Math.PI*2),t.strokeStyle=`rgba(222, 184, 107, ${o})`,t.lineWidth=l,t.stroke();let r=[["\u6771",0,-257,"#e1bf7c",64],["\u5357",257,0,"#e1bf7c",62],["\u897F",0,257,"#e1bf7c",62],["\u5317",-257,0,"#e1bf7c",62]];for(let[a,o,l,c,d]of r)t.save(),t.font=`900 ${d}px ${d1}`,t.textAlign="center",t.textBaseline="middle",t.fillStyle=c,t.shadowColor="rgba(0,0,0,0.5)",t.shadowBlur=4,t.fillText(a,o,l+3),t.restore();for(let a=0;a<5;a++)t.save(),t.rotate(Math.PI*2*a/5),t.beginPath(),t.ellipse(0,-32,18,34,0,0,Math.PI*2),t.fillStyle="rgba(211, 170, 92, 0.8)",t.fill(),t.strokeStyle="rgba(255, 226, 167, 0.55)",t.lineWidth=1.5,t.stroke(),t.restore();return t.beginPath(),t.arc(0,0,11,0,Math.PI*2),t.fillStyle="#0b2724",t.fill(),t.strokeStyle="#e3bd77",t.lineWidth=3,t.stroke(),t.restore(),e}function pd(i="rgba(255,236,190,1)",e="rgba(255,163,80,0)"){let n=Us(256,256),s=n.getContext("2d"),r=s.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return r.addColorStop(0,i),r.addColorStop(.22,i.replace(/[\d.]+\)$/,"0.75)")),r.addColorStop(.52,e.replace(/[\d.]+\)$/,"0.22)")),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,256,256),n}function ju(){let t=Us(256,322),n=t.getContext("2d"),s=n.createRadialGradient(256/2,322/2,12,256/2,322/2,322*.55);return s.addColorStop(0,"rgba(255, 220, 130, 0.65)"),s.addColorStop(.5,"rgba(255, 194, 87, 0.3)"),s.addColorStop(.82,"rgba(255, 178, 68, 0.1)"),s.addColorStop(1,"rgba(255, 178, 68, 0)"),n.fillStyle=s,n.fillRect(0,0,256,322),hd(n,20,20,216,282,28),n.strokeStyle="rgba(255, 221, 145, 0.8)",n.lineWidth=4,n.stroke(),t}function Qu(){let t=Us(1024,256),n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"#4a1e15"),s.addColorStop(.5,"#35130e"),s.addColorStop(1,"#230b08"),n.fillStyle=s,n.fillRect(0,0,1024,256);let r=ud(441);for(let a=0;a<170;a++){let o=r()*256;n.strokeStyle=a%3===0?"rgba(255, 184, 112, 0.06)":"rgba(0, 0, 0, 0.12)",n.lineWidth=.8+r()*2.4,n.beginPath(),n.moveTo(0,o);for(let l=0;l<=1024;l+=64)n.quadraticCurveTo(l+32,o+(r()-.5)*18,l+64,o+(r()-.5)*10);n.stroke()}return t}var ep=.56,tp=.78,$i=.28,np=.535,h1=3.8,ip=.17,sp=.48,u1=3.83,rp=.84,ap=.8,op=.44,p1=3.13,Fs=7,lp=.455,cp=.365,dp=1.55,hp=.74,f1=.47,up=1.055,m1=.22,Xt=.03,fd=-2.04,md=Math.PI*2,pp=(i,e,t)=>Math.min(t,Math.max(e,i));function gp(i,e,t,n){let s=-e/2,r=-t/2,a=Math.min(n,e/2,t/2);return i.moveTo(s+a,r),i.lineTo(s+e-a,r),i.quadraticCurveTo(s+e,r,s+e,r+a),i.lineTo(s+e,r+t-a),i.quadraticCurveTo(s+e,r+t,s+e-a,r+t),i.lineTo(s+a,r+t),i.quadraticCurveTo(s,r+t,s,r+t-a),i.lineTo(s,r+a),i.quadraticCurveTo(s,r,s+a,r),i}function g1(i,e,t){return gp(new Ni,i,e,t)}function gd(i,e,t,n,s,r){let a=g1(i,e,t),o=new ki;return gp(o,n,s,r),a.holes.push(o),a}function jn(i,e=1,t=!0){let n=new Mr(i);return t&&(n.colorSpace=Wt),n.anisotropy=e,n.needsUpdate=!0,n}function fp(i,e,t){let n=i*Math.PI/2,s=Math.cos(n),r=Math.sin(n);return[e*s+t*r,-e*r+t*s]}function mp(i){let e=new Array(34).fill(0);return i.map(t=>t*4+e[t]++)}function x1(){let e=mp([0,1,2,3,4,5,10,11,12,16,16,19,20,21,23,23,17]),t=s=>mp(s),n=[t([27,9,22,15,33,4,18,30,13,7,25,32]),t([28,32,13,1,24,17,6]),t([26,12,30,3,20,31,14,8]),t([29,17,2,21,10,33,15,6])];return{handNo:1,dealer:0,teamMode:!0,turn:0,phase:"discard",wallCount:41,hand:e,drawnTileId:e[e.length-1],drawnFromKong:!1,melds:[[],[{kind:"peng",tile:28,tiles:[28,28,28],concealed:!1,from:0},{kind:"chow",tile:9,tiles:[9,10,11],concealed:!1,from:0}],[],[{kind:"chow",tile:4,tiles:[4,5,6],concealed:!1,from:2},{kind:"angang",tile:31,tiles:[31,31,31,31],concealed:!0,from:3}]],discards:n,handCounts:[17,10,16,10],scores:[12,-4,7,-15],lastDiscard:{seat:2,tileId:n[2][n[2].length-1],tileType:8},discardCount:31,selfActions:{canHu:!1,angang:[],addGang:[]},claimOptions:null,logs:[],result:null}}var pl=class{constructor(e,{onTileClick:t}={}){this.canvas=e,this.onTileClick=t||(()=>{}),this.cameraMode="hero",this.userYaw=0,this.hoveredTileId=null,this.selectedTileId=null,this.handMap=new Map,this.handTileObjects=[],this.tilePool=[],this.tileUsed=0,this.wallMeshes=[],this.wallCount=0,this.lastView=null,this.lastMeta=null,this.pointerDown=null,this.pointerMoved=!1,this.isDragging=!1,this.reducedMotion=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches||!1,this.lite=new URLSearchParams(location.search).has("lite"),this.lastT=0,this.time=0,this.cameraGoal={pos:new D(5,6,10),target:new D(0,0,0)},this.arrowTarget=0,this.arrowAngle=0,this.initialized=!1}init(){if(this.initialized)return;this.initialized=!0;let e=new cl({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"});this.renderer=e,e.setClearColor(0,0),e.setPixelRatio(this.lite?.5:Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=Wt,e.toneMapping=zr,e.toneMappingExposure=1.04,e.shadowMap.enabled=!this.lite,e.shadowMap.type=Oi,this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.scene=new mr,this.scene.fog=new fr(1705737,25,44),this.camera=new Bt(37,1,.1,100),this.camera.position.copy(this.cameraGoal.pos),this.camera.lookAt(this.cameraGoal.target),this.root=new Jt,this.scene.add(this.root),this.tilesGroup=new Jt,this.root.add(this.tilesGroup),this.wallGroup=new Jt,this.root.add(this.wallGroup),this._buildMaterials(),this._buildLights(),this._buildTable(),this._buildCenterpiece(),this._buildWall(),this._buildDust(),this._buildLamps(),this._buildMarkers(),this._buildPointer(),this._resize(),window.addEventListener("resize",()=>this._resize()),window.ResizeObserver&&(this._resizeObserver=new ResizeObserver(()=>this._resize()),this._resizeObserver.observe(this.canvas)),document.addEventListener("visibilitychange",()=>{document.hidden||(this.lastT=0)}),this._bindPointerEvents(),e.setAnimationLoop(t=>this._tick(t)),this.setCameraMode("hero")}_buildMaterials(){let e=this.maxAniso;this.faceMats=[];for(let o=0;o<34;o++){let l=jn(dd(o),e);this.faceMats.push(new Ut({map:l,roughness:.36,metalness:0,alphaTest:.08,emissive:new $e(16777215),emissiveMap:l,emissiveIntensity:.055}))}let t=jn(Yu(),e);this.backMat=new Ut({map:t,roughness:.34,metalness:.08,alphaTest:.08,emissive:new $e(16777215),emissiveMap:t,emissiveIntensity:.035}),this.ivoryMat=new Ut({color:15918799,roughness:.43,metalness:.01}),this.backBodyMat=new Ut({color:809038,roughness:.34,metalness:.08});let n=jn(Qu(),e);this.woodMat=new Ut({map:n,roughness:.46,metalness:.1}),this.woodDarkMat=new Ut({color:1968905,roughness:.56,metalness:.12}),this.goldMat=new Ut({color:14200422,roughness:.27,metalness:.86,emissive:6044178,emissiveIntensity:.16}),this.arrowMat=new Ut({color:15385210,roughness:.24,metalness:.78,emissive:8211991,emissiveIntensity:.36});let s=jn(Zu(),e);this.feltMat=new Ut({map:s,roughness:.94,metalness:0});let r=jn(Ju(),e);this.rugMat=new Ut({map:r,roughness:.96,metalness:0}),this.floorMat=new Ut({color:1443594,roughness:.9,metalness:.05});let a=jn(Ku(),e);this.medallionMat=new Ut({map:a,roughness:.38,metalness:.28,emissive:2102794,emissiveIntensity:.14}),this.glowTex=jn(pd(),1),this.haloTex=jn(ju(),1),this.whiteGlowTex=jn(pd("rgba(255,255,255,1)","rgba(255,210,150,0)"),1),this.tileBodyGeo=new Qr(ep,$i,tp,3,.065),this.faceGeo=new Pn(ep*.955,tp*.972),this.markerGeo=new Pn(1,1)}_buildLights(){let e=new kr(16771278,2099209,.85);this.scene.add(e),this.hemi=e;let t=new Es(16769467,2.35);t.position.set(4.6,11.5,6),t.target.position.set(0,0,.3),t.castShadow=!this.lite;let n=window.innerWidth<760||this.lite?1024:2048;t.shadow.mapSize.set(n,n),t.shadow.camera.left=-7.5,t.shadow.camera.right=7.5,t.shadow.camera.top=7.5,t.shadow.camera.bottom=-7.5,t.shadow.camera.near=1,t.shadow.camera.far=32,t.shadow.bias=-5e-4,t.shadow.normalBias=.025,t.shadow.radius=2.4,this.scene.add(t,t.target),this.keyLight=t;let s=new Es(8827903,.62);s.position.set(-6.5,5.5,-6.5),s.target.position.set(0,0,0),this.scene.add(s,s.target);let r=new Ur(16766882,420,34,Math.PI/4.4,.72,1.65);r.position.set(-2.4,10.5,2),r.target.position.set(0,0,.4),this.scene.add(r,r.target),this.spotLight=r}_buildTable(){let e=new at(new Di(8.8,96),this.rugMat);e.rotation.x=-Math.PI/2,e.position.y=fd+.01,e.receiveShadow=!0,this.root.add(e);let t=new at(new Di(45,64),this.floorMat);t.rotation.x=-Math.PI/2,t.position.y=fd,t.receiveShadow=!0,this.root.add(t);let n=new at(new Qr(10.86,.66,10.86,4,.42),this.woodMat);n.position.y=-.35,n.castShadow=!0,n.receiveShadow=!0,this.root.add(n);let s=new hi(gd(10.94,10.94,.58,9.68,9.68,.18),{depth:.16,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:18});s.rotateX(-Math.PI/2);let r=new at(s,this.woodMat);r.position.y=Xt+.105,r.castShadow=!0,r.receiveShadow=!0,this.root.add(r);let a=new hi(gd(11.04,11.04,.62,10.85,10.85,.53),{depth:.045,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1,curveSegments:18});a.rotateX(-Math.PI/2);let o=new at(a,this.goldMat);o.position.y=-.095,o.castShadow=!0,this.root.add(o);let l=new hi(gd(10.96,10.96,.59,10.85,10.85,.54),{depth:.035,bevelEnabled:!1,curveSegments:18});l.rotateX(-Math.PI/2);let c=new at(l,this.goldMat);c.position.y=Xt+.29,this.root.add(c);let d=new at(new Pn(9.78,9.78),this.feltMat);d.rotation.x=-Math.PI/2,d.position.y=Xt,d.receiveShadow=!0,this.root.add(d);let h=new at(new Pn(9.6,9.6),new Li({color:0,transparent:!0,opacity:0}));h.position.y=Xt+.001,h.rotation.x=-Math.PI/2,this.root.add(h);let u=new at(new di(3.7,2.7,1.3,48),this.woodDarkMat);u.position.y=-.68-.65,u.castShadow=!0,u.receiveShadow=!0,this.root.add(u);for(let[p,g]of[[-.72,3.72],[-1.9,2.78]]){let _=new at(new ws(g,.055,10,72),this.goldMat);_.rotation.x=Math.PI/2,_.position.y=p,_.castShadow=!0,this.root.add(_)}}_buildCenterpiece(){let e=new at(new Di(.75,72),this.medallionMat);e.rotation.x=-Math.PI/2,e.position.y=Xt+.022,e.receiveShadow=!0,this.root.add(e);let t=new at(new ws(.766,.026,12,80),this.goldMat);t.rotation.x=Math.PI/2,t.position.y=Xt+.04,t.castShadow=!0,this.root.add(t);let n=new Ni;n.moveTo(0,-.55),n.lineTo(-.115,-.22),n.lineTo(-.034,-.22),n.lineTo(-.034,.3),n.lineTo(.034,.3),n.lineTo(.034,-.22),n.lineTo(.115,-.22),n.closePath();let s=new hi(n,{depth:.03,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1});s.rotateX(-Math.PI/2),this.arrowGroup=new Jt,this.arrowGroup.position.y=Xt+.075;let r=new at(s,this.arrowMat);r.castShadow=!0,this.arrowGroup.add(r);let a=new at(new Ss(.06,16,12),this.arrowMat);a.position.y=.04,this.arrowGroup.add(a),this.root.add(this.arrowGroup);let o=[16762731,9688575,16753527,12052676];this.gems=[];for(let l=0;l<4;l++){let c=new $e(o[l]),d=new Ut({color:c,roughness:.2,metalness:.2,emissive:c,emissiveIntensity:.42}),h=new at(new Lr(.055,0),d),[u,p]=fp(l,0,1.055-.31);h.position.set(u,Xt+.045,p),h.rotation.y=l*Math.PI/4,this.root.add(h),this.gems.push({mesh:h,mat:d})}}_buildWall(){let e=this.tileBodyGeo;for(let t=0;t<72;t++){let n=new Jt,s=new at(e,this.backBodyMat);s.receiveShadow=!0;let r=new at(this.faceGeo,this.backMat);r.rotation.x=-Math.PI/2,r.position.y=$i/2+.004,n.add(s,r);let a=t%36,o=Math.floor(t/36),l=a%4,d=(Math.floor(a/4)-4)*m1,h=l*Math.PI/2,u=Math.cos(h),p=Math.sin(h);n.position.set(d*u+up*p,Xt+.075+o*.137,-d*p+up*u),n.rotation.order="YXZ",n.rotation.y=h,n.scale.setScalar(f1),n.visible=!1,n.userData.layer=o,this.wallGroup.add(n),this.wallMeshes.push(n)}}_buildDust(){let t=new Float32Array(420);this.dustData=[];for(let r=0;r<140;r++){let a=(Math.random()-.5)*17,o=.25+Math.random()*7.2,l=(Math.random()-.5)*13-1;t[r*3]=a,t[r*3+1]=o,t[r*3+2]=l,this.dustData.push({x:a,y:o,z:l,phase:Math.random()*md,speed:.07+Math.random()*.13,sway:.25+Math.random()*.6})}let n=new Nt;n.setAttribute("position",new ln(t,3));let s=new vs({map:this.glowTex,color:16766356,size:.085,transparent:!0,opacity:.55,depthWrite:!1,blending:zi,sizeAttenuation:!0});this.dust=new vr(n,s),this.dust.frustumCulled=!1,this.root.add(this.dust)}_buildLamps(){this.lampLights=[];for(let e of[-1,1]){let t=new Jt;t.position.set(e*6.55,fd,-2.7);let n=new at(new di(.36,.5,.22,24),this.goldMat);n.position.y=.11,t.add(n);let s=new at(new di(.055,.085,5.2,16),this.goldMat);s.position.y=2.65,t.add(s);let r=new at(new di(.19,.11,.16,20),this.goldMat);r.position.y=4.38,t.add(r);let a=new Ut({color:16762749,emissive:16750648,emissiveIntensity:3.1,roughness:.24,metalness:0}),o=new at(new Ss(.28,24,18),a);o.position.y=4.78,t.add(o);let l=new _r(new bs({map:this.glowTex,color:16761210,transparent:!0,opacity:.7,depthWrite:!1,blending:zi}));l.scale.setScalar(3.8),l.position.y=4.78,t.add(l);let c=new Fr(16757612,36,10,2);c.position.y=4.78,t.add(c),this.lampLights.push({orbMat:a,haloMat:l.material,light:c,phase:e===-1?0:1.7}),this.root.add(t)}}_buildMarkers(){let e=(t,n)=>{let s=new Li({map:this.haloTex,transparent:!0,opacity:.6,depthWrite:!1,blending:zi,color:16761962}),r=new at(this.markerGeo,s);return r.rotation.x=-Math.PI/2,r.scale.set(t,n,1),r.position.y=Xt+.038,r.visible=!1,r.renderOrder=1,this.root.add(r),r};this.selectionMarker=e(.78,1.05),this.lastDiscardMarker=e(.62,.86),this.lastDiscardMarker.material.opacity=.38}_buildPointer(){this.raycaster=new Br,this.pointerNdc=new re}_acquireTile(){let e=this.tilePool[this.tileUsed];if(!e){e=new Jt;let t=new at(this.tileBodyGeo,this.ivoryMat);t.castShadow=!0,t.receiveShadow=!0;let n=new at(this.faceGeo,this.faceMats[0]);n.rotation.x=-Math.PI/2,n.position.y=$i/2+.004,n.receiveShadow=!0,e.add(t,n),e.userData={body:t,cap:n,hidden:!1,type:0},this.tilesGroup.add(e),this.tilePool.push(e)}return this.tileUsed++,e.visible=!0,e.scale.setScalar(1),e.rotation.order="YXZ",e.rotation.set(0,0,0),e.userData.tileId=null,e.userData.baseY=0,e.userData.lift=0,e.userData.liftGoal=0,e.userData.interactive=!1,e}_styleTile(e,t,n){if(e.userData.hidden===n&&e.userData.type===t){e.userData.body.material=n?this.backBodyMat:this.ivoryMat,e.userData.cap.material=n?this.backMat:this.faceMats[t];return}e.userData.hidden=n,e.userData.type=t,e.userData.body.material=n?this.backBodyMat:this.ivoryMat,e.userData.cap.material=n?this.backMat:this.faceMats[t]}_placeTile(e,t,n,s,r,{scale:a=1,standing:o=!1,type:l=0,hidden:c=!1}={}){let d=r*Math.PI/2,h=Math.cos(d),u=Math.sin(d);e.position.set(t*h+s*u,n,-t*u+s*h),e.scale.setScalar(a),e.rotation.order="YXZ",e.rotation.set(o?OPP_PITCH:0,d,0),e.userData.baseY=n,e.userData.lift=0,e.userData.liftGoal=0,e.userData.localX=t,e.userData.localZ=s,e.userData.visualSeat=r,this._styleTile(e,l,c),e.visible=!0}_resetTiles(){for(let e of this.tilePool)e.visible=!1;this.tileUsed=0,this.handMap.clear(),this.handTileObjects=[],this.selectionMarker.visible=!1,this.lastDiscardMarker.visible=!1}_setWallCount(e){this.wallCount=pp(e,0,72);for(let t=0;t<this.wallMeshes.length;t++)this.wallMeshes[t].visible=t<this.wallCount}_setArrowSeat(e,t){let n=((e-t)%4+4)%4;this.arrowTarget=n*Math.PI/2;let s=this.arrowTarget-this.arrowAngle;for(;s>Math.PI;)s-=md;for(;s<-Math.PI;)s+=md;this.arrowTarget=this.arrowAngle+s}renderView(e,t={}){if(!this.initialized)return;let n=((t.youSeat??0)%4+4)%4;this.lastView=e,this.lastMeta=t,this._resetTiles(),this._setWallCount(e.wallCount??0),this._setArrowSeat(e.phase==="over"&&e.result?.winner!=null?e.result.winner:e.turn,n);for(let r=0;r<4;r++){let a=((r-n)%4+4)%4,o=a*Math.PI/2;if(r===n){let d=e.hand||[],h=e.drawnTileId!=null&&d.includes(e.drawnTileId)?e.drawnTileId:null,u=h!=null?d.filter(v=>v!==h):d.slice(),p=h!=null?[...u,h]:u,g=p.length,_=h!=null&&g>1,f=-((g-1)*np+(_?ip:0))/2;p.forEach((v,T)=>{let M=this._acquireTile(),C=f+T*np+(_&&T===g-1?ip:0),A=Math.floor(v/4);this._placeTile(M,C,Xt+$i/2+.012,h1,a,{type:A,hidden:!1}),M.userData.tileId=v,M.userData.interactive=!0,this.handMap.set(v,M),this.handTileObjects.push(M)})}else{let d=e.handCounts?.[r]??16,u=-(Math.max(0,d-1)*sp)/2;for(let p=0;p<d;p++){let g=this._acquireTile();this._placeTile(g,u+p*sp,Xt+$i*rp/2+.012,u1,a,{scale:rp,hidden:!0,type:0})}}let l=e.melds?.[r]||[];if(l.length>0){let d=0;for(let p of l){let g=p.tiles||[];d+=Math.max(1,g.length)}let u=-((d-1)*op+Math.max(0,l.length-1)*.12)/2;for(let p of l){let g=p.tiles||[];for(let _=0;_<g.length;_++){let m=this._acquireTile(),f=g[_],v=f==null,T=v?0:f;this._placeTile(m,u,Xt+$i*ap/2+.012,p1,a,{scale:ap,type:T,hidden:v}),m.userData.isMeld=!0,m.userData.meldKind=p.kind,u+=op}u+=.12}}let c=e.discards?.[r]||[];for(let d=0;d<c.length;d++){let h=d%Fs,u=Math.floor(d/Fs),p=(h-(Fs-1)/2)*lp,g=dp+u*cp+(u%2===0,0),_=this._acquireTile(),m=c[d];this._placeTile(_,p,Xt+$i*hp/2+.013,g,a,{scale:hp,type:Math.floor(m/4),hidden:!1}),_.userData.isDiscard=!0,_.userData.absSeat=r,_.userData.riverIndex=d}}let s=e.lastDiscard;if(s&&!e.claimOptions){let r=e.discards?.[s.seat]?.indexOf(s.tileId)??-1;if(r>=0){let a=((s.seat-n)%4+4)%4,o=r%Fs,l=Math.floor(r/Fs),c=(o-(Fs-1)/2)*lp,d=dp+l*cp,[h,u]=fp(a,c,d);this.lastDiscardMarker.position.set(h,Xt+.038,u),this.lastDiscardMarker.rotation.z=-(a*Math.PI)/2,this.lastDiscardMarker.visible=!0}}this.selectedTileId!=null&&!this.handMap.has(this.selectedTileId)&&(this.selectedTileId=null,this.selectionMarker.visible=!1),this._syncSelectionMarker()}_syncSelectionMarker(){let e=this.selectedTileId!=null?this.handMap.get(this.selectedTileId):null;if(!e){this.selectionMarker.visible=!1;return}this.selectionMarker.visible=!0,this.selectionMarker.position.x=e.position.x,this.selectionMarker.position.z=e.position.z,this.selectionMarker.position.y=Xt+.038}setSelectedTile(e){this.selectedTileId=e!=null&&this.handMap.has(e)?e:null,this._syncSelectionMarker()}setHoveredTile(e){this.hoveredTileId=e}setAmbient(e="hero"){if(!this.initialized)return;this.cameraMode=e==="lobby"||e==="room"?e:"hero",this.userYaw=0,this.selectedTileId=null,this.hoveredTileId=null,this.handTileObjects=[],this.handMap.clear();let t=x1();this.lastView=t,this.lastMeta={youSeat:0},this.renderView(t,{youSeat:0});for(let n of this.handTileObjects)n.userData.interactive=!1;this.handTileObjects=[],this._updateCameraGoal(!0),this.canvas.style.cursor="grab"}setGameView(e,t){if(!this.initialized)return;let n=this.cameraMode==="game";this.cameraMode="game",n||(this.userYaw=0),this.renderView(e,t),n?this._updateCameraGoal(!1):this._updateCameraGoal(!0)}setCameraMode(e){if(!this.initialized)return;let t=this.cameraMode==="game";this.cameraMode=e==="game"?"game":e==="lobby"?"lobby":"hero",(this.cameraMode!=="game"||!t)&&(this.userYaw=0),this._updateCameraGoal(!0)}resetCamera(){this.userYaw=0}_baseCamera(e,t){if(e==="hero"){let s=Math.max(1,.98/Math.max(t,.35));return{pos:new D(4.9*s,5.65*s,9.35*s),target:new D(-.45,.05,.15),fov:36}}if(e==="lobby"||e==="room"){let s=Math.max(1,1.03/Math.max(t,.35));return{pos:new D(.2,9*s,10.7*s),target:new D(0,0,.25),fov:38}}let n=Math.max(1,1.06/Math.max(t,.35));return{pos:new D(0,10.35*n,11.35*n),target:new D(0,-.18,.34),fov:38}}_updateCameraGoal(e=!1){let t=this.width||window.innerWidth,n=this.height||window.innerHeight,s=t/Math.max(1,n),r=this._baseCamera(this.cameraMode,s);this.cameraGoal.base=r,this.cameraGoal.pos.copy(r.pos),this.cameraGoal.target.copy(r.target),this.camera.fov=r.fov,this.camera.updateProjectionMatrix(),e&&(this.camera.position.copy(r.pos),this.camera.lookAt(r.target))}_resize(){if(!this.renderer)return;let e=window.innerWidth,t=window.innerHeight;this.width=e,this.height=t,this.renderer.setPixelRatio(this.lite?.5:Math.min(window.devicePixelRatio||1,e<760?1.8:2)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this._updateCameraGoal(!1)}_bindPointerEvents(){let e=this.canvas;e.addEventListener("pointerdown",n=>{if(n.button===0){this.pointerDown={x:n.clientX,y:n.clientY,yaw:this.userYaw},this.pointerMoved=!1,this.isDragging=!0,e.style.cursor="grabbing";try{e.setPointerCapture(n.pointerId)}catch{}}}),e.addEventListener("pointermove",n=>{if(this.pointerDown){let s=n.clientX-this.pointerDown.x,r=n.clientY-this.pointerDown.y;if(Math.abs(s)+Math.abs(r)>5&&(this.pointerMoved=!0),this.pointerMoved){let a=this.cameraMode==="game"?.5:.62;this.userYaw=pp(this.pointerDown.yaw-s*.0036,-a,a)}return}this._updateHover(n)});let t=(n,s=!1)=>{if(!this.pointerDown)return;let r=this.pointerMoved;this.pointerDown=null,this.pointerMoved=!1,this.isDragging=!1,e.style.cursor=this.cameraMode==="game"?"default":"grab";try{e.releasePointerCapture(n.pointerId)}catch{}!r&&!s?this._handleClick(n):this._updateHover(n)};e.addEventListener("pointerup",n=>t(n,!1)),e.addEventListener("pointercancel",n=>t(n,!0)),e.addEventListener("pointerleave",()=>{this.pointerDown||(this.hoveredTileId=null)}),e.addEventListener("dblclick",()=>{this.userYaw=0}),e.addEventListener("wheel",n=>{this.cameraMode==="game"&&n.preventDefault()},{passive:!1})}_raycast(e){if(!this.handTileObjects.length)return null;let t=this.canvas.getBoundingClientRect();this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);let n=this.raycaster.intersectObjects(this.handTileObjects,!0);for(let s of n){let r=s.object;for(;r&&r.userData?.tileId==null;)r=r.parent;if(r&&r.userData.tileId!=null)return r}return null}_updateHover(e){if(this.cameraMode!=="game"){this.hoveredTileId=null,this.canvas.style.cursor="grab";return}let t=this._raycast(e);this.hoveredTileId=t?t.userData.tileId:null,this.canvas.style.cursor=t?"pointer":"grab"}_handleClick(e){if(this.cameraMode!=="game")return;let t=this._raycast(e);t&&t.userData.tileId!=null&&(this.onTileClick(t.userData.tileId),this._updateHover(e))}projectTile(e){let t=this.handMap.get(e);if(!t||!this.camera)return null;let n=this.canvas.getBoundingClientRect(),s=new D;return t.getWorldPosition(s),s.y+=.02,s.project(this.camera),{x:n.left+(s.x*.5+.5)*n.width,y:n.top+(-s.y*.5+.5)*n.height,visible:s.z<1}}_tick(e){if(document.hidden)return;let t=e/1e3,n=this.lastT?Math.min(.05,t-this.lastT):.016;this.lastT=t,this.time=t;let s=this.cameraGoal.base||this._baseCamera(this.cameraMode,1.6),r=this.reducedMotion?0:Math.sin(t*.17)*(this.cameraMode==="game"?.012:.032),a=this.userYaw+r,o=new D().subVectors(s.pos,s.target);o.applyAxisAngle(new D(0,1,0),a);let l=new D().addVectors(s.target,o),c=1-Math.exp(-n*3.6);this.camera.position.distanceTo(l)>.008?this.camera.position.lerp(l,c):this.camera.position.copy(l),this.camera.lookAt(s.target),this.camera.updateMatrixWorld();let d=1-Math.exp(-n*5.5);if(Math.abs(this.arrowAngle-this.arrowTarget)>.002?this.arrowAngle+=(this.arrowTarget-this.arrowAngle)*d:this.arrowAngle=this.arrowTarget,this.arrowGroup&&(this.arrowGroup.rotation.y=this.arrowAngle),this.gems)for(let h=0;h<this.gems.length;h++){let u=this.gems[h];u.mesh.rotation.y+=n*.35,u.mat.emissiveIntensity=.35+.15*Math.sin(t*1.3+h*1.4)}if(this.handTileObjects.length>0){let h=1-Math.exp(-n*15);for(let u of this.handTileObjects){let p=u.userData.tileId,g=0;p===this.selectedTileId?g=.17:p===this.hoveredTileId&&(g=.055),u.userData.lift+=(g-u.userData.lift)*h,u.position.y=u.userData.baseY+u.userData.lift}}if(this.selectionMarker.visible){let h=this.selectedTileId!=null?this.handMap.get(this.selectedTileId):null;h&&(this.selectionMarker.position.x=h.position.x,this.selectionMarker.position.z=h.position.z,this.selectionMarker.material.opacity=.68+.18*Math.sin(t*4.2))}if(this.lastDiscardMarker.visible&&(this.lastDiscardMarker.material.opacity=.33+.13*Math.sin(t*2.6+.5)),this.dust){let h=this.dust.geometry.attributes.position.array;for(let u=0;u<this.dustData.length;u++){let p=this.dustData[u],g=p.y+t*p.speed*(this.reducedMotion?0:1);g>7.8&&(g=.2+(g-.2)%7.6),h[u*3]=p.x+Math.sin(t*.32+p.phase)*p.sway,h[u*3+1]=g,h[u*3+2]=p.z+Math.cos(t*.25+p.phase)*p.sway*.7}this.dust.geometry.attributes.position.needsUpdate=!0}if(this.lampLights)for(let h of this.lampLights){let u=.88+.12*Math.sin(t*2.1+h.phase)*Math.sin(t*.8+h.phase*2);h.orbMat.emissiveIntensity=2.9*u+.2,h.haloMat.opacity=.68*u+.12,h.light.intensity=42*u}this.renderer.render(this.scene,this.camera)}};var xp="maj_audio_prefs_v1",fl=i=>440*2**((i-69)/12),ml=i=>Math.min(1,Math.max(0,Number(i)||0)),b1={Dmaj9:{bass:38,pad:[57,61,64,66]},Bm9:{bass:35,pad:[57,59,62,66]},Em9:{bass:40,pad:[55,59,62,66]},A13:{bass:33,pad:[55,59,61,66]},"F#m9":{bass:30,pad:[56,61,64,69]},A7sus:{bass:33,pad:[55,62,64,69]},Gmaj9:{bass:31,pad:[54,59,62,66]}},_1=["Dmaj9","Bm9","Em9","A13","F#m9","Bm9","Em9","A7sus","Dmaj9","Bm9","Gmaj9","A13","F#m9","Bm9","Em9","A7sus"],v1=[[[0,69,2,.78],[2,71,1,.7],[3,74,3,.8],[6,78,1,.66],[8,76,2,.76],[10,74,2,.7],[12,69,3,.68]],[[0,71,2,.76],[2,74,1,.68],[3,76,3,.76],[6,78,2,.72],[8,81,2,.78],[10,78,1,.66],[11,76,3,.7],[14,74,1,.6]],[[0,76,2,.76],[2,74,1,.66],[3,71,3,.72],[6,69,1,.62],[7,71,1,.66],[8,74,2,.74],[10,76,2,.7],[12,78,2,.74],[14,76,1,.66],[15,74,1,.6]],[[0,73,2,.76],[2,71,1,.68],[3,69,3,.7],[6,66,2,.64],[8,64,2,.66],[10,66,1,.66],[11,69,1,.68],[12,71,2,.7],[14,69,2,.64]],[[0,66,2,.72],[2,69,1,.66],[3,73,3,.74],[6,76,1,.68],[7,78,1,.74],[8,76,2,.72],[10,73,1,.64],[11,69,3,.68],[14,71,1,.64]],[[0,74,3,.76],[3,76,1,.68],[4,78,2,.74],[6,76,1,.66],[7,74,1,.68],[8,71,2,.72],[10,69,2,.64],[12,71,1,.66],[13,74,1,.68],[14,76,2,.72]],[[0,78,2,.78],[2,76,1,.7],[3,74,3,.72],[6,71,2,.66],[8,74,2,.7],[10,76,1,.68],[11,78,2,.74],[13,81,2,.78],[15,78,1,.64]],[[0,76,3,.76],[3,74,1,.66],[4,71,2,.7],[6,69,1,.64],[7,71,1,.66],[8,73,2,.74],[10,76,2,.72],[12,78,1,.7],[13,76,3,.74]],[[0,74,2,.8],[2,76,1,.68],[3,78,2,.76],[5,81,1,.72],[6,78,1,.66],[7,76,1,.68],[8,74,3,.76],[11,69,1,.62],[12,71,1,.66],[13,74,3,.72]],[[0,78,2,.78],[2,76,1,.68],[3,74,2,.72],[5,71,1,.66],[6,74,1,.66],[7,76,1,.68],[8,78,2,.76],[10,81,2,.76],[12,78,3,.72],[15,76,1,.6]],[[0,74,2,.76],[2,71,1,.66],[3,74,2,.72],[5,76,1,.66],[6,78,2,.74],[8,81,2,.76],[10,78,1,.68],[11,76,3,.72],[14,74,2,.66]],[[0,76,2,.76],[2,73,1,.68],[3,69,2,.66],[5,71,1,.66],[6,73,2,.74],[8,74,1,.68],[9,76,1,.7],[10,78,2,.76],[12,76,2,.72],[14,73,2,.64]],[[0,69,2,.68],[2,73,1,.66],[3,76,3,.74],[6,78,2,.76],[8,76,1,.68],[9,73,1,.66],[10,69,2,.66],[12,71,1,.64],[13,73,1,.66],[14,76,2,.7]],[[0,74,2,.74],[2,76,1,.68],[3,78,3,.76],[6,81,2,.78],[8,78,1,.7],[9,76,1,.68],[10,74,2,.72],[12,71,2,.66],[14,74,2,.66]],[[0,76,2,.74],[2,78,1,.68],[3,76,1,.66],[4,74,3,.72],[7,71,1,.64],[8,74,1,.66],[9,76,1,.68],[10,78,2,.74],[12,76,2,.72],[14,74,2,.66]],[[0,71,2,.7],[2,74,1,.66],[3,76,3,.74],[6,78,1,.7],[7,76,1,.68],[8,73,2,.72],[10,69,2,.64],[12,71,1,.64],[13,73,1,.66],[14,76,2,.7]]],y1=["Gmaj9","Em9","Cmaj9","Dadd9","Bm7","Em7","Cmaj9","Dsus2"],M1={Gmaj9:{bass:31,pad:[54,59,62,66],tones:[66,71,74,78]},Em9:{bass:40,pad:[55,59,62,66],tones:[67,71,74,78]},Cmaj9:{bass:36,pad:[52,55,59,62],tones:[64,67,71,74]},Dadd9:{bass:38,pad:[54,57,62,66],tones:[66,69,74,76]},Bm7:{bass:35,pad:[54,57,59,62],tones:[66,69,71,74]},Em7:{bass:40,pad:[55,59,62,67],tones:[67,71,74,79]},Dsus2:{bass:38,pad:[57,62,64,69],tones:[69,74,76,81]}},S1=[[[0,74,4,.64],[4,76,2,.54],[6,79,4,.58],[10,78,2,.5],[12,74,4,.52]],[[0,76,4,.6],[4,74,2,.5],[6,71,4,.54],[10,69,2,.5],[12,71,4,.52]],[[0,79,4,.62],[4,76,2,.52],[6,74,2,.5],[8,72,4,.5],[12,76,4,.54]],[[0,78,4,.58],[4,76,2,.5],[6,74,4,.54],[10,69,2,.48],[12,74,4,.52]],[[0,71,4,.56],[4,74,2,.5],[6,78,4,.58],[10,76,2,.5],[12,74,4,.52]],[[0,76,4,.56],[4,79,2,.52],[6,78,4,.56],[10,76,2,.5],[12,71,4,.52]],[[0,76,4,.58],[4,79,2,.52],[6,84,4,.56],[10,83,2,.5],[12,79,4,.54]],[[0,81,4,.56],[4,78,2,.5],[6,74,4,.52],[10,76,2,.5],[12,74,4,.5]]];function qt(i,e,t){for(let n of t)i.push({inst:e,...n})}function w1(){{let t=[];for(let n=0;n<16;n++){let s=n*16,r=b1[_1[n]];for(let a of r.pad)qt(t,"pad",[{step:s,midi:a,dur:16,vel:.052}]);qt(t,"bass",[{step:s,midi:r.bass,dur:5,vel:.56},{step:s+6,midi:r.bass,dur:2,vel:.33},{step:s+8,midi:n%4===3?r.bass+7:r.bass,dur:4,vel:.45},{step:s+12,midi:n%2===1?r.bass+7:r.bass,dur:3,vel:.35}]);for(let[a,o,l,c]of v1[n])qt(t,"pluck",[{step:s+a,midi:o,dur:l,vel:c}]);for(let a=0;a<16;a++){let o=a%4===2?.125:a%2===0?.055:.025;qt(t,"shaker",[{step:s+a,vel:o}])}qt(t,"kick",[{step:s,vel:.28},{step:s+8,vel:.22}]),qt(t,"rim",[{step:s+4,vel:.14},{step:s+12,vel:.125}]),n%4===0&&qt(t,"bell",[{step:s,midi:r.pad[3]+12,dur:12,vel:.095},{step:s+8,midi:r.pad[2]+12,dur:8,vel:.07}]),n===15&&qt(t,"rim",[{step:s+14,vel:.1},{step:s+15,vel:.12}])}this._shanghai={key:"shanghai",name:"\u591C\u4E0A\u6D77 \xB7 \u96C0\u8E8D",caption:"\u57CE\u5E02\u7235\u58EB \xB7 92 BPM",bpm:92,steps:256,events:t}}{let t=[],n=[0,1,2,3,2,1,2,1];for(let s=0;s<8;s++){let r=s*16,a=M1[y1[s]];for(let o of a.pad)qt(t,"pad",[{step:r,midi:o,dur:16,vel:.06}]);qt(t,"bass",[{step:r,midi:a.bass,dur:8,vel:.45},{step:r+8,midi:s%2===1?a.bass+7:a.bass,dur:7,vel:.3}]),n.forEach((o,l)=>{qt(t,"pluck",[{step:r+l*2,midi:a.tones[o],dur:3,vel:[.4,.28,.34,.27,.36,.28,.33,.25][l]}])});for(let[o,l,c,d]of S1[s])qt(t,"pluck",[{step:r+o,midi:l,dur:c,vel:d}]);qt(t,"kick",[{step:r,vel:.15},{step:r+8,vel:.11}]),qt(t,"rim",[{step:r+4,vel:.06},{step:r+12,vel:.055}]);for(let o of[2,6,10,14])qt(t,"shaker",[{step:r+o,vel:.038}]);if(s%2===0){let o=[86,83,84,86][s/2]??86;qt(t,"bell",[{step:r+8,midi:o,dur:12,vel:.075}])}}this._moon={key:"moon",name:"\u6708\u4E0B\u7389\u76E4",caption:"\u570B\u98A8\u6C1B\u570D \xB7 72 BPM",bpm:72,steps:128,events:t}}}function bp(i){let e=Array.from({length:i.steps},()=>[]);for(let t of i.events)t.step>=0&&t.step<i.steps&&e[t.step].push(t);return{...i,byStep:e}}var gl=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.musicVolume=.46,this.sfxVolume=.72,this.trackId="shanghai",this.timer=null,this.currentStep=0,this.nextTime=0,this.tracks={},this.available=!1,this._listeners=new Set,this._unlockBound=!1,this._loadPrefs(),w1.call(this),this.tracks.shanghai=bp(this._shanghai),this.tracks.moon=bp(this._moon),this._bindUnlock()}onChange(e){return this._listeners.add(e),()=>this._listeners.delete(e)}_emit(){for(let e of this._listeners)try{e(this.getState())}catch{}}getState(){return{available:this.available,ready:!!this.ctx,running:this.ctx?.state==="running",musicOn:this.musicOn,sfxOn:this.sfxOn,musicVolume:this.musicVolume,sfxVolume:this.sfxVolume,trackId:this.trackId,trackName:this.tracks[this.trackId]?.name||""}}_loadPrefs(){try{let e=localStorage.getItem(xp);if(!e)return;let t=JSON.parse(e);t&&typeof t=="object"&&(typeof t.musicOn=="boolean"&&(this.musicOn=t.musicOn),typeof t.sfxOn=="boolean"&&(this.sfxOn=t.sfxOn),typeof t.musicVolume=="number"&&(this.musicVolume=ml(t.musicVolume)),typeof t.sfxVolume=="number"&&(this.sfxVolume=ml(t.sfxVolume)),(t.trackId==="shanghai"||t.trackId==="moon")&&(this.trackId=t.trackId))}catch{}}_savePrefs(){try{localStorage.setItem(xp,JSON.stringify({musicOn:this.musicOn,sfxOn:this.sfxOn,musicVolume:this.musicVolume,sfxVolume:this.sfxVolume,trackId:this.trackId}))}catch{}}_bindUnlock(){if(this._unlockBound)return;this._unlockBound=!0;let e=()=>{this.unlock().catch(()=>{})};document.addEventListener("pointerdown",e,{capture:!0,passive:!0}),document.addEventListener("keydown",e,{capture:!0})}async unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return this.available=!1,this._emit(),!1;try{this._initContext(new e),this.available=!0}catch(t){return console.warn("Web Audio unavailable:",t),this.available=!1,this._emit(),!1}}if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}return this._applyVolumes(),this.musicOn&&this._ensureScheduler(),this._emit(),this.ctx.state==="running"}_initContext(e){this.ctx=e,this.master=e.createGain(),this.master.gain.value=.9,this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-18,this.compressor.knee.value=16,this.compressor.ratio.value=3,this.compressor.attack.value=.008,this.compressor.release.value=.24,this.master.connect(this.compressor),this.compressor.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master),this.musicIn=e.createGain(),this.musicIn.gain.value=1,this.musicIn.connect(this.musicGain),this.convolver=e.createConvolver(),this.convolver.buffer=this._makeImpulse(2.6,2.8),this.musicWet=e.createGain(),this.musicWet.gain.value=.36,this.musicIn.connect(this.convolver),this.convolver.connect(this.musicWet),this.musicWet.connect(this.musicGain),this.sfxGain=e.createGain(),this.sfxGain.gain.value=0,this.sfxGain.connect(this.master);let t=e.sampleRate,n=e.createBuffer(1,t,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;this.noiseBuffer=n,document.addEventListener("visibilitychange",()=>{document.hidden?this._stopScheduler():this.ctx&&this.ctx.state==="running"&&this.musicOn&&this._ensureScheduler()})}_makeImpulse(e=2.4,t=2.8){let n=this.ctx.sampleRate,s=Math.floor(n*e),r=this.ctx.createBuffer(2,s,n);for(let a=0;a<2;a++){let o=r.getChannelData(a),l=0;for(let c=0;c<s;c++){let d=c/s,h=Math.random()*2-1;l=l*.55+h*.45,o[c]=l*(1-d)**t*(c<n*.012?c/(n*.012):1)}}return r}_applyVolumes(){if(!this.ctx)return;let e=this.ctx.currentTime,t=this.musicOn?this.musicVolume:0,n=this.sfxOn?this.sfxVolume:0;this.musicGain.gain.setTargetAtTime(t,e,.045),this.sfxGain.gain.setTargetAtTime(n,e,.03)}async setMusicEnabled(e){this.musicOn=!!e,this._savePrefs(),this.musicOn?this.ctx?(this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this._applyVolumes(),this._ensureScheduler()):await this.unlock():(this._stopScheduler(),this._applyVolumes()),this._emit()}toggleMusic(){return this.setMusicEnabled(!this.musicOn)}async setSfxEnabled(e){this.sfxOn=!!e,this.sfxOn&&!this.ctx&&await this.unlock(),this._applyVolumes(),this._savePrefs(),this._emit()}toggleSfx(){return this.setSfxEnabled(!this.sfxOn)}setMusicVolume(e){this.musicVolume=ml(e),this._applyVolumes(),this._savePrefs(),this._emit()}setSfxVolume(e){this.sfxVolume=ml(e),this._applyVolumes(),this._savePrefs(),this._emit()}async setTrack(e){!this.tracks[e]||e===this.trackId||(this.trackId=e,this.currentStep=0,this._savePrefs(),this.musicOn&&this.ctx&&(this.timer?this.nextTime=this.ctx.currentTime+.08:this._ensureScheduler()),this._emit())}_ensureScheduler(){!this.ctx||this.timer||document.hidden||!this.musicOn||this.ctx.state==="running"&&(this.nextTime=Math.max(this.nextTime,this.ctx.currentTime+.07),this.nextTime<this.ctx.currentTime+.02&&(this.nextTime=this.ctx.currentTime+.07),this.timer=setInterval(()=>this._schedulerTick(),28))}_stopScheduler(){this.timer&&(clearInterval(this.timer),this.timer=null)}_schedulerTick(){let e=this.ctx,t=this.tracks[this.trackId];if(!e||!t||e.state!=="running"||!this.musicOn)return;this.nextTime<e.currentTime&&(this.nextTime=e.currentTime+.065);let n=60/t.bpm/4,s=0;for(;this.nextTime<e.currentTime+.16&&s<32;){s++;let r=this.currentStep%t.steps,a=t.byStep[r];if(a)for(let o of a)try{this._scheduleMusicEvent(o,this.nextTime,n,t)}catch{}this.nextTime+=n,this.currentStep=(r+1)%t.steps}}_scheduleMusicEvent(e,t,n,s){let r=(e.dur||2)*n;switch(e.inst){case"pad":this._playPad(e.midi,t,r,e.vel);break;case"bass":this._playBass(e.midi,t,r,e.vel);break;case"pluck":this._playPluck(e.midi,t,r,e.vel);break;case"bell":this._playBell(e.midi,t,e.vel,Math.max(.9,r));break;case"kick":this._playKick(t,e.vel);break;case"shaker":this._playShaker(t,e.vel);break;case"rim":this._playRim(t,e.vel);break;default:break}}_osc(e,t,n,s,r,a=0){let o=this.ctx.createOscillator();return o.type=e,o.frequency.setValueAtTime(t,n),a&&o.detune.setValueAtTime(a,n),o.connect(r),o.start(n),o.stop(s),o}_playPad(e,t,n,s){let r=this.ctx,a=fl(e),o=r.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(s,t+Math.min(.65,n*.3)),o.gain.setValueAtTime(s,t+Math.max(.05,n-.08)),o.gain.exponentialRampToValueAtTime(1e-4,t+n+1.05),o.connect(this.musicIn);let l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=870,l.Q.value=.35,l.connect(o),this._osc("triangle",a,t,t+n+1.08,l,-4),this._osc("triangle",a,t,t+n+1.08,l,4);let c=r.createGain();c.gain.value=.38,c.connect(l),this._osc("sine",a,t,t+n+1.08,c)}_playPluck(e,t,n,s){let r=this.ctx,a=fl(e),o=r.createGain(),l=s*.3,c=Math.max(.55,n*1.6+.28);o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(l,t+.008),o.gain.exponentialRampToValueAtTime(1e-4,t+c),o.connect(this.musicIn);let d=r.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(3e3,t),d.frequency.exponentialRampToValueAtTime(1400,t+c),d.Q.value=.6,d.connect(o);let h=this._osc("triangle",a,t,t+c+.04,d);h.detune.setValueAtTime(3,t),h.detune.exponentialRampToValueAtTime(0,t+.1);let u=r.createGain();u.gain.value=.16,u.connect(d),this._osc("sine",a*2,t,t+c+.04,u);let p=r.createGain();p.gain.value=.035,p.connect(d),this._osc("sine",a*3,t,t+Math.min(c,.6),p)}_playBell(e,t,n,s=1.5){let r=this.ctx,a=fl(e),o=r.createGain(),l=Math.max(1.2,s);o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(n*.55,t+.006),o.gain.exponentialRampToValueAtTime(1e-4,t+l),o.connect(this.musicIn),this._osc("sine",a,t,t+l+.05,o);let c=r.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(n*.17,t+.004),c.gain.exponentialRampToValueAtTime(1e-4,t+l*.55),c.connect(this.musicIn),this._osc("sine",a*2.76,t,t+l*.6,c);let d=r.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(n*.07,t+.004),d.gain.exponentialRampToValueAtTime(1e-4,t+l*.32),d.connect(this.musicIn),this._osc("sine",a*5.4,t,t+l*.38,d)}_playBass(e,t,n,s){let r=this.ctx,a=fl(e),o=r.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(s*.52,t+.02),o.gain.linearRampToValueAtTime(s*.34,t+Math.min(.3,n*.8)),o.gain.setValueAtTime(s*.34,t+Math.max(.03,n-.06)),o.gain.exponentialRampToValueAtTime(1e-4,t+n+.16),o.connect(this.musicIn);let l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=420,l.Q.value=.6,l.connect(o),this._osc("sine",a,t,t+n+.18,l);let c=r.createGain();c.gain.value=.22,c.connect(l),this._osc("triangle",a,t,t+n+.18,c)}_playKick(e,t){let n=this.ctx,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(118,e),s.frequency.exponentialRampToValueAtTime(43,e+.13);let r=n.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(t*.62,e+.008),r.gain.exponentialRampToValueAtTime(1e-4,e+.27),s.connect(r),r.connect(this.musicIn),s.start(e),s.stop(e+.3)}_noiseSource(e,t){let n=this.ctx.createBufferSource();return n.buffer=this.noiseBuffer,n.loop=!0,n.start(t,Math.random()*.5,e+.03),n}_playShaker(e,t){let n=this.ctx,s=this._noiseSource(.075,e),r=n.createBiquadFilter();r.type="highpass",r.frequency.value=5600;let a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t*.85,e+.012),a.gain.exponentialRampToValueAtTime(1e-4,e+.065),s.connect(r),r.connect(a),a.connect(this.musicIn)}_playRim(e,t){let n=this.ctx,s=this._noiseSource(.07,e),r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=1700,r.Q.value=2.2;let a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t*.9,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+.055),s.connect(r),r.connect(a),a.connect(this.musicIn);let o=n.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(t*.28,e+.003),o.gain.exponentialRampToValueAtTime(1e-4,e+.06),o.connect(this.musicIn),this._osc("triangle",880,e,e+.07,o)}_sfxTone({freq:e,to:t,type:n="sine",dur:s=.2,attack:r=.005,gain:a=.15,delay:o=0,filterFreq:l=null,q:c=.8}){let d=this.ctx,h=d.currentTime+o,u=d.createOscillator();u.type=n,u.frequency.setValueAtTime(e,h),t&&u.frequency.exponentialRampToValueAtTime(Math.max(20,t),h+s);let p=d.createGain();if(p.gain.setValueAtTime(1e-4,h),p.gain.linearRampToValueAtTime(a,h+r),p.gain.exponentialRampToValueAtTime(1e-4,h+s+.02),l){let g=d.createBiquadFilter();g.type="lowpass",g.frequency.value=l,g.Q.value=c,u.connect(g),g.connect(p)}else u.connect(p);p.connect(this.sfxGain),u.start(h),u.stop(h+s+.05)}_sfxNoise({dur:e=.07,type:t="bandpass",freq:n=1800,toFreq:s=null,q:r=.9,gain:a=.18,attack:o=.003,delay:l=0}){let c=this.ctx,d=c.currentTime+l,h=this._noiseSource(e+.02,d),u=c.createBiquadFilter();u.type=t,u.frequency.setValueAtTime(n,d),s&&u.frequency.exponentialRampToValueAtTime(s,d+e),u.Q.value=r;let p=c.createGain();p.gain.setValueAtTime(1e-4,d),p.gain.linearRampToValueAtTime(a,d+o),p.gain.exponentialRampToValueAtTime(1e-4,d+e),h.connect(u),u.connect(p),p.connect(this.sfxGain)}_sfxClack(e=0,t=1,n=.26){this._sfxNoise({dur:.055,freq:1550*t,toFreq:900*t,q:1.1,gain:n,delay:e}),this._sfxTone({freq:210*t,to:105*t,dur:.07,gain:n*.75,delay:e}),this._sfxNoise({dur:.03,type:"highpass",freq:3600,gain:n*.35,delay:e+.008})}_sfxPluck(e,t,n=.45,s=.12,r="triangle"){this._sfxTone({freq:e,type:r,dur:n,gain:s,delay:t,attack:.006,filterFreq:3600}),this._sfxTone({freq:e*2,type:"sine",dur:n*.55,gain:s*.25,delay:t,attack:.004})}playSfx(e,t={}){if(!(!this.sfxOn||!this.ctx||this.ctx.state!=="running"))try{switch(e){case"click":this._sfxTone({freq:760,to:620,type:"sine",dur:.055,gain:.07}),this._sfxNoise({dur:.025,type:"highpass",freq:3e3,gain:.035});break;case"select":this._sfxClack(0,1.65,.115),this._sfxTone({freq:1040,to:880,dur:.06,gain:.035,type:"sine"});break;case"discard":this._sfxClack(0,.94+Math.random()*.1,.29);break;case"draw":this._sfxNoise({dur:.07,freq:800,toFreq:2600,q:.7,gain:.065}),this._sfxTone({freq:1320,dur:.045,gain:.03,type:"sine",delay:.02});break;case"deal":{[74,78,81,86,90].forEach((s,r)=>this._sfxPluck(440*2**((s-69)/12),r*.055,.32,.085)),this._sfxNoise({dur:.3,type:"highpass",freq:2500,gain:.05,attack:.03});break}case"peng":this._sfxClack(0,.9,.32),this._sfxClack(.09,1,.2),this._sfxPluck(293.66,.02,.34,.11),this._sfxPluck(440,.07,.36,.1),this._sfxPluck(587.33,.12,.42,.1);break;case"gang":this._sfxTone({freq:108,to:46,dur:.32,gain:.28,type:"sine"}),this._sfxClack(0,.78,.34),this._sfxClack(.12,.9,.25),this._sfxNoise({dur:.5,freq:1900,toFreq:5200,type:"bandpass",q:.6,gain:.07,attack:.025}),this._sfxPluck(392,.1,.5,.11);break;case"chow":this._sfxClack(0,1.3,.18),this._sfxPluck(523.25,0,.25,.085),this._sfxPluck(659.25,.07,.28,.085),this._sfxPluck(783.99,.14,.32,.09);break;case"hu":case"win":{let n=t&&t.soft?.62:1;[523.25,659.25,783.99,1046.5,1318.5,1567.98].forEach((r,a)=>{this._sfxPluck(r,a*.07,.58,.12*n),this._sfxTone({freq:r*2,type:"sine",dur:.32,gain:.023*n,delay:a*.07+.004})}),this._sfxTone({freq:130.81,type:"triangle",dur:1.3,gain:.12*n,attack:.02,delay:.02}),this._sfxTone({freq:196,type:"sine",dur:1.25,gain:.085*n,attack:.03,delay:.02}),this._sfxTone({freq:261.63,type:"triangle",dur:1.2,gain:.065*n,attack:.04,delay:.02}),this._sfxNoise({dur:1.1,type:"highpass",freq:4200,gain:.035*n,attack:.12});break}case"drawgame":this._sfxTone({freq:392,dur:.5,gain:.09,type:"sine"}),this._sfxTone({freq:329.63,dur:.6,gain:.08,type:"sine",delay:.2}),this._sfxNoise({dur:.6,freq:700,toFreq:220,q:.5,gain:.06});break;case"turn":this._sfxTone({freq:1174.66,dur:.28,gain:.055,type:"sine"}),this._sfxTone({freq:1760,dur:.3,gain:.035,type:"sine",delay:.055});break;case"join":this._sfxPluck(659.25,0,.28,.08),this._sfxPluck(880,.09,.36,.085);break;case"tick":this._sfxTone({freq:1300,dur:.032,gain:.04,type:"square",filterFreq:2600});break;case"error":this._sfxTone({freq:170,to:120,dur:.14,gain:.11,type:"sawtooth",filterFreq:700}),this._sfxTone({freq:150,to:105,dur:.16,gain:.09,type:"sawtooth",filterFreq:650,delay:.1});break;default:break}}catch{}}};var T1=["\u6771","\u5357","\u897F","\u5317"],E1=["\u4E2D","\u767C","\u767D"];var xd=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u4E03","\u516B","\u4E5D"],nn=Object.freeze(Array.from({length:34},(i,e)=>e<9?`${xd[e]}\u842C`:e<18?`${xd[e-9]}\u7B52`:e<27?`${xd[e-18]}\u689D`:e<31?T1[e-27]+"\u98A8":E1[e-31]));function bi(i){return Math.floor(i/4)}function _p(i){let e=new Array(34).fill(0);for(let t of i)e[bi(t)]++;return e}function A1(i,e){let t=i,n=0;function s(r,a,o,l){for(;r<34&&t[r]===0;)r++;if(r>=34){let c=Math.min(o,Math.max(0,e-a)),d=2*a+c+(l?1:0);d>n&&(n=d);return}if(t[r]--,s(r,a,o,l),t[r]++,t[r]>=3&&a<e&&(t[r]-=3,s(r,a+1,o,l),t[r]+=3),a<e&&r<27&&r%9<=6&&t[r+1]>0&&t[r+2]>0&&(t[r]--,t[r+1]--,t[r+2]--,s(r,a+1,o,l),t[r]++,t[r+1]++,t[r+2]++),t[r]>=2&&(t[r]-=2,l||s(r,a,o,!0),a+o<e&&s(r,a,o+1,l),t[r]+=2),a+o<e&&r<27){let c=r%9;c<=7&&t[r+1]>0&&(t[r]--,t[r+1]--,s(r,a,o+1,l),t[r]++,t[r+1]++),c<=6&&t[r+2]>0&&(t[r]--,t[r+2]--,s(r,a,o+1,l),t[r]++,t[r+2]++)}}return s(0,0,0,!1),2*e-n}function C1(i){let e=0;for(let t=0;t<34;t++){let n=i[t];if(!n)continue;let s=Math.floor(n/3),r=n%3;if(e+=s*6,r===2)e+=3;else if(r===1)if(t<27){let a=t%9;e+=a>=2&&a<=6?1.4:.7}else e+=.15}for(let t=0;t<27;t++)t%9<=7&&i[t]>0&&i[t+1]>0&&(e+=.9),t%9<=6&&i[t]>0&&i[t+2]>0&&(e+=.45);return e}function vp(i,e=0,t=Math.random){let n=5-e,s=_p(i),r=[];for(let h=0;h<34;h++){if(s[h]===0)continue;s[h]--;let u=A1(s,n),p=C1(s);s[h]++,r.push({t:h,shanten:u,flex:p})}r.sort((h,u)=>h.shanten!==u.shanten?h.shanten-u.shanten:u.flex-h.flex);let a=r[0].shanten,o=r[0].flex,l=r.filter(h=>h.shanten===a&&h.flex>=o-.75),c=l[Math.floor(t()*l.length)]||r[0];if(l.length===1&&t()<.06&&r.length>1){let h=r.find(u=>u!==c&&u.shanten===a);h&&(c=h)}return i.find(h=>bi(h)===c.t)??i[i.length-1]}var bd=[{id:"jade",label:"\u7FE0\u7389"},{id:"crimson",label:"\u80ED\u8102"},{id:"gold",label:"\u938F\u91D1"},{id:"plum",label:"\u591C\u6885"},{id:"ocean",label:"\u6EC4\u6D77"},{id:"ink",label:"\u58A8\u7389"}],Bs=[{id:"manni",name:"\u66FC\u59AE",title:"\u512A\u96C5\u5929\u540E",quote:"\u624B\u6C23\u4E0D\u662F\u7B49\u4F86\u7684\uFF0C\u662F\u6478\u51FA\u4F86\u7684\u3002",avatar:"ai:manni",style:"\u83EF\u9E97\u679C\u65B7\uFF0C\u64C5\u9577\u6C23\u52E2\u5341\u8DB3\u7684\u78B0\u724C\u3002"},{id:"dabao",name:"\u5927\u5BF6",title:"\u958B\u5FC3\u7B11\u5320",quote:"\u8F38\u8D0F\u653E\u5169\u65C1\uFF0C\u7B11\u8072\u64FA\u4E2D\u592E\u3002",avatar:"ai:dabao",style:"\u7B11\u88E1\u85CF\u5200\uFF0C\u7E3D\u5728\u6B61\u7B11\u8072\u4E2D\u6E4A\u6210\u597D\u724C\u3002"},{id:"zhou",name:"\u5468\u5148\u751F",title:"\u5112\u96C5\u667A\u8005",quote:"\u724C\u54C1\u898B\u4EBA\u54C1\uFF0C\u6162\u6162\u4F86\u6BD4\u8F03\u5FEB\u3002",avatar:"ai:zhou",style:"\u6C89\u8457\u51B7\u975C\uFF0C\u6BCF\u4E00\u5F35\u724C\u90FD\u7B97\u5F97\u525B\u525B\u597D\u3002"},{id:"honghong",name:"\u7D05\u7D05",title:"\u9B3C\u99AC\u65B0\u661F",quote:"\u4ECA\u5929\u7684\u624B\u6C23\uFF0C\u8DDF\u6211\u7684\u904B\u52E2\u4E00\u6A23\u65FA\uFF01",avatar:"ai:honghong",style:"\u53E4\u9748\u7CBE\u602A\uFF0C\u4E0D\u6309\u724C\u7406\u51FA\u724C\u7684\u9A5A\u559C\u6D3E\u3002"}],Mp=Object.fromEntries(Bs.map(i=>[i.id,i]));function R1(i){return Mp[i]||Bs[0]}function _i(i,e,t="#2a1a16",n=!1){return n?`<path d="M${i-5} ${e} Q${i} ${e-4} ${i+5} ${e}" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>`:`<ellipse cx="${i}" cy="${e}" rx="2.4" ry="3" fill="${t}"/><circle cx="${i-.8}" cy="${e-1}" r="0.8" fill="#fff"/>`}var yp={manni:`
  <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="av-manni-bg" cx="50%" cy="38%" r="78%"><stop offset="0" stop-color="#ffd6a3"/><stop offset="0.55" stop-color="#c4534f"/><stop offset="1" stop-color="#4d1427"/></radialGradient>
      <linearGradient id="av-manni-dress" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c32739"/><stop offset="1" stop-color="#6e1022"/></linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#av-manni-bg)"/>
    <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,231,180,.55)" stroke-width="1.2" stroke-dasharray="2 5"/>
    <g opacity=".25" stroke="#ffe5b5" stroke-width="1"><path d="M60 0V22M60 98V120M0 60H18M102 60H120M20 20l12 12M88 88l12 12M100 20 88 32M32 88 20 100"/></g>
    <path d="M20 90 C8 58 22 24 60 16 C98 22 112 55 99 96 C90 84 89 62 82 50 L38 50 C31 62 30 84 20 90Z" fill="#1e1216"/>
    <rect x="51" y="77" width="18" height="18" rx="8" fill="#e7b394"/>
    <path d="M14 120 C19 99 39 89 60 89 C81 89 101 99 106 120Z" fill="url(#av-manni-dress)"/>
    <path d="M45 91 Q60 106 75 91" fill="none" stroke="#f0c36b" stroke-width="2.4"/>
    <circle cx="60" cy="105" r="3.2" fill="#f4d48e"/>
    <ellipse cx="60" cy="59" rx="23" ry="28" fill="#f5cfb2"/>
    <path d="M36 55 C28 35 44 20 62 22 C85 20 95 42 85 58 C82 45 72 39 59 41 C48 40 40 45 36 55Z" fill="#24161a"/>
    <path d="M36 55 C30 68 32 80 40 89 C35 76 37 64 41 53Z" fill="#24161a"/>
    <path d="M84 55 C90 68 88 80 80 89 C85 76 83 64 79 53Z" fill="#24161a"/>
    <path d="M45 51 Q50 47.5 55 51 M65 51 Q70 47.5 75 51" fill="none" stroke="#31201e" stroke-width="1.6" stroke-linecap="round"/>
    ${_i(50,58,"#2e1b1a")}
    ${_i(70,58,"#2e1b1a",!0)}
    <path d="M59 62 Q57 67 61 67" fill="none" stroke="#ca977a" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M53 74 Q60 78.5 67 74 Q60 81.5 53 74Z" fill="#b12634"/>
    <path d="M55 74.5 Q60 76 65 74.5" fill="none" stroke="#f6d8c4" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="35" cy="70" r="3.8" fill="#fff0d1"/><circle cx="85" cy="70" r="3.8" fill="#fff0d1"/><circle cx="34" cy="69" r="1.2" fill="#fff"/>
    <g transform="translate(70 23) rotate(12)"><path d="M0 -8 Q2 -2 8 0 Q2 2 0 8 Q-2 2 -8 0 Q-2 -2 0 -8Z" fill="#f5d18b"/><circle r="1.8" fill="#fff3c8"/></g>
    <path d="M25 120 C36 104 46 101 60 106 C74 101 84 104 95 120Z" fill="rgba(255,205,150,.12)"/>
  </svg>`,dabao:`
  <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="av-dabao-bg" cx="46%" cy="36%" r="82%"><stop offset="0" stop-color="#fff0a8"/><stop offset="0.52" stop-color="#4ba68a"/><stop offset="1" stop-color="#123f3c"/></radialGradient>
      <linearGradient id="av-dabao-suit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#247b62"/><stop offset="1" stop-color="#0e3e38"/></linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#av-dabao-bg)"/>
    <circle cx="60" cy="60" r="51" fill="none" stroke="rgba(255,239,179,.5)" stroke-width="1.2"/>
    <g opacity=".26" fill="#fff3bd"><circle cx="16" cy="25" r="2"/><circle cx="102" cy="32" r="1.5"/><circle cx="99" cy="88" r="2.2"/><circle cx="20" cy="96" r="1.4"/></g>
    <rect x="49" y="82" width="22" height="18" rx="8" fill="#da9f76"/>
    <path d="M12 120 C16 97 38 91 60 90 C82 91 104 97 108 120Z" fill="url(#av-dabao-suit)"/>
    <path d="M49 91 L60 103 L71 91 L66 89 L60 96 L54 89Z" fill="#f4ecd6"/>
    <path d="M45 90 L60 105 L75 90 L71 100 L60 113 L49 100Z" fill="#f0c15a" opacity=".9"/>
    <ellipse cx="60" cy="59" rx="27" ry="27" fill="#f0c7a1"/>
    <path d="M33 52 C32 28 48 18 61 19 C80 18 93 31 88 55 C82 42 72 38 58 39 C46 38 38 43 33 52Z" fill="#251a17"/>
    <path d="M42 73 Q47 85 60 86 Q73 85 78 73" fill="none" stroke="#4f3028" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M52 77 Q60 83 68 77" fill="none" stroke="#fff4df" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M44 70 Q49 66 55 70 M65 70 Q71 66 76 70" fill="none" stroke="#6b4330" stroke-width="2" stroke-linecap="round"/>
    ${_i(49,59,"#2b1a16",!0)}
    ${_i(71,59,"#2b1a16",!0)}
    <g fill="none" stroke="#d3a348" stroke-width="2">
      <circle cx="48" cy="59" r="10"/><circle cx="72" cy="59" r="10"/><path d="M58 58 Q60 56 62 58 M38 57 L44 59 M76 59 L82 57"/>
    </g>
    <circle cx="48" cy="59" r="10" fill="rgba(255,255,255,.08)"/><circle cx="72" cy="59" r="10" fill="rgba(255,255,255,.08)"/>
    <ellipse cx="60" cy="68" rx="4.2" ry="3.4" fill="#df9a75"/>
    <path d="M45 77 Q60 91 75 77" fill="none" stroke="#93432e" stroke-width="1.4" opacity=".5"/>
  </svg>`,zhou:`
  <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="av-zhou-bg" cx="44%" cy="34%" r="84%"><stop offset="0" stop-color="#d8c9ff"/><stop offset="0.5" stop-color="#69518d"/><stop offset="1" stop-color="#221530"/></radialGradient>
      <linearGradient id="av-zhou-suit" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#614888"/><stop offset="1" stop-color="#241a3d"/></linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#av-zhou-bg)"/>
    <circle cx="60" cy="60" r="51" fill="none" stroke="rgba(244,225,179,.48)" stroke-width="1.2" stroke-dasharray="1 4"/>
    <g opacity=".2" stroke="#faf0cf" stroke-width="1"><path d="M16 40 H36 M84 86 H104 M30 22 V42 M92 70 V88"/></g>
    <rect x="50" y="81" width="20" height="18" rx="8" fill="#d5a382"/>
    <path d="M12 120 C17 99 38 92 60 90 C82 92 103 99 108 120Z" fill="url(#av-zhou-suit)"/>
    <path d="M47 90 L60 104 L73 90 L68 88 L60 97 L52 88Z" fill="#f3ead7"/>
    <path d="M52 97 L60 111 L68 97 L64 107 L60 114 L56 107Z" fill="#b38643"/>
    <ellipse cx="60" cy="59" rx="24" ry="28" fill="#e9be9e"/>
    <path d="M36 55 C29 37 40 22 60 20 C80 22 92 36 84 56 C80 42 72 37 60 39 C48 37 40 43 36 55Z" fill="#c9c9d5"/>
    <path d="M37 50 C45 36 72 34 84 51" fill="none" stroke="#f5f2f1" stroke-width="2.2" opacity=".55" stroke-linecap="round"/>
    <path d="M45 54 Q50 51 55 54 M65 54 Q70 51 75 54" fill="none" stroke="#958b9c" stroke-width="1.8" stroke-linecap="round"/>
    <g fill="rgba(255,255,255,.08)" stroke="#dab66d" stroke-width="2"><rect x="40" y="56" width="17" height="13" rx="5"/><rect x="63" y="56" width="17" height="13" rx="5"/><path d="M57 62 H63 M40 61 L36 59 M80 61 L84 59" fill="none"/></g>
    ${_i(49,62,"#261a25")}
    ${_i(71,62,"#261a25")}
    <path d="M59 65 Q57 69 61 70" fill="none" stroke="#b7836d" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M50 78 Q55 75 60 78 Q65 75 70 78 Q64 82 60 80 Q56 82 50 78Z" fill="#d9d4dc"/>
    <path d="M54 84 Q60 86.5 66 84" fill="none" stroke="#8d4e42" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="60" cy="24" r="2" fill="rgba(225,187,110,.7)"/>
  </svg>`,honghong:`
  <svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="av-honghong-bg" cx="52%" cy="36%" r="82%"><stop offset="0" stop-color="#fff1bb"/><stop offset="0.5" stop-color="#39a9a1"/><stop offset="1" stop-color="#0b3c4d"/></radialGradient>
      <linearGradient id="av-honghong-dress" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a59"/><stop offset="1" stop-color="#a12938"/></linearGradient>
    </defs>
    <rect width="120" height="120" fill="url(#av-honghong-bg)"/>
    <circle cx="60" cy="60" r="51" fill="none" stroke="rgba(255,241,185,.52)" stroke-width="1.2"/>
    <g opacity=".22" fill="#fff3b4"><path d="M14 45 l3 3 -3 3 -3 -3Z"/><path d="M105 34 l3 3 -3 3 -3 -3Z"/><path d="M102 94 l2.5 2.5 -2.5 2.5 -2.5 -2.5Z"/></g>
    <!-- \u96D9\u4E38\u5B50\u982D -->
    <circle cx="27" cy="36" r="14" fill="#1e181b"/><circle cx="93" cy="36" r="14" fill="#1e181b"/>
    <path d="M19 30 Q27 24 35 31" fill="none" stroke="#f08462" stroke-width="3" stroke-linecap="round"/>
    <path d="M85 30 Q93 24 101 31" fill="none" stroke="#f08462" stroke-width="3" stroke-linecap="round"/>
    <rect x="51" y="79" width="18" height="18" rx="8" fill="#e8b493"/>
    <path d="M15 120 C19 99 39 89 60 89 C81 89 101 99 105 120Z" fill="url(#av-honghong-dress)"/>
    <path d="M45 91 Q60 105 75 91" fill="none" stroke="#f9dd9e" stroke-width="2.6"/>
    <path d="M60 98 l4 4 -4 4 -4 -4Z" fill="#f8df9c"/>
    <ellipse cx="60" cy="58" rx="24" ry="28" fill="#f7d1b3"/>
    <path d="M36 55 C32 33 47 22 60 23 C77 22 90 35 84 58 C80 43 70 39 58 41 C48 40 41 44 36 55Z" fill="#21171b"/>
    <path d="M40 56 Q45 42 55 43 Q47 47 45 58Z" fill="#2b1e22"/>
    <path d="M80 56 Q74 42 64 43 Q73 47 75 58Z" fill="#2b1e22"/>
    <path d="M45 50 Q50 47 55 50 M65 50 Q70 47 75 50" fill="none" stroke="#3c2826" stroke-width="1.7" stroke-linecap="round"/>
    ${_i(50,58,"#281a18")}
    ${_i(70,58,"#281a18",!0)}
    <path d="M59 62 Q57 66 61 66" fill="none" stroke="#c9947a" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M52 73 Q60 80 68 73 Q60 84 52 73Z" fill="#b82d3a"/>
    <path d="M55 75 Q60 77.2 65 75" fill="none" stroke="#fff3de" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M30 66 l6 6 -6 6 -6 -6Z" fill="#f2c361"/><path d="M90 66 l6 6 -6 6 -6 -6Z" fill="#f2c361"/>
    <g transform="translate(88 25) rotate(16)"><path d="M0 -7 Q2 -2 7 0 Q2 2 0 7 Q-2 2 -7 0 Q-2 -2 0 -7Z" fill="#f8de9e"/></g>
  </svg>`};function vi(i){let e=R1(i);return`<span class="ai-portrait ai-portrait--${e.id}" aria-hidden="true">${yp[e.id]||yp.manni}</span>`}var I1=new Set(bd.map(i=>i.id));function _d(i){return I1.has(i)?i:"jade"}function Os(i,e="\u96C0",t=""){let n=_d(i),s=String(e||"\u96C0").trim(),r=Array.from(s)[0]||"\u96C0";return`<span class="seal-avatar seal-avatar--${n} ${t}"><span class="seal-ring"></span><span class="seal-glyph">${ot(r.toUpperCase())}</span></span>`}function ea(i,e=""){if(!i)return Os("jade","\u96C0",e);let t=String(i.avatar||"");return t.startsWith("ai:")?vi(t.slice(3)):i.id&&Mp[i.id]&&!i.account?vi(i.id):Os(t,i.name||i.nickname||"\u96C0",e)}function ot(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var zs=["\u9752\u9F8D\u968A","\u6731\u96C0\u968A"],ta=["jade","crimson"],wp=[[0,2],[1,3]],P1=["\u6771\u5E2D","\u5357\u5E2D","\u897F\u5E2D","\u5317\u5E2D"],L1=[["\u80E1\u724C\u5E95\u53F0","+1"],["\u9580\u6E05\u81EA\u6478","+3"],["\u9580\u6E05","+1"],["\u81EA\u6478","+1"],["\u78B0\u78B0\u80E1\uFF08\u5168\u523B\uFF09","+4"],["\u6DF7\u4E00\u8272","+4"],["\u6E05\u4E00\u8272","+8"],["\u5B57\u4E00\u8272","+8"],["\u5C0F\u4E09\u5143","+4"],["\u5927\u4E09\u5143","+8"],["\u4E09\u5143\u724C\u523B","\u6BCF\u7D44 +1"],["\u5708\u98A8\u523B\uFF0F\u9580\u98A8\u523B","\u5404 +1"],["\u69D3\u4E0A\u958B\u82B1","+1"],["\u6D77\u5E95\u6488\u6708\uFF0F\u6CB3\u5E95\u6488\u9B5A","+1"],["\u5929\u80E1","+8"]],D1={"arrow-right":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',"arrow-left":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',user:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/></svg>',lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>',music:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',volume:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 8c1.5 1.5 2 3 2 4s-.5 2.5-2 4M19.5 5.5C22 8 22.5 10 22.5 12s-.5 4-3 6.5"/></svg>',"volume-off":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>',sliders:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>',copy:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',crown:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 4l4.5 8L21 8l-2 11H5z"/></svg>',robot:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 4v4M8 14h.01M16 14h.01M9 17h6"/><circle cx="12" cy="3.5" r="1"/></svg>',rotate:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/></svg>',book:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/></svg>',exit:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M9 12h11M15 8l5 4-5 4"/></svg>',logout:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 6.5"/></svg>',spark:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.6 6 2.5 8.4 9 10-6.5 1.6-8.4 4-9 10-.6-6-2.5-8.4-9-10 6.5-1.6 8.4-4 9-10Z"/></svg>',chevron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>',users:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.5 2.8 3.5 6"/></svg>',coin:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5c0-1 1.3-1.8 3-1.8s3 .8 3 1.8-1.3 1.8-3 1.8-3 .8-3 1.8 1.3 1.8 3 1.8 3-.8 3-1.8"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',tile:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M9 8h6M9 12.5h6M12 7v11"/></svg>',info:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/></svg>',tip:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M8.5 15C7 13.5 6 11.8 6 9.5a6 6 0 0 1 12 0c0 2.3-1 4-2.5 5.5-.7.7-1 1.2-1 2h-5c0-.8-.3-1.3-1-2Z"/></svg>'};function we(i,e=""){return`<span class="icon ${e}" aria-hidden="true">${D1[i]||""}</span>`}function Gs(i){let e=Number(i)||0;return e>0?`+${e}`:String(e)}function bl(i=""){return`<div class="brand brand--${i||"full"}">
    <span class="brand-seal" aria-hidden="true"><span>\u96C0</span></span>
    <span class="brand-words"><b>\u660E\u661F\u4E09\u7F3A\u4E00</b><small>STAR MAHJONG 3D</small></span>
  </div>`}function Hs(i){return i?ea(i):Os("jade","\u96C0")}function vd(i,e=!1){let t=i,n=t.trackId;return`
    <button class="sound-btn ${t.musicOn?"is-on":"is-off"}" id="bgm-toggle" data-action="toggle-bgm" aria-pressed="${t.musicOn}" title="${t.musicOn?"\u66AB\u505C\u80CC\u666F\u97F3\u6A02":"\u64AD\u653E\u80CC\u666F\u97F3\u6A02"}">
      <span class="sound-btn__glyph">${t.musicOn?we("music"):we("volume-off")}</span>
      <span class="sound-btn__eq" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="sr-only">\u80CC\u666F\u97F3\u6A02</span>
    </button>
    <button class="sound-btn ${t.sfxOn?"is-on":"is-off"}" id="sfx-toggle" data-action="toggle-sfx" aria-pressed="${t.sfxOn}" title="${t.sfxOn?"\u95DC\u9589\u97F3\u6548":"\u958B\u555F\u97F3\u6548"}">
      <span class="sound-btn__glyph">${t.sfxOn?we("volume"):we("volume-off")}</span>
      <span class="sr-only">\u97F3\u6548</span>
    </button>
    <button class="sound-btn sound-btn--more ${e?"is-active":""}" id="audio-panel-toggle" data-action="toggle-audio-panel" aria-expanded="${e}" title="\u914D\u6A02\u8207\u97F3\u91CF">
      ${we("sliders")}
      <span class="sr-only">\u914D\u6A02\u8207\u97F3\u91CF</span>
    </button>
    <div class="audio-popover ${e?"is-open":""}" id="audio-popover" role="dialog" aria-label="\u914D\u6A02\u8207\u97F3\u91CF\u8A2D\u5B9A">
      <div class="audio-popover__head"><span>\u97F3\u97FF\u63A7\u5236\u53F0</span><button class="mini-x" data-action="toggle-audio-panel" aria-label="\u95DC\u9589">${we("close")}</button></div>
      <div class="audio-popover__now"><span class="now-dot"></span><div><b>${ot(t.trackName||"\u539F\u5275\u914D\u6A02")}</b><small>\u539F\u5275\u914D\u6A02\u30FB\u5373\u6642\u5408\u6210\u30FB\u7121\u5916\u90E8\u97F3\u6A94</small></div></div>
      <div class="track-list" role="radiogroup" aria-label="\u80CC\u666F\u97F3\u6A02\u66F2\u76EE">
        <button class="track-option ${n==="shanghai"?"is-selected":""}" data-action="set-track" data-track="shanghai" role="radio" aria-checked="${n==="shanghai"}">
          <span class="track-option__num">A</span><span><b>\u591C\u4E0A\u6D77 \xB7 \u96C0\u8E8D</b><small>\u57CE\u5E02\u7235\u58EB \xB7 92 BPM</small></span><span class="track-option__check">${n==="shanghai"?we("check"):""}</span>
        </button>
        <button class="track-option ${n==="moon"?"is-selected":""}" data-action="set-track" data-track="moon" role="radio" aria-checked="${n==="moon"}">
          <span class="track-option__num">B</span><span><b>\u6708\u4E0B\u7389\u76E4</b><small>\u570B\u98A8\u6C1B\u570D \xB7 72 BPM</small></span><span class="track-option__check">${n==="moon"?we("check"):""}</span>
        </button>
      </div>
      <label class="volume-row"><span>${we("music")} \u80CC\u666F\u97F3\u6A02</span><output>${Math.round(t.musicVolume*100)}</output><input type="range" id="music-volume" data-audio-volume="music" min="0" max="100" value="${Math.round(t.musicVolume*100)}" aria-label="\u80CC\u666F\u97F3\u6A02\u97F3\u91CF"></label>
      <label class="volume-row"><span>${we("volume")} \u904A\u6232\u97F3\u6548</span><output>${Math.round(t.sfxVolume*100)}</output><input type="range" id="sfx-volume" data-audio-volume="sfx" min="0" max="100" value="${Math.round(t.sfxVolume*100)}" aria-label="\u97F3\u6548\u97F3\u91CF"></label>
      <div class="audio-popover__foot"><button class="switch-pill ${t.musicOn?"is-on":""}" data-action="toggle-bgm">\u80CC\u666F\u97F3\u6A02 <b>${t.musicOn?"\u958B":"\u95DC"}</b></button><button class="switch-pill ${t.sfxOn?"is-on":""}" data-action="toggle-sfx">\u97F3\u6548 <b>${t.sfxOn?"\u958B":"\u95DC"}</b></button></div>
    </div>`}function Tp(i){let e=i.authMode==="register",t=i.authDraft||{},n=_d(t.avatar||"jade"),s=t.nickname||"\u96C0";return`<div class="landing">
    <header class="landing-top">
      ${bl("landing")}
      <div class="landing-top__note"><span class="live-pip"></span><span>\u661F\u5149\u724C\u684C\u30FB\u73FE\u6B63\u958B\u5C40</span></div>
    </header>
    <main class="landing-main">
      <section class="hero-copy" aria-label="\u660E\u661F\u4E09\u7F3A\u4E00">
        <div class="hero-kicker"><span class="hero-kicker__line"></span><span>3D MAHJONG\u30FB\u4ECA\u591C\u958B\u684C</span></div>
        <h1 class="hero-title">
          <span class="hero-title__line">\u660E\u661F</span>
          <span class="hero-title__line hero-title__line--indent">\u4E09\u7F3A\u4E00<span class="hero-seal" aria-hidden="true">\u96C0</span></span>
        </h1>
        <div class="hero-en"><span>STAR</span><i></i><span>MAHJONG</span><i></i><span>3D</span></div>
        <p class="hero-lead">\u4E00\u684C\u56DB\u5496\uFF0C\u661F\u5149\u5C0D\u6C7A\u3002<br>\u5E36\u4E0A\u968A\u53CB\u5750\u4E0A\u7FE0\u7D68\u724C\u684C\uFF0C\u6216\u8207\u660E\u661F\u724C\u624B\u904E\u62DB\u2014\u2014<br><em>\u4ECA\u665A\uFF0C\u96C0\u738B\u6703\u662F\u8AB0\uFF1F</em></p>
        <div class="hero-tags"><span>3D \u6C89\u6D78\u724C\u684C</span><span>2v2 \u597D\u53CB\u7D44\u968A</span><span>\u539F\u5275\u5834\u666F\u914D\u6A02</span></div>
        <div class="hero-stars-row">
          ${Bs.map(r=>`<div class="hero-star-chip"><span class="hero-star-chip__avatar">${vi(r.id)}</span><span><b>${r.name}</b><small>${r.title}</small></span></div>`).join("")}
        </div>
      </section>
      <section class="auth-card glass-card" aria-label="\u6703\u54E1\u8A3B\u518A\u8207\u767B\u5165">
        <div class="auth-card__pin auth-card__pin--tl" aria-hidden="true"></div>
        <div class="auth-card__pin auth-card__pin--br" aria-hidden="true"></div>
        <div class="auth-tabs" role="tablist" aria-label="\u6703\u54E1\u529F\u80FD">
          <button type="button" role="tab" class="auth-tab ${e?"is-active":""}" data-action="auth-tab" data-mode="register" aria-selected="${e}">\u8A3B\u518A\u65B0\u724C\u53CB</button>
          <button type="button" role="tab" class="auth-tab ${e?"":"is-active"}" data-action="auth-tab" data-mode="login" aria-selected="${!e}">\u5DF2\u6709\u5E33\u865F\u30FB\u767B\u5165</button>
        </div>
        <div class="auth-heading">
          <span class="eyebrow">${e?"NEW PLAYER \xB7 \u9818\u53D6\u4F60\u7684\u5E2D\u4F4D":"WELCOME BACK \xB7 \u56DE\u5230\u724C\u684C"}</span>
          <h2>${e?"\u8A3B\u518A\u4F60\u7684\u96C0\u5370":"\u597D\u4E45\u4E0D\u898B\uFF0C\u724C\u53CB\u3002"}</h2>
          <p>${e?"\u53D6\u4E00\u500B\u97FF\u4EAE\u7684\u724C\u684C\u540D\u865F\uFF0C\u4ECA\u665A\u5C31\u5F9E\u9019\u88E1\u958B\u59CB\u9023\u838A\u3002":"\u724C\u684C\u66FF\u4F60\u7559\u4E86\u4F4D\uFF0C\u767B\u5165\u5F8C\u76F4\u63A5\u958B\u6478\u3002"}</p>
        </div>
        <form id="auth-form" novalidate autocomplete="on">
          <label class="field">
            <span class="field__label">\u5E33\u865F</span>
            <span class="input-wrap">${we("user")}<input id="auth-account" name="account" type="text" value="${ot(t.account||"")}" placeholder="3\u201316 \u4F4D\u4E2D\u82F1\u6587\u3001\u6578\u5B57\u6216\u5E95\u7DDA" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" required></span>
          </label>
          ${e?`<label class="field"><span class="field__label">\u724C\u684C\u66B1\u7A31 <small>\u5225\u4EBA\u6703\u770B\u5230\u7684\u540D\u5B57</small></span><span class="input-wrap">${we("spark")}<input id="auth-nickname" name="nickname" type="text" value="${ot(t.nickname||"")}" placeholder="2\u201312 \u500B\u5B57\uFF0C\u4F8B\u5982\uFF1A\u591C\u4E0A\u6D77\u5C0F\u96C0" maxlength="12" autocomplete="nickname" required></span></label>`:""}
          <div class="field-row">
            <label class="field">
              <span class="field__label">\u5BC6\u78BC</span>
              <span class="input-wrap">${we("lock")}<input id="auth-password" name="password" type="password" placeholder="${e?"\u81F3\u5C11 6 \u500B\u5B57\u5143":"\u8ACB\u8F38\u5165\u5BC6\u78BC"}" maxlength="64" autocomplete="${e?"new-password":"current-password"}" required></span>
            </label>
            ${e?`<label class="field"><span class="field__label">\u78BA\u8A8D\u5BC6\u78BC</span><span class="input-wrap">${we("lock")}<input id="auth-password2" name="password2" type="password" placeholder="\u518D\u8F38\u5165\u4E00\u6B21" maxlength="64" autocomplete="new-password" required></span></label>`:""}
          </div>
          ${e?`<div class="avatar-pick">
                  <div class="avatar-pick__head"><span class="field__label">\u96C0\u5370\u982D\u50CF</span><small>\u9078\u4E00\u500B\u4EE3\u8868\u4F60\u7684\u984F\u8272</small></div>
                  <div class="avatar-pick__row" id="avatar-picker" role="radiogroup" aria-label="\u96C0\u5370\u982D\u50CF">
                    ${bd.map(r=>`<button type="button" class="avatar-choice ${r.id===n?"is-active":""}" data-action="pick-avatar" data-avatar="${r.id}" role="radio" aria-checked="${r.id===n}" title="${r.label}">${Os(r.id,s)}<span>${r.label}</span></button>`).join("")}
                  </div>
                </div>`:""}
          <div class="form-error ${i.authError?"is-visible":""}" id="auth-error" role="alert">${i.authError?we("info")+ot(i.authError):""}</div>
          <button type="submit" class="btn btn--gold btn--xl btn--full auth-submit" id="auth-submit" ${i.authBusy?"disabled":""}>
            ${i.authBusy?'<span class="spinner spinner--dark"></span><span>\u6B63\u5728\u70BA\u4F60\u5B89\u6392\u5E2D\u4F4D\u2026</span>':`<span>${e?"\u9818\u53D6\u5E2D\u4F4D\u30FB\u514D\u8CBB\u958B\u73A9":"\u56DE\u5230\u724C\u684C"}</span>${we("arrow-right")}`}
          </button>
        </form>
        <div class="auth-switch">
          <span>${e?"\u5DF2\u7D93\u662F\u724C\u53CB\u4E86\uFF1F":"\u7B2C\u4E00\u6B21\u4F86 "} </span>
          <button type="button" class="link-btn" data-action="auth-tab" data-mode="${e?"login":"register"}">${e?"\u76F4\u63A5\u767B\u5165":"\u8A3B\u518A\u65B0\u724C\u53CB"}</button>
        </div>
        <p class="legal">${e?"\u8A3B\u518A\u5373\u8868\u793A\u4F60\u5DF2\u6EFF 18 \u6B72\u3002\u672C\u904A\u6232\u7D14\u5C6C\u5A1B\u6A02\uFF0C\u4E0D\u6D89\u53CA\u73FE\u91D1\u4EA4\u6613\u3002":"\u4F60\u7684\u724C\u5C40\u8207\u6230\u7E3E\u6703\u5B89\u5168\u5730\u4FDD\u5B58\u5728\u9019\u53F0\u4F3A\u670D\u5668\u4E0A\u3002"}</p>
      </section>
    </main>
    <footer class="landing-strip">
      <div class="strip-step"><b>01</b><span>\u8A3B\u518A\u96C0\u5370</span><i></i></div>
      <div class="strip-step"><b>02</b><span>\u9078\u500B\u73A9\u6CD5</span><i></i></div>
      <div class="strip-step"><b>03</b><span>\u6478\u724C\u30FB\u78B0\u69D3\u30FB\u80E1</span></div>
      <div class="strip-note">\u53F0\u7063 16 \u5F35\u9EBB\u5C07 <span>\uFF0F</span> 3D \u6C89\u6D78\u724C\u684C <span>\uFF0F</span> \u539F\u5275\u5834\u666F\u914D\u6A02</div>
    </footer>
  </div>`}function Ep(i,e=""){return i?`<header class="app-header">
    <div class="app-header__left">
      ${bl("mini")}
      ${e?`<span class="header-sub">${ot(e)}</span>`:""}
    </div>
    <div class="app-header__right">
      <div class="user-chip">
        <span class="user-chip__avatar">${ea({avatar:i.avatar,name:i.nickname,id:i.id})}</span>
        <span class="user-chip__copy"><b>${ot(i.nickname)}</b><small>${ot(i.rank?.name||"\u96C0\u58EB")}\u30FB${i.stats?.wins||0} \u52DD</small></span>
      </div>
      <span class="coin-chip" title="\u96C0\u5E63">${we("coin")}<b>${Number(i.coins||0).toLocaleString("en-US")}</b></span>
      <button class="logout-btn" data-action="logout" title="\u767B\u51FA">${we("logout")}<span class="logout-btn__label">\u767B\u51FA</span></button>
    </div>
  </header>`:""}function k1(){let i=Bs.filter(e=>e.id!=="manni");return`<article class="mode-card mode-card--solo">
    <div class="mode-card__top"><span class="mode-index">01</span><span class="mode-kind">${we("spark")} \u55AE\u4EBA \xB7 \u5C0D\u96FB\u8166</span></div>
    <div class="mode-card__art mode-card__art--solo" aria-hidden="true">
      <span class="tile-float tile-float--a">\u767C</span><span class="tile-float tile-float--b">\u4E2D</span><span class="tile-float tile-float--c">\u6771</span>
      <span class="mode-card__orb"></span>
    </div>
    <h2>\u55AE\u4EBA\u724C\u5C40</h2>
    <p class="mode-desc">\u4F60 \xD7 \u4E09\u4F4D\u660E\u661F\u724C\u624B\u3002\u6C92\u6709\u968A\u53CB\u3001\u6C92\u6709\u85C9\u53E3\uFF0C\u4ECA\u665A\u4E00\u500B\u4EBA\u6BBA\u51FA\u91CD\u570D\u3002</p>
    <div class="mode-roster">
      <div class="roster-avatars">${i.map(e=>`<span>${vi(e.id)}</span>`).join("")}<span class="roster-you">\u4F60</span></div>
      <small>\u5927\u5BF6\u30FB\u5468\u5148\u751F\u30FB\u7D05\u7D05 \u966A\u4F60\u6478\u724C</small>
    </div>
    <div class="mode-meta"><span>${we("tile")} 16 \u5F35\u53F0\u7063\u898F\u5247</span><span>${we("clock")} \u7D04 5\u201310 \u5206\u9418</span></div>
    <button class="btn btn--jade btn--full btn--lg" data-action="start-solo"><span>\u7ACB\u5373\u5165\u684C</span>${we("arrow-right")}</button>
  </article>`}function N1(i){let e={avatar:i.avatar,name:i.nickname,id:i.id};return`<article class="mode-card mode-card--practice">
    <div class="mode-card__top"><span class="mode-index">02</span><span class="mode-kind">${we("users")} 2v2 \xB7 \u7D44\u968A\u7DF4\u7FD2</span></div>
    <div class="mode-card__art mode-card__art--practice" aria-hidden="true">
      <span class="mode-ring"></span><span class="mode-word">\u9ED8\u5951</span>
    </div>
    <h2>\u7D44\u968A\u7DF4\u7FD2</h2>
    <p class="mode-desc">\u8207\u66FC\u59AE\u4E26\u80A9\u4F5C\u6230\uFF0C\u5C0D\u6297\u5927\u5BF6\u548C\u7D05\u7D05\u3002\u5148\u8DDF\u660E\u661F\u968A\u53CB\u57F9\u990A\u9ED8\u5951\uFF0C\u518D\u53BB\u627E\u771F\u4EBA\u724C\u53CB\u958B\u623F\u3002</p>
    <div class="versus-strip">
      <div class="versus-side versus-side--jade">
        <small>\u9752\u9F8D\u968A\u30FB\u6211\u65B9</small>
        <div class="versus-avatars"><span>${ea(e)}</span><span>${vi("manni")}</span></div>
        <p><b>\u4F60</b> \uFF0B <b>\u66FC\u59AE</b></p>
      </div>
      <span class="versus-vs">VS</span>
      <div class="versus-side versus-side--crimson">
        <small>\u6731\u96C0\u968A\u30FB\u5C0D\u624B</small>
        <div class="versus-avatars"><span>${vi("dabao")}</span><span>${vi("honghong")}</span></div>
        <p><b>\u5927\u5BF6</b> \uFF0B <b>\u7D05\u7D05</b></p>
      </div>
    </div>
    <div class="mode-meta"><span>${we("tile")} \u5171\u4EAB\u52DD\u8CA0\u6230\u7E3E</span><span>${we("clock")} \u7D04 5\u201310 \u5206\u9418</span></div>
    <button class="btn btn--crimson btn--full btn--lg" data-action="start-practice"><span>\u8207\u968A\u53CB\u6703\u5408</span>${we("arrow-right")}</button>
  </article>`}function U1(i){return`<article class="mode-card mode-card--online">
    <div class="mode-card__top"><span class="mode-index">03</span><span class="mode-kind">${we("users")} 2v2 \xB7 \u597D\u53CB\u9023\u7DDA</span></div>
    <div class="mode-card__art mode-card__art--online" aria-hidden="true">
      <span class="online-code-deco"><span>A</span><span>8</span><span>K</span><span>6</span></span>
      <span class="mode-card__orb mode-card__orb--gold"></span>
    </div>
    <h2>\u597D\u53CB\u7D44\u968A</h2>
    <p class="mode-desc">\u958B\u4E00\u9593\u79C1\u4EBA\u724C\u623F\uFF0C\u628A\u623F\u865F\u50B3\u7D66\u968A\u53CB\u3002\u7A7A\u4F4D\u53EF\u88DC\u660E\u661F\u6A5F\u5668\u4EBA\uFF0C\u5169\u500B\u4EBA\u4E5F\u80FD\u958B\u6253\u3002</p>
    <form id="join-form" class="join-form" novalidate>
      <label class="sr-only" for="join-code">\u724C\u623F\u4EE3\u865F</label>
      <span class="join-input-wrap">${we("lock")}<input id="join-code" name="code" type="text" maxlength="4" placeholder="\u8F38\u5165 4 \u78BC\u623F\u865F" value="${ot(i.joinCode||"")}" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text"></span>
      <button type="submit" class="btn btn--outline-gold join-submit" data-action="join-room">\u52A0\u5165</button>
    </form>
    <div class="join-error ${i.joinError?"is-visible":""}" id="join-error" role="alert">${i.joinError?we("info")+ot(i.joinError):""}</div>
    <div class="online-divider"><span>\u6216</span></div>
    <button class="btn btn--gold btn--full btn--lg" data-action="create-room"><span>\u5275\u5EFA\u65B0\u724C\u623F</span>${we("arrow-right")}</button>
    <div class="online-foot-note">${we("lock")} \u79C1\u4EBA\u623F\u30FB\u623F\u865F\u9080\u8ACB\u30FB\u5373\u6642\u540C\u6B65</div>
  </article>`}function F1(i){let e=i.rank||{name:"\u96C0\u58EB",progress:0,nextName:"\u96C0\u4FE0",nextAt:3},t=i.stats?.wins||0,n=e.nextAt!=null?Math.max(0,e.nextAt-t):0;return`<article class="panel profile-panel">
    <div class="panel-head"><div><span class="eyebrow">MY TABLE</span><h3>\u6211\u7684\u724C\u684C</h3></div><span class="panel-seal">\u5370</span></div>
    <div class="profile-main">
      <div class="profile-avatar">${ea({avatar:i.avatar,name:i.nickname,id:i.id})}<span class="rank-chip">${ot(e.name)}</span></div>
      <div class="profile-copy">
        <h4>${ot(i.nickname)}</h4>
        <p>@${ot(i.account)}</p>
        <div class="rank-progress" title="\u6649\u7D1A\u9032\u5EA6"><div class="rank-progress__bar"><i style="width:${Math.round((e.progress||0)*100)}%"></i></div><small>${e.nextName?`\u518D ${n} \u52DD\u6649\u5347\u300C${ot(e.nextName)}\u300D`:"\u5DF2\u7AD9\u4E0A\u96C0\u738B\u9802\u5CF0"}</small></div>
      </div>
    </div>
    <div class="stats-grid">
      <div><b>${i.stats?.games||0}</b><span>\u5C0D\u5C40</span></div>
      <div><b>${i.stats?.wins||0}</b><span>\u52DD\u5834</span></div>
      <div><b>${i.stats?.selfDraws||0}</b><span>\u81EA\u6478</span></div>
      <div><b>${i.stats?.bestHand?i.stats.bestHand+" \u53F0":"\u2014"}</b><span>\u6700\u9AD8\u53F0</span></div>
    </div>
    <button class="btn btn--ghost btn--small profile-rules-btn" data-action="open-rules">${we("book")} \u73A9\u6CD5\u8207\u53F0\u6578\u8868 ${we("arrow-right")}</button>
  </article>`}function O1(i){let e=i.leaderboard||{users:[],totalUsers:0},t=e.users.length?e.users.slice(0,6).map((n,s)=>{let r=i.user&&n.nickname===i.user.nickname;return`<li class="rank-row ${r?"is-me":""}">
            <span class="rank-no rank-no--${s+1}">${String(s+1).padStart(2,"0")}</span>
            <span class="rank-avatar">${Os(n.avatar,n.nickname)}</span>
            <span class="rank-copy"><b>${ot(n.nickname)}${r?"<em>\u4F60</em>":""}</b><small>${ot(n.tier)}\u30FB${n.games} \u5C40</small></span>
            <span class="rank-wins"><b>${n.wins}</b><small>\u52DD</small></span>
          </li>`}).join(""):`<li class="rank-empty"><span class="empty-crown">${we("crown")}</span><b>\u865B\u4F4D\u4EE5\u5F85</b><p>\u6210\u70BA\u7B2C\u4E00\u4F4D\u5165\u5EA7\u7684\u96C0\u738B\uFF0C\u628A\u540D\u5B57\u7559\u5728\u699C\u4E0A\u3002</p></li>`;return`<article class="panel leaderboard-panel">
    <div class="panel-head"><div><span class="eyebrow">HALL OF FAME</span><h3>\u96C0\u58C7\u6392\u884C\u699C</h3></div><span class="panel-count">${e.totalUsers||0} \u4F4D\u724C\u53CB</span></div>
    <ol class="rank-list">${t}</ol>
    ${e.users.length?'<p class="panel-footnote">\u4F9D\u52DD\u5834\u6392\u5E8F\u30FB\u6BCF\u5C40\u5373\u6642\u66F4\u65B0</p>':""}
  </article>`}function B1(i){return`<article class="panel guide-panel">
    <div class="panel-head"><div><span class="eyebrow">HOUSE NOTES</span><h3>\u4ECA\u665A\u7684\u96C0\u684C\u6307\u5357</h3></div><span class="panel-seal panel-seal--line">${we("spark")}</span></div>
    <ul class="guide-list">
      <li><span class="guide-num">\u58F9</span><div><b>16 \u5F35\u53F0\u7063\u9EBB\u5C07</b><p>\u4E94\u526F\u9762\u5B50\u52A0\u4E00\u5C0D\u773C\u775B\u3002\u53EF\u5403\u4E0A\u5BB6\u3001\u78B0\u69D3\u5404\u5BB6\uFF0C\u838A\u5BB6\u9023\u838A\u898F\u5247\u4E00\u6B21\u770B\u61C2\u3002</p></div></li>
      <li><span class="guide-num">\u8CB3</span><div><b>2v2 \u7D44\u968A\u600E\u9EBC\u73A9</b><p>\u6BCF\u968A\u5169\u4EBA\u5171\u4EAB\u52DD\u8CA0\u3002\u968A\u53CB\u80E1\u724C\uFF0C\u4F60\u4E5F\u7B97\u8D0F\uFF1B\u9F4A\u5FC3\u5354\u529B\u628A\u5718\u968A\u5206\u6578\u63A8\u9AD8\u3002</p></div></li>
      <li><span class="guide-num">\u53C3</span><div><b>\u4ECA\u665A\u6B63\u5728\u64AD\u653E</b><p><span data-bind="audio-track">${ot(i.audioTrack||"\u591C\u4E0A\u6D77 \xB7 \u96C0\u8E8D")}</span>\u3002\u9EDE\u53F3\u4E0A\u89D2\u97F3\u7B26\uFF0C\u53EF\u5207\u63DB\u300A\u6708\u4E0B\u7389\u76E4\u300B\u8207\u8ABF\u6574\u97F3\u91CF\u3002</p></div></li>
    </ul>
    <button class="btn btn--outline-dark btn--small" data-action="open-rules"><span>\u5B8C\u6574\u73A9\u6CD5\u8207\u53F0\u6578\u8868</span>${we("arrow-right")}</button>
  </article>`}function Ap(i){let e=i.user;return`<div class="app-shell lobby-shell">
    ${Ep(e,"\u724C\u684C\u5927\u5EF3")}
    <main class="lobby-main">
      <section class="lobby-welcome">
        <div class="lobby-welcome__copy">
          <span class="eyebrow">WELCOME BACK\u30FB\u661F\u5149\u724C\u684C</span>
          <h1>\u665A\u4E0A\u597D\uFF0C<span>${ot(e.nickname)}</span><em>\u3002</em></h1>
          <p>\u724C\u684C\u5DF2\u7D93\u71B1\u597D\u3002\u4ECA\u665A\u60F3\u55AE\u6311\u660E\u661F\u724C\u624B\uFF0C\u9084\u662F\u5E36\u4E0A\u968A\u53CB\u4E00\u8D77\u8D0F\uFF1F</p>
        </div>
        <div class="quote-card">
          <span class="quote-card__mark">\u201C</span>
          <p>\u300C${ot(Bs[0].quote)}\u300D</p>
          <span class="quote-card__by">\u2014 \u66FC\u59AE\u30FB\u512A\u96C5\u5929\u540E</span>
        </div>
      </section>
      <section class="mode-grid" aria-label="\u9078\u64C7\u73A9\u6CD5">
        ${k1()}
        ${N1(e)}
        ${U1(i)}
      </section>
      <section class="lobby-lower">
        ${F1(e)}
        ${O1(i)}
        ${B1(i)}
      </section>
    </main>
    <footer class="lobby-footer">
      <span>${bl("tiny")}</span>
      <p>\u53F0\u7063 16 \u5F35\u9EBB\u5C07\u30FB3D \u6C89\u6D78\u724C\u684C\u30FB\u539F\u5275\u5834\u666F\u914D\u6A02</p>
      <small>\u50C5\u4F9B\u5A1B\u6A02\uFF0C\u4E0D\u6D89\u53CA\u73FE\u91D1\u4EA4\u6613\u3002\u8ACB\u7406\u6027\u5B89\u6392\u904A\u6232\u6642\u9593\u3002</small>
    </footer>
  </div>`}function xl(i,e,t){let n=i.seats[e],s=P1[e],r=t.you?.isHost,a=n&&n.occupied&&n.userId&&t.user&&n.userId===t.user.id;if(!n||!n.occupied)return`<button type="button" class="seat-card seat-card--empty" data-action="take-seat" data-seat="${e}" aria-label="${s}\u7A7A\u5E2D\uFF0C\u9EDE\u64CA\u5165\u5EA7">
      <span class="seat-empty-plus">\uFF0B</span>
      <span class="seat-empty-copy"><b>${s}\u30FB\u7A7A\u5E2D</b><small>\u9EDE\u64CA\u5165\u5EA7</small></span>
      <span class="seat-empty-arrow">${we("arrow-right")}</span>
    </button>`;let o=n.isAI?n.userId?"AI \u8A17\u7BA1":"\u660E\u661F\u724C\u624B":"\u771F\u4EBA\u724C\u53CB";return`<div class="seat-card seat-card--filled ${a?"is-mine":""}">
    <span class="seat-card__avatar">${Hs(n)}${n.isHost?`<span class="seat-crown" title="\u623F\u4E3B">${we("crown")}</span>`:""}</span>
    <span class="seat-card__copy">
      <span class="seat-card__name"><b>${ot(n.name)}</b>${a?'<em class="pill pill--you">\u4F60</em>':""}${n.isHost?'<em class="pill pill--host">\u623F\u4E3B</em>':""}${n.isAI&&!n.userId?`<em class="pill pill--ai">${we("robot")} AI</em>`:""}</span>
      <small>${s}\u30FB${o}\u30FB${Gs(n.score||0)} \u5206</small>
    </span>
    ${r&&n.isAI&&!n.userId?`<button type="button" class="seat-remove" data-action="remove-bot" data-seat="${e}" title="\u79FB\u9664\u660E\u661F\u724C\u624B" aria-label="\u79FB\u9664${ot(n.name)}">${we("close")}</button>`:""}
  </div>`}function Cp(i){let e=i.room,t=e.seats,n=t.filter(o=>o.occupied).length,s=4-n,r=!!i.you?.isHost,a=[0,1].map(o=>wp[o].filter(l=>t[l].occupied).length);return`<div class="app-shell room-shell">
    ${Ep(i.user,"\u597D\u53CB\u7D44\u968A\u30FB\u79C1\u4EBA\u724C\u623F")}
    <main class="room-main">
      <div class="room-topline">
        <button class="back-link" data-action="leave-room">${we("arrow-left")} \u8FD4\u56DE\u5927\u5EF3</button>
        <span class="privacy-note">${we("lock")} \u79C1\u4EBA\u724C\u623F\u30FB\u53EA\u6709\u62FF\u5230\u623F\u865F\u7684\u724C\u53CB\u80FD\u52A0\u5165</span>
      </div>
      <section class="room-title-row">
        <div class="room-title-copy">
          <span class="eyebrow">PRIVATE TABLE\u30FB2v2 \u597D\u53CB\u9023\u7DDA</span>
          <h1>\u6E96\u5099\u958B\u684C\uFF0C<span>\u56DB\u5E2D\u5C31\u4F4D\u3002</span></h1>
          <p>\u628A\u623F\u865F\u50B3\u7D66\u968A\u53CB\uFF0C\u9078\u597D\u559C\u6B61\u7684\u5EA7\u4F4D\uFF1B\u7A7A\u4F4D\u4E5F\u53EF\u4EE5\u8ACB\u660E\u661F\u724C\u624B\u4F86\u88DC\u3002</p>
        </div>
        <div class="room-code-box">
          <small>\u724C\u623F\u4EE3\u865F</small>
          <div class="room-code-box__code"><strong>${ot(e.code)}</strong><button class="icon-btn" data-action="copy-code" title="\u8907\u88FD\u623F\u865F" aria-label="\u8907\u88FD\u623F\u865F">${we("copy")}</button></div>
          <button class="text-link" data-action="copy-invite">\u8907\u88FD\u9080\u8ACB\u6587\u5B57\uFF0C\u50B3\u7D66\u968A\u53CB ${we("arrow-right")}</button>
        </div>
      </section>
      <section class="room-board" aria-label="\u724C\u623F\u5EA7\u4F4D">
        <div class="team-panel team-panel--jade">
          <header class="team-panel__head">
            <div class="team-panel__title"><span class="team-sigil">\u9752</span><div><h2>\u9752\u9F8D\u968A</h2><small>\u6771\u5E2D\u30FB\u897F\u5E2D\u3000\u806F\u624B\u51FA\u64CA</small></div></div>
            <span class="team-count">${a[0]} / 2 \u5C31\u4F4D</span>
          </header>
          <div class="team-panel__seats">${xl(e,0,i)}${xl(e,2,i)}</div>
        </div>
        <div class="room-vs" aria-hidden="true"><i></i><b>VS</b><small>2 v 2</small><i></i></div>
        <div class="team-panel team-panel--crimson">
          <header class="team-panel__head">
            <div class="team-panel__title"><span class="team-sigil">\u6731</span><div><h2>\u6731\u96C0\u968A</h2><small>\u5357\u5E2D\u30FB\u5317\u5E2D\u3000\u4E26\u80A9\u8FCE\u6230</small></div></div>
            <span class="team-count">${a[1]} / 2 \u5C31\u4F4D</span>
          </header>
          <div class="team-panel__seats">${xl(e,1,i)}${xl(e,3,i)}</div>
        </div>
      </section>
      <section class="room-actionbar">
        <div class="room-actionbar__help">
          <span class="help-pip"></span>
          <p>${r?n===4?"\u56DB\u5E2D\u5230\u9F4A\uFF0C\u53EF\u4EE5\u958B\u59CB\u5C0D\u5C40\u4E86\u3002":`\u9084\u5DEE ${s} \u5E2D\u3002\u53EF\u9080\u8ACB\u724C\u53CB\uFF0C\u6216\u6309\u300C\u88DC\u4F4D\u6A5F\u5668\u4EBA\u300D\u3002`:n===4?"\u56DB\u5E2D\u5230\u9F4A\uFF0C\u7B49\u5019\u623F\u4E3B\u958B\u59CB\u5C0D\u5C40\u2026":"\u53EF\u4EE5\u5148\u9078\u4E00\u500B\u7A7A\u5E2D\u5165\u5EA7\uFF0C\u7B49\u5019\u623F\u4E3B\u958B\u5C40\u3002"}</p>
        </div>
        <div class="room-actionbar__buttons">
          ${r?`<button class="btn btn--soft btn--lg" data-action="add-bot" ${s===0?"disabled":""}>${we("robot")} \u88DC\u4F4D\u6A5F\u5668\u4EBA</button>`:""}
          ${r?`<button class="btn btn--gold btn--lg" data-action="start-room" ${n<4?"disabled":""}><span>\u958B\u59CB\u5C0D\u5C40</span>${we("arrow-right")}</button>`:'<div class="waiting-chip"><span class="spinner"></span><span>\u7B49\u5019\u623F\u4E3B\u958B\u59CB\u5C0D\u5C40</span></div>'}
          <button class="btn btn--danger-ghost btn--lg" data-action="leave-room">\u96E2\u958B\u724C\u623F</button>
        </div>
      </section>
      <p class="room-rules-note"><span>\u5C0F\u63D0\u793A</span>\u5403\u724C\u53EA\u80FD\u5403\u4E0A\u5BB6\u6253\u51FA\u7684\u724C\uFF1B\u78B0\u3001\u69D3\u3001\u80E1\u4E0D\u9650\u3002\u8D77\u59CB\u838A\u5BB6\u70BA\u6771\u5E2D\uFF0C\u4E4B\u5F8C\u4F9D\u53F0\u7063\u9EBB\u5C07\u898F\u5247\u8F2A\u838A\u3002</p>
    </main>
  </div>`}function Rp(i,{active:e=!1,winner:t=!1,dealer:n=!1,status:s="",teamMode:r=!1,kind:a="op"}={}){let o=ta[i.seat%2],l=r?`<span class="team-tag team-tag--${o}">${zs[i.seat%2]}</span>`:"";return`<div class="seat-panel seat-panel--${a} ${e?"is-active":""} ${t?"is-winner":""}" data-panel-seat="${i.seat}">
    <div class="avatar-orb avatar-orb--${r?o:"gold"}">
      ${Hs(i)}
      ${n?'<span class="dealer-pin" title="\u838A\u5BB6">\u838A</span>':""}
      ${e?'<span class="turn-orbit" aria-hidden="true"></span>':""}
    </div>
    <div class="seat-panel__body">
      <div class="seat-panel__name"><span class="seat-name">${ot(i.name)}</span>${l}</div>
      <div class="seat-panel__meta"><span class="seat-score">${Gs(i.score||0)} \u5206</span>${i.replaced?'<em class="tiny-flag">AI \u8A17\u7BA1</em>':i.isAI?'<em class="tiny-flag tiny-flag--ai">\u660E\u661F</em>':""}</div>
      <div class="seat-panel__status">${ot(s)}</div>
    </div>
  </div>`}function Ip(){return`<div class="game-shell" id="game-shell">
    <header class="game-topbar">
      <div class="game-topbar__left">
        ${bl("mini")}
        <span class="game-mode-chip" id="game-mode-chip"></span>
      </div>
      <div class="game-topbar__center" id="game-round-info"></div>
      <div class="game-topbar__right">
        <button class="top-icon-btn" data-action="reset-camera" title="\u91CD\u7F6E\u8996\u89D2" aria-label="\u91CD\u7F6E\u8996\u89D2">${we("rotate")}</button>
        <button class="top-text-btn" data-action="open-rules" title="\u73A9\u6CD5\u898F\u5247" aria-label="\u73A9\u6CD5\u898F\u5247">${we("book")}<span class="top-text-btn__label">\u73A9\u6CD5</span></button>
        <button class="top-text-btn top-text-btn--danger" data-action="leave-table" title="\u96E2\u958B\u724C\u684C" aria-label="\u96E2\u958B\u724C\u684C">${we("exit")}<span class="top-text-btn__label">\u96E2\u958B\u724C\u684C</span></button>
      </div>
    </header>
    <div class="seat-hud seat-hud--top" id="hud-top"></div>
    <div class="seat-hud seat-hud--left" id="hud-left"></div>
    <div class="seat-hud seat-hud--right" id="hud-right"></div>
    <div class="me-hud" id="hud-me"></div>
    <div class="event-toast" id="event-toast" role="status" aria-live="polite"></div>
    <div class="call-banner" id="call-banner" aria-hidden="true"></div>
    <div class="action-bar" id="action-bar"></div>
    <div class="hand-label" id="hand-label">\u4F60\u7684\u624B\u724C</div>
    <div class="mobile-hand" id="mobile-hand" aria-label="\u624B\u724C\u5FEB\u6377\u5217"></div>
    <div class="sr-only" id="hand-sr" aria-label="\u4F60\u7684\u624B\u724C"></div>
    <div id="result-root"></div>
    <button id="reopen-result" class="reopen-result hidden" data-action="show-result">${we("crown")} \u67E5\u770B\u672C\u5C40\u7D50\u7B97</button>
  </div>`}function Sp(i,e="",t=!1){return t||i==null?`<span class="mini-tile mini-tile--back ${e}"></span>`:`<span class="mini-tile ${e}" title="${nn[i]}"><img src="${ul(i)}" alt="${nn[i]}" draggable="false"></span>`}function Pp({view:i,meta:e,room:t,myId:n}){let s=i.result;if(!s)return"";let r=t.seats,a=e.youSeat,o=!!e.teamMode,l=s.type==="draw",c=l?null:r[s.winner],d=!l&&s.winType==="discard"?r[s.from]:null,h=a%2,u=l?-1:s.winner%2,p=!l&&o&&u===h,g=!l&&s.winner===a,_,m,f="";l?(_="\u6D41\u5C40",m="\u724C\u7246\u5DF2\u76E1\uFF0C\u9019\u5C40\u7121\u4EBA\u80E1\u724C\u3002\u838A\u5BB6\u7E8C\u838A\uFF0C\u4E0B\u4E00\u5C40\u518D\u6230\u3002",f='<span class="result-draw-sigil">\u548C</span>'):(o?(_=`${zs[u]} \u52DD\u51FA`,m=`${c.name} ${s.winType==="zimo"?"\u81EA\u6478":`\u80E1\u4E86 ${d.name} \u7684\u724C`}\u30FB\u5171 ${s.tai} \u53F0`):g?(_="\u4F60\u80E1\u4E86\uFF01",m=`${s.winType==="zimo"?"\u81EA\u6478":`\u80E1\u4E86 ${d.name} \u7684\u724C`}\u30FB\u672C\u5C40 ${s.tai} \u53F0`):(_=`${c.name} \u80E1\u724C`,m=`${s.winType==="zimo"?"\u81EA\u6478":`\u80E1\u4E86 ${d.name} \u7684\u724C`}\u30FB\u5171 ${s.tai} \u53F0`),f=`<span class="result-avatar result-avatar--${o?ta[s.winner%2]:"gold"}">${Hs(c)}${s.winner===i.dealer?"<i>\u838A</i>":""}</span>`);let v="";if(!l){let L=s.winningTileId,F=s.winningHand.filter(I=>I!==L),V=L!=null?[...F,L]:s.winningHand;v=`<div class="winning-hand" aria-label="\u548C\u724C\u624B\u724C">${V.map((I,G)=>`${G===V.length-1&&L!=null&&F.length?'<span class="mini-gap"></span>':""}${Sp(Math.floor(I/4),I===L?"mini-tile--winning":"")}`).join("")}</div>`}let T=!l&&s.winningMelds?.length?`<div class="result-melds"><span class="result-melds__label">\u526F\u9732</span>${s.winningMelds.map(L=>`<span class="meld-set">${(L.tiles||[]).map(F=>Sp(F,"mini-tile--small")).join("")}</span>`).join("")}</div>`:"",M=l?'<div class="tai-block tai-block--empty"><div class="tai-total"><small>\u672C\u5C40\u7D50\u679C</small><strong>\u548C<span>\u5C40</span></strong></div><p>\u6C92\u6709\u4EBA\u80E1\u724C\uFF0C\u672C\u5C40\u4E0D\u8A08\u5206\u3002\u838A\u5BB6\u7E8C\u838A\uFF0C\u4E0B\u4E00\u5C40\u518D\u63A5\u518D\u53B2\u3002</p></div>':`<div class="tai-block">
        <div class="tai-total"><small>\u672C\u5C40\u53F0\u6578</small><strong>${s.tai}<span>\u53F0</span></strong></div>
        <ul class="tai-list">${s.breakdown.map(L=>`<li><span>${ot(L.name)}</span><b>+${L.tai}</b></li>`).join("")}</ul>
      </div>`,C=o?`<div class="team-totals">
        ${[0,1].map(L=>{let F=wp[L],V=F.reduce(($,H)=>$+(s.scoresAfter[H]||0),0),I=F.reduce(($,H)=>$+(s.deltas[H]||0),0),G=!l&&u===L;return`<div class="team-total team-total--${ta[L]} ${G?"is-winner":""}"><span class="team-total__name">${zs[L]}${L===h?"\u30FB\u6211\u65B9":""}</span><b>${V>0?"+":""}${V}</b><small>\u672C\u5C40 ${Gs(I)}</small>${G?`<em>${we("crown")} \u52DD\u51FA</em>`:""}</div>`}).join("")}
      </div>`:"",A=r.map((L,F)=>{let V=s.deltas[F]||0,I=s.scoresAfter[F]||0,G=V>0?"is-plus":V<0?"is-minus":"is-zero";return`<div class="result-player ${F===a?"is-me":""} ${!l&&s.winner===F?"is-winner":""}">
        <span class="result-player__avatar">${Hs(L)}</span>
        <span class="result-player__copy"><b>${ot(L.name)}${F===a?"<em>\u4F60</em>":""}</b><small>${o?zs[F%2]+"\u30FB":""}${F===i.dealer?"\u838A\u5BB6\u30FB":""}\u7E3D\u5206 ${I>0?"+":""}${I}</small></span>
        <span class="result-player__delta ${G}">${Gs(V)}<small>\u672C\u5C40</small></span>
      </div>`}).join(""),x=!!e.isHost,w=e.modeKind==="online",U="";return w&&!x?U='<div class="result-waiting"><span class="spinner"></span><span>\u7B49\u5019\u623F\u4E3B\u518D\u958B\u4E00\u5C40\u2026</span></div><button class="btn btn--danger-ghost result-leave" data-action="result-leave">\u96E2\u958B\u724C\u684C</button>':w&&x?U=`<button class="btn btn--gold btn--lg" data-action="next-hand"><span>\u518D\u4F86\u4E00\u5C40</span>${we("arrow-right")}</button><button class="btn btn--danger-ghost result-leave" data-action="result-close">\u7D50\u675F\u724C\u623F</button>`:U=`<button class="btn btn--gold btn--lg" data-action="next-hand"><span>\u518D\u4F86\u4E00\u5C40</span>${we("arrow-right")}</button><button class="btn btn--danger-ghost result-leave" data-action="result-leave">\u8FD4\u56DE\u5927\u5EF3</button>`,`<div class="result-overlay" id="result-overlay" role="dialog" aria-modal="true" aria-labelledby="result-title">
    <div class="result-sparks" aria-hidden="true">${l?"":Array.from({length:14},(L,F)=>`<i class="spark" style="--x:${(F*37+7)%100}%;--d:${F%7*.18+.1}s;--s:${.7+F%5*.22};--r:${F*31}deg"></i>`).join("")}</div>
    <div class="result-card ${o?"result-card--team":""}">
      <button class="modal-close result-close-x" data-action="hide-result" aria-label="\u95DC\u9589\u7D50\u7B97\uFF0C\u67E5\u770B\u724C\u684C">${we("close")}</button>
      <div class="result-head">
        ${f}
        <div class="result-head__copy">
          <span class="eyebrow">ROUND RESULT\u30FB\u7B2C ${i.handNo} \u5C40\u7D50\u7B97${o?"\u30FB2v2 \u7D44\u968A":""}</span>
          <h2 id="result-title">${ot(_)}</h2>
          <p>${ot(m)}</p>
          <div class="result-chips">
            ${l?"":`<span class="result-chip result-chip--gold">${we("spark")} ${ot(s.breakdown[0]?.name||"\u80E1\u724C")}</span>`}
            ${o&&!l?`<span class="result-chip">${p?"\u6211\u65B9\u52DD\u51FA\u30FB\u5171\u4EAB\u52DD\u5834":"\u4E0B\u5C40\u518D\u6230\u30FB\u9ED8\u5951\u5347\u7D1A"}</span>`:""}
            ${!o&&!l?`<span class="result-chip">${g?"\u6F02\u4EAE\u7684\u4E00\u624B\uFF01":"\u52DD\u8CA0\u4E43\u5175\u5BB6\u5E38\u4E8B"}</span>`:""}
            ${l?'<span class="result-chip">\u838A\u5BB6\u7E8C\u838A</span>':""}
          </div>
        </div>
      </div>
      ${l?"":`<section class="result-hand-zone">
              <div class="result-section-label"><span>\u548C\u724C\u724C\u578B</span><small>${ot(c.name)} \u7684\u624B\u724C${s.winType==="zimo"?"\u30FB\u81EA\u6478":"\u30FB\u80E1 "+ot(d.name)+" \u6253\u51FA\u7684 "+nn[s.winningTile]}</small></div>
              <div class="winning-hand-wrap">${v}${T}</div>
            </section>`}
      <div class="result-grid">
        ${M}
        <div class="result-scoreboard">
          ${C}
          <div class="result-players">${A}</div>
        </div>
      </div>
      <div class="result-footer">
        <p class="result-footnote">${l?"\u724C\u7246\u5DF2\u76E1\uFF0C\u672C\u5C40\u6D41\u5C40\u3002":w?"\u4E0B\u4E00\u5C40\u7531\u623F\u4E3B\u958B\u555F\uFF0C\u724C\u5C40\u8207\u5206\u6578\u5C07\u81EA\u52D5\u5EF6\u7E8C\u3002":"\u4E0B\u4E00\u5C40\u6703\u4FDD\u7559\u7D2F\u7A4D\u5206\u6578\uFF0C\u838A\u5BB6\u4F9D\u898F\u5247\u8F2A\u66FF\u3002"}</p>
        <div class="result-actions">${U}</div>
      </div>
      <button class="result-look-table" data-action="hide-result">\u5148\u770B\u770B\u724C\u684C</button>
    </div>
  </div>`}function Lp(){return`<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card rules-card" role="dialog" aria-modal="true" aria-labelledby="rules-title">
      <button class="modal-close" data-action="close-modal" aria-label="\u95DC\u9589\u73A9\u6CD5\u8AAA\u660E">${we("close")}</button>
      <div class="modal-heading"><span class="eyebrow">HOUSE RULES</span><h2 id="rules-title">\u53F0\u7063 16 \u5F35\u9EBB\u96C0\u30FB\u73A9\u6CD5\u901F\u6210</h2><p>\u4E94\u526F\u9762\u5B50\u52A0\u4E00\u5C0D\u773C\u775B\u3002\u770B\u4E00\u904D\u5C31\u80FD\u4E0A\u684C\uFF0C\u78B0\u3001\u69D3\u3001\u80E1\u4E00\u6B21\u641E\u61C2\u3002</p></div>
      <div class="rules-grid">
        <section class="rule-block"><span class="rule-num">01</span><h3>\u76EE\u6A19</h3><p>\u6BCF\u4EBA 16 \u5F35\uFF0C\u838A\u5BB6 17 \u5F35\u3002\u8F2A\u6D41\u6478\u4E00\u5F35\u3001\u6253\u4E00\u5F35\uFF0C\u6E4A\u6210\u300C\u4E94\u526F\u9762\u5B50\uFF0B\u4E00\u5C0D\u773C\u775B\u300D\u5373\u53EF\u80E1\u724C\u3002\u9762\u5B50\u53EF\u4EE5\u662F\u523B\u5B50\uFF08\u4E09\u5F35\u76F8\u540C\uFF09\u6216\u9806\u5B50\uFF08\u540C\u82B1\u8272\u9023\u7E8C\u4E09\u5F35\uFF09\u3002</p></section>
        <section class="rule-block"><span class="rule-num">02</span><h3>\u5403\u3001\u78B0\u3001\u69D3</h3><ul><li><b>\u5403</b>\uFF1A\u53EA\u80FD\u5403\u4E0A\u5BB6\u6253\u51FA\u7684\u724C\uFF0C\u6E4A\u6210\u9806\u5B50\u3002</li><li><b>\u78B0</b>\uFF1A\u4EFB\u4F55\u4E00\u5BB6\u6253\u51FA\u4F60\u624B\u4E0A\u7684\u5C0D\u5B50\uFF0C\u5373\u53EF\u78B0\u6210\u523B\u5B50\u3002</li><li><b>\u69D3</b>\uFF1A\u6697\u69D3\u3001\u52A0\u69D3\u3001\u660E\u69D3\u90FD\u53EF\uFF0C\u88DC\u4E00\u5F35\u724C\u5F8C\u7E7C\u7E8C\u6253\u3002</li><li><b>\u512A\u5148\u9806\u5E8F</b>\uFF1A\u80E1 \uFF1E \u69D3 \uFF1E \u78B0 \uFF1E \u5403\uFF1B\u591A\u5BB6\u53EF\u80E1\u6642\uFF0C\u4EE5\u96E2\u51FA\u724C\u8005\u6700\u8FD1\u7684\u4E0B\u5BB6\u512A\u5148\u3002</li></ul></section>
        <section class="rule-block"><span class="rule-num">03</span><h3>\u64CD\u4F5C</h3><ul><li>\u9EDE\u64CA\u624B\u724C\u62AC\u8D77\uFF0C\u518D\u9EDE\u4E00\u6B21\u6216\u6309\u300C\u6253\u51FA\u300D\u3002\u9375\u76E4 <kbd>\u2190</kbd> <kbd>\u2192</kbd> \u9078\u724C\u3001<kbd>Enter</kbd> \u6253\u51FA\u3001<kbd>Esc</kbd> \u53D6\u6D88\u3002</li><li>\u62D6\u66F3\u684C\u9762\u53EF\u5FAE\u8ABF\u8996\u89D2\uFF1B\u96D9\u64CA\u684C\u9762\u6216\u53F3\u4E0A\u89D2\u6309\u9215\u53EF\u91CD\u7F6E\u8996\u89D2\u3002</li><li>\u65B0\u624B\u53EF\u6309\u300C\u63D0\u793A\u300D\uFF0C\u8B93 AI \u5E6B\u4F60\u6311\u4E00\u5F35\u597D\u724C\u3002</li></ul></section>
        <section class="rule-block"><span class="rule-num">04</span><h3>2v2 \u7D44\u968A</h3><p>\u6771\u5E2D\u3001\u897F\u5E2D\u70BA<b class="text-jade">\u9752\u9F8D\u968A</b>\uFF1B\u5357\u5E2D\u3001\u5317\u5E2D\u70BA<b class="text-crimson">\u6731\u96C0\u968A</b>\u3002\u5718\u968A\u6BD4\u5206\u70BA\u5169\u4F4D\u968A\u53CB\u5206\u6578\u76F8\u52A0\uFF1A\u968A\u53CB\u80E1\u724C\uFF0C\u4F60\u4E5F\u5171\u4EAB\u52DD\u5834\u3002\u7D44\u968A\u6A21\u5F0F<b>\u4E0D\u53EF\u80E1\u968A\u53CB\u6253\u51FA\u7684\u724C</b>\uFF08\u4ECD\u53EF\u78B0\u3001\u69D3\u3001\u5403\uFF09\uFF0C\u907F\u514D\u5718\u968A\u5206\u6578\u4E92\u76F8\u62B5\u92B7\u3002\u6D41\u5C40\u6216\u838A\u5BB6\u80E1\u724C\u6642\u838A\u5BB6\u9023\u838A\uFF0C\u5426\u5247\u838A\u5BB6\u8F2A\u5F80\u4E0B\u5BB6\u3002</p></section>
      </div>
      <div class="tai-section">
        <div class="tai-section__head"><h3>\u53F0\u6578\u8868</h3><span>\u672C\u5C40\u53F0\u6578 \uFF1D \u4E0B\u5217\u5404\u9805\u76F8\u52A0</span></div>
        <div class="tai-grid">${L1.map(([i,e])=>`<span><b>${ot(i)}</b><em>${ot(e)}</em></span>`).join("")}</div>
        <p class="rule-note">\u8A08\u5206\uFF1A\u81EA\u6478\u6642\u5176\u9918\u4E09\u5BB6\u5404\u4ED8\u300C\u53F0\u6578\u300D\uFF1B\u80E1\u4ED6\u4EBA\u6253\u51FA\u7684\u724C\u6642\uFF0C\u653E\u70AE\u8005\u4ED8\u300C\u53F0\u6578\u300D\u3002\u9580\u6E05\u81EA\u6478 +3 \u5DF2\u542B\u9580\u6E05\u8207\u81EA\u6478\uFF0C\u4E0D\u91CD\u8907\u8A08\u3002\u672C\u684C\u4E0D\u8A2D\u82B1\u724C\u3001\u6436\u69D3\u8207\u4E00\u70AE\u591A\u97FF\uFF1B\u50C5\u4F9B\u5A1B\u6A02\uFF0C\u4E0D\u6D89\u53CA\u73FE\u91D1\u4EA4\u6613\u3002</p>
      </div>
      <div class="modal-actions"><button class="btn btn--gold" data-action="close-modal">\u77E5\u9053\u4E86\uFF0C\u56DE\u724C\u684C ${we("arrow-right")}</button></div>
    </div>
  </div>`}function Dp({solo:i,online:e,teamMode:t}){return`<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card confirm-card" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <button class="modal-close" data-action="close-modal" aria-label="\u53D6\u6D88">${we("close")}</button>
      <span class="confirm-icon">${we("exit")}</span>
      <span class="eyebrow">LEAVE THE TABLE?</span>
      <h2 id="confirm-title">\u78BA\u5B9A\u8981\u96E2\u958B\u724C\u684C\uFF1F</h2>
      <p>${i?"\u9019\u4E00\u5C40\u6703\u88AB\u8996\u70BA\u68C4\u6B0A\u4E26\u76F4\u63A5\u7D50\u675F\uFF0C\u672A\u5B8C\u6210\u7684\u724C\u5C40\u4E0D\u6703\u8A08\u5206\u3002":"\u9023\u7DDA\u5C0D\u5C40\u4E2D\u96E2\u958B\uFF0C\u4F60\u7684\u5E2D\u4F4D\u6703\u7ACB\u523B\u7531 AI \u8A17\u7BA1\uFF0C\u724C\u5C40\u4ECD\u6703\u7E7C\u7E8C\u9032\u884C\uFF1B\u7D50\u7B97\u6642\u4ECD\u6703\u66F4\u65B0\u4F60\u7684\u6230\u7E3E\u3002"}</p>
      <div class="modal-actions"><button class="btn btn--soft" data-action="close-modal">\u518D\u60F3\u4E00\u4E0B</button><button class="btn btn--danger" data-action="confirm-leave">\u78BA\u5B9A\u96E2\u958B</button></div>
    </div>
  </div>`}var De=new gl,Ft=null,en=null,yi=null,Vs=!1,Ws=null,_l=0,vl=!1,G1=null,Ke={screen:document.getElementById("screen"),dock:document.getElementById("sound-dock"),modal:document.getElementById("modal-root"),toasts:document.getElementById("toast-stack"),loading:document.getElementById("loading-veil"),loadingText:document.getElementById("loading-text"),bootError:document.getElementById("boot-error")},S={screen:"auth",token:localStorage.getItem("maj_token")||"",user:null,authMode:localStorage.getItem("maj_last_account")?"login":"register",authDraft:{account:localStorage.getItem("maj_last_account")||"",nickname:"",avatar:localStorage.getItem("maj_last_avatar")||"jade"},authError:"",authBusy:!1,leaderboard:{users:[],totalUsers:0},joinCode:"",joinError:"",pendingJoin:!1,pendingCreate:!1,room:null,you:null,game:null,selectedTileId:null,actionLock:!1,lastEventKey:null,lastTurnKey:null,resultHidden:!1,resultVisible:!1,resultSig:"",resultTimer:null,bannerTimer:null,eventToastTimer:null,audio:De.getState(),audioTrack:De.getState().trackName,audioOpen:!1,modal:null,clockOffset:0,countdownDeadline:0,lastTickSecond:null};window.__maj={app:S,audio:De,get scene(){return Ft},debug:{wsSend:It,handleAction:Yp,selectOrDiscard:Tl,giveHint:Sd,forceLogout:Cl}};function Xs(i){S.screen=i,document.body.dataset.screen=i}function yl(){clearTimeout(S.resultTimer),clearTimeout(S.bannerTimer),clearTimeout(S.eventToastTimer),S.resultTimer=null,S.bannerTimer=null,S.eventToastTimer=null}function rn(i,e="info",t=2600){if(!Ke.toasts)return;for(;Ke.toasts.children.length>=4;)Ke.toasts.firstElementChild.remove();let n=document.createElement("div");n.className=`toast toast--${e}`;let s=document.createElement("span");s.className="toast__glyph",s.innerHTML=we(e==="error"?"info":e==="success"?"check":"spark");let r=document.createElement("span");r.textContent=i,n.append(s,r),Ke.toasts.appendChild(n),setTimeout(()=>{n.classList.add("is-leaving"),setTimeout(()=>n.remove(),300)},t)}function Op(){Ke.toasts&&(Ke.toasts.innerHTML="")}function Tn(i){Ke.loading&&(Ke.loadingText&&(Ke.loadingText.textContent=i||"\u8ACB\u7A0D\u5019\u2026"),Ke.loading.classList.remove("hidden"),Ke.loading.setAttribute("aria-hidden","false"))}function sn(){Ke.loading&&(Ke.loading.classList.add("hidden"),Ke.loading.setAttribute("aria-hidden","true"))}async function kp(i,e){let t=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(i),t=!0)}catch{t=!1}if(!t)try{let n=document.createElement("textarea");n.value=i,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select(),t=document.execCommand("copy"),n.remove()}catch{t=!1}t?(De.playSfx("join"),rn(e||"\u5DF2\u8907\u88FD\u5230\u526A\u8CBC\u7C3F\u3002","success",2e3)):rn("\u8907\u88FD\u5931\u6557\uFF0C\u8ACB\u624B\u52D5\u9078\u53D6\u6587\u5B57\u3002","error",2200)}function H1(){Ke.dock&&(Ke.dock.innerHTML=vd(S.audio,S.audioOpen),Ke.dock.dataset.built="1")}function Fn(i=!1){if(!Ke.dock)return;if(S.audioTrack=S.audio.trackName,i||!Ke.dock.dataset.built){Ke.dock.innerHTML=vd(S.audio,S.audioOpen),Ke.dock.dataset.built="1";return}let e=S.audio,t=l=>Ke.dock.querySelector(l),n=t("#bgm-toggle");if(n){n.classList.toggle("is-on",e.musicOn),n.classList.toggle("is-off",!e.musicOn),n.setAttribute("aria-pressed",String(e.musicOn)),n.title=e.musicOn?"\u66AB\u505C\u80CC\u666F\u97F3\u6A02":"\u64AD\u653E\u80CC\u666F\u97F3\u6A02";let l=n.querySelector(".sound-btn__glyph");l&&(l.innerHTML=we(e.musicOn?"music":"volume-off"))}let s=t("#sfx-toggle");if(s){s.classList.toggle("is-on",e.sfxOn),s.classList.toggle("is-off",!e.sfxOn),s.setAttribute("aria-pressed",String(e.sfxOn)),s.title=e.sfxOn?"\u95DC\u9589\u97F3\u6548":"\u958B\u555F\u97F3\u6548";let l=s.querySelector(".sound-btn__glyph");l&&(l.innerHTML=we(e.sfxOn?"volume":"volume-off"))}let r=t("#audio-panel-toggle");r&&(r.classList.toggle("is-active",S.audioOpen),r.setAttribute("aria-expanded",String(S.audioOpen)));let a=t("#audio-popover");if(!a)return;a.classList.toggle("is-open",S.audioOpen);let o=a.querySelector(".audio-popover__now b");o&&(o.textContent=e.trackName),a.querySelectorAll(".track-option").forEach(l=>{let c=l.dataset.track===e.trackId;l.classList.toggle("is-selected",c),l.setAttribute("aria-checked",String(c));let d=l.querySelector(".track-option__check");d&&(d.innerHTML=c?we("check"):"")});for(let[l,c]of[["music",e.musicVolume],["sfx",e.sfxVolume]]){let d=a.querySelector(`[data-audio-volume="${l}"]`),h=Math.round(c*100);d&&document.activeElement!==d&&(d.value=String(h));let u=d?.parentElement?.querySelector("output");u&&(u.textContent=String(h))}a.querySelectorAll(".switch-pill").forEach((l,c)=>{let d=c===0?e.musicOn:e.sfxOn;l.classList.toggle("is-on",d);let h=l.querySelector("b");h&&(h.textContent=d?"\u958B":"\u95DC")})}var yd=null;function V1(i=45){yd==null&&(yd=setTimeout(()=>{yd=null,Fn();let e=document.querySelector('[data-bind="audio-track"]');e&&(e.textContent=S.audioTrack)},i))}De.onChange(i=>{S.audio=i,S.audioTrack=i.trackName,V1()});function Mi(){Ke.screen&&(Ke.screen.innerHTML=Tp(S))}async function W1(i){if(i.preventDefault(),S.authBusy)return;let e=i.target,t=new FormData(e),n=S.authMode==="register",s=String(t.get("account")??"").trim(),r=String(t.get("nickname")??"").trim(),a=String(t.get("password")??""),o=String(t.get("password2")??"");S.authDraft={...S.authDraft,account:s,nickname:n?r:S.authDraft.nickname,avatar:S.authDraft.avatar};let l="";if(s?n&&!/^[\p{L}\p{N}_]{3,16}$/u.test(s)?l="\u5E33\u865F\u9700\u70BA 3\u201316 \u4F4D\u4E2D\u82F1\u6587\u3001\u6578\u5B57\u6216\u5E95\u7DDA\u3002":n&&(r.length<2||r.length>12)?l="\u724C\u684C\u66B1\u7A31\u9700\u70BA 2\u201312 \u500B\u5B57\u3002":a?n&&(a.length<6||a.length>64)?l="\u5BC6\u78BC\u9700\u70BA 6\u201364 \u500B\u5B57\u5143\u3002":n&&a!==o&&(l="\u5169\u6B21\u8F38\u5165\u7684\u5BC6\u78BC\u4E0D\u4E00\u81F4\uFF0C\u8ACB\u518D\u78BA\u8A8D\u4E00\u6B21\u3002"):l="\u8ACB\u8F38\u5165\u5BC6\u78BC\u3002":l="\u8ACB\u5148\u8F38\u5165\u5E33\u865F\u3002",l){S.authError=l,Mi();let c=l.includes("\u66B1\u7A31")?"#auth-nickname":l.includes("\u4E0D\u4E00\u81F4")||l.includes("\u78BA\u8A8D")?"#auth-password2":s?"#auth-password":"#auth-account";setTimeout(()=>document.querySelector(c)?.focus(),20);return}S.authBusy=!0,S.authError="",Mi();try{let c=await fetch(n?"/api/register":"/api/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n?{account:s,nickname:r,password:a,avatar:S.authDraft.avatar}:{account:s,password:a})}),d=await c.json().catch(()=>({}));if(!c.ok)throw new Error(d.error||"\u7121\u6CD5\u5B8C\u6210\u5165\u5EA7\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66\u3002");S.token=d.token,localStorage.setItem("maj_token",d.token),localStorage.setItem("maj_last_account",s),localStorage.setItem("maj_last_avatar",S.authDraft.avatar||"jade"),S.user=d.user,S.authBusy=!1,S.authDraft={account:d.user.account,nickname:d.user.nickname,avatar:d.user.avatar},De.unlock().catch(()=>{}),De.playSfx(n?"join":"select"),await Al(),rn(n?`\u6B61\u8FCE\u5165\u5EA7\uFF0C${d.user.nickname}\uFF01\u4ECA\u665A\u5C31\u5F9E\u9019\u88E1\u958B\u59CB\u9023\u838A\u3002`:`\u6B61\u8FCE\u56DE\u4F86\uFF0C${d.user.nickname}\u3002\u4F4D\u5B50\u66FF\u4F60\u7559\u597D\u4E86\u3002`,"success",3200)}catch(c){S.authBusy=!1,S.authError=c.message||"\u9023\u7DDA\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u9023\u7DDA\u5F8C\u518D\u8A66\u4E00\u6B21\u3002",Mi(),setTimeout(()=>document.querySelector("#auth-password")?.focus(),20)}}function El(){yl(),S.game=null,S.room=null,S.you=null,S.selectedTileId=null,S.actionLock=!1,S.lastEventKey=null,S.lastTurnKey=null,S.resultHidden=!1,S.resultVisible=!1,S.resultSig="",S.countdownDeadline=0,S.lastTickSecond=null,document.body.classList.remove("has-result")}async function Al(){sn(),Qn(),El(),Xs("lobby"),S.joinCode="",S.joinError="",S.pendingJoin=!1,S.pendingCreate=!1,Ft?.setAmbient("lobby"),$s(),zp().catch(()=>{}),$1(),X1()}function $s(){S.screen==="lobby"&&(Ke.screen.innerHTML=Ap(S))}async function $1(){if(S.token)try{let i=await fetch("/api/me",{headers:{Authorization:`Bearer ${S.token}`}});if(i.status===401){Cl("\u767B\u5165\u5DF2\u5931\u6548\uFF0C\u8ACB\u91CD\u65B0\u767B\u5165\u3002");return}if(!i.ok)return;let e=await i.json();e.user&&(S.user=e.user,S.screen==="lobby"?$s():S.screen==="room"&&Ml())}catch{}}async function X1(){try{let i=await fetch("/api/leaderboard?limit=6");if(!i.ok)return;let e=await i.json();S.leaderboard={users:e.users||[],totalUsers:e.totalUsers||0},S.screen==="lobby"&&$s()}catch{}}function Ml(){S.screen!=="room"||!S.room||(Ke.screen.innerHTML=Cp(S))}function q1(i){sn(),S.pendingJoin=!1,S.pendingCreate=!1,S.joinError="",S.joinCode="";let e=S.screen!=="room",t=S.room?.seats?.filter(s=>s.occupied).length||0,n=i.room?.seats?.filter(s=>s.occupied).length||0;S.room=i.room,S.you=i.you,e?(Qn(),Op(),Xs("room"),yl(),S.game=null,S.selectedTileId=null,Ft?.setAmbient("room"),De.ctx&&De.playSfx("join"),Ml()):(n>t&&De.ctx&&De.playSfx("join"),Ml())}function Bp(){if(Ke.modal){if(S.modal==="rules")Ke.modal.innerHTML=Lp();else if(S.modal==="leave"&&S.game){let{view:i,meta:e}=S.game;Ke.modal.innerHTML=Dp({solo:e.modeKind!=="online",online:e.modeKind==="online",teamMode:e.teamMode})}else Ke.modal.innerHTML="";document.body.classList.toggle("has-modal",!!S.modal)}}function Y1(){S.modal="rules",Bp(),De.ctx&&De.playSfx("click")}function Qn(){!S.modal&&!Ke.modal?.innerHTML||(S.modal=null,Ke.modal.innerHTML="",document.body.classList.remove("has-modal"))}function It(i){if(en&&en.readyState===WebSocket.OPEN&&Vs)try{return en.send(JSON.stringify(i)),!0}catch{}return sn(),S.pendingJoin=!1,S.pendingCreate=!1,S.actionLock=!1,rn("\u9023\u7DDA\u5C1A\u672A\u5C31\u7DD2\uFF0C\u8ACB\u7A0D\u5019\u518D\u8A66\u4E00\u6B21\u3002","error",2e3),!1}function zp(){return en&&en.readyState===WebSocket.OPEN&&Vs?Promise.resolve(en):yi||(!S.token||!S.user?Promise.reject(new Error("\u5C1A\u672A\u767B\u5165")):(vl=!1,yi=new Promise((i,e)=>{let t=!1,n;try{n=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws?token=${encodeURIComponent(S.token)}`)}catch(s){yi=null,e(s);return}en=n,n.onopen=()=>{en===n&&(Vs=!0,_l=0,t=!0,yi=null,i(n))},n.onmessage=s=>{if(en!==n)return;let r;try{r=JSON.parse(s.data)}catch{return}K1(r)},n.onerror=()=>{},n.onclose=s=>{if(en!==n)return;let r=Vs;Vs=!1,en=null,yi=null,t||(t=!0,e(new Error("\u7121\u6CD5\u9023\u7DDA\u5230\u724C\u684C\u4F3A\u670D\u5668\u3002"))),Z1(s,r)}}),yi))}function Z1(i,e){if(vl||!S.user||!S.token)return;if(i.code===4001){Cl("\u767B\u5165\u5DF2\u5931\u6548\uFF0C\u8ACB\u91CD\u65B0\u767B\u5165\u3002");return}if(S.screen==="auth"||(S.pendingCreate=!1,S.pendingJoin=!1,S.actionLock=!1,Tn("\u9023\u7DDA\u4E2D\u65B7\uFF0C\u6B63\u5728\u91CD\u65B0\u9023\u7DDA\u2026"),Ws))return;let t=()=>{Ws=null,!(!S.user||vl)&&zp().then(()=>{sn(),_l=0;let n=S.screen;Al(),rn(n==="lobby"?"\u5DF2\u91CD\u65B0\u9023\u7DDA\u3002":"\u5DF2\u91CD\u65B0\u9023\u7DDA\uFF0C\u56DE\u5230\u724C\u684C\u5927\u5EF3\u3002","success",2200)}).catch(()=>{_l++,Ws=setTimeout(t,Math.min(5e3,1e3+_l*600))})};Ws=setTimeout(t,1e3)}function Gp(){if(vl=!0,clearTimeout(Ws),Ws=null,en)try{en.onclose=null,en.close()}catch{}en=null,Vs=!1,yi=null}async function Cl(i=""){let e=S.token,t=S.user?.account||S.authDraft.account||"";Gp(),sn(),Qn(),e&&fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${e}`}}).catch(()=>{}),S.token="",localStorage.removeItem("maj_token"),S.user=null,S.authMode="login",S.authDraft={account:t,nickname:"",avatar:S.authDraft.avatar||"jade"},S.authError=i||"",S.authBusy=!1,S.audioOpen=!1,El(),Xs("auth"),document.body.classList.remove("has-modal"),Ke.modal.innerHTML="",Ft?.setAmbient("hero"),Fn(),Mi(),i&&rn(i,"error",3200)}async function J1(){let i=S.token;if(Gp(),i)try{await fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${i}`}})}catch{}localStorage.removeItem("maj_token");let e=S.user?.account||"";S.token="",S.user=null,S.authMode="login",S.authDraft={account:e,nickname:"",avatar:S.authDraft.avatar||"jade"},S.authError="",S.authBusy=!1,S.audioOpen=!1,El(),Xs("auth"),sn(),Qn(),Ft?.setAmbient("hero"),Fn(),Mi(),rn("\u5DF2\u767B\u51FA\uFF0C\u4E0B\u6B21\u518D\u4F86\u6478\u5169\u5708\u3002","info",2200)}function K1(i){switch(i.type){case"hello":i.user&&(S.user=i.user);break;case"room":q1(i);break;case"game":r_(i);break;case"left":j1(i);break;case"error":Q1(i);break;default:break}}function j1(i){sn();let e=S.screen==="room"||S.screen==="game";El(),S.pendingJoin=!1,S.pendingCreate=!1,i.message&&rn(i.message,"info",3e3),S.user&&e&&Al()}function Q1(i){if(sn(),S.actionLock=!1,i.fatal){Cl(i.message||"\u767B\u5165\u5DF2\u5931\u6548\uFF0C\u8ACB\u91CD\u65B0\u767B\u5165\u3002");return}if(De.playSfx("error"),S.pendingJoin&&S.screen==="lobby"){S.pendingJoin=!1,S.joinError=i.message||"\u7121\u6CD5\u52A0\u5165\u9019\u9593\u724C\u623F\u3002",$s(),setTimeout(()=>document.getElementById("join-code")?.focus(),30);return}S.pendingJoin=!1,S.pendingCreate=!1,S.screen==="lobby"?$s():S.screen==="room"?Ml():S.screen==="game"&&S.game&&Vp(),rn(i.message||"\u52D5\u4F5C\u6C92\u6709\u6210\u529F\uFF0C\u8ACB\u518D\u8A66\u4E00\u6B21\u3002","error",2600)}function Hp(i,e=S.game){if(!e)return"\u724C\u53CB";let{room:t,meta:n}=e;return i===n.youSeat?"\u4F60":t?.seats?.[i]?.name||"\u724C\u53CB"}function e_(i){return`<span class="round-wind">\u6771\u98A8\u5708</span><span class="round-dot"></span><span class="round-no">\u7B2C ${i.handNo} \u5C40</span><span class="wall-chip">${we("tile")}<span>\u724C\u7246</span><b>${i.wallCount}</b></span>`}function t_(i,e){return i.modeKind==="solo"?'<span class="mode-chip-dot"></span><span>\u55AE\u4EBA\u724C\u5C40</span><small>\u4F60 \xD7 3 \u4F4D\u660E\u661F</small>':i.modeKind==="team_practice"?'<span class="mode-chip-dot mode-chip-dot--crimson"></span><span>\u7D44\u968A\u7DF4\u7FD2</span><small>2v2\u30FB\u8207\u66FC\u59AE\u540C\u968A</small>':`<span class="mode-chip-dot mode-chip-dot--gold"></span><span>\u597D\u53CB\u724C\u623F</span><strong>${e?.code||""}</strong>`}function Np(i,e,t,n){if(e.phase==="over")return e.result?.type==="win"&&e.result.winner===i?"\u672C\u5C40\u52DD\u51FA":e.result?.type==="draw"?"\u6D41\u5C40":"";if(e.phase==="claiming")return i===t.youSeat&&e.claimOptions?"\u53EF\u4EE5\u5BA3\u544A\uFF01":"\u8003\u616E\u5BA3\u544A\u2026";if(e.phase==="discard"&&e.turn===i){let s=n.seats[i];return i===t.youSeat?"\u8F2A\u5230\u4F60\u4E86":s?.isAI?"\u601D\u8003\u4E2D\u2026":"\u51FA\u724C\u4E2D\u2026"}return""}function Up(i,e,t){return!!(e.phase==="discard"&&e.turn===i||e.phase==="claiming"&&i===t.youSeat&&e.claimOptions)}function Vp(){if(!S.game||S.screen!=="game")return;let{view:i,meta:e,room:t}=S.game,n=e.youSeat,s=t.seats,r=document.getElementById("game-mode-chip");r&&(r.innerHTML=t_(e,t));let a=document.getElementById("game-round-info");a&&(a.innerHTML=e_(i));let o=h=>(n+h)%4,l=[["hud-top",o(2)],["hud-left",o(3)],["hud-right",o(1)]];for(let[h,u]of l){let p=document.getElementById(h),g=s[u];if(!p||!g)continue;let _=i.phase==="over"&&i.result?.type==="win"&&i.result.winner===u;p.innerHTML=Rp(g,{active:Up(u,i,e),winner:_,dealer:i.dealer===u,status:Np(u,i,e,t),teamMode:!!e.teamMode,kind:"op"})}let c=document.getElementById("hud-me"),d=s[n];if(c&&d){let h=Up(n,i,e),u=i.phase==="over"&&i.result?.type==="win"&&i.result.winner===n,p=e.teamMode?ta[n%2]:"gold",g=e.teamMode?`<span class="team-tag team-tag--${p}">${zs[n%2]}</span>`:"",_=h&&i.deadline>0;c.innerHTML=`<div class="me-panel ${h?"is-active":""} ${u?"is-winner":""}">
      <div class="avatar-orb avatar-orb--${p}">
        ${Hs(d)}
        ${i.dealer===n?'<span class="dealer-pin" title="\u838A\u5BB6">\u838A</span>':""}
        ${h?'<span class="turn-orbit" aria-hidden="true"></span>':""}
      </div>
      <div class="me-panel__copy">
        <div class="me-panel__name"><span class="seat-name">${ia(d.name)}</span><em class="pill pill--you">\u4F60</em>${g}</div>
        <div class="me-panel__meta"><b class="seat-score">${Gs(d.score||0)} \u5206</b><span class="me-panel__status">${ia(Np(n,i,e,t))}</span></div>
      </div>
      ${_?`<span class="deadline-pill">${we("clock")}<b data-deadline="${i.deadline}">\u2026</b><small>\u79D2</small></span>`:""}
    </div>`}qi(),qs(),Ys(),i.phase==="over"&&S.resultVisible&&!S.resultHidden&&Rl(),Wp()}function Fp(){let i=S.game?.view;return!i||!i.deadline?"":`<span class="action-timer" aria-label="\u5269\u9918\u6642\u9593">${we("clock")}<b data-deadline="${i.deadline}">\u2026</b><small>\u79D2</small></span>`}function qi(){let i=document.getElementById("action-bar");if(!i||!S.game)return;let{view:e,meta:t}=S.game,n=t.youSeat,s="";if(e.phase==="claiming"&&e.claimOptions){let r=e.claimOptions,a=S.actionLock?"disabled":"";s=`<div class="action-card action-card--claim">
      <div class="action-status"><span class="status-dot"></span><span>\u53EF\u4EE5\u5BA3\u544A\uFF01</span>${Fp()}</div>
      <div class="action-buttons">
        ${r.hu?`<button class="act-btn act-btn--hu" data-action="claim" data-claim="hu" ${a}>\u80E1 <small>\u80E1\u724C</small></button>`:""}
        ${r.gang?`<button class="act-btn act-btn--gold" data-action="claim" data-claim="gang" ${a}>\u69D3 <small>\u660E\u69D3</small></button>`:""}
        ${r.peng?`<button class="act-btn act-btn--jade" data-action="claim" data-claim="peng" ${a}>\u78B0 <small>\u523B\u5B50</small></button>`:""}
        ${(r.chow||[]).map(o=>`<button class="act-btn act-btn--ink" data-action="claim" data-claim="chow" data-chow-start="${o.start}" ${a}>\u5403 <small>${ia(o.label)}</small></button>`).join("")}
        <button class="act-btn act-btn--pass" data-action="claim" data-claim="pass" ${a}>\u904E <small>\u4E0D\u5BA3\u544A</small></button>
      </div>
    </div>`}else if(e.phase==="claiming"&&e.claimWaiting)s='<div class="action-wait"><span class="spinner spinner--light"></span><span>\u7B49\u5F85\u5176\u4ED6\u73A9\u5BB6\u8868\u614B\u2026</span></div>';else if(e.phase==="discard"&&e.turn===n){let r=e.selfActions||{canHu:!1,angang:[],addGang:[]},a=S.selectedTileId,o=a!=null&&e.hand.includes(a)?bi(a):null,l=S.actionLock?"disabled":"",c=[];r.canHu&&c.push(`<button class="act-btn act-btn--hu act-btn--pulse" data-action="self-action" data-kind="hu" ${l}>\u81EA\u6478 <small>\u80E1\u724C\u30FB+\u53F0</small></button>`);for(let d of r.angang||[])c.push(`<button class="act-btn act-btn--gold" data-action="self-action" data-kind="angang" data-tile-type="${d}" ${l}>\u6697\u69D3 <small>${nn[d]}</small></button>`);for(let d of r.addGang||[])c.push(`<button class="act-btn act-btn--gold" data-action="self-action" data-kind="addgang" data-tile-type="${d}" ${l}>\u52A0\u69D3 <small>${nn[d]}</small></button>`);o!=null&&c.unshift(`<button class="act-btn act-btn--discard" data-action="discard-selected" ${l}>\u6253\u51FA <small>${nn[o]}</small><kbd>Enter</kbd></button>`),c.push(`<button class="act-btn act-btn--hint" data-action="hint-discard" title="\u8B93 AI \u5E6B\u4F60\u6311\u4E00\u5F35\u597D\u724C" ${l}>${we("tip")}<span>\u63D0\u793A</span></button>`),s=`<div class="action-card">
      <div class="action-status"><span class="status-dot"></span><span>${o!=null?`\u5DF2\u9078 ${nn[o]}\u30FB\u518D\u6309\u4E00\u6B21\u6216\u6309\u300C\u6253\u51FA\u300D`:"\u8F2A\u5230\u4F60\u4E86\u30FB\u8ACB\u9EDE\u9078\u624B\u724C"}</span>${Fp()}</div>
      <div class="action-buttons">${c.join("")}</div>
    </div>`}i.innerHTML=s,i.classList.toggle("is-visible",!!s)}function qs(){let i=document.getElementById("hand-sr");if(!i||!S.game)return;let{view:e,meta:t}=S.game;if(e.phase==="over"||!e.hand?.length){i.innerHTML="";return}let n=e.drawnTileId,s=n!=null&&e.hand.includes(n)?[...e.hand.filter(r=>r!==n),n]:e.hand;i.innerHTML=s.map(r=>{let a=bi(r);return`<button type="button" data-action="sr-select" data-tile-id="${r}" aria-pressed="${S.selectedTileId===r}">${nn[a]}${r===n?"\uFF08\u525B\u6478\u5230\uFF09":""}</button>`}).join("")}function Ys(){let i=document.getElementById("mobile-hand");if(!i||!S.game)return;let{view:e}=S.game,t=qp();if(!t.length){i.innerHTML="";return}let n=e.drawnTileId;i.innerHTML=t.map(r=>{let a=bi(r);return`<button type="button" class="${["mobile-tile",r===n?"is-drawn":"",r===S.selectedTileId?"is-selected":""].filter(Boolean).join(" ")}" data-action="mobile-tile" data-tile-id="${r}" aria-label="${nn[a]}${r===n?"\uFF0C\u525B\u6478\u5230":""}" aria-pressed="${r===S.selectedTileId}"><img src="${ul(a)}" alt="" draggable="false"></button>`}).join("");let s=i.querySelector(".is-selected");if(s)try{s.scrollIntoView({inline:"nearest",block:"nearest"})}catch{}}function Wp(){if(S.screen!=="game"||!S.game)return;let i=S.game.view?.deadline;if(!i){S.countdownDeadline=0;return}let e=Date.now()+S.clockOffset,t=i-e;S.countdownDeadline!==i&&(S.countdownDeadline=i,S.lastTickSecond=null);let n=Math.max(0,Math.ceil(t/1e3));document.querySelectorAll("[data-deadline]").forEach(s=>{if(s.dataset.deadline!==String(i))return;s.textContent!==String(n)&&(s.textContent=String(n));let r=n<=5;s.classList.toggle("is-urgent",r),s.closest(".action-timer, .deadline-pill")?.classList.toggle("is-urgent",r)}),t>0&&t<=5600&&n!==S.lastTickSecond&&n>0&&(S.lastTickSecond=n,De.playSfx("tick"))}function ia(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function Xi(i,e="info",t=2200){let n=document.getElementById("event-toast");n&&(clearTimeout(S.eventToastTimer),n.textContent=i,n.dataset.tone=e,n.classList.remove("is-visible"),n.offsetWidth,n.classList.add("is-visible"),S.eventToastTimer=setTimeout(()=>n.classList.remove("is-visible"),t))}function Sl(){clearTimeout(S.eventToastTimer),S.eventToastTimer=null;let i=document.getElementById("event-toast");i&&i.classList.remove("is-visible")}function na(i,e,t="gold"){let n=document.getElementById("call-banner");n&&(clearTimeout(S.bannerTimer),n.dataset.tone=t,n.innerHTML=`<span class="call-word">${ia(i)}</span><span class="call-sub">${ia(e)}</span>`,n.classList.remove("is-showing"),n.offsetWidth,n.classList.add("is-showing"),S.bannerTimer=setTimeout(()=>n.classList.remove("is-showing"),1150))}function $p(){clearTimeout(S.bannerTimer),S.bannerTimer=null;let i=document.getElementById("call-banner");i&&i.classList.remove("is-showing")}function n_(i){if(!i||!S.game)return;let{view:e,room:t,meta:n}=S.game,s=n.youSeat,r=o=>Hp(o),a=i.tileType!=null?nn[i.tileType]:"";switch(i.type){case"discard":De.playSfx("discard"),Xi(`${r(i.seat)} \u6253\u51FA ${a}`,"discard",1800);break;case"peng":De.playSfx("peng"),na("\u78B0\uFF01",`${r(i.seat)}\u30FB${a}`,"jade"),Xi(`${r(i.seat)} \u78B0\u4E86 ${a}`,"claim",2200);break;case"gang":De.playSfx("gang"),na("\u69D3\uFF01",`${r(i.seat)}\u30FB\u660E\u69D3 ${a}`,"gold"),Xi(`${r(i.seat)} \u660E\u69D3 ${a}`,"claim",2300);break;case"angang":De.playSfx("gang"),na("\u6697\u69D3\uFF01",`${r(i.seat)}\u30FB${a} \xD7 4`,"gold"),Xi(`${r(i.seat)} \u6697\u69D3\u56DB\u5F35 ${a}`,"claim",2300);break;case"addgang":De.playSfx("gang"),na("\u52A0\u69D3\uFF01",`${r(i.seat)}\u30FB${a}`,"gold"),Xi(`${r(i.seat)} \u52A0\u69D3 ${a}`,"claim",2300);break;case"chow":{De.playSfx("chow");let o=i.start!=null?[0,1,2].map(l=>nn[i.start+l]).join("\u3001"):"";na("\u5403\uFF01",`${r(i.seat)}\u30FB${o}`,"ink"),Xi(`${r(i.seat)} \u5403 ${a}\uFF0C\u6E4A\u6210 ${o}`,"claim",2400);break}case"hu":De.playSfx("hu",{soft:i.seat!==s}),Sl(),wl(e.handNo,560);break;case"drawgame":De.playSfx("drawgame"),Sl(),wl(e.handNo,360);break;default:break}}function wl(i,e){clearTimeout(S.resultTimer),S.resultTimer=setTimeout(()=>{S.resultTimer=null,!(!S.game||S.game.view.phase!=="over"||S.game.view.handNo!==i)&&(S.resultHidden||(S.resultVisible=!0,Sl(),$p(),Rl()))},e)}function i_(){if(!S.game)return"";let{view:i,meta:e,room:t}=S.game;return JSON.stringify([e.roomId,i.handNo,e.isHost,e.modeKind,i.result?.scoresAfter,t.seats.map(n=>[n.occupied,n.name,n.score,n.isHost,n.isAI])])}function Rl(){let i=document.getElementById("result-root"),e=document.getElementById("reopen-result");if(!i)return;let t=!!S.game&&S.game.view.phase==="over"&&!!S.game.view.result,n=t&&!S.resultHidden&&S.resultVisible;if(document.body.classList.toggle("has-result",n),!n){i.innerHTML="",e&&e.classList.toggle("hidden",!(t&&S.resultHidden));return}let s=i_();if(s===S.resultSig&&i.querySelector(".result-overlay")){e&&e.classList.add("hidden");return}S.resultSig=s;let{view:r,meta:a,room:o}=S.game;i.innerHTML=Pp({view:r,meta:a,room:o,myId:S.user?.id}),e&&e.classList.add("hidden")}function Xp(){!S.game||S.game.view.phase!=="over"||(S.resultHidden=!0,S.resultVisible=!1,clearTimeout(S.resultTimer),S.resultTimer=null,S.resultSig="",Rl(),De.ctx&&De.playSfx("click"))}function s_(){!S.game||S.game.view.phase!=="over"||(S.resultHidden=!1,S.resultVisible=!0,S.resultSig="",Rl(),De.ctx&&De.playSfx("click"))}function r_(i){sn(),S.pendingJoin=!1,S.pendingCreate=!1,S.joinError="";let e=S.game,t=S.screen!=="game"||!document.getElementById("game-shell"),n=!e||e.meta.roomId!==i.meta.roomId||e.meta.youSeat!==i.meta.youSeat||e.view.handNo!==i.view.handNo||(e.room?.code||null)!==(i.room?.code||null);if(S.clockOffset=(i.meta.serverNow??Date.now())-Date.now(),S.actionLock=!1,S.room=i.room,S.game={view:i.view,meta:i.meta,room:i.room},t&&(Qn(),Op(),yl(),Xs("game"),Ke.screen.innerHTML=Ip(),S.lastEventKey=null,S.lastTurnKey=null,S.resultHidden=!1,S.resultVisible=!1,S.resultSig="",S.selectedTileId=null,S.countdownDeadline=0),n){yl(),document.body.classList.remove("has-result"),S.selectedTileId=null,S.resultHidden=!1,S.resultVisible=!1,S.resultSig="",S.lastEventKey=null,S.lastTurnKey=null,S.countdownDeadline=0,S.lastTickSecond=null;let a=document.getElementById("result-root");a&&(a.innerHTML=""),document.getElementById("reopen-result")?.classList.add("hidden"),$p(),Sl()}Ft&&Ft.setGameView(i.view,i.meta);let{view:s,meta:r}=S.game;S.selectedTileId!=null&&!(s.phase==="discard"&&s.turn===r.youSeat&&s.hand.includes(S.selectedTileId))&&(S.selectedTileId=null),Ft?.setSelectedTile(S.selectedTileId),Vp(),a_(e,i,{entering:t,handChanged:n})}function a_(i,e,{entering:t,handChanged:n}){let{view:s,meta:r}=e,a=r.youSeat,o=s.event,l=!1;if(o){let c=`${r.roomId}:${s.handNo}:${o.seq}`;S.lastEventKey!==c&&(S.lastEventKey=c,l=!0)}if(n?(De.playSfx("deal"),s.phase==="discard"&&Xi(`\u65B0\u4E00\u5C40\u958B\u59CB\u30FB${Hp(s.dealer)}\u5750\u838A`,"info",2200),s.phase==="over"&&wl(s.handNo,420)):l&&o.type!=="deal"&&n_(o),s.phase==="over"&&S.resultTimer==null&&!S.resultVisible&&!S.resultHidden&&wl(s.handNo,420),s.phase==="discard"&&s.turn===a){let c=`d:${s.handNo}:${o?.seq||0}`;S.lastTurnKey!==c&&(S.lastTurnKey=c,n||De.playSfx("turn"))}else if(s.phase==="claiming"&&s.claimOptions){let c=`c:${s.handNo}:${o?.seq||0}`;S.lastTurnKey!==c&&(S.lastTurnKey=c,n||De.playSfx("turn"))}else s.phase==="over"&&(S.lastTurnKey=null)}function Tl(i){if(!S.game||S.screen!=="game")return;let{view:e,meta:t}=S.game,n=t.youSeat;if(e.phase==="claiming"&&e.claimOptions){De.playSfx("error"),rn("\u8ACB\u5148\u9078\u64C7\u8981\u5403\u3001\u78B0\u3001\u69D3\u3001\u80E1\uFF0C\u6216\u6309\u300C\u904E\u300D\u3002","info",1900);return}if(e.phase!=="discard"||e.turn!==n){De.playSfx("error");return}if(!S.actionLock&&e.hand.includes(i)){if(S.selectedTileId===i){Md();return}S.selectedTileId=i,Ft?.setSelectedTile(i),De.playSfx("select"),qi(),qs(),Ys()}}function Md(){if(!S.game||S.actionLock)return;let{view:i,meta:e}=S.game,t=e.youSeat,n=S.selectedTileId;if(i.phase!=="discard"||i.turn!==t||n==null||!i.hand.includes(n))return;if(S.actionLock=!0,De.playSfx("click"),!It({type:"game:action",action:{action:"discard",tileId:n}})){S.actionLock=!1;return}S.selectedTileId=null,Ft?.setSelectedTile(null),qi(),qs(),Ys()}function o_(i,e){if(!S.game||S.actionLock)return;let{view:t}=S.game,n=t.claimOptions;if(t.phase!=="claiming"||!n||i==="hu"&&!n.hu||i==="gang"&&!n.gang||i==="peng"&&!n.peng||i==="chow"&&!(n.chow||[]).some(a=>a.start===Number(e)))return;S.actionLock=!0,De.playSfx("click");let s={action:i};if(i==="chow"&&(s.chowStart=Number(e)),!It({type:"game:action",action:s})){S.actionLock=!1;return}qi()}function l_(i,e){if(!S.game||S.actionLock)return;let{view:t,meta:n}=S.game;if(t.phase!=="discard"||t.turn!==n.youSeat)return;let s=t.selfActions||{};if(i==="hu"&&!s.canHu||i==="angang"&&!(s.angang||[]).includes(Number(e))||i==="addgang"&&!(s.addGang||[]).includes(Number(e)))return;S.actionLock=!0,De.playSfx("click");let r={action:i};(i==="angang"||i==="addgang")&&(r.tileType=Number(e)),It({type:"game:action",action:r})||(S.actionLock=!1)}function qp(){if(!S.game)return[];let{view:i}=S.game,e=i.drawnTileId;return e!=null&&i.hand.includes(e)?[...i.hand.filter(t=>t!==e),e]:[...i.hand]}function Sd(){if(!S.game)return;let{view:i,meta:e}=S.game;if(!(S.actionLock||i.phase!=="discard"||i.turn!==e.youSeat))try{let t=vp(i.hand,i.melds[e.youSeat]?.length||0);if(t==null)return;S.selectedTileId=t,Ft?.setSelectedTile(t),De.playSfx("select"),qi(),qs(),Ys(),rn(`\u63D0\u793A\uFF1A\u6253\u51FA\u300C${nn[bi(t)]}\u300D\u662F\u500B\u597D\u9078\u64C7\u3002`,"info",2300)}catch{rn("\u76EE\u524D\u7121\u6CD5\u63D0\u4F9B\u63D0\u793A\u3002","error",1800)}}function c_(i){if(!S.game)return;let{view:e,meta:t}=S.game;if(e.phase!=="discard"||e.turn!==t.youSeat||S.actionLock)return;let n=qp();if(!n.length)return;let s=S.selectedTileId!=null?n.indexOf(S.selectedTileId):-1,r=s===-1?i>0?0:n.length-1:(s+i+n.length)%n.length;S.selectedTileId=n[r],Ft?.setSelectedTile(S.selectedTileId),De.playSfx("select"),qi(),qs(),Ys()}function d_(){S.selectedTileId=null,Ft?.setSelectedTile(null),qi(),qs(),Ys()}function h_(){if(!S.game)return;let{view:i,meta:e}=S.game;if(i.phase==="over"){e.modeKind==="online"&&e.isHost?It({type:"room:close"}):It({type:"room:leave"});return}S.modal="leave",Bp()}function u_(){if(S.pendingJoin)return;let i=document.getElementById("join-code"),e=String(i?.value??S.joinCode??"").trim().toUpperCase();if(S.joinCode=e,!/^[A-Z0-9]{4}$/.test(e)){S.joinError="\u8ACB\u8F38\u5165 4 \u4F4D\u6578\u7684\u724C\u623F\u4EE3\u865F\uFF08\u82F1\u6587\u5B57\u6BCD\u6216\u6578\u5B57\uFF09\u3002",$s(),setTimeout(()=>document.getElementById("join-code")?.focus(),30);return}S.joinError="",S.pendingJoin=!0;let t=document.getElementById("join-error");if(t&&(t.classList.remove("is-visible"),t.textContent=""),!It({type:"room:join",code:e})){S.pendingJoin=!1;return}Tn("\u6B63\u5728\u524D\u5F80\u724C\u623F\u2026")}async function Yp(i,e){if(i)switch(i){case"auth-tab":{if(S.authBusy)return;let t=e.dataset.mode==="login"?"login":"register";if(t===S.authMode)return;S.authMode=t,S.authError="",Mi(),setTimeout(()=>document.querySelector(t==="login"?"#auth-password":"#auth-account")?.focus(),30);return}case"pick-avatar":{if(S.authBusy)return;let t=e.dataset.avatar;if(!t)return;let n=document.getElementById("auth-nickname");n&&(S.authDraft.nickname=n.value);let s=document.getElementById("auth-account");s&&(S.authDraft.account=s.value),S.authDraft.avatar=t,De.ctx&&De.playSfx("select");let r=document.getElementById("avatar-picker");r?r.querySelectorAll(".avatar-choice").forEach(a=>{let o=a.dataset.avatar===t;a.classList.toggle("is-active",o),a.setAttribute("aria-checked",String(o))}):Mi();return}case"logout":await J1();return;case"toggle-bgm":await De.toggleMusic(),De.getState().running&&De.getState().musicOn&&De.playSfx("click"),Fn();return;case"toggle-sfx":await De.toggleSfx(),De.playSfx("click"),Fn();return;case"toggle-audio-panel":S.audioOpen=!S.audioOpen,Fn();return;case"set-track":await De.setTrack(e.dataset.track),De.playSfx("select"),Fn();return;case"start-solo":if(S.pendingCreate)return;S.pendingCreate=!0,It({type:"solo:start",mode:"solo"})?Tn("\u6B63\u5728\u70BA\u4F60\u6D17\u724C\u2026"):S.pendingCreate=!1;return;case"start-practice":if(S.pendingCreate)return;S.pendingCreate=!0,It({type:"solo:start",mode:"team_practice"})?Tn("\u6B63\u5728\u53EC\u96C6\u660E\u661F\u968A\u53CB\u2026"):S.pendingCreate=!1;return;case"create-room":if(S.pendingCreate)return;S.pendingCreate=!0,S.joinError="",It({type:"room:create",teamMode:!0})?Tn("\u6B63\u5728\u4F48\u7F6E\u79C1\u4EBA\u724C\u623F\u2026"):S.pendingCreate=!1;return;case"take-seat":De.playSfx("click"),It({type:"room:seat",seat:Number(e.dataset.seat)});return;case"add-bot":De.playSfx("click"),It({type:"room:addBot"});return;case"remove-bot":De.playSfx("click"),It({type:"room:removeBot",seat:Number(e.dataset.seat)});return;case"start-room":De.playSfx("click"),It({type:"room:start"})&&Tn("\u6B63\u5728\u767C\u724C\u2026");return;case"leave-room":Tn("\u6B63\u5728\u96E2\u958B\u724C\u623F\u2026"),It({type:"room:leave"})||sn();return;case"copy-code":{let t=S.room?.code;t&&kp(t,"\u724C\u623F\u4EE3\u865F\u5DF2\u8907\u88FD\uFF0C\u5FEB\u50B3\u7D66\u968A\u53CB\uFF01");return}case"copy-invite":{let t=S.room?.code;t&&kp(`\u5FEB\u4F86\u300A\u660E\u661F\u4E09\u7F3A\u4E00\u300B\u548C\u6211\u7D44\u968A\u6253\u724C\uFF01\u724C\u623F\u4EE3\u865F\uFF1A${t}\uFF0C\u52A0\u5165\u7DB2\u5740\uFF1A${location.origin}`,"\u9080\u8ACB\u6587\u5B57\u5DF2\u8907\u88FD\uFF0C\u8CBC\u7D66\u968A\u53CB\u5C31\u80FD\u4E00\u8D77\u958B\u684C\uFF01");return}case"open-rules":Y1();return;case"close-modal":Qn();return;case"modal-backdrop":return;case"leave-table":h_();return;case"confirm-leave":Qn(),Tn("\u6B63\u5728\u96E2\u958B\u724C\u684C\u2026"),It({type:"room:leave"})||sn();return;case"reset-camera":Ft?.resetCamera(),De.playSfx("click"),rn("\u5DF2\u91CD\u7F6E\u724C\u684C\u8996\u89D2\u3002","info",1500);return;case"next-hand":if(S.actionLock)return;S.actionLock=!0,De.playSfx("click"),It({type:"room:nextHand"})?Tn("\u6B63\u5728\u6D17\u724C\uFF0C\u6E96\u5099\u4E0B\u4E00\u5C40\u2026"):S.actionLock=!1;return;case"result-leave":Tn("\u6B63\u5728\u96E2\u958B\u724C\u684C\u2026"),It({type:"room:leave"})||sn();return;case"result-close":Tn("\u6B63\u5728\u7D50\u675F\u724C\u623F\u2026"),It({type:"room:close"})||sn();return;case"hide-result":Xp();return;case"show-result":s_();return;case"discard-selected":Md();return;case"claim":o_(e.dataset.claim,e.dataset.chowStart);return;case"self-action":l_(e.dataset.kind,e.dataset.tileType);return;case"hint-discard":Sd();return;case"sr-select":Tl(Number(e.dataset.tileId));return;case"mobile-tile":Tl(Number(e.dataset.tileId));return;default:return}}function p_(i){let e=i.target.closest?.("[data-action]");if(S.audioOpen&&!i.target.closest?.("#sound-dock")&&(S.audioOpen=!1,Fn()),!e)return;let t=e.dataset.action;if(t==="modal-backdrop"){i.target===e&&Qn();return}e.disabled||Promise.resolve(Yp(t,e)).catch(n=>{console.error(n),sn(),S.actionLock=!1,rn("\u8655\u7406\u52D5\u4F5C\u6642\u767C\u751F\u932F\u8AA4\uFF0C\u8ACB\u518D\u8A66\u4E00\u6B21\u3002","error",2200)})}function f_(i){i.target.id==="auth-form"?W1(i):i.target.id==="join-form"&&(i.preventDefault(),u_())}function m_(i){let e=i.target;if(e){if(e.id==="join-code"){let t=String(e.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4);if(S.joinCode=t,e.value!==t&&(e.value=t),S.joinError){S.joinError="";let n=document.getElementById("join-error");n&&(n.classList.remove("is-visible"),n.textContent="")}return}if(e.id==="auth-account"){S.authDraft.account=e.value;return}if(e.id==="auth-nickname"){S.authDraft.nickname=e.value;let t=(Array.from(e.value.trim())[0]||"\u96C0").toUpperCase();document.querySelectorAll("#avatar-picker .seal-glyph").forEach(n=>{n.textContent=t});return}if(e.matches?.("[data-audio-volume]")){let t=Math.min(1,Math.max(0,Number(e.value)/100));e.dataset.audioVolume==="music"?De.setMusicVolume(t):De.setSfxVolume(t);let n=e.parentElement?.querySelector("output");n&&(n.textContent=String(Math.round(t*100)))}}}function g_(i){i.target?.matches?.("[data-audio-volume]")&&Fn()}function x_(i){let e=i.target,t=e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable);if(i.key==="Escape"){if(S.modal){Qn(),i.preventDefault();return}if(S.audioOpen){S.audioOpen=!1,Fn();return}if(t)return;if(S.screen==="game"&&S.game){let{view:r}=S.game;if(!S.resultHidden&&S.resultVisible&&r.phase==="over"){Xp(),i.preventDefault();return}r.phase==="discard"&&S.selectedTileId!=null&&(d_(),i.preventDefault())}return}if(t||S.modal||S.screen!=="game"||!S.game)return;let{view:n,meta:s}=S.game;i.key==="Enter"?n.phase==="discard"&&n.turn===s.youSeat&&S.selectedTileId!=null&&(i.preventDefault(),Md()):i.key==="ArrowLeft"||i.key==="ArrowRight"?n.phase==="discard"&&n.turn===s.youSeat&&(i.preventDefault(),c_(i.key==="ArrowRight"?1:-1)):(i.key==="h"||i.key==="H")&&n.phase==="discard"&&n.turn===s.youSeat&&(i.preventDefault(),Sd())}function b_(i){Tl(i)}function Zp(i){console.error("3D \u5834\u666F\u555F\u52D5\u5931\u6557\uFF1A",i),Ke.bootError&&(Ke.bootError.classList.remove("hidden"),Ke.bootError.innerHTML='<div class="boot-error__card"><span class="brand-seal"><span>\u96C0</span></span><h2>3D \u724C\u684C\u66AB\u6642\u7121\u6CD5\u8F09\u5165</h2><p>\u9019\u500B\u700F\u89BD\u5668\u76EE\u524D\u7121\u6CD5\u555F\u7528 WebGL\u3002\u8ACB\u4F7F\u7528\u652F\u63F4\u786C\u9AD4\u52A0\u901F\u7684 Chrome\u3001Edge \u6216 Firefox\uFF0C\u4E26\u78BA\u8A8D\u5DF2\u958B\u555F\u300C\u5716\u5F62\u52A0\u901F\u300D\uFF0C\u518D\u91CD\u65B0\u6574\u7406\u9801\u9762\u3002</p><button class="btn btn--gold" onclick="location.reload()">\u91CD\u65B0\u6574\u7406</button></div>')}async function __(){Ke.bootError&&Ke.bootError.classList.add("hidden"),H1(),document.addEventListener("click",p_),document.addEventListener("submit",f_),document.addEventListener("input",m_),document.addEventListener("change",g_),document.addEventListener("keydown",x_);try{await Promise.race([Promise.all([document.fonts.ready,document.fonts.load('900 48px "Noto Serif TC"',"\u660E\u661F\u4E09\u7F3A\u4E00"),document.fonts.load('600 20px "Noto Sans TC"',"\u660E\u661F\u4E09\u7F3A\u4E00")]),new Promise(i=>setTimeout(i,2200))])}catch{}try{Ft=new pl(document.getElementById("scene"),{onTileClick:b_}),Ft.init(),Ft.setAmbient("hero")}catch(i){Ft=null,Zp(i),document.body.classList.add("no-webgl")}if(Xs("auth"),Mi(),document.body.classList.add("is-ready"),G1=setInterval(Wp,140),S.token)try{let i=await fetch("/api/me",{headers:{Authorization:`Bearer ${S.token}`}});if(i.ok){let e=await i.json();e.user&&(S.user=e.user,S.authDraft={account:e.user.account,nickname:e.user.nickname,avatar:e.user.avatar},await Al())}else S.token="",localStorage.removeItem("maj_token")}catch{}}__().catch(i=>{console.error(i),Zp(i)});
