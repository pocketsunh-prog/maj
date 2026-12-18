var Th=0,wc=1,Eh=2;var Gi=1,Ah=2,Ls=3,bi=0,nn=1,Un=2,Vi=0,ks=1,Wi=2,Tc=3,Ec=4,Ch=5;var $i=100,Rh=101,Ih=102,Ph=103,Lh=104,kh=200,Dh=201,Nh=202,Uh=203,Ac=204,Cc=205,Oh=206,Fh=207,Bh=208,zh=209,Hh=210,Gh=211,Vh=212,Wh=213,$h=214,Fa=0,Ba=1,za=2,gs=3,Ha=4,Ga=5,Va=6,Wa=7,Rc=0,Xh=1,qh=2,On=0,Ic=1,Pc=2,Lc=3,Wr=4,kc=5,Dc=6,Nc=7;var Uc=300,Xi=301,Ds=302,So=303,Mo=304,$a=1e3,In=1001,Xa=1002,Ft=1003,Yh=1004;var $r=1005;var en=1006,wo=1007;var Kn=1008;var rn=1009,Oc=1010,Fc=1011,Ns=1012,To=1013,Mn=1014,wn=1015,Tn=1016,Eo=1017,Ao=1018,qi=1020,Bc=35902,zc=35899,Hc=1021,Gc=1022,En=1023,Zn=1026,Qn=1027,Vc=1028,Co=1029,_i=1030,Ro=1031;var Io=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,Po=35840,Lo=35841,ko=35842,Do=35843,No=36196,Uo=37492,Oo=37496,Fo=37488,Bo=37489,Jr=37490,zo=37491,Ho=37808,Go=37809,Vo=37810,Wo=37811,$o=37812,Xo=37813,qo=37814,Yo=37815,Zo=37816,Jo=37817,jo=37818,Ko=37819,Qo=37820,el=37821,tl=36492,nl=36494,il=36495,sl=36283,rl=36284,jr=36285,al=36286;var hr=2300,qa=2301,Ua=2302,cc=2303,dc=2400,hc=2401,uc=2402;var Zh=3200;var ol=0,Jh=1,ei="",qt="srgb",ur="srgb-linear",pr="linear",ht="srgb";var Oa=7680;var jh=519,Kh=512,Qh=513,eu=514,Wc=515,tu=516,nu=517,$c=518,Xc=519,qc=35044;var Yc="300 es",mn=2e3,xs=2001;function pf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ff(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function iu(){let i=fr("canvas");return i.style.display="block",i}var Vd={},bs=null;function mr(...i){let e="THREE."+i.shift();bs?bs("log",e,...i):console.log(e,...i)}function su(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=su(i);let e="THREE."+i.shift();if(bs)bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=su(i);let e="THREE."+i.shift();if(bs)bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function lr(...i){let e=i.join(" ");e in Vd||(Vd[e]=!0,He(...i))}function ru(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var au={[Fa]:Fa,[za]:Va,[Ha]:Ha,[gs]:Ga,[Ba]:Ba,[Va]:za,[Wa]:Wa,[Ga]:gs},Pn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ol=Math.PI/180,gr=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function mf(i,e){return(i%e+e)%e}function Fl(i,e,t){return(1-t)*i+t*e}function ou(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lu(i,e){if(e.constructor===Float32Array)return i;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cu(i,e){if(e.constructor===Float32Array)return i;let t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3],h=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==h||c!==p||d!==g){let m=l*h+c*p+d*g+u*_;m<0&&(h=-h,p=-p,g=-g,_=-_,m=-m);let f=1-o;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);f=Math.sin(f*y)/T,o=Math.sin(o*y)/T,l=l*f+h*o,c=c*f+p*o,d=d*f+g*o,u=u*f+_*o}else{l=l*f+h*o,c=c*f+p*o,d=d*f+g*o,u=u*f+_*o;let y=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=y,c*=y,d*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*u+l*p-c*h,e[t+1]=l*g+d*h+c*u-o*p,e[t+2]=c*g+d*p+o*h-l*u,e[t+3]=d*g-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),u=o(r/2),h=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"YXZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"ZXY":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"ZYX":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"YZX":this._x=h*d*u+c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u-h*p*g;break;case"XZY":this._x=h*d*u-c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u+h*p*g;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*d,this.y=n+l*d+o*c-r*u,this.z=s+l*u+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new L,Wd=new Ln,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],y=s[1],T=s[4],M=s[7],C=s[2],A=s[5],x=s[8];return r[0]=a*_+o*y+l*C,r[3]=a*m+o*T+l*A,r[6]=a*f+o*M+l*x,r[1]=c*_+d*y+u*C,r[4]=c*m+d*T+u*A,r[7]=c*f+d*M+u*x,r[2]=h*_+p*y+g*C,r[5]=h*m+p*T+g*A,r[8]=h*f+p*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*a-o*c,h=o*l-d*r,p=c*r-a*l,g=t*u+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zl.makeScale(e,t)),this}rotate(e){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zl=new We,$d=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gf(){let i={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ur]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:$d,fromXYZ:Xd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:$d,fromXYZ:Xd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}var at=gf();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,Ya=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=fr("canvas")),Ki.width=e.width,Ki.height=e.height;let s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},xf=0,_s=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hl(s[a].image)):r.push(Hl(s[a]))}else r=Hl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ya.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var bf=0,Gl=new L,tn=class i extends Pn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=In,s=In,r=en,a=Kn,o=En,l=rn,c=i.DEFAULT_ANISOTROPY,d=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=yi(),this.name="",this.source=new _s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gl).x}get height(){return this.source.getSize(Gl).y}get depth(){return this.source.getSize(Gl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $a:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Xa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $a:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Xa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Uc;tn.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(p+1)/2,C=(f+1)/2,A=(d+h)/4,x=(u+_)/4,w=(g+m)/4;return T>M&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=A/n,r=x/n):M>C?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=w/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=w/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(h-d)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends Pn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new _s(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xr=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,u,h,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,u,h,p,g,_,m)}set(e,t,n,s,r,a,o,l,c,d,u,h,p,g,_,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),a=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=a*d,p=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*d,p=l*u,g=c*d,_=c*u;t[0]=h+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*d,p=l*u,g=c*d,_=c*u;t[0]=h-_*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*d,p=a*u,g=o*d,_=o*u;t[0]=l*d,t[4]=g*c-p,t[8]=h*c+_,t[1]=l*u,t[5]=_*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=_-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+g,t[10]=h-_*u}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+_,t[5]=a*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*d,t[10]=_*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_f,e,yf)}lookAt(e,t,n){let s=this.elements;return on.subVectors(e,t),on.lengthSq()===0&&(on.z=1),on.normalize(),ri.crossVectors(n,on),ri.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ri.crossVectors(n,on)),ri.normalize(),ca.crossVectors(on,ri),s[0]=ri.x,s[4]=ca.x,s[8]=on.x,s[1]=ri.y,s[5]=ca.y,s[9]=on.y,s[2]=ri.z,s[6]=ca.z,s[10]=on.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],y=n[3],T=n[7],M=n[11],C=n[15],A=s[0],x=s[4],w=s[8],U=s[12],R=s[1],D=s[5],O=s[9],X=s[13],P=s[2],F=s[6],V=s[10],H=s[14],ne=s[3],$=s[7],K=s[11],te=s[15];return r[0]=a*A+o*R+l*P+c*ne,r[4]=a*x+o*D+l*F+c*$,r[8]=a*w+o*O+l*V+c*K,r[12]=a*U+o*X+l*H+c*te,r[1]=d*A+u*R+h*P+p*ne,r[5]=d*x+u*D+h*F+p*$,r[9]=d*w+u*O+h*V+p*K,r[13]=d*U+u*X+h*H+p*te,r[2]=g*A+_*R+m*P+f*ne,r[6]=g*x+_*D+m*F+f*$,r[10]=g*w+_*O+m*V+f*K,r[14]=g*U+_*X+m*H+f*te,r[3]=y*A+T*R+M*P+C*ne,r[7]=y*x+T*D+M*F+C*$,r[11]=y*w+T*O+M*V+C*K,r[15]=y*U+T*X+M*H+C*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15],y=l*p-c*h,T=o*p-c*u,M=o*h-l*u,C=a*p-c*d,A=a*h-l*d,x=a*u-o*d;return t*(_*y-m*T+f*M)-n*(g*y-m*C+f*A)+s*(g*T-_*C+f*x)-r*(g*M-_*A+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],y=t*o-n*a,T=t*l-s*a,M=t*c-r*a,C=n*l-s*o,A=n*c-r*o,x=s*c-r*l,w=d*_-u*g,U=d*m-h*g,R=d*f-p*g,D=u*m-h*_,O=u*f-p*_,X=h*f-p*m,P=y*X-T*O+M*D+C*R-A*U+x*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/P;return e[0]=(o*X-l*O+c*D)*F,e[1]=(s*O-n*X-r*D)*F,e[2]=(_*x-m*A+f*C)*F,e[3]=(h*A-u*x-p*C)*F,e[4]=(l*R-a*X-c*U)*F,e[5]=(t*X-s*R+r*U)*F,e[6]=(m*M-g*x-f*T)*F,e[7]=(d*x-h*M+p*T)*F,e[8]=(a*O-o*R+c*w)*F,e[9]=(n*R-t*O-r*w)*F,e[10]=(g*A-_*M+f*y)*F,e[11]=(u*M-d*A-p*y)*F,e[12]=(o*U-a*D-l*w)*F,e[13]=(t*D-n*U+s*w)*F,e[14]=(_*T-g*C-m*y)*F,e[15]=(d*C-u*T+h*y)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,u=o+o,h=r*c,p=r*d,g=r*u,_=a*d,m=a*u,f=o*u,y=l*c,T=l*d,M=l*u,C=n.x,A=n.y,x=n.z;return s[0]=(1-(_+f))*C,s[1]=(p+M)*C,s[2]=(g-T)*C,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(h+f))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+T)*x,s[9]=(m-y)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Qi.set(s[0],s[1],s[2]).length(),o=Qi.set(s[4],s[5],s[6]).length(),l=Qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),_n.copy(this);let c=1/a,d=1/o,u=1/l;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=d,_n.elements[5]*=d,_n.elements[6]*=d,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,t.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=mn,l=!1){let c=this.elements,d=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===mn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===xs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=mn,l=!1){let c=this.elements,d=2/(t-e),u=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===mn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===xs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qi=new L,_n=new ft,_f=new L(0,0,0),yf=new L(1,1,1),ri=new L,ca=new L,on=new L,qd=new ft,Yd=new Ln,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],u=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vf=0,Zd=new L,es=new Ln,Gn=new ft,da=new L,er=new L,Sf=new L,Mf=new Ln,Jd=new L(1,0,0),jd=new L(0,1,0),Kd=new L(0,0,1),Qd={type:"added"},wf={type:"removed"},ts={type:"childadded",child:null},Vl={type:"childremoved",child:null},Rt=class i extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Jn,n=new Ln,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new We}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.multiply(es),this}rotateOnWorldAxis(e,t){return es.setFromAxisAngle(e,t),this.quaternion.premultiply(es),this}rotateX(e){return this.rotateOnAxis(Jd,e)}rotateY(e){return this.rotateOnAxis(jd,e)}rotateZ(e){return this.rotateOnAxis(Kd,e)}translateOnAxis(e,t){return Zd.copy(e).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jd,e)}translateY(e){return this.translateOnAxis(jd,e)}translateZ(e){return this.translateOnAxis(Kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?da.copy(e):da.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(er,da,this.up):Gn.lookAt(da,er,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),es.setFromRotationMatrix(Gn),this.quaternion.premultiply(es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qd),ts.child=e,this.dispatchEvent(ts),ts.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wf),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qd),ts.child=e,this.dispatchEvent(ts),ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,Sf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,Mf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Rt.DEFAULT_UP=new L(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=class extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tf={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},ha={h:0,s:0,l:0};function Wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=mf(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wl(a,r,e+1/3),this.g=Wl(a,r,e),this.b=Wl(a,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){let n=du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return at.workingToColorSpace(Xt.copy(this),e),Math.round(nt(Xt.r*255,0,255))*65536+Math.round(nt(Xt.g*255,0,255))*256+Math.round(nt(Xt.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=d<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=qt){at.workingToColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(ha);let n=Fl(ai.h,ha.h,t),s=Fl(ai.s,ha.s,t),r=Fl(ai.l,ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new Xe;Xe.NAMES=du;var br=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_r=class extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new L,Vn=new L,$l=new L,Wn=new L,ns=new L,is=new L,eh=new L,Xl=new L,ql=new L,Yl=new L,Zl=new vt,Jl=new vt,jl=new vt,qn=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Vn.subVectors(n,t),$l.subVectors(e,t);let a=yn.dot(yn),o=yn.dot(Vn),l=yn.dot($l),c=Vn.dot(Vn),d=Vn.dot($l),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,p=(c*l-o*d)*h,g=(a*d-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(a,Wn.y),l.addScaledVector(o,Wn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Zl.setScalar(0),Jl.setScalar(0),jl.setScalar(0),Zl.fromBufferAttribute(e,t),Jl.fromBufferAttribute(e,n),jl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector(jl,r.z),a}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Vn.subVectors(e,t),yn.cross(Vn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),yn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ns.subVectors(s,n),is.subVectors(r,n),Xl.subVectors(e,n);let l=ns.dot(Xl),c=is.dot(Xl);if(l<=0&&c<=0)return t.copy(n);ql.subVectors(e,s);let d=ns.dot(ql),u=is.dot(ql);if(d>=0&&u<=d)return t.copy(s);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(ns,a);Yl.subVectors(e,r);let p=ns.dot(Yl),g=is.dot(Yl);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(is,o);let m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return eh.subVectors(r,s),o=(u-d)/(u-d+(p-g)),t.copy(s).addScaledVector(eh,o);let f=1/(m+_+h);return a=_*f,o=h*f,t.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},di=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ua.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ua.copy(n.boundingBox)),ua.applyMatrix4(e.matrixWorld),this.union(ua)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),pa.subVectors(this.max,tr),ss.subVectors(e.a,tr),rs.subVectors(e.b,tr),as.subVectors(e.c,tr),oi.subVectors(rs,ss),li.subVectors(as,rs),Ii.subVectors(ss,as);let t=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ii.z,Ii.y,oi.z,0,-oi.x,li.z,0,-li.x,Ii.z,0,-Ii.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ii.y,Ii.x,0];return!Kl(t,ss,rs,as,pa)||(t=[1,0,0,0,1,0,0,0,1],!Kl(t,ss,rs,as,pa))?!1:(fa.crossVectors(oi,li),t=[fa.x,fa.y,fa.z],Kl(t,ss,rs,as,pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new L,new L,new L,new L,new L,new L,new L,new L],vn=new L,ua=new di,ss=new L,rs=new L,as=new L,oi=new L,li=new L,Ii=new L,tr=new L,pa=new L,fa=new L,Pi=new L;function Kl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),d=n.dot(Pi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var Ct=new L,ma=new re,Ef=0,cn=class extends Pn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cu(e,this.array)}};var yr=class extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vr=class extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Af=new di,nr=new L,Ql=new L,Ni=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Af.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ql.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Ql)),this.expandByPoint(nr.copy(e.center).sub(Ql))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cf=0,fn=new ft,ec=new Rt,os=new L,ln=new di,ir=new di,Ot=new L,Bt=class i extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pf(e)?vr:yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ot.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ot),Ot.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ot)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(Ot.addVectors(ln.min,ir.min),ln.expandByPoint(Ot),Ot.addVectors(ln.max,ir.max),ln.expandByPoint(Ot)):(ln.expandByPoint(ir.min),ln.expandByPoint(ir.max))}ln.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ot.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ot));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ot.fromBufferAttribute(o,c),l&&(os.fromBufferAttribute(e,c),Ot.add(os)),s=Math.max(s,n.distanceToSquared(Ot))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new L,l[U]=new L;let d=new L,u=new L,h=new L,p=new re,g=new re,_=new re,m=new L,f=new L;function y(U,R,D){c[U]=c[R]=c[D]=1,d.fromBufferAttribute(n,U),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,D),p.fromBufferAttribute(r,U),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),u.sub(d),h.sub(d),g.sub(p),_.sub(p);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(O),f.copy(h).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(O),o[U].add(m),o[R].add(m),o[D].add(m),l[U].add(f),l[R].add(f),l[D].add(f))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let U=0,R=T.length;U<R;++U){let D=T[U],O=D.start,X=D.count;for(let P=O,F=O+X;P<F;P+=3)y(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new L,C=new L,A=new L,x=new L;function w(U){A.fromBufferAttribute(s,U),x.copy(A);let R=o[U];M.copy(R),M.sub(A.multiplyScalar(A.dot(R))).normalize(),C.crossVectors(x,R);let O=C.dot(l[U])<0?-1:1;a.setXYZW(U,M.x,M.y,M.z,O)}for(let U=0,R=n.count;U<R;++U)c[U]&&w(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,d=new L,u=new L;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),d.subVectors(a,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ot.fromBufferAttribute(e,t),Ot.normalize(),e.setXYZ(t,Ot.x,Ot.y,Ot.z)}toNonIndexed(){function e(o,l){let c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d),p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let f=0;f<d;f++)h[g++]=c[p++]}return new cn(h,d,u)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,u=c.length;d<u;d++){let h=c[d],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(t))}let r=e.morphAttributes;for(let c in r){let d=[],u=r[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,d=a.length;c<d;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=th(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=th(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function th(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Kt=new L,Sr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ll(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new cn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cu(e,this.data.array)}},tc=new L,Rf=new L,If=new We,Sn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tc.subVectors(n,t).cross(Rf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||If.getNormalMatrix(e),s=this.coplanarPoint(tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pf=0,kn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=ks,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ac,this.blendDst=Cc,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Sn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new re().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ss=class extends kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ls,sr=new L,cs=new L,ds=new L,hs=new re,rr=new re,hu=new ft,ga=new L,ar=new L,xa=new L,nh=new re,nc=new re,ih=new re,Mr=class extends Rt{constructor(e=new Ss){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ja(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new Sr(n,3,0,!1)),ls.setAttribute("uv",new Sr(n,2,3,!1))}this.geometry=ls,this.material=e,this.center=new re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),hu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-ds.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ba(ga.set(-.5,-.5,0),ds,a,cs,s,r),ba(ar.set(.5,-.5,0),ds,a,cs,s,r),ba(xa.set(.5,.5,0),ds,a,cs,s,r),nh.set(0,0),nc.set(1,0),ih.set(1,1);let o=e.ray.intersectTriangle(ga,ar,xa,!1,sr);if(o===null&&(ba(ar.set(-.5,.5,0),ds,a,cs,s,r),nc.set(0,1),o=e.ray.intersectTriangle(ga,xa,ar,!1,sr),o===null))return;let l=e.ray.origin.distanceTo(sr);l<e.near||l>e.far||t.push({distance:l,point:sr.clone(),uv:qn.getInterpolation(sr,ga,ar,xa,nh,nc,ih,new re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function ba(i,e,t,n,s,r){hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(rr.x=r*hs.x-s*hs.y,rr.y=s*hs.x+r*hs.y):rr.copy(hs),i.copy(e),i.x+=rr.x,i.y+=rr.y,i.applyMatrix4(hu)}var Xn=new L,ic=new L,_a=new L,ya=new L,Ms=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ic.copy(e).add(t).multiplyScalar(.5),_a.copy(t).sub(e).normalize(),ya.copy(this.origin).sub(ic);let r=e.distanceTo(t)*.5,a=-this.direction.dot(_a),o=ya.dot(this.direction),l=-ya.dot(_a),c=ya.lengthSq(),d=Math.abs(1-a*a),u,h,p,g;if(d>0)if(u=a*l-o,h=a*o-l,g=r*d,u>=0)if(h>=-g)if(h<=g){let _=1/d;u*=_,h*=_,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+h*(h+2*l)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ic).addScaledVector(_a,h),p}intersectSphere(e,t){if(e.radius<0)return null;Xn.subVectors(e.center,this.origin);let n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),d>=0?(r=(e.min.y-h.y)*d,a=(e.max.y-h.y)*d):(r=(e.max.y-h.y)*d,a=(e.min.y-h.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,f=n.x-a.x,y=n.y-a.y,T=n.z-a.z,M=Math.abs(l),C=Math.abs(c),A=Math.abs(d),x,w,U,R,D,O,X,P,F,V,H,ne;if(M>=C&&M>=A?(U=l,O=u,F=g,ne=f,l>=0?(x=c,w=d,R=h,D=p,X=_,P=m,V=y,H=T):(x=d,w=c,R=p,D=h,X=m,P=_,V=T,H=y)):C>=A?(U=c,O=h,F=_,ne=y,c>=0?(x=d,w=l,R=p,D=u,X=m,P=g,V=T,H=f):(x=l,w=d,R=u,D=p,X=g,P=m,V=f,H=T)):(U=d,O=p,F=m,ne=T,d>=0?(x=l,w=c,R=u,D=h,X=g,P=_,V=f,H=y):(x=c,w=l,R=h,D=u,X=_,P=g,V=y,H=f)),U===0)return null;let $=x/U,K=w/U,te=1/U,Ee=R-$*O,Fe=D-K*O,Y=X-$*F,_e=P-K*F,Ae=V-$*ne,Ne=H-K*ne,ye=Ae*_e-Ne*Y,Ue=Ee*Ne-Fe*Ae,_t=Y*Fe-_e*Ee;if(s){if(ye<0||Ue<0||_t<0)return null}else if((ye<0||Ue<0||_t<0)&&(ye>0||Ue>0||_t>0))return null;let Be=ye+Ue+_t;if(Be===0)return null;let Ke=te*(ye*O+Ue*F+_t*ne);return(Be>0?Ke<0:Ke>0)?null:this.at(Ke/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ui=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sh=new ft,Li=new Ms,va=new Ni,rh=new L,Sa=new L,Ma=new L,wa=new L,sc=new L,Ta=new L,ah=new L,Ea=new L,ot=class extends Rt{constructor(e=new Bt,t=new Ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],u=r[l];d!==0&&(sc.fromBufferAttribute(u,e),a?Ta.addScaledVector(sc,d):Ta.addScaledVector(sc.sub(t),d))}t.add(Ta)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(va.containsPoint(Li.origin)===!1&&(Li.intersectSphere(va,rh)===null||Li.origin.distanceToSquared(rh)>(e.far-e.near)**2))&&(sh.copy(r).invert(),Li.copy(e.ray).applyMatrix4(sh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,C=T;M<C;M+=3){let A=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=Aa(this,f,e,n,c,d,u,A,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let y=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=Aa(this,a,e,n,c,d,u,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],f=a[m.materialIndex],y=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,C=T;M<C;M+=3){let A=M,x=M+1,w=M+2;s=Aa(this,f,e,n,c,d,u,A,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let y=m,T=m+1,M=m+2;s=Aa(this,a,e,n,c,d,u,y,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Lf(i,e,t,n,s,r,a,o){let l;if(e.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ea);return c<t.near||c>t.far?null:{distance:c,point:Ea.clone(),object:i}}function Aa(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Sa),i.getVertexPosition(l,Ma),i.getVertexPosition(c,wa);let d=Lf(i,e,t,n,Sa,Ma,wa,ah);if(d){let u=new L;qn.getBarycoord(ah,Sa,Ma,wa,u),s&&(d.uv=qn.getInterpolatedAttribute(s,o,l,c,u,new re)),r&&(d.uv1=qn.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(d.normal=qn.getInterpolatedAttribute(a,o,l,c,u,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new L,materialIndex:0};qn.getNormal(Sa,Ma,wa,h.normal),d.face=h,d.barycoord=u}return d}var Ka=class extends tn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ft,d=Ft,u,h){super(null,a,o,l,c,d,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ki=new Ni,kf=new re(.5,.5),Ca=new L,hi=class{constructor(e=new Sn,t=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],p=r[7],g=r[8],_=r[9],m=r[10],f=r[11],y=r[12],T=r[13],M=r[14],C=r[15];if(s[0].setComponents(c-a,p-d,f-g,C-y).normalize(),s[1].setComponents(c+a,p+d,f+g,C+y).normalize(),s[2].setComponents(c+o,p+u,f+_,C+T).normalize(),s[3].setComponents(c-o,p-u,f-_,C-T).normalize(),n)s[4].setComponents(l,h,m,M).normalize(),s[5].setComponents(c-l,p-h,f-m,C-M).normalize();else if(s[4].setComponents(c-l,p-h,f-m,C-M).normalize(),t===mn)s[5].setComponents(c+l,p+h,f+m,C+M).normalize();else if(t===xs)s[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){ki.center.set(0,0,0);let t=kf.distanceTo(e.center);return ki.radius=.7071067811865476+t,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ca.x=s.normal.x>0?e.max.x:e.min.x,Ca.y=s.normal.y>0?e.max.y:e.min.y,Ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},oh=new ft,Qa=class i{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new hi),n[s].setFromProjectionMatrix(oh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new hi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ws=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},lh=new ft,pc=new Ms,Ra=new Ni,Ia=new L,wr=class extends Rt{constructor(e=new Bt,t=new ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;lh.copy(s).invert(),pc.copy(e.ray).applyMatrix4(lh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=h,_=p;g<_;g++){let m=c.getX(g);Ia.fromBufferAttribute(u,m),ch(Ia,m,l,s,e,t,this)}}else{let h=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=h,_=p;g<_;g++)Ia.fromBufferAttribute(u,g),ch(Ia,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ch(i,e,t,n,s,r,a){let o=pc.distanceSqToPoint(i);if(o<t){let l=new L;pc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Tr=class extends tn{constructor(e=[],t=Xi,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Er=class extends tn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends tn{constructor(e,t,n=Mn,s,r,a,o=Ft,l=Ft,c,d=Zn,u=1){if(d!==Zn&&d!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ar=class extends jn{constructor(e,t=Mn,n=Xi,s,r,a=Ft,o=Ft,l,c=Zn){let d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cr=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ui=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],u=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(u,2));function g(_,m,f,y,T,M,C,A,x,w,U){let R=M/x,D=C/w,O=M/2,X=C/2,P=A/2,F=x+1,V=w+1,H=0,ne=0,$=new L;for(let K=0;K<V;K++){let te=K*D-X;for(let Ee=0;Ee<F;Ee++){let Fe=Ee*R-O;$[_]=Fe*y,$[m]=te*T,$[f]=P,c.push($.x,$.y,$.z),$[_]=0,$[m]=0,$[f]=A>0?1:-1,d.push($.x,$.y,$.z),u.push(Ee/x),u.push(1-K/w),H+=1}}for(let K=0;K<w;K++)for(let te=0;te<x;te++){let Ee=h+te+F*K,Fe=h+te+F*(K+1),Y=h+(te+1)+F*(K+1),_e=h+(te+1)+F*K;l.push(Ee,Fe,_e),l.push(Fe,Y,_e),ne+=6}o.addGroup(p,ne,U),p+=ne,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Oi=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,d=new re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[h]/e+1)/2,d.y=(a[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new pt(a,3)),this.setAttribute("normal",new pt(o,3)),this.setAttribute("uv",new pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pi=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],u=[],h=[],p=[],g=0,_=[],m=n/2,f=0;y(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new pt(u,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(p,2));function y(){let M=new L,C=new L,A=0,x=(t-e)/n;for(let w=0;w<=r;w++){let U=[],R=w/r,D=R*(t-e)+e;for(let O=0;O<=s;O++){let X=O/s,P=X*l+o,F=Math.sin(P),V=Math.cos(P);C.x=D*F,C.y=-R*n+m,C.z=D*V,u.push(C.x,C.y,C.z),M.set(F,x,V).normalize(),h.push(M.x,M.y,M.z),p.push(X,1-R),U.push(g++)}_.push(U)}for(let w=0;w<s;w++)for(let U=0;U<r;U++){let R=_[U][w],D=_[U+1][w],O=_[U+1][w+1],X=_[U][w+1];(e>0||U!==0)&&(d.push(R,D,X),A+=3),(t>0||U!==r-1)&&(d.push(D,O,X),A+=3)}c.addGroup(f,A,0),f+=A}function T(M){let C=g,A=new re,x=new L,w=0,U=M===!0?e:t,R=M===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*R,0),h.push(0,R,0),p.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let P=O/s*l+o,F=Math.cos(P),V=Math.sin(P);x.x=U*V,x.y=m*R,x.z=U*F,u.push(x.x,x.y,x.z),h.push(0,R,0),A.x=F*.5+.5,A.y=V*.5*R+.5,p.push(A.x,A.y),g++}for(let O=0;O<s;O++){let X=C+O,P=D+O;M===!0?d.push(P,P+1,X):d.push(P+1,P,X),w+=3}c.addGroup(f,w,M===!0?1:2),f+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var eo=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new L,M=new L,C=new L;for(let A=0;A<t.length;A+=3)p(t[A+0],T),p(t[A+1],M),p(t[A+2],C),l(T,M,C,y)}function l(y,T,M,C){let A=C+1,x=[];for(let w=0;w<=A;w++){x[w]=[];let U=y.clone().lerp(M,w/A),R=T.clone().lerp(M,w/A),D=A-w;for(let O=0;O<=D;O++)O===0&&w===A?x[w][O]=U:x[w][O]=U.clone().lerp(R,O/D)}for(let w=0;w<A;w++)for(let U=0;U<2*(A-w)-1;U++){let R=Math.floor(U/2);U%2===0?(h(x[w][R+1]),h(x[w+1][R]),h(x[w][R])):(h(x[w][R+1]),h(x[w+1][R+1]),h(x[w+1][R]))}}function c(y){let T=new L;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(y),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function d(){let y=new L;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let M=m(y)/2/Math.PI+.5,C=f(y)/Math.PI+.5;a.push(M,1-C)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let T=a[y+0],M=a[y+2],C=a[y+4],A=Math.max(T,M,C),x=Math.min(T,M,C);A>.9&&x<.1&&(T<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function p(y,T){let M=y*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function g(){let y=new L,T=new L,M=new L,C=new L,A=new re,x=new re,w=new re;for(let U=0,R=0;U<r.length;U+=9,R+=6){y.set(r[U+0],r[U+1],r[U+2]),T.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),A.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),C.copy(y).add(T).add(M).divideScalar(3);let D=m(C);_(A,R+0,y,D),_(x,R+2,T,D),_(w,R+4,M,D)}}function _(y,T,M,C){C<0&&y.x===1&&(a[T]=y.x-1),M.x===0&&M.z===0&&(a[T]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){He("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],h=n[s+1]-d,p=(a-d)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new re:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,l=new ft;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(nt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(nt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ts=class extends hn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*d-p*u+this.aX,c=h*u+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},to=class extends Ts{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,u){let h=(a-r)/c-(o-r)/(c+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+u)+(l-o)/u;h*=d,p*=d,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var dh=new L,hh=new L,rc=new Zc,ac=new Zc,oc=new Zc,no=class extends hn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(hh.subVectors(s[0],s[1]).add(s[0]),c=hh);let u=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(dh.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=dh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(d),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),rc.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,_,m),ac.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,_,m),oc.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(rc.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),ac.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),oc.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(rc.calc(l),ac.calc(l),oc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function uh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Df(i,e){let t=1-i;return t*t*e}function Nf(i,e){return 2*(1-i)*i*e}function Uf(i,e){return i*i*e}function cr(i,e,t,n){return Df(i,e)+Nf(i,t)+Uf(i,n)}function Of(i,e){let t=1-i;return t*t*t*e}function Ff(i,e){let t=1-i;return 3*t*t*i*e}function Bf(i,e){return 3*(1-i)*i*i*e}function zf(i,e){return i*i*i*e}function dr(i,e,t,n,s){return Of(i,e)+Ff(i,t)+Bf(i,n)+zf(i,s)}var Rr=class extends hn{constructor(e=new re,t=new re,n=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(e,s.x,r.x,a.x,o.x),dr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends hn{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(e,s.x,r.x,a.x,o.x),dr(e,s.y,r.y,a.y,o.y),dr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ir=class extends hn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends hn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pr=class extends hn{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends hn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(cr(e,s.x,r.x,a.x),cr(e,s.y,r.y,a.y),cr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(uh(o,l.x,c.x,d.x,u.x),uh(o,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:to,CatmullRomCurve3:no,CubicBezierCurve:Rr,CubicBezierCurve3:io,EllipseCurve:Ts,LineCurve:Ir,LineCurve3:so,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:ro,SplineCurve:Lr}),ao=class extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Fi=class extends ao{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ir(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Pr(this.currentPoint.clone(),new re(e,t),new re(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Rr(this.currentPoint.clone(),new re(e,t),new re(n,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Lr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ts(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bi=class extends Fi{constructor(e){super(e),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Fi().fromJSON(s))}return this}};function Hf(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=uu(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Xf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let d=o,u=l;for(let h=t;h<s;h+=t){let p=i[h],g=i[h+1];p<o&&(o=p),g<l&&(l=g),p>d&&(d=p),g>u&&(u=g)}c=Math.max(d-o,u-l),c=c!==0?32767/c:0}return kr(r,a,t,o,l,c,0),a}function uu(i,e,t,n,s){let r;if(s===im(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ph(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ph(a/n|0,i[a],i[a+1],r);return r&&Es(r,r.next)&&(Nr(r),r=r.next),r}function zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Es(t,t.next)||Mt(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function kr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&jf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vf(i,n,s,r):Gf(i)){e.push(l.i,i.i,c.i),Nr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Wf(zi(i),e),kr(i,e,t,n,s,r,2)):a===2&&$f(i,e,t,n,s,r):kr(zi(i),e,t,n,s,r,1);break}}}function Gf(i){let e=i.prev,t=i,n=i.next;if(Mt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,d=Math.min(s,r,a),u=Math.min(o,l,c),h=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=p&&or(s,o,r,l,a,c,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vf(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Mt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,u=r.y,h=a.y,p=Math.min(o,l,c),g=Math.min(d,u,h),_=Math.max(o,l,c),m=Math.max(d,u,h),f=mc(p,g,e,t,n),y=mc(_,m,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=f&&M&&M.z<=y;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&or(o,d,l,u,c,h,T.x,T.y)&&Mt(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&or(o,d,l,u,c,h,M.x,M.y)&&Mt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=f;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&or(o,d,l,u,c,h,T.x,T.y)&&Mt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=y;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&or(o,d,l,u,c,h,M.x,M.y)&&Mt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Wf(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Es(n,s)&&fu(n,t,t.next,s)&&Dr(n,s)&&Dr(s,n)&&(e.push(n.i,t.i,s.i),Nr(t),Nr(t.next),t=i=s),t=t.next}while(t!==i);return zi(t)}function $f(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&em(a,o)){let l=mu(a,o);a=zi(a,a.next),l=zi(l,l.next),kr(a,e,t,n,s,r,0),kr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Xf(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=uu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qf(c))}s.sort(qf);for(let r=0;r<s.length;r++)t=Yf(s[r],t);return t}function qf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yf(i,e){let t=Zf(i,e);if(!t)return e;let n=mu(t,i);return zi(n,n.next),zi(t,t.next)}function Zf(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Es(i,t))return t;do{if(Es(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&pu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Dr(t,i)&&(u<d||u===d&&(t.x>a.x||t.x===a.x&&Jf(a,t)))&&(a=t,d=u)}t=t.next}while(t!==o);return a}function Jf(i,e){return Mt(i.prev,i,e.prev)<0&&Mt(e.next,i,i.next)<0}function jf(i,e,t,n){let s=i;do s.z===0&&(s.z=mc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kf(s)}function Kf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function mc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function or(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&pu(i,e,t,n,s,r,a,o)}function em(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tm(i,e)&&(Dr(i,e)&&Dr(e,i)&&nm(i,e)&&(Mt(i.prev,i,e.prev)||Mt(i,e.prev,e))||Es(i,e)&&Mt(i.prev,i,i.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Es(i,e){return i.x===e.x&&i.y===e.y}function fu(i,e,t,n){let s=La(Mt(i,e,t)),r=La(Mt(i,e,n)),a=La(Mt(t,n,i)),o=La(Mt(t,n,e));return!!(s!==r&&a!==o||s===0&&Pa(i,t,e)||r===0&&Pa(i,n,e)||a===0&&Pa(t,i,n)||o===0&&Pa(t,e,n))}function Pa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function La(i){return i>0?1:i<0?-1:0}function tm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Dr(i,e){return Mt(i.prev,i,i.next)<0?Mt(i,e,i.next)>=0&&Mt(i,i.prev,e)>=0:Mt(i,e,i.prev)<0||Mt(i,i.next,e)<0}function nm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mu(i,e){let t=gc(i.i,i.x,i.y),n=gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ph(i,e,t,n){let s=gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var xc=class{static triangulate(e,t,n=2){return Hf(e,t,n)}},Di=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];fh(e),mh(n,e);let a=e.length;t.forEach(fh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,mh(n,t[l]);let o=xc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function mh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fi=class i extends Bt{constructor(e=new Bi([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:sm,T,M=!1,C,A,x,w;if(f){T=f.getSpacedPoints(d),M=!0,h=!1;let ee=f.isCatmullRomCurve3?f.closed:!1;C=f.computeFrenetFrames(d,ee),A=new L,x=new L,w=new L}h||(m=0,p=0,g=0,_=0);let U=o.extractPoints(c),R=U.shape,D=U.holes;if(!Di.isClockWise(R)){R=R.reverse();for(let ee=0,he=D.length;ee<he;ee++){let le=D[ee];Di.isClockWise(le)&&(D[ee]=le.reverse())}}function X(ee){let le=10000000000000001e-36,we=ee[0];for(let be=1;be<=ee.length;be++){let qe=be%ee.length,Le=ee[qe],tt=Le.x-we.x,it=Le.y-we.y,ct=tt*tt+it*it,N=Math.max(Math.abs(Le.x),Math.abs(Le.y),Math.abs(we.x),Math.abs(we.y)),Et=le*N*N;if(ct<=Et){ee.splice(qe,1),be--;continue}we=Le}}X(R),D.forEach(X);let P=D.length,F=R;for(let ee=0;ee<P;ee++){let he=D[ee];R=R.concat(he)}function V(ee,he,le){return he||ze("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(he,le)}let H=R.length;function ne(ee,he,le){let we,be,qe,Le=ee.x-he.x,tt=ee.y-he.y,it=le.x-ee.x,ct=le.y-ee.y,N=Le*Le+tt*tt,Et=Le*ct-tt*it;if(Math.abs(Et)>Number.EPSILON){let Qe=Math.sqrt(N),mt=Math.sqrt(it*it+ct*ct),me=he.x-tt/Qe,wt=he.y+Le/Qe,Oe=le.x-ct/mt,Ge=le.y+it/mt,E=((Oe-me)*ct-(Ge-wt)*it)/(Le*ct-tt*it);we=me+Le*E-ee.x,be=wt+tt*E-ee.y;let b=we*we+be*be;if(b<=2)return new re(we,be);qe=Math.sqrt(b/2)}else{let Qe=!1;Le>Number.EPSILON?it>Number.EPSILON&&(Qe=!0):Le<-Number.EPSILON?it<-Number.EPSILON&&(Qe=!0):Math.sign(tt)===Math.sign(ct)&&(Qe=!0),Qe?(we=-tt,be=Le,qe=Math.sqrt(N)):(we=Le,be=tt,qe=Math.sqrt(N/2))}return new re(we/qe,be/qe)}let $=[];for(let ee=0,he=F.length,le=he-1,we=ee+1;ee<he;ee++,le++,we++)le===he&&(le=0),we===he&&(we=0),$[ee]=ne(F[ee],F[le],F[we]);let K=[],te,Ee=$.concat();for(let ee=0,he=P;ee<he;ee++){let le=D[ee];te=[];for(let we=0,be=le.length,qe=be-1,Le=we+1;we<be;we++,qe++,Le++)qe===be&&(qe=0),Le===be&&(Le=0),te[we]=ne(le[we],le[qe],le[Le]);K.push(te),Ee=Ee.concat(te)}let Fe;if(m===0)Fe=Di.triangulateShape(F,D);else{let ee=[],he=[];for(let le=0;le<m;le++){let we=le/m,be=p*Math.cos(we*Math.PI/2),qe=g*Math.sin(we*Math.PI/2)+_;for(let Le=0,tt=F.length;Le<tt;Le++){let it=V(F[Le],$[Le],qe);Ue(it.x,it.y,-be),we===0&&ee.push(it)}for(let Le=0,tt=P;Le<tt;Le++){let it=D[Le];te=K[Le];let ct=[];for(let N=0,Et=it.length;N<Et;N++){let Qe=V(it[N],te[N],qe);Ue(Qe.x,Qe.y,-be),we===0&&ct.push(Qe)}we===0&&he.push(ct)}}Fe=Di.triangulateShape(ee,he)}let Y=Fe.length,_e=g+_;for(let ee=0;ee<H;ee++){let he=h?V(R[ee],Ee[ee],_e):R[ee];M?(x.copy(C.normals[0]).multiplyScalar(he.x),A.copy(C.binormals[0]).multiplyScalar(he.y),w.copy(T[0]).add(x).add(A),Ue(w.x,w.y,w.z)):Ue(he.x,he.y,0)}for(let ee=1;ee<=d;ee++)for(let he=0;he<H;he++){let le=h?V(R[he],Ee[he],_e):R[he];M?(x.copy(C.normals[ee]).multiplyScalar(le.x),A.copy(C.binormals[ee]).multiplyScalar(le.y),w.copy(T[ee]).add(x).add(A),Ue(w.x,w.y,w.z)):Ue(le.x,le.y,u/d*ee)}for(let ee=m-1;ee>=0;ee--){let he=ee/m,le=p*Math.cos(he*Math.PI/2),we=g*Math.sin(he*Math.PI/2)+_;for(let be=0,qe=F.length;be<qe;be++){let Le=V(F[be],$[be],we);Ue(Le.x,Le.y,u+le)}for(let be=0,qe=D.length;be<qe;be++){let Le=D[be];te=K[be];for(let tt=0,it=Le.length;tt<it;tt++){let ct=V(Le[tt],te[tt],we);M?Ue(ct.x,ct.y+T[d-1].y,T[d-1].x+le):Ue(ct.x,ct.y,u+le)}}}Ae(),Ne();function Ae(){let ee=s.length/3;if(h){let he=0,le=H*he;for(let we=0;we<Y;we++){let be=Fe[we];_t(be[2]+le,be[1]+le,be[0]+le)}he=d+m*2,le=H*he;for(let we=0;we<Y;we++){let be=Fe[we];_t(be[0]+le,be[1]+le,be[2]+le)}}else{for(let he=0;he<Y;he++){let le=Fe[he];_t(le[2],le[1],le[0])}for(let he=0;he<Y;he++){let le=Fe[he];_t(le[0]+H*d,le[1]+H*d,le[2]+H*d)}}n.addGroup(ee,s.length/3-ee,0)}function Ne(){let ee=s.length/3,he=0;ye(F,he),he+=F.length;for(let le=0,we=D.length;le<we;le++){let be=D[le];ye(be,he),he+=be.length}n.addGroup(ee,s.length/3-ee,1)}function ye(ee,he){let le=ee.length;for(;--le>=0;){let we=le,be=le-1;be<0&&(be=ee.length-1);for(let qe=0,Le=d+m*2;qe<Le;qe++){let tt=H*qe,it=H*(qe+1),ct=he+we+tt,N=he+be+tt,Et=he+be+it,Qe=he+we+it;Be(ct,N,Et,Qe)}}}function Ue(ee,he,le){l.push(ee),l.push(he),l.push(le)}function _t(ee,he,le){Ke(ee),Ke(he),Ke(le);let we=s.length/3,be=y.generateTopUV(n,s,we-3,we-2,we-1);et(be[0]),et(be[1]),et(be[2])}function Be(ee,he,le,we){Ke(ee),Ke(he),Ke(we),Ke(he),Ke(le),Ke(we);let be=s.length/3,qe=y.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);et(qe[0]),et(qe[1]),et(qe[3]),et(qe[1]),et(qe[2]),et(qe[3])}function Ke(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function et(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fc[s.type]().fromJSON(s)),new i(n,e.options)}},sm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],d=e[s*3+1];return[new re(r,a),new re(o,l),new re(c,d)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],h=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],f=e[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new re(a,1-l),new re(c,1-u),new re(h,1-g),new re(_,1-f)]:[new re(o,1-l),new re(d,1-u),new re(p,1-g),new re(m,1-f)]}};function rm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ur=class i extends eo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Dn=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,u=e/o,h=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<d;f++){let y=f*h-a;for(let T=0;T<c;T++){let M=T*u-r;g.push(M,-y,0),_.push(0,0,1),m.push(T/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){let T=y+c*f,M=y+c*(f+1),C=y+1+c*(f+1),A=y+1+c*f;p.push(T,M,A),p.push(M,C,A)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var As=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],u=new L,h=new L,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let y=[],T=f/n,M=a+T*o,C=e*Math.cos(M),A=Math.sqrt(e*e-C*C),x=0;f===0&&a===0?x=.5/t:f===n&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let U=w/t,R=s+U*r;u.x=-A*Math.cos(R),u.y=C,u.z=A*Math.sin(R),g.push(u.x,u.y,u.z),h.copy(u).normalize(),_.push(h.x,h.y,h.z),m.push(U+x,1-T),y.push(c++)}d.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let T=d[f][y+1],M=d[f][y],C=d[f+1][y],A=d[f+1][y+1];(f!==0||a>0)&&p.push(T,M,A),(f!==n-1||l<Math.PI)&&p.push(M,C,A)}this.setIndex(p),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],u=[],h=new L,p=new L,g=new L;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let f=0;f<=s;f++){let y=f/s*r;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),g.subVectors(p,h).normalize(),d.push(g.x,g.y,g.z),u.push(f/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let f=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(f,y,M),l.push(y,T,M)}this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gh(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let s in n)e[s]=n[s]}return e}function gh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var gu={clone:Yi,merge:Yt},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new re().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oo=class extends Nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var lo=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hc:r=e,o=2*t-n;break;case uc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:a=e,l=2*n-t;break;case uc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,f=-h*m+2*h*_-h*g,y=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,T=(-1-p)*m+(1.5+p)*_+.5*g,M=p*m-p*_;for(let C=0;C!==o;++C)r[C]=f*a[d+C]+y*a[c+C]+T*a[l+C]+M*a[u+C];return r}},uo=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),u=1-d;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[l+h]*d;return r}},po=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fo=class extends mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,u=this.outTangents;if(!d||!u){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let h=o*2,p=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],f=p*h+g*2,y=u[f],T=u[f+1],M=e*h+g*2,C=d[M],A=d[M+1],x=dm(n,t,y,C,s);r[g]=xu(x,_,T,A,m)}return r}};function xu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function cm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function dm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=xu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ka(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case qa:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break;case cc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ka(this.settings)&&(xh(this.settings.inTangents,e),xh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ka(this.settings)&&(bh(this.settings.inTangents,e),bh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&ff(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,h=u-n,p=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[h+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=qa;var gi=class extends un{constructor(e,t,n){super(e,t,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=hr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="color";var go=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="number";var xo=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let d=c+o;c!==d;c+=4)Ln.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xo(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var xi=class extends un{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="string";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=hr;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var bo=class extends un{constructor(e,t,n,s){super(e,t,n,s)}};bo.prototype.ValueTypeName="vector";var _o=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bu=new _o,yo=class{constructor(e){this.manager=e!==void 0?e:bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi=class extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fr=class extends Hi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lc=new ft,_h=new L,yh=new L,Rs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_h.setFromMatrixPosition(e.matrixWorld),t.position.copy(_h),yh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){lc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===xs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Da=new L,Na=new Ln,Rn=new L,Br=class extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Na,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Da,Na,Rn),Rn.x===1&&Rn.y===1&&Rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,Rn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ci=new L,vh=new re,Sh=new re,Gt=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ci.x,ci.y).multiplyScalar(-e/ci.z),ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ci.x,ci.y).multiplyScalar(-e/ci.z)}getViewSize(e,t){return this.getViewBounds(e,vh,Sh),t.subVectors(Sh,vh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ol*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bc=class extends Rs{constructor(){super(new Gt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},zr=class extends Hi{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new bc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_c=class extends Rs{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0}},Hr=class extends Hi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Gr=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yc=class extends Rs{constructor(){super(new Gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends Hi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new yc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ps=-90,fs=1,Ps=class extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(ps,fs,e,t);s.layers=this.layers,this.add(s);let r=new Gt(ps,fs,e,t);r.layers=this.layers,this.add(r);let a=new Gt(ps,fs,e,t);a.layers=this.layers,this.add(a);let o=new Gt(ps,fs,e,t);o.layers=this.layers,this.add(o);let l=new Gt(ps,fs,e,t);l.layers=this.layers,this.add(l);let c=new Gt(ps,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vo=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jc="\\[\\]\\.:\\/",hm=new RegExp("["+jc+"]","g"),Kc="[^"+jc+"]",um="[^"+jc.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",Kc),fm=/(WCOD+)?/.source.replace("WCOD",um),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),xm=new RegExp("^"+pm+fm+mm+gm+"$"),bm=["material","materials","bones","map"],vc=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(e){let t=xm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=vc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F_=new Float32Array(1);var Mh=new ft,Vr=class{constructor(e,t,n=0,s=1/0){this.ray=new Ms(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mh),this}intersectObject(e,t=!0,n=[]){return Sc(e,this,n,t),n.sort(wh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Sc(e[s],this,n,t);return n.sort(wh),n}};function wh(i,e){return i.distance-e.distance}function Sc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Sc(r[a],e,t,!0)}}var Mc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Qc(i,e,t,n){let s=_m(n);switch(t){case Hc:return i*e;case Vc:return i*e/s.components*s.byteLength;case Co:return i*e/s.components*s.byteLength;case _i:return i*e*2/s.components*s.byteLength;case Ro:return i*e*2/s.components*s.byteLength;case Gc:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case Io:return i*e*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:case Do:return Math.max(i,16)*Math.max(e,8)/4;case Po:case ko:return Math.max(i,8)*Math.max(e,8)/2;case No:case Uo:case Fo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Jr:case zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case el:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tl:case nl:case il:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jr:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _m(i){switch(i){case rn:case Oc:return{byteLength:1,components:1};case Ns:case Fc:case Tn:return{byteLength:2,components:1};case Eo:case Ao:return{byteLength:2,components:4};case Mn:case To:case wn:return{byteLength:4,components:1};case Bc:case zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function vm(i){let e=new WeakMap;function t(o,l){let c=o.array,d=o.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<u.length;p++){let g=u[h],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$m=`#define PI 3.141592653589793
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
} // validated`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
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
}`,c0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ENVMAP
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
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
#endif`,_0=`uniform sampler2D dfgLUT;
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
}`,y0=`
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
#endif`,v0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P0=`#if defined( USE_POINTS_UV )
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
#endif`,L0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N0=`#if defined( USE_MORPHCOLORS )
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
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,og=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mg=`#ifdef USE_TRANSMISSION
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
#endif`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Rg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Fg=`#define LAMBERT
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
}`,Bg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Xg=`#define STANDARD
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
}`,qg=`#define TOON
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
}`,Yg=`#define TOON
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,Kg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,ex=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Sm,alphahash_pars_fragment:Mm,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Em,alphatest_pars_fragment:Am,aomap_fragment:Cm,aomap_pars_fragment:Rm,batching_pars_vertex:Im,batching_vertex:Pm,begin_vertex:Lm,beginnormal_vertex:km,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:zm,color_fragment:Hm,color_pars_fragment:Gm,color_pars_vertex:Vm,color_vertex:Wm,common:$m,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:Zm,emissivemap_pars_fragment:Jm,colorspace_fragment:jm,colorspace_pars_fragment:Km,envmap_fragment:Qm,envmap_common_pars_fragment:e0,envmap_pars_fragment:t0,envmap_pars_vertex:n0,envmap_physical_pars_fragment:p0,envmap_vertex:i0,fog_vertex:s0,fog_pars_vertex:r0,fog_fragment:a0,fog_pars_fragment:o0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:c0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:h0,lights_pars_begin:u0,lights_toon_fragment:f0,lights_toon_pars_fragment:m0,lights_phong_fragment:g0,lights_phong_pars_fragment:x0,lights_physical_fragment:b0,lights_physical_pars_fragment:_0,lights_fragment_begin:y0,lights_fragment_maps:v0,lights_fragment_end:S0,lightprobes_pars_fragment:M0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:T0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:A0,map_fragment:C0,map_pars_fragment:R0,map_particle_fragment:I0,map_particle_pars_fragment:P0,metalnessmap_fragment:L0,metalnessmap_pars_fragment:k0,morphinstance_vertex:D0,morphcolor_vertex:N0,morphnormal_vertex:U0,morphtarget_pars_vertex:O0,morphtarget_vertex:F0,normal_fragment_begin:B0,normal_fragment_maps:z0,normal_pars_fragment:H0,normal_pars_vertex:G0,normal_vertex:V0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:X0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:Y0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:j0,project_vertex:K0,dithering_fragment:Q0,dithering_pars_fragment:eg,roughnessmap_fragment:tg,roughnessmap_pars_fragment:ng,shadowmap_pars_fragment:ig,shadowmap_pars_vertex:sg,shadowmap_vertex:rg,shadowmask_pars_fragment:ag,skinbase_vertex:og,skinning_pars_vertex:lg,skinning_vertex:cg,skinnormal_vertex:dg,specularmap_fragment:hg,specularmap_pars_fragment:ug,tonemapping_fragment:pg,tonemapping_pars_fragment:fg,transmission_fragment:mg,transmission_pars_fragment:gg,uv_pars_fragment:xg,uv_pars_vertex:bg,uv_vertex:_g,worldpos_vertex:yg,background_vert:vg,background_frag:Sg,backgroundCube_vert:Mg,backgroundCube_frag:wg,cube_vert:Tg,cube_frag:Eg,depth_vert:Ag,depth_frag:Cg,distance_vert:Rg,distance_frag:Ig,equirect_vert:Pg,equirect_frag:Lg,linedashed_vert:kg,linedashed_frag:Dg,meshbasic_vert:Ng,meshbasic_frag:Ug,meshlambert_vert:Og,meshlambert_frag:Fg,meshmatcap_vert:Bg,meshmatcap_frag:zg,meshnormal_vert:Hg,meshnormal_frag:Gg,meshphong_vert:Vg,meshphong_frag:Wg,meshphysical_vert:$g,meshphysical_frag:Xg,meshtoon_vert:qg,meshtoon_frag:Yg,points_vert:Zg,points_frag:Jg,shadow_vert:jg,shadow_frag:Kg,sprite_vert:Qg,sprite_frag:ex},Se={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Bn={basic:{uniforms:Yt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Yt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Yt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Yt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Yt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Xe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Yt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Yt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Yt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Yt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Yt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Yt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Yt([Se.common,Se.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Yt([Se.lights,Se.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Bn.physical={uniforms:Yt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var cl={r:0,b:0,g:0},tx=new ft,Hu=new We;Hu.set(-1,0,0,0,1,0,0,0,1);function nx(i,e,t,n,s,r){let a=new Xe(0),o=s===!0?0:1,l,c,d=null,u=0,h=null;function p(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let M=y.backgroundBlurriness>0;T=e.get(T,M)}return T}function g(y){let T=!1,M=p(y);M===null?m(a,o):M&&M.isColor&&(m(M,1),T=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,T){let M=p(T);M&&M.isCubeTexture?(c===void 0&&(c=new ot(new ui(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:Yi(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(T.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hu),c.material.toneMapped=at.getTransfer(M.colorSpace)!==ht,(d!==M||u!==M.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,h=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ot(new Dn(2,2),new Nn({name:"BackgroundMaterial",uniforms:Yi(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=at.getTransfer(M.colorSpace)!==ht,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,h=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,T){y.getRGB(cl,Jc(i)),t.buffers.color.setClear(cl.r,cl.g,cl.b,T,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,T=1){a.set(y),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:_,dispose:f}}function ix(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(D,O,X,P,F){let V=!1,H=u(D,P,X,O);r!==H&&(r=H,c(r.object)),V=p(D,P,X,F),V&&g(D,P,X,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(D,O,X,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function u(D,O,X,P){let F=P.wireframe===!0,V=n[O.id];V===void 0&&(V={},n[O.id]=V);let H=D.isInstancedMesh===!0?D.id:0,ne=V[H];ne===void 0&&(ne={},V[H]=ne);let $=ne[X.id];$===void 0&&($={},ne[X.id]=$);let K=$[F];return K===void 0&&(K=h(l()),$[F]=K),K}function h(D){let O=[],X=[],P=[];for(let F=0;F<t;F++)O[F]=0,X[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:P,object:D,attributes:{},index:null}}function p(D,O,X,P){let F=r.attributes,V=O.attributes,H=0,ne=X.getAttributes();for(let $ in ne)if(ne[$].location>=0){let te=F[$],Ee=V[$];if(Ee===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(Ee=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(Ee=D.instanceColor)),te===void 0||te.attribute!==Ee||Ee&&te.data!==Ee.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function g(D,O,X,P){let F={},V=O.attributes,H=0,ne=X.getAttributes();for(let $ in ne)if(ne[$].location>=0){let te=V[$];te===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(te=D.instanceColor));let Ee={};Ee.attribute=te,te&&te.data&&(Ee.data=te.data),F[$]=Ee,H++}r.attributes=F,r.attributesNum=H,r.index=P}function _(){let D=r.newAttributes;for(let O=0,X=D.length;O<X;O++)D[O]=0}function m(D){f(D,0)}function f(D,O){let X=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;X[D]=1,P[D]===0&&(i.enableVertexAttribArray(D),P[D]=1),F[D]!==O&&(i.vertexAttribDivisor(D,O),F[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let X=0,P=O.length;X<P;X++)O[X]!==D[X]&&(i.disableVertexAttribArray(X),O[X]=0)}function T(D,O,X,P,F,V,H){H===!0?i.vertexAttribIPointer(D,O,X,F,V):i.vertexAttribPointer(D,O,X,P,F,V)}function M(D,O,X,P){_();let F=P.attributes,V=X.getAttributes(),H=O.defaultAttributeValues;for(let ne in V){let $=V[ne];if($.location>=0){let K=F[ne];if(K===void 0&&(ne==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),ne==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let te=K.normalized,Ee=K.itemSize,Fe=e.get(K);if(Fe===void 0)continue;let Y=Fe.buffer,_e=Fe.type,Ae=Fe.bytesPerElement,Ne=_e===i.INT||_e===i.UNSIGNED_INT||K.gpuType===To;if(K.isInterleavedBufferAttribute){let ye=K.data,Ue=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,_t=K.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Be=0;Be<$.locationSize;Be++)f($.location+Be,ye.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Be=0;Be<$.locationSize;Be++)m($.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Be=0;Be<$.locationSize;Be++)T($.location+Be,Ee/$.locationSize,_e,te,Ue*Ae,(_t+Ee/$.locationSize*Be)*Ae,Ne)}else{if(K.isInstancedBufferAttribute){for(let ye=0;ye<$.locationSize;ye++)f($.location+ye,K.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ye=0;ye<$.locationSize;ye++)m($.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ye=0;ye<$.locationSize;ye++)T($.location+ye,Ee/$.locationSize,_e,te,Ee*Ae,Ee/$.locationSize*ye*Ae,Ne)}}else if(H!==void 0){let te=H[ne];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv($.location,te);break;case 3:i.vertexAttrib3fv($.location,te);break;case 4:i.vertexAttrib4fv($.location,te);break;default:i.vertexAttrib1fv($.location,te)}}}}y()}function C(){U();for(let D in n){let O=n[D];for(let X in O){let P=O[X];for(let F in P){let V=P[F];for(let H in V)d(V[H].object),delete V[H];delete P[F]}}delete n[D]}}function A(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let X in O){let P=O[X];for(let F in P){let V=P[F];for(let H in V)d(V[H].object),delete V[H];delete P[F]}}delete n[D.id]}function x(D){for(let O in n){let X=n[O];for(let P in X){let F=X[P];if(F[D.id]===void 0)continue;let V=F[D.id];for(let H in V)d(V[H].object),delete V[H];delete F[D.id]}}}function w(D){for(let O in n){let X=n[O],P=D.isInstancedMesh===!0?D.id:0,F=X[P];if(F!==void 0){for(let V in F){let H=F[V];for(let ne in H)d(H[ne].object),delete H[ne];delete F[V]}delete X[P],Object.keys(X).length===0&&delete n[O]}}}function U(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function sx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let h=0;for(let p=0;p<d;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==En&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==rn&&x!==wn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(He("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:M,maxSamples:C,samples:A}}function ax(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Sn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||s;return s=h,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{let y=r?0:n,T=y*4,M=f.clippingState||null;l.value=M,M=d(g,h,T,p);for(let C=0;C!==T;++C)M[C]=t[C];f.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=p+_*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,M=p;T!==_;++T,M+=4)a.copy(u[T]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var ea=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ui(5,5,5),r=new Nn({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Vi});r.uniforms.tEquirect.value=t;let a=new ot(s,r),o=t.minFilter;return t.minFilter===Kn&&(t.minFilter=en),new Ps(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},_u=256,ox=3,lx=20,Gu=256,Vu=16,cx=3,dx=new L,hx=new Xe,hl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new ot(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=dx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(hx));let m=new Ps(n,s,d);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_u,ou(e))}_fromTexture(e,t){e.mapping===Xi||e.mapping===Ds?this._setSize(e.image.length===0?_u:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yu(e,!1,!1),n=Math.log2(e)-ox;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yu(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xi||e.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Su()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ux(),this._integrationMaterial=px());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Vu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-cx)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function yu(i,e,t){return new ea(i,{minFilter:Kn,generateMipmaps:e,type:Tn,colorSpace:ur,depthBuffer:t})}function ta(i,e,t){return new Nn({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:nn,blending:Vi,depthTest:!1,depthWrite:!1})}function ux(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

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
	`)}function px(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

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
	`)}function fx(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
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
	`)}function vu(){return ta("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Su(){return ta("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===So||p===Mo)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new ea(g.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===So||p===Mo,_=p===Xi||p===Ds;if(g||_){let m=t.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return n===null&&(n=new hl(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new hl(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",d),m.texture):null}}}return h}function o(h,p){return p===So?h.mapping=Xi:p===Mo&&(h.mapping=Ds),h}function l(h){let p=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(h){let p=h.target;p.removeEventListener("dispose",d);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function gx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&lr("WebGLRenderer: "+n+" extension not supported."),s}}}function xx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,T=m.count>=65535?vr:yr,M=new T(Math.ceil(y/3)*6,1),C=M.array;if(_!==null){let x=_.array;f=_.version;for(let w=0,U=0;w<y;w+=3){let R=x[w+0],D=x[w+1],O=x[w+2];C[U++]=R,C[U++]=D,C[U++]=D,C[U++]=O,C[U++]=O,C[U++]=R}}else{f=m.version;for(let x=0,w=0;x<y;x+=3){let U=x+0,R=x+1,D=x+2;C[w++]=U,C[w++]=R,C[w++]=R,C[w++]=D,C[w++]=D,C[w++]=U}}M.version=f;let A=r.get(g);A&&e.remove(A),r.set(g,M)}function h(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:d,getWireframeAttribute:h,dispose:p}}function bx(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,h){i.drawElements(n,h,r,u*a),t.update(h,n,1)}function c(u,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,u*a,p),t.update(h,n,p))}function d(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=h[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function _x(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(o);if(h===void 0||h.count!==u){let U=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,C=1;M>e.maxTextureSize&&(C=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*C*4*u),x=new xr(A,M,C,u);x.type=wn,x.needsUpdate=!0;let w=T*4;for(let R=0;R<u;R++){let D=m[R],O=f[R],X=y[R],P=M*C*4*R;for(let F=0;F<D.count;F++){let V=F*w;p===!0&&(s.fromBufferAttribute(D,F),A[P+V+0]=s.x,A[P+V+1]=s.y,A[P+V+2]=s.z,A[P+V+3]=0),g===!0&&(s.fromBufferAttribute(O,F),A[P+V+4]=s.x,A[P+V+5]=s.y,A[P+V+6]=s.z,A[P+V+7]=0),_===!0&&(s.fromBufferAttribute(X,F),A[P+V+8]=s.x,A[P+V+9]=s.y,A[P+V+10]=s.z,A[P+V+11]=X.itemSize===4?s.w:1)}}h={count:u,texture:x,size:new re(M,C)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function vx(i,e,t,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return h}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Sx={[Ic]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Wr]:"ACES_FILMIC_TONE_MAPPING",[Dc]:"AGX_TONE_MAPPING",[Nc]:"NEUTRAL_TONE_MAPPING",[kc]:"CUSTOM_TONE_MAPPING"};function Mx(i,e,t,n,s,r){let a=new dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new Bt;d.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new pt([0,2,0,0,2,0],2));let u=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ot(d,u),p=new Gr(-1,1,1,-1,0,1),g=null,_=null,m=!1,f,y=null,T=[],M=!1;this.setSize=function(C,A){a.setSize(C,A),o!==null&&o.setSize(C,A),l!==null&&l.setSize(C,A);for(let x=0;x<T.length;x++){let w=T[x];w.setSize&&w.setSize(C,A)}},this.setEffects=function(C){T=C,M=T.length>0&&T[0].isRenderPass===!0;let A=a.width,x=a.height;T.length>0&&o===null&&(o=new dn(A,x,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(A,x,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(U=>U.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new jn(A,x),r===!0&&(c.format=Qn,c.type=qi)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let U=0;U<T.length;U++){let R=T[U];R.setSize&&R.setSize(A,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(C,A){if(m||C.toneMapping===On&&T.length===0)return!1;if(y=A,A!==null){let x=A.width,w=A.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return M===!1&&C.setRenderTarget(a),f=C.toneMapping,C.toneMapping=On,!0},this.hasRenderPass=function(){return M},this.end=function(C,A){C.toneMapping=f,m=!0;let x=a,w=o;for(let U=0;U<T.length;U++){let R=T[U];R.enabled!==!1&&(R.render(C,w,x,A),R.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==C.outputColorSpace||_!==C.toneMapping){g=C.outputColorSpace,_=C.toneMapping,u.defines={},at.getTransfer(g)===ht&&(u.defines.SRGB_TRANSFER="");let U=Sx[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,C.setRenderTarget(y),C.render(h,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),u.dispose()}}var Wu=new tn,$u=new jn(1,1),Xu=new Ar(1),qu=new xr,Yu=new Ja,Zu=new Tr,Mu=[],wu=[],Tu=new Float32Array(16),Eu=new Float32Array(9),Au=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mu[s];if(r===void 0&&(r=new Float32Array(s),Mu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function pl(i,e){let t=wu[e];t===void 0&&(t=new Int32Array(e),wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),Lt(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Eu.set(n),i.uniformMatrix3fv(this.addr,!1,Eu),Lt(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),Lt(t,n)}}function Px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function fl(i){return i.version===0&&(i.compareFunction=Xc,i.needsUpdate=!0),i}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fl($u):r=Wu,t.setTexture2D(e||r,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Yu,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fl(Xu):r=Zu,t.setTextureCube(e||r,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qu,s)}function Vx(i){switch(i){case 5126:return wx;case 35664:return Tx;case 35665:return Ex;case 35666:return Ax;case 35674:return Cx;case 35675:return Rx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return kx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Ox;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Wx(i,e){i.uniform1fv(this.addr,e)}function $x(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function Xx(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function qx(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function Yx(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zx(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jx(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jx(i,e){i.uniform1iv(this.addr,e)}function Kx(i,e){i.uniform2iv(this.addr,e)}function Qx(i,e){i.uniform3iv(this.addr,e)}function eb(i,e){i.uniform4iv(this.addr,e)}function tb(i,e){i.uniform1uiv(this.addr,e)}function nb(i,e){i.uniform2uiv(this.addr,e)}function ib(i,e){i.uniform3uiv(this.addr,e)}function sb(i,e){i.uniform4uiv(this.addr,e)}function rb(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fl($u):a=Wu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ab(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yu,r[a])}function ob(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fl(Xu):a=Zu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function lb(i,e,t){let n=this.cache,s=e.length,r=pl(t,s);Pt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qu,r[a])}function cb(i){switch(i){case 5126:return Wx;case 35664:return $x;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return jx;case 35667:case 35671:return Kx;case 35668:case 35672:return Qx;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return nb;case 36295:return ib;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ab;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return lb}}var nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vx(t.type)}},id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cb(t.type)}},sd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ed=/(\w+)(\])?(\[|\.)?/g;function Cu(i,e){i.seq.push(e),i.map[e.id]=e}function db(i,e,t){let n=i.name,s=n.length;for(ed.lastIndex=0;;){let r=ed.exec(n),a=ed.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cu(t,c===void 0?new nd(o,i,e):new id(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new sd(o),Cu(t,u)),t=u}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);db(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ru(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hb=37297,ub=0;function pb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Iu=new We;function fb(i){at._getMatrix(Iu,at.workingColorSpace,i);let e=`mat3( ${Iu.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Pu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pb(i.getShaderSource(e),o)}else return r}function mb(i,e){let t=fb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gb={[Ic]:"Linear",[Pc]:"Reinhard",[Lc]:"Cineon",[Wr]:"ACESFilmic",[Dc]:"AgX",[Nc]:"Neutral",[kc]:"Custom"};function xb(i,e){let t=gb[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new L;function bb(){at.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _b(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qr).join(`
`)}function yb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qr(i){return i!==""}function Lu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ku(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function rd(i){return i.replace(Sb,Mb)}function Mb(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rd(t)}var wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(wb,Tb)}function Tb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Eb={[Gi]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Ab(i){return Eb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cb={[Ds]:"ENVMAP_MODE_REFRACTION"};function Rb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ib={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Xh]:"ENVMAP_BLENDING_MIX",[qh]:"ENVMAP_BLENDING_ADD"};function Pb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ib[i.combine]||"ENVMAP_BLENDING_NONE"}function Lb(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ab(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Rb(t),u=Pb(t),h=_b(t),p=yb(r),g=s.createProgram(),_,m,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Qr).join(`
`),m.length>0&&(m+=`
`)):(_=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qr).join(`
`),m=[Nu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==On?"#define TONE_MAPPING":"",t.toneMapping!==On?je.tonemapping_pars_fragment:"",t.toneMapping!==On?xb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,mb("linearToOutputTexel",t.outputColorSpace),bb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qr).join(`
`)),a=rd(a),a=Lu(a,t),a=ku(a,t),o=rd(o),o=Lu(o,t),o=ku(o,t),a=Du(a),o=Du(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=f+_+a,T=f+m+o,M=Ru(s,s.VERTEX_SHADER,y),C=Ru(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(C)||"",P=D.trim(),F=O.trim(),V=X.trim(),H=!0,ne=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,C);else{let $=Pu(s,M,"vertex"),K=Pu(s,C,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+$+`
`+K)}else P!==""?He("WebGLProgram: Program Info Log:",P):(F===""||V==="")&&(ne=!1);ne&&(R.diagnostics={runnable:H,programLog:P,vertexShader:{log:F,prefix:_},fragmentShader:{log:V,prefix:m}})}s.deleteShader(M),s.deleteShader(C),x=new Us(s,g),w=vb(s,g)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,hb)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ub++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=C,this}var kb=0,ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new od(e),t.set(e,n)),n}},od=class{constructor(e){this.id=kb++,this.code=e,this.usedTimes=0}};function Db(i){return i===_i||i===Jr||i===jr}function Nb(i,e,t,n,s,r){let a=new ys,o=new ad,l=new Set,c=[],d=new Map,u=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,U,R,D,O){let X=R.fog,P=D.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=e.get(x.envMap||F,V),ne=h[x.type],$=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&He("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,te=K!==void 0?K.length:0,Ee=0;P.morphAttributes.position!==void 0&&(Ee=1),P.morphAttributes.normal!==void 0&&(Ee=2),P.morphAttributes.color!==void 0&&(Ee=3);let Fe,Y,_e,Ae;if(ne){let ve=Bn[ne];Fe=ve.vertexShader,Y=ve.fragmentShader}else{Fe=x.vertexShader,Y=x.fragmentShader;let ve=o.getVertexShaderStage(x),ut=o.getFragmentShaderStage(x);o.update(x,ve,ut),_e=ve.id,Ae=ut.id}let Ne=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),Ue=D.isInstancedMesh===!0,_t=D.isBatchedMesh===!0,Be=!!x.map,Ke=!!x.matcap,et=!!H,ee=et&&H.isPMREMTexture===!0,he=!!x.aoMap,le=!!x.lightMap,we=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,qe=!!x.displacementMap,Le=!!x.emissiveMap,tt=!!x.metalnessMap,it=!!x.roughnessMap,ct=x.anisotropy>0,N=x.clearcoat>0,Et=x.diffuseRoughness>0,Qe=x.dispersion>0,mt=x.retroreflectivity>0,me=x.iridescence>0,wt=x.sheen>0,Oe=x.transmission>0,Ge=ct&&!!x.anisotropyMap,E=N&&!!x.clearcoatMap,b=N&&!!x.clearcoatNormalMap,z=N&&!!x.clearcoatRoughnessMap,ie=Et&&!!x.diffuseRoughnessMap,Q=me&&!!x.iridescenceMap,ce=me&&!!x.iridescenceThicknessMap,ge=wt&&!!x.sheenColorMap,Z=wt&&!!x.sheenRoughnessMap,J=!!x.specularMap,ue=!!x.specularColorMap,I=!!x.specularIntensityMap,j=Oe&&!!x.transmissionMap,q=Oe&&!!x.thicknessMap,pe=!!x.gradientMap,ae=!!x.alphaMap,de=x.alphaTest>0,ke=!!x.alphaHash,Je=!!x.extensions,se=On;x.toneMapped&&(Ne===null||Ne.isXRRenderTarget===!0)&&(se=i.toneMapping);let De=ee?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ye={shaderID:ne,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:Y,defines:x.defines,customVertexShaderID:_e,customFragmentShaderID:Ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:_t,batchingColor:_t&&D._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&D.instanceColor!==null,instancingMorph:Ue&&D.morphTexture!==null,outputColorSpace:Ne===null?i.outputColorSpace:Ne.isXRRenderTarget===!0?Ne.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Be,matcap:Ke,envMap:et,envMapMode:et&&H.mapping,envMapPMREM:ee,envMapMaxLod:ee?De.length-1:null,envMapSize:ee?De[0].width:null,aoMap:he,lightMap:le,bumpMap:we,normalMap:be,displacementMap:qe,emissiveMap:Le,normalMapObjectSpace:be&&x.normalMapType===Jh,normalMapTangentSpace:be&&x.normalMapType===ol,packedNormalMap:be&&x.normalMapType===ol&&Db(x.normalMap.format),metalnessMap:tt,roughnessMap:it,anisotropy:ct,anisotropyMap:Ge,clearcoat:N,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:z,diffuseRoughness:Et,diffuseRoughnessMap:ie,dispersion:Qe,retroreflection:mt,iridescence:me,iridescenceMap:Q,iridescenceThicknessMap:ce,sheen:wt,sheenColorMap:ge,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ue,specularIntensityMap:I,transmission:Oe,transmissionMap:j,thicknessMap:q,gradientMap:pe,opaque:x.transparent===!1&&x.blending===ks&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:de,alphaHash:ke,combine:x.combine,mapUv:Be&&p(x.map.channel),aoMapUv:he&&p(x.aoMap.channel),lightMapUv:le&&p(x.lightMap.channel),bumpMapUv:we&&p(x.bumpMap.channel),normalMapUv:be&&p(x.normalMap.channel),displacementMapUv:qe&&p(x.displacementMap.channel),emissiveMapUv:Le&&p(x.emissiveMap.channel),metalnessMapUv:tt&&p(x.metalnessMap.channel),roughnessMapUv:it&&p(x.roughnessMap.channel),anisotropyMapUv:Ge&&p(x.anisotropyMap.channel),clearcoatMapUv:E&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(x.sheenRoughnessMap.channel),specularMapUv:J&&p(x.specularMap.channel),specularColorMapUv:ue&&p(x.specularColorMap.channel),specularIntensityMapUv:I&&p(x.specularIntensityMap.channel),transmissionMapUv:j&&p(x.transmissionMap.channel),thicknessMapUv:q&&p(x.thicknessMap.channel),alphaMapUv:ae&&p(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(be||ct),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(Be||ae),fog:!!X,useFog:x.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ye,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:Ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.filter(ve=>ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:Be&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:Le&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Un,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&x.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let U in x.defines)w.push(U),w.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(w,x),f(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function f(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=h[x.type],U;if(w){let R=Bn[w];U=gu.clone(R.uniforms)}else U=x.uniforms;return U}function T(x,w){let U=d.get(w);return U!==void 0?++U.usedTimes:(U=new Lb(i,w,x,s),c.push(U),d.set(w,U)),U}function M(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:T,releaseProgram:M,releaseShaderCache:C,programs:c,dispose:A}}function Ub(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ob(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Uu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ou(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,_,m,f){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:f},i[e]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=g,y.materialVariant=a(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=m,y.group=f),e++,y}function l(h,p,g,_,m,f,y){y.reversedDepth===!0&&(m=-m);let T=o(h,p,g,_,m,f);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(h,p,g,_,m,f){let y=o(h,p,g,_,m,f);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function d(h,p){t.length>1&&t.sort(h||Ob),n.length>1&&n.sort(p||Uu),s.length>1&&s.sort(p||Uu)}function u(){for(let h=e,p=i.length;h<p;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:d}}function Fb(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Ou,i.set(n,[a])):s>=r.length?(a=new Ou,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Xe};break;case"SpotLight":t={position:new L,direction:new L,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function zb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hb=0;function Gb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vb(i){let e=new Bb,t=zb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new ft,a=new ft;function o(c){let d=0,u=0,h=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,y=0,T=0,M=0,C=0,A=0,x=0,w=0,U=0,R=0;c.sort(Gb);for(let O=0,X=c.length;O<X;O++){let P=c[O],F=P.color,V=P.intensity,H=P.distance,ne=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_i?ne=P.shadow.map.texture:ne=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=F.r*V,u+=F.g*V,h+=F.b*V;else if(P.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(P.sh.coefficients[$],V);R++}else if(P.isSunLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,te=t.get(P);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=te,n.sunShadowMap[g]=ne;let Ee=K.getViewportCount();for(let Fe=0;Fe<Ee;Fe++)n.sunShadowMatrix[_+Fe]=K.getMatrix(Fe),n.sunShadowCascade[_+Fe]=K._cascadeData[Fe];_+=Ee,g++}n.sun[p]=$,p++}else if(P.isDirectionalLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let K=P.shadow,te=t.get(P);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,n.directionalShadow[m]=te,n.directionalShadowMap[m]=ne,n.directionalShadowMatrix[m]=P.shadow.matrix,C++}n.directional[m]=$,m++}else if(P.isSpotLight){let $=e.get(P);$.position.setFromMatrixPosition(P.matrixWorld),$.color.copy(F).multiplyScalar(V),$.distance=H,$.coneCos=Math.cos(P.angle),$.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),$.decay=P.decay,n.spot[y]=$;let K=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,K.updateMatrices(P),P.castShadow&&U++),n.spotLightMatrix[y]=K.matrix,P.castShadow){let te=t.get(P);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,n.spotShadow[y]=te,n.spotShadowMap[y]=ne,x++}y++}else if(P.isRectAreaLight){let $=e.get(P);$.color.copy(F).multiplyScalar(V),$.halfWidth.set(P.width*.5,0,0),$.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=$,T++}else if(P.isPointLight){let $=e.get(P);if($.color.copy(P.color).multiplyScalar(P.intensity),$.distance=P.distance,$.decay=P.decay,P.castShadow){let K=P.shadow,te=t.get(P);te.shadowIntensity=K.intensity,te.shadowBias=K.bias,te.shadowNormalBias=K.normalBias,te.shadowRadius=K.radius,te.shadowMapSize=K.mapSize,te.shadowCameraNear=K.camera.near,te.shadowCameraFar=K.camera.far,n.pointShadow[f]=te,n.pointShadowMap[f]=ne,n.pointShadowMatrix[f]=P.shadow.matrix,A++}n.point[f]=$,f++}else if(P.isHemisphereLight){let $=e.get(P);$.skyColor.copy(P.color).multiplyScalar(V),$.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[M]=$,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let D=n.hash;(D.sunLength!==p||D.directionalLength!==m||D.pointLength!==f||D.spotLength!==y||D.rectAreaLength!==T||D.hemiLength!==M||D.numSunShadows!==g||D.numDirectionalShadows!==C||D.numPointShadows!==A||D.numSpotShadows!==x||D.numSpotMaps!==w||D.numLightProbes!==R)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=T,n.point.length=f,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-U,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=R,D.sunLength=p,D.directionalLength=m,D.pointLength=f,D.spotLength=y,D.rectAreaLength=T,D.hemiLength=M,D.numSunShadows=g,D.numDirectionalShadows=C,D.numPointShadows=A,D.numSpotShadows=x,D.numSpotMaps=w,D.numLightProbes=R,n.version=Hb++)}function l(c,d){let u=0,h=0,p=0,g=0,_=0,m=0,f=d.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let M=c[y];if(M.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),u++}else if(M.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),h++}else if(M.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),C.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(f),g++}else if(M.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),C.halfWidth.set(M.width*.5,0,0),C.halfHeight.set(0,M.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(M.matrixWorld),C.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(M.matrixWorld),C.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:n}}function Fu(i){let e=new Vb(i),t=[],n=[],s=[];function r(u){d.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wb(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fu(i),e.set(s,[o])):r>=a.length?(o=new Fu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $b=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xb=`uniform sampler2D shadow_pass;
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
}`,qb=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Yb=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Bu=new ft,Kr=new L,td=new L;function Zb(i,e,t){let n=new hi,s=new re,r=new re,a=new vt,o=new lo,l=new co,c={},d=t.maxTextureSize,u={[bi]:nn,[nn]:bi,[Un]:Un},h=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:$b,fragmentShader:Xb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ot(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gi;let f=this.type;this.render=function(A,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Ah&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gi);let U=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Vi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=f!==this.type;X&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(F=>F.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,F=A.length;P<F;P++){let V=A[P],H=V.shadow;if(H===void 0){He("WebGLShadowMap:",V,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ne=H.getFrameExtents();s.multiply(ne),r.copy(H.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=$,H.map===null||X===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ls){if(V.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new dn(s.x,s.y,{format:_i,type:Tn,minFilter:en,magFilter:en,generateMipmaps:!1}),H.map.texture.name=V.name+".shadowMap",H.map.depthTexture=new jn(s.x,s.y,wn),H.map.depthTexture.name=V.name+".shadowMapDepth",H.map.depthTexture.format=Zn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft}else V.isPointLight?(H.map=new ea(s.x),H.map.depthTexture=new Ar(s.x,Mn)):(H.map=new dn(s.x,s.y),H.map.depthTexture=new jn(s.x,s.y,Mn)),H.map.depthTexture.name=V.name+".shadowMap",H.map.depthTexture.format=Zn,this.type===Gi?(H.map.depthTexture.compareFunction=$?$c:Wc,H.map.depthTexture.minFilter=en,H.map.depthTexture.magFilter=en):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ft,H.map.depthTexture.magFilter=Ft);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let K=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();V.isPointLight!==!0&&H.updateMatrices(V,w);let te=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let Ee=0;Ee<K;Ee++){let Fe=H.getCamera(Ee);if(V.isPointLight){let Y=H.camera,_e=H.matrix,Ae=V.distance||Y.far;Ae!==Y.far&&(Y.far=Ae,Y.updateProjectionMatrix()),Kr.setFromMatrixPosition(V.matrixWorld),Y.position.copy(Kr),td.copy(Y.position),td.add(qb[Ee]),Y.up.copy(Yb[Ee]),Y.lookAt(td),Y.updateMatrixWorld(),_e.makeTranslation(-Kr.x,-Kr.y,-Kr.z),Bu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Bu,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(H.map),i.clear());let Y=H.getViewport(Ee);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}n=H.getFrustum(Ee),M(x,w,Fe,V,te,this.type)}H.isPointLightShadow!==!0&&this.type===Ls&&y(H,w),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(U,R,D)};function y(A,x){let w=e.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new dn(s.x,s.y,{format:_i,type:Tn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,w,h,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,w,p,_,null)}function T(A,x,w,U){let R=null,D=w.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)R=D;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=R.uuid,X=x.uuid,P=c[O];P===void 0&&(P={},c[O]=P);let F=P[X];F===void 0&&(F=R.clone(),P[X]=F,x.addEventListener("dispose",C)),R=F}if(R.visible=x.visible,R.wireframe=x.wireframe,U===Ls?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=w}return R}function M(A,x,w,U,R,D){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&D===Ls)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,A.matrixWorld);let P=e.update(A),F=A.material;if(Array.isArray(F)){let V=P.groups;for(let H=0,ne=V.length;H<ne;H++){let $=V[H],K=F[$.materialIndex];if(K&&K.visible){let te=T(A,K,U,D);A.onBeforeShadow(i,A,x,w,P,te,$),i.renderBufferDirect(w,null,P,te,A,$),A.onAfterShadow(i,A,x,w,P,te,$)}}}else if(F.visible){let V=T(A,F,U,D);A.onBeforeShadow(i,A,x,w,P,V,null),i.renderBufferDirect(w,null,P,V,A,null),A.onAfterShadow(i,A,x,w,P,V,null)}}let X=A.children;for(let P=0,F=X.length;P<F;P++)M(X[P],x,w,U,R,D)}function C(A){A.target.removeEventListener("dispose",C);for(let w in c){let U=c[w],R=A.target.uuid;R in U&&(U[R].dispose(),delete U[R])}}}function Jb(i,e){function t(){let I=!1,j=new vt,q=null,pe=new vt(0,0,0,0);return{setMask:function(ae){q!==ae&&!I&&(i.colorMask(ae,ae,ae,ae),q=ae)},setLocked:function(ae){I=ae},setClear:function(ae,de,ke,Je,se){se===!0&&(ae*=Je,de*=Je,ke*=Je),j.set(ae,de,ke,Je),pe.equals(j)===!1&&(i.clearColor(ae,de,ke,Je),pe.copy(j))},reset:function(){I=!1,q=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,j=!1,q=null,pe=null,ae=null;return{setReversed:function(de){if(j!==de){let ke=e.get("EXT_clip_control");de?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),j=de;let Je=ae;ae=null,this.setClear(Je)}},getReversed:function(){return j},setTest:function(de){de?ye(i.DEPTH_TEST):Ue(i.DEPTH_TEST)},setMask:function(de){q!==de&&!I&&(i.depthMask(de),q=de)},setFunc:function(de){if(j&&(de=au[de]),pe!==de){switch(de){case Fa:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case gs:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Va:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=de}},setLocked:function(de){I=de},setClear:function(de){ae!==de&&(ae=de,j&&(de=1-de),i.clearDepth(de))},reset:function(){I=!1,q=null,pe=null,ae=null,j=!1}}}function s(){let I=!1,j=null,q=null,pe=null,ae=null,de=null,ke=null,Je=null,se=null;return{setTest:function(De){I||(De?ye(i.STENCIL_TEST):Ue(i.STENCIL_TEST))},setMask:function(De){j!==De&&!I&&(i.stencilMask(De),j=De)},setFunc:function(De,Ye,ve){(q!==De||pe!==Ye||ae!==ve)&&(i.stencilFunc(De,Ye,ve),q=De,pe=Ye,ae=ve)},setOp:function(De,Ye,ve){(de!==De||ke!==Ye||Je!==ve)&&(i.stencilOp(De,Ye,ve),de=De,ke=Ye,Je=ve)},setLocked:function(De){I=De},setClear:function(De){se!==De&&(i.clearStencil(De),se=De)},reset:function(){I=!1,j=null,q=null,pe=null,ae=null,de=null,ke=null,Je=null,se=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,d={},u={},h={},p=new WeakMap,g=[],_=null,m=!1,f=null,y=null,T=null,M=null,C=null,A=null,x=null,w=new Xe(0,0,0),U=0,R=!1,D=null,O=null,X=null,P=null,F=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec($)[1]),H=ne>=1):$.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),H=ne>=2);let K=null,te={},Ee=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),Y=new vt().fromArray(Ee),_e=new vt().fromArray(Fe);function Ae(I,j,q,pe){let ae=new Uint8Array(4),de=i.createTexture();i.bindTexture(I,de),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<q;ke++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(j+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return de}let Ne={};Ne[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Ne[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ne[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ye(i.DEPTH_TEST),a.setFunc(gs),we(!1),be(wc),ye(i.CULL_FACE),he(Vi);function ye(I){d[I]!==!0&&(i.enable(I),d[I]=!0)}function Ue(I){d[I]!==!1&&(i.disable(I),d[I]=!1)}function _t(I,j){return h[I]!==j?(i.bindFramebuffer(I,j),h[I]=j,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=j),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Be(I,j){let q=g,pe=!1;if(I){q=p.get(j),q===void 0&&(q=[],p.set(j,q));let ae=I.textures;if(q.length!==ae.length||q[0]!==i.COLOR_ATTACHMENT0){for(let de=0,ke=ae.length;de<ke;de++)q[de]=i.COLOR_ATTACHMENT0+de;q.length=ae.length,pe=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,pe=!0);pe&&i.drawBuffers(q)}function Ke(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let et={[$i]:i.FUNC_ADD,[Rh]:i.FUNC_SUBTRACT,[Ih]:i.FUNC_REVERSE_SUBTRACT};et[Ph]=i.MIN,et[Lh]=i.MAX;let ee={[kh]:i.ZERO,[Dh]:i.ONE,[Nh]:i.SRC_COLOR,[Ac]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[Bh]:i.DST_COLOR,[Oh]:i.DST_ALPHA,[Uh]:i.ONE_MINUS_SRC_COLOR,[Cc]:i.ONE_MINUS_SRC_ALPHA,[zh]:i.ONE_MINUS_DST_COLOR,[Fh]:i.ONE_MINUS_DST_ALPHA,[Gh]:i.CONSTANT_COLOR,[Vh]:i.ONE_MINUS_CONSTANT_COLOR,[Wh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function he(I,j,q,pe,ae,de,ke,Je,se,De){if(I===Vi){m===!0&&(Ue(i.BLEND),m=!1);return}if(m===!1&&(ye(i.BLEND),m=!0),I!==Ch){if(I!==f||De!==R){if((y!==$i||C!==$i)&&(i.blendEquation(i.FUNC_ADD),y=$i,C=$i),De)switch(I){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",I);break}else switch(I){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",I);break}T=null,M=null,A=null,x=null,w.set(0,0,0),U=0,f=I,R=De}return}ae=ae||j,de=de||q,ke=ke||pe,(j!==y||ae!==C)&&(i.blendEquationSeparate(et[j],et[ae]),y=j,C=ae),(q!==T||pe!==M||de!==A||ke!==x)&&(i.blendFuncSeparate(ee[q],ee[pe],ee[de],ee[ke]),T=q,M=pe,A=de,x=ke),(Je.equals(w)===!1||se!==U)&&(i.blendColor(Je.r,Je.g,Je.b,se),w.copy(Je),U=se),f=I,R=!1}function le(I,j){I.side===Un?Ue(i.CULL_FACE):ye(i.CULL_FACE);let q=I.side===nn;j&&(q=!q),we(q),I.blending===ks&&I.transparent===!1?he(Vi):he(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pe=I.stencilWrite;o.setTest(pe),pe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Le(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):Ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(I){D!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),D=I)}function be(I){I!==Th?(ye(i.CULL_FACE),I!==O&&(I===wc?i.cullFace(i.BACK):I===Eh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ue(i.CULL_FACE),O=I}function qe(I){I!==X&&(H&&i.lineWidth(I),X=I)}function Le(I,j,q){I?(ye(i.POLYGON_OFFSET_FILL),(P!==j||F!==q)&&(P=j,F=q,a.getReversed()&&(j=-j,q=-q),i.polygonOffset(j,q))):Ue(i.POLYGON_OFFSET_FILL)}function tt(I){I?ye(i.SCISSOR_TEST):Ue(i.SCISSOR_TEST)}function it(I){I===void 0&&(I=i.TEXTURE0+V-1),K!==I&&(i.activeTexture(I),K=I)}function ct(I,j,q){q===void 0&&(K===null?q=i.TEXTURE0+V-1:q=K);let pe=te[q];pe===void 0&&(pe={type:void 0,texture:void 0},te[q]=pe),(pe.type!==I||pe.texture!==j)&&(K!==q&&(i.activeTexture(q),K=q),i.bindTexture(I,j||Ne[I]),pe.type=I,pe.texture=j)}function N(){let I=te[K];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Qe(){try{i.compressedTexImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function mt(){try{i.texSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function me(){try{i.texSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function Ge(){try{i.texStorage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function E(){try{i.texStorage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function b(){try{i.texImage2D(...arguments)}catch(I){ze("WebGLState:",I)}}function z(){try{i.texImage3D(...arguments)}catch(I){ze("WebGLState:",I)}}function ie(I){return u[I]!==void 0?u[I]:i.getParameter(I)}function Q(I,j){u[I]!==j&&(i.pixelStorei(I,j),u[I]=j)}function ce(I){Y.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Y.copy(I))}function ge(I){_e.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),_e.copy(I))}function Z(I,j){let q=c.get(j);q===void 0&&(q=new WeakMap,c.set(j,q));let pe=q.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(j,I.name),i.uniformBlockBinding(j,pe,pe),q.set(I,pe))}function J(I,j,q){let ae=c.get(j).get(I);l[ae]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ae,q),l[ae]=q)}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},u={},K=null,te={},h={},l={},p=new WeakMap,g=[],_=null,m=!1,f=null,y=null,T=null,M=null,C=null,A=null,x=null,w=new Xe(0,0,0),U=0,R=!1,D=null,O=null,X=null,P=null,F=null,Y.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ye,disable:Ue,bindFramebuffer:_t,drawBuffers:Be,useProgram:Ke,setBlending:he,setMaterial:le,setFlipSided:we,setCullFace:be,setLineWidth:qe,setPolygonOffset:Le,setScissorTest:tt,activeTexture:it,bindTexture:ct,unbindTexture:N,compressedTexImage2D:Et,compressedTexImage3D:Qe,texImage2D:b,texImage3D:z,pixelStorei:Q,getParameter:ie,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ge,texStorage3D:E,texSubImage2D:mt,texSubImage3D:me,compressedTexSubImage2D:wt,compressedTexSubImage3D:Oe,scissor:ce,viewport:ge,reset:ue}}function jb(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,d=new WeakMap,u=new Set,h,p=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,b){return m?new OffscreenCanvas(E,b):fr("canvas")}function y(E,b,z){let ie=1,Q=Ge(E);if((Q.width>z||Q.height>z)&&(ie=z/Math.max(Q.width,Q.height)),ie<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ce=Math.floor(ie*Q.width),ge=Math.floor(ie*Q.height);h===void 0&&(h=f(ce,ge));let Z=b?f(ce,ge):h;return Z.width=ce,Z.height=ge,Z.getContext("2d").drawImage(E,0,0,ce,ge),He("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ce+"x"+ge+")."),Z}else return"data"in E&&He("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function T(E){return E.generateMipmaps}function M(E){i.generateMipmap(E)}function C(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,b,z,ie,Q,ce=!1){if(E!==null){if(i[E]!==void 0)return i[E];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ge;ie&&(ge=e.get("EXT_texture_norm16"),ge||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=b;if(b===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8),z===i.UNSIGNED_SHORT&&ge&&(Z=ge.R16_EXT),z===i.SHORT&&ge&&(Z=ge.R16_SNORM_EXT)),b===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),b===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8),z===i.UNSIGNED_SHORT&&ge&&(Z=ge.RG16_EXT),z===i.SHORT&&ge&&(Z=ge.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),b===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),b===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),b===i.RGB&&(z===i.UNSIGNED_SHORT&&ge&&(Z=ge.RGB16_EXT),z===i.SHORT&&ge&&(Z=ge.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),b===i.RGBA){let J=ce?pr:at.getTransfer(Q);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=J===ht?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ge&&(Z=ge.RGBA16_EXT),z===i.SHORT&&ge&&(Z=ge.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(E,b){let z;return E?b===null||b===Mn||b===qi?z=i.DEPTH24_STENCIL8:b===wn?z=i.DEPTH32F_STENCIL8:b===Ns&&(z=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mn||b===qi?z=i.DEPTH_COMPONENT24:b===wn?z=i.DEPTH_COMPONENT32F:b===Ns&&(z=i.DEPTH_COMPONENT16),z}function w(E,b){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ft&&E.minFilter!==en?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function U(E){let b=new WeakRef(E);n.get(E).__ref=b,g.add(b),_.register(E,b,b)}function R(E){let b=n.get(E).__ref;b!==void 0&&(g.delete(b),_.unregister(b))}function D(E){X(E.target)}function O(E){P(E.target)}function X(E){E.removeEventListener("dispose",D),R(E),V(E),E.isVideoTexture&&d.delete(E),E.isHTMLTexture&&u.delete(E)}function P(E){E.removeEventListener("dispose",O),R(E),ne(E)}function F(){for(let E of g){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):X(b))}g.clear(),u.clear()}function V(E){let b=n.get(E);if(b.__webglInit===void 0)return;let z=E.source,ie=p.get(z);if(ie){let Q=ie[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&H(E),Object.keys(ie).length===0&&p.delete(z)}n.remove(E)}function H(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let z=E.source,ie=p.get(z);delete ie[b.__cacheKey],a.memory.textures--}function ne(E){let b=n.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let z=E.depthTexture;if(z&&z.renderTarget===E&&X(z),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(b.__webglFramebuffer[Q]))for(let ce=0;ce<b.__webglFramebuffer[Q].length;ce++)i.deleteFramebuffer(b.__webglFramebuffer[Q][ce]);else i.deleteFramebuffer(b.__webglFramebuffer[Q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Q])}else{if(Array.isArray(b.__webglFramebuffer))for(let Q=0;Q<b.__webglFramebuffer.length;Q++)i.deleteFramebuffer(b.__webglFramebuffer[Q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Q=0;Q<b.__webglColorRenderbuffer.length;Q++)b.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ie=E.textures;for(let Q=0,ce=ie.length;Q<ce;Q++){let ge=n.get(ie[Q]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(ie[Q])}n.remove(E)}let $=0;function K(){$=0}function te(){return $}function Ee(E){$=E}function Fe(){let E=$;return E>=s.maxTextures&&He("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,E}function Y(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function _e(E,b){let z=n.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&z.__version!==E.version){let ie=E.image;if(ie===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{le(z,E,b);return}}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+b)}function Ae(E,b){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){le(z,E,b);return}else E.isExternalTexture&&(z.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+b)}function Ne(E,b){let z=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&z.__version!==E.version){le(z,E,b);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+b)}function ye(E,b){let z=n.get(E);if(E.version>0&&z.__version!==E.version){we(z,E,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+b)}let Ue={[$a]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Xa]:i.MIRRORED_REPEAT},_t={[Ft]:i.NEAREST,[Yh]:i.NEAREST_MIPMAP_NEAREST,[$r]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[wo]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Be={[Kh]:i.NEVER,[Xc]:i.ALWAYS,[Qh]:i.LESS,[Wc]:i.LEQUAL,[eu]:i.EQUAL,[$c]:i.GEQUAL,[tu]:i.GREATER,[nu]:i.NOTEQUAL};function Ke(E,b){if(b.type===wn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===en||b.magFilter===wo||b.magFilter===$r||b.magFilter===Kn||b.minFilter===en||b.minFilter===wo||b.minFilter===$r||b.minFilter===Kn)&&He("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Ue[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ue[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ue[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,_t[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,_t[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ft||b.minFilter!==$r&&b.minFilter!==Kn||b.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function et(E,b){let z=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",D),U(b));let ie=b.source,Q=p.get(ie);Q===void 0&&(Q={},p.set(ie,Q));let ce=Y(b);if(ce!==E.__cacheKey){Q[ce]===void 0&&(Q[ce]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[ce].usedTimes++;let ge=Q[E.__cacheKey];ge!==void 0&&(Q[E.__cacheKey].usedTimes--,ge.usedTimes===0&&H(b)),E.__cacheKey=ce,E.__webglTexture=Q[ce].texture}return z}function ee(E,b,z){return Math.floor(Math.floor(E/z)/b)}function he(E,b,z,ie){let ce=E.updateRanges;if(ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,z,ie,b.data);else{ce.sort((I,j)=>I.start-j.start);let ge=0;for(let I=1;I<ce.length;I++){let j=ce[ge],q=ce[I],pe=j.start+j.count,ae=ee(q.start,b.width,4),de=ee(j.start,b.width,4);q.start<=pe+1&&ae===de&&ee(q.start+q.count-1,b.width,4)===ae?j.count=Math.max(j.count,q.start+q.count-j.start):(++ge,ce[ge]=q)}ce.length=ge+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let I=0,j=ce.length;I<j;I++){let q=ce[I],pe=Math.floor(q.start/4),ae=Math.ceil(q.count/4),de=pe%b.width,ke=Math.floor(pe/b.width),Je=ae,se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(i.TEXTURE_2D,0,de,ke,Je,se,z,ie,b.data)}E.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue)}}function le(E,b,z){let ie=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=i.TEXTURE_3D);let Q=et(E,b),ce=b.source;t.bindTexture(ie,E.__webglTexture,i.TEXTURE0+z);let ge=n.get(ce);if(ce.version!==ge.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let se=at.getPrimaries(at.workingColorSpace),De=b.colorSpace===ei?null:at.getPrimaries(b.colorSpace),Ye=b.colorSpace===ei||se===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let J=y(b.image,!1,s.maxTextureSize);J=Oe(b,J);let ue=r.convert(b.format,b.colorSpace),I=r.convert(b.type),j=A(b.internalFormat,ue,I,b.normalized,b.colorSpace,b.isVideoTexture);Ke(ie,b);let q,pe=b.mipmaps,ae=b.isVideoTexture!==!0,de=ge.__version===void 0||Q===!0,ke=ce.dataReady,Je=w(b,J);if(b.isDepthTexture)j=x(b.format===Qn,b.type),de&&(ae?t.texStorage2D(i.TEXTURE_2D,1,j,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,j,J.width,J.height,0,ue,I,null));else if(b.isDataTexture)if(pe.length>0){ae&&de&&t.texStorage2D(i.TEXTURE_2D,Je,j,pe[0].width,pe[0].height);for(let se=0,De=pe.length;se<De;se++)q=pe[se],ae?ke&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,q.width,q.height,ue,I,q.data):t.texImage2D(i.TEXTURE_2D,se,j,q.width,q.height,0,ue,I,q.data);b.generateMipmaps=!1}else ae?(de&&t.texStorage2D(i.TEXTURE_2D,Je,j,J.width,J.height),ke&&he(b,J,ue,I)):t.texImage2D(i.TEXTURE_2D,0,j,J.width,J.height,0,ue,I,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ae&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,j,pe[0].width,pe[0].height,J.depth);for(let se=0,De=pe.length;se<De;se++)if(q=pe[se],b.format!==En)if(ue!==null)if(ae){if(ke)if(b.layerUpdates.size>0){let Ye=Qc(q.width,q.height,b.format,b.type);for(let ve of b.layerUpdates){let ut=q.data.subarray(ve*Ye/q.data.BYTES_PER_ELEMENT,(ve+1)*Ye/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,ve,q.width,q.height,1,ue,ut)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,J.depth,ue,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,j,q.width,q.height,J.depth,0,q.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,q.width,q.height,J.depth,ue,I,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,j,q.width,q.height,J.depth,0,ue,I,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ae&&de&&t.texStorage2D(i.TEXTURE_2D,Je,j,pe[0].width,pe[0].height);for(let se=0,De=pe.length;se<De;se++)q=pe[se],b.format!==En?ue!==null?ae?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,q.width,q.height,ue,q.data):t.compressedTexImage2D(i.TEXTURE_2D,se,j,q.width,q.height,0,q.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?ke&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,q.width,q.height,ue,I,q.data):t.texImage2D(i.TEXTURE_2D,se,j,q.width,q.height,0,ue,I,q.data)}else if(b.isDataArrayTexture)if(ae){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Je,j,J.width,J.height,J.depth),ke)if(b.layerUpdates.size>0){let se=Qc(J.width,J.height,b.format,b.type);for(let De of b.layerUpdates){let Ye=J.data.subarray(De*se/J.data.BYTES_PER_ELEMENT,(De+1)*se/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,J.width,J.height,1,ue,I,Ye)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,I,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,j,J.width,J.height,J.depth,0,ue,I,J.data);else if(b.isData3DTexture)ae?(de&&t.texStorage3D(i.TEXTURE_3D,Je,j,J.width,J.height,J.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,I,J.data)):t.texImage3D(i.TEXTURE_3D,0,j,J.width,J.height,J.depth,0,ue,I,J.data);else if(b.isFramebufferTexture){if(de)if(ae)t.texStorage2D(i.TEXTURE_2D,Je,j,J.width,J.height);else{let se=J.width,De=J.height;for(let Ye=0;Ye<Je;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,j,se,De,0,ue,I,null),se>>=1,De>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let se=i.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),J.parentNode!==se){se.appendChild(J),u.add(b),se.onpaint=De=>{let Ye=De.changedElements;for(let ve of u)Ye.includes(ve.image)&&(ve.needsUpdate=!0)},se.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let Ye=i.RGBA,ve=i.RGBA,ut=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ye,ve,ut,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(ae&&de){let se=Ge(pe[0]);t.texStorage2D(i.TEXTURE_2D,Je,j,se.width,se.height)}for(let se=0,De=pe.length;se<De;se++)q=pe[se],ae?ke&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,ue,I,q):t.texImage2D(i.TEXTURE_2D,se,j,ue,I,q);b.generateMipmaps=!1}else if(ae){if(de){let se=Ge(J);t.texStorage2D(i.TEXTURE_2D,Je,j,se.width,se.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,I,J)}else t.texImage2D(i.TEXTURE_2D,0,j,ue,I,J);T(b)&&b.mipmapsAutoUpdate===!0&&M(ie),ge.__version=ce.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function we(E,b,z){if(b.image.length!==6)return;let ie=et(E,b),Q=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+z);let ce=n.get(Q);if(Q.version!==ce.__version||ie===!0){t.activeTexture(i.TEXTURE0+z);let ge=at.getPrimaries(at.workingColorSpace),Z=b.colorSpace===ei?null:at.getPrimaries(b.colorSpace),J=b.colorSpace===ei||ge===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ue=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,j=[];for(let ve=0;ve<6;ve++)!ue&&!I?j[ve]=y(b.image[ve],!0,s.maxCubemapSize):j[ve]=I?b.image[ve].image:b.image[ve],j[ve]=Oe(b,j[ve]);let q=j[0],pe=r.convert(b.format,b.colorSpace),ae=r.convert(b.type),de=A(b.internalFormat,pe,ae,b.normalized,b.colorSpace),ke=b.isVideoTexture!==!0,Je=ce.__version===void 0||ie===!0,se=Q.dataReady,De=w(b,q);Ke(i.TEXTURE_CUBE_MAP,b);let Ye;if(b.isDepthTexture){if(de=x(b.format===Qn,b.type),Je)if(ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,q.width,q.height);else for(let ve=0;ve<6;ve++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,de,q.width,q.height,0,pe,ae,null)}else if(ue){ke&&Je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,de,q.width,q.height);for(let ve=0;ve<6;ve++){Ye=j[ve].mipmaps;for(let ut=0;ut<Ye.length;ut++){let Nt=Ye[ut];b.format!==En?pe!==null?ke?se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,0,0,Nt.width,Nt.height,pe,Nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,de,Nt.width,Nt.height,0,Nt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,0,0,Nt.width,Nt.height,pe,ae,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut,de,Nt.width,Nt.height,0,pe,ae,Nt.data)}}}else{if(Ye=b.mipmaps,ke&&Je){Ye.length>0&&De++;let ve=Ge(j[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,de,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(I){ke?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,j[ve].width,j[ve].height,pe,ae,j[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,de,j[ve].width,j[ve].height,0,pe,ae,j[ve].data);for(let ut=0;ut<Ye.length;ut++){let ii=Ye[ut].image[ve].image;ke?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,0,0,ii.width,ii.height,pe,ae,ii.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,de,ii.width,ii.height,0,pe,ae,ii.data)}}else{ke?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,pe,ae,j[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,de,pe,ae,j[ve]);for(let ut=0;ut<Ye.length;ut++){let Nt=Ye[ut];ke?se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,0,0,pe,ae,Nt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ut+1,de,pe,ae,Nt.image[ve])}}}T(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ce.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function be(E,b,z,ie,Q,ce){let ge=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=A(z.internalFormat,ge,Z,z.normalized,z.colorSpace),ue=n.get(b),I=n.get(z);if(I.__renderTarget=b,!ue.__hasExternalTextures){let j=Math.max(1,b.width>>ce),q=Math.max(1,b.height>>ce);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ce,J,j,q,b.depth,0,ge,Z,null):t.texImage2D(Q,ce,J,j,q,0,ge,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Q,I.__webglTexture,0,mt(b)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,Q,I.__webglTexture,ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(E,b,z){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let ie=b.depthTexture,Q=ie&&ie.isDepthTexture?ie.type:null,ce=x(b.stencilBuffer,Q),ge=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(b),ce,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(b),ce,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ce,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,E)}else{let ie=b.textures;for(let Q=0;Q<ie.length;Q++){let ce=ie[Q],ge=r.convert(ce.format,ce.colorSpace),Z=r.convert(ce.type),J=A(ce.internalFormat,ge,Z,ce.normalized,ce.colorSpace);me(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(b),J,b.width,b.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(b),J,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,J,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(E,b,z){let ie=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(b.depthTexture);Q.__renderTarget=b;let ce=ie?b.depthTexture.image[0]:b.depthTexture.image;(!Q.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),ie?ye(b.depthTexture,0):_e(b.depthTexture,0);let ge=Q.__webglTexture,Z=mt(b),J=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ue=b.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Zn)me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,J,ge,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ue,J,ge,0);else if(b.depthTexture.format===Qn)me(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,J,ge,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ue,J,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function tt(E){let b=n.get(E),z=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ie=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",Q)};ie.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=ie}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(z)for(let ie=0;ie<6;ie++)Le(b.__webglFramebuffer[ie],E,ie);else E.texture.mipmaps.length>0?Le(b.__webglFramebuffer[0],E,0):Le(b.__webglFramebuffer,E,0);else if(z){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=i.createRenderbuffer(),qe(b.__webglDepthbuffer[ie],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ce)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),qe(b.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(E,b,z){let ie=n.get(E);b!==void 0&&be(ie.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&tt(E)}function ct(E){let b=E.texture,z=n.get(E),ie=n.get(b);E.addEventListener("dispose",O),U(E);let Q=E.textures,ce=E.isWebGLCubeRenderTarget===!0,ge=Q.length>1;if(ge||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=b.version,a.memory.textures++),ce){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<b.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=i.createFramebuffer()}else z.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(b.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<b.mipmaps.length;Z++)z.__webglFramebuffer[Z]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ge)for(let Z=0,J=Q.length;Z<J;Z++){let ue=n.get(Q[Z]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&me(E)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];z.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let ue=r.convert(J.format,J.colorSpace),I=r.convert(J.type),j=A(J.internalFormat,ue,I,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),q=mt(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,j,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),qe(z.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ce){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,b);for(let Z=0;Z<6;Z++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)be(z.__webglFramebuffer[Z][J],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else be(z.__webglFramebuffer[Z],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);T(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let Z=0,J=Q.length;Z<J;Z++){let ue=Q[Z],I=n.get(ue),j=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,I.__webglTexture),Ke(j,ue),be(z.__webglFramebuffer,E,ue,i.COLOR_ATTACHMENT0+Z,j,0),T(ue)&&M(j)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Z=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,ie.__webglTexture),Ke(Z,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)be(z.__webglFramebuffer[J],E,b,i.COLOR_ATTACHMENT0,Z,J);else be(z.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,Z,0);T(b)?M(Z):b.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&tt(E)}function N(E){let b=E.textures;for(let z=0,ie=b.length;z<ie;z++){let Q=b[z];if(T(Q)&&Q.mipmapsAutoUpdate===!0){let ce=C(E),ge=n.get(Q).__webglTexture;t.bindTexture(ce,ge),M(ce),t.unbindTexture()}}}let Et=[];function Qe(E){if(E.samples>0){if(me(E)===!1){let b=E.textures,z=E.width,ie=E.height,Q=i.COLOR_BUFFER_BIT,ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(E),Z=b.length>1;if(Z)for(let ue=0;ue<b.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ue=0;ue<b.length;ue++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let I=n.get(b[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,z,ie,0,0,z,ie,Q,i.NEAREST),l===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+ue),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Et.push(ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ue=0;ue<b.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ge.__webglColorRenderbuffer[ue]);let I=n.get(b[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function mt(E){return Math.min(s.maxSamples,E.samples)}function me(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(E){let b=a.render.frame;d.get(E)!==b&&(d.set(E,b),E.update())}function Oe(E,b){let z=E.colorSpace,ie=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||z!==ur&&z!==ei&&(at.getTransfer(z)===ht?(ie!==En||Q!==rn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",z)),b}function Ge(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Fe,this.resetTextureUnits=K,this.getTextureUnits=te,this.setTextureUnits=Ee,this.setTexture2D=_e,this.setTexture2DArray=Ae,this.setTexture3D=Ne,this.setTextureCube=ye,this.rebindTextures=it,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=me,this.dispose=F}function Kb(i,e){function t(n,s=ei){let r,a=at.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===Eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===Ns)return i.UNSIGNED_SHORT;if(n===To)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===En)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Vc)return i.RED;if(n===Co)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===Ro)return i.RG_INTEGER;if(n===Io)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Lo||n===ko||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Uo||n===Oo||n===Fo||n===Bo||n===Jr||n===zo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Uo)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fo)return r.COMPRESSED_R11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Jr)return r.COMPRESSED_RG11_EAC;if(n===zo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ho||n===Go||n===Vo||n===Wo||n===$o||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===jo||n===Ko||n===Qo||n===el)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Go)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===el)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tl||n===nl||n===il)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tl)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sl||n===rl||n===jr||n===al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nn({vertexShader:Qb,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cd=class extends Pn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new ld,f={},y=t.getContextAttributes(),T=null,M=null,C=[],A=[],x=new re,w=null,U=null,R=new Gt;R.viewport=new vt;let D=new Gt;D.viewport=new vt;let O=[R,D],X=new vo,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let _e=C[Y];return _e===void 0&&(_e=new vs,C[Y]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(Y){let _e=C[Y];return _e===void 0&&(_e=new vs,C[Y]=_e),_e.getGripSpace()},this.getHand=function(Y){let _e=C[Y];return _e===void 0&&(_e=new vs,C[Y]=_e),_e.getHandSpace()};function V(Y){let _e=A.indexOf(Y.inputSource);if(_e===-1)return;let Ae=C[_e];Ae!==void 0&&(Ae.update(Y.inputSource,Y.frame,c||a),Ae.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ne);for(let Y=0;Y<C.length;Y++){let _e=A[Y];_e!==null&&(A[Y]=null,C[Y].disconnect(_e))}P=null,F=null,m.reset();for(let Y in f)delete f[Y];if(e.setRenderTarget(T),p=null,h=null,u=null,s=null,M=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),U!==null){let Y=U.camera;Y.fov=U.fov,Y.zoom=U.zoom,Y.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Ne=null,ye=null;y.depth&&(ye=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=y.stencil?Qn:Zn,Ne=y.stencil?qi:Mn);let Ue={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(Ue),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new dn(h.textureWidth,h.textureHeight,{format:En,type:rn,depthTexture:new jn(h.textureWidth,h.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new dn(p.framebufferWidth,p.framebufferHeight,{format:En,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(Y){for(let _e=0;_e<Y.removed.length;_e++){let Ae=Y.removed[_e],Ne=A.indexOf(Ae);Ne>=0&&(A[Ne]=null,C[Ne].disconnect(Ae))}for(let _e=0;_e<Y.added.length;_e++){let Ae=Y.added[_e],Ne=A.indexOf(Ae);if(Ne===-1){for(let Ue=0;Ue<C.length;Ue++)if(Ue>=A.length){A.push(Ae),Ne=Ue;break}else if(A[Ue]===null){A[Ue]=Ae,Ne=Ue;break}if(Ne===-1)break}let ye=C[Ne];ye&&ye.connect(Ae)}}function $(Y,_e){_e===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(_e.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let _e=Y.near,Ae=Y.far;m.texture!==null&&(m.depthNear>0&&(_e=m.depthNear),m.depthFar>0&&(Ae=m.depthFar)),X.near=D.near=R.near=_e,X.far=D.far=R.far=Ae,(P!==X.near||F!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),P=X.near,F=X.far),X.layers.mask=Y.layers.mask|6,R.layers.mask=X.layers.mask&-5,D.layers.mask=X.layers.mask&-3;let Ne=Y.parent,ye=X.cameras;$(X,Ne);for(let Ue=0;Ue<ye.length;Ue++)$(ye[Ue],Ne);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),U===null&&Y.isPerspectiveCamera&&(U={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,X,Ne)};function K(Y,_e,Ae){Ae===null?Y.matrix.copy(_e.matrixWorld):(Y.matrix.copy(Ae.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(_e.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(_e.projectionMatrix),Y.projectionMatrixInverse.copy(_e.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=gr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function(Y){return f[Y]};let te=null;function Ee(Y,_e){if(d=_e.getViewerPose(c||a),g=_e,d!==null){let Ae=d.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Ne=!1;Ae.length!==X.cameras.length&&(X.cameras.length=0,Ne=!0);for(let Be=0;Be<Ae.length;Be++){let Ke=Ae[Be],et=null;if(p!==null)et=p.getViewport(Ke);else{let he=u.getViewSubImage(h,Ke);et=he.viewport,Be===0&&(e.setRenderTargetTextures(M,he.colorTexture,he.depthStencilTexture),e.setRenderTarget(M))}let ee=O[Be];ee===void 0&&(ee=new Gt,ee.layers.enable(Be),ee.viewport=new vt,O[Be]=ee),ee.matrix.fromArray(Ke.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ke.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(et.x,et.y,et.width,et.height),Be===0&&(X.matrix.copy(ee.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Ne===!0&&X.cameras.push(ee)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Be=u.getDepthInformation(Ae[0]);Be&&Be.isValid&&Be.texture&&m.init(Be,s.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Be=0;Be<Ae.length;Be++){let Ke=Ae[Be].camera;if(Ke){let et=f[Ke];et||(et=new Cr,f[Ke]=et);let ee=u.getCameraImage(Ke);et.sourceTexture=ee}}}}for(let Ae=0;Ae<C.length;Ae++){let Ne=A[Ae],ye=C[Ae];Ne!==null&&ye!==void 0&&ye.update(Ne,_e,c||a)}te&&te(Y,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),g=null}let Fe=new zu;Fe.setAnimationLoop(Ee),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}},t1=new ft,Ju=new We;Ju.set(-1,0,0,0,1,0,0,0,1);function n1(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Jc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,y,T,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(m,f):f.isMeshLambertMaterial?(r(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,M)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,y,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===nn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===nn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),T=y.envMap,M=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ju),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===nn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i1(i,e,t,n){let s={},r={};function a(y,T){let M=T.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,T){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let C=T.program;n.updateUBOMapping(y,C);let A=e.render.frame;r[y.id]!==A&&(c(y),r[y.id]=A)}function l(y){let T=i.createBuffer(),M=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(y){let T=s[y.id],M=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let A=0,x=M.length;A<x;A++){let w=M[A];if(Array.isArray(w))for(let U=0,R=w.length;U<R;U++)d(w[U],A,U,C);else d(w,A,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,T,M,C){if(h(y,T,M,C)===!0){let A=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let U=0;U<x.length;U++){let R=x[U],D=_(R,!0);u(R,y.__data,w),w+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function u(y,T,M){typeof y=="number"||typeof y=="boolean"?T[M]=y:y.isMatrix3?(T[M]=y.elements[0],T[M+1]=y.elements[1],T[M+2]=y.elements[2],T[M+3]=0,T[M+4]=y.elements[3],T[M+5]=y.elements[4],T[M+6]=y.elements[5],T[M+7]=0,T[M+8]=y.elements[6],T[M+9]=y.elements[7],T[M+10]=y.elements[8],T[M+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-M),M):y.toArray(T,M)}function h(y,T,M,C){let A=y.value,x=T+"_"+M;if(Array.isArray(A)){C[x]===void 0&&(C[x]=[]);let w=C[x],U=!1;for(let R=0;R<A.length;R++)p(A[R],w,R)===!0&&(U=!0);return U}return p(A,C,x)}function p(y,T,M){if(T[M]===void 0)return typeof y=="number"||typeof y=="boolean"?T[M]=y:ArrayBuffer.isView(y)?T[M]=y.slice():T[M]=y.clone(),!0;{let C=T[M];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return T[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function g(y){let T=y.uniforms,M=0,C=16;for(let x=0,w=T.length;x<w;x++){let U=Array.isArray(T[x])?T[x]:[T[x]];for(let R=0,D=U.length;R<D;R++){let O=U[R],X=Array.isArray(O.value)?O.value:[O.value],P=Array.isArray(T[x])||Array.isArray(O.value),F=M;for(let H=0,ne=X.length;H<ne;H++){let $=X[H],K=_($,P),te=M%C,Ee=te%K.boundary,Fe=te+Ee;M+=Ee,Fe!==0&&C-Fe<K.storage&&(M+=C-Fe),H===0&&(F=M),M+=K.storage}let V=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new V((M-F)/Float32Array.BYTES_PER_ELEMENT),O.__offset=F}}let A=M%C;return A>0&&(M+=C-A),y.__size=M,y.__cache={},this}function _(y,T){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):He("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let T=y.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function f(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var s1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fn=null;function r1(){return Fn===null&&(Fn=new Ka(s1,16,16,_i,Tn),Fn.name="DFG_LUT",Fn.minFilter=en,Fn.magFilter=en,Fn.wrapS=In,Fn.wrapT=In,Fn.generateMipmaps=!1,Fn.needsUpdate=!0),Fn}var ul=class{constructor(e={}){let{canvas:t=iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=p,m=new Set([Io,Ro,Co]),f=new Set([rn,Mn,Ns,qi,Eo,Ao]),y=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},C=null,A=null,x=[],w=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,X=null,P=null,F=null;this._outputColorSpace=qt;let V=0,H=0,ne=null,$=-1,K=null,te=new vt,Ee=new vt,Fe=null,Y=new Xe(0),_e=0,Ae=t.width,Ne=t.height,ye=1,Ue=null,_t=null,Be=new vt(0,0,Ae,Ne),Ke=new vt(0,0,Ae,Ne),et=!1,ee=new hi,he=new Qa,le=!1,we=!1,be=new ft,qe=new L,Le=new vt,tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ct(){return ne===null?ye:1}let N=n;function Et(S,k){return t.getContext(S,k)}let Qe,mt,me,wt,Oe,Ge,E,b,z,ie,Q,ce,ge,Z,J,ue,I,j,q,pe,ae,de,ke;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),N===null){let k="webgl2";if(N=Et(k,S),N===null)throw Et(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(S){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),ze("WebGLRenderer: "+S.message),S}function Je(){Qe=new gx(N),Qe.init(),ae=new Kb(N,Qe),mt=new rx(N,Qe,e,ae),me=new Jb(N,Qe),mt.reversedDepthBuffer&&h&&me.buffers.depth.setReversed(!0),X=N.createFramebuffer(),P=N.createFramebuffer(),F=N.createFramebuffer(),wt=new _x(N),Oe=new Ub,Ge=new jb(N,Qe,me,Oe,mt,ae,wt),E=new mx(R),b=new vm(N),de=new ix(N,b),z=new xx(N,b,wt,de),ie=new vx(N,z,b,de,wt),j=new yx(N,mt,Ge),J=new ax(Oe),Q=new Nb(R,E,Qe,mt,de,J),ce=new n1(R,Oe),ge=new Fb,Z=new Wb(Qe),I=new nx(R,E,me,ie,g,l),ue=new Zb(R,ie,mt),ke=new i1(N,wt,mt,me),q=new sx(N,Qe,wt),pe=new bx(N,Qe,wt),wt.programs=Q.programs,R.capabilities=mt,R.extensions=Qe,R.properties=Oe,R.renderLists=ge,R.shadowMap=ue,R.state=me,R.info=wt}_!==rn&&(U=new Mx(_,t.width,t.height,o,s,r));let se=new cd(R,N);this.xr=se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=Qe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Qe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(S){S!==void 0&&(ye=S,this.setSize(Ae,Ne,!1))},this.getSize=function(S){return S.set(Ae,Ne)},this.setSize=function(S,k,W=!0){if(se.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=S,Ne=k,t.width=Math.floor(S*ye),t.height=Math.floor(k*ye),W===!0&&(t.style.width=S+"px",t.style.height=k+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(Ae*ye,Ne*ye).floor()},this.setDrawingBufferSize=function(S,k,W){Ae=S,Ne=k,ye=W,t.width=Math.floor(S*W),t.height=Math.floor(k*W),this.setViewport(0,0,S,k)},this.setEffects=function(S){if(_===rn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let k=0;k<S.length;k++)if(S[k].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(te)},this.getViewport=function(S){return S.copy(Be)},this.setViewport=function(S,k,W,B){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,k,W,B),me.viewport(te.copy(Be).multiplyScalar(ct()).round())},this.getScissor=function(S){return S.copy(Ke)},this.setScissor=function(S,k,W,B){S.isVector4?Ke.set(S.x,S.y,S.z,S.w):Ke.set(S,k,W,B),me.scissor(Ee.copy(Ke).multiplyScalar(ct()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(S){me.setScissorTest(et=S)},this.setOpaqueSort=function(S){Ue=S},this.setTransparentSort=function(S){_t=S},this.getClearColor=function(S){return S.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(S=!0,k=!0,W=!0){let B=0;if(S){let G=!1;if(ne!==null){let xe=ne.texture.format;G=m.has(xe)}if(G){let xe=ne.texture.type,Ce=f.has(xe),fe=I.getClearColor(),Me=I.getClearAlpha(),Pe=fe.r,$e=fe.g,st=fe.b;Ce?(y[0]=Pe,y[1]=$e,y[2]=st,y[3]=Me,N.clearBufferuiv(N.COLOR,0,y)):(T[0]=Pe,T[1]=$e,T[2]=st,T[3]=Me,N.clearBufferiv(N.COLOR,0,T))}else B|=N.COLOR_BUFFER_BIT}k&&(B|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),O=S},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),I.dispose(),ge.dispose(),Z.dispose(),Ge.dispose(),Oe.dispose(),E.dispose(),ie.dispose(),z.dispose(),de.dispose(),ke.dispose(),Q.dispose(),se.dispose(),se.removeEventListener("sessionstart",kd),se.removeEventListener("sessionend",Dd),Ai.stop()};function De(S){S.preventDefault(),mr("WebGLRenderer: Context Lost."),D=!0}function Ye(){mr("WebGLRenderer: Context Restored."),D=!1;let S=wt.autoReset,k=ue.enabled,W=ue.autoUpdate,B=ue.needsUpdate,G=ue.type;Je(),wt.autoReset=S,ue.enabled=k,ue.autoUpdate=W,ue.needsUpdate=B,ue.type=G}function ve(S){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ut(S){let k=S.target;k.removeEventListener("dispose",ut),Nt(k)}function Nt(S){ii(S),Oe.remove(S)}function ii(S){let k=Oe.get(S).programs;k!==void 0&&(k.forEach(function(W){Q.releaseProgram(W)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,W,B,G,xe){k===null&&(k=tt);let Ce=G.isMesh&&G.matrixWorld.determinantAffine()<0,fe=df(S,k,W,B,G);me.setMaterial(B,Ce);let Me=W.index,Pe=1;if(B.wireframe===!0){if(Me=z.getWireframeAttribute(W),Me===void 0)return;Pe=2}let $e=W.drawRange,st=W.attributes.position,Re=$e.start*Pe,rt=($e.start+$e.count)*Pe;xe!==null&&(Re=Math.max(Re,xe.start*Pe),rt=Math.min(rt,(xe.start+xe.count)*Pe)),Me!==null?(Re=Math.max(Re,0),rt=Math.min(rt,Me.count)):st!=null&&(Re=Math.max(Re,0),rt=Math.min(rt,st.count));let At=rt-Re;if(At<0||At===1/0)return;de.setup(G,B,fe,W,Me);let bt,gt=q;if(Me!==null&&(bt=b.get(Me),gt=pe,gt.setIndex(bt)),G.isMesh)B.wireframe===!0?(me.setLineWidth(B.wireframeLinewidth*ct()),gt.setMode(N.LINES)):gt.setMode(N.TRIANGLES);else if(G.isLine){let Vt=B.linewidth;Vt===void 0&&(Vt=1),me.setLineWidth(Vt*ct()),G.isLineSegments?gt.setMode(N.LINES):G.isLineLoop?gt.setMode(N.LINE_LOOP):gt.setMode(N.LINE_STRIP)}else G.isPoints?gt.setMode(N.POINTS):G.isSprite&&gt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(Qe.get("WEBGL_multi_draw"))gt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Vt=G._multiDrawStarts,Ie=G._multiDrawCounts,jt=G._multiDrawCount,dt=Me?b.get(Me).bytesPerElement:1,Ci=Oe.get(B).currentProgram.getUniforms();for(let Wt=0;Wt<jt;Wt++)Ci.setValue(N,"_gl_DrawID",Wt),gt.render(Vt[Wt]/dt,Ie[Wt])}else if(G.isInstancedMesh)gt.renderInstances(Re,At,G.count);else if(W.isInstancedBufferGeometry){let Vt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ie=Math.min(W.instanceCount,Vt);gt.renderInstances(Re,At,Ie)}else gt.render(Re,At)};function Ld(S,k,W,B){O!==null&&S.isNodeMaterial&&O.setObject(B,S),le===!0&&J.setState(S,W,!1),S.transparent===!0&&S.side===Un&&S.forceSinglePass===!1?(S.side=nn,S.needsUpdate=!0,Qs(S,k,B),S.side=bi,S.needsUpdate=!0,Qs(S,k,B),S.side=Un):Qs(S,k,B)}this.compile=function(S,k,W=null){W===null&&(W=S),O!==null&&O.renderStart(S,k,W),A=Z.get(W),A.init(k),w.push(A),W.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),O!==null&&O.updateLights(A.state.lightsArray),we=this.localClippingEnabled,le=J.init(this.clippingPlanes,we),le===!0&&J.setGlobalState(this.clippingPlanes,k),O!==null&&ue.render(A.state.shadowsArray,W,k);let B=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xe=G.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let fe=xe[Ce];Ld(fe,W,k,G),B.add(fe)}else Ld(xe,W,k,G),B.add(xe)}),A=w.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(S,k,W=null){let B=this.compile(S,k,W);return new Promise(G=>{function xe(){if(B.forEach(function(Ce){let Me=Oe.get(Ce).currentProgram;(Me===void 0||Me.isReady())&&B.delete(Ce)}),B.size===0){G(S);return}setTimeout(xe,10)}Qe.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Nl=null;function lf(S){Nl&&Nl(S)}function kd(){Ai.stop()}function Dd(){Ai.start()}let Ai=new zu;Ai.setAnimationLoop(lf),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(S){Nl=S,se.setAnimationLoop(S),S===null?Ai.stop():Ai.start()},se.addEventListener("sessionstart",kd),se.addEventListener("sessionend",Dd),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(S,k);let W=se.enabled===!0&&se.isPresenting===!0,B=U!==null&&(ne===null||W)&&U.begin(R,ne);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(k),k=se.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,k,ne),A=Z.get(S,w.length),A.init(k),A.state.textureUnits=Ge.getTextureUnits(),w.push(A),be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?he.setFromArrayCamera(k):ee.setFromProjectionMatrix(be,mn,k.reversedDepth),we=this.localClippingEnabled,le=J.init(this.clippingPlanes,we),C=ge.get(S,x.length),C.init(),x.push(C),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let Ce=R.xr.getDepthSensingMesh();Ce!==null&&Ul(Ce,k,-1/0,R.sortObjects)}Ul(S,k,0,R.sortObjects),C.finish(),O!==null&&O.updateLights(A.state.lightsArray),R.sortObjects===!0&&C.sort(Ue,_t),it=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,it&&I.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),le===!0&&J.beginShadows();let G=A.state.shadowsArray;if(ue.render(G,S,k),le===!0&&J.endShadows(),(B&&U.hasRenderPass())===!1){let Ce=C.opaque,fe=C.transmissive;if(A.setupLights(),k.isArrayCamera){let Me=k.cameras;if(fe.length>0)for(let Pe=0,$e=Me.length;Pe<$e;Pe++){let st=Me[Pe];Ud(Ce,fe,S,st)}it&&I.render(S);for(let Pe=0,$e=Me.length;Pe<$e;Pe++){let st=Me[Pe];Nd(C,S,st,st.viewport)}}else fe.length>0&&Ud(Ce,fe,S,k),it&&I.render(S),Nd(C,S,k)}ne!==null&&H===0&&(Ge.updateMultisampleRenderTarget(ne),Ge.updateRenderTargetMipmap(ne)),B&&U.end(R),S.isScene===!0&&S.onAfterRender(R,S,k),de.resetDefaultState(),$=-1,K=null,w.pop(),w.length>0?(A=w[w.length-1],Ge.setTextureUnits(A.state.textureUnits),le===!0&&J.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,O!==null&&O.renderEnd()};function Ul(S,k,W,B){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Ce=k.isArrayCamera?he:ee;if(!S.frustumCulled||S.intersectsFrustum(Ce)){B&&Le.setFromMatrixPosition(S.matrixWorld).applyMatrix4(be);let fe=ie.update(S),Me=S.material;Me.visible&&C.push(S,fe,Me,W,Le.z,null,k)}}else if(S.isMesh||S.isLine||S.isPoints){let Ce=k.isArrayCamera?he:ee;if(!S.frustumCulled||S.intersectsFrustum(Ce)){let fe=ie.update(S),Me=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Le.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Le.copy(fe.boundingSphere.center)),Le.applyMatrix4(S.matrixWorld).applyMatrix4(be)),Array.isArray(Me)){let Pe=fe.groups;for(let $e=0,st=Pe.length;$e<st;$e++){let Re=Pe[$e],rt=Me[Re.materialIndex];rt&&rt.visible&&C.push(S,fe,rt,W,Le.z,Re,k)}}else Me.visible&&C.push(S,fe,Me,W,Le.z,null,k)}}}let xe=S.children;for(let Ce=0,fe=xe.length;Ce<fe;Ce++)Ul(xe[Ce],k,W,B)}function Nd(S,k,W,B){let{opaque:G,transmissive:xe,transparent:Ce}=S;A.setupLightsView(W),le===!0&&J.setGlobalState(R.clippingPlanes,W),B&&me.viewport(te.copy(B)),G.length>0&&oa(G,k,W),xe.length>0&&oa(xe,k,W),Ce.length>0&&oa(Ce,k,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ud(S,k,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){let Re=Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new dn(1,1,{generateMipmaps:!0,type:Re?Tn:rn,minFilter:Kn,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let xe=A.state.transmissionRenderTarget[B.id],Ce=B.viewport||te;xe.setSize(Ce.z*R.transmissionResolutionScale,Ce.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),Me=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(xe),R.getClearColor(Y),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),it&&I.render(W);let $e=R.toneMapping;R.toneMapping=On;let st=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),le===!0&&J.setGlobalState(R.clippingPlanes,B),oa(S,W,B),Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let rt=0,At=k.length;rt<At;rt++){let bt=k[rt],{object:gt,geometry:Vt,material:Ie,group:jt}=bt;if(Ie.side===Un&&gt.layers.test(B.layers)){let dt=Ie.side;Ie.side=nn,Ie.needsUpdate=!0,Od(gt,W,B,Vt,Ie,jt),Ie.side=dt,Ie.needsUpdate=!0,Re=!0}}Re===!0&&(Ge.updateMultisampleRenderTarget(xe),Ge.updateRenderTargetMipmap(xe))}R.setRenderTarget(fe,Me,Pe),R.setClearColor(Y,_e),st!==void 0&&(B.viewport=st),R.toneMapping=$e}function oa(S,k,W){let B=k.isScene===!0?k.overrideMaterial:null;for(let G=0,xe=S.length;G<xe;G++){let Ce=S[G],{object:fe,geometry:Me,group:Pe}=Ce,$e=Ce.material;$e.allowOverride===!0&&B!==null&&($e=B),fe.layers.test(W.layers)&&Od(fe,k,W,Me,$e,Pe)}}function Od(S,k,W,B,G,xe){O!==null&&G.isNodeMaterial&&O.setObject(S,G),S.onBeforeRender(R,k,W,B,G,xe),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(R,k,W,B,S,xe),G.transparent===!0&&G.side===Un&&G.forceSinglePass===!1?(G.side=nn,G.needsUpdate=!0,R.renderBufferDirect(W,k,B,G,S,xe),G.side=bi,G.needsUpdate=!0,R.renderBufferDirect(W,k,B,G,S,xe),G.side=Un):R.renderBufferDirect(W,k,B,G,S,xe),S.onAfterRender(R,k,W,B,G,xe)}function Fd(S){let k=0;for(let W of S)W.texture!==null&&k++;return k}function Qs(S,k,W){k.isScene!==!0&&(k=tt);let B=Oe.get(S),G=A.state.lights,xe=A.state.shadowsArray,Ce=G.state.version,fe=Q.getParameters(S,G.state,xe,k,W,A.state.lightProbeGridArray),Me=Q.getProgramCacheKey(fe),Pe=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?k.environment:null,B.fog=k.fog;let $e=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=E.get(S.envMap||B.environment,$e),B.envMapRotation=B.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Pe===void 0&&(S.addEventListener("dispose",ut),Pe=new Map,B.programs=Pe,B.programVariants=new Map);let st=Pe.get(Me);if(st!==void 0){if(B.currentProgram===st&&B.lightsStateVersion===Ce)return zd(S,fe),st}else fe.uniforms=Q.getUniforms(S),O!==null&&S.isNodeMaterial&&O.build(S,W,fe),S.onBeforeCompile(fe,R),st=Q.acquireProgram(fe,Me),Pe.set(Me,st),B.uniforms=fe.uniforms;let Re=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=J.uniform),zd(S,fe),B.needsLights=uf(S),B.lightsStateVersion=Ce,B.needsLights&&(Re.ambientLightColor.value=G.state.ambient,Re.lightProbe.value=G.state.probe,Re.sunLights.value=G.state.sun,Re.sunLightShadows.value=G.state.sunShadow,Re.directionalLights.value=G.state.directional,Re.directionalLightShadows.value=G.state.directionalShadow,Re.spotLights.value=G.state.spot,Re.spotLightShadows.value=G.state.spotShadow,Re.rectAreaLights.value=G.state.rectArea,Re.ltc_1.value=G.state.rectAreaLTC1,Re.ltc_2.value=G.state.rectAreaLTC2,Re.pointLights.value=G.state.point,Re.pointLightShadows.value=G.state.pointShadow,Re.hemisphereLights.value=G.state.hemi,Re.sunShadowMatrix.value=G.state.sunShadowMatrix,Re.sunShadowCascade.value=G.state.sunShadowCascade,Re.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Re.spotLightMatrix.value=G.state.spotLightMatrix,Re.spotLightMap.value=G.state.spotLightMap,Re.pointShadowMatrix.value=G.state.pointShadowMatrix),B.numLightProbeGrids=Fd(A.state.lightProbeGridArray),B.currentProgram=st,B.uniformsList=null,st}function cf(S,k,W,B,G){let xe=Oe.get(S),Ce=xe.currentProgram.id+","+B+","+G,fe=xe.programVariants.get(Ce);return fe===void 0?(fe=Qs(S,k,W),xe.programVariants.set(Ce,fe)):(xe.currentProgram=fe,xe.uniformsList=null,xe.outputColorSpace=B,xe.toneMapping=G),fe}function Bd(S){if(S.uniformsList===null){let k=S.currentProgram.getUniforms();S.uniformsList=Us.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function zd(S,k){let W=Oe.get(S);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function df(S,k,W,B,G){k.isScene!==!0&&(k=tt),Ge.resetTextureUnits();let xe=k.fog,Ce=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?k.environment:null,fe=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:at.workingColorSpace,Me=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Pe=E.get(B.envMap||Ce,Me),$e=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,st=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Re=!!W.morphAttributes.position,rt=!!W.morphAttributes.normal,At=!!W.morphAttributes.color,bt=On;B.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(bt=R.toneMapping);let gt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Vt=gt!==void 0?gt.length:0,Ie=Oe.get(B),jt=A.state.lights;if(le===!0&&(we===!0||S!==K)){let St=S===K&&B.id===$;J.setState(B,S,St)}let dt=!1,Ci=!1;B.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==jt.state.version||G.isBatchedMesh&&Ie.batching===!1||!G.isBatchedMesh&&Ie.batching===!0||G.isBatchedMesh&&Ie.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Ie.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Ie.instancing===!1||!G.isInstancedMesh&&Ie.instancing===!0||G.isSkinnedMesh&&Ie.skinning===!1||!G.isSkinnedMesh&&Ie.skinning===!0||G.isInstancedMesh&&Ie.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ie.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ie.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ie.instancingMorph===!1&&G.morphTexture!==null||Ie.envMap!==Pe||B.fog===!0&&Ie.fog!==xe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==J.numPlanes||Ie.numIntersection!==J.numIntersection)||Ie.vertexAlphas!==$e||Ie.vertexTangents!==st||Ie.morphTargets!==Re||Ie.morphNormals!==rt||Ie.morphColors!==At||Ie.morphTargetsCount!==Vt||Ie.numLightProbeGrids!==Fd(A.state.lightProbeGridArray)?dt=!0:(Ie.outputColorSpace!==fe||Ie.toneMapping!==bt)&&(Ci=!0):(dt=!0,Ie.__version=B.version);let Wt=Ie.currentProgram;(dt===!0||Ci===!0)&&(Wt=Ci===!0?cf(B,k,G,fe,bt):Qs(B,k,G),O&&B.isNodeMaterial&&O.onUpdateProgram(B,Wt,Ie));let la=!1,si=!1,Ri=!1,lt=Wt.getUniforms(),Ht=Ie.uniforms;if(me.useProgram(Wt.program)&&(la=!0,si=!0,Ri=!0),B.id!==$&&($=B.id,si=!0),la||K!==S){me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),lt.setValue(N,"projectionMatrix",S.projectionMatrix),lt.setValue(N,"viewMatrix",S.matrixWorldInverse);let Ut=lt.map.cameraPosition;Ut!==void 0&&Ut.setValue(N,qe.setFromMatrixPosition(S.matrixWorld)),mt.logarithmicDepthBuffer&&lt.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&lt.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,si=!0,Ri=!0)}if(Ie.needsLights&&(jt.state.sunShadowMap.length>0&&lt.setValue(N,"sunShadowMap",jt.state.sunShadowMap,Ge),jt.state.directionalShadowMap.length>0&&lt.setValue(N,"directionalShadowMap",jt.state.directionalShadowMap,Ge),jt.state.spotShadowMap.length>0&&lt.setValue(N,"spotShadowMap",jt.state.spotShadowMap,Ge),jt.state.pointShadowMap.length>0&&lt.setValue(N,"pointShadowMap",jt.state.pointShadowMap,Ge)),G.isSkinnedMesh){lt.setOptional(N,G,"bindMatrix"),lt.setOptional(N,G,"bindMatrixInverse");let St=G.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),lt.setValue(N,"boneTexture",St.boneTexture,Ge))}G.isBatchedMesh&&(lt.setOptional(N,G,"batchingTexture"),lt.setValue(N,"batchingTexture",G._matricesTexture,Ge),lt.setOptional(N,G,"batchingIdTexture"),lt.setValue(N,"batchingIdTexture",G._indirectTexture,Ge),lt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&lt.setValue(N,"batchingColorTexture",G._colorsTexture,Ge));let bn=W.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&j.update(G,W,Wt),(si||Ie.receiveShadow!==G.receiveShadow)&&(Ie.receiveShadow=G.receiveShadow,lt.setValue(N,"receiveShadow",G.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&k.environment!==null&&(Ht.envMapIntensity.value=k.environmentIntensity),Ht.dfgLUT!==void 0&&(Ht.dfgLUT.value=r1()),si){if(lt.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&hf(Ht,Ri),xe&&B.fog===!0&&ce.refreshFogUniforms(Ht,xe),ce.refreshMaterialUniforms(Ht,B,ye,Ne,A.state.transmissionRenderTarget[S.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let St=M,Ut=0;for(let Hn of A.state.lightProbeGridArray)Hn.texture!==null&&(St.textures[Ut]=Hn.texture,St.min[Ut]=Hn.boundingBox.min,St.max[Ut]=Hn.boundingBox.max,St.resolution[Ut]=Hn.resolution,Ut++);for(let Hn in St)St[Hn].length=Ut;Ht.probesSH.value=St.textures,Ht.probesMin.value=St.min,Ht.probesMax.value=St.max,Ht.probesResolution.value=St.resolution}Us.upload(N,Bd(Ie),Ht,Ge)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Us.upload(N,Bd(Ie),Ht,Ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&lt.setValue(N,"center",G.center),lt.setValue(N,"modelViewMatrix",G.modelViewMatrix),lt.setValue(N,"normalMatrix",G.normalMatrix),lt.setValue(N,"modelMatrix",G.matrixWorld),B.uniformsGroups!==void 0){let St=B.uniformsGroups;for(let Ut=0,Hn=St.length;Ut<Hn;Ut++){let Gd=St[Ut];ke.update(Gd,Wt),ke.bind(Gd,Wt)}}return Wt}function hf(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.sunLights.needsUpdate=k,S.sunLightShadows.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function uf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(S,k,W){let B=Oe.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Oe.get(S.texture).__webglTexture=k,Oe.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,k){let W=Oe.get(S);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(S,k=0,W=0){ne=S,V=k,H=W;let B=null,G=!1,xe=!1;if(S){let fe=Oe.get(S);if(fe.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(N.FRAMEBUFFER,fe.__webglFramebuffer),te.copy(S.viewport),Ee.copy(S.scissor),Fe=S.scissorTest,me.viewport(te),me.scissor(Ee),me.setScissorTest(Fe),$=-1;return}else if(fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(S);else if(fe.__hasExternalTextures)Ge.rebindTextures(S,Oe.get(S.texture).__webglTexture,Oe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let $e=S.depthTexture;if(fe.__boundDepthTexture!==$e){if($e!==null&&Oe.has($e)&&(S.width!==$e.image.width||S.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(xe=!0);let Pe=Oe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Pe[k])?B=Pe[k][W]:B=Pe[k],G=!0):S.samples>0&&Ge.useMultisampledRTT(S)===!1?B=Oe.get(S).__webglMultisampledFramebuffer:Array.isArray(Pe)?B=Pe[W]:B=Pe,te.copy(S.viewport),Ee.copy(S.scissor),Fe=S.scissorTest}else te.copy(Be).multiplyScalar(ye).floor(),Ee.copy(Ke).multiplyScalar(ye).floor(),Fe=et;if(W!==0&&(B=X),me.bindFramebuffer(N.FRAMEBUFFER,B)&&me.drawBuffers(S,B),me.viewport(te),me.scissor(Ee),me.setScissorTest(Fe),G){let fe=Oe.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,W)}else if(xe){let fe=k;for(let Me=0;Me<S.textures.length;Me++){let Pe=Oe.get(S.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,W,fe)}}else if(S!==null&&W!==0){let fe=Oe.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fe.__webglTexture,W)}$=-1};function Hd(S){let k=Oe.get(S);return(k.__readFormat!==S.format||k.__readType!==S.type)&&(k.__readFormat=S.format,k.__readType=S.type,k.__formatReadable=mt.textureFormatReadable(S.format),k.__typeReadable=mt.textureTypeReadable(S.type)),k}this.readRenderTargetPixels=function(S,k,W,B,G,xe,Ce,fe=0){if(!(S&&S.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(Me=Me[Ce],Array.isArray(Me)&&(Me=Me[0])),Me){me.bindFramebuffer(N.FRAMEBUFFER,Me);try{let Pe=S.textures[fe],$e=Pe.format,st=Pe.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let Re=Hd(Pe);if(Re.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-B&&W>=0&&W<=S.height-G&&N.readPixels(k,W,B,G,ae.convert($e),ae.convert(st),xe)}finally{let Pe=ne!==null?Oe.get(ne).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(S,k,W,B,G,xe,Ce,fe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Oe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ce!==void 0&&(Me=Me[Ce],Array.isArray(Me)&&(Me=Me[0])),Me)if(k>=0&&k<=S.width-B&&W>=0&&W<=S.height-G){me.bindFramebuffer(N.FRAMEBUFFER,Me);let Pe=S.textures[fe],$e=Pe.format,st=Pe.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+fe);let Re=Hd(Pe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.bufferData(N.PIXEL_PACK_BUFFER,xe.byteLength,N.STREAM_READ),N.readPixels(k,W,B,G,ae.convert($e),ae.convert(st),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let At=ne!==null?Oe.get(ne).__webglFramebuffer:null;me.bindFramebuffer(N.FRAMEBUFFER,At);let bt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ru(N,bt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,rt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,xe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(rt),N.deleteSync(bt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,k=null,W=0){let B=Math.pow(2,-W),G=Math.floor(S.image.width*B),xe=Math.floor(S.image.height*B),Ce=k!==null?k.x:0,fe=k!==null?k.y:0;Ge.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Ce,fe,G,xe),me.unbindTexture()},this.copyTextureToTexture=function(S,k,W=null,B=null,G=0,xe=0){let Ce,fe,Me,Pe,$e,st,Re,rt,At,bt=S.isCompressedTexture?S.mipmaps[xe]:S.image;if(W!==null)Ce=W.max.x-W.min.x,fe=W.max.y-W.min.y,Me=W.isBox3?W.max.z-W.min.z:1,Pe=W.min.x,$e=W.min.y,st=W.isBox3?W.min.z:0;else{let lt=Math.pow(2,-G);Ce=Math.floor(bt.width*lt),fe=Math.floor(bt.height*lt),S.isDataArrayTexture?Me=bt.depth:S.isData3DTexture?Me=Math.floor(bt.depth*lt):Me=1,Pe=0,$e=0,st=0}B!==null?(Re=B.x,rt=B.y,At=B.z):(Re=0,rt=0,At=0);let gt=ae.convert(k.format),Vt=ae.convert(k.type),Ie;k.isData3DTexture?(Ge.setTexture3D(k,0),Ie=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ge.setTexture2DArray(k,0),Ie=N.TEXTURE_2D_ARRAY):(Ge.setTexture2D(k,0),Ie=N.TEXTURE_2D),me.activeTexture(N.TEXTURE0),me.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),me.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),me.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let jt=me.getParameter(N.UNPACK_ROW_LENGTH),dt=me.getParameter(N.UNPACK_IMAGE_HEIGHT),Ci=me.getParameter(N.UNPACK_SKIP_PIXELS),Wt=me.getParameter(N.UNPACK_SKIP_ROWS),la=me.getParameter(N.UNPACK_SKIP_IMAGES);me.pixelStorei(N.UNPACK_ROW_LENGTH,bt.width),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt.height),me.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),me.pixelStorei(N.UNPACK_SKIP_ROWS,$e),me.pixelStorei(N.UNPACK_SKIP_IMAGES,st);let si=S.isDataArrayTexture||S.isData3DTexture,Ri=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){let lt=Oe.get(S),Ht=Oe.get(k),bn=Oe.get(lt.__renderTarget),St=Oe.get(Ht.__renderTarget);me.bindFramebuffer(N.READ_FRAMEBUFFER,bn.__webglFramebuffer),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Ut=0;Ut<Me;Ut++)si&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(S).__webglTexture,G,st+Ut),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(k).__webglTexture,xe,At+Ut)),N.blitFramebuffer(Pe,$e,Pe+Ce,$e+fe,Re,rt,Re+Ce,rt+fe,N.DEPTH_BUFFER_BIT,N.NEAREST);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Oe.has(S)){let lt=Oe.get(S),Ht=Oe.get(k);me.bindFramebuffer(N.READ_FRAMEBUFFER,P),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let bn=0;bn<Me;bn++)si?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,lt.__webglTexture,G,st+bn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,lt.__webglTexture,G),Ri?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.__webglTexture,xe,At+bn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ht.__webglTexture,xe),G!==0?N.blitFramebuffer(Pe,$e,Pe+Ce,$e+fe,Re,rt,Re+Ce,rt+fe,N.COLOR_BUFFER_BIT,N.NEAREST):Ri?N.copyTexSubImage3D(Ie,xe,Re,rt,At+bn,Pe,$e,Ce,fe):N.copyTexSubImage2D(Ie,xe,Re,rt,Pe,$e,Ce,fe);me.bindFramebuffer(N.READ_FRAMEBUFFER,null),me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ri?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Ie,xe,Re,rt,At,Ce,fe,Me,gt,Vt,bt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ie,xe,Re,rt,At,Ce,fe,Me,gt,bt.data):N.texSubImage3D(Ie,xe,Re,rt,At,Ce,fe,Me,gt,Vt,bt):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,xe,Re,rt,Ce,fe,gt,Vt,bt.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,xe,Re,rt,bt.width,bt.height,gt,bt.data):N.texSubImage2D(N.TEXTURE_2D,xe,Re,rt,Ce,fe,gt,Vt,bt);me.pixelStorei(N.UNPACK_ROW_LENGTH,jt),me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt),me.pixelStorei(N.UNPACK_SKIP_PIXELS,Ci),me.pixelStorei(N.UNPACK_SKIP_ROWS,Wt),me.pixelStorei(N.UNPACK_SKIP_IMAGES,la),xe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&N.generateMipmap(Ie),me.unbindTexture()},this.initRenderTarget=function(S){Oe.get(S).__webglFramebuffer===void 0&&Ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ge.setTextureCube(S,0):S.isData3DTexture?Ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ge.setTexture2DArray(S,0):Ge.setTexture2D(S,0),me.unbindTexture()},this.resetState=function(){V=0,H=0,ne=null,me.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var na=new L;function gn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*a/(a+o),d=1-na.angleTo(i)/l;return Math.sign(na[t])===1?d*c:o/(a+o)+c+c*(1-d)}var ia=class i extends ui{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new L,c=new L,d=new L(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,_=new L,m=.5/a;for(let f=0,y=0;f<u.length;f+=3,y+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[f+0]=d.x*Math.sign(l.x)+c.x*r,u[f+1]=d.y*Math.sign(l.y)+c.y*r,u[f+2]=d.z*Math.sign(l.z)+c.z*r,h[f+0]=c.x,h[f+1]=c.y,h[f+2]=c.z,Math.floor(f/g)){case 0:_.set(1,0,0),p[y+0]=gn(_,c,"z","y",r,n),p[y+1]=1-gn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[y+0]=1-gn(_,c,"z","y",r,n),p[y+1]=1-gn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[y+0]=1-gn(_,c,"x","z",r,e),p[y+1]=gn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[y+0]=1-gn(_,c,"x","z",r,e),p[y+1]=1-gn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[y+0]=1-gn(_,c,"x","y",r,e),p[y+1]=1-gn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[y+0]=gn(_,c,"x","y",r,e),p[y+1]=1-gn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Qu='"Noto Serif TC", "Songti TC", "KaiTi", "DFKai-SB", "PMingLiU", serif',o1=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u4E03","\u516B","\u4E5D"],ep="#1b2d3a",pd="#b2272f",ju="#1c7352",Ku="#224f7f",l1="#b48a42";var dd=new Map,hd=null;function An(i,e,t,n,s,r){let a=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(e+a,t),i.arcTo(e+n,t,e+n,t+s,a),i.arcTo(e+n,t+s,e,t+s,a),i.arcTo(e,t+s,e,t,a),i.arcTo(e,t,e+n,t,a),i.closePath()}function tp(i=192,e=256){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function c1(i,e,t,n=24){i.clearRect(0,0,e,t);let s=i.createLinearGradient(0,0,0,t);s.addColorStop(0,"#fffaf0"),s.addColorStop(.55,"#f7ecd5"),s.addColorStop(1,"#ecdcbe"),An(i,4,4,e-8,t-8,n),i.fillStyle=s,i.fill(),An(i,7,7,e-14,t-14,n-4),i.strokeStyle="rgba(122, 88, 46, 0.32)",i.lineWidth=2,i.stroke(),An(i,15,15,e-30,t-30,n-11),i.strokeStyle="rgba(181, 146, 91, 0.34)",i.lineWidth=1.3,i.stroke(),i.save(),i.globalAlpha=.05;let r=17,a=()=>(r=r*16807%2147483647,(r-1)/2147483646);for(let o=0;o<70;o++)i.fillStyle=o%2?"#7a5a32":"#ffffff",i.beginPath(),i.ellipse(12+a()*(e-24),12+a()*(t-24),1.4,.45,a()*Math.PI,0,Math.PI*2),i.fill();i.restore(),i.fillStyle="rgba(164, 123, 61, 0.55)";for(let[o,l]of[[24,24],[e-24,24],[24,t-24],[e-24,t-24]])i.beginPath(),i.arc(o,l,2.1,0,Math.PI*2),i.fill()}function Bs(i,e,t,n,s,r,a={}){if(i.save(),i.font=`${a.weight||900} ${s}px ${a.font||Qu}`,i.textAlign="center",i.textBaseline="middle",a.shadow!==!1&&(i.shadowColor=a.shadowColor||"rgba(60, 32, 15, 0.25)",i.shadowBlur=a.shadowBlur??3,i.shadowOffsetY=a.shadowOffsetY??2),a.stroke&&(i.lineWidth=a.strokeWidth||4,i.strokeStyle=a.stroke,i.lineJoin="round",i.strokeText(e,t,n)),a.gradient){let o=i.createLinearGradient(0,n-s*.55,0,n+s*.55);o.addColorStop(0,a.gradient[0]),o.addColorStop(1,a.gradient[1]),i.fillStyle=o}else i.fillStyle=r;i.fillText(e,t,n),i.restore()}function d1(i,e){let t=o1[e];Bs(i,t,96,78,86,ep,{gradient:["#233c50","#10202c"],shadowBlur:2.4}),i.strokeStyle="rgba(164, 123, 61, 0.5)",i.lineWidth=1.5,i.beginPath(),i.moveTo(60,123),i.lineTo(132,123),i.stroke(),i.fillStyle=l1,i.beginPath(),i.arc(96,123,3,0,Math.PI*2),i.fill(),Bs(i,"\u842C",96,187,104,pd,{gradient:["#cd3a3d","#9a1c27"],shadowBlur:3,shadowOffsetY:2.5})}function h1(i,e,t,n,s,r){i.save();let a=i.createRadialGradient(e-n*.3,t-n*.35,n*.1,e,t,n);a.addColorStop(0,s.light||s.color),a.addColorStop(1,s.color),i.beginPath(),i.arc(e,t,n,0,Math.PI*2),i.fillStyle=a,i.fill(),i.lineWidth=1.8,i.strokeStyle="rgba(25, 25, 25, 0.28)",i.stroke(),i.beginPath(),i.arc(e,t,n*.7,0,Math.PI*2),i.fillStyle="#f9f0dc",i.fill(),i.lineWidth=1.2,i.strokeStyle="rgba(89, 62, 33, 0.25)",i.stroke(),i.beginPath(),i.arc(e,t,n*.48,0,Math.PI*2),i.fillStyle=r,i.fill(),i.beginPath(),i.arc(e,t,n*.19,0,Math.PI*2),i.fillStyle="#f5deb0",i.fill(),i.beginPath(),i.arc(e-n*.26,t-n*.3,n*.11,0,Math.PI*2),i.fillStyle="rgba(255, 255, 255, 0.7)",i.fill(),i.restore()}var Fs=[{color:"#b52b32",light:"#e05a59"},{color:"#1f7757",light:"#51aa7e"},{color:"#254e83",light:"#5985bf"}];function u1(i,e){let n={0:[[96,128,42]],1:[[96,72,27],[96,184,27]],2:[[48,66,23],[96,128,23],[144,190,23]],3:[[58,76,24],[134,76,24],[58,180,24],[134,180,24]],4:[[54,68,22],[138,68,22],[96,128,22],[54,188,22],[138,188,22]],5:[[56,66,21],[136,66,21],[56,128,21],[136,128,21],[56,190,21],[136,190,21]],6:[[48,62,18],[96,62,18],[144,62,18],[96,128,21],[48,192,18],[96,192,18],[144,192,18]],7:[[54,54,18.5],[138,54,18.5],[54,101,18.5],[138,101,18.5],[54,154,18.5],[138,154,18.5],[54,201,18.5],[138,201,18.5]],8:[[51,62,19],[96,62,19],[141,62,19],[51,128,19],[96,128,19],[141,128,19],[51,194,19],[96,194,19],[141,194,19]]}[e];n.forEach(([s,r,a],o)=>{let l=Fs[(o+e)%3],c=Fs[(o+e+1)%3];e===0&&(l=Fs[2],c=Fs[0]),e===4&&n.length===5&&o===2&&(l=Fs[0],c=Fs[1]),h1(i,s,r,a,l,c.color)}),e===0&&(i.beginPath(),i.arc(96,128,49,0,Math.PI*2),i.strokeStyle="rgba(180, 142, 74, 0.5)",i.lineWidth=1.6,i.stroke())}function p1(i,e,t,n,s,r="green"){let a={green:{dark:"#15553d",main:"#237b56",light:"#67b283",pale:"#a8d6a7"},red:{dark:"#86252d",main:"#b83a3e",light:"#e37b70",pale:"#f0b7a3"},blue:{dark:"#1b3b66",main:"#2d5e91",light:"#6c9dcc",pale:"#b4cee3"}}[r],o=e-n/2,l=t-s/2;i.save();let c=i.createLinearGradient(o,0,o+n,0);c.addColorStop(0,a.dark),c.addColorStop(.35,a.light),c.addColorStop(.58,a.main),c.addColorStop(1,a.dark),An(i,o,l,n,s,n*.46),i.fillStyle=c,i.fill(),i.lineWidth=1.5,i.strokeStyle="rgba(15, 40, 28, 0.55)",i.stroke();let d=[l+s*.3,l+s*.7];for(let u of d)An(i,o-n*.08,u-s*.028,n*1.16,s*.056,n*.2),i.fillStyle=a.pale,i.globalAlpha=.8,i.fill(),i.globalAlpha=1,i.strokeStyle=a.dark,i.lineWidth=1.2,i.stroke(),i.beginPath(),i.moveTo(o+n*.2,u+s*.04),i.lineTo(o+n*.8,u+s*.04),i.strokeStyle="rgba(16, 48, 35, 0.35)",i.lineWidth=1,i.stroke();i.beginPath(),i.ellipse(e,l+s*.055,n*.32,s*.032,0,0,Math.PI*2),i.fillStyle=a.pale,i.globalAlpha=.8,i.fill(),i.globalAlpha=1,i.beginPath(),i.moveTo(o+n*.28,l+s*.12),i.lineTo(o+n*.28,l+s*.9),i.strokeStyle="rgba(255, 255, 255, 0.22)",i.lineWidth=Math.max(1.2,n*.08),i.lineCap="round",i.stroke(),i.restore()}function f1(i){i.save();let e=[{x:78,y:182,rx:19,ry:51,rot:-.36,c:"#1f7454"},{x:97,y:188,rx:21,ry:56,rot:.05,c:"#2b8a64"},{x:117,y:182,rx:19,ry:50,rot:.42,c:"#195f49"}];for(let n of e)i.save(),i.translate(n.x,n.y),i.rotate(n.rot),i.beginPath(),i.ellipse(0,0,n.rx,n.ry,0,0,Math.PI*2),i.fillStyle=n.c,i.fill(),i.strokeStyle="#103f32",i.lineWidth=2,i.stroke(),i.beginPath(),i.ellipse(0,-6,n.rx*.38,n.ry*.68,0,0,Math.PI*2),i.fillStyle="rgba(155, 210, 152, 0.45)",i.fill(),i.beginPath(),i.arc(0,13,n.rx*.3,0,Math.PI*2),i.fillStyle="#d7b45b",i.fill(),i.restore();i.beginPath(),i.ellipse(98,144,36,49,-.2,0,Math.PI*2);let t=i.createLinearGradient(60,100,130,195);t.addColorStop(0,"#3ba077"),t.addColorStop(1,"#135a46"),i.fillStyle=t,i.fill(),i.strokeStyle="#0f4637",i.lineWidth=2.4,i.stroke(),i.beginPath(),i.ellipse(100,152,18,31,-.15,0,Math.PI*2),i.fillStyle="#e5bf6c",i.fill(),i.save(),i.translate(111,142),i.rotate(-.38),i.beginPath(),i.ellipse(0,0,20,36,0,0,Math.PI*2),i.fillStyle="#1b6a56",i.fill(),i.strokeStyle="#0b3f34",i.lineWidth=1.8,i.stroke();for(let n=-1;n<=1;n++)i.beginPath(),i.ellipse(n*8,5,4.2,25,.15,0,Math.PI*2),i.strokeStyle="rgba(226, 192, 112, 0.65)",i.lineWidth=1.4,i.stroke();i.restore(),i.beginPath(),i.ellipse(84,92,23,22,-.15,0,Math.PI*2),i.fillStyle="#2e8e69",i.fill(),i.strokeStyle="#0f4637",i.lineWidth=2.2,i.stroke();for(let n=0;n<3;n++)i.beginPath(),i.moveTo(79+n*6,75),i.quadraticCurveTo(74+n*10,50-n*3,63+n*13,38-n*2),i.strokeStyle=n===1?"#c13438":"#d5a84c",i.lineWidth=4.5,i.lineCap="round",i.stroke(),i.beginPath(),i.arc(63+n*13,38-n*2,4,0,Math.PI*2),i.fillStyle="#c13438",i.fill();i.beginPath(),i.moveTo(66,91),i.lineTo(41,99),i.lineTo(67,104),i.closePath(),i.fillStyle="#d9a638",i.fill(),i.strokeStyle="#8c641e",i.lineWidth=1.5,i.stroke(),i.beginPath(),i.arc(77,89,6.5,0,Math.PI*2),i.fillStyle="#fcf4df",i.fill(),i.beginPath(),i.arc(75.5,89,3.1,0,Math.PI*2),i.fillStyle="#122a28",i.fill(),i.beginPath(),i.arc(74.3,87.7,1.1,0,Math.PI*2),i.fillStyle="#ffffff",i.fill();for(let n of[-9,11])i.beginPath(),i.moveTo(96+n,186),i.lineTo(94+n,211),i.moveTo(94+n,204),i.lineTo(83+n,214),i.moveTo(94+n,204),i.lineTo(104+n,213),i.strokeStyle="#a86e2a",i.lineWidth=4,i.lineCap="round",i.stroke();for(let[n,s,r]of[[36,155,4],[153,92,3.5],[131,56,2.8]]){i.save(),i.translate(n,s),i.fillStyle="rgba(190, 145, 64, 0.85)",i.beginPath();for(let a=0;a<8;a++){let o=a%2?r*.42:r,l=Math.PI*a/4;i.lineTo(Math.cos(l)*o,Math.sin(l)*o)}i.closePath(),i.fill(),i.restore()}i.restore()}function m1(i,e){if(e===0){f1(i);return}({1:[[96,82,66,95],[96,178,66,95]],2:[[96,66,60,80],[62,181,58,82],[130,181,58,82]],3:[[62,76,60,86],[130,76,60,86],[62,182,60,86],[130,182,60,86]],4:[[60,77,55,84],[132,77,55,84],[96,130,50,70],[60,183,55,84],[132,183,55,84]],5:[[58,66,46,64],[134,66,46,64],[58,129,46,64],[134,129,46,64],[58,192,46,64],[134,192,46,64]],6:[[50,62,34,50],[96,62,34,50],[142,62,34,50],[96,132,38,56],[50,198,34,50],[96,198,34,50],[142,198,34,50]],7:[[46,62,30,46],[78,62,30,46],[114,62,30,46],[150,62,30,46],[49,181,30,46],[78,181,30,46],[114,181,30,46],[150,181,30,46]],8:[[54,64,34,50],[96,64,34,50],[138,64,34,50],[54,128,34,50],[96,128,34,50],[138,128,34,50],[54,194,34,50],[96,194,34,50],[138,194,34,50]]})[e].forEach(([s,r,a,o],l)=>{let c="green";e===2&&l===1&&(c="red"),e===4&&l===2&&(c="red"),e===5&&l===3&&(c="red"),e===6&&l===3&&(c="red"),e===7&&(l===2||l===5)&&(c="blue"),e===8&&l%2===1&&(c="red"),p1(i,s,r,a,o,c)}),e===6&&(i.beginPath(),i.arc(96,128,17,0,Math.PI*2),i.fillStyle="rgba(178, 39, 47, 0.1)",i.fill())}function fd(i,e,t){i.save(),i.strokeStyle=e,i.lineWidth=4,i.beginPath(),i.arc(96,128,86,0,Math.PI*2),i.stroke(),i.strokeStyle=t,i.lineWidth=1.5,i.beginPath(),i.arc(96,128,77,0,Math.PI*2),i.stroke();for(let n=0;n<4;n++){let s=Math.PI/4+n*Math.PI/2;i.save(),i.translate(96+Math.cos(s)*86,128+Math.sin(s)*86),i.rotate(s+Math.PI/4),i.fillStyle=e,i.fillRect(-4,-4,8,8),i.restore()}i.restore()}function g1(i,e,t){fd(i,"rgba(36, 61, 82, 0.72)","rgba(178, 138, 70, 0.75)"),Bs(i,e,96,130,122,ep,{gradient:["#2d4a60","#10212e"],shadowBlur:3,shadowOffsetY:3}),i.fillStyle=t,i.beginPath(),i.arc(96,220,4,0,Math.PI*2),i.fill()}function x1(i){fd(i,"rgba(168, 40, 46, 0.68)","rgba(180, 138, 70, 0.7)"),Bs(i,"\u4E2D",96,131,132,pd,{gradient:["#d33d3e","#961b26"],shadowBlur:4,shadowOffsetY:3}),i.fillStyle=pd,i.beginPath(),i.arc(96,219,4.5,0,Math.PI*2),i.fill()}function b1(i){fd(i,"rgba(32, 111, 80, 0.68)","rgba(180, 138, 70, 0.7)"),Bs(i,"\u767C",96,131,124,ju,{gradient:["#2c996c","#12553f"],shadowBlur:4,shadowOffsetY:3}),i.fillStyle=ju,i.beginPath(),i.arc(96,219,4.5,0,Math.PI*2),i.fill()}function _1(i){let e=(t,n,s)=>{An(i,t,t+4,192-t*2,248-t*2,16),i.strokeStyle=s,i.lineWidth=n,i.stroke()};e(34,11,Ku),e(52,2.4,"rgba(34, 79, 127, 0.75)");for(let[t,n]of[[1,1],[-1,1],[1,-1],[-1,-1]]){i.save(),i.translate(96+t*63,128+n*84),i.rotate(t*n*Math.PI/4),i.fillStyle="rgba(180, 138, 70, 0.8)",i.beginPath();for(let s=0;s<8;s++){let r=s%2?3:8,a=Math.PI*s/4;i.lineTo(Math.cos(a)*r,Math.sin(a)*r)}i.closePath(),i.fill(),i.restore()}i.save(),i.globalAlpha=.08,Bs(i,"\u767D",96,128,90,Ku,{shadow:!1}),i.restore()}function y1(i){let e=tp(),t=e.getContext("2d");return c1(t,192,256),i<9?d1(t,i):i<18?u1(t,i-9):i<27?m1(t,i-18):i<31?g1(t,["\u6771","\u5357","\u897F","\u5317"][i-27],["#b2272f","#224f7f","#b48a42","#1c7352"][i-27]):i===31?x1(t):i===32?b1(t):_1(t),e}function md(i){return dd.has(i)||dd.set(i,y1(i)),dd.get(i)}var ud=new Map;function ml(i){return ud.has(i)||ud.set(i,md(i).toDataURL("image/png")),ud.get(i)}function np(){if(hd)return hd;let i=192,e=256,t=tp(i,e),n=t.getContext("2d"),s=n.createLinearGradient(0,0,i,e);s.addColorStop(0,"#1d8b78"),s.addColorStop(.5,"#0e6358"),s.addColorStop(1,"#083f3b"),An(n,3,3,i-6,e-6,25),n.fillStyle=s,n.fill(),An(n,4,4,i-8,e-8,24),n.strokeStyle="rgba(7, 32, 30, 0.7)",n.lineWidth=5,n.stroke(),An(n,14,14,i-28,e-28,18),n.strokeStyle="rgba(222, 183, 103, 0.9)",n.lineWidth=3,n.stroke(),An(n,22,22,i-44,e-44,13),n.strokeStyle="rgba(222, 183, 103, 0.35)",n.lineWidth=1.3,n.stroke(),n.save(),An(n,14,14,i-28,e-28,18),n.clip(),n.strokeStyle="rgba(217, 194, 132, 0.085)",n.lineWidth=1.2;for(let a=-e;a<i+e;a+=22)n.beginPath(),n.moveTo(a,0),n.lineTo(a+e,e),n.stroke(),n.beginPath(),n.moveTo(a,e),n.lineTo(a+e,0),n.stroke();n.restore(),n.save(),n.translate(96,128),n.strokeStyle="rgba(230, 192, 111, 0.86)",n.fillStyle="rgba(5, 42, 38, 0.4)",n.lineWidth=2.2,n.beginPath(),n.arc(0,0,55,0,Math.PI*2),n.fill(),n.stroke(),n.lineWidth=1.1,n.beginPath(),n.arc(0,0,46,0,Math.PI*2),n.stroke();for(let a=0;a<8;a++)n.save(),n.rotate(Math.PI*a/4),n.beginPath(),n.moveTo(0,-47),n.lineTo(7,-30),n.lineTo(0,-22),n.lineTo(-7,-30),n.closePath(),n.fillStyle="rgba(230, 192, 111, 0.18)",n.fill(),n.strokeStyle="rgba(230, 192, 111, 0.6)",n.lineWidth=1.2,n.stroke(),n.restore();n.font=`900 54px ${Qu}`,n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(0, 0, 0, 0.35)",n.shadowBlur=4,n.shadowOffsetY=2;let r=n.createLinearGradient(0,-28,0,28);r.addColorStop(0,"#f6dfab"),r.addColorStop(1,"#c19852"),n.fillStyle=r,n.fillText("\u96C0",0,2),n.restore();for(let[a,o]of[[-1,-1],[1,-1],[-1,1],[1,1]])n.save(),n.translate(96+a*58,128+o*82),n.scale(a,o),n.strokeStyle="rgba(230, 192, 111, 0.62)",n.lineWidth=2,n.beginPath(),n.moveTo(0,8),n.bezierCurveTo(-4,-2,6,-10,14,-6),n.bezierCurveTo(19,-3,17,4,11,4),n.stroke(),n.restore();return hd=t,t}var v1='"Noto Serif TC", "Songti TC", "KaiTi", "DFKai-SB", "PMingLiU", serif';function zs(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t}function xd(i){let e=i>>>0;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function gd(i,e,t,n,s,r){i.beginPath(),i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()}function ip(){let e=zs(1024,1024),t=e.getContext("2d"),n=t.createRadialGradient(1024*.5,1024*.46,70,1024*.5,1024*.5,1024*.72);n.addColorStop(0,"#126350"),n.addColorStop(.52,"#0d5144"),n.addColorStop(1,"#082e2c"),t.fillStyle=n,t.fillRect(0,0,1024,1024);let s=xd(8371);t.save();for(let c=0;c<2400;c++){let d=s()*1024,u=s()*1024,h=6+s()*26;t.strokeStyle=c%3===0?"rgba(255, 255, 255, 0.025)":"rgba(0, 0, 0, 0.035)",t.lineWidth=.7+s()*.8,t.beginPath(),t.moveTo(d,u),t.lineTo(d+(s()-.5)*6,u+h),t.stroke()}t.restore(),t.save(),t.translate(1024/2,1024/2),t.strokeStyle="rgba(228, 196, 121, 0.08)",t.lineWidth=3;for(let c of[170,235,355])t.beginPath(),t.arc(0,0,c,0,Math.PI*2),t.stroke();for(let c=0;c<12;c++)t.save(),t.rotate(Math.PI*2*c/12),t.beginPath(),t.moveTo(0,-150),t.bezierCurveTo(80,-230,105,-330,0,-395),t.bezierCurveTo(-105,-330,-80,-230,0,-150),t.stroke(),t.beginPath(),t.ellipse(0,-122,30,50,0,0,Math.PI*2),t.stroke(),t.restore();t.restore(),t.save(),t.strokeStyle="rgba(239, 204, 132, 0.045)",t.lineWidth=1.5;let r=64;for(let c=-1024;c<1024*2;c+=r)t.beginPath(),t.moveTo(c,0),t.lineTo(c+1024,1024),t.stroke(),t.beginPath(),t.moveTo(c,1024),t.lineTo(c+1024,0),t.stroke();t.restore();let a=42;gd(t,a,a,1024-a*2,1024-a*2,28),t.strokeStyle="rgba(222, 184, 105, 0.46)",t.lineWidth=4,t.stroke(),gd(t,a+15,a+15,1024-(a+15)*2,1024-(a+15)*2,19),t.strokeStyle="rgba(222, 184, 105, 0.24)",t.lineWidth=1.5,t.stroke();let o=(c,d,u)=>{t.save(),t.translate(c,d),t.rotate(u),t.strokeStyle="rgba(230, 196, 126, 0.46)",t.fillStyle="rgba(230, 196, 126, 0.45)",t.lineWidth=2.4,t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(16,-24,44,-26,58,-8),t.bezierCurveTo(40,-12,24,-3,20,12),t.stroke(),t.beginPath(),t.arc(0,0,5,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(62,-6,3.2,0,Math.PI*2),t.fill(),t.restore()},l=70;o(l,l,0),o(1024-l,l,Math.PI/2),o(1024-l,1024-l,Math.PI),o(l,1024-l,-Math.PI/2);for(let[c,d,u]of[[1024/2,l-8,0],[1024/2,1024-l+8,Math.PI],[l-8,1024/2,-Math.PI/2],[1024-l+8,1024/2,Math.PI/2]])o(c,d,u);return e}function sp(){let e=zs(1024,1024),t=e.getContext("2d"),n=t.createRadialGradient(1024/2,1024/2,40,1024/2,1024/2,1024/2);n.addColorStop(0,"#50131c"),n.addColorStop(.45,"#360c13"),n.addColorStop(.82,"#22070b"),n.addColorStop(1,"#170508"),t.fillStyle=n,t.fillRect(0,0,1024,1024),t.save(),t.translate(1024/2,1024/2);for(let r=0;r<64;r++)t.save(),t.rotate(Math.PI*2*r/64),t.strokeStyle=r%2===0?"rgba(211, 167, 86, 0.12)":"rgba(0, 0, 0, 0.18)",t.lineWidth=r%2===0?2:5,t.beginPath(),t.moveTo(0,168),t.lineTo(0,508),t.stroke(),t.restore();for(let[r,a,o,l]of[[168,.55,5,null],[181,.32,2,[3,12]],[344,.38,3,null],[354,.36,1.5,[12,10]],[474,.62,6,null],[486,.38,2,null],[498,.16,10,[2,9]]])t.beginPath(),t.arc(0,0,r,0,Math.PI*2),t.strokeStyle=`rgba(218, 173, 91, ${a})`,t.lineWidth=o,t.setLineDash(l||[]),t.stroke(),t.setLineDash([]);for(let r=0;r<32;r++)t.save(),t.rotate(Math.PI*2*r/32),t.fillStyle="rgba(217, 168, 85, 0.16)",t.beginPath(),t.moveTo(0,-195),t.lineTo(17,-278),t.lineTo(0,-330),t.lineTo(-17,-278),t.closePath(),t.fill(),t.restore();for(let r=0;r<48;r++)t.save(),t.rotate(Math.PI*2*r/48),t.translate(0,-414),t.strokeStyle="rgba(220, 175, 95, 0.38)",t.lineWidth=3,t.strokeRect(-11,-11,22,22),t.strokeStyle="rgba(220, 175, 95, 0.2)",t.strokeRect(-5,-5,10,10),t.restore();t.restore();let s=xd(921);for(let r=0;r<2800;r++)t.fillStyle=r%2?"rgba(255, 222, 170, 0.025)":"rgba(0, 0, 0, 0.04)",t.fillRect(s()*1024,s()*1024,1.5,1.5);return e}function rp(){let e=zs(640,640),t=e.getContext("2d"),n=640/2,s=t.createRadialGradient(n,n,30,n,n,310);s.addColorStop(0,"#123c35"),s.addColorStop(.65,"#0a2725"),s.addColorStop(1,"#061817"),t.fillStyle=s,t.fillRect(0,0,640,640),t.save(),t.translate(n,n);for(let a=0;a<24;a++)t.save(),t.rotate(Math.PI*2*a/24),t.fillStyle=a%2===0?"rgba(216, 177, 103, 0.17)":"rgba(216, 177, 103, 0.08)",t.beginPath(),t.moveTo(0,-88),t.lineTo(24,-255),t.lineTo(0,-305),t.lineTo(-24,-255),t.closePath(),t.fill(),t.restore();for(let[a,o,l]of[[304,.85,7],[288,.5,2.5],[233,.38,2],[86,.8,4],[76,.38,1.5]])t.beginPath(),t.arc(0,0,a,0,Math.PI*2),t.strokeStyle=`rgba(222, 184, 107, ${o})`,t.lineWidth=l,t.stroke();let r=[["\u6771",0,-257,"#e1bf7c",64],["\u5357",257,0,"#e1bf7c",62],["\u897F",0,257,"#e1bf7c",62],["\u5317",-257,0,"#e1bf7c",62]];for(let[a,o,l,c,d]of r)t.save(),t.font=`900 ${d}px ${v1}`,t.textAlign="center",t.textBaseline="middle",t.fillStyle=c,t.shadowColor="rgba(0,0,0,0.5)",t.shadowBlur=4,t.fillText(a,o,l+3),t.restore();for(let a=0;a<5;a++)t.save(),t.rotate(Math.PI*2*a/5),t.beginPath(),t.ellipse(0,-32,18,34,0,0,Math.PI*2),t.fillStyle="rgba(211, 170, 92, 0.8)",t.fill(),t.strokeStyle="rgba(255, 226, 167, 0.55)",t.lineWidth=1.5,t.stroke(),t.restore();return t.beginPath(),t.arc(0,0,11,0,Math.PI*2),t.fillStyle="#0b2724",t.fill(),t.strokeStyle="#e3bd77",t.lineWidth=3,t.stroke(),t.restore(),e}function bd(i="rgba(255,236,190,1)",e="rgba(255,163,80,0)"){let n=zs(256,256),s=n.getContext("2d"),r=s.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);return r.addColorStop(0,i),r.addColorStop(.22,i.replace(/[\d.]+\)$/,"0.75)")),r.addColorStop(.52,e.replace(/[\d.]+\)$/,"0.22)")),r.addColorStop(1,e),s.fillStyle=r,s.fillRect(0,0,256,256),n}function ap(){let t=zs(256,322),n=t.getContext("2d"),s=n.createRadialGradient(256/2,322/2,12,256/2,322/2,322*.55);return s.addColorStop(0,"rgba(255, 220, 130, 0.65)"),s.addColorStop(.5,"rgba(255, 194, 87, 0.3)"),s.addColorStop(.82,"rgba(255, 178, 68, 0.1)"),s.addColorStop(1,"rgba(255, 178, 68, 0)"),n.fillStyle=s,n.fillRect(0,0,256,322),gd(n,20,20,216,282,28),n.strokeStyle="rgba(255, 221, 145, 0.8)",n.lineWidth=4,n.stroke(),t}function op(){let t=zs(1024,256),n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,256);s.addColorStop(0,"#4a1e15"),s.addColorStop(.5,"#35130e"),s.addColorStop(1,"#230b08"),n.fillStyle=s,n.fillRect(0,0,1024,256);let r=xd(441);for(let a=0;a<170;a++){let o=r()*256;n.strokeStyle=a%3===0?"rgba(255, 184, 112, 0.06)":"rgba(0, 0, 0, 0.12)",n.lineWidth=.8+r()*2.4,n.beginPath(),n.moveTo(0,o);for(let l=0;l<=1024;l+=64)n.quadraticCurveTo(l+32,o+(r()-.5)*18,l+64,o+(r()-.5)*10);n.stroke()}return t}var lp=.56,cp=.78,Zi=.28,dp=.535,S1=3.8,hp=.17,up=.48,M1=3.83,pp=.84,fp=.8,mp=.44,w1=3.13,Hs=7,gp=.455,xp=.365,bp=1.55,_p=.74,T1=.47,yp=1.055,E1=.22,Zt=.03,_d=-2.04,yd=Math.PI*2,vp=(i,e,t)=>Math.min(t,Math.max(e,i));function wp(i,e,t,n){let s=-e/2,r=-t/2,a=Math.min(n,e/2,t/2);return i.moveTo(s+a,r),i.lineTo(s+e-a,r),i.quadraticCurveTo(s+e,r,s+e,r+a),i.lineTo(s+e,r+t-a),i.quadraticCurveTo(s+e,r+t,s+e-a,r+t),i.lineTo(s+a,r+t),i.quadraticCurveTo(s,r+t,s,r+t-a),i.lineTo(s,r+a),i.quadraticCurveTo(s,r,s+a,r),i}function A1(i,e,t){return wp(new Bi,i,e,t)}function vd(i,e,t,n,s,r){let a=A1(i,e,t),o=new Fi;return wp(o,n,s,r),a.holes.push(o),a}function ti(i,e=1,t=!0){let n=new Er(i);return t&&(n.colorSpace=qt),n.anisotropy=e,n.needsUpdate=!0,n}function Sp(i,e,t){let n=i*Math.PI/2,s=Math.cos(n),r=Math.sin(n);return[e*s+t*r,-e*r+t*s]}function Mp(i){let e=new Array(34).fill(0);return i.map(t=>t*4+e[t]++)}function C1(){let e=Mp([0,1,2,3,4,5,10,11,12,16,16,19,20,21,23,23,17]),t=s=>Mp(s),n=[t([27,9,22,15,33,4,18,30,13,7,25,32]),t([28,32,13,1,24,17,6]),t([26,12,30,3,20,31,14,8]),t([29,17,2,21,10,33,15,6])];return{handNo:1,dealer:0,teamMode:!0,turn:0,phase:"discard",wallCount:41,hand:e,drawnTileId:e[e.length-1],drawnFromKong:!1,melds:[[],[{kind:"peng",tile:28,tiles:[28,28,28],concealed:!1,from:0},{kind:"chow",tile:9,tiles:[9,10,11],concealed:!1,from:0}],[],[{kind:"chow",tile:4,tiles:[4,5,6],concealed:!1,from:2},{kind:"angang",tile:31,tiles:[31,31,31,31],concealed:!0,from:3}]],discards:n,handCounts:[17,10,16,10],scores:[12,-4,7,-15],lastDiscard:{seat:2,tileId:n[2][n[2].length-1],tileType:8},discardCount:31,selfActions:{canHu:!1,angang:[],addGang:[]},claimOptions:null,logs:[],result:null}}var gl=class{constructor(e,{onTileClick:t}={}){this.canvas=e,this.onTileClick=t||(()=>{}),this.cameraMode="hero",this.userYaw=0,this.hoveredTileId=null,this.selectedTileId=null,this.handMap=new Map,this.handTileObjects=[],this.tilePool=[],this.tileUsed=0,this.wallMeshes=[],this.wallCount=0,this.lastView=null,this.lastMeta=null,this.pointerDown=null,this.pointerMoved=!1,this.isDragging=!1,this.reducedMotion=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches||!1,this.lite=new URLSearchParams(location.search).has("lite"),this.lastT=0,this.time=0,this.cameraGoal={pos:new L(5,6,10),target:new L(0,0,0)},this.arrowTarget=0,this.arrowAngle=0,this.initialized=!1}init(){if(this.initialized)return;this.initialized=!0;let e=new ul({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"});this.renderer=e,e.setClearColor(0,0),e.setPixelRatio(this.lite?.5:Math.min(window.devicePixelRatio||1,2)),e.outputColorSpace=qt,e.toneMapping=Wr,e.toneMappingExposure=1.04,e.shadowMap.enabled=!this.lite,e.shadowMap.type=Gi,this.maxAniso=Math.min(8,e.capabilities.getMaxAnisotropy()),this.scene=new _r,this.scene.fog=new br(1705737,25,44),this.camera=new Gt(37,1,.1,100),this.camera.position.copy(this.cameraGoal.pos),this.camera.lookAt(this.cameraGoal.target),this.root=new Qt,this.scene.add(this.root),this.tilesGroup=new Qt,this.root.add(this.tilesGroup),this.wallGroup=new Qt,this.root.add(this.wallGroup),this._buildMaterials(),this._buildLights(),this._buildTable(),this._buildCenterpiece(),this._buildWall(),this._buildDust(),this._buildLamps(),this._buildMarkers(),this._buildPointer(),this._resize(),window.addEventListener("resize",()=>this._resize()),window.ResizeObserver&&(this._resizeObserver=new ResizeObserver(()=>this._resize()),this._resizeObserver.observe(this.canvas)),document.addEventListener("visibilitychange",()=>{document.hidden||(this.lastT=0)}),this._bindPointerEvents(),e.setAnimationLoop(t=>this._tick(t)),this.setCameraMode("hero")}_buildMaterials(){let e=this.maxAniso;this.faceMats=[];for(let o=0;o<34;o++){let l=ti(md(o),e);this.faceMats.push(new zt({map:l,roughness:.36,metalness:0,alphaTest:.08,emissive:new Xe(16777215),emissiveMap:l,emissiveIntensity:.055}))}let t=ti(np(),e);this.backMat=new zt({map:t,roughness:.34,metalness:.08,alphaTest:.08,emissive:new Xe(16777215),emissiveMap:t,emissiveIntensity:.035}),this.ivoryMat=new zt({color:15918799,roughness:.43,metalness:.01}),this.backBodyMat=new zt({color:809038,roughness:.34,metalness:.08});let n=ti(op(),e);this.woodMat=new zt({map:n,roughness:.46,metalness:.1}),this.woodDarkMat=new zt({color:1968905,roughness:.56,metalness:.12}),this.goldMat=new zt({color:14200422,roughness:.27,metalness:.86,emissive:6044178,emissiveIntensity:.16}),this.arrowMat=new zt({color:15385210,roughness:.24,metalness:.78,emissive:8211991,emissiveIntensity:.36});let s=ti(ip(),e);this.feltMat=new zt({map:s,roughness:.94,metalness:0});let r=ti(sp(),e);this.rugMat=new zt({map:r,roughness:.96,metalness:0}),this.floorMat=new zt({color:1443594,roughness:.9,metalness:.05});let a=ti(rp(),e);this.medallionMat=new zt({map:a,roughness:.38,metalness:.28,emissive:2102794,emissiveIntensity:.14}),this.glowTex=ti(bd(),1),this.haloTex=ti(ap(),1),this.whiteGlowTex=ti(bd("rgba(255,255,255,1)","rgba(255,210,150,0)"),1),this.tileBodyGeo=new ia(lp,Zi,cp,3,.065),this.faceGeo=new Dn(lp*.955,cp*.972),this.markerGeo=new Dn(1,1)}_buildLights(){let e=new Fr(16771278,2099209,.85);this.scene.add(e),this.hemi=e;let t=new Is(16769467,2.35);t.position.set(4.6,11.5,6),t.target.position.set(0,0,.3),t.castShadow=!this.lite;let n=window.innerWidth<760||this.lite?1024:2048;t.shadow.mapSize.set(n,n),t.shadow.camera.left=-7.5,t.shadow.camera.right=7.5,t.shadow.camera.top=7.5,t.shadow.camera.bottom=-7.5,t.shadow.camera.near=1,t.shadow.camera.far=32,t.shadow.bias=-5e-4,t.shadow.normalBias=.025,t.shadow.radius=2.4,this.scene.add(t,t.target),this.keyLight=t;let s=new Is(8827903,.62);s.position.set(-6.5,5.5,-6.5),s.target.position.set(0,0,0),this.scene.add(s,s.target);let r=new zr(16766882,420,34,Math.PI/4.4,.72,1.65);r.position.set(-2.4,10.5,2),r.target.position.set(0,0,.4),this.scene.add(r,r.target),this.spotLight=r}_buildTable(){let e=new ot(new Oi(8.8,96),this.rugMat);e.rotation.x=-Math.PI/2,e.position.y=_d+.01,e.receiveShadow=!0,this.root.add(e);let t=new ot(new Oi(45,64),this.floorMat);t.rotation.x=-Math.PI/2,t.position.y=_d,t.receiveShadow=!0,this.root.add(t);let n=new ot(new ia(10.86,.66,10.86,4,.42),this.woodMat);n.position.y=-.35,n.castShadow=!0,n.receiveShadow=!0,this.root.add(n);let s=new fi(vd(10.94,10.94,.58,9.68,9.68,.18),{depth:.16,bevelEnabled:!0,bevelThickness:.035,bevelSize:.035,bevelSegments:2,curveSegments:18});s.rotateX(-Math.PI/2);let r=new ot(s,this.woodMat);r.position.y=Zt+.105,r.castShadow=!0,r.receiveShadow=!0,this.root.add(r);let a=new fi(vd(11.04,11.04,.62,10.85,10.85,.53),{depth:.045,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1,curveSegments:18});a.rotateX(-Math.PI/2);let o=new ot(a,this.goldMat);o.position.y=-.095,o.castShadow=!0,this.root.add(o);let l=new fi(vd(10.96,10.96,.59,10.85,10.85,.54),{depth:.035,bevelEnabled:!1,curveSegments:18});l.rotateX(-Math.PI/2);let c=new ot(l,this.goldMat);c.position.y=Zt+.29,this.root.add(c);let d=new ot(new Dn(9.78,9.78),this.feltMat);d.rotation.x=-Math.PI/2,d.position.y=Zt,d.receiveShadow=!0,this.root.add(d);let u=new ot(new Dn(9.6,9.6),new Ui({color:0,transparent:!0,opacity:0}));u.position.y=Zt+.001,u.rotation.x=-Math.PI/2,this.root.add(u);let h=new ot(new pi(3.7,2.7,1.3,48),this.woodDarkMat);h.position.y=-.68-.65,h.castShadow=!0,h.receiveShadow=!0,this.root.add(h);for(let[p,g]of[[-.72,3.72],[-1.9,2.78]]){let _=new ot(new Cs(g,.055,10,72),this.goldMat);_.rotation.x=Math.PI/2,_.position.y=p,_.castShadow=!0,this.root.add(_)}}_buildCenterpiece(){let e=new ot(new Oi(.75,72),this.medallionMat);e.rotation.x=-Math.PI/2,e.position.y=Zt+.022,e.receiveShadow=!0,this.root.add(e);let t=new ot(new Cs(.766,.026,12,80),this.goldMat);t.rotation.x=Math.PI/2,t.position.y=Zt+.04,t.castShadow=!0,this.root.add(t);let n=new Bi;n.moveTo(0,-.55),n.lineTo(-.115,-.22),n.lineTo(-.034,-.22),n.lineTo(-.034,.3),n.lineTo(.034,.3),n.lineTo(.034,-.22),n.lineTo(.115,-.22),n.closePath();let s=new fi(n,{depth:.03,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:1});s.rotateX(-Math.PI/2),this.arrowGroup=new Qt,this.arrowGroup.position.y=Zt+.075;let r=new ot(s,this.arrowMat);r.castShadow=!0,this.arrowGroup.add(r);let a=new ot(new As(.06,16,12),this.arrowMat);a.position.y=.04,this.arrowGroup.add(a),this.root.add(this.arrowGroup);let o=[16762731,9688575,16753527,12052676];this.gems=[];for(let l=0;l<4;l++){let c=new Xe(o[l]),d=new zt({color:c,roughness:.2,metalness:.2,emissive:c,emissiveIntensity:.42}),u=new ot(new Ur(.055,0),d),[h,p]=Sp(l,0,1.055-.31);u.position.set(h,Zt+.045,p),u.rotation.y=l*Math.PI/4,this.root.add(u),this.gems.push({mesh:u,mat:d})}}_buildWall(){let e=this.tileBodyGeo;for(let t=0;t<72;t++){let n=new Qt,s=new ot(e,this.backBodyMat);s.receiveShadow=!0;let r=new ot(this.faceGeo,this.backMat);r.rotation.x=-Math.PI/2,r.position.y=Zi/2+.004,n.add(s,r);let a=t%36,o=Math.floor(t/36),l=a%4,d=(Math.floor(a/4)-4)*E1,u=l*Math.PI/2,h=Math.cos(u),p=Math.sin(u);n.position.set(d*h+yp*p,Zt+.075+o*.137,-d*p+yp*h),n.rotation.order="YXZ",n.rotation.y=u,n.scale.setScalar(T1),n.visible=!1,n.userData.layer=o,this.wallGroup.add(n),this.wallMeshes.push(n)}}_buildDust(){let t=new Float32Array(420);this.dustData=[];for(let r=0;r<140;r++){let a=(Math.random()-.5)*17,o=.25+Math.random()*7.2,l=(Math.random()-.5)*13-1;t[r*3]=a,t[r*3+1]=o,t[r*3+2]=l,this.dustData.push({x:a,y:o,z:l,phase:Math.random()*yd,speed:.07+Math.random()*.13,sway:.25+Math.random()*.6})}let n=new Bt;n.setAttribute("position",new cn(t,3));let s=new ws({map:this.glowTex,color:16766356,size:.085,transparent:!0,opacity:.55,depthWrite:!1,blending:Wi,sizeAttenuation:!0});this.dust=new wr(n,s),this.dust.frustumCulled=!1,this.root.add(this.dust)}_buildLamps(){this.lampLights=[];for(let e of[-1,1]){let t=new Qt;t.position.set(e*6.55,_d,-2.7);let n=new ot(new pi(.36,.5,.22,24),this.goldMat);n.position.y=.11,t.add(n);let s=new ot(new pi(.055,.085,5.2,16),this.goldMat);s.position.y=2.65,t.add(s);let r=new ot(new pi(.19,.11,.16,20),this.goldMat);r.position.y=4.38,t.add(r);let a=new zt({color:16762749,emissive:16750648,emissiveIntensity:3.1,roughness:.24,metalness:0}),o=new ot(new As(.28,24,18),a);o.position.y=4.78,t.add(o);let l=new Mr(new Ss({map:this.glowTex,color:16761210,transparent:!0,opacity:.7,depthWrite:!1,blending:Wi}));l.scale.setScalar(3.8),l.position.y=4.78,t.add(l);let c=new Hr(16757612,36,10,2);c.position.y=4.78,t.add(c),this.lampLights.push({orbMat:a,haloMat:l.material,light:c,phase:e===-1?0:1.7}),this.root.add(t)}}_buildMarkers(){let e=(t,n)=>{let s=new Ui({map:this.haloTex,transparent:!0,opacity:.6,depthWrite:!1,blending:Wi,color:16761962}),r=new ot(this.markerGeo,s);return r.rotation.x=-Math.PI/2,r.scale.set(t,n,1),r.position.y=Zt+.038,r.visible=!1,r.renderOrder=1,this.root.add(r),r};this.selectionMarker=e(.78,1.05),this.lastDiscardMarker=e(.62,.86),this.lastDiscardMarker.material.opacity=.38}_buildPointer(){this.raycaster=new Vr,this.pointerNdc=new re}_acquireTile(){let e=this.tilePool[this.tileUsed];if(!e){e=new Qt;let t=new ot(this.tileBodyGeo,this.ivoryMat);t.castShadow=!0,t.receiveShadow=!0;let n=new ot(this.faceGeo,this.faceMats[0]);n.rotation.x=-Math.PI/2,n.position.y=Zi/2+.004,n.receiveShadow=!0,e.add(t,n),e.userData={body:t,cap:n,hidden:!1,type:0},this.tilesGroup.add(e),this.tilePool.push(e)}return this.tileUsed++,e.visible=!0,e.scale.setScalar(1),e.rotation.order="YXZ",e.rotation.set(0,0,0),e.userData.tileId=null,e.userData.baseY=0,e.userData.lift=0,e.userData.liftGoal=0,e.userData.interactive=!1,e}_styleTile(e,t,n){if(e.userData.hidden===n&&e.userData.type===t){e.userData.body.material=n?this.backBodyMat:this.ivoryMat,e.userData.cap.material=n?this.backMat:this.faceMats[t];return}e.userData.hidden=n,e.userData.type=t,e.userData.body.material=n?this.backBodyMat:this.ivoryMat,e.userData.cap.material=n?this.backMat:this.faceMats[t]}_placeTile(e,t,n,s,r,{scale:a=1,standing:o=!1,type:l=0,hidden:c=!1}={}){let d=r*Math.PI/2,u=Math.cos(d),h=Math.sin(d);e.position.set(t*u+s*h,n,-t*h+s*u),e.scale.setScalar(a),e.rotation.order="YXZ",e.rotation.set(o?OPP_PITCH:0,d,0),e.userData.baseY=n,e.userData.lift=0,e.userData.liftGoal=0,e.userData.localX=t,e.userData.localZ=s,e.userData.visualSeat=r,this._styleTile(e,l,c),e.visible=!0}_resetTiles(){for(let e of this.tilePool)e.visible=!1;this.tileUsed=0,this.handMap.clear(),this.handTileObjects=[],this.selectionMarker.visible=!1,this.lastDiscardMarker.visible=!1}_setWallCount(e){this.wallCount=vp(e,0,72);for(let t=0;t<this.wallMeshes.length;t++)this.wallMeshes[t].visible=t<this.wallCount}_setArrowSeat(e,t){let n=((e-t)%4+4)%4;this.arrowTarget=n*Math.PI/2;let s=this.arrowTarget-this.arrowAngle;for(;s>Math.PI;)s-=yd;for(;s<-Math.PI;)s+=yd;this.arrowTarget=this.arrowAngle+s}renderView(e,t={}){if(!this.initialized)return;let n=((t.youSeat??0)%4+4)%4;this.lastView=e,this.lastMeta=t,this._resetTiles(),this._setWallCount(e.wallCount??0),this._setArrowSeat(e.phase==="over"&&e.result?.winner!=null?e.result.winner:e.turn,n);for(let r=0;r<4;r++){let a=((r-n)%4+4)%4,o=a*Math.PI/2;if(r===n){let d=e.hand||[],u=e.drawnTileId!=null&&d.includes(e.drawnTileId)?e.drawnTileId:null,h=u!=null?d.filter(y=>y!==u):d.slice(),p=u!=null?[...h,u]:h,g=p.length,_=u!=null&&g>1,f=-((g-1)*dp+(_?hp:0))/2;p.forEach((y,T)=>{let M=this._acquireTile(),C=f+T*dp+(_&&T===g-1?hp:0),A=Math.floor(y/4);this._placeTile(M,C,Zt+Zi/2+.012,S1,a,{type:A,hidden:!1}),M.userData.tileId=y,M.userData.interactive=!0,this.handMap.set(y,M),this.handTileObjects.push(M)})}else{let d=e.handCounts?.[r]??16,h=-(Math.max(0,d-1)*up)/2;for(let p=0;p<d;p++){let g=this._acquireTile();this._placeTile(g,h+p*up,Zt+Zi*pp/2+.012,M1,a,{scale:pp,hidden:!0,type:0})}}let l=e.melds?.[r]||[];if(l.length>0){let d=0;for(let p of l){let g=p.tiles||[];d+=Math.max(1,g.length)}let h=-((d-1)*mp+Math.max(0,l.length-1)*.12)/2;for(let p of l){let g=p.tiles||[];for(let _=0;_<g.length;_++){let m=this._acquireTile(),f=g[_],y=f==null,T=y?0:f;this._placeTile(m,h,Zt+Zi*fp/2+.012,w1,a,{scale:fp,type:T,hidden:y}),m.userData.isMeld=!0,m.userData.meldKind=p.kind,h+=mp}h+=.12}}let c=e.discards?.[r]||[];for(let d=0;d<c.length;d++){let u=d%Hs,h=Math.floor(d/Hs),p=(u-(Hs-1)/2)*gp,g=bp+h*xp+(h%2===0,0),_=this._acquireTile(),m=c[d];this._placeTile(_,p,Zt+Zi*_p/2+.013,g,a,{scale:_p,type:Math.floor(m/4),hidden:!1}),_.userData.isDiscard=!0,_.userData.absSeat=r,_.userData.riverIndex=d}}let s=e.lastDiscard;if(s&&!e.claimOptions){let r=e.discards?.[s.seat]?.indexOf(s.tileId)??-1;if(r>=0){let a=((s.seat-n)%4+4)%4,o=r%Hs,l=Math.floor(r/Hs),c=(o-(Hs-1)/2)*gp,d=bp+l*xp,[u,h]=Sp(a,c,d);this.lastDiscardMarker.position.set(u,Zt+.038,h),this.lastDiscardMarker.rotation.z=-(a*Math.PI)/2,this.lastDiscardMarker.visible=!0}}this.selectedTileId!=null&&!this.handMap.has(this.selectedTileId)&&(this.selectedTileId=null,this.selectionMarker.visible=!1),this._syncSelectionMarker()}_syncSelectionMarker(){let e=this.selectedTileId!=null?this.handMap.get(this.selectedTileId):null;if(!e){this.selectionMarker.visible=!1;return}this.selectionMarker.visible=!0,this.selectionMarker.position.x=e.position.x,this.selectionMarker.position.z=e.position.z,this.selectionMarker.position.y=Zt+.038}setSelectedTile(e){this.selectedTileId=e!=null&&this.handMap.has(e)?e:null,this._syncSelectionMarker()}setHoveredTile(e){this.hoveredTileId=e}setAmbient(e="hero"){if(!this.initialized)return;this.cameraMode=e==="lobby"||e==="room"?e:"hero",this.userYaw=0,this.selectedTileId=null,this.hoveredTileId=null,this.handTileObjects=[],this.handMap.clear();let t=C1();this.lastView=t,this.lastMeta={youSeat:0},this.renderView(t,{youSeat:0});for(let n of this.handTileObjects)n.userData.interactive=!1;this.handTileObjects=[],this._updateCameraGoal(!0),this.canvas.style.cursor="grab"}setGameView(e,t){if(!this.initialized)return;let n=this.cameraMode==="game";this.cameraMode="game",n||(this.userYaw=0),this.renderView(e,t),n?this._updateCameraGoal(!1):this._updateCameraGoal(!0)}setCameraMode(e){if(!this.initialized)return;let t=this.cameraMode==="game";this.cameraMode=e==="game"?"game":e==="lobby"?"lobby":"hero",(this.cameraMode!=="game"||!t)&&(this.userYaw=0),this._updateCameraGoal(!0)}resetCamera(){this.userYaw=0}_baseCamera(e,t){if(e==="hero"){let s=Math.max(1,.98/Math.max(t,.35));return{pos:new L(4.9*s,5.65*s,9.35*s),target:new L(-.45,.05,.15),fov:36}}if(e==="lobby"||e==="room"){let s=Math.max(1,1.03/Math.max(t,.35));return{pos:new L(.2,9*s,10.7*s),target:new L(0,0,.25),fov:38}}let n=Math.max(1,1.06/Math.max(t,.35));return{pos:new L(0,10.35*n,11.35*n),target:new L(0,-.18,.34),fov:38}}_updateCameraGoal(e=!1){let t=this.width||window.innerWidth,n=this.height||window.innerHeight,s=t/Math.max(1,n),r=this._baseCamera(this.cameraMode,s);this.cameraGoal.base=r,this.cameraGoal.pos.copy(r.pos),this.cameraGoal.target.copy(r.target),this.camera.fov=r.fov,this.camera.updateProjectionMatrix(),e&&(this.camera.position.copy(r.pos),this.camera.lookAt(r.target))}_resize(){if(!this.renderer)return;let e=window.innerWidth,t=window.innerHeight;this.width=e,this.height=t,this.renderer.setPixelRatio(this.lite?.5:Math.min(window.devicePixelRatio||1,e<760?1.8:2)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this._updateCameraGoal(!1)}_bindPointerEvents(){let e=this.canvas;e.addEventListener("pointerdown",n=>{if(n.button===0){this.pointerDown={x:n.clientX,y:n.clientY,yaw:this.userYaw},this.pointerMoved=!1,this.isDragging=!0,e.style.cursor="grabbing";try{e.setPointerCapture(n.pointerId)}catch{}}}),e.addEventListener("pointermove",n=>{if(this.pointerDown){let s=n.clientX-this.pointerDown.x,r=n.clientY-this.pointerDown.y;if(Math.abs(s)+Math.abs(r)>5&&(this.pointerMoved=!0),this.pointerMoved){let a=this.cameraMode==="game"?.5:.62;this.userYaw=vp(this.pointerDown.yaw-s*.0036,-a,a)}return}this._updateHover(n)});let t=(n,s=!1)=>{if(!this.pointerDown)return;let r=this.pointerMoved;this.pointerDown=null,this.pointerMoved=!1,this.isDragging=!1,e.style.cursor=this.cameraMode==="game"?"default":"grab";try{e.releasePointerCapture(n.pointerId)}catch{}!r&&!s?this._handleClick(n):this._updateHover(n)};e.addEventListener("pointerup",n=>t(n,!1)),e.addEventListener("pointercancel",n=>t(n,!0)),e.addEventListener("pointerleave",()=>{this.pointerDown||(this.hoveredTileId=null)}),e.addEventListener("dblclick",()=>{this.userYaw=0}),e.addEventListener("wheel",n=>{this.cameraMode==="game"&&n.preventDefault()},{passive:!1})}_raycast(e){if(!this.handTileObjects.length)return null;let t=this.canvas.getBoundingClientRect();this.pointerNdc.x=(e.clientX-t.left)/t.width*2-1,this.pointerNdc.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointerNdc,this.camera);let n=this.raycaster.intersectObjects(this.handTileObjects,!0);for(let s of n){let r=s.object;for(;r&&r.userData?.tileId==null;)r=r.parent;if(r&&r.userData.tileId!=null)return r}return null}_updateHover(e){if(this.cameraMode!=="game"){this.hoveredTileId=null,this.canvas.style.cursor="grab";return}let t=this._raycast(e);this.hoveredTileId=t?t.userData.tileId:null,this.canvas.style.cursor=t?"pointer":"grab"}_handleClick(e){if(this.cameraMode!=="game")return;let t=this._raycast(e);t&&t.userData.tileId!=null&&(this.onTileClick(t.userData.tileId),this._updateHover(e))}projectTile(e){let t=this.handMap.get(e);if(!t||!this.camera)return null;let n=this.canvas.getBoundingClientRect(),s=new L;return t.getWorldPosition(s),s.y+=.02,s.project(this.camera),{x:n.left+(s.x*.5+.5)*n.width,y:n.top+(-s.y*.5+.5)*n.height,visible:s.z<1}}_tick(e){if(document.hidden)return;let t=e/1e3,n=this.lastT?Math.min(.05,t-this.lastT):.016;this.lastT=t,this.time=t;let s=this.cameraGoal.base||this._baseCamera(this.cameraMode,1.6),r=this.reducedMotion?0:Math.sin(t*.17)*(this.cameraMode==="game"?.012:.032),a=this.userYaw+r,o=new L().subVectors(s.pos,s.target);o.applyAxisAngle(new L(0,1,0),a);let l=new L().addVectors(s.target,o),c=1-Math.exp(-n*3.6);this.camera.position.distanceTo(l)>.008?this.camera.position.lerp(l,c):this.camera.position.copy(l),this.camera.lookAt(s.target),this.camera.updateMatrixWorld();let d=1-Math.exp(-n*5.5);if(Math.abs(this.arrowAngle-this.arrowTarget)>.002?this.arrowAngle+=(this.arrowTarget-this.arrowAngle)*d:this.arrowAngle=this.arrowTarget,this.arrowGroup&&(this.arrowGroup.rotation.y=this.arrowAngle),this.gems)for(let u=0;u<this.gems.length;u++){let h=this.gems[u];h.mesh.rotation.y+=n*.35,h.mat.emissiveIntensity=.35+.15*Math.sin(t*1.3+u*1.4)}if(this.handTileObjects.length>0){let u=1-Math.exp(-n*15);for(let h of this.handTileObjects){let p=h.userData.tileId,g=0;p===this.selectedTileId?g=.17:p===this.hoveredTileId&&(g=.055),h.userData.lift+=(g-h.userData.lift)*u,h.position.y=h.userData.baseY+h.userData.lift}}if(this.selectionMarker.visible){let u=this.selectedTileId!=null?this.handMap.get(this.selectedTileId):null;u&&(this.selectionMarker.position.x=u.position.x,this.selectionMarker.position.z=u.position.z,this.selectionMarker.material.opacity=.68+.18*Math.sin(t*4.2))}if(this.lastDiscardMarker.visible&&(this.lastDiscardMarker.material.opacity=.33+.13*Math.sin(t*2.6+.5)),this.dust){let u=this.dust.geometry.attributes.position.array;for(let h=0;h<this.dustData.length;h++){let p=this.dustData[h],g=p.y+t*p.speed*(this.reducedMotion?0:1);g>7.8&&(g=.2+(g-.2)%7.6),u[h*3]=p.x+Math.sin(t*.32+p.phase)*p.sway,u[h*3+1]=g,u[h*3+2]=p.z+Math.cos(t*.25+p.phase)*p.sway*.7}this.dust.geometry.attributes.position.needsUpdate=!0}if(this.lampLights)for(let u of this.lampLights){let h=.88+.12*Math.sin(t*2.1+u.phase)*Math.sin(t*.8+u.phase*2);u.orbMat.emissiveIntensity=2.9*h+.2,u.haloMat.opacity=.68*h+.12,u.light.intensity=42*h}this.renderer.render(this.scene,this.camera)}};var Tp="maj_audio_prefs_v1",xl=i=>440*2**((i-69)/12),bl=i=>Math.min(1,Math.max(0,Number(i)||0)),R1={Dmaj9:{bass:38,pad:[57,61,64,66]},Bm9:{bass:35,pad:[57,59,62,66]},Em9:{bass:40,pad:[55,59,62,66]},A13:{bass:33,pad:[55,59,61,66]},"F#m9":{bass:30,pad:[56,61,64,69]},A7sus:{bass:33,pad:[55,62,64,69]},Gmaj9:{bass:31,pad:[54,59,62,66]}},I1=["Dmaj9","Bm9","Em9","A13","F#m9","Bm9","Em9","A7sus","Dmaj9","Bm9","Gmaj9","A13","F#m9","Bm9","Em9","A7sus"],P1=[[[0,69,2,.78],[2,71,1,.7],[3,74,3,.8],[6,78,1,.66],[8,76,2,.76],[10,74,2,.7],[12,69,3,.68]],[[0,71,2,.76],[2,74,1,.68],[3,76,3,.76],[6,78,2,.72],[8,81,2,.78],[10,78,1,.66],[11,76,3,.7],[14,74,1,.6]],[[0,76,2,.76],[2,74,1,.66],[3,71,3,.72],[6,69,1,.62],[7,71,1,.66],[8,74,2,.74],[10,76,2,.7],[12,78,2,.74],[14,76,1,.66],[15,74,1,.6]],[[0,73,2,.76],[2,71,1,.68],[3,69,3,.7],[6,66,2,.64],[8,64,2,.66],[10,66,1,.66],[11,69,1,.68],[12,71,2,.7],[14,69,2,.64]],[[0,66,2,.72],[2,69,1,.66],[3,73,3,.74],[6,76,1,.68],[7,78,1,.74],[8,76,2,.72],[10,73,1,.64],[11,69,3,.68],[14,71,1,.64]],[[0,74,3,.76],[3,76,1,.68],[4,78,2,.74],[6,76,1,.66],[7,74,1,.68],[8,71,2,.72],[10,69,2,.64],[12,71,1,.66],[13,74,1,.68],[14,76,2,.72]],[[0,78,2,.78],[2,76,1,.7],[3,74,3,.72],[6,71,2,.66],[8,74,2,.7],[10,76,1,.68],[11,78,2,.74],[13,81,2,.78],[15,78,1,.64]],[[0,76,3,.76],[3,74,1,.66],[4,71,2,.7],[6,69,1,.64],[7,71,1,.66],[8,73,2,.74],[10,76,2,.72],[12,78,1,.7],[13,76,3,.74]],[[0,74,2,.8],[2,76,1,.68],[3,78,2,.76],[5,81,1,.72],[6,78,1,.66],[7,76,1,.68],[8,74,3,.76],[11,69,1,.62],[12,71,1,.66],[13,74,3,.72]],[[0,78,2,.78],[2,76,1,.68],[3,74,2,.72],[5,71,1,.66],[6,74,1,.66],[7,76,1,.68],[8,78,2,.76],[10,81,2,.76],[12,78,3,.72],[15,76,1,.6]],[[0,74,2,.76],[2,71,1,.66],[3,74,2,.72],[5,76,1,.66],[6,78,2,.74],[8,81,2,.76],[10,78,1,.68],[11,76,3,.72],[14,74,2,.66]],[[0,76,2,.76],[2,73,1,.68],[3,69,2,.66],[5,71,1,.66],[6,73,2,.74],[8,74,1,.68],[9,76,1,.7],[10,78,2,.76],[12,76,2,.72],[14,73,2,.64]],[[0,69,2,.68],[2,73,1,.66],[3,76,3,.74],[6,78,2,.76],[8,76,1,.68],[9,73,1,.66],[10,69,2,.66],[12,71,1,.64],[13,73,1,.66],[14,76,2,.7]],[[0,74,2,.74],[2,76,1,.68],[3,78,3,.76],[6,81,2,.78],[8,78,1,.7],[9,76,1,.68],[10,74,2,.72],[12,71,2,.66],[14,74,2,.66]],[[0,76,2,.74],[2,78,1,.68],[3,76,1,.66],[4,74,3,.72],[7,71,1,.64],[8,74,1,.66],[9,76,1,.68],[10,78,2,.74],[12,76,2,.72],[14,74,2,.66]],[[0,71,2,.7],[2,74,1,.66],[3,76,3,.74],[6,78,1,.7],[7,76,1,.68],[8,73,2,.72],[10,69,2,.64],[12,71,1,.64],[13,73,1,.66],[14,76,2,.7]]],L1=["Gmaj9","Em9","Cmaj9","Dadd9","Bm7","Em7","Cmaj9","Dsus2"],k1={Gmaj9:{bass:31,pad:[54,59,62,66],tones:[66,71,74,78]},Em9:{bass:40,pad:[55,59,62,66],tones:[67,71,74,78]},Cmaj9:{bass:36,pad:[52,55,59,62],tones:[64,67,71,74]},Dadd9:{bass:38,pad:[54,57,62,66],tones:[66,69,74,76]},Bm7:{bass:35,pad:[54,57,59,62],tones:[66,69,71,74]},Em7:{bass:40,pad:[55,59,62,67],tones:[67,71,74,79]},Dsus2:{bass:38,pad:[57,62,64,69],tones:[69,74,76,81]}},D1=[[[0,74,4,.64],[4,76,2,.54],[6,79,4,.58],[10,78,2,.5],[12,74,4,.52]],[[0,76,4,.6],[4,74,2,.5],[6,71,4,.54],[10,69,2,.5],[12,71,4,.52]],[[0,79,4,.62],[4,76,2,.52],[6,74,2,.5],[8,72,4,.5],[12,76,4,.54]],[[0,78,4,.58],[4,76,2,.5],[6,74,4,.54],[10,69,2,.48],[12,74,4,.52]],[[0,71,4,.56],[4,74,2,.5],[6,78,4,.58],[10,76,2,.5],[12,74,4,.52]],[[0,76,4,.56],[4,79,2,.52],[6,78,4,.56],[10,76,2,.5],[12,71,4,.52]],[[0,76,4,.58],[4,79,2,.52],[6,84,4,.56],[10,83,2,.5],[12,79,4,.54]],[[0,81,4,.56],[4,78,2,.5],[6,74,4,.52],[10,76,2,.5],[12,74,4,.5]]];function Jt(i,e,t){for(let n of t)i.push({inst:e,...n})}function N1(){{let t=[];for(let n=0;n<16;n++){let s=n*16,r=R1[I1[n]];for(let a of r.pad)Jt(t,"pad",[{step:s,midi:a,dur:16,vel:.052}]);Jt(t,"bass",[{step:s,midi:r.bass,dur:5,vel:.56},{step:s+6,midi:r.bass,dur:2,vel:.33},{step:s+8,midi:n%4===3?r.bass+7:r.bass,dur:4,vel:.45},{step:s+12,midi:n%2===1?r.bass+7:r.bass,dur:3,vel:.35}]);for(let[a,o,l,c]of P1[n])Jt(t,"pluck",[{step:s+a,midi:o,dur:l,vel:c}]);for(let a=0;a<16;a++){let o=a%4===2?.125:a%2===0?.055:.025;Jt(t,"shaker",[{step:s+a,vel:o}])}Jt(t,"kick",[{step:s,vel:.28},{step:s+8,vel:.22}]),Jt(t,"rim",[{step:s+4,vel:.14},{step:s+12,vel:.125}]),n%4===0&&Jt(t,"bell",[{step:s,midi:r.pad[3]+12,dur:12,vel:.095},{step:s+8,midi:r.pad[2]+12,dur:8,vel:.07}]),n===15&&Jt(t,"rim",[{step:s+14,vel:.1},{step:s+15,vel:.12}])}this._shanghai={key:"shanghai",name:"\u591C\u4E0A\u6D77 \xB7 \u96C0\u8E8D",caption:"\u57CE\u5E02\u7235\u58EB \xB7 92 BPM",bpm:92,steps:256,events:t}}{let t=[],n=[0,1,2,3,2,1,2,1];for(let s=0;s<8;s++){let r=s*16,a=k1[L1[s]];for(let o of a.pad)Jt(t,"pad",[{step:r,midi:o,dur:16,vel:.06}]);Jt(t,"bass",[{step:r,midi:a.bass,dur:8,vel:.45},{step:r+8,midi:s%2===1?a.bass+7:a.bass,dur:7,vel:.3}]),n.forEach((o,l)=>{Jt(t,"pluck",[{step:r+l*2,midi:a.tones[o],dur:3,vel:[.4,.28,.34,.27,.36,.28,.33,.25][l]}])});for(let[o,l,c,d]of D1[s])Jt(t,"pluck",[{step:r+o,midi:l,dur:c,vel:d}]);Jt(t,"kick",[{step:r,vel:.15},{step:r+8,vel:.11}]),Jt(t,"rim",[{step:r+4,vel:.06},{step:r+12,vel:.055}]);for(let o of[2,6,10,14])Jt(t,"shaker",[{step:r+o,vel:.038}]);if(s%2===0){let o=[86,83,84,86][s/2]??86;Jt(t,"bell",[{step:r+8,midi:o,dur:12,vel:.075}])}}this._moon={key:"moon",name:"\u6708\u4E0B\u7389\u76E4",caption:"\u570B\u98A8\u6C1B\u570D \xB7 72 BPM",bpm:72,steps:128,events:t}}}function Ep(i){let e=Array.from({length:i.steps},()=>[]);for(let t of i.events)t.step>=0&&t.step<i.steps&&e[t.step].push(t);return{...i,byStep:e}}var _l=class{constructor(){this.ctx=null,this.musicOn=!0,this.sfxOn=!0,this.musicVolume=.46,this.sfxVolume=.72,this.trackId="shanghai",this.timer=null,this.currentStep=0,this.nextTime=0,this.tracks={},this.available=!1,this._listeners=new Set,this._unlockBound=!1,this._loadPrefs(),N1.call(this),this.tracks.shanghai=Ep(this._shanghai),this.tracks.moon=Ep(this._moon),this._bindUnlock()}onChange(e){return this._listeners.add(e),()=>this._listeners.delete(e)}_emit(){for(let e of this._listeners)try{e(this.getState())}catch{}}getState(){return{available:this.available,ready:!!this.ctx,running:this.ctx?.state==="running",musicOn:this.musicOn,sfxOn:this.sfxOn,musicVolume:this.musicVolume,sfxVolume:this.sfxVolume,trackId:this.trackId,trackName:this.tracks[this.trackId]?.name||""}}_loadPrefs(){try{let e=localStorage.getItem(Tp);if(!e)return;let t=JSON.parse(e);t&&typeof t=="object"&&(typeof t.musicOn=="boolean"&&(this.musicOn=t.musicOn),typeof t.sfxOn=="boolean"&&(this.sfxOn=t.sfxOn),typeof t.musicVolume=="number"&&(this.musicVolume=bl(t.musicVolume)),typeof t.sfxVolume=="number"&&(this.sfxVolume=bl(t.sfxVolume)),(t.trackId==="shanghai"||t.trackId==="moon")&&(this.trackId=t.trackId))}catch{}}_savePrefs(){try{localStorage.setItem(Tp,JSON.stringify({musicOn:this.musicOn,sfxOn:this.sfxOn,musicVolume:this.musicVolume,sfxVolume:this.sfxVolume,trackId:this.trackId}))}catch{}}_bindUnlock(){if(this._unlockBound)return;this._unlockBound=!0;let e=()=>{this.unlock().catch(()=>{})};document.addEventListener("pointerdown",e,{capture:!0,passive:!0}),document.addEventListener("keydown",e,{capture:!0})}async unlock(){if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return this.available=!1,this._emit(),!1;try{this._initContext(new e),this.available=!0}catch(t){return console.warn("Web Audio unavailable:",t),this.available=!1,this._emit(),!1}}if(this.ctx.state==="suspended")try{await this.ctx.resume()}catch{}return this._applyVolumes(),this.musicOn&&this._ensureScheduler(),this._emit(),this.ctx.state==="running"}_initContext(e){this.ctx=e,this.master=e.createGain(),this.master.gain.value=.9,this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-18,this.compressor.knee.value=16,this.compressor.ratio.value=3,this.compressor.attack.value=.008,this.compressor.release.value=.24,this.master.connect(this.compressor),this.compressor.connect(e.destination),this.musicGain=e.createGain(),this.musicGain.gain.value=0,this.musicGain.connect(this.master),this.musicIn=e.createGain(),this.musicIn.gain.value=1,this.musicIn.connect(this.musicGain),this.convolver=e.createConvolver(),this.convolver.buffer=this._makeImpulse(2.6,2.8),this.musicWet=e.createGain(),this.musicWet.gain.value=.36,this.musicIn.connect(this.convolver),this.convolver.connect(this.musicWet),this.musicWet.connect(this.musicGain),this.sfxGain=e.createGain(),this.sfxGain.gain.value=0,this.sfxGain.connect(this.master);let t=e.sampleRate,n=e.createBuffer(1,t,e.sampleRate),s=n.getChannelData(0);for(let r=0;r<t;r++)s[r]=Math.random()*2-1;this.noiseBuffer=n,document.addEventListener("visibilitychange",()=>{document.hidden?this._stopScheduler():this.ctx&&this.ctx.state==="running"&&this.musicOn&&this._ensureScheduler()})}_makeImpulse(e=2.4,t=2.8){let n=this.ctx.sampleRate,s=Math.floor(n*e),r=this.ctx.createBuffer(2,s,n);for(let a=0;a<2;a++){let o=r.getChannelData(a),l=0;for(let c=0;c<s;c++){let d=c/s,u=Math.random()*2-1;l=l*.55+u*.45,o[c]=l*(1-d)**t*(c<n*.012?c/(n*.012):1)}}return r}_applyVolumes(){if(!this.ctx)return;let e=this.ctx.currentTime,t=this.musicOn?this.musicVolume:0,n=this.sfxOn?this.sfxVolume:0;this.musicGain.gain.setTargetAtTime(t,e,.045),this.sfxGain.gain.setTargetAtTime(n,e,.03)}async setMusicEnabled(e){this.musicOn=!!e,this._savePrefs(),this.musicOn?this.ctx?(this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{}),this._applyVolumes(),this._ensureScheduler()):await this.unlock():(this._stopScheduler(),this._applyVolumes()),this._emit()}toggleMusic(){return this.setMusicEnabled(!this.musicOn)}async setSfxEnabled(e){this.sfxOn=!!e,this.sfxOn&&!this.ctx&&await this.unlock(),this._applyVolumes(),this._savePrefs(),this._emit()}toggleSfx(){return this.setSfxEnabled(!this.sfxOn)}setMusicVolume(e){this.musicVolume=bl(e),this._applyVolumes(),this._savePrefs(),this._emit()}setSfxVolume(e){this.sfxVolume=bl(e),this._applyVolumes(),this._savePrefs(),this._emit()}async setTrack(e){!this.tracks[e]||e===this.trackId||(this.trackId=e,this.currentStep=0,this._savePrefs(),this.musicOn&&this.ctx&&(this.timer?this.nextTime=this.ctx.currentTime+.08:this._ensureScheduler()),this._emit())}_ensureScheduler(){!this.ctx||this.timer||document.hidden||!this.musicOn||this.ctx.state==="running"&&(this.nextTime=Math.max(this.nextTime,this.ctx.currentTime+.07),this.nextTime<this.ctx.currentTime+.02&&(this.nextTime=this.ctx.currentTime+.07),this.timer=setInterval(()=>this._schedulerTick(),28))}_stopScheduler(){this.timer&&(clearInterval(this.timer),this.timer=null)}_schedulerTick(){let e=this.ctx,t=this.tracks[this.trackId];if(!e||!t||e.state!=="running"||!this.musicOn)return;this.nextTime<e.currentTime&&(this.nextTime=e.currentTime+.065);let n=60/t.bpm/4,s=0;for(;this.nextTime<e.currentTime+.16&&s<32;){s++;let r=this.currentStep%t.steps,a=t.byStep[r];if(a)for(let o of a)try{this._scheduleMusicEvent(o,this.nextTime,n,t)}catch{}this.nextTime+=n,this.currentStep=(r+1)%t.steps}}_scheduleMusicEvent(e,t,n,s){let r=(e.dur||2)*n;switch(e.inst){case"pad":this._playPad(e.midi,t,r,e.vel);break;case"bass":this._playBass(e.midi,t,r,e.vel);break;case"pluck":this._playPluck(e.midi,t,r,e.vel);break;case"bell":this._playBell(e.midi,t,e.vel,Math.max(.9,r));break;case"kick":this._playKick(t,e.vel);break;case"shaker":this._playShaker(t,e.vel);break;case"rim":this._playRim(t,e.vel);break;default:break}}_osc(e,t,n,s,r,a=0){let o=this.ctx.createOscillator();return o.type=e,o.frequency.setValueAtTime(t,n),a&&o.detune.setValueAtTime(a,n),o.connect(r),o.start(n),o.stop(s),o}_playPad(e,t,n,s){let r=this.ctx,a=xl(e),o=r.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(s,t+Math.min(.65,n*.3)),o.gain.setValueAtTime(s,t+Math.max(.05,n-.08)),o.gain.exponentialRampToValueAtTime(1e-4,t+n+1.05),o.connect(this.musicIn);let l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=870,l.Q.value=.35,l.connect(o),this._osc("triangle",a,t,t+n+1.08,l,-4),this._osc("triangle",a,t,t+n+1.08,l,4);let c=r.createGain();c.gain.value=.38,c.connect(l),this._osc("sine",a,t,t+n+1.08,c)}_playPluck(e,t,n,s){let r=this.ctx,a=xl(e),o=r.createGain(),l=s*.3,c=Math.max(.55,n*1.6+.28);o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(l,t+.008),o.gain.exponentialRampToValueAtTime(1e-4,t+c),o.connect(this.musicIn);let d=r.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(3e3,t),d.frequency.exponentialRampToValueAtTime(1400,t+c),d.Q.value=.6,d.connect(o);let u=this._osc("triangle",a,t,t+c+.04,d);u.detune.setValueAtTime(3,t),u.detune.exponentialRampToValueAtTime(0,t+.1);let h=r.createGain();h.gain.value=.16,h.connect(d),this._osc("sine",a*2,t,t+c+.04,h);let p=r.createGain();p.gain.value=.035,p.connect(d),this._osc("sine",a*3,t,t+Math.min(c,.6),p)}_playBell(e,t,n,s=1.5){let r=this.ctx,a=xl(e),o=r.createGain(),l=Math.max(1.2,s);o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(n*.55,t+.006),o.gain.exponentialRampToValueAtTime(1e-4,t+l),o.connect(this.musicIn),this._osc("sine",a,t,t+l+.05,o);let c=r.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(n*.17,t+.004),c.gain.exponentialRampToValueAtTime(1e-4,t+l*.55),c.connect(this.musicIn),this._osc("sine",a*2.76,t,t+l*.6,c);let d=r.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.linearRampToValueAtTime(n*.07,t+.004),d.gain.exponentialRampToValueAtTime(1e-4,t+l*.32),d.connect(this.musicIn),this._osc("sine",a*5.4,t,t+l*.38,d)}_playBass(e,t,n,s){let r=this.ctx,a=xl(e),o=r.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.linearRampToValueAtTime(s*.52,t+.02),o.gain.linearRampToValueAtTime(s*.34,t+Math.min(.3,n*.8)),o.gain.setValueAtTime(s*.34,t+Math.max(.03,n-.06)),o.gain.exponentialRampToValueAtTime(1e-4,t+n+.16),o.connect(this.musicIn);let l=r.createBiquadFilter();l.type="lowpass",l.frequency.value=420,l.Q.value=.6,l.connect(o),this._osc("sine",a,t,t+n+.18,l);let c=r.createGain();c.gain.value=.22,c.connect(l),this._osc("triangle",a,t,t+n+.18,c)}_playKick(e,t){let n=this.ctx,s=n.createOscillator();s.type="sine",s.frequency.setValueAtTime(118,e),s.frequency.exponentialRampToValueAtTime(43,e+.13);let r=n.createGain();r.gain.setValueAtTime(1e-4,e),r.gain.linearRampToValueAtTime(t*.62,e+.008),r.gain.exponentialRampToValueAtTime(1e-4,e+.27),s.connect(r),r.connect(this.musicIn),s.start(e),s.stop(e+.3)}_noiseSource(e,t){let n=this.ctx.createBufferSource();return n.buffer=this.noiseBuffer,n.loop=!0,n.start(t,Math.random()*.5,e+.03),n}_playShaker(e,t){let n=this.ctx,s=this._noiseSource(.075,e),r=n.createBiquadFilter();r.type="highpass",r.frequency.value=5600;let a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t*.85,e+.012),a.gain.exponentialRampToValueAtTime(1e-4,e+.065),s.connect(r),r.connect(a),a.connect(this.musicIn)}_playRim(e,t){let n=this.ctx,s=this._noiseSource(.07,e),r=n.createBiquadFilter();r.type="bandpass",r.frequency.value=1700,r.Q.value=2.2;let a=n.createGain();a.gain.setValueAtTime(1e-4,e),a.gain.linearRampToValueAtTime(t*.9,e+.004),a.gain.exponentialRampToValueAtTime(1e-4,e+.055),s.connect(r),r.connect(a),a.connect(this.musicIn);let o=n.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(t*.28,e+.003),o.gain.exponentialRampToValueAtTime(1e-4,e+.06),o.connect(this.musicIn),this._osc("triangle",880,e,e+.07,o)}_sfxTone({freq:e,to:t,type:n="sine",dur:s=.2,attack:r=.005,gain:a=.15,delay:o=0,filterFreq:l=null,q:c=.8}){let d=this.ctx,u=d.currentTime+o,h=d.createOscillator();h.type=n,h.frequency.setValueAtTime(e,u),t&&h.frequency.exponentialRampToValueAtTime(Math.max(20,t),u+s);let p=d.createGain();if(p.gain.setValueAtTime(1e-4,u),p.gain.linearRampToValueAtTime(a,u+r),p.gain.exponentialRampToValueAtTime(1e-4,u+s+.02),l){let g=d.createBiquadFilter();g.type="lowpass",g.frequency.value=l,g.Q.value=c,h.connect(g),g.connect(p)}else h.connect(p);p.connect(this.sfxGain),h.start(u),h.stop(u+s+.05)}_sfxNoise({dur:e=.07,type:t="bandpass",freq:n=1800,toFreq:s=null,q:r=.9,gain:a=.18,attack:o=.003,delay:l=0}){let c=this.ctx,d=c.currentTime+l,u=this._noiseSource(e+.02,d),h=c.createBiquadFilter();h.type=t,h.frequency.setValueAtTime(n,d),s&&h.frequency.exponentialRampToValueAtTime(s,d+e),h.Q.value=r;let p=c.createGain();p.gain.setValueAtTime(1e-4,d),p.gain.linearRampToValueAtTime(a,d+o),p.gain.exponentialRampToValueAtTime(1e-4,d+e),u.connect(h),h.connect(p),p.connect(this.sfxGain)}_sfxClack(e=0,t=1,n=.26){this._sfxNoise({dur:.055,freq:1550*t,toFreq:900*t,q:1.1,gain:n,delay:e}),this._sfxTone({freq:210*t,to:105*t,dur:.07,gain:n*.75,delay:e}),this._sfxNoise({dur:.03,type:"highpass",freq:3600,gain:n*.35,delay:e+.008})}_sfxPluck(e,t,n=.45,s=.12,r="triangle"){this._sfxTone({freq:e,type:r,dur:n,gain:s,delay:t,attack:.006,filterFreq:3600}),this._sfxTone({freq:e*2,type:"sine",dur:n*.55,gain:s*.25,delay:t,attack:.004})}playSfx(e,t={}){if(!(!this.sfxOn||!this.ctx||this.ctx.state!=="running"))try{switch(e){case"click":this._sfxTone({freq:760,to:620,type:"sine",dur:.055,gain:.07}),this._sfxNoise({dur:.025,type:"highpass",freq:3e3,gain:.035});break;case"select":this._sfxClack(0,1.65,.115),this._sfxTone({freq:1040,to:880,dur:.06,gain:.035,type:"sine"});break;case"discard":this._sfxClack(0,.94+Math.random()*.1,.29);break;case"draw":this._sfxNoise({dur:.07,freq:800,toFreq:2600,q:.7,gain:.065}),this._sfxTone({freq:1320,dur:.045,gain:.03,type:"sine",delay:.02});break;case"deal":{[74,78,81,86,90].forEach((s,r)=>this._sfxPluck(440*2**((s-69)/12),r*.055,.32,.085)),this._sfxNoise({dur:.3,type:"highpass",freq:2500,gain:.05,attack:.03});break}case"peng":this._sfxClack(0,.9,.32),this._sfxClack(.09,1,.2),this._sfxPluck(293.66,.02,.34,.11),this._sfxPluck(440,.07,.36,.1),this._sfxPluck(587.33,.12,.42,.1);break;case"gang":this._sfxTone({freq:108,to:46,dur:.32,gain:.28,type:"sine"}),this._sfxClack(0,.78,.34),this._sfxClack(.12,.9,.25),this._sfxNoise({dur:.5,freq:1900,toFreq:5200,type:"bandpass",q:.6,gain:.07,attack:.025}),this._sfxPluck(392,.1,.5,.11);break;case"chow":this._sfxClack(0,1.3,.18),this._sfxPluck(523.25,0,.25,.085),this._sfxPluck(659.25,.07,.28,.085),this._sfxPluck(783.99,.14,.32,.09);break;case"hu":case"win":{let n=t&&t.soft?.62:1;[523.25,659.25,783.99,1046.5,1318.5,1567.98].forEach((r,a)=>{this._sfxPluck(r,a*.07,.58,.12*n),this._sfxTone({freq:r*2,type:"sine",dur:.32,gain:.023*n,delay:a*.07+.004})}),this._sfxTone({freq:130.81,type:"triangle",dur:1.3,gain:.12*n,attack:.02,delay:.02}),this._sfxTone({freq:196,type:"sine",dur:1.25,gain:.085*n,attack:.03,delay:.02}),this._sfxTone({freq:261.63,type:"triangle",dur:1.2,gain:.065*n,attack:.04,delay:.02}),this._sfxNoise({dur:1.1,type:"highpass",freq:4200,gain:.035*n,attack:.12});break}case"drawgame":this._sfxTone({freq:392,dur:.5,gain:.09,type:"sine"}),this._sfxTone({freq:329.63,dur:.6,gain:.08,type:"sine",delay:.2}),this._sfxNoise({dur:.6,freq:700,toFreq:220,q:.5,gain:.06});break;case"turn":this._sfxTone({freq:1174.66,dur:.28,gain:.055,type:"sine"}),this._sfxTone({freq:1760,dur:.3,gain:.035,type:"sine",delay:.055});break;case"join":this._sfxPluck(659.25,0,.28,.08),this._sfxPluck(880,.09,.36,.085);break;case"tick":this._sfxTone({freq:1300,dur:.032,gain:.04,type:"square",filterFreq:2600});break;case"error":this._sfxTone({freq:170,to:120,dur:.14,gain:.11,type:"sawtooth",filterFreq:700}),this._sfxTone({freq:150,to:105,dur:.16,gain:.09,type:"sawtooth",filterFreq:650,delay:.1});break;default:break}}catch{}}};var Q2=Object.freeze([0,8,9,17,18,26,27,28,29,30,31,32,33]),eS=Object.freeze(Array.from({length:34},(i,e)=>{let t=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u4E03","\u516B","\u4E5D"];return e<9?`${t[e]}\u842C`:e<18?`${t[e-9]}\u7B52`:e<27?`${t[e-18]}\u689D`:e<31?`${["\u6771","\u5357","\u897F","\u5317"][e-27]}\u98A8`:["\u767D","\u767C","\u4E2D"][e-31]}));var U1=["\u6771","\u5357","\u897F","\u5317"],O1=["\u4E2D","\u767C","\u767D"];var Sd=["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u4E03","\u516B","\u4E5D"],kt=Object.freeze(Array.from({length:34},(i,e)=>e<9?`${Sd[e]}\u842C`:e<18?`${Sd[e-9]}\u7B52`:e<27?`${Sd[e-18]}\u689D`:e<31?U1[e-27]+"\u98A8":O1[e-31]));function xn(i){return Math.floor(i/4)}function Gs(i){let e=new Array(34).fill(0);for(let t of i)e[xn(t)]++;return e}var Ap=Object.freeze([0,8,9,17,18,26,27,28,29,30,31,32,33]);function F1(i,e){let t=i,n=0;function s(r,a,o,l){for(;r<34&&t[r]===0;)r++;if(r>=34){let c=Math.min(o,Math.max(0,e-a)),d=2*a+c+(l?1:0);d>n&&(n=d);return}if(t[r]--,s(r,a,o,l),t[r]++,t[r]>=3&&a<e&&(t[r]-=3,s(r,a+1,o,l),t[r]+=3),a<e&&r<27&&r%9<=6&&t[r+1]>0&&t[r+2]>0&&(t[r]--,t[r+1]--,t[r+2]--,s(r,a+1,o,l),t[r]++,t[r+1]++,t[r+2]++),t[r]>=2&&(t[r]-=2,l||s(r,a,o,!0),a+o<e&&s(r,a,o+1,l),t[r]+=2),a+o<e&&r<27){let c=r%9;c<=7&&t[r+1]>0&&(t[r]--,t[r+1]--,s(r,a,o+1,l),t[r]++,t[r+1]++),c<=6&&t[r+2]>0&&(t[r]--,t[r+2]--,s(r,a,o+1,l),t[r]++,t[r+2]++)}}return s(0,0,0,!1),2*e-n}function B1(i){let e=0;for(let t=0;t<34;t++){let n=i[t];if(!n)continue;let s=Math.floor(n/3),r=n%3;if(e+=s*6,r===2)e+=3;else if(r===1)if(t<27){let a=t%9;e+=a>=2&&a<=6?1.4:.7}else e+=.15}for(let t=0;t<27;t++)t%9<=7&&i[t]>0&&i[t+1]>0&&(e+=.9),t%9<=6&&i[t]>0&&i[t+2]>0&&(e+=.45);return e}function Cp(i,e=0,t=Math.random,n=5){let s=n-e,r=Gs(i),a=[];for(let h=0;h<34;h++){if(r[h]===0)continue;r[h]--;let p=F1(r,s),g=B1(r);r[h]++,a.push({t:h,shanten:p,flex:g})}a.sort((h,p)=>h.shanten!==p.shanten?h.shanten-p.shanten:p.flex-h.flex);let o=a[0].shanten,l=a[0].flex,c=a.filter(h=>h.shanten===o&&h.flex>=l-.75),d=c[Math.floor(t()*c.length)]||a[0];if(c.length===1&&t()<.06&&a.length>1){let h=a.find(p=>p!==d&&p.shanten===o);h&&(d=h)}return i.find(h=>xn(h)===d.t)??i[i.length-1]}function xt(i,e){return Array.from({length:e},()=>i)}function Md(i){let e=new Array(34).fill(0);for(let t of i)e[t]++;return e}function z1(i){let e=[...i.targetTypes].sort((r,a)=>r-a),t=Md(e);if(e.length!==17)throw new Error(`Lesson ${i.id} must have 17 target tiles.`);if(t.some(r=>r>4))throw new Error(`Lesson ${i.id} exceeds four copies of a tile.`);let n=[...e];for(let r of i.drawQueue){let a=n.lastIndexOf(r);if(a===-1)throw new Error(`Lesson ${i.id} drawQueue tile not in target.`);n.splice(a,1)}n.push(...i.junkTypes),n.sort((r,a)=>r-a);let s=Md(n);if(n.length!==17)throw new Error(`Lesson ${i.id} must have 17 starting tiles.`);if(s.some(r=>r>4))throw new Error(`Lesson ${i.id} start exceeds four copies.`);for(let r=0;r<34;r++)if(s[r]+Md(i.drawQueue)[r]>4)throw new Error(`Lesson ${i.id} has too many copies of type ${r}.`);for(let r of i.junkTypes)if(t[r]!==0)throw new Error(`Lesson ${i.id} junk tile ${r} is part of the target.`);return{...i,targetTypes:e,targetCounts:t,startTypes:n,startCounts:s,drawQueue:[...i.drawQueue],junkTypes:[...i.junkTypes]}}var H1=[{id:"thirteen_orphans",name:"\u5341\u4E09\u5E7A",english:"THIRTEEN ORPHANS",tier:"\u50B3\u8AAA\u7D1A\u30FB\u7279\u6B8A\u548C\u724C",tai:32,accent:"jade",description:"\u4E48\u4E5D\u8207\u5B57\u724C\u5168\u54E1\u5230\u9F4A\uFF1A\u5341\u4E09\u7A2E\u5404\u4F86\u4E00\u5F35\uFF0C\u518D\u6E4A\u56DB\u5F35\u91CD\u8907\u724C\u3002",goal:"\u96C6\u9F4A\u4E00\u842C\u3001\u4E5D\u842C\u3001\u4E00\u7B52\u3001\u4E5D\u7B52\u3001\u4E00\u689D\u3001\u4E5D\u689D\u3001\u6771\u5357\u897F\u5317\u4E2D\u767C\u767D\uFF1B\u672C\u5C40\u4EE5\u6771\u3001\u5357\u3001\u4E2D\u3001\u767C\u5404\u591A\u4E00\u5F35\u70BA\u76EE\u6A19\u3002",ruleNote:"\u5341\u4E09\u5E7A\u662F\u7279\u6B8A\u548C\u724C\uFF0C\u4E0D\u5FC5\u6E4A\u4E94\u526F\u9762\u5B50\uFF1B\u5B78\u5802\u8207\u7C21\u6613\u6A21\u5F0F\u4E2D\u4E0D\u8A2D\u5403\u3001\u78B0\u3001\u69D3\u3002",tips:["\u5148\u8A8D\u8B58 13 \u7A2E\u4E48\u4E5D\u8207\u5B57\u724C\uFF1A\u4E48\u4E5D\u662F\u6BCF\u500B\u82B1\u8272\u7684 1 \u8207 9\uFF0C\u5B57\u724C\u662F\u6771\u5357\u897F\u5317\u4E2D\u767C\u767D\u3002","\u8D77\u624B\u5148\u628A\u56DB\u842C\u3001\u4E94\u7B52\u3001\u516D\u689D\u9019\u4E09\u5F35\u666E\u901A\u724C\u6253\u6389\uFF0C\u5176\u4ED6\u4E48\u4E5D\u8207\u5B57\u724C\u5168\u90E8\u7559\u4E0B\u3002","\u597D\u904B\u6478\u724C\u6703\u9001\u4F86\u4E00\u7B52\u3001\u4E5D\u689D\u3001\u767D\u677F\uFF1B\u6BCF\u6478\u5230\u4E00\u5F35\u5C31\u518D\u6253\u51FA\u4E00\u5F35\u666E\u901A\u724C\uFF0C17 \u5F35\u5230\u9F4A\u5C31\u81EA\u6478\uFF01"],targetTypes:[...Ap,27,28,31,32],drawQueue:[9,26,33],junkTypes:[3,12,23],patternName:"\u5341\u4E09\u5E7A"},{id:"big_four_winds",name:"\u5927\u56DB\u559C",english:"BIG FOUR WINDS",tier:"\u50B3\u8AAA\u7D1A\u30FB\u56DB\u559C",tai:32,accent:"crimson",description:"\u6771\u5357\u897F\u5317\u56DB\u7D44\u98A8\u523B\u5168\u6536\u9F4A\uFF0C\u52A0\u4E0A\u4E00\u7D44\u523B\u5B50\u8207\u4E00\u5C0D\u773C\u775B\uFF0C\u662F\u5B57\u724C\u7684\u6975\u81F4\u5927\u724C\u3002",goal:"\u6536\u96C6\u6771\u6771\u6771\u3001\u5357\u5357\u5357\u3001\u897F\u897F\u897F\u3001\u5317\u5317\u5317\u56DB\u7D44\u523B\u5B50\uFF0C\u518D\u642D\u4E2D\u4E2D\u4E2D\u8207\u767C\u767C\u4E00\u5C0D\u3002",ruleNote:"\u5927\u56DB\u559C +32 \u53F0\uFF0C\u8207\u5C0F\u56DB\u559C\u4E0D\u91CD\u8907\u8A08\uFF1B\u5927\u56DB\u559C\uFF0F\u5C0F\u56DB\u559C\u4E5F\u4E0D\u53E6\u8A08\u5708\u98A8\u523B\u8207\u9580\u98A8\u523B\u3002",tips:["\u6771\u3001\u5357\u3001\u897F\u3001\u5317\u5404\u4E09\u5F35\u5C31\u662F\u56DB\u7D44\u98A8\u523B\uFF1B\u8D77\u624B\u5DF2\u6709\u6771\u6771\u6771\u3001\u5357\u5357\u5357\u3001\u4E2D\u4E2D\u4E2D\uFF0C\u4EE5\u53CA\u767C\u767C\u4E00\u5C0D\u3002","\u5148\u6253\u51FA\u56DB\u842C\u6216\u767D\u677F\uFF0C\u628A\u4E0D\u5C6C\u65BC\u76EE\u6A19\u7684\u724C\u6E05\u6389\uFF1B\u897F\u98A8\u8207\u5317\u98A8\u5404\u9084\u7F3A\u4E00\u5F35\u3002","\u597D\u904B\u6478\u724C\u6703\u9001\u4F86\u897F\u98A8\u3001\u5317\u98A8\uFF1B\u88DC\u9F4A\u56DB\u7D44\u98A8\u523B\uFF0C\u6309\u300C\u81EA\u6478\u300D\u5B8C\u6210\u5927\u56DB\u559C\uFF01"],targetTypes:[...xt(27,3),...xt(28,3),...xt(29,3),...xt(30,3),...xt(31,3),...xt(32,2)],drawQueue:[29,30],junkTypes:[33,3],patternName:"\u5927\u56DB\u559C"},{id:"little_four_winds",name:"\u5C0F\u56DB\u559C",english:"LITTLE FOUR WINDS",tier:"\u7F55\u898B\u7D1A\u30FB\u56DB\u559C",tai:16,accent:"gold",description:"\u4E09\u7D44\u98A8\u523B\u52A0\u4E0A\u4E00\u5C0D\u98A8\u724C\u773C\u775B\uFF0C\u7B2C\u56DB\u7A2E\u98A8\u724C\u6210\u5C0D\uFF0C\u540C\u6A23\u662F\u96E3\u5F97\u4E00\u898B\u7684\u5927\u724C\u3002",goal:"\u6536\u96C6\u6771\u6771\u6771\u3001\u5357\u5357\u5357\u3001\u897F\u897F\u897F\u4E09\u7D44\u98A8\u523B\uFF0C\u5317\u5317\u6210\u5C0D\uFF0C\u518D\u642D\u4E2D\u4E2D\u4E2D\u8207\u767C\u767C\u767C\u3002",ruleNote:"\u5C0F\u56DB\u559C +16 \u53F0\uFF0C\u8207\u5927\u56DB\u559C\u4E0D\u91CD\u8907\u8A08\uFF1B\u5927\u56DB\u559C\uFF0F\u5C0F\u56DB\u559C\u4E5F\u4E0D\u53E6\u8A08\u5708\u98A8\u523B\u8207\u9580\u98A8\u523B\u3002",tips:["\u5C0F\u56DB\u559C\u9700\u8981\u4E09\u7D44\u98A8\u523B\uFF0C\u52A0\u4E0A\u4E00\u5C0D\u98A8\u724C\u7576\u773C\u775B\uFF1B\u6771\u3001\u5357\u3001\u897F\u5404\u6709\u4E09\u5F35\uFF0C\u5317\u98A8\u4E00\u5C0D\u3002","\u8D77\u624B\u5DF2\u63A5\u8FD1\u5B8C\u6210\uFF0C\u5148\u6253\u51FA\u56DB\u842C\u6216\u4E94\u7B52\uFF0C\u7559\u4E0B\u6240\u6709\u5B57\u724C\u3002","\u597D\u904B\u6478\u724C\u6703\u9001\u4F86\u897F\u98A8\u3001\u7D05\u4E2D\uFF1B\u628A\u6700\u5F8C\u5169\u7D44\u523B\u5B50\u88DC\u9F4A\uFF0C\u81EA\u6478\u5B8C\u6210\u5C0F\u56DB\u559C\uFF01"],targetTypes:[...xt(27,3),...xt(28,3),...xt(29,3),...xt(30,2),...xt(31,3),...xt(32,3)],drawQueue:[29,31],junkTypes:[3,12],patternName:"\u5C0F\u56DB\u559C"},{id:"big_three_dragons",name:"\u5927\u4E09\u5143",english:"BIG THREE DRAGONS",tier:"\u7D93\u5178\u7D1A\u30FB\u4E09\u5143",tai:8,accent:"plum",description:"\u4E2D\u3001\u767C\u3001\u767D\u4E09\u7D44\u7BAD\u523B\u5168\u5230\u9F4A\uFF0C\u518D\u914D\u4E0A\u6771\u98A8\u3001\u5357\u98A8\u5169\u7D44\u523B\u5B50\u8207\u897F\u98A8\u4E00\u5C0D\u3002",goal:"\u96C6\u9F4A\u7D05\u4E2D\u3001\u767C\u8CA1\u3001\u767D\u677F\u5404\u4E09\u5F35\uFF0C\u52A0\u4E0A\u6771\u6771\u6771\u3001\u5357\u5357\u5357\uFF0C\u897F\u98A8\u6210\u5C0D\u3002",ruleNote:"\u5927\u4E09\u5143 +8 \u53F0\uFF1B\u6BCF\u7D44\u4E09\u5143\u724C\u523B\u53E6\u8A08 +1 \u53F0\uFF0C\u5BE6\u969B\u53F0\u6578\u4EE5\u7D50\u7B97\u70BA\u6E96\u3002",tips:["\u5927\u4E09\u5143\u5C31\u662F\u4E2D\u3001\u767C\u3001\u767D\u4E09\u7A2E\u7BAD\u724C\u90FD\u5404\u6536\u96C6\u4E09\u5F35\uFF1B\u7BAD\u724C\u53EA\u80FD\u9760\u81EA\u5DF1\u6478\u6210\u523B\u5B50\u3002","\u8D77\u624B\u5DF2\u6709\u767C\u767C\u767C\u3001\u767D\u767D\u767D\u3001\u6771\u6771\u6771\uFF1B\u5148\u6253\u51FA\u56DB\u842C\u8207\u4E5D\u7B52\u9019\u4E9B\u666E\u901A\u724C\u3002","\u597D\u904B\u6478\u724C\u6703\u9001\u4F86\u7D05\u4E2D\u3001\u5357\u98A8\uFF1B\u628A\u7D05\u8272\u4E2D\u5B57\u6E4A\u6210\u523B\u5B50\uFF0C\u518D\u88DC\u5357\u98A8\uFF0C\u81EA\u6478\u5B8C\u6210\u5927\u4E09\u5143\uFF01"],targetTypes:[...xt(27,3),...xt(28,3),...xt(29,2),...xt(31,3),...xt(32,3),...xt(33,3)],drawQueue:[31,28],junkTypes:[3,17],patternName:"\u5927\u4E09\u5143"},{id:"all_honors",name:"\u5B57\u4E00\u8272",english:"ALL HONORS",tier:"\u7D93\u5178\u7D1A\u30FB\u5B57\u724C",tai:8,accent:"ocean",description:"\u6574\u526F\u724C\u53EA\u7528\u6771\u5357\u897F\u5317\u4E2D\u767C\u767D\uFF0C\u6C92\u6709\u4EFB\u4F55\u842C\u3001\u7B52\u3001\u689D\uFF1B\u672C\u5C40\u540C\u6642\u6311\u6230\u5C0F\u4E09\u5143\u3002",goal:"\u5168\u624B\u5B57\u724C\uFF1A\u6771\u6771\u6771\u3001\u5357\u5357\u5357\u3001\u897F\u897F\u897F\u3001\u4E2D\u4E2D\u4E2D\u3001\u767C\u767C\u767C\uFF0C\u52A0\u4E0A\u767D\u767D\u4E00\u5C0D\u3002",ruleNote:"\u5B57\u4E00\u8272 +8 \u53F0\uFF1B\u6B64\u5C40\u53E6\u542B\u78B0\u78B0\u80E1\u3001\u5C0F\u4E09\u5143\u8207\u4E09\u5143\u724C\u523B\uFF0C\u5BE6\u969B\u53F0\u6578\u4EE5\u7D50\u7B97\u70BA\u6E96\u3002",tips:["\u5B57\u4E00\u8272\u4EE3\u8868 17 \u5F35\u5168\u90E8\u662F\u5B57\u724C\uFF0C\u4E00\u5F35\u6578\u5B57\u724C\u90FD\u4E0D\u7559\u3002","\u8D77\u624B\u5DF2\u6709\u6771\u3001\u5357\u3001\u897F\u4E09\u7D44\u98A8\u523B\u8207\u767C\u8CA1\u523B\u5B50\uFF1B\u628A\u56DB\u842C\u3001\u4E5D\u7B52\u6253\u6389\u5C31\u5C0D\u4E86\u3002","\u597D\u904B\u6478\u724C\u6703\u9001\u4F86\u7D05\u4E2D\u3001\u767D\u677F\uFF1B\u4E2D\u3001\u767C\u6210\u523B\u52A0\u4E0A\u767D\u677F\u4E00\u5C0D\uFF0C\u81EA\u6478\u5B8C\u6210\u5B57\u4E00\u8272\uFF01"],targetTypes:[...xt(27,3),...xt(28,3),...xt(29,3),...xt(31,3),...xt(32,3),...xt(33,2)],drawQueue:[31,33],junkTypes:[3,17],patternName:"\u5B57\u4E00\u8272"},{id:"full_flush",name:"\u6E05\u4E00\u8272",english:"FULL FLUSH",tier:"\u7D93\u5178\u7D1A\u30FB\u55AE\u8272",tai:8,accent:"ink",description:"\u6574\u526F\u724C\u53EA\u7A7F\u540C\u4E00\u7A2E\u82B1\u8272\uFF1A\u4E00\u842C\u5230\u4E5D\u842C\u5168\u7528\u4E0A\uFF0C\u6C92\u6709\u4EFB\u4F55\u7B52\u3001\u689D\u6216\u5B57\u724C\u3002",goal:"\u53EA\u7528\u842C\u5B50\u5B8C\u6210\uFF1A\u4E00\u842C \xD74\u3001\u4E8C\u842C\u3001\u4E09\u842C\u3001\u56DB\u842C\u3001\u4E94\u842C \xD74\u3001\u516D\u842C\u3001\u4E03\u842C\u3001\u516B\u842C\u3001\u4E5D\u842C \xD73\u3002",ruleNote:"\u6E05\u4E00\u8272 +8 \u53F0\uFF1B\u6B64\u5C40\u70BA\u842C\u5B50\u6E05\u4E00\u8272\uFF0C\u4E0D\u8A2D\u82B1\u724C\u3002",tips:["\u6E05\u4E00\u8272\uFF0B\u9580\u6E05\u81EA\u6478\u81F3\u5C11 12 \u53F0\uFF1B\u5148\u628A\u6771\u98A8\u3001\u7D05\u4E2D\u9019\u4E9B\u4E0D\u662F\u842C\u5B50\u7684\u724C\u6253\u6389\u3002","\u8D77\u624B\u5DF2\u6709\u5169\u7D44\u523B\u5B50\u8207\u5169\u7D44\u9806\u5B50\u7684\u96DB\u5F62\uFF1B\u4E00\u842C\u5230\u4E5D\u842C\u90FD\u7559\u8457\uFF0C\u88DC\u5230\u4E8C\u842C\u3001\u4E03\u842C\u5C31\u5B8C\u6210\u4E86\u3002","\u597D\u904B\u6478\u724C\u6703\u9001\u4F86\u4E8C\u842C\u3001\u4E03\u842C\uFF1B\u5148\u628A\u5169\u5F35\u96DC\u724C\u6253\u6389\uFF0C\u518D\u6478\u724C\u81EA\u6478\u5B8C\u6210\u6E05\u4E00\u8272\uFF01"],targetTypes:[...xt(0,4),1,2,3,...xt(4,4),5,6,7,...xt(8,3)],drawQueue:[1,6],junkTypes:[27,31],patternName:"\u6E05\u4E00\u8272"}],wd=Object.freeze(H1.map(i=>Object.freeze(z1(i)))),mS=new Map(wd.map(i=>[i.id,i]));function yl(i,e){let t=Gs(i),n=0,s=0,r=[];for(let a=0;a<34;a++){let o=e?.[a]||0;if(s+=o,o===0)continue;let l=t[a]||0;n+=Math.min(l,o);for(let c=l;c<o;c++)r.push(a)}return{matched:n,total:s,missing:r,complete:n===s}}function Td(i,e,t){let n=Gs(i),s=xn(t);return n[s]>0&&n[s]<=(e?.[s]||0)}function Rp(i,e){let t=Gs(i),n=[];for(let s=0;s<34;s++){let r=e?.[s]||0;t[s]>r&&n.push({type:s,junk:r===0,excess:t[s]-r})}return n.sort((s,r)=>Number(r.junk)-Number(s.junk)||r.excess-s.excess||s.type-r.type),n.length?n[0].type:null}var Ed=[{id:"jade",label:"\u7FE0\u7389"},{id:"crimson",label:"\u80ED\u8102"},{id:"gold",label:"\u938F\u91D1"},{id:"plum",label:"\u591C\u6885"},{id:"ocean",label:"\u6EC4\u6D77"},{id:"ink",label:"\u58A8\u7389"}],Ws=[{id:"manni",name:"\u66FC\u59AE",title:"\u512A\u96C5\u5929\u540E",quote:"\u624B\u6C23\u4E0D\u662F\u7B49\u4F86\u7684\uFF0C\u662F\u6478\u51FA\u4F86\u7684\u3002",avatar:"ai:manni",style:"\u83EF\u9E97\u679C\u65B7\uFF0C\u64C5\u9577\u6C23\u52E2\u5341\u8DB3\u7684\u78B0\u724C\u3002"},{id:"dabao",name:"\u5927\u5BF6",title:"\u958B\u5FC3\u7B11\u5320",quote:"\u8F38\u8D0F\u653E\u5169\u65C1\uFF0C\u7B11\u8072\u64FA\u4E2D\u592E\u3002",avatar:"ai:dabao",style:"\u7B11\u88E1\u85CF\u5200\uFF0C\u7E3D\u5728\u6B61\u7B11\u8072\u4E2D\u6E4A\u6210\u597D\u724C\u3002"},{id:"zhou",name:"\u5468\u5148\u751F",title:"\u5112\u96C5\u667A\u8005",quote:"\u724C\u54C1\u898B\u4EBA\u54C1\uFF0C\u6162\u6162\u4F86\u6BD4\u8F03\u5FEB\u3002",avatar:"ai:zhou",style:"\u6C89\u8457\u51B7\u975C\uFF0C\u6BCF\u4E00\u5F35\u724C\u90FD\u7B97\u5F97\u525B\u525B\u597D\u3002"},{id:"honghong",name:"\u7D05\u7D05",title:"\u9B3C\u99AC\u65B0\u661F",quote:"\u4ECA\u5929\u7684\u624B\u6C23\uFF0C\u8DDF\u6211\u7684\u904B\u52E2\u4E00\u6A23\u65FA\uFF01",avatar:"ai:honghong",style:"\u53E4\u9748\u7CBE\u602A\uFF0C\u4E0D\u6309\u724C\u7406\u51FA\u724C\u7684\u9A5A\u559C\u6D3E\u3002"}],Pp=Object.fromEntries(Ws.map(i=>[i.id,i]));function G1(i){return Pp[i]||Ws[0]}function vi(i,e,t="#2a1a16",n=!1){return n?`<path d="M${i-5} ${e} Q${i} ${e-4} ${i+5} ${e}" fill="none" stroke="${t}" stroke-width="2" stroke-linecap="round"/>`:`<ellipse cx="${i}" cy="${e}" rx="2.4" ry="3" fill="${t}"/><circle cx="${i-.8}" cy="${e-1}" r="0.8" fill="#fff"/>`}var Ip={manni:`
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
    ${vi(50,58,"#2e1b1a")}
    ${vi(70,58,"#2e1b1a",!0)}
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
    ${vi(49,59,"#2b1a16",!0)}
    ${vi(71,59,"#2b1a16",!0)}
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
    ${vi(49,62,"#261a25")}
    ${vi(71,62,"#261a25")}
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
    ${vi(50,58,"#281a18")}
    ${vi(70,58,"#281a18",!0)}
    <path d="M59 62 Q57 66 61 66" fill="none" stroke="#c9947a" stroke-width="1.3" stroke-linecap="round"/>
    <path d="M52 73 Q60 80 68 73 Q60 84 52 73Z" fill="#b82d3a"/>
    <path d="M55 75 Q60 77.2 65 75" fill="none" stroke="#fff3de" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M30 66 l6 6 -6 6 -6 -6Z" fill="#f2c361"/><path d="M90 66 l6 6 -6 6 -6 -6Z" fill="#f2c361"/>
    <g transform="translate(88 25) rotate(16)"><path d="M0 -7 Q2 -2 7 0 Q2 2 0 7 Q-2 2 -7 0 Q-2 -2 0 -7Z" fill="#f8de9e"/></g>
  </svg>`};function Si(i){let e=G1(i);return`<span class="ai-portrait ai-portrait--${e.id}" aria-hidden="true">${Ip[e.id]||Ip.manni}</span>`}var V1=new Set(Ed.map(i=>i.id));function Ad(i){return V1.has(i)?i:"jade"}function Vs(i,e="\u96C0",t=""){let n=Ad(i),s=String(e||"\u96C0").trim(),r=Array.from(s)[0]||"\u96C0";return`<span class="seal-avatar seal-avatar--${n} ${t}"><span class="seal-ring"></span><span class="seal-glyph">${Ve(r.toUpperCase())}</span></span>`}function sa(i,e=""){if(!i)return Vs("jade","\u96C0",e);let t=String(i.avatar||"");return t.startsWith("ai:")?Si(t.slice(3)):i.id&&Pp[i.id]&&!i.account?Si(i.id):Vs(t,i.name||i.nickname||"\u96C0",e)}function Ve(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}var $s=["\u9752\u9F8D\u968A","\u6731\u96C0\u968A"],ra=["jade","crimson"],Lp=[[0,2],[1,3]],W1=["\u6771\u5E2D","\u5357\u5E2D","\u897F\u5E2D","\u5317\u5E2D"],$1=[["\u80E1\u724C\u5E95\u53F0","+1"],["\u9580\u6E05\u81EA\u6478","+3"],["\u9580\u6E05","+1"],["\u81EA\u6478","+1"],["\u78B0\u78B0\u80E1\uFF08\u5168\u523B\uFF09","+4"],["\u5341\u4E09\u5E7A\uFF08\u7279\u6B8A\u548C\u724C\uFF09","+32"],["\u5927\u56DB\u559C","+32"],["\u5C0F\u56DB\u559C","+16"],["\u6DF7\u4E00\u8272","+4"],["\u6E05\u4E00\u8272","+8"],["\u5B57\u4E00\u8272","+8"],["\u5C0F\u4E09\u5143","+4"],["\u5927\u4E09\u5143","+8"],["\u4E09\u5143\u724C\u523B","\u6BCF\u7D44 +1"],["\u5708\u98A8\u523B\uFF0F\u9580\u98A8\u523B","\u5404 +1"],["\u69D3\u4E0A\u958B\u82B1","+1"],["\u6D77\u5E95\u6488\u6708\uFF0F\u6CB3\u5E95\u6488\u9B5A","+1"],["\u5929\u80E1","+8"]],X1={"arrow-right":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',"arrow-left":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6"/></svg>',user:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/></svg>',lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>',music:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',volume:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 8c1.5 1.5 2 3 2 4s-.5 2.5-2 4M19.5 5.5C22 8 22.5 10 22.5 12s-.5 4-3 6.5"/></svg>',"volume-off":'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>',sliders:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>',copy:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',crown:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 4l4.5 8L21 8l-2 11H5z"/></svg>',robot:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="4"/><path d="M12 4v4M8 14h.01M16 14h.01M9 17h6"/><circle cx="12" cy="3.5" r="1"/></svg>',rotate:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/></svg>',book:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14"/></svg>',exit:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M9 12h11M15 8l5 4-5 4"/></svg>',logout:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>',close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 6.5"/></svg>',spark:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c.6 6 2.5 8.4 9 10-6.5 1.6-8.4 4-9 10-.6-6-2.5-8.4-9-10 6.5-1.6 8.4-4 9-10Z"/></svg>',chevron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>',users:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.5 2.8 3.5 6"/></svg>',coin:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v10M9 9.5c0-1 1.3-1.8 3-1.8s3 .8 3 1.8-1.3 1.8-3 1.8-3 .8-3 1.8 1.3 1.8 3 1.8 3-.8 3-1.8"/></svg>',clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>',tile:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M9 8h6M9 12.5h6M12 7v11"/></svg>',info:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/></svg>',tip:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 21h4M8.5 15C7 13.5 6 11.8 6 9.5a6 6 0 0 1 12 0c0 2.3-1 4-2.5 5.5-.7.7-1 1.2-1 2h-5c0-.8-.3-1.3-1-2Z"/></svg>'};function oe(i,e=""){return`<span class="icon ${e}" aria-hidden="true">${X1[i]||""}</span>`}function Xs(i){let e=Number(i)||0;return e>0?`+${e}`:String(e)}function Ml(i=""){return`<div class="brand brand--${i||"full"}">
    <span class="brand-seal" aria-hidden="true"><span>\u96C0</span></span>
    <span class="brand-words"><b>\u6478\u9B5A\u4E09\u7F3A\u4E00</b><small>STAR MAHJONG 3D</small></span>
  </div>`}function qs(i){return i?sa(i):Vs("jade","\u96C0")}function Cd(i,e=!1){let t=i,n=t.trackId;return`
    <button class="sound-btn ${t.musicOn?"is-on":"is-off"}" id="bgm-toggle" data-action="toggle-bgm" aria-pressed="${t.musicOn}" title="${t.musicOn?"\u66AB\u505C\u80CC\u666F\u97F3\u6A02":"\u64AD\u653E\u80CC\u666F\u97F3\u6A02"}">
      <span class="sound-btn__glyph">${t.musicOn?oe("music"):oe("volume-off")}</span>
      <span class="sound-btn__eq" aria-hidden="true"><i></i><i></i><i></i></span>
      <span class="sr-only">\u80CC\u666F\u97F3\u6A02</span>
    </button>
    <button class="sound-btn ${t.sfxOn?"is-on":"is-off"}" id="sfx-toggle" data-action="toggle-sfx" aria-pressed="${t.sfxOn}" title="${t.sfxOn?"\u95DC\u9589\u97F3\u6548":"\u958B\u555F\u97F3\u6548"}">
      <span class="sound-btn__glyph">${t.sfxOn?oe("volume"):oe("volume-off")}</span>
      <span class="sr-only">\u97F3\u6548</span>
    </button>
    <button class="sound-btn sound-btn--more ${e?"is-active":""}" id="audio-panel-toggle" data-action="toggle-audio-panel" aria-expanded="${e}" title="\u914D\u6A02\u8207\u97F3\u91CF">
      ${oe("sliders")}
      <span class="sr-only">\u914D\u6A02\u8207\u97F3\u91CF</span>
    </button>
    <div class="audio-popover ${e?"is-open":""}" id="audio-popover" role="dialog" aria-label="\u914D\u6A02\u8207\u97F3\u91CF\u8A2D\u5B9A">
      <div class="audio-popover__head"><span>\u97F3\u97FF\u63A7\u5236\u53F0</span><button class="mini-x" data-action="toggle-audio-panel" aria-label="\u95DC\u9589">${oe("close")}</button></div>
      <div class="audio-popover__now"><span class="now-dot"></span><div><b>${Ve(t.trackName||"\u539F\u5275\u914D\u6A02")}</b><small>\u539F\u5275\u914D\u6A02\u30FB\u5373\u6642\u5408\u6210\u30FB\u7121\u5916\u90E8\u97F3\u6A94</small></div></div>
      <div class="track-list" role="radiogroup" aria-label="\u80CC\u666F\u97F3\u6A02\u66F2\u76EE">
        <button class="track-option ${n==="shanghai"?"is-selected":""}" data-action="set-track" data-track="shanghai" role="radio" aria-checked="${n==="shanghai"}">
          <span class="track-option__num">A</span><span><b>\u591C\u4E0A\u6D77 \xB7 \u96C0\u8E8D</b><small>\u57CE\u5E02\u7235\u58EB \xB7 92 BPM</small></span><span class="track-option__check">${n==="shanghai"?oe("check"):""}</span>
        </button>
        <button class="track-option ${n==="moon"?"is-selected":""}" data-action="set-track" data-track="moon" role="radio" aria-checked="${n==="moon"}">
          <span class="track-option__num">B</span><span><b>\u6708\u4E0B\u7389\u76E4</b><small>\u570B\u98A8\u6C1B\u570D \xB7 72 BPM</small></span><span class="track-option__check">${n==="moon"?oe("check"):""}</span>
        </button>
      </div>
      <label class="volume-row"><span>${oe("music")} \u80CC\u666F\u97F3\u6A02</span><output>${Math.round(t.musicVolume*100)}</output><input type="range" id="music-volume" data-audio-volume="music" min="0" max="100" value="${Math.round(t.musicVolume*100)}" aria-label="\u80CC\u666F\u97F3\u6A02\u97F3\u91CF"></label>
      <label class="volume-row"><span>${oe("volume")} \u904A\u6232\u97F3\u6548</span><output>${Math.round(t.sfxVolume*100)}</output><input type="range" id="sfx-volume" data-audio-volume="sfx" min="0" max="100" value="${Math.round(t.sfxVolume*100)}" aria-label="\u97F3\u6548\u97F3\u91CF"></label>
      <div class="audio-popover__foot"><button class="switch-pill ${t.musicOn?"is-on":""}" data-action="toggle-bgm">\u80CC\u666F\u97F3\u6A02 <b>${t.musicOn?"\u958B":"\u95DC"}</b></button><button class="switch-pill ${t.sfxOn?"is-on":""}" data-action="toggle-sfx">\u97F3\u6548 <b>${t.sfxOn?"\u958B":"\u95DC"}</b></button></div>
    </div>`}function kp(i){let e=i.authMode==="register",t=i.authDraft||{},n=Ad(t.avatar||"jade"),s=t.nickname||"\u96C0";return`<div class="landing">
    <header class="landing-top">
      ${Ml("landing")}
      <div class="landing-top__note"><span class="live-pip"></span><span>\u661F\u5149\u724C\u684C\u30FB\u73FE\u6B63\u958B\u5C40</span></div>
    </header>
    <main class="landing-main">
      <section class="hero-copy" aria-label="\u6478\u9B5A\u4E09\u7F3A\u4E00">
        <div class="hero-kicker"><span class="hero-kicker__line"></span><span>3D MAHJONG\u30FB\u4ECA\u591C\u958B\u684C</span></div>
        <h1 class="hero-title">
          <span class="hero-title__line">\u6478\u9B5A</span>
          <span class="hero-title__line hero-title__line--indent">\u4E09\u7F3A\u4E00<span class="hero-seal" aria-hidden="true">\u96C0</span></span>
        </h1>
        <div class="hero-en"><span>STAR</span><i></i><span>MAHJONG</span><i></i><span>3D</span></div>
        <p class="hero-lead">\u4E00\u684C\u56DB\u5496\uFF0C\u661F\u5149\u5C0D\u6C7A\u3002<br>\u5E36\u4E0A\u968A\u53CB\u5750\u4E0A\u7FE0\u7D68\u724C\u684C\uFF0C\u6216\u8207\u660E\u661F\u724C\u624B\u904E\u62DB\u2014\u2014<br><em>\u4ECA\u665A\uFF0C\u96C0\u738B\u6703\u662F\u8AB0\uFF1F</em></p>
        <div class="hero-tags"><span>3D \u6C89\u6D78\u724C\u684C</span><span>2v2 \u597D\u53CB\u7D44\u968A</span><span>\u539F\u5275\u5834\u666F\u914D\u6A02</span></div>
        <div class="hero-stars-row">
          ${Ws.map(r=>`<div class="hero-star-chip"><span class="hero-star-chip__avatar">${Si(r.id)}</span><span><b>${r.name}</b><small>${r.title}</small></span></div>`).join("")}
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
            <span class="input-wrap">${oe("user")}<input id="auth-account" name="account" type="text" value="${Ve(t.account||"")}" placeholder="3\u201316 \u4F4D\u4E2D\u82F1\u6587\u3001\u6578\u5B57\u6216\u5E95\u7DDA" maxlength="16" autocomplete="username" autocapitalize="none" spellcheck="false" required></span>
          </label>
          ${e?`<label class="field"><span class="field__label">\u724C\u684C\u66B1\u7A31 <small>\u5225\u4EBA\u6703\u770B\u5230\u7684\u540D\u5B57</small></span><span class="input-wrap">${oe("spark")}<input id="auth-nickname" name="nickname" type="text" value="${Ve(t.nickname||"")}" placeholder="2\u201312 \u500B\u5B57\uFF0C\u4F8B\u5982\uFF1A\u591C\u4E0A\u6D77\u5C0F\u96C0" maxlength="12" autocomplete="nickname" required></span></label>`:""}
          <div class="field-row">
            <label class="field">
              <span class="field__label">\u5BC6\u78BC</span>
              <span class="input-wrap">${oe("lock")}<input id="auth-password" name="password" type="password" placeholder="${e?"\u81F3\u5C11 6 \u500B\u5B57\u5143":"\u8ACB\u8F38\u5165\u5BC6\u78BC"}" maxlength="64" autocomplete="${e?"new-password":"current-password"}" required></span>
            </label>
            ${e?`<label class="field"><span class="field__label">\u78BA\u8A8D\u5BC6\u78BC</span><span class="input-wrap">${oe("lock")}<input id="auth-password2" name="password2" type="password" placeholder="\u518D\u8F38\u5165\u4E00\u6B21" maxlength="64" autocomplete="new-password" required></span></label>`:""}
          </div>
          ${e?`<div class="avatar-pick">
                  <div class="avatar-pick__head"><span class="field__label">\u96C0\u5370\u982D\u50CF</span><small>\u9078\u4E00\u500B\u4EE3\u8868\u4F60\u7684\u984F\u8272</small></div>
                  <div class="avatar-pick__row" id="avatar-picker" role="radiogroup" aria-label="\u96C0\u5370\u982D\u50CF">
                    ${Ed.map(r=>`<button type="button" class="avatar-choice ${r.id===n?"is-active":""}" data-action="pick-avatar" data-avatar="${r.id}" role="radio" aria-checked="${r.id===n}" title="${r.label}">${Vs(r.id,s)}<span>${r.label}</span></button>`).join("")}
                  </div>
                </div>`:""}
          <div class="form-error ${i.authError?"is-visible":""}" id="auth-error" role="alert">${i.authError?oe("info")+Ve(i.authError):""}</div>
          <button type="submit" class="btn btn--gold btn--xl btn--full auth-submit" id="auth-submit" ${i.authBusy?"disabled":""}>
            ${i.authBusy?'<span class="spinner spinner--dark"></span><span>\u6B63\u5728\u70BA\u4F60\u5B89\u6392\u5E2D\u4F4D\u2026</span>':`<span>${e?"\u9818\u53D6\u5E2D\u4F4D\u30FB\u514D\u8CBB\u958B\u73A9":"\u56DE\u5230\u724C\u684C"}</span>${oe("arrow-right")}`}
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
  </div>`}function Dp(i,e=""){return i?`<header class="app-header">
    <div class="app-header__left">
      ${Ml("mini")}
      ${e?`<span class="header-sub">${Ve(e)}</span>`:""}
    </div>
    <div class="app-header__right">
      <div class="user-chip">
        <span class="user-chip__avatar">${sa({avatar:i.avatar,name:i.nickname,id:i.id})}</span>
        <span class="user-chip__copy"><b>${Ve(i.nickname)}</b><small>${Ve(i.rank?.name||"\u96C0\u58EB")}\u30FB${i.stats?.wins||0} \u52DD</small></span>
      </div>
      <span class="coin-chip" title="\u96C0\u5E63">${oe("coin")}<b>${Number(i.coins||0).toLocaleString("en-US")}</b></span>
      <button class="logout-btn" data-action="logout" title="\u767B\u51FA">${oe("logout")}<span class="logout-btn__label">\u767B\u51FA</span></button>
    </div>
  </header>`:""}function q1(){let i=Ws.filter(e=>e.id!=="manni");return`<article class="mode-card mode-card--solo">
    <div class="mode-card__top"><span class="mode-index">01</span><span class="mode-kind">${oe("spark")} \u55AE\u4EBA \xB7 \u5C0D\u96FB\u8166</span></div>
    <div class="mode-card__art mode-card__art--solo" aria-hidden="true">
      <span class="tile-float tile-float--a">\u767C</span><span class="tile-float tile-float--b">\u4E2D</span><span class="tile-float tile-float--c">\u6771</span>
      <span class="mode-card__orb"></span>
    </div>
    <h2>\u55AE\u4EBA\u724C\u5C40</h2>
    <p class="mode-desc">\u4F60 \xD7 \u4E09\u4F4D\u660E\u661F\u724C\u624B\u3002\u6C92\u6709\u968A\u53CB\u3001\u6C92\u6709\u85C9\u53E3\uFF0C\u4ECA\u665A\u4E00\u500B\u4EBA\u6BBA\u51FA\u91CD\u570D\u3002</p>
    <div class="mode-roster">
      <div class="roster-avatars">${i.map(e=>`<span>${Si(e.id)}</span>`).join("")}<span class="roster-you">\u4F60</span></div>
      <small>\u5927\u5BF6\u30FB\u5468\u5148\u751F\u30FB\u7D05\u7D05 \u966A\u4F60\u6478\u724C</small>
    </div>
    <div class="mode-meta"><span>${oe("tile")} 16 \u5F35\u53F0\u7063\u898F\u5247</span><span>${oe("clock")} \u7D04 5\u201310 \u5206\u9418</span></div>
    <button class="btn btn--jade btn--full btn--lg" data-action="start-solo"><span>\u7ACB\u5373\u5165\u684C</span>${oe("arrow-right")}</button>
  </article>`}function Y1(i){let e={avatar:i.avatar,name:i.nickname,id:i.id};return`<article class="mode-card mode-card--practice">
    <div class="mode-card__top"><span class="mode-index">02</span><span class="mode-kind">${oe("users")} 2v2 \xB7 \u7D44\u968A\u7DF4\u7FD2</span></div>
    <div class="mode-card__art mode-card__art--practice" aria-hidden="true">
      <span class="mode-ring"></span><span class="mode-word">\u9ED8\u5951</span>
    </div>
    <h2>\u7D44\u968A\u7DF4\u7FD2</h2>
    <p class="mode-desc">\u8207\u66FC\u59AE\u4E26\u80A9\u4F5C\u6230\uFF0C\u5C0D\u6297\u5927\u5BF6\u548C\u7D05\u7D05\u3002\u5148\u8DDF\u660E\u661F\u968A\u53CB\u57F9\u990A\u9ED8\u5951\uFF0C\u518D\u53BB\u627E\u771F\u4EBA\u724C\u53CB\u958B\u623F\u3002</p>
    <div class="versus-strip">
      <div class="versus-side versus-side--jade">
        <small>\u9752\u9F8D\u968A\u30FB\u6211\u65B9</small>
        <div class="versus-avatars"><span>${sa(e)}</span><span>${Si("manni")}</span></div>
        <p><b>\u4F60</b> \uFF0B <b>\u66FC\u59AE</b></p>
      </div>
      <span class="versus-vs">VS</span>
      <div class="versus-side versus-side--crimson">
        <small>\u6731\u96C0\u968A\u30FB\u5C0D\u624B</small>
        <div class="versus-avatars"><span>${Si("dabao")}</span><span>${Si("honghong")}</span></div>
        <p><b>\u5927\u5BF6</b> \uFF0B <b>\u7D05\u7D05</b></p>
      </div>
    </div>
    <div class="mode-meta"><span>${oe("tile")} \u5171\u4EAB\u52DD\u8CA0\u6230\u7E3E</span><span>${oe("clock")} \u7D04 5\u201310 \u5206\u9418</span></div>
    <button class="btn btn--crimson btn--full btn--lg" data-action="start-practice"><span>\u8207\u968A\u53CB\u6703\u5408</span>${oe("arrow-right")}</button>
  </article>`}function Z1(i){return`<article class="mode-card mode-card--online">
    <div class="mode-card__top"><span class="mode-index">03</span><span class="mode-kind">${oe("users")} 2v2 \xB7 \u597D\u53CB\u9023\u7DDA</span></div>
    <div class="mode-card__art mode-card__art--online" aria-hidden="true">
      <span class="online-code-deco"><span>A</span><span>8</span><span>K</span><span>6</span></span>
      <span class="mode-card__orb mode-card__orb--gold"></span>
    </div>
    <h2>\u597D\u53CB\u7D44\u968A</h2>
    <p class="mode-desc">\u958B\u4E00\u9593\u79C1\u4EBA\u724C\u623F\uFF0C\u628A\u623F\u865F\u50B3\u7D66\u968A\u53CB\u3002\u7A7A\u4F4D\u53EF\u88DC\u660E\u661F\u6A5F\u5668\u4EBA\uFF0C\u5169\u500B\u4EBA\u4E5F\u80FD\u958B\u6253\u3002</p>
    <form id="join-form" class="join-form" novalidate>
      <label class="sr-only" for="join-code">\u724C\u623F\u4EE3\u865F</label>
      <span class="join-input-wrap">${oe("lock")}<input id="join-code" name="code" type="text" maxlength="4" placeholder="\u8F38\u5165 4 \u78BC\u623F\u865F" value="${Ve(i.joinCode||"")}" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text"></span>
      <button type="submit" class="btn btn--outline-gold join-submit" data-action="join-room">\u52A0\u5165</button>
    </form>
    <div class="join-error ${i.joinError?"is-visible":""}" id="join-error" role="alert">${i.joinError?oe("info")+Ve(i.joinError):""}</div>
    <div class="online-divider"><span>\u6216</span></div>
    <button class="btn btn--gold btn--full btn--lg" data-action="create-room"><span>\u5275\u5EFA\u65B0\u724C\u623F</span>${oe("arrow-right")}</button>
    <div class="online-foot-note">${oe("lock")} \u79C1\u4EBA\u623F\u30FB\u623F\u865F\u9080\u8ACB\u30FB\u5373\u6642\u540C\u6B65</div>
  </article>`}function J1(i){let e=i.rank||{name:"\u96C0\u58EB",progress:0,nextName:"\u96C0\u4FE0",nextAt:3},t=i.stats?.wins||0,n=e.nextAt!=null?Math.max(0,e.nextAt-t):0;return`<article class="panel profile-panel">
    <div class="panel-head"><div><span class="eyebrow">MY TABLE</span><h3>\u6211\u7684\u724C\u684C</h3></div><span class="panel-seal">\u5370</span></div>
    <div class="profile-main">
      <div class="profile-avatar">${sa({avatar:i.avatar,name:i.nickname,id:i.id})}<span class="rank-chip">${Ve(e.name)}</span></div>
      <div class="profile-copy">
        <h4>${Ve(i.nickname)}</h4>
        <p>@${Ve(i.account)}</p>
        <div class="rank-progress" title="\u6649\u7D1A\u9032\u5EA6"><div class="rank-progress__bar"><i style="width:${Math.round((e.progress||0)*100)}%"></i></div><small>${e.nextName?`\u518D ${n} \u52DD\u6649\u5347\u300C${Ve(e.nextName)}\u300D`:"\u5DF2\u7AD9\u4E0A\u96C0\u738B\u9802\u5CF0"}</small></div>
      </div>
    </div>
    <div class="stats-grid">
      <div><b>${i.stats?.games||0}</b><span>\u5C0D\u5C40</span></div>
      <div><b>${i.stats?.wins||0}</b><span>\u52DD\u5834</span></div>
      <div><b>${i.stats?.selfDraws||0}</b><span>\u81EA\u6478</span></div>
      <div><b>${i.stats?.bestHand?i.stats.bestHand+" \u53F0":"\u2014"}</b><span>\u6700\u9AD8\u53F0</span></div>
    </div>
    <button class="btn btn--ghost btn--small profile-rules-btn" data-action="open-rules">${oe("book")} \u73A9\u6CD5\u8207\u53F0\u6578\u8868 ${oe("arrow-right")}</button>
  </article>`}function j1(i){let e=i.leaderboard||{users:[],totalUsers:0},t=e.users.length?e.users.slice(0,6).map((n,s)=>{let r=i.user&&n.nickname===i.user.nickname;return`<li class="rank-row ${r?"is-me":""}">
            <span class="rank-no rank-no--${s+1}">${String(s+1).padStart(2,"0")}</span>
            <span class="rank-avatar">${Vs(n.avatar,n.nickname)}</span>
            <span class="rank-copy"><b>${Ve(n.nickname)}${r?"<em>\u4F60</em>":""}</b><small>${Ve(n.tier)}\u30FB${n.games} \u5C40</small></span>
            <span class="rank-wins"><b>${n.wins}</b><small>\u52DD</small></span>
          </li>`}).join(""):`<li class="rank-empty"><span class="empty-crown">${oe("crown")}</span><b>\u865B\u4F4D\u4EE5\u5F85</b><p>\u6210\u70BA\u7B2C\u4E00\u4F4D\u5165\u5EA7\u7684\u96C0\u738B\uFF0C\u628A\u540D\u5B57\u7559\u5728\u699C\u4E0A\u3002</p></li>`;return`<article class="panel leaderboard-panel">
    <div class="panel-head"><div><span class="eyebrow">HALL OF FAME</span><h3>\u96C0\u58C7\u6392\u884C\u699C</h3></div><span class="panel-count">${e.totalUsers||0} \u4F4D\u724C\u53CB</span></div>
    <ol class="rank-list">${t}</ol>
    ${e.users.length?'<p class="panel-footnote">\u4F9D\u52DD\u5834\u6392\u5E8F\u30FB\u6BCF\u5C40\u5373\u6642\u66F4\u65B0</p>':""}
  </article>`}function K1(i){return`<article class="panel guide-panel">
    <div class="panel-head"><div><span class="eyebrow">HOUSE NOTES</span><h3>\u4ECA\u665A\u7684\u96C0\u684C\u6307\u5357</h3></div><span class="panel-seal panel-seal--line">${oe("spark")}</span></div>
    <ul class="guide-list">
      <li><span class="guide-num">\u58F9</span><div><b>16 \u5F35\u53F0\u7063\u9EBB\u5C07</b><p>\u4E94\u526F\u9762\u5B50\u52A0\u4E00\u5C0D\u773C\u775B\u3002\u53EF\u5403\u4E0A\u5BB6\u3001\u78B0\u69D3\u5404\u5BB6\uFF0C\u838A\u5BB6\u9023\u838A\u898F\u5247\u4E00\u6B21\u770B\u61C2\u3002</p></div></li>
      <li><span class="guide-num">\u8CB3</span><div><b>2v2 \u7D44\u968A\u600E\u9EBC\u73A9</b><p>\u6BCF\u968A\u5169\u4EBA\u5171\u4EAB\u52DD\u8CA0\u3002\u968A\u53CB\u80E1\u724C\uFF0C\u4F60\u4E5F\u7B97\u8D0F\uFF1B\u9F4A\u5FC3\u5354\u529B\u628A\u5718\u968A\u5206\u6578\u63A8\u9AD8\u3002</p></div></li>
      <li><span class="guide-num">\u53C3</span><div><b>\u4ECA\u665A\u6B63\u5728\u64AD\u653E</b><p><span data-bind="audio-track">${Ve(i.audioTrack||"\u591C\u4E0A\u6D77 \xB7 \u96C0\u8E8D")}</span>\u3002\u9EDE\u53F3\u4E0A\u89D2\u97F3\u7B26\uFF0C\u53EF\u5207\u63DB\u300A\u6708\u4E0B\u7389\u76E4\u300B\u8207\u8ABF\u6574\u97F3\u91CF\u3002</p></div></li>
    </ul>
    <button class="btn btn--outline-dark btn--small" data-action="open-rules"><span>\u5B8C\u6574\u73A9\u6CD5\u8207\u53F0\u6578\u8868</span>${oe("arrow-right")}</button>
  </article>`}function Q1(){return`<section class="academy-banner" aria-labelledby="academy-banner-title">
    <span class="academy-banner__halo" aria-hidden="true"></span>
    <div class="academy-banner__copy">
      <span class="eyebrow academy-banner__eyebrow"><i>NEW</i> \u5927\u724C\u5B78\u5802\u30FBBIG HAND LAB</span>
      <h2 id="academy-banner-title">\u505A\u5927\u724C\uFF0C\u5148\u5F9E\u5B78\u5802\u958B\u59CB\u3002</h2>
      <p>\u5341\u4E09\u5E7A\u3001\u5927\u56DB\u559C\u3001\u5927\u4E09\u5143\u3001\u5B57\u4E00\u8272\u2026\u2026\u6559\u7DF4\u966A\u4F60\u7559\u724C\u3001\u6478\u724C\uFF0C\u4E00\u6B65\u6B65\u5B8C\u6210\u50B3\u8AAA\u4E2D\u7684\u5927\u724C\u3002</p>
      <div class="academy-banner__chips"><span>\u5341\u4E09\u5E7A +32 \u53F0</span><span>\u5927\u56DB\u559C +32 \u53F0</span><span>\u5927\u4E09\u5143 +8 \u53F0</span><span>\u6E05\u4E00\u8272 +8 \u53F0</span></div>
    </div>
    <div class="academy-banner__show" aria-hidden="true">
      <span class="academy-banner__stamp">\u5927\u724C<br>\u990A\u6210</span>
      <div class="academy-banner__tiles">${[27,28,29,30].map(e=>Sl(e,"mini-tile--academy-show")).join("")}</div>
    </div>
    <div class="academy-banner__actions">
      <button type="button" class="btn btn--gold btn--lg academy-cta" data-action="open-academy" data-mode="learn">
        <span class="academy-cta__main">${oe("book")} \u5B78\u7FD2\u6A21\u5F0F ${oe("arrow-right")}</span>
        <small>\u6559\u7DF4\u966A\u4F60\u9010\u6B65\u5B8C\u6210</small>
      </button>
      <button type="button" class="btn btn--outline-gold btn--lg academy-cta" data-action="open-academy" data-mode="easy">
        <span class="academy-cta__main">${oe("spark")} \u7C21\u6613\u6A21\u5F0F ${oe("arrow-right")}</span>
        <small>\u597D\u904B\u6478\u724C\u30FB\u8F15\u9B06\u505A\u5927\u724C</small>
      </button>
    </div>
  </section>`}function Np(i){let e=i.user;return`<div class="app-shell lobby-shell">
    ${Dp(e,"\u724C\u684C\u5927\u5EF3")}
    <main class="lobby-main">
      <section class="lobby-welcome">
        <div class="lobby-welcome__copy">
          <span class="eyebrow">WELCOME BACK\u30FB\u661F\u5149\u724C\u684C</span>
          <h1>\u665A\u4E0A\u597D\uFF0C<span>${Ve(e.nickname)}</span><em>\u3002</em></h1>
          <p>\u724C\u684C\u5DF2\u7D93\u71B1\u597D\u3002\u5148\u5230\u5927\u724C\u5B78\u5802\u7DF4\u6210\u5341\u4E09\u5E7A\u3001\u5927\u56DB\u559C\uFF0C\u518D\u4E0A\u684C\u55AE\u6311\u660E\u661F\u6216\u8207\u968A\u53CB\u4E00\u8D77\u8D0F\uFF01</p>
        </div>
        <div class="quote-card">
          <span class="quote-card__mark">\u201C</span>
          <p>\u300C${Ve(Ws[0].quote)}\u300D</p>
          <span class="quote-card__by">\u2014 \u66FC\u59AE\u30FB\u512A\u96C5\u5929\u540E</span>
        </div>
      </section>
      ${Q1()}
      <section class="mode-grid" aria-label="\u9078\u64C7\u73A9\u6CD5">
        ${q1()}
        ${Y1(e)}
        ${Z1(i)}
      </section>
      <section class="lobby-lower">
        ${J1(e)}
        ${j1(i)}
        ${K1(i)}
      </section>
    </main>
    <footer class="lobby-footer">
      <span>${Ml("tiny")}</span>
      <p>\u53F0\u7063 16 \u5F35\u9EBB\u5C07\u30FB3D \u6C89\u6D78\u724C\u684C\u30FB\u539F\u5275\u5834\u666F\u914D\u6A02</p>
      <small>\u50C5\u4F9B\u5A1B\u6A02\uFF0C\u4E0D\u6D89\u53CA\u73FE\u91D1\u4EA4\u6613\u3002\u8ACB\u7406\u6027\u5B89\u6392\u904A\u6232\u6642\u9593\u3002</small>
    </footer>
  </div>`}function Up(i,e="",t="mini-tile--lesson"){return`<div class="lesson-hand ${e}">${i.targetTypes.map(n=>Sl(n,t)).join("")}</div>`}function Op(i="learn"){let e=i!=="easy",t=wd.map(n=>`<article class="lesson-card lesson-card--${n.accent}">
    <div class="lesson-card__top"><span class="lesson-card__tier">${Ve(n.tier)}</span><span class="lesson-card__tai">+${n.tai} \u53F0</span></div>
    <div class="lesson-card__title"><h3>${Ve(n.name)}</h3><small>${Ve(n.english)}</small></div>
    <p class="lesson-card__desc">${Ve(n.description)}</p>
    ${Up(n,"lesson-hand--card")}
    <p class="lesson-card__goal">${Ve(n.goal)}</p>
    <button type="button" class="btn ${e?"btn--gold":"btn--outline-gold"} btn--sm lesson-card__start" data-action="start-academy" data-lesson="${n.id}" data-mode="${e?"learn":"easy"}"><span>${e?"\u6559\u7DF4\u5E36\u6211\u7DF4":"\u597D\u904B\u958B\u724C"}\u30FB${Ve(n.name)}</span>${oe("arrow-right")}</button>
  </article>`).join("");return`<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card academy-picker" role="dialog" aria-modal="true" aria-labelledby="academy-picker-title">
      <button type="button" class="modal-close" data-action="close-modal" aria-label="\u95DC\u9589\u5927\u724C\u5B78\u5802">${oe("close")}</button>
      <div class="modal-heading academy-picker__head"><span class="eyebrow">BIG HAND LAB\u30FB\u5927\u724C\u5B78\u5802</span><h2 id="academy-picker-title">${e?"\u9078\u4E00\u526F\u5927\u724C\uFF0C\u6559\u7DF4\u966A\u4F60\u5B8C\u6210\u3002":"\u9078\u4E00\u526F\u5927\u724C\uFF0C\u8F15\u9B06\u505A\u505A\u770B\u3002"}</h2><p>${e?"\u5B78\u7FD2\u6A21\u5F0F\u6703\u9396\u4F4F\u76EE\u6A19\u9700\u8981\u7684\u724C\uFF0C\u53EA\u8B93\u4F60\u6253\u51FA\u591A\u9918\u7684\u724C\uFF1B\u597D\u904B\u6478\u724C\u6703\u9001\u4F86\u7F3A\u5C11\u7684\u76EE\u6A19\u724C\uFF0C\u6559\u4F60\u4E00\u6B65\u6B65\u6E4A\u6210\u5922\u5E7B\u5927\u724C\u3002":"\u7C21\u6613\u6A21\u5F0F\u4E0D\u9396\u724C\u3001\u660E\u661F\u53EA\u966A\u6253\uFF1B\u597D\u904B\u6478\u724C\u6703\u76E1\u91CF\u88DC\u9F4A\u76EE\u6A19\uFF0C\u60F3\u600E\u9EBC\u6253\u90FD\u7531\u4F60\u6C7A\u5B9A\u3002"}</p></div>
      <div class="academy-mode-switch" role="tablist" aria-label="\u9078\u64C7\u6A21\u5F0F">
        <button type="button" role="tab" aria-selected="${e}" class="${e?"is-active":""}" data-action="academy-mode" data-mode="learn"><span class="academy-mode-switch__badge">${oe("book")}</span><b>\u5B78\u7FD2\u6A21\u5F0F</b><small>\u6559\u7DF4\u5E36\u8DEF\u30FB\u5FC5\u8981\u724C\u81EA\u52D5\u4FDD\u7559</small></button>
        <button type="button" role="tab" aria-selected="${!e}" class="${e?"":"is-active"}" data-action="academy-mode" data-mode="easy"><span class="academy-mode-switch__badge">${oe("spark")}</span><b>\u7C21\u6613\u6A21\u5F0F</b><small>\u81EA\u7531\u51FA\u724C\u30FB\u597D\u904B\u6478\u724C\u8F15\u9B06\u505A\u5927\u724C</small></button>
      </div>
      <div class="lesson-grid">${t}</div>
      <div class="academy-picker__note">${oe("info")} \u5B78\u5802\u8207\u7C21\u6613\u6A21\u5F0F\u4E0D\u8A2D\u5403\u3001\u78B0\u3001\u69D3\uFF1B\u4E09\u4F4D\u660E\u661F\u53EA\u966A\u6253\uFF0C\u4E0D\u6703\u80E1\u724C\u3002\u5B8C\u6210\u7684\u5927\u724C\u7167\u5E38\u8A08\u53F0\u3001\u7D50\u7B97\u96C0\u5E63\u8207\u6230\u7E3E\u3002</div>
    </div>
  </div>`}function Fp({view:i,meta:e}){let t=e.academy;if(!t)return"";let n=t.lesson,s=t.mode==="learn",r=yl(i.hand||[],n.targetCounts),a=!!i.selfActions?.canHu,o=r.total?Math.round(r.matched/r.total*100):0,l=new Map;for(let u of r.missing)l.set(u,(l.get(u)||0)+1);let c=[...l.entries()].map(([u,h])=>`${kt[u]}${h>1?`\xD7${h}`:""}`).join("\u3001"),d=a?"\u5927\u724C\u5DF2\u7D93\u6210\u5F62\uFF01\u6309\u300C\u81EA\u6478\u300D\u80E1\u724C\uFF0C\u6536\u4E0B\u9019\u4EFD\u5927\u724C\u3002":c?`\u9084\u7F3A ${r.missing.length} \u5F35\uFF1A${c}`:"\u628A\u591A\u9918\u7684\u724C\u6253\u6389\uFF0C\u518D\u63A5\u518D\u53B2\u3002";return`<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card academy-coach-card ${s?"academy-coach-card--learn":"academy-coach-card--easy"}" role="dialog" aria-modal="true" aria-labelledby="academy-coach-title">
      <button type="button" class="modal-close" data-action="close-modal" aria-label="\u95DC\u9589\u6559\u7DF4\u76EE\u6A19\u5361">${oe("close")}</button>
      <span class="eyebrow">BIG HAND LAB\u30FB\u5927\u724C\u5B78\u5802\u30FB${s?"\u5B78\u7FD2\u6A21\u5F0F":"\u7C21\u6613\u6A21\u5F0F"}</span>
      <div class="academy-coach__title">
        <div><span class="academy-coach__kicker">${Ve(n.tier)}\u30FB${Ve(n.english)}</span><h2 id="academy-coach-title">\u76EE\u6A19\uFF1A${Ve(n.name)}</h2><p>${Ve(n.goal)}</p></div>
        <span class="academy-coach__seal"><small>\u5927\u724C\u53F0\u6578</small><b>+${n.tai}</b><small>\u53F0\u8D77</small></span>
      </div>
      <div class="academy-coach__progress ${a?"is-ready":""}">
        <div class="academy-coach__progress-copy"><span>${a?"\u5927\u724C\u9054\u6210\uFF01":"\u76EE\u6A19\u638C\u63E1\u5EA6"}</span><b>${r.matched} / ${r.total} \u5F35</b></div>
        <div class="academy-coach__bar"><i style="width:${o}%"></i></div>
        <p>${Ve(d)}</p>
      </div>
      <section class="academy-coach__target">
        <div class="result-section-label"><span>\u76EE\u6A19\u724C\u578B\u30FB17 \u5F35</span><small>${Ve(n.ruleNote)}</small></div>
        ${Up(n,"lesson-hand--coach","mini-tile--coach")}
      </section>
      <div class="academy-coach__columns">
        <section class="academy-coach__tips"><h3>${oe("book")} \u6559\u7DF4\u7684\u4E09\u6B65\u63D0\u793A</h3><ol class="academy-tips">${n.tips.map((u,h)=>`<li><span>${String(h+1).padStart(2,"0")}</span><p>${Ve(u)}</p></li>`).join("")}</ol></section>
        <section class="academy-coach__mode"><h3>${oe("spark")} ${s?"\u5B78\u7FD2\u6A21\u5F0F":"\u7C21\u6613\u6A21\u5F0F"}\u600E\u9EBC\u73A9</h3>
          <p>${s?"\u6559\u7DF4\u6703\u9396\u4F4F\u76EE\u6A19\u9700\u8981\u7684\u724C\uFF1A\u624B\u4E0A\u8A72\u724C\u578B\u7684\u5F35\u6578\u4E0D\u8D85\u904E\u76EE\u6A19\u5F35\u6578\u6642\uFF0C\u7CFB\u7D71\u6703\u63D0\u9192\u4F60\u5148\u7559\u8457\uFF0C\u53EA\u80FD\u6253\u51FA\u591A\u9918\u6216\u666E\u901A\u7684\u724C\u3002":"\u6240\u6709\u724C\u90FD\u53EF\u4EE5\u6253\uFF0C\u6C92\u6709\u9396\u724C\u3002\u597D\u904B\u6478\u724C\u6703\u76E1\u91CF\u9001\u4F86\u4F60\u4ECD\u7F3A\u5C11\u7684\u76EE\u6A19\u724C\uFF1B\u6253\u932F\u4E86\u4E5F\u53EF\u4EE5\u91CD\u65B0\u958B\u59CB\u9019\u4E00\u8AB2\u3002"}</p>
          <p>\u660E\u661F\u966A\u7DF4\u4E0D\u6703\u80E1\u724C\uFF0C\u4E5F\u4E0D\u6703\u5403\u3001\u78B0\u3001\u69D3\uFF1B\u4F60\u53EA\u9700\u8981\u5C08\u5FC3\u6478\u724C\u3001\u7559\u724C\u3001\u6253\u724C\uFF0C\u6E4A\u597D 17 \u5F35\u5F8C\u6309\u300C\u81EA\u6478\u300D\u5373\u53EF\u3002</p>
          <p class="academy-coach__tip">${oe("tip")} \u6309\u300C\u63D0\u793A\u300D\u6216 <kbd>H</kbd>\uFF0C\u6559\u7DF4\u6703\u66FF\u4F60\u6311\u4E00\u5F35\u6700\u8A72\u6253\u51FA\u7684\u724C\u3002</p>
        </section>
      </div>
      <div class="modal-actions academy-coach__actions">
        <button type="button" class="btn btn--outline-gold" data-action="academy-restart">${oe("rotate")} \u91CD\u65B0\u958B\u59CB\u9019\u4E00\u8AB2</button>
        <button type="button" class="btn btn--gold" data-action="close-modal"><span>\u7E7C\u7E8C\u505A\u724C</span>${oe("arrow-right")}</button>
      </div>
    </div>
  </div>`}function vl(i,e,t){let n=i.seats[e],s=W1[e],r=t.you?.isHost,a=n&&n.occupied&&n.userId&&t.user&&n.userId===t.user.id;if(!n||!n.occupied)return`<button type="button" class="seat-card seat-card--empty" data-action="take-seat" data-seat="${e}" aria-label="${s}\u7A7A\u5E2D\uFF0C\u9EDE\u64CA\u5165\u5EA7">
      <span class="seat-empty-plus">\uFF0B</span>
      <span class="seat-empty-copy"><b>${s}\u30FB\u7A7A\u5E2D</b><small>\u9EDE\u64CA\u5165\u5EA7</small></span>
      <span class="seat-empty-arrow">${oe("arrow-right")}</span>
    </button>`;let o=n.isAI?n.userId?"AI \u8A17\u7BA1":"\u660E\u661F\u724C\u624B":"\u771F\u4EBA\u724C\u53CB";return`<div class="seat-card seat-card--filled ${a?"is-mine":""}">
    <span class="seat-card__avatar">${qs(n)}${n.isHost?`<span class="seat-crown" title="\u623F\u4E3B">${oe("crown")}</span>`:""}</span>
    <span class="seat-card__copy">
      <span class="seat-card__name"><b>${Ve(n.name)}</b>${a?'<em class="pill pill--you">\u4F60</em>':""}${n.isHost?'<em class="pill pill--host">\u623F\u4E3B</em>':""}${n.isAI&&!n.userId?`<em class="pill pill--ai">${oe("robot")} AI</em>`:""}</span>
      <small>${s}\u30FB${o}\u30FB${Xs(n.score||0)} \u5206</small>
    </span>
    ${r&&n.isAI&&!n.userId?`<button type="button" class="seat-remove" data-action="remove-bot" data-seat="${e}" title="\u79FB\u9664\u660E\u661F\u724C\u624B" aria-label="\u79FB\u9664${Ve(n.name)}">${oe("close")}</button>`:""}
  </div>`}function Bp(i){let e=i.room,t=e.seats,n=t.filter(o=>o.occupied).length,s=4-n,r=!!i.you?.isHost,a=[0,1].map(o=>Lp[o].filter(l=>t[l].occupied).length);return`<div class="app-shell room-shell">
    ${Dp(i.user,"\u597D\u53CB\u7D44\u968A\u30FB\u79C1\u4EBA\u724C\u623F")}
    <main class="room-main">
      <div class="room-topline">
        <button class="back-link" data-action="leave-room">${oe("arrow-left")} \u8FD4\u56DE\u5927\u5EF3</button>
        <span class="privacy-note">${oe("lock")} \u79C1\u4EBA\u724C\u623F\u30FB\u53EA\u6709\u62FF\u5230\u623F\u865F\u7684\u724C\u53CB\u80FD\u52A0\u5165</span>
      </div>
      <section class="room-title-row">
        <div class="room-title-copy">
          <span class="eyebrow">PRIVATE TABLE\u30FB2v2 \u597D\u53CB\u9023\u7DDA</span>
          <h1>\u6E96\u5099\u958B\u684C\uFF0C<span>\u56DB\u5E2D\u5C31\u4F4D\u3002</span></h1>
          <p>\u628A\u623F\u865F\u50B3\u7D66\u968A\u53CB\uFF0C\u9078\u597D\u559C\u6B61\u7684\u5EA7\u4F4D\uFF1B\u7A7A\u4F4D\u4E5F\u53EF\u4EE5\u8ACB\u660E\u661F\u724C\u624B\u4F86\u88DC\u3002</p>
        </div>
        <div class="room-code-box">
          <small>\u724C\u623F\u4EE3\u865F</small>
          <div class="room-code-box__code"><strong>${Ve(e.code)}</strong><button class="icon-btn" data-action="copy-code" title="\u8907\u88FD\u623F\u865F" aria-label="\u8907\u88FD\u623F\u865F">${oe("copy")}</button></div>
          <button class="text-link" data-action="copy-invite">\u8907\u88FD\u9080\u8ACB\u6587\u5B57\uFF0C\u50B3\u7D66\u968A\u53CB ${oe("arrow-right")}</button>
        </div>
      </section>
      <section class="room-board" aria-label="\u724C\u623F\u5EA7\u4F4D">
        <div class="team-panel team-panel--jade">
          <header class="team-panel__head">
            <div class="team-panel__title"><span class="team-sigil">\u9752</span><div><h2>\u9752\u9F8D\u968A</h2><small>\u6771\u5E2D\u30FB\u897F\u5E2D\u3000\u806F\u624B\u51FA\u64CA</small></div></div>
            <span class="team-count">${a[0]} / 2 \u5C31\u4F4D</span>
          </header>
          <div class="team-panel__seats">${vl(e,0,i)}${vl(e,2,i)}</div>
        </div>
        <div class="room-vs" aria-hidden="true"><i></i><b>VS</b><small>2 v 2</small><i></i></div>
        <div class="team-panel team-panel--crimson">
          <header class="team-panel__head">
            <div class="team-panel__title"><span class="team-sigil">\u6731</span><div><h2>\u6731\u96C0\u968A</h2><small>\u5357\u5E2D\u30FB\u5317\u5E2D\u3000\u4E26\u80A9\u8FCE\u6230</small></div></div>
            <span class="team-count">${a[1]} / 2 \u5C31\u4F4D</span>
          </header>
          <div class="team-panel__seats">${vl(e,1,i)}${vl(e,3,i)}</div>
        </div>
      </section>
      <section class="room-actionbar">
        <div class="room-actionbar__help">
          <span class="help-pip"></span>
          <p>${r?n===4?"\u56DB\u5E2D\u5230\u9F4A\uFF0C\u53EF\u4EE5\u958B\u59CB\u5C0D\u5C40\u4E86\u3002":`\u9084\u5DEE ${s} \u5E2D\u3002\u53EF\u9080\u8ACB\u724C\u53CB\uFF0C\u6216\u6309\u300C\u88DC\u4F4D\u6A5F\u5668\u4EBA\u300D\u3002`:n===4?"\u56DB\u5E2D\u5230\u9F4A\uFF0C\u7B49\u5019\u623F\u4E3B\u958B\u59CB\u5C0D\u5C40\u2026":"\u53EF\u4EE5\u5148\u9078\u4E00\u500B\u7A7A\u5E2D\u5165\u5EA7\uFF0C\u7B49\u5019\u623F\u4E3B\u958B\u5C40\u3002"}</p>
        </div>
        <div class="room-actionbar__buttons">
          ${r?`<button class="btn btn--soft btn--lg" data-action="add-bot" ${s===0?"disabled":""}>${oe("robot")} \u88DC\u4F4D\u6A5F\u5668\u4EBA</button>`:""}
          ${r?`<button class="btn btn--gold btn--lg" data-action="start-room" ${n<4?"disabled":""}><span>\u958B\u59CB\u5C0D\u5C40</span>${oe("arrow-right")}</button>`:'<div class="waiting-chip"><span class="spinner"></span><span>\u7B49\u5019\u623F\u4E3B\u958B\u59CB\u5C0D\u5C40</span></div>'}
          <button class="btn btn--danger-ghost btn--lg" data-action="leave-room">\u96E2\u958B\u724C\u623F</button>
        </div>
      </section>
      <p class="room-rules-note"><span>\u5C0F\u63D0\u793A</span>\u5403\u724C\u53EA\u80FD\u5403\u4E0A\u5BB6\u6253\u51FA\u7684\u724C\uFF1B\u78B0\u3001\u69D3\u3001\u80E1\u4E0D\u9650\u3002\u8D77\u59CB\u838A\u5BB6\u70BA\u6771\u5E2D\uFF0C\u4E4B\u5F8C\u4F9D\u53F0\u7063\u9EBB\u5C07\u898F\u5247\u8F2A\u838A\u3002</p>
    </main>
  </div>`}function zp(i,{active:e=!1,winner:t=!1,dealer:n=!1,status:s="",teamMode:r=!1,kind:a="op"}={}){let o=ra[i.seat%2],l=r?`<span class="team-tag team-tag--${o}">${$s[i.seat%2]}</span>`:"";return`<div class="seat-panel seat-panel--${a} ${e?"is-active":""} ${t?"is-winner":""}" data-panel-seat="${i.seat}">
    <div class="avatar-orb avatar-orb--${r?o:"gold"}">
      ${qs(i)}
      ${n?'<span class="dealer-pin" title="\u838A\u5BB6">\u838A</span>':""}
      ${e?'<span class="turn-orbit" aria-hidden="true"></span>':""}
    </div>
    <div class="seat-panel__body">
      <div class="seat-panel__name"><span class="seat-name">${Ve(i.name)}</span>${l}</div>
      <div class="seat-panel__meta"><span class="seat-score">${Xs(i.score||0)} \u5206</span>${i.replaced?'<em class="tiny-flag">AI \u8A17\u7BA1</em>':i.isAI?'<em class="tiny-flag tiny-flag--ai">\u660E\u661F</em>':""}</div>
      <div class="seat-panel__status">${Ve(s)}</div>
    </div>
  </div>`}function Hp(){return`<div class="game-shell" id="game-shell">
    <header class="game-topbar">
      <div class="game-topbar__left">
        ${Ml("mini")}
        <span class="game-mode-chip" id="game-mode-chip"></span>
      </div>
      <div class="game-topbar__center" id="game-round-info"></div>
      <div class="game-topbar__right">
        <button class="top-text-btn academy-top-btn hidden" id="academy-top-btn" data-action="open-academy-lesson" title="\u5927\u724C\u76EE\u6A19\u8207\u6559\u7DF4\u63D0\u793A" aria-label="\u5927\u724C\u76EE\u6A19\u8207\u6559\u7DF4\u63D0\u793A">${oe("crown")}<span class="top-text-btn__label">\u5927\u724C\u76EE\u6A19</span></button>
        <button class="top-icon-btn" data-action="reset-camera" title="\u91CD\u7F6E\u8996\u89D2" aria-label="\u91CD\u7F6E\u8996\u89D2">${oe("rotate")}</button>
        <button class="top-text-btn" data-action="open-rules" title="\u73A9\u6CD5\u898F\u5247" aria-label="\u73A9\u6CD5\u898F\u5247">${oe("book")}<span class="top-text-btn__label">\u73A9\u6CD5</span></button>
        <button class="top-text-btn top-text-btn--danger" data-action="leave-table" title="\u96E2\u958B\u724C\u684C" aria-label="\u96E2\u958B\u724C\u684C">${oe("exit")}<span class="top-text-btn__label">\u96E2\u958B\u724C\u684C</span></button>
      </div>
    </header>
    <div class="seat-hud seat-hud--top" id="hud-top"></div>
    <div class="seat-hud seat-hud--left" id="hud-left"></div>
    <div class="seat-hud seat-hud--right" id="hud-right"></div>
    <div class="me-hud" id="hud-me"></div>
    <div class="academy-goal hidden" id="academy-goal"></div>
    <div class="event-toast" id="event-toast" role="status" aria-live="polite"></div>
    <div class="call-banner" id="call-banner" aria-hidden="true"></div>
    <div class="action-bar" id="action-bar"></div>
    <div class="hand-label" id="hand-label">\u4F60\u7684\u624B\u724C</div>
    <div class="mobile-hand" id="mobile-hand" aria-label="\u624B\u724C\u5FEB\u6377\u5217"></div>
    <div class="sr-only" id="hand-sr" aria-label="\u4F60\u7684\u624B\u724C"></div>
    <div id="result-root"></div>
    <button id="reopen-result" class="reopen-result hidden" data-action="show-result">${oe("crown")} \u67E5\u770B\u672C\u5C40\u7D50\u7B97</button>
  </div>`}function Sl(i,e="",t=!1){return t||i==null?`<span class="mini-tile mini-tile--back ${e}"></span>`:`<span class="mini-tile ${e}" title="${kt[i]}"><img src="${ml(i)}" alt="${kt[i]}" draggable="false"></span>`}function Gp({view:i,meta:e,room:t,myId:n}){let s=i.result;if(!s)return"";let r=t.seats,a=e.youSeat,o=!!e.teamMode,l=s.type==="draw",c=l?null:r[s.winner],d=!l&&s.winType==="discard"?r[s.from]:null,u=a%2,h=l?-1:s.winner%2,p=!l&&o&&h===u,g=!l&&s.winner===a,_=e.academy||null,m=_?.lesson||null,f=_?.mode||null,y,T,M="";l?(y="\u6D41\u5C40",T=_?"\u5DEE\u4E00\u9EDE\u9EDE\uFF01\u5927\u724C\u9084\u6C92\u6210\u5F62\uFF0C\u518D\u7DF4\u4E00\u6B21\u5C31\u80FD\u5B8C\u6210\u3002":"\u724C\u7246\u5DF2\u76E1\uFF0C\u9019\u5C40\u7121\u4EBA\u80E1\u724C\u3002\u838A\u5BB6\u7E8C\u838A\uFF0C\u4E0B\u4E00\u5C40\u518D\u6230\u3002",M='<span class="result-draw-sigil">\u548C</span>'):(_&&g?(y=`${m.name}\u30FB\u9054\u6210\uFF01`,T=`\u81EA\u6478\u5B8C\u6210\u5927\u724C\u30FB\u672C\u5C40 ${s.tai} \u53F0\u30FB${f==="learn"?"\u5B78\u7FD2\u6A21\u5F0F":"\u7C21\u6613\u6A21\u5F0F"}`):o?(y=`${$s[h]} \u52DD\u51FA`,T=`${c.name} ${s.winType==="zimo"?"\u81EA\u6478":`\u80E1\u4E86 ${d.name} \u7684\u724C`}\u30FB\u5171 ${s.tai} \u53F0`):g?(y="\u4F60\u80E1\u4E86\uFF01",T=`${s.winType==="zimo"?"\u81EA\u6478":`\u80E1\u4E86 ${d.name} \u7684\u724C`}\u30FB\u672C\u5C40 ${s.tai} \u53F0`):(y=`${c.name} \u80E1\u724C`,T=`${s.winType==="zimo"?"\u81EA\u6478":`\u80E1\u4E86 ${d.name} \u7684\u724C`}\u30FB\u5171 ${s.tai} \u53F0`),M=`<span class="result-avatar result-avatar--${o?ra[s.winner%2]:"gold"}">${qs(c)}${s.winner===i.dealer?"<i>\u838A</i>":""}</span>`);let C="";if(!l){let F=s.winningTileId,V=s.winningHand.filter(ne=>ne!==F),H=F!=null?[...V,F]:s.winningHand;C=`<div class="winning-hand" aria-label="\u548C\u724C\u624B\u724C">${H.map((ne,$)=>`${$===H.length-1&&F!=null&&V.length?'<span class="mini-gap"></span>':""}${Sl(Math.floor(ne/4),ne===F?"mini-tile--winning":"")}`).join("")}</div>`}let A=!l&&s.winningMelds?.length?`<div class="result-melds"><span class="result-melds__label">\u526F\u9732</span>${s.winningMelds.map(F=>`<span class="meld-set">${(F.tiles||[]).map(V=>Sl(V,"mini-tile--small")).join("")}</span>`).join("")}</div>`:"",x=l?'<div class="tai-block tai-block--empty"><div class="tai-total"><small>\u672C\u5C40\u7D50\u679C</small><strong>\u548C<span>\u5C40</span></strong></div><p>\u6C92\u6709\u4EBA\u80E1\u724C\uFF0C\u672C\u5C40\u4E0D\u8A08\u5206\u3002\u838A\u5BB6\u7E8C\u838A\uFF0C\u4E0B\u4E00\u5C40\u518D\u63A5\u518D\u53B2\u3002</p></div>':`<div class="tai-block">
        <div class="tai-total"><small>\u672C\u5C40\u53F0\u6578</small><strong>${s.tai}<span>\u53F0</span></strong></div>
        <ul class="tai-list">${s.breakdown.map(F=>`<li><span>${Ve(F.name)}</span><b>+${F.tai}</b></li>`).join("")}</ul>
      </div>`,w=o?`<div class="team-totals">
        ${[0,1].map(F=>{let V=Lp[F],H=V.reduce((K,te)=>K+(s.scoresAfter[te]||0),0),ne=V.reduce((K,te)=>K+(s.deltas[te]||0),0),$=!l&&h===F;return`<div class="team-total team-total--${ra[F]} ${$?"is-winner":""}"><span class="team-total__name">${$s[F]}${F===u?"\u30FB\u6211\u65B9":""}</span><b>${H>0?"+":""}${H}</b><small>\u672C\u5C40 ${Xs(ne)}</small>${$?`<em>${oe("crown")} \u52DD\u51FA</em>`:""}</div>`}).join("")}
      </div>`:"",U=r.map((F,V)=>{let H=s.deltas[V]||0,ne=s.scoresAfter[V]||0,$=H>0?"is-plus":H<0?"is-minus":"is-zero";return`<div class="result-player ${V===a?"is-me":""} ${!l&&s.winner===V?"is-winner":""}">
        <span class="result-player__avatar">${qs(F)}</span>
        <span class="result-player__copy"><b>${Ve(F.name)}${V===a?"<em>\u4F60</em>":""}</b><small>${o?$s[V%2]+"\u30FB":""}${V===i.dealer?"\u838A\u5BB6\u30FB":""}\u7E3D\u5206 ${ne>0?"+":""}${ne}</small></span>
        <span class="result-player__delta ${$}">${Xs(H)}<small>\u672C\u5C40</small></span>
      </div>`}).join(""),R=!!e.isHost,D=e.modeKind==="online",O="";D&&!R?O='<div class="result-waiting"><span class="spinner"></span><span>\u7B49\u5019\u623F\u4E3B\u518D\u958B\u4E00\u5C40\u2026</span></div><button class="btn btn--danger-ghost result-leave" data-action="result-leave">\u96E2\u958B\u724C\u684C</button>':D&&R?O=`<button class="btn btn--gold btn--lg" data-action="next-hand"><span>\u518D\u4F86\u4E00\u5C40</span>${oe("arrow-right")}</button><button class="btn btn--danger-ghost result-leave" data-action="result-close">\u7D50\u675F\u724C\u623F</button>`:O=`<button class="btn btn--gold btn--lg" data-action="next-hand"><span>${_?"\u518D\u7DF4\u4E00\u6B21":"\u518D\u4F86\u4E00\u5C40"}</span>${oe("arrow-right")}</button><button class="btn btn--danger-ghost result-leave" data-action="result-leave">\u8FD4\u56DE\u5927\u5EF3</button>`;let X=l?"":Array.from({length:_?20:14},(F,V)=>`<i class="spark" style="--x:${(V*37+7)%100}%;--d:${V%7*.18+.1}s;--s:${.7+V%5*.22};--r:${V*31}deg"></i>`).join(""),P=l?null:[...s.breakdown].sort((F,V)=>V.tai-F.tai)[0];return`<div class="result-overlay" id="result-overlay" role="dialog" aria-modal="true" aria-labelledby="result-title">
    <div class="result-sparks" aria-hidden="true">${X}</div>
    <div class="result-card ${o?"result-card--team":""} ${_?"result-card--academy":""}">
      <button class="modal-close result-close-x" data-action="hide-result" aria-label="\u95DC\u9589\u7D50\u7B97\uFF0C\u67E5\u770B\u724C\u684C">${oe("close")}</button>
      <div class="result-head">
        ${M}
        <div class="result-head__copy">
          <span class="eyebrow">ROUND RESULT\u30FB\u7B2C ${i.handNo} \u5C40\u7D50\u7B97${o?"\u30FB2v2 \u7D44\u968A":_?`\u30FB\u5927\u724C\u5B78\u5802\u30FB${f==="learn"?"\u5B78\u7FD2\u6A21\u5F0F":"\u7C21\u6613\u6A21\u5F0F"}`:""}</span>
          <h2 id="result-title">${Ve(y)}</h2>
          <p>${Ve(T)}</p>
          <div class="result-chips">
            ${l?"":`<span class="result-chip result-chip--gold">${oe("spark")} ${Ve(P?.name||"\u80E1\u724C")} +${P?.tai||0} \u53F0</span>`}
            ${o&&!l?`<span class="result-chip">${p?"\u6211\u65B9\u52DD\u51FA\u30FB\u5171\u4EAB\u52DD\u5834":"\u4E0B\u5C40\u518D\u6230\u30FB\u9ED8\u5951\u5347\u7D1A"}</span>`:""}
            ${!o&&!l?`<span class="result-chip">${_?g?f==="learn"?"\u5B78\u7FD2\u6A21\u5F0F\u30FB\u6559\u7DF4\u8A8D\u8B49":"\u7C21\u6613\u6A21\u5F0F\u30FB\u597D\u904B\u9054\u6210":"\u5927\u724C\u7167\u5E38\u8A08\u53F0\u30FB\u7E3D\u7D50\u7B97":g?"\u6F02\u4EAE\u7684\u4E00\u624B\uFF01":"\u52DD\u8CA0\u4E43\u5175\u5BB6\u5E38\u4E8B"}</span>`:""}
            ${l?`<span class="result-chip">${_?"\u518D\u6311\u6230\u4E00\u6B21":"\u838A\u5BB6\u7E8C\u838A"}</span>`:""}
          </div>
        </div>
      </div>
      ${l?"":`<section class="result-hand-zone">
              <div class="result-section-label"><span>\u548C\u724C\u724C\u578B</span><small>${Ve(c.name)} \u7684\u624B\u724C${s.winType==="zimo"?"\u30FB\u81EA\u6478":"\u30FB\u80E1 "+Ve(d.name)+" \u6253\u51FA\u7684 "+kt[s.winningTile]}</small></div>
              <div class="winning-hand-wrap">${C}${A}</div>
            </section>`}
      <div class="result-grid">
        ${x}
        <div class="result-scoreboard">
          ${w}
          <div class="result-players">${U}</div>
        </div>
      </div>
      <div class="result-footer">
        <p class="result-footnote">${l?_?"\u5927\u724C\u9084\u6C92\u6210\u5F62\uFF0C\u518D\u7DF4\u4E00\u6B21\u4E00\u5B9A\u884C\uFF01":"\u724C\u7246\u5DF2\u76E1\uFF0C\u672C\u5C40\u6D41\u5C40\u3002":D?"\u4E0B\u4E00\u5C40\u7531\u623F\u4E3B\u958B\u555F\uFF0C\u724C\u5C40\u8207\u5206\u6578\u5C07\u81EA\u52D5\u5EF6\u7E8C\u3002":_?f==="learn"?"\u4E0B\u4E00\u5C40\u6703\u518D\u6B21\u70BA\u4F60\u6E96\u5099\u9019\u4EFD\u6559\u6848\uFF1B\u6309\u300C\u5927\u724C\u76EE\u6A19\u300D\u53EF\u96A8\u6642\u67E5\u770B\u63D0\u793A\u3002":"\u4E0B\u4E00\u5C40\u597D\u904B\u6478\u724C\u6703\u518D\u6B21\u70BA\u4F60\u6E96\u5099\u9019\u4EFD\u5927\u724C\u76EE\u6A19\u3002":"\u4E0B\u4E00\u5C40\u6703\u4FDD\u7559\u7D2F\u7A4D\u5206\u6578\uFF0C\u838A\u5BB6\u4F9D\u898F\u5247\u8F2A\u66FF\u3002"}</p>
        <div class="result-actions">${O}</div>
      </div>
      <button class="result-look-table" data-action="hide-result">\u5148\u770B\u770B\u724C\u684C</button>
    </div>
  </div>`}function Vp(){return`<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card rules-card" role="dialog" aria-modal="true" aria-labelledby="rules-title">
      <button class="modal-close" data-action="close-modal" aria-label="\u95DC\u9589\u73A9\u6CD5\u8AAA\u660E">${oe("close")}</button>
      <div class="modal-heading"><span class="eyebrow">HOUSE RULES</span><h2 id="rules-title">\u53F0\u7063 16 \u5F35\u9EBB\u96C0\u30FB\u73A9\u6CD5\u901F\u6210</h2><p>\u4E94\u526F\u9762\u5B50\u52A0\u4E00\u5C0D\u773C\u775B\u3002\u770B\u4E00\u904D\u5C31\u80FD\u4E0A\u684C\uFF0C\u78B0\u3001\u69D3\u3001\u80E1\u4E00\u6B21\u641E\u61C2\u3002</p></div>
      <div class="rules-grid">
        <section class="rule-block"><span class="rule-num">01</span><h3>\u76EE\u6A19</h3><p>\u6BCF\u4EBA 16 \u5F35\uFF0C\u838A\u5BB6 17 \u5F35\u3002\u8F2A\u6D41\u6478\u4E00\u5F35\u3001\u6253\u4E00\u5F35\uFF0C\u6E4A\u6210\u300C\u4E94\u526F\u9762\u5B50\uFF0B\u4E00\u5C0D\u773C\u775B\u300D\u5373\u53EF\u80E1\u724C\u3002\u9762\u5B50\u53EF\u4EE5\u662F\u523B\u5B50\uFF08\u4E09\u5F35\u76F8\u540C\uFF09\u6216\u9806\u5B50\uFF08\u540C\u82B1\u8272\u9023\u7E8C\u4E09\u5F35\uFF09\u3002\u7279\u6B8A\u548C\u724C<b>\u5341\u4E09\u5E7A</b>\uFF1A13 \u7A2E\u4E48\u4E5D\u8207\u5B57\u724C\u6BCF\u7A2E\u81F3\u5C11\u4E00\u5F35\uFF0C\u5171 17 \u5F35\uFF08\u5176\u4E2D 4 \u5F35\u53EF\u91CD\u8907\uFF09\uFF0C\u4E0D\u9808\u7D44\u6210\u9762\u5B50\u3002</p></section>
        <section class="rule-block"><span class="rule-num">02</span><h3>\u5403\u3001\u78B0\u3001\u69D3</h3><ul><li><b>\u5403</b>\uFF1A\u53EA\u80FD\u5403\u4E0A\u5BB6\u6253\u51FA\u7684\u724C\uFF0C\u6E4A\u6210\u9806\u5B50\u3002</li><li><b>\u78B0</b>\uFF1A\u4EFB\u4F55\u4E00\u5BB6\u6253\u51FA\u4F60\u624B\u4E0A\u7684\u5C0D\u5B50\uFF0C\u5373\u53EF\u78B0\u6210\u523B\u5B50\u3002</li><li><b>\u69D3</b>\uFF1A\u6697\u69D3\u3001\u52A0\u69D3\u3001\u660E\u69D3\u90FD\u53EF\uFF0C\u88DC\u4E00\u5F35\u724C\u5F8C\u7E7C\u7E8C\u6253\u3002</li><li><b>\u512A\u5148\u9806\u5E8F</b>\uFF1A\u80E1 \uFF1E \u69D3 \uFF1E \u78B0 \uFF1E \u5403\uFF1B\u591A\u5BB6\u53EF\u80E1\u6642\uFF0C\u4EE5\u96E2\u51FA\u724C\u8005\u6700\u8FD1\u7684\u4E0B\u5BB6\u512A\u5148\u3002</li><li><b>\u5927\u724C\u5B78\u5802</b>\uFF1A\u5B78\u7FD2\u6A21\u5F0F\u8207\u7C21\u6613\u6A21\u5F0F\u4E0D\u8A2D\u5403\u3001\u78B0\u3001\u69D3\uFF0C\u660E\u661F\u53EA\u966A\u6253\uFF0C\u8B93\u4F60\u628A\u724C\u505A\u6210\u5927\u724C\u3002</li></ul></section>
        <section class="rule-block"><span class="rule-num">03</span><h3>\u64CD\u4F5C</h3><ul><li>\u9EDE\u64CA\u624B\u724C\u62AC\u8D77\uFF0C\u518D\u9EDE\u4E00\u6B21\u6216\u6309\u300C\u6253\u51FA\u300D\u3002\u9375\u76E4 <kbd>\u2190</kbd> <kbd>\u2192</kbd> \u9078\u724C\u3001<kbd>Enter</kbd> \u6253\u51FA\u3001<kbd>Esc</kbd> \u53D6\u6D88\u3002</li><li>\u62D6\u66F3\u684C\u9762\u53EF\u5FAE\u8ABF\u8996\u89D2\uFF1B\u96D9\u64CA\u684C\u9762\u6216\u53F3\u4E0A\u89D2\u6309\u9215\u53EF\u91CD\u7F6E\u8996\u89D2\u3002</li><li>\u65B0\u624B\u53EF\u6309\u300C\u63D0\u793A\u300D\uFF0C\u8B93 AI \u5E6B\u4F60\u6311\u4E00\u5F35\u597D\u724C\u3002</li></ul></section>
        <section class="rule-block"><span class="rule-num">04</span><h3>2v2 \u7D44\u968A</h3><p>\u6771\u5E2D\u3001\u897F\u5E2D\u70BA<b class="text-jade">\u9752\u9F8D\u968A</b>\uFF1B\u5357\u5E2D\u3001\u5317\u5E2D\u70BA<b class="text-crimson">\u6731\u96C0\u968A</b>\u3002\u5718\u968A\u6BD4\u5206\u70BA\u5169\u4F4D\u968A\u53CB\u5206\u6578\u76F8\u52A0\uFF1A\u968A\u53CB\u80E1\u724C\uFF0C\u4F60\u4E5F\u5171\u4EAB\u52DD\u5834\u3002\u7D44\u968A\u6A21\u5F0F<b>\u4E0D\u53EF\u80E1\u968A\u53CB\u6253\u51FA\u7684\u724C</b>\uFF08\u4ECD\u53EF\u78B0\u3001\u69D3\u3001\u5403\uFF09\uFF0C\u907F\u514D\u5718\u968A\u5206\u6578\u4E92\u76F8\u62B5\u92B7\u3002\u6D41\u5C40\u6216\u838A\u5BB6\u80E1\u724C\u6642\u838A\u5BB6\u9023\u838A\uFF0C\u5426\u5247\u838A\u5BB6\u8F2A\u5F80\u4E0B\u5BB6\u3002</p></section>
      </div>
      <div class="academy-rule-callout">
        <span class="academy-rule-callout__icon">${oe("crown")}</span>
        <div><b>\u5927\u724C\u5B78\u5802\u30FB\u5B78\u7FD2\u6A21\u5F0F\uFF0F\u7C21\u6613\u6A21\u5F0F</b><p>\u5F9E\u5927\u5EF3\u7684\u300C\u5927\u724C\u5B78\u5802\u300D\u9078\u5341\u4E09\u5E7A\u3001\u5927\u56DB\u559C\u3001\u5C0F\u56DB\u559C\u3001\u5927\u4E09\u5143\u3001\u5B57\u4E00\u8272\u6216\u6E05\u4E00\u8272\u3002\u5B78\u7FD2\u6A21\u5F0F\u6703\u9396\u4F4F\u76EE\u6A19\u9700\u8981\u7684\u724C\u4E26\u9010\u6B65\u63D0\u793A\uFF1B\u7C21\u6613\u6A21\u5F0F\u4E0D\u9396\u724C\uFF0C\u597D\u904B\u6478\u724C\u4ECD\u6703\u76E1\u91CF\u88DC\u9F4A\u76EE\u6A19\u3002\u5169\u7A2E\u6A21\u5F0F\u90FD\u4E0D\u8A2D\u5403\u3001\u78B0\u3001\u69D3\uFF0C\u660E\u661F\u53EA\u966A\u6253\u3001\u4E0D\u6703\u80E1\u724C\uFF1B\u5B8C\u6210\u7684\u5927\u724C\u7167\u5E38\u8A08\u53F0\u3001\u7D50\u7B97\u96C0\u5E63\u8207\u6230\u7E3E\u3002</p></div>
      </div>
      <div class="tai-section">
        <div class="tai-section__head"><h3>\u53F0\u6578\u8868</h3><span>\u672C\u5C40\u53F0\u6578 \uFF1D \u4E0B\u5217\u5404\u9805\u76F8\u52A0</span></div>
        <div class="tai-grid">${$1.map(([i,e])=>`<span><b>${Ve(i)}</b><em>${Ve(e)}</em></span>`).join("")}</div>
        <p class="rule-note">\u8A08\u5206\uFF1A\u81EA\u6478\u6642\u5176\u9918\u4E09\u5BB6\u5404\u4ED8\u300C\u53F0\u6578\u300D\uFF1B\u80E1\u4ED6\u4EBA\u6253\u51FA\u7684\u724C\u6642\uFF0C\u653E\u70AE\u8005\u4ED8\u300C\u53F0\u6578\u300D\u3002\u9580\u6E05\u81EA\u6478 +3 \u5DF2\u542B\u9580\u6E05\u8207\u81EA\u6478\uFF0C\u4E0D\u91CD\u8907\u8A08\u3002\u5341\u4E09\u5E7A\u70BA\u7279\u6B8A\u548C\u724C\uFF0C\u53EA\u52A0\u9580\u6E05\uFF0F\u81EA\u6478\u3001\u5929\u80E1\u8207\u6D77\u5E95\uFF0F\u6CB3\u5E95\uFF1B\u5927\u56DB\u559C\u8207\u5C0F\u56DB\u559C\u4E0D\u91CD\u8907\u8A08\uFF0C\u4E14\u4E0D\u53E6\u8A08\u5708\u98A8\u523B\u3001\u9580\u98A8\u523B\u3002\u672C\u684C\u4E0D\u8A2D\u82B1\u724C\u3001\u6436\u69D3\u8207\u4E00\u70AE\u591A\u97FF\uFF1B\u50C5\u4F9B\u5A1B\u6A02\uFF0C\u4E0D\u6D89\u53CA\u73FE\u91D1\u4EA4\u6613\u3002</p>
      </div>
      <div class="modal-actions"><button class="btn btn--gold" data-action="close-modal">\u77E5\u9053\u4E86\uFF0C\u56DE\u724C\u684C ${oe("arrow-right")}</button></div>
    </div>
  </div>`}function Wp({solo:i,online:e,teamMode:t}){return`<div class="modal-backdrop" data-action="modal-backdrop">
    <div class="modal-card confirm-card" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <button class="modal-close" data-action="close-modal" aria-label="\u53D6\u6D88">${oe("close")}</button>
      <span class="confirm-icon">${oe("exit")}</span>
      <span class="eyebrow">LEAVE THE TABLE?</span>
      <h2 id="confirm-title">\u78BA\u5B9A\u8981\u96E2\u958B\u724C\u684C\uFF1F</h2>
      <p>${i?"\u9019\u4E00\u5C40\u6703\u88AB\u8996\u70BA\u68C4\u6B0A\u4E26\u76F4\u63A5\u7D50\u675F\uFF0C\u672A\u5B8C\u6210\u7684\u724C\u5C40\u4E0D\u6703\u8A08\u5206\u3002":"\u9023\u7DDA\u5C0D\u5C40\u4E2D\u96E2\u958B\uFF0C\u4F60\u7684\u5E2D\u4F4D\u6703\u7ACB\u523B\u7531 AI \u8A17\u7BA1\uFF0C\u724C\u5C40\u4ECD\u6703\u7E7C\u7E8C\u9032\u884C\uFF1B\u7D50\u7B97\u6642\u4ECD\u6703\u66F4\u65B0\u4F60\u7684\u6230\u7E3E\u3002"}</p>
      <div class="modal-actions"><button class="btn btn--soft" data-action="close-modal">\u518D\u60F3\u4E00\u4E0B</button><button class="btn btn--danger" data-action="confirm-leave">\u78BA\u5B9A\u96E2\u958B</button></div>
    </div>
  </div>`}var Te=new _l,Dt=null,sn=null,Mi=null,Ys=!1,Zs=null,wl=0,Tl=!1,t_=null,Ze={screen:document.getElementById("screen"),dock:document.getElementById("sound-dock"),modal:document.getElementById("modal-root"),toasts:document.getElementById("toast-stack"),loading:document.getElementById("loading-veil"),loadingText:document.getElementById("loading-text"),bootError:document.getElementById("boot-error")},v={screen:"auth",token:localStorage.getItem("maj_token")||"",user:null,authMode:localStorage.getItem("maj_last_account")?"login":"register",authDraft:{account:localStorage.getItem("maj_last_account")||"",nickname:"",avatar:localStorage.getItem("maj_last_avatar")||"jade"},authError:"",authBusy:!1,leaderboard:{users:[],totalUsers:0},joinCode:"",joinError:"",pendingJoin:!1,pendingCreate:!1,room:null,you:null,game:null,selectedTileId:null,actionLock:!1,lastEventKey:null,lastTurnKey:null,resultHidden:!1,resultVisible:!1,resultSig:"",resultTimer:null,bannerTimer:null,eventToastTimer:null,audio:Te.getState(),audioTrack:Te.getState().trackName,audioOpen:!1,modal:null,modalData:{mode:"learn"},clockOffset:0,countdownDeadline:0,lastTickSecond:null};window.__maj={app:v,audio:Te,get scene(){return Dt},debug:{wsSend:Tt,handleAction:af,selectOrDiscard:Il,giveHint:Pd,forceLogout:kl}};function Ks(i){v.screen=i,document.body.dataset.screen=i}function El(){clearTimeout(v.resultTimer),clearTimeout(v.bannerTimer),clearTimeout(v.eventToastTimer),v.resultTimer=null,v.bannerTimer=null,v.eventToastTimer=null}function It(i,e="info",t=2600){if(!Ze.toasts)return;for(;Ze.toasts.children.length>=4;)Ze.toasts.firstElementChild.remove();let n=document.createElement("div");n.className=`toast toast--${e}`;let s=document.createElement("span");s.className="toast__glyph",s.innerHTML=oe(e==="error"?"info":e==="success"?"check":"spark");let r=document.createElement("span");r.textContent=i,n.append(s,r),Ze.toasts.appendChild(n),setTimeout(()=>{n.classList.add("is-leaving"),setTimeout(()=>n.remove(),300)},t)}function Zp(){Ze.toasts&&(Ze.toasts.innerHTML="")}function pn(i){Ze.loading&&(Ze.loadingText&&(Ze.loadingText.textContent=i||"\u8ACB\u7A0D\u5019\u2026"),Ze.loading.classList.remove("hidden"),Ze.loading.setAttribute("aria-hidden","false"))}function an(){Ze.loading&&(Ze.loading.classList.add("hidden"),Ze.loading.setAttribute("aria-hidden","true"))}async function $p(i,e){let t=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(i),t=!0)}catch{t=!1}if(!t)try{let n=document.createElement("textarea");n.value=i,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select(),t=document.execCommand("copy"),n.remove()}catch{t=!1}t?(Te.playSfx("join"),It(e||"\u5DF2\u8907\u88FD\u5230\u526A\u8CBC\u7C3F\u3002","success",2e3)):It("\u8907\u88FD\u5931\u6557\uFF0C\u8ACB\u624B\u52D5\u9078\u53D6\u6587\u5B57\u3002","error",2200)}function n_(){Ze.dock&&(Ze.dock.innerHTML=Cd(v.audio,v.audioOpen),Ze.dock.dataset.built="1")}function zn(i=!1){if(!Ze.dock)return;if(v.audioTrack=v.audio.trackName,i||!Ze.dock.dataset.built){Ze.dock.innerHTML=Cd(v.audio,v.audioOpen),Ze.dock.dataset.built="1";return}let e=v.audio,t=l=>Ze.dock.querySelector(l),n=t("#bgm-toggle");if(n){n.classList.toggle("is-on",e.musicOn),n.classList.toggle("is-off",!e.musicOn),n.setAttribute("aria-pressed",String(e.musicOn)),n.title=e.musicOn?"\u66AB\u505C\u80CC\u666F\u97F3\u6A02":"\u64AD\u653E\u80CC\u666F\u97F3\u6A02";let l=n.querySelector(".sound-btn__glyph");l&&(l.innerHTML=oe(e.musicOn?"music":"volume-off"))}let s=t("#sfx-toggle");if(s){s.classList.toggle("is-on",e.sfxOn),s.classList.toggle("is-off",!e.sfxOn),s.setAttribute("aria-pressed",String(e.sfxOn)),s.title=e.sfxOn?"\u95DC\u9589\u97F3\u6548":"\u958B\u555F\u97F3\u6548";let l=s.querySelector(".sound-btn__glyph");l&&(l.innerHTML=oe(e.sfxOn?"volume":"volume-off"))}let r=t("#audio-panel-toggle");r&&(r.classList.toggle("is-active",v.audioOpen),r.setAttribute("aria-expanded",String(v.audioOpen)));let a=t("#audio-popover");if(!a)return;a.classList.toggle("is-open",v.audioOpen);let o=a.querySelector(".audio-popover__now b");o&&(o.textContent=e.trackName),a.querySelectorAll(".track-option").forEach(l=>{let c=l.dataset.track===e.trackId;l.classList.toggle("is-selected",c),l.setAttribute("aria-checked",String(c));let d=l.querySelector(".track-option__check");d&&(d.innerHTML=c?oe("check"):"")});for(let[l,c]of[["music",e.musicVolume],["sfx",e.sfxVolume]]){let d=a.querySelector(`[data-audio-volume="${l}"]`),u=Math.round(c*100);d&&document.activeElement!==d&&(d.value=String(u));let h=d?.parentElement?.querySelector("output");h&&(h.textContent=String(u))}a.querySelectorAll(".switch-pill").forEach((l,c)=>{let d=c===0?e.musicOn:e.sfxOn;l.classList.toggle("is-on",d);let u=l.querySelector("b");u&&(u.textContent=d?"\u958B":"\u95DC")})}var Rd=null;function i_(i=45){Rd==null&&(Rd=setTimeout(()=>{Rd=null,zn();let e=document.querySelector('[data-bind="audio-track"]');e&&(e.textContent=v.audioTrack)},i))}Te.onChange(i=>{v.audio=i,v.audioTrack=i.trackName,i_()});function Ti(){Ze.screen&&(Ze.screen.innerHTML=kp(v))}async function s_(i){if(i.preventDefault(),v.authBusy)return;let e=i.target,t=new FormData(e),n=v.authMode==="register",s=String(t.get("account")??"").trim(),r=String(t.get("nickname")??"").trim(),a=String(t.get("password")??""),o=String(t.get("password2")??"");v.authDraft={...v.authDraft,account:s,nickname:n?r:v.authDraft.nickname,avatar:v.authDraft.avatar};let l="";if(s?n&&!/^[\p{L}\p{N}_]{3,16}$/u.test(s)?l="\u5E33\u865F\u9700\u70BA 3\u201316 \u4F4D\u4E2D\u82F1\u6587\u3001\u6578\u5B57\u6216\u5E95\u7DDA\u3002":n&&(r.length<2||r.length>12)?l="\u724C\u684C\u66B1\u7A31\u9700\u70BA 2\u201312 \u500B\u5B57\u3002":a?n&&(a.length<6||a.length>64)?l="\u5BC6\u78BC\u9700\u70BA 6\u201364 \u500B\u5B57\u5143\u3002":n&&a!==o&&(l="\u5169\u6B21\u8F38\u5165\u7684\u5BC6\u78BC\u4E0D\u4E00\u81F4\uFF0C\u8ACB\u518D\u78BA\u8A8D\u4E00\u6B21\u3002"):l="\u8ACB\u8F38\u5165\u5BC6\u78BC\u3002":l="\u8ACB\u5148\u8F38\u5165\u5E33\u865F\u3002",l){v.authError=l,Ti();let c=l.includes("\u66B1\u7A31")?"#auth-nickname":l.includes("\u4E0D\u4E00\u81F4")||l.includes("\u78BA\u8A8D")?"#auth-password2":s?"#auth-password":"#auth-account";setTimeout(()=>document.querySelector(c)?.focus(),20);return}v.authBusy=!0,v.authError="",Ti();try{let c=await fetch(n?"/api/register":"/api/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n?{account:s,nickname:r,password:a,avatar:v.authDraft.avatar}:{account:s,password:a})}),d=await c.json().catch(()=>({}));if(!c.ok)throw new Error(d.error||"\u7121\u6CD5\u5B8C\u6210\u5165\u5EA7\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66\u3002");v.token=d.token,localStorage.setItem("maj_token",d.token),localStorage.setItem("maj_last_account",s),localStorage.setItem("maj_last_avatar",v.authDraft.avatar||"jade"),v.user=d.user,v.authBusy=!1,v.authDraft={account:d.user.account,nickname:d.user.nickname,avatar:d.user.avatar},Te.unlock().catch(()=>{}),Te.playSfx(n?"join":"select"),await Ll(),It(n?`\u6B61\u8FCE\u5165\u5EA7\uFF0C${d.user.nickname}\uFF01\u4ECA\u665A\u5C31\u5F9E\u9019\u88E1\u958B\u59CB\u9023\u838A\u3002`:`\u6B61\u8FCE\u56DE\u4F86\uFF0C${d.user.nickname}\u3002\u4F4D\u5B50\u66FF\u4F60\u7559\u597D\u4E86\u3002`,"success",3200)}catch(c){v.authBusy=!1,v.authError=c.message||"\u9023\u7DDA\u5931\u6557\uFF0C\u8ACB\u6AA2\u67E5\u9023\u7DDA\u5F8C\u518D\u8A66\u4E00\u6B21\u3002",Ti(),setTimeout(()=>document.querySelector("#auth-password")?.focus(),20)}}function Pl(){El(),v.game=null,v.room=null,v.you=null,v.selectedTileId=null,v.actionLock=!1,v.lastEventKey=null,v.lastTurnKey=null,v.resultHidden=!1,v.resultVisible=!1,v.resultSig="",v.countdownDeadline=0,v.lastTickSecond=null,document.body.classList.remove("has-result"),document.body.classList.remove("has-academy")}async function Ll(){an(),Cn(),Pl(),Ks("lobby"),v.joinCode="",v.joinError="",v.pendingJoin=!1,v.pendingCreate=!1,Dt?.setAmbient("lobby"),js(),Jp().catch(()=>{}),r_(),a_()}function js(){v.screen==="lobby"&&(Ze.screen.innerHTML=Np(v))}async function r_(){if(v.token)try{let i=await fetch("/api/me",{headers:{Authorization:`Bearer ${v.token}`}});if(i.status===401){kl("\u767B\u5165\u5DF2\u5931\u6548\uFF0C\u8ACB\u91CD\u65B0\u767B\u5165\u3002");return}if(!i.ok)return;let e=await i.json();e.user&&(v.user=e.user,v.screen==="lobby"?js():v.screen==="room"&&Al())}catch{}}async function a_(){try{let i=await fetch("/api/leaderboard?limit=6");if(!i.ok)return;let e=await i.json();v.leaderboard={users:e.users||[],totalUsers:e.totalUsers||0},v.screen==="lobby"&&js()}catch{}}function Al(){v.screen!=="room"||!v.room||(Ze.screen.innerHTML=Bp(v))}function o_(i){an(),v.pendingJoin=!1,v.pendingCreate=!1,v.joinError="",v.joinCode="";let e=v.screen!=="room",t=v.room?.seats?.filter(s=>s.occupied).length||0,n=i.room?.seats?.filter(s=>s.occupied).length||0;v.room=i.room,v.you=i.you,e?(Cn(),Zp(),Ks("room"),El(),v.game=null,v.selectedTileId=null,Dt?.setAmbient("room"),Te.ctx&&Te.playSfx("join"),Al()):(n>t&&Te.ctx&&Te.playSfx("join"),Al())}function Js(){if(Ze.modal){if(v.modal==="rules")Ze.modal.innerHTML=Vp();else if(v.modal==="academy")Ze.modal.innerHTML=Op(v.modalData?.mode==="easy"?"easy":"learn");else if(v.modal==="lesson"&&v.game?.meta?.academy)Ze.modal.innerHTML=Fp({view:v.game.view,meta:v.game.meta});else if(v.modal==="leave"&&v.game){let{view:i,meta:e}=v.game;Ze.modal.innerHTML=Wp({solo:e.modeKind!=="online",online:e.modeKind==="online",teamMode:e.teamMode})}else Ze.modal.innerHTML="";document.body.classList.toggle("has-modal",!!v.modal)}}function l_(){v.modal="rules",Js(),Te.ctx&&Te.playSfx("click")}function Cn(){!v.modal&&!Ze.modal?.innerHTML||(v.modal=null,Ze.modal.innerHTML="",document.body.classList.remove("has-modal"))}function Tt(i){if(sn&&sn.readyState===WebSocket.OPEN&&Ys)try{return sn.send(JSON.stringify(i)),!0}catch{}return an(),v.pendingJoin=!1,v.pendingCreate=!1,v.actionLock=!1,It("\u9023\u7DDA\u5C1A\u672A\u5C31\u7DD2\uFF0C\u8ACB\u7A0D\u5019\u518D\u8A66\u4E00\u6B21\u3002","error",2e3),!1}function Jp(){return sn&&sn.readyState===WebSocket.OPEN&&Ys?Promise.resolve(sn):Mi||(!v.token||!v.user?Promise.reject(new Error("\u5C1A\u672A\u767B\u5165")):(Tl=!1,Mi=new Promise((i,e)=>{let t=!1,n;try{n=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws?token=${encodeURIComponent(v.token)}`)}catch(s){Mi=null,e(s);return}sn=n,n.onopen=()=>{sn===n&&(Ys=!0,wl=0,t=!0,Mi=null,i(n))},n.onmessage=s=>{if(sn!==n)return;let r;try{r=JSON.parse(s.data)}catch{return}h_(r)},n.onerror=()=>{},n.onclose=s=>{if(sn!==n)return;let r=Ys;Ys=!1,sn=null,Mi=null,t||(t=!0,e(new Error("\u7121\u6CD5\u9023\u7DDA\u5230\u724C\u684C\u4F3A\u670D\u5668\u3002"))),c_(s,r)}}),Mi))}function c_(i,e){if(Tl||!v.user||!v.token)return;if(i.code===4001){kl("\u767B\u5165\u5DF2\u5931\u6548\uFF0C\u8ACB\u91CD\u65B0\u767B\u5165\u3002");return}if(v.screen==="auth"||(v.pendingCreate=!1,v.pendingJoin=!1,v.actionLock=!1,pn("\u9023\u7DDA\u4E2D\u65B7\uFF0C\u6B63\u5728\u91CD\u65B0\u9023\u7DDA\u2026"),Zs))return;let t=()=>{Zs=null,!(!v.user||Tl)&&Jp().then(()=>{an(),wl=0;let n=v.screen;Ll(),It(n==="lobby"?"\u5DF2\u91CD\u65B0\u9023\u7DDA\u3002":"\u5DF2\u91CD\u65B0\u9023\u7DDA\uFF0C\u56DE\u5230\u724C\u684C\u5927\u5EF3\u3002","success",2200)}).catch(()=>{wl++,Zs=setTimeout(t,Math.min(5e3,1e3+wl*600))})};Zs=setTimeout(t,1e3)}function jp(){if(Tl=!0,clearTimeout(Zs),Zs=null,sn)try{sn.onclose=null,sn.close()}catch{}sn=null,Ys=!1,Mi=null}async function kl(i=""){let e=v.token,t=v.user?.account||v.authDraft.account||"";jp(),an(),Cn(),e&&fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${e}`}}).catch(()=>{}),v.token="",localStorage.removeItem("maj_token"),v.user=null,v.authMode="login",v.authDraft={account:t,nickname:"",avatar:v.authDraft.avatar||"jade"},v.authError=i||"",v.authBusy=!1,v.audioOpen=!1,Pl(),Ks("auth"),document.body.classList.remove("has-modal"),Ze.modal.innerHTML="",Dt?.setAmbient("hero"),zn(),Ti(),i&&It(i,"error",3200)}async function d_(){let i=v.token;if(jp(),i)try{await fetch("/api/logout",{method:"POST",headers:{Authorization:`Bearer ${i}`}})}catch{}localStorage.removeItem("maj_token");let e=v.user?.account||"";v.token="",v.user=null,v.authMode="login",v.authDraft={account:e,nickname:"",avatar:v.authDraft.avatar||"jade"},v.authError="",v.authBusy=!1,v.audioOpen=!1,Pl(),Ks("auth"),an(),Cn(),Dt?.setAmbient("hero"),zn(),Ti(),It("\u5DF2\u767B\u51FA\uFF0C\u4E0B\u6B21\u518D\u4F86\u6478\u5169\u5708\u3002","info",2200)}function h_(i){switch(i.type){case"hello":i.user&&(v.user=i.user);break;case"room":o_(i);break;case"game":v_(i);break;case"left":u_(i);break;case"error":p_(i);break;default:break}}function u_(i){an();let e=v.screen==="room"||v.screen==="game";Pl(),v.pendingJoin=!1,v.pendingCreate=!1,i.message&&It(i.message,"info",3e3),v.user&&e&&Ll()}function p_(i){if(an(),v.actionLock=!1,i.fatal){kl(i.message||"\u767B\u5165\u5DF2\u5931\u6548\uFF0C\u8ACB\u91CD\u65B0\u767B\u5165\u3002");return}if(Te.playSfx("error"),v.pendingJoin&&v.screen==="lobby"){v.pendingJoin=!1,v.joinError=i.message||"\u7121\u6CD5\u52A0\u5165\u9019\u9593\u724C\u623F\u3002",js(),setTimeout(()=>document.getElementById("join-code")?.focus(),30);return}v.pendingJoin=!1,v.pendingCreate=!1,v.screen==="lobby"?js():v.screen==="room"?Al():v.screen==="game"&&v.game&&ef(),It(i.message||"\u52D5\u4F5C\u6C92\u6709\u6210\u529F\uFF0C\u8ACB\u518D\u8A66\u4E00\u6B21\u3002","error",2600)}function Kp(i,e=v.game){if(!e)return"\u724C\u53CB";let{room:t,meta:n}=e;return i===n.youSeat?"\u4F60":t?.seats?.[i]?.name||"\u724C\u53CB"}function f_(i){return`<span class="round-wind">\u6771\u98A8\u5708</span><span class="round-dot"></span><span class="round-no">\u7B2C ${i.handNo} \u5C40</span><span class="wall-chip">${oe("tile")}<span>\u724C\u7246</span><b>${i.wallCount}</b></span>`}function m_(i,e){return i.academy?`<span class="mode-chip-dot mode-chip-dot--academy"></span><span>\u5927\u724C\u5B78\u5802</span><small>${i.academy.mode==="learn"?"\u5B78\u7FD2\u6A21\u5F0F":"\u7C21\u6613\u6A21\u5F0F"}\u30FB${ni(i.academy.lesson.name)}</small>`:i.modeKind==="solo"?'<span class="mode-chip-dot"></span><span>\u55AE\u4EBA\u724C\u5C40</span><small>\u4F60 \xD7 3 \u4F4D\u660E\u661F</small>':i.modeKind==="team_practice"?'<span class="mode-chip-dot mode-chip-dot--crimson"></span><span>\u7D44\u968A\u7DF4\u7FD2</span><small>2v2\u30FB\u8207\u66FC\u59AE\u540C\u968A</small>':`<span class="mode-chip-dot mode-chip-dot--gold"></span><span>\u597D\u53CB\u724C\u623F</span><strong>${e?.code||""}</strong>`}function Xp(i,e,t,n){if(e.phase==="over")return e.result?.type==="win"&&e.result.winner===i?"\u672C\u5C40\u52DD\u51FA":e.result?.type==="draw"?"\u6D41\u5C40":"";if(e.phase==="claiming")return i===t.youSeat&&e.claimOptions?"\u53EF\u4EE5\u5BA3\u544A\uFF01":"\u8003\u616E\u5BA3\u544A\u2026";if(e.phase==="discard"&&e.turn===i){let s=n.seats[i];return i===t.youSeat?"\u8F2A\u5230\u4F60\u4E86":s?.isAI?"\u601D\u8003\u4E2D\u2026":"\u51FA\u724C\u4E2D\u2026"}return""}function qp(i,e,t){return!!(e.phase==="discard"&&e.turn===i||e.phase==="claiming"&&i===t.youSeat&&e.claimOptions)}function g_(i,e,t){if(i.selfActions?.canHu)return"\u5927\u724C\u9054\u6210\uFF01\u6309\u300C\u81EA\u6478\u300D\u80E1\u724C";let n=new Map;for(let s of t.missing)n.set(s,(n.get(s)||0)+1);return n.size?`\u9084\u7F3A\uFF1A${[...n.entries()].map(([s,r])=>`${kt[s]}${r>1?`\xD7${r}`:""}`).join("\u3001")}`:"\u628A\u591A\u9918\u7684\u724C\u6253\u6389\uFF0C\u7E7C\u7E8C\u52A0\u6CB9"}function x_(i,e){let t=e.academy||null;document.body.classList.toggle("has-academy",!!t);let n=document.getElementById("academy-top-btn"),s=document.getElementById("academy-goal");if(!t){n?.classList.add("hidden"),s&&(s.classList.add("hidden"),s.innerHTML="");return}if(n?.classList.remove("hidden"),!s)return;let r=t.lesson,a=yl(i.hand||[],r.targetCounts),o=a.total?Math.round(a.matched/a.total*100):0,l=t.mode==="learn",c=g_(i,r,a);s.classList.remove("hidden"),s.classList.toggle("is-ready",!!i.selfActions?.canHu),s.innerHTML=`<button type="button" class="academy-goal__btn" data-action="open-academy-lesson" aria-label="\u6253\u958B\u5927\u724C\u76EE\u6A19\u8207\u6559\u7DF4\u63D0\u793A">
    <span class="academy-goal__top"><span class="academy-goal__badge ${l?"is-learn":"is-easy"}">${l?"\u5B78\u7FD2\u6A21\u5F0F":"\u7C21\u6613\u6A21\u5F0F"}</span><span class="academy-goal__more">${oe("book")} \u76EE\u6A19\u5361</span></span>
    <span class="academy-goal__title">${ni(r.name)} <small>${ni(r.english)}</small></span>
    <span class="academy-goal__progress"><span class="academy-goal__bar"><i style="width:${o}%"></i></span><b>${a.matched}/${a.total}</b></span>
    <span class="academy-goal__hint">${ni(c)}</span>
  </button>`}function Qp(i){let e=v.game?.meta?.academy;if(!e||e.mode!=="learn")return"";let{view:t}=v.game;return t.selfActions?.canHu?`\u4F60\u5DF2\u7D93\u5B8C\u6210\u300C${e.lesson.name}\u300D\u4E86\uFF01\u6309\u300C\u81EA\u6478\u300D\u80E1\u724C\u5427\u3002`:Td(t.hand,e.lesson.targetCounts,i)?`\u6559\u7DF4\u63D0\u9192\uFF1A${kt[xn(i)]} \u662F\u5B8C\u6210\u300C${e.lesson.name}\u300D\u7684\u5FC5\u8981\u724C\uFF0C\u5148\u7559\u8457\u3002`:""}function ef(){if(!v.game||v.screen!=="game")return;let{view:i,meta:e,room:t}=v.game,n=e.youSeat,s=t.seats,r=document.getElementById("game-mode-chip");r&&(r.innerHTML=m_(e,t));let a=document.getElementById("game-round-info");a&&(a.innerHTML=f_(i));let o=u=>(n+u)%4,l=[["hud-top",o(2)],["hud-left",o(3)],["hud-right",o(1)]];for(let[u,h]of l){let p=document.getElementById(u),g=s[h];if(!p||!g)continue;let _=i.phase==="over"&&i.result?.type==="win"&&i.result.winner===h;p.innerHTML=zp(g,{active:qp(h,i,e),winner:_,dealer:i.dealer===h,status:Xp(h,i,e,t),teamMode:!!e.teamMode,kind:"op"})}let c=document.getElementById("hud-me"),d=s[n];if(c&&d){let u=qp(n,i,e),h=i.phase==="over"&&i.result?.type==="win"&&i.result.winner===n,p=e.teamMode?ra[n%2]:"gold",g=e.teamMode?`<span class="team-tag team-tag--${p}">${$s[n%2]}</span>`:"",_=u&&i.deadline>0;c.innerHTML=`<div class="me-panel ${u?"is-active":""} ${h?"is-winner":""}">
      <div class="avatar-orb avatar-orb--${p}">
        ${qs(d)}
        ${i.dealer===n?'<span class="dealer-pin" title="\u838A\u5BB6">\u838A</span>':""}
        ${u?'<span class="turn-orbit" aria-hidden="true"></span>':""}
      </div>
      <div class="me-panel__copy">
        <div class="me-panel__name"><span class="seat-name">${ni(d.name)}</span><em class="pill pill--you">\u4F60</em>${g}</div>
        <div class="me-panel__meta"><b class="seat-score">${Xs(d.score||0)} \u5206</b><span class="me-panel__status">${ni(Xp(n,i,e,t))}</span></div>
      </div>
      ${_?`<span class="deadline-pill">${oe("clock")}<b data-deadline="${i.deadline}">\u2026</b><small>\u79D2</small></span>`:""}
    </div>`}Ei(),Ji(),ji(),x_(i,e),v.modal==="lesson"&&e.academy&&Js(),i.phase==="over"&&v.resultVisible&&!v.resultHidden&&Dl(),tf()}function Yp(){let i=v.game?.view;return!i||!i.deadline?"":`<span class="action-timer" aria-label="\u5269\u9918\u6642\u9593">${oe("clock")}<b data-deadline="${i.deadline}">\u2026</b><small>\u79D2</small></span>`}function Ei(){let i=document.getElementById("action-bar");if(!i||!v.game)return;let{view:e,meta:t}=v.game,n=t.youSeat,s=t.academy||null,r="";if(e.phase==="claiming"&&e.claimOptions){let a=e.claimOptions,o=v.actionLock?"disabled":"";r=`<div class="action-card action-card--claim">
      <div class="action-status"><span class="status-dot"></span><span>\u53EF\u4EE5\u5BA3\u544A\uFF01</span>${Yp()}</div>
      <div class="action-buttons">
        ${a.hu?`<button class="act-btn act-btn--hu" data-action="claim" data-claim="hu" ${o}>\u80E1 <small>\u80E1\u724C</small></button>`:""}
        ${a.gang?`<button class="act-btn act-btn--gold" data-action="claim" data-claim="gang" ${o}>\u69D3 <small>\u660E\u69D3</small></button>`:""}
        ${a.peng?`<button class="act-btn act-btn--jade" data-action="claim" data-claim="peng" ${o}>\u78B0 <small>\u523B\u5B50</small></button>`:""}
        ${(a.chow||[]).map(l=>`<button class="act-btn act-btn--ink" data-action="claim" data-claim="chow" data-chow-start="${l.start}" ${o}>\u5403 <small>${ni(l.label)}</small></button>`).join("")}
        <button class="act-btn act-btn--pass" data-action="claim" data-claim="pass" ${o}>\u904E <small>\u4E0D\u5BA3\u544A</small></button>
      </div>
    </div>`}else if(e.phase==="claiming"&&e.claimWaiting)r='<div class="action-wait"><span class="spinner spinner--light"></span><span>\u7B49\u5F85\u5176\u4ED6\u73A9\u5BB6\u8868\u614B\u2026</span></div>';else if(e.phase==="discard"&&e.turn===n){let a=e.selfActions||{canHu:!1,angang:[],addGang:[]},o=v.selectedTileId,l=o!=null&&e.hand.includes(o)?xn(o):null,c=v.actionLock?"disabled":"",d=[];a.canHu&&d.push(`<button class="act-btn act-btn--hu act-btn--pulse" data-action="self-action" data-kind="hu" ${c}>\u81EA\u6478 <small>\u80E1\u724C\u30FB+\u53F0</small></button>`);for(let h of a.angang||[])d.push(`<button class="act-btn act-btn--gold" data-action="self-action" data-kind="angang" data-tile-type="${h}" ${c}>\u6697\u69D3 <small>${kt[h]}</small></button>`);for(let h of a.addGang||[])d.push(`<button class="act-btn act-btn--gold" data-action="self-action" data-kind="addgang" data-tile-type="${h}" ${c}>\u52A0\u69D3 <small>${kt[h]}</small></button>`);l!=null&&d.unshift(`<button class="act-btn act-btn--discard" data-action="discard-selected" ${c}>\u6253\u51FA <small>${kt[l]}</small><kbd>Enter</kbd></button>`),d.push(`<button class="act-btn act-btn--hint" data-action="hint-discard" title="${s?"\u6559\u7DF4\u63D0\u793A\uFF1A\u6311\u4E00\u5F35\u6700\u8A72\u6253\u51FA\u7684\u724C":"\u8B93 AI \u5E6B\u4F60\u6311\u4E00\u5F35\u597D\u724C"}" ${c}>${oe("tip")}<span>\u63D0\u793A</span></button>`);let u=s?a.canHu?`\u5927\u724C\u5B8C\u6210\uFF01\u6309\u300C\u81EA\u6478\u300D\u6536\u4E0B ${s.lesson.name}`:s.mode==="learn"?"\u6559\u7DF4\u5DF2\u9396\u4F4F\u5FC5\u8981\u724C\u30FB\u9EDE\u9078\u8981\u6253\u51FA\u7684\u724C":"\u597D\u904B\u6478\u724C\u5DF2\u5C31\u7DD2\u30FB\u9EDE\u9078\u8981\u6253\u51FA\u7684\u724C":"\u8F2A\u5230\u4F60\u4E86\u30FB\u8ACB\u9EDE\u9078\u624B\u724C";r=`<div class="action-card">
      <div class="action-status"><span class="status-dot"></span><span>${l!=null?`\u5DF2\u9078 ${kt[l]}\u30FB\u518D\u6309\u4E00\u6B21\u6216\u6309\u300C\u6253\u51FA\u300D`:u}</span>${Yp()}</div>
      <div class="action-buttons">${d.join("")}</div>
    </div>`}i.innerHTML=r,i.classList.toggle("is-visible",!!r)}function Ji(){let i=document.getElementById("hand-sr");if(!i||!v.game)return;let{view:e,meta:t}=v.game;if(e.phase==="over"||!e.hand?.length){i.innerHTML="";return}let n=e.drawnTileId,s=n!=null&&e.hand.includes(n)?[...e.hand.filter(r=>r!==n),n]:e.hand;i.innerHTML=s.map(r=>{let a=xn(r);return`<button type="button" data-action="sr-select" data-tile-id="${r}" aria-pressed="${v.selectedTileId===r}">${kt[a]}${r===n?"\uFF08\u525B\u6478\u5230\uFF09":""}</button>`}).join("")}function ji(){let i=document.getElementById("mobile-hand");if(!i||!v.game)return;let{view:e}=v.game,t=rf();if(!t.length){i.innerHTML="";return}let n=e.drawnTileId;i.innerHTML=t.map(r=>{let a=xn(r);return`<button type="button" class="${["mobile-tile",r===n?"is-drawn":"",r===v.selectedTileId?"is-selected":""].filter(Boolean).join(" ")}" data-action="mobile-tile" data-tile-id="${r}" aria-label="${kt[a]}${r===n?"\uFF0C\u525B\u6478\u5230":""}" aria-pressed="${r===v.selectedTileId}"><img src="${ml(a)}" alt="" draggable="false"></button>`}).join("");let s=i.querySelector(".is-selected");if(s)try{s.scrollIntoView({inline:"nearest",block:"nearest"})}catch{}}function tf(){if(v.screen!=="game"||!v.game)return;let i=v.game.view?.deadline;if(!i){v.countdownDeadline=0;return}let e=Date.now()+v.clockOffset,t=i-e;v.countdownDeadline!==i&&(v.countdownDeadline=i,v.lastTickSecond=null);let n=Math.max(0,Math.ceil(t/1e3));document.querySelectorAll("[data-deadline]").forEach(s=>{if(s.dataset.deadline!==String(i))return;s.textContent!==String(n)&&(s.textContent=String(n));let r=n<=5;s.classList.toggle("is-urgent",r),s.closest(".action-timer, .deadline-pill")?.classList.toggle("is-urgent",r)}),t>0&&t<=5600&&n!==v.lastTickSecond&&n>0&&(v.lastTickSecond=n,Te.playSfx("tick"))}function ni(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}function wi(i,e="info",t=2200){let n=document.getElementById("event-toast");n&&(clearTimeout(v.eventToastTimer),n.textContent=i,n.dataset.tone=e,n.classList.remove("is-visible"),n.offsetWidth,n.classList.add("is-visible"),v.eventToastTimer=setTimeout(()=>n.classList.remove("is-visible"),t))}function Cl(){clearTimeout(v.eventToastTimer),v.eventToastTimer=null;let i=document.getElementById("event-toast");i&&i.classList.remove("is-visible")}function aa(i,e,t="gold"){let n=document.getElementById("call-banner");n&&(clearTimeout(v.bannerTimer),n.dataset.tone=t,n.innerHTML=`<span class="call-word">${ni(i)}</span><span class="call-sub">${ni(e)}</span>`,n.classList.remove("is-showing"),n.offsetWidth,n.classList.add("is-showing"),v.bannerTimer=setTimeout(()=>n.classList.remove("is-showing"),1150))}function nf(){clearTimeout(v.bannerTimer),v.bannerTimer=null;let i=document.getElementById("call-banner");i&&i.classList.remove("is-showing")}function b_(i){if(!i||!v.game)return;let{view:e,room:t,meta:n}=v.game,s=n.youSeat,r=o=>Kp(o),a=i.tileType!=null?kt[i.tileType]:"";switch(i.type){case"discard":Te.playSfx("discard"),wi(`${r(i.seat)} \u6253\u51FA ${a}`,"discard",1800);break;case"peng":Te.playSfx("peng"),aa("\u78B0\uFF01",`${r(i.seat)}\u30FB${a}`,"jade"),wi(`${r(i.seat)} \u78B0\u4E86 ${a}`,"claim",2200);break;case"gang":Te.playSfx("gang"),aa("\u69D3\uFF01",`${r(i.seat)}\u30FB\u660E\u69D3 ${a}`,"gold"),wi(`${r(i.seat)} \u660E\u69D3 ${a}`,"claim",2300);break;case"angang":Te.playSfx("gang"),aa("\u6697\u69D3\uFF01",`${r(i.seat)}\u30FB${a} \xD7 4`,"gold"),wi(`${r(i.seat)} \u6697\u69D3\u56DB\u5F35 ${a}`,"claim",2300);break;case"addgang":Te.playSfx("gang"),aa("\u52A0\u69D3\uFF01",`${r(i.seat)}\u30FB${a}`,"gold"),wi(`${r(i.seat)} \u52A0\u69D3 ${a}`,"claim",2300);break;case"chow":{Te.playSfx("chow");let o=i.start!=null?[0,1,2].map(l=>kt[i.start+l]).join("\u3001"):"";aa("\u5403\uFF01",`${r(i.seat)}\u30FB${o}`,"ink"),wi(`${r(i.seat)} \u5403 ${a}\uFF0C\u6E4A\u6210 ${o}`,"claim",2400);break}case"hu":Te.playSfx("hu",{soft:i.seat!==s}),Cl(),Rl(e.handNo,560);break;case"drawgame":Te.playSfx("drawgame"),Cl(),Rl(e.handNo,360);break;default:break}}function Rl(i,e){clearTimeout(v.resultTimer),v.resultTimer=setTimeout(()=>{v.resultTimer=null,!(!v.game||v.game.view.phase!=="over"||v.game.view.handNo!==i)&&(v.resultHidden||(v.resultVisible=!0,Cl(),nf(),Dl()))},e)}function __(){if(!v.game)return"";let{view:i,meta:e,room:t}=v.game;return JSON.stringify([e.roomId,i.handNo,e.isHost,e.modeKind,i.result?.scoresAfter,t.seats.map(n=>[n.occupied,n.name,n.score,n.isHost,n.isAI])])}function Dl(){let i=document.getElementById("result-root"),e=document.getElementById("reopen-result");if(!i)return;let t=!!v.game&&v.game.view.phase==="over"&&!!v.game.view.result,n=t&&!v.resultHidden&&v.resultVisible;if(document.body.classList.toggle("has-result",n),!n){i.innerHTML="",e&&e.classList.toggle("hidden",!(t&&v.resultHidden));return}let s=__();if(s===v.resultSig&&i.querySelector(".result-overlay")){e&&e.classList.add("hidden");return}v.resultSig=s;let{view:r,meta:a,room:o}=v.game;i.innerHTML=Gp({view:r,meta:a,room:o,myId:v.user?.id}),e&&e.classList.add("hidden")}function sf(){!v.game||v.game.view.phase!=="over"||(v.resultHidden=!0,v.resultVisible=!1,clearTimeout(v.resultTimer),v.resultTimer=null,v.resultSig="",Dl(),Te.ctx&&Te.playSfx("click"))}function y_(){!v.game||v.game.view.phase!=="over"||(v.resultHidden=!1,v.resultVisible=!0,v.resultSig="",Dl(),Te.ctx&&Te.playSfx("click"))}function v_(i){an(),v.pendingJoin=!1,v.pendingCreate=!1,v.joinError="";let e=v.game,t=v.screen!=="game"||!document.getElementById("game-shell"),n=!e||e.meta.roomId!==i.meta.roomId||e.meta.youSeat!==i.meta.youSeat||e.view.handNo!==i.view.handNo||(e.room?.code||null)!==(i.room?.code||null);if(v.clockOffset=(i.meta.serverNow??Date.now())-Date.now(),v.actionLock=!1,v.room=i.room,v.game={view:i.view,meta:i.meta,room:i.room},t&&(Cn(),Zp(),El(),Ks("game"),Ze.screen.innerHTML=Hp(),v.lastEventKey=null,v.lastTurnKey=null,v.resultHidden=!1,v.resultVisible=!1,v.resultSig="",v.selectedTileId=null,v.countdownDeadline=0),n){El(),document.body.classList.remove("has-result"),v.selectedTileId=null,v.resultHidden=!1,v.resultVisible=!1,v.resultSig="",v.lastEventKey=null,v.lastTurnKey=null,v.countdownDeadline=0,v.lastTickSecond=null;let a=document.getElementById("result-root");a&&(a.innerHTML=""),document.getElementById("reopen-result")?.classList.add("hidden"),nf(),Cl()}Dt&&Dt.setGameView(i.view,i.meta);let{view:s,meta:r}=v.game;v.selectedTileId!=null&&!(s.phase==="discard"&&s.turn===r.youSeat&&s.hand.includes(v.selectedTileId))&&(v.selectedTileId=null),Dt?.setSelectedTile(v.selectedTileId),ef(),S_(e,i,{entering:t,handChanged:n})}function S_(i,e,{entering:t,handChanged:n}){let{view:s,meta:r}=e,a=r.youSeat,o=s.event,l=!1;if(o){let c=`${r.roomId}:${s.handNo}:${o.seq}`;v.lastEventKey!==c&&(v.lastEventKey=c,l=!0)}if(n?(Te.playSfx("deal"),s.phase==="discard"&&(r.academy?wi(`\u5927\u724C\u5B78\u5802\u30FB${r.academy.lesson.name}\uFF08${r.academy.mode==="learn"?"\u5B78\u7FD2\u6A21\u5F0F":"\u7C21\u6613\u6A21\u5F0F"}\uFF09`,"info",2600):wi(`\u65B0\u4E00\u5C40\u958B\u59CB\u30FB${Kp(s.dealer)}\u5750\u838A`,"info",2200)),s.phase==="over"&&Rl(s.handNo,420)):l&&o.type!=="deal"&&b_(o),s.phase==="over"&&v.resultTimer==null&&!v.resultVisible&&!v.resultHidden&&Rl(s.handNo,420),s.phase==="discard"&&s.turn===a){let c=`d:${s.handNo}:${o?.seq||0}`;v.lastTurnKey!==c&&(v.lastTurnKey=c,n||Te.playSfx("turn"))}else if(s.phase==="claiming"&&s.claimOptions){let c=`c:${s.handNo}:${o?.seq||0}`;v.lastTurnKey!==c&&(v.lastTurnKey=c,n||Te.playSfx("turn"))}else s.phase==="over"&&(v.lastTurnKey=null)}function Il(i){if(!v.game||v.screen!=="game")return;let{view:e,meta:t}=v.game,n=t.youSeat;if(e.phase==="claiming"&&e.claimOptions){Te.playSfx("error"),It("\u8ACB\u5148\u9078\u64C7\u8981\u5403\u3001\u78B0\u3001\u69D3\u3001\u80E1\uFF0C\u6216\u6309\u300C\u904E\u300D\u3002","info",1900);return}if(e.phase!=="discard"||e.turn!==n){Te.playSfx("error");return}if(v.actionLock||!e.hand.includes(i))return;let s=Qp(i);if(s){Te.playSfx("error"),It(s,"info",2200);return}if(v.selectedTileId===i){Id();return}v.selectedTileId=i,Dt?.setSelectedTile(i),Te.playSfx("select"),Ei(),Ji(),ji()}function Id(){if(!v.game||v.actionLock)return;let{view:i,meta:e}=v.game,t=e.youSeat,n=v.selectedTileId;if(i.phase!=="discard"||i.turn!==t||n==null||!i.hand.includes(n))return;let s=Qp(n);if(s){Te.playSfx("error"),It(s,"info",2200);return}if(v.actionLock=!0,Te.playSfx("click"),!Tt({type:"game:action",action:{action:"discard",tileId:n}})){v.actionLock=!1;return}v.selectedTileId=null,Dt?.setSelectedTile(null),Ei(),Ji(),ji()}function M_(i,e){if(!v.game||v.actionLock)return;let{view:t}=v.game,n=t.claimOptions;if(t.phase!=="claiming"||!n||i==="hu"&&!n.hu||i==="gang"&&!n.gang||i==="peng"&&!n.peng||i==="chow"&&!(n.chow||[]).some(a=>a.start===Number(e)))return;v.actionLock=!0,Te.playSfx("click");let s={action:i};if(i==="chow"&&(s.chowStart=Number(e)),!Tt({type:"game:action",action:s})){v.actionLock=!1;return}Ei()}function w_(i,e){if(!v.game||v.actionLock)return;let{view:t,meta:n}=v.game;if(t.phase!=="discard"||t.turn!==n.youSeat)return;let s=t.selfActions||{};if(i==="hu"&&!s.canHu||i==="angang"&&!(s.angang||[]).includes(Number(e))||i==="addgang"&&!(s.addGang||[]).includes(Number(e)))return;v.actionLock=!0,Te.playSfx("click");let r={action:i};(i==="angang"||i==="addgang")&&(r.tileType=Number(e)),Tt({type:"game:action",action:r})||(v.actionLock=!1)}function rf(){if(!v.game)return[];let{view:i}=v.game,e=i.drawnTileId;return e!=null&&i.hand.includes(e)?[...i.hand.filter(t=>t!==e),e]:[...i.hand]}function Pd(){if(!v.game)return;let{view:i,meta:e}=v.game;if(!(v.actionLock||i.phase!=="discard"||i.turn!==e.youSeat)){if(e.academy){let t=e.academy.lesson;if(i.selfActions?.canHu){Te.playSfx("select"),It(`\u5927\u724C\u5B8C\u6210\u4E86\uFF01\u6309\u300C\u81EA\u6478\u300D\u6536\u4E0B${t.name}\u3002`,"success",2300);return}let n=Rp(i.hand,t.targetCounts),s=n==null?null:i.hand.find(a=>xn(a)===n);if(s==null){It("\u76EE\u524D\u6C92\u6709\u53EF\u4EE5\u6253\u51FA\u7684\u591A\u9918\u724C\uFF0C\u5148\u770B\u770B\u76EE\u6A19\u5361\u5427\u3002","info",2e3);return}v.selectedTileId=s,Dt?.setSelectedTile(s),Te.playSfx("select"),Ei(),Ji(),ji();let r=t.targetCounts[n]||0;It(r===0?`\u6559\u7DF4\u63D0\u793A\uFF1A\u6253\u51FA\u300C${kt[n]}\u300D\uFF0C\u5B83\u4E0D\u5728\u300C${t.name}\u300D\u7684\u724C\u578B\u88E1\u3002`:`\u6559\u7DF4\u63D0\u793A\uFF1A\u6253\u51FA\u591A\u51FA\u4F86\u7684\u300C${kt[n]}\u300D\u3002`,"info",2500);return}try{let t=Cp(i.hand,i.melds[e.youSeat]?.length||0);if(t==null)return;v.selectedTileId=t,Dt?.setSelectedTile(t),Te.playSfx("select"),Ei(),Ji(),ji(),It(`\u63D0\u793A\uFF1A\u6253\u51FA\u300C${kt[xn(t)]}\u300D\u662F\u500B\u597D\u9078\u64C7\u3002`,"info",2300)}catch{It("\u76EE\u524D\u7121\u6CD5\u63D0\u4F9B\u63D0\u793A\u3002","error",1800)}}}function T_(i){if(!v.game)return;let{view:e,meta:t}=v.game;if(e.phase!=="discard"||e.turn!==t.youSeat||v.actionLock)return;let n=rf();if(t.academy?.mode==="learn"){if(e.selfActions?.canHu){Te.playSfx("error"),It(`\u4F60\u5DF2\u7D93\u5B8C\u6210\u300C${t.academy.lesson.name}\u300D\u4E86\uFF01\u6309\u300C\u81EA\u6478\u300D\u80E1\u724C\u5427\u3002`,"info",2100);return}n=n.filter(a=>!Td(e.hand,t.academy.lesson.targetCounts,a))}if(!n.length)return;let s=v.selectedTileId!=null?n.indexOf(v.selectedTileId):-1,r=s===-1?i>0?0:n.length-1:(s+i+n.length)%n.length;v.selectedTileId=n[r],Dt?.setSelectedTile(v.selectedTileId),Te.playSfx("select"),Ei(),Ji(),ji()}function E_(){v.selectedTileId=null,Dt?.setSelectedTile(null),Ei(),Ji(),ji()}function A_(){if(!v.game)return;let{view:i,meta:e}=v.game;if(i.phase==="over"){e.modeKind==="online"&&e.isHost?Tt({type:"room:close"}):Tt({type:"room:leave"});return}v.modal="leave",Js()}function C_(){if(v.pendingJoin)return;let i=document.getElementById("join-code"),e=String(i?.value??v.joinCode??"").trim().toUpperCase();if(v.joinCode=e,!/^[A-Z0-9]{4}$/.test(e)){v.joinError="\u8ACB\u8F38\u5165 4 \u4F4D\u6578\u7684\u724C\u623F\u4EE3\u865F\uFF08\u82F1\u6587\u5B57\u6BCD\u6216\u6578\u5B57\uFF09\u3002",js(),setTimeout(()=>document.getElementById("join-code")?.focus(),30);return}v.joinError="",v.pendingJoin=!0;let t=document.getElementById("join-error");if(t&&(t.classList.remove("is-visible"),t.textContent=""),!Tt({type:"room:join",code:e})){v.pendingJoin=!1;return}pn("\u6B63\u5728\u524D\u5F80\u724C\u623F\u2026")}async function af(i,e){if(i)switch(i){case"auth-tab":{if(v.authBusy)return;let t=e.dataset.mode==="login"?"login":"register";if(t===v.authMode)return;v.authMode=t,v.authError="",Ti(),setTimeout(()=>document.querySelector(t==="login"?"#auth-password":"#auth-account")?.focus(),30);return}case"pick-avatar":{if(v.authBusy)return;let t=e.dataset.avatar;if(!t)return;let n=document.getElementById("auth-nickname");n&&(v.authDraft.nickname=n.value);let s=document.getElementById("auth-account");s&&(v.authDraft.account=s.value),v.authDraft.avatar=t,Te.ctx&&Te.playSfx("select");let r=document.getElementById("avatar-picker");r?r.querySelectorAll(".avatar-choice").forEach(a=>{let o=a.dataset.avatar===t;a.classList.toggle("is-active",o),a.setAttribute("aria-checked",String(o))}):Ti();return}case"logout":await d_();return;case"toggle-bgm":await Te.toggleMusic(),Te.getState().running&&Te.getState().musicOn&&Te.playSfx("click"),zn();return;case"toggle-sfx":await Te.toggleSfx(),Te.playSfx("click"),zn();return;case"toggle-audio-panel":v.audioOpen=!v.audioOpen,zn();return;case"set-track":await Te.setTrack(e.dataset.track),Te.playSfx("select"),zn();return;case"start-solo":if(v.pendingCreate)return;v.pendingCreate=!0,Tt({type:"solo:start",mode:"solo"})?pn("\u6B63\u5728\u70BA\u4F60\u6D17\u724C\u2026"):v.pendingCreate=!1;return;case"start-practice":if(v.pendingCreate)return;v.pendingCreate=!0,Tt({type:"solo:start",mode:"team_practice"})?pn("\u6B63\u5728\u53EC\u96C6\u660E\u661F\u968A\u53CB\u2026"):v.pendingCreate=!1;return;case"open-academy":if(v.pendingCreate)return;v.modal="academy",v.modalData={mode:e.dataset.mode==="easy"?"easy":"learn"},Js(),Te.ctx&&Te.playSfx("click");return;case"academy-mode":if(v.modal!=="academy")return;v.modalData={mode:e.dataset.mode==="easy"?"easy":"learn"},Js(),Te.ctx&&Te.playSfx("select");return;case"start-academy":{if(v.pendingCreate)return;let t=e.dataset.lesson||"",n=e.dataset.mode==="easy"?"easy":"learn";if(!t)return;v.pendingCreate=!0,Cn(),Tt({type:"solo:start",mode:n,lessonId:t})?pn(n==="learn"?"\u6559\u7DF4\u6B63\u5728\u70BA\u4F60\u64FA\u597D\u5927\u724C\u724C\u578B\u2026":"\u597D\u904B\u6B63\u5728\u919E\u91C0\u2026"):v.pendingCreate=!1;return}case"open-academy-lesson":if(!v.game?.meta?.academy)return;v.modal="lesson",Js(),Te.ctx&&Te.playSfx("click");return;case"academy-restart":if(v.pendingCreate)return;v.pendingCreate=!0,Tt({type:"academy:restart"})?(Cn(),pn("\u6B63\u5728\u91CD\u65B0\u64FA\u597D\u9019\u4E00\u8AB2\u7684\u724C\u2026")):v.pendingCreate=!1;return;case"create-room":if(v.pendingCreate)return;v.pendingCreate=!0,v.joinError="",Tt({type:"room:create",teamMode:!0})?pn("\u6B63\u5728\u4F48\u7F6E\u79C1\u4EBA\u724C\u623F\u2026"):v.pendingCreate=!1;return;case"take-seat":Te.playSfx("click"),Tt({type:"room:seat",seat:Number(e.dataset.seat)});return;case"add-bot":Te.playSfx("click"),Tt({type:"room:addBot"});return;case"remove-bot":Te.playSfx("click"),Tt({type:"room:removeBot",seat:Number(e.dataset.seat)});return;case"start-room":Te.playSfx("click"),Tt({type:"room:start"})&&pn("\u6B63\u5728\u767C\u724C\u2026");return;case"leave-room":pn("\u6B63\u5728\u96E2\u958B\u724C\u623F\u2026"),Tt({type:"room:leave"})||an();return;case"copy-code":{let t=v.room?.code;t&&$p(t,"\u724C\u623F\u4EE3\u865F\u5DF2\u8907\u88FD\uFF0C\u5FEB\u50B3\u7D66\u968A\u53CB\uFF01");return}case"copy-invite":{let t=v.room?.code;t&&$p(`\u5FEB\u4F86\u300A\u6478\u9B5A\u4E09\u7F3A\u4E00\u300B\u548C\u6211\u7D44\u968A\u6253\u724C\uFF01\u724C\u623F\u4EE3\u865F\uFF1A${t}\uFF0C\u52A0\u5165\u7DB2\u5740\uFF1A${location.origin}`,"\u9080\u8ACB\u6587\u5B57\u5DF2\u8907\u88FD\uFF0C\u8CBC\u7D66\u968A\u53CB\u5C31\u80FD\u4E00\u8D77\u958B\u684C\uFF01");return}case"open-rules":l_();return;case"close-modal":Cn();return;case"modal-backdrop":return;case"leave-table":A_();return;case"confirm-leave":Cn(),pn("\u6B63\u5728\u96E2\u958B\u724C\u684C\u2026"),Tt({type:"room:leave"})||an();return;case"reset-camera":Dt?.resetCamera(),Te.playSfx("click"),It("\u5DF2\u91CD\u7F6E\u724C\u684C\u8996\u89D2\u3002","info",1500);return;case"next-hand":if(v.actionLock)return;v.actionLock=!0,Te.playSfx("click"),Tt({type:"room:nextHand"})?pn("\u6B63\u5728\u6D17\u724C\uFF0C\u6E96\u5099\u4E0B\u4E00\u5C40\u2026"):v.actionLock=!1;return;case"result-leave":pn("\u6B63\u5728\u96E2\u958B\u724C\u684C\u2026"),Tt({type:"room:leave"})||an();return;case"result-close":pn("\u6B63\u5728\u7D50\u675F\u724C\u623F\u2026"),Tt({type:"room:close"})||an();return;case"hide-result":sf();return;case"show-result":y_();return;case"discard-selected":Id();return;case"claim":M_(e.dataset.claim,e.dataset.chowStart);return;case"self-action":w_(e.dataset.kind,e.dataset.tileType);return;case"hint-discard":Pd();return;case"sr-select":Il(Number(e.dataset.tileId));return;case"mobile-tile":Il(Number(e.dataset.tileId));return;default:return}}function R_(i){let e=i.target.closest?.("[data-action]");if(v.audioOpen&&!i.target.closest?.("#sound-dock")&&(v.audioOpen=!1,zn()),!e)return;let t=e.dataset.action;if(t==="modal-backdrop"){i.target===e&&Cn();return}e.disabled||Promise.resolve(af(t,e)).catch(n=>{console.error(n),an(),v.actionLock=!1,It("\u8655\u7406\u52D5\u4F5C\u6642\u767C\u751F\u932F\u8AA4\uFF0C\u8ACB\u518D\u8A66\u4E00\u6B21\u3002","error",2200)})}function I_(i){i.target.id==="auth-form"?s_(i):i.target.id==="join-form"&&(i.preventDefault(),C_())}function P_(i){let e=i.target;if(e){if(e.id==="join-code"){let t=String(e.value||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4);if(v.joinCode=t,e.value!==t&&(e.value=t),v.joinError){v.joinError="";let n=document.getElementById("join-error");n&&(n.classList.remove("is-visible"),n.textContent="")}return}if(e.id==="auth-account"){v.authDraft.account=e.value;return}if(e.id==="auth-nickname"){v.authDraft.nickname=e.value;let t=(Array.from(e.value.trim())[0]||"\u96C0").toUpperCase();document.querySelectorAll("#avatar-picker .seal-glyph").forEach(n=>{n.textContent=t});return}if(e.matches?.("[data-audio-volume]")){let t=Math.min(1,Math.max(0,Number(e.value)/100));e.dataset.audioVolume==="music"?Te.setMusicVolume(t):Te.setSfxVolume(t);let n=e.parentElement?.querySelector("output");n&&(n.textContent=String(Math.round(t*100)))}}}function L_(i){i.target?.matches?.("[data-audio-volume]")&&zn()}function k_(i){let e=i.target,t=e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable);if(i.key==="Escape"){if(v.modal){Cn(),i.preventDefault();return}if(v.audioOpen){v.audioOpen=!1,zn();return}if(t)return;if(v.screen==="game"&&v.game){let{view:r}=v.game;if(!v.resultHidden&&v.resultVisible&&r.phase==="over"){sf(),i.preventDefault();return}r.phase==="discard"&&v.selectedTileId!=null&&(E_(),i.preventDefault())}return}if(t||v.modal||v.screen!=="game"||!v.game)return;let{view:n,meta:s}=v.game;i.key==="Enter"?n.phase==="discard"&&n.turn===s.youSeat&&v.selectedTileId!=null&&(i.preventDefault(),Id()):i.key==="ArrowLeft"||i.key==="ArrowRight"?n.phase==="discard"&&n.turn===s.youSeat&&(i.preventDefault(),T_(i.key==="ArrowRight"?1:-1)):(i.key==="h"||i.key==="H")&&n.phase==="discard"&&n.turn===s.youSeat&&(i.preventDefault(),Pd())}function D_(i){Il(i)}function of(i){console.error("3D \u5834\u666F\u555F\u52D5\u5931\u6557\uFF1A",i),Ze.bootError&&(Ze.bootError.classList.remove("hidden"),Ze.bootError.innerHTML='<div class="boot-error__card"><span class="brand-seal"><span>\u96C0</span></span><h2>3D \u724C\u684C\u66AB\u6642\u7121\u6CD5\u8F09\u5165</h2><p>\u9019\u500B\u700F\u89BD\u5668\u76EE\u524D\u7121\u6CD5\u555F\u7528 WebGL\u3002\u8ACB\u4F7F\u7528\u652F\u63F4\u786C\u9AD4\u52A0\u901F\u7684 Chrome\u3001Edge \u6216 Firefox\uFF0C\u4E26\u78BA\u8A8D\u5DF2\u958B\u555F\u300C\u5716\u5F62\u52A0\u901F\u300D\uFF0C\u518D\u91CD\u65B0\u6574\u7406\u9801\u9762\u3002</p><button class="btn btn--gold" onclick="location.reload()">\u91CD\u65B0\u6574\u7406</button></div>')}async function N_(){Ze.bootError&&Ze.bootError.classList.add("hidden"),n_(),document.addEventListener("click",R_),document.addEventListener("submit",I_),document.addEventListener("input",P_),document.addEventListener("change",L_),document.addEventListener("keydown",k_);try{await Promise.race([Promise.all([document.fonts.ready,document.fonts.load('900 48px "Noto Serif TC"',"\u6478\u9B5A\u4E09\u7F3A\u4E00"),document.fonts.load('600 20px "Noto Sans TC"',"\u6478\u9B5A\u4E09\u7F3A\u4E00")]),new Promise(i=>setTimeout(i,2200))])}catch{}try{Dt=new gl(document.getElementById("scene"),{onTileClick:D_}),Dt.init(),Dt.setAmbient("hero")}catch(i){Dt=null,of(i),document.body.classList.add("no-webgl")}if(Ks("auth"),Ti(),document.body.classList.add("is-ready"),t_=setInterval(tf,140),v.token)try{let i=await fetch("/api/me",{headers:{Authorization:`Bearer ${v.token}`}});if(i.ok){let e=await i.json();e.user&&(v.user=e.user,v.authDraft={account:e.user.account,nickname:e.user.nickname,avatar:e.user.avatar},await Ll())}else v.token="",localStorage.removeItem("maj_token")}catch{}}N_().catch(i=>{console.error(i),of(i)});
