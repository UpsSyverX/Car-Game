(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var tr=1e3,wo=1001,gc=1002,_c=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,te=33776,j=33777,M=33778,ne=33779,re=35840,ie=35841,N=35842,ae=35843,P=36196,oe=37492,se=37496,ce=37488,le=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,et=36494,tt=36495,nt=36283,rt=36284,it=36285,at=36286,ot=2300,st=2301,ct=2302,lt=2303,F=2400,ut=2401,dt=2402,ft=3200,pt=`srgb`,I=`srgb-linear`,mt=`linear`,L=`srgb`,ht=7680,gt=35044,_t=35048,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,R(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=Math.PI/180,tn=180/Math.PI;function nn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function B(e,t,n){return Math.max(t,Math.min(n,e))}function rn(e,t,n){return(1-n)*e+n*t}function an(e){return 2**Math.floor(Math.log2(e))}function on(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var V=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(B(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ln.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ln.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return cn.copy(this).projectOnVector(e),this.sub(cn)}reflect(e){return this.sub(cn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(B(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cn=new H,ln=new sn,U=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(un.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(un.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(un.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},un=new U,dn=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fn=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),pn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=mn(e.r),e.g=mn(e.g),e.b=mn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=hn(e.r),e.g=hn(e.g),e.b=hn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:dn,fromXYZ:fn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:L,toXYZ:dn,fromXYZ:fn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function mn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function hn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var gn,_n=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gn===void 0&&(gn=yt(`canvas`)),gn.width=e.width,gn.height=e.height;let t=gn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=gn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=mn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(mn(t[e]/255)*255):t[e]=mn(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},vn=0,yn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vn++}),this.uuid=nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(bn(r[t].image)):e.push(bn(r[t]))}else e=bn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function bn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?_n.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var xn=0,Sn=new H,Cn=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=wo,i=wo,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xn++}),this.uuid=nn(),this.name=``,this.source=new yn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sn).x}get height(){return this.source.getSize(Sn).y}get depth(){return this.source.getSize(Sn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x-=Math.floor(e.x);break;case wo:e.x=e.x<0?0:1;break;case gc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y-=Math.floor(e.y);break;case wo:e.y=e.y<0?0:1;break;case gc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null,Cn.DEFAULT_MAPPING=300,Cn.DEFAULT_ANISOTROPY=1;var wn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=B(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=B(this.x,e.x,t.x),this.y=B(this.y,e.y,t.y),this.z=B(this.z,e.z,t.z),this.w=B(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=B(this.x,e,t),this.y=B(this.y,e,t),this.z=B(this.z,e,t),this.w=B(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(B(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tn=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new wn(0,0,e,t),this.scissorTest=!1,this.viewport=new wn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Cn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new yn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},En=class extends Tn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},er=class extends Cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_c,this.minFilter=_c,this.wrapR=wo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Cn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_c,this.minFilter=_c,this.wrapR=wo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/nr.setFromMatrixColumn(e,0).length(),i=1/nr.setFromMatrixColumn(e,1).length(),a=1/nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ir,e,ar)}lookAt(e,t,n){let r=this.elements;return cr.subVectors(e,t),cr.lengthSq()===0&&(cr.z=1),cr.normalize(),or.crossVectors(n,cr),or.lengthSq()===0&&(Math.abs(n.z)===1?cr.x+=1e-4:cr.z+=1e-4,cr.normalize(),or.crossVectors(n,cr)),or.normalize(),sr.crossVectors(cr,or),r[0]=or.x,r[4]=sr.x,r[8]=cr.x,r[1]=or.y,r[5]=sr.y,r[9]=cr.y,r[2]=or.z,r[6]=sr.z,r[10]=cr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],j=r[3],M=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*j,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*te+c*re,i[1]=l*x+u*T+d*k+f*j,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*te+f*re,i[2]=p*x+m*T+h*k+g*j,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*te+g*re,i[3]=_*x+v*T+y*k+b*j,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*te+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=nr.set(r[0],r[1],r[2]).length(),o=nr.set(r[4],r[5],r[6]).length(),s=nr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),rr.copy(this);let c=1/a,l=1/o,u=1/s;return rr.elements[0]*=c,rr.elements[1]*=c,rr.elements[2]*=c,rr.elements[4]*=l,rr.elements[5]*=l,rr.elements[6]*=l,rr.elements[8]*=u,rr.elements[9]*=u,rr.elements[10]*=u,t.setFromRotationMatrix(rr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nr=new H,rr=new W,ir=new H(0,0,0),ar=new H(1,1,1),or=new H,sr=new H,cr=new H,lr=new W,ur=new sn,dr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(B(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-B(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(B(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-B(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(B(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-B(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ur.setFromEuler(this),this.setFromQuaternion(ur,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dr.DEFAULT_ORDER=`XYZ`;var fr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pr=0,mr=new H,hr=new sn,gr=new W,_r=new H,vr=new H,yr=new H,br=new sn,xr=new H(1,0,0),Sr=new H(0,1,0),Cr=new H(0,0,1),wr={type:`added`},Tr={type:`removed`},Er={type:`childadded`,child:null},ei={type:`childremoved`,child:null},ti=!0,ni=!0,ri=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=nn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new dr,r=new sn,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=ti,this.matrixWorldAutoUpdate=ni,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(xr,e)}rotateY(e){return this.rotateOnAxis(Sr,e)}rotateZ(e){return this.rotateOnAxis(Cr,e)}translateOnAxis(e,t){return mr.copy(e).applyQuaternion(this.quaternion),this.position.add(mr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xr,e)}translateY(e){return this.translateOnAxis(Sr,e)}translateZ(e){return this.translateOnAxis(Cr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_r.copy(e):_r.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(vr,_r,this.up):gr.lookAt(_r,vr,this.up),this.quaternion.setFromRotationMatrix(gr),r&&(gr.extractRotation(r.matrixWorld),hr.setFromRotationMatrix(gr),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?z(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tr),ei.child=e,this.dispatchEvent(ei),ei.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gr.multiply(e.parent.matrixWorld)),e.applyMatrix4(gr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wr),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,yr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,br,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ti}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ti=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ni}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ni=e}};ri.DEFAULT_UP=new H(0,1,0);var ii=class extends ri{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ai={type:`move`},oi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ai)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},si={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ci={h:0,s:0,l:0},li={h:0,s:0,l:0};function ui(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pn.workingColorSpace){return this.r=e,this.g=t,this.b=n,pn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=B(t,0,1),n=B(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ui(i,r,e+1/3),this.g=ui(i,r,e),this.b=ui(i,r,e-1/3)}return pn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=si[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mn(e.r),this.g=mn(e.g),this.b=mn(e.b),this}copyLinearToSRGB(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return pn.workingToColorSpace(di.copy(this),e),Math.round(B(di.r*255,0,255))*65536+Math.round(B(di.g*255,0,255))*256+Math.round(B(di.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pn.workingColorSpace){pn.workingToColorSpace(di.copy(this),t);let n=di.r,r=di.g,i=di.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=pn.workingColorSpace){return pn.workingToColorSpace(di.copy(this),t),e.r=di.r,e.g=di.g,e.b=di.b,e}getStyle(e=pt){pn.workingToColorSpace(di.copy(this),e);let t=di.r,n=di.g,r=di.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(li),ci.s===0&&(ci.h=li.h),li.s===0&&(li.h=ci.h);let n=rn(ci.h,li.h,t),r=rn(ci.s,li.s,t),i=rn(ci.l,li.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new G;G.NAMES=si;var fi=class extends ri{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new H,mi=new H,hi=new H,gi=new H,_i=new H,vi=new H,yi=new H,bi=new H,xi=new H,Si=new H,Ci=new wn,wi=new wn,Ti=new wn,Ei=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pi.subVectors(e,t),r.cross(pi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){pi.subVectors(r,t),mi.subVectors(n,t),hi.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(mi),s=pi.dot(hi),c=mi.dot(mi),l=mi.dot(hi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gi)!==null&&gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,gi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,gi.x),s.addScaledVector(a,gi.y),s.addScaledVector(o,gi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ci.setScalar(0),wi.setScalar(0),Ti.setScalar(0),Ci.fromBufferAttribute(e,t),wi.fromBufferAttribute(e,n),Ti.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ci,i.x),a.addScaledVector(wi,i.y),a.addScaledVector(Ti,i.z),a}static isFrontFacing(e,t,n,r){return pi.subVectors(n,t),mi.subVectors(e,t),pi.cross(mi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),pi.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;_i.subVectors(r,n),vi.subVectors(i,n),bi.subVectors(e,n);let s=_i.dot(bi),c=vi.dot(bi);if(s<=0&&c<=0)return t.copy(n);xi.subVectors(e,r);let l=_i.dot(xi),u=vi.dot(xi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(_i,a);Si.subVectors(e,i);let f=_i.dot(Si),p=vi.dot(Si);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(vi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return yi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(yi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(_i,a).addScaledVector(vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ea=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(na.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(na.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=na.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,na):na.fromBufferAttribute(r,t),na.applyMatrix4(e.matrixWorld),this.expandByPoint(na);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ra.copy(e.boundingBox)),ra.applyMatrix4(e.matrixWorld),this.union(ra)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,na),na.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ua),da.subVectors(this.max,ua),ia.subVectors(e.a,ua),aa.subVectors(e.b,ua),oa.subVectors(e.c,ua),!ha(ma,ia,aa,oa,da)))return!1;sa.subVectors(aa,ia),ca.subVectors(oa,aa),la.subVectors(ia,oa);let t=[0,-sa.z,sa.y,0,-ca.z,ca.y,0,-la.z,la.y,sa.z,0,-sa.x,ca.z,0,-ca.x,la.z,0,-la.x,-sa.y,sa.x,0,-ca.y,ca.x,0,-la.y,la.x,0];return ha(t,ia,aa,oa,da)?(fa.crossVectors(sa,ca),t=[fa.x,fa.y,fa.z],ha(t,ia,aa,oa,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,na).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(na).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ta)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ta=[new H,new H,new H,new H,new H,new H,new H,new H],na=new H,ra=new ea,ia=new H,aa=new H,oa=new H,sa=new H,ca=new H,la=new H,ua=new H,da=new H,fa=new H,pa=new H,ma=[1,0,0,0,1,0,0,0,1];function ha(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){pa.fromArray(e,a);let o=i.x*Math.abs(pa.x)+i.y*Math.abs(pa.y)+i.z*Math.abs(pa.z),s=t.dot(pa),c=n.dot(pa),l=r.dot(pa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ga=new H,_a=new V,va=0,ya=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:va++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:on(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix3(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyMatrix4(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.applyNormalMatrix(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ga.fromBufferAttribute(this,t),ga.transformDirection(e),this.setXYZ(t,ga.x,ga.y,ga.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=on(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ba=class extends ya{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xa=class extends ya{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Sa=class extends ya{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ca=new ea,wa=new H,Ta=new H,Ea=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ca.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wa,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ta.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Ta)),this.expandByPoint(wa.copy(e.center).sub(Ta)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},eo=0,to=new W,no=new ri,ro=new H,io=new ea,ao=new ea,oo=new H,so=new H,co=new H,lo=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eo++}),this.uuid=nn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?xa:ba)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return to.makeRotationFromQuaternion(e),this.applyMatrix4(to),this}rotateX(e){return to.makeRotationX(e),this.applyMatrix4(to),this}rotateY(e){return to.makeRotationY(e),this.applyMatrix4(to),this}rotateZ(e){return to.makeRotationZ(e),this.applyMatrix4(to),this}translate(e,t,n){return to.makeTranslation(e,t,n),this.applyMatrix4(to),this}scale(e,t,n){return to.makeScale(e,t,n),this.applyMatrix4(to),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ro).negate(),this.translate(ro.x,ro.y,ro.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Sa(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];io.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(this.boundingBox.min,io.min),co.addVectors(this.boundingBox.max,io.max),this.boundingBox.expandByPoint(so),this.boundingBox.expandByPoint(co)):(this.boundingBox.expandByPoint(io.min),this.boundingBox.expandByPoint(io.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(io.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ao.setFromBufferAttribute(n),this.morphTargetsRelative?(so.addVectors(io.min,ao.min),co.addVectors(io.max,ao.max),io.expandByPoint(so),io.expandByPoint(co)):(io.expandByPoint(ao.min),io.expandByPoint(ao.max))}io.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)oo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(oo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)oo.fromBufferAttribute(a,t),o&&(ro.fromBufferAttribute(e,t),oo.add(ro)),r=Math.max(r,n.distanceToSquared(oo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ya(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ya(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oo.fromBufferAttribute(e,t),oo.normalize(),e.setXYZ(t,oo.x,oo.y,oo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ya(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},uo=new H,fo=new H,po=new U,mo=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=uo.subVectors(n,t).cross(fo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(uo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||po.getNormalMatrix(e),r=this.coplanarPoint(uo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ho=0,go=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ho++}),this.uuid=nn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new mo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},_o=new H,vo=new H,yo=class extends ri{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type=`LOD`,Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(e){super.copy(e,!1);let t=e.levels;for(let e=0,n=t.length;e<n;e++){let n=t[e];this.addLevel(n.object.clone(),n.distance,n.hysteresis)}return this.autoUpdate=e.autoUpdate,this.transition=e.transition,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,i=0;for(;i<r.length&&!(t<r[i].distance);i++);return r.splice(i,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let e=t.splice(n,1);return this.remove(e[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let r=t[n].distance;if(t[n].object.visible&&this.transition===!1&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){_o.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(_o);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){_o.setFromMatrixPosition(e.matrixWorld),vo.setFromMatrixPosition(this.matrixWorld);let n=_o.distanceTo(vo)/e.zoom,r,i;for(t[0].object.visible=!0,r=1,i=t.length;r<i;r++){let e=t[r].distance;if(t[r].object.visible&&this.transition===!1&&(e-=e*t[r].hysteresis),n>=e)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}if(this._currentLevel=r-1,this._transitionProgress=0,this.transition===!0&&r<i&&t[r].hysteresis>0){let e=t[r].distance,i=e*(1-Math.min(t[r].hysteresis,1));n>i&&(t[r].object.visible=!0,this._transitionProgress=(n-i)/(e-i),r++)}for(;r<i;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);t.object.autoUpdate=this.autoUpdate,t.object.transition=this.transition,t.object.levels=[];let n=this.levels;for(let e=0,r=n.length;e<r;e++){let r=n[e];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}},bo=new H,xo=new H,So=new H,Co=new H,t=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bo.copy(this.origin).addScaledVector(this.direction,t),bo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xo.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(xo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=Co.dot(this.direction),s=-Co.dot(So),c=Co.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xo).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;bo.subVectors(e.center,this.origin);let n=bo.dot(this.direction),r=bo.dot(bo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,j;if(y>=b&&y>=x?(w=s,D=u,A=p,j=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,j=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,j=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let M=S/w,ne=C/w,re=1/w,ie=T-M*D,N=E-ne*D,ae=O-M*A,P=k-ne*A,oe=ee-M*j,se=te-ne*j,ce=oe*P-se*ae,le=ie*se-N*oe,ue=ae*N-P*ie;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=re*(ce*D+le*A+ue*j);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends go{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eo=new W,es=new t,ts=new Ea,ns=new H,rs=new H,is=new H,as=new H,os=new H,ss=new H,cs=new H,ls=new V,us=new V,ds=new V,fs=new wn,ps=new wn,ms=new H,hs=new H,gs=class extends ri{constructor(e=new lo,t=new To){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ps.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fs.fromBufferAttribute(a[e],t),o?ps.addScaledVector(fs,r):ps.addScaledVector(fs.sub(n),r))}n.add(ps)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(i),es.copy(e.ray).recast(e.near),ts.containsPoint(es.origin)===!1&&(es.intersectSphere(ts,ns)===null||es.origin.distanceToSquared(ns)>(e.far-e.near)**2)||(Eo.copy(i).invert(),es.copy(e.ray).applyMatrix4(Eo),(n.boundingBox===null||es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=_s(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=_s(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=_s(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=_s(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _s(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rs),e.getVertexAttribute(`position`,c,is),e.getVertexAttribute(`position`,l,as);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hs.copy(s),hs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hs);return c<n.near||c>n.far?null:{distance:c,point:hs.clone(),object:e}}(e,t,n,r,rs,is,as,ms);if(u){let t=new H;Ei.getBarycoord(ms,rs,is,as,t),i&&(e.getVertexAttribute(`uv`,s,ls),e.getVertexAttribute(`uv`,c,us),e.getVertexAttribute(`uv`,l,ds),u.uv=new V().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ls),e.getVertexAttribute(`uv1`,c,us),e.getVertexAttribute(`uv1`,l,ds),u.uv1=new V().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z)),o&&(e.getVertexAttribute(`normal`,s,os),e.getVertexAttribute(`normal`,c,ss),e.getVertexAttribute(`normal`,l,cs),u.normal=new H().addScaledVector(os,t.x).addScaledVector(ss,t.y).addScaledVector(cs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};Ei.getNormal(rs,is,as,n.normal),u.face=n,u.barycoord=t}return u}var vs=class extends Cn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_c,l=_c,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ys=class extends ya{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bs=new W,xs=new W,Ss=[],Cs=new ea,ws=new W,Ts=new gs,Es=new Ea,ec=class extends gs{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ws)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ea),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Cs.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(Cs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ea),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),Es.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(Es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ts.geometry=this.geometry,Ts.material=this.material,Ts.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),e.ray.intersectsSphere(Es)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bs),xs.multiplyMatrices(n,bs),Ts.matrixWorld=xs,Ts.raycast(e,Ss);for(let e=0,n=Ss.length;e<n;e++){let n=Ss[e];n.instanceId=i,n.object=this,t.push(n)}Ss.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},tc=new Ea,nc=new V(.5,.5),rc=new H,ic=class{constructor(e=new mo,t=new mo,n=new mo,r=new mo,i=new mo,a=new mo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tc)}intersectsSprite(e){return tc.center.set(0,0,0),tc.radius=.7071067811865476+nc.distanceTo(e.center),tc.applyMatrix4(e.matrixWorld),this.intersectsSphere(tc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rc.x=r.normal.x>0?e.max.x:e.min.x,rc.y=r.normal.y>0?e.max.y:e.min.y,rc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ac=new W,oc=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ic),n[e].setFromProjectionMatrix(ac,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ic),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},sc=class extends Cn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cc=class extends Cn{constructor(e,t,n=m,r,i,a,o=_c,s=_c,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new yn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lc=class extends cc{constructor(e,t=m,n=301,r,i,a=_c,o=_c,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},uc=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dc=class e extends lo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Sa(c,3)),this.setAttribute(`normal`,new Sa(l,3)),this.setAttribute(`uv`,new Sa(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fc=class e extends lo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Sa(u,3)),this.setAttribute(`normal`,new Sa(d,3)),this.setAttribute(`uv`,new Sa(f,2));function _(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pc=class e extends lo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Sa(i,3)),this.setAttribute(`normal`,new Sa(i.slice(),3)),this.setAttribute(`uv`,new Sa(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},mc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){R(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new V:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(B(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(B(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hc=class extends mc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends hc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var vc=new H,yc=new H,bc=new r,xc=new r,Sc=new r,Cc=class extends mc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(yc.subVectors(n[0],n[1]).add(n[0]),s=yc);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(vc.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=vc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),bc.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),xc.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Sc.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(bc.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),xc.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Sc.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(bc.calc(o),xc.calc(o),Sc.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Tc(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Ec(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var el=class extends mc{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Ec(e,n.x,r.x,i.x,a.x),Ec(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends mc{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Ec(e,n.x,r.x,i.x,a.x),Ec(e,n.y,r.y,i.y,a.y),Ec(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nl=class extends mc{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rl=class extends mc{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends mc{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=this.v0,r=this.v1,i=this.v2;return t.set(Tc(e,n.x,r.x,i.x),Tc(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends mc{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(Tc(e,n.x,r.x,i.x),Tc(e,n.y,r.y,i.y),Tc(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends mc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(wc(a,o.x,s.x,c.x,l.x),wc(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},sl=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:Cc,CubicBezierCurve:el,CubicBezierCurve3:tl,EllipseCurve:hc,LineCurve:nl,LineCurve3:rl,QuadraticBezierCurve:il,QuadraticBezierCurve3:al,SplineCurve:ol}),cl=class extends mc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new sl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ll=class extends cl{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new nl(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new il(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new el(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ol([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new hc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ul=class extends ll{constructor(e){super(e),this.uuid=nn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ll().fromJSON(n))}return this}};function dl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=fl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=fl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Cl(o))}i.sort(yl);for(let e=0;e<i.length;e++)n=bl(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ml(a,o,n,s,c,l,0),o}function fl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=su(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=su(i/r|0,e[i],e[i+1],a);return a&&tu(a,a.next)&&(cu(a),a=a.next),a}function pl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(tu(n,n.next)||eu(n.prev,n,n.next)===0)){if(cu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ml(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Sl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?gl(e,r,i,a):hl(e))t.push(c.i,e.i,l.i),cu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=_l(pl(e),t),ml(e,t,n,r,i,a,2)):o===2&&vl(e,t,n,r,i,a):ml(pl(e),t,n,r,i,a,1);break}}}function hl(e){let t=e.prev,n=e.next;if(eu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&Tl(r,o,i,s,a,c,p.x,p.y)&&eu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function gl(e,t,n,r){let i=e.prev,a=e.next;if(eu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=Sl(f,p,t,n,r),_=Sl(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Tl(o,l,s,u,c,d,v.x,v.y)&&eu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Tl(o,l,s,u,c,d,y.x,y.y)&&eu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&Tl(o,l,s,u,c,d,v.x,v.y)&&eu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&Tl(o,l,s,u,c,d,y.x,y.y)&&eu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _l(e,t){let n=e;do{let r=n.prev,i=n.next.next;!tu(r,i)&&nu(r,n,n.next,i)&&au(r,i)&&au(i,r)&&(t.push(r.i,n.i,i.i),cu(n),cu(n.next),n=e=i),n=n.next}while(n!==e);return pl(n)}function vl(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&El(o,e)){let s=ou(o,e);o=pl(o,o.next),s=pl(s,s.next),ml(o,t,n,r,i,a,0),ml(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function yl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function bl(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(tu(e,n))return n;do{if(tu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&wl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);au(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&xl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ou(n,e);return pl(r,r.next),pl(n,n.next)}function xl(e,t){return eu(e.prev,e,t.prev)<0&&eu(t.next,e,e.next)<0}function Sl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Cl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function wl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Tl(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&wl(e,t,n,r,i,a,o,s)}function El(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&nu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(au(e,t)&&au(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(eu(e.prev,e,t.prev)||eu(e,t.prev,t))||tu(e,t)&&eu(e.prev,e,e.next)>0&&eu(t.prev,t,t.next)>0)}function eu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function tu(e,t){return e.x===t.x&&e.y===t.y}function nu(e,t,n,r){let i=iu(eu(e,t,n)),a=iu(eu(e,t,r)),o=iu(eu(n,r,e)),s=iu(eu(n,r,t));return!!(i!==a&&o!==s||i===0&&ru(e,n,t)||a===0&&ru(e,r,t)||o===0&&ru(n,e,r)||s===0&&ru(n,t,r))}function ru(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function iu(e){return e>0?1:e<0?-1:0}function au(e,t){return eu(e.prev,e,e.next)<0?eu(e,t,e.next)>=0&&eu(e,e.prev,t)>=0:eu(e,t,e.prev)<0||eu(e,e.next,t)<0}function ou(e,t){let n=lu(e.i,e.x,e.y),r=lu(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function su(e,t,n,r){let i=lu(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function cu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function lu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var uu=class{static triangulate(e,t,n=2){return dl(e,t,n)}},du=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];fu(e),pu(n,e);let a=e.length;t.forEach(fu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,pu(n,t[e]);let o=uu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function fu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function pu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var mu=class e extends lo{constructor(e=new ul([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Sa(r,3)),this.setAttribute(`uv`,new Sa(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?hu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;du.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];du.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||z(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let ee=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ee[e]=A(D[e],D[n],D[r]);let te=[],j,M=ee.concat();for(let e=0,t=E;e<t;e++){let t=w[e];j=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),j[e]=A(t[e],t[r],t[i]);te.push(j),M=M.concat(j)}let ne;if(p===0)ne=du.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],ee[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];j=te[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],j[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=du.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],M[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],M[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],ee[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];j=te[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],j[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];P(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];P(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];P(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];P(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;N(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];N(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function N(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function P(e,t,i){se(e),se(t),se(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function oe(e,t,i,a){se(e),se(t),se(a),se(t),se(i),se(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function se(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new sl[i.type]().fromJSON(i)),new e(r,t.options)}},hu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}},gu=class e extends pc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_u=class e extends lo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Sa(p,3)),this.setAttribute(`normal`,new Sa(m,3)),this.setAttribute(`uv`,new Sa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},vu=class e extends lo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Sa(p,3)),this.setAttribute(`normal`,new Sa(m,3)),this.setAttribute(`uv`,new Sa(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},yu=class e extends lo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Sa(c,3)),this.setAttribute(`normal`,new Sa(l,3)),this.setAttribute(`uv`,new Sa(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},bu=class e extends lo{constructor(e=new al(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new Sa(u,3)),this.setAttribute(`normal`,new Sa(d,3)),this.setAttribute(`uv`,new Sa(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new sl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Cu(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Cu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Su(e){let t={};for(let n=0;n<e.length;n++){let r=xu(e[n]);for(let e in r)t[e]=r[e]}return t}function Cu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function wu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pn.workingColorSpace}var Tu={clone:xu,merge:Su},Eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,td=class extends go{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new wn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},nd=class extends td{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},rd=class extends go{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},id=class extends go{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ad=class extends go{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function od(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function sd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var cd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ld=class extends cd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F,endingEnd:F}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ut:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ut:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ud=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fd=class extends cd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hd(n,t,g,y,r);i[p]=pd(x,o,_,b,m)}return i}};function pd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function md(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=md(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=od(t,this.TimeBufferType),this.values=od(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:od(e.times,Array),values:od(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),sd(e.settings)&&(n.settings={inTangents:od(e.settings.inTangents,Array),outTangents:od(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ot:t=this.InterpolantFactoryMethodDiscrete;break;case st:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ot;case this.InterpolantFactoryMethodLinear:return st;case this.InterpolantFactoryMethodSmooth:return ct;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;sd(this.settings)&&(_d(this.settings.inTangents,e),_d(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;sd(this.settings)&&(vd(this.settings.inTangents,e),vd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,sd(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _d(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gd.prototype.ValueTypeName=``,gd.prototype.TimeBufferType=Float32Array,gd.prototype.ValueBufferType=Float32Array,gd.prototype.DefaultInterpolation=st;var yd=class extends gd{constructor(e,t,n){super(e,t,n)}};yd.prototype.ValueTypeName=`bool`,yd.prototype.ValueBufferType=Array,yd.prototype.DefaultInterpolation=ot,yd.prototype.InterpolantFactoryMethodLinear=void 0,yd.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}};bd.prototype.ValueTypeName=`color`;var xd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}};xd.prototype.ValueTypeName=`number`;var Sd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)sn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}};Cd.prototype.ValueTypeName=`quaternion`,Cd.prototype.InterpolantFactoryMethodSmooth=void 0;var wd=class extends gd{constructor(e,t,n){super(e,t,n)}};wd.prototype.ValueTypeName=`string`,wd.prototype.ValueBufferType=Array,wd.prototype.DefaultInterpolation=ot,wd.prototype.InterpolantFactoryMethodLinear=void 0,wd.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}};Td.prototype.ValueTypeName=`vector`;var Ed=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ef=class extends Ed{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tf=new W,nf=new H,rf=new H,af=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ic,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new wn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(nf),rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){tf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(tf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},of=new H,sf=new sn,cf=new H,lf=class extends ri{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(of,sf,cf),cf.x===1&&cf.y===1&&cf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(of,sf,cf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(of,sf,cf),cf.x===1&&cf.y===1&&cf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(of,sf,cf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},uf=new H,df=new V,ff=new V,pf=class extends lf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(en*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tn*2*Math.atan(Math.tan(en*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){uf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(uf.x,uf.y).multiplyScalar(-e/uf.z),uf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(uf.x,uf.y).multiplyScalar(-e/uf.z)}getViewSize(e,t){return this.getViewBounds(e,df,ff),t.subVectors(ff,df)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(en*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mf=class extends lf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hf=class extends af{constructor(){super(new mf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gf=class extends Ed{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new hf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},_f=class extends lo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},vf=-90,yf=1,bf=class extends ri{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pf(vf,yf,e,t);r.layers=this.layers,this.add(r);let i=new pf(vf,yf,e,t);i.layers=this.layers,this.add(i);let a=new pf(vf,yf,e,t);a.layers=this.layers,this.add(a);let o=new pf(vf,yf,e,t);o.layers=this.layers,this.add(o);let s=new pf(vf,yf,e,t);s.layers=this.layers,this.add(s);let c=new pf(vf,yf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xf=class extends pf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sf=RegExp(`[\\[\\]\\.:\\/]`,`g`),Cf=`[^\\[\\]\\.:\\/]`,wf=`((?:WC+[\\/:])*)`.replace(`WC`,Cf),Tf=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Cf),Ef=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Cf),ep=RegExp(`^`+wf+`([^\\[\\]:\\/]+)?`+Tf+Ef+`$`),tp=[`material`,`materials`,`bones`,`map`],np=[`__proto__`,`constructor`,`prototype`],rp=class{constructor(e,t,n){let r=n||ip.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ip=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Sf,``)}static parseTrackName(e){let t=ep.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);tp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(np.includes(r)||np.includes(n.objectIndex)||np.includes(i)||np.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function ap(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case te:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ie:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case N:return Math.max(e,8)*Math.max(t,8)/2;case P:case oe:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case et:case tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}ip.Composite=rp,ip.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ip.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ip.prototype.GetterByBindingType=[ip.prototype._getValue_direct,ip.prototype._getValue_array,ip.prototype._getValue_arrayElement,ip.prototype._getValue_toArray],ip.prototype.SetterByBindingTypeAndVersioning=[[ip.prototype._setValue_direct,ip.prototype._setValue_direct_setNeedsUpdate,ip.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_array,ip.prototype._setValue_array_setNeedsUpdate,ip.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_arrayElement,ip.prototype._setValue_arrayElement_setNeedsUpdate,ip.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ip.prototype._setValue_fromArray,ip.prototype._setValue_fromArray_setNeedsUpdate,ip.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function op(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function sp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var K={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},cp=class extends En{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new sc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dc(5,5,5),i=new td({name:`CubemapFromEquirect`,uniforms:xu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gs(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new bf(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bf(1,10,null),this._boxMesh=new gs(new dc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function up(e,t,n){return new cp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function dp(e,t,n){return new td({name:e,uniforms:t,vertexShader:K.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fp(e){return dp(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pp(e){return dp(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mp=256,hp=256,gp=512,_p=class{constructor(e){this._cubeMapGenerator=new lp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(an(6/i),16),mp),s=Math.min(2*a,hp),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=up(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dp(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(an(n),hp),gp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=up(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},vp={basic:{uniforms:Su([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:K.meshbasic_vert,fragmentShader:K.meshbasic_frag},lambert:{uniforms:Su([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:K.meshlambert_vert,fragmentShader:K.meshlambert_frag},phong:{uniforms:Su([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:K.meshphong_vert,fragmentShader:K.meshphong_frag},standard:{uniforms:Su([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag},toon:{uniforms:Su([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new G(0)}}]),vertexShader:K.meshtoon_vert,fragmentShader:K.meshtoon_frag},matcap:{uniforms:Su([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:K.meshmatcap_vert,fragmentShader:K.meshmatcap_frag},points:{uniforms:Su([q.points,q.fog]),vertexShader:K.points_vert,fragmentShader:K.points_frag},dashed:{uniforms:Su([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:K.linedashed_vert,fragmentShader:K.linedashed_frag},depth:{uniforms:Su([q.common,q.displacementmap]),vertexShader:K.depth_vert,fragmentShader:K.depth_frag},normal:{uniforms:Su([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:K.meshnormal_vert,fragmentShader:K.meshnormal_frag},sprite:{uniforms:Su([q.sprite,q.fog]),vertexShader:K.sprite_vert,fragmentShader:K.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:K.background_vert,fragmentShader:K.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:K.backgroundCube_vert,fragmentShader:K.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:K.cube_vert,fragmentShader:K.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:K.equirect_vert,fragmentShader:K.equirect_frag},distance:{uniforms:Su([q.common,q.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:K.distance_vert,fragmentShader:K.distance_frag},shadow:{uniforms:Su([q.lights,q.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:K.shadow_vert,fragmentShader:K.shadow_frag}};vp.physical={uniforms:Su([vp.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:K.meshphysical_vert,fragmentShader:K.meshphysical_frag};var yp={r:0,b:0,g:0},bp=new W,xp=new U;xp.set(-1,0,0,0,1,0,0,0,1);function Sp(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _p(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(yp,wu(e)),n.buffers.color.setClear(yp.r,yp.g,yp.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new gs(new dc(1,1,1),new td({name:`BackgroundCubeMaterial`,uniforms:xu(vp.backgroundCube.uniforms),vertexShader:vp.backgroundCube.vertexShader,fragmentShader:vp.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bp.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xp),l.material.toneMapped=pn.getTransfer(i.colorSpace)!==L,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gs(new _u(2,2),new td({name:`BackgroundMaterial`,uniforms:xu(vp.background.uniforms),vertexShader:vp.background.vertexShader,fragmentShader:vp.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=pn.getTransfer(i.colorSpace)!==L,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Cp(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wp(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tp(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ep(e){let t=this,n=null,r=0,i=!1,a=!1,o=new mo,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var em=256,tm=3,nm=20,rm=256,im=16,am=3,om=new H,sm=new G,cm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=om}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sm));let h=new bf(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(em,an(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?em:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=up(e,!1,!1),n=Math.log2(e)-tm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=up(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dp(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rm}u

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
	`),this._integrationMaterial=dp(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:im}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/im);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-am)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dp(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nm}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new cm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new cm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new cp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function um(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dm(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xa:ba)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fm(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pm(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function mm(e,t,n){let r=new WeakMap,i=new wn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new er(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new V(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hm(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _m(e,t,n,r,i,a){let o=new En(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lo;u.setAttribute(`position`,new Sa([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Sa([0,2,0,0,2,0],2));let d=new nd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new gs(u,d),p=new mf(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new En(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new En(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new cc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},pn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vm=new Cn,ym=new cc(1,1),bm=new lc(1),xm=new er,Sm=new e,Cm=new sc,wm=[],Tm=[],Em=new Float32Array(16),eh=new Float32Array(9),th=new Float32Array(4);function nh(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wm[i];if(a===void 0&&(a=new Float32Array(i),wm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ih(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ah(e,t){let n=Tm[t];n===void 0&&(n=new Int32Array(t),Tm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function oh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rh(n,t))return;e.uniform2fv(this.addr,t),ih(n,t)}}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rh(n,t))return;e.uniform3fv(this.addr,t),ih(n,t)}}function lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rh(n,t))return;e.uniform4fv(this.addr,t),ih(n,t)}}function uh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ih(n,t)}else{if(rh(n,r))return;th.set(r),e.uniformMatrix2fv(this.addr,!1,th),ih(n,r)}}function dh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ih(n,t)}else{if(rh(n,r))return;eh.set(r),e.uniformMatrix3fv(this.addr,!1,eh),ih(n,r)}}function fh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ih(n,t)}else{if(rh(n,r))return;Em.set(r),e.uniformMatrix4fv(this.addr,!1,Em),ih(n,r)}}function ph(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rh(n,t))return;e.uniform2iv(this.addr,t),ih(n,t)}}function hh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rh(n,t))return;e.uniform3iv(this.addr,t),ih(n,t)}}function gh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rh(n,t))return;e.uniform4iv(this.addr,t),ih(n,t)}}function _h(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rh(n,t))return;e.uniform2uiv(this.addr,t),ih(n,t)}}function yh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rh(n,t))return;e.uniform3uiv(this.addr,t),ih(n,t)}}function bh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rh(n,t))return;e.uniform4uiv(this.addr,t),ih(n,t)}}function xh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xh(ym):vm,n.setTexture2D(t||a,i)}function Ch(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sm,i)}function wh(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xh(bm):Cm,n.setTextureCube(t||a,i)}function Th(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xm,i)}function Eh(e,t){e.uniform1fv(this.addr,t)}function eg(e,t){let n=nh(t,this.size,2);e.uniform2fv(this.addr,n)}function tg(e,t){let n=nh(t,this.size,3);e.uniform3fv(this.addr,n)}function ng(e,t){let n=nh(t,this.size,4);e.uniform4fv(this.addr,n)}function rg(e,t){let n=nh(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ig(e,t){let n=nh(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ag(e,t){let n=nh(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function og(e,t){e.uniform1iv(this.addr,t)}function sg(e,t){e.uniform2iv(this.addr,t)}function cg(e,t){e.uniform3iv(this.addr,t)}function lg(e,t){e.uniform4iv(this.addr,t)}function ug(e,t){e.uniform1uiv(this.addr,t)}function dg(e,t){e.uniform2uiv(this.addr,t)}function fg(e,t){e.uniform3uiv(this.addr,t)}function pg(e,t){e.uniform4uiv(this.addr,t)}function mg(e,t,n){let r=this.cache,i=t.length,a=ah(n,i),o;rh(r,a)||(e.uniform1iv(this.addr,a),ih(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xh(ym):vm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function hg(e,t,n){let r=this.cache,i=t.length,a=ah(n,i);rh(r,a)||(e.uniform1iv(this.addr,a),ih(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sm,a[e])}function gg(e,t,n){let r=this.cache,i=t.length,a=ah(n,i),o;rh(r,a)||(e.uniform1iv(this.addr,a),ih(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xh(bm):Cm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function _g(e,t,n){let r=this.cache,i=t.length,a=ah(n,i);rh(r,a)||(e.uniform1iv(this.addr,a),ih(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xm,a[e])}var vg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return oh;case 35664:return sh;case 35665:return ch;case 35666:return lh;case 35674:return uh;case 35675:return dh;case 35676:return fh;case 5124:case 35670:return ph;case 35667:case 35671:return mh;case 35668:case 35672:return hh;case 35669:case 35673:return gh;case 5125:return _h;case 36294:return vh;case 36295:return yh;case 36296:return bh;case 35678:case 36198:case 36298:case 36306:case 35682:return Sh;case 35679:case 36299:case 36307:return Ch;case 35680:case 36300:case 36308:case 36293:return wh;case 36289:case 36303:case 36311:case 36292:return Th}}(t.type)}},yg=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Eh;case 35664:return eg;case 35665:return tg;case 35666:return ng;case 35674:return rg;case 35675:return ig;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return sg;case 35668:case 35672:return cg;case 35669:case 35673:return lg;case 5125:return ug;case 36294:return dg;case 36295:return fg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return gg;case 36289:case 36303:case 36311:case 36292:return _g}}(t.type)}},bg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},xg=/(\w+)(\])?(\[|\.)?/g;function Sg(e,t){e.seq.push(t),e.map[t.id]=t}function Cg(e,t,n){let r=e.name,i=r.length;for(xg.lastIndex=0;;){let a=xg.exec(r),o=xg.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Sg(n,l===void 0?new vg(s,e,t):new yg(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new bg(s),Sg(n,e)),n=e}}}var wg=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Cg(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Tg(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Eg=37297,e_=0,t_=new U;function n_(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var r_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i_=new H;function a_(e){return e!==``}function o_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c_=/^[ \t]*#include +<([\w\d./]+)>/gm;function l_(e){return e.replace(c_,u_)}function u_(e,t){let n=K[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l_(n)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f_(e){return e.replace(d_,p_)}function p_(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m_(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var h_={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g_={302:`ENVMAP_MODE_REFRACTION`},__={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v_(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h_[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g_[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:__[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a_).join(`
`)).length>0&&(g+=`
`)):(h=[m_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a_).join(`
`),g=[m_(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:K.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r_[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,K.colorspace_pars_fragment,function(e,t){let n=function(e){pn._getMatrix(t_,pn.workingColorSpace,e);let t=`mat3( ${t_.elements.map(e=>e.toFixed(4))} )`;switch(pn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case L:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(pn.getLuminanceCoefficients(i_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i_.x.toFixed(4)}, ${i_.y.toFixed(4)}, ${i_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a_).join(`
`)),o=l_(o),o=o_(o,n),o=s_(o,n),s=l_(s),s=o_(s,n),s=s_(s,n),o=f_(o),s=f_(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Tg(i,i.VERTEX_SHADER,v),x=Tg(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n_(i,b,`vertex`),n=n_(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new wg(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Eg)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y_=0,b_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x_(e),t.set(e,n)),n}},x_=class{constructor(e){this.id=y_++,this.code=e,this.usedTimes=0}};function S_(e,t,n,r,i,a){let o=new fr,s=new b_,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vp[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,N=ie&&x.isPMREMTexture===!0,ae=!!i.aoMap,P=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,F=!!i.alphaHash,ut=!!i.extensions,dt=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=N?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:pn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:N,envMapMaxLod:N?ft.length-1:null,envMapSize:N?ft[0].width:null,aoMap:ae,lightMap:P,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:F,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:P&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(se||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:te,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&pn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&pn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ut&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ut&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vp[t];n=Tu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v_(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C_(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E_(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w_),r.length>1&&r.sort(t||T_),i.length>1&&i.sort(t||T_)}}}function e1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E_,e.set(t,[i])):n>=r.length?(i=new E_,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var n1=0;function r1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i1(e){let t=new t1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new W,o=new W;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a1(e){let t=new i1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a1(e),t.set(n,[a])):r>=i.length?(a=new a1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l1=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],u1=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],d1=new W,f1=new H,p1=new H;function m1(e,t,n){let r=new ic,i=new V,a=new V,s=new wn,c=new id,l=new ad,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new td({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:s1,fragmentShader:c1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new lo;v.setAttribute(`position`,new ya(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gs(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){R(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new En(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new cc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=_c,f.map.depthTexture.magFilter=_c}else u.isPointLight?(f.map=new cp(i.x),f.map.depthTexture=new lc(i.x,m)):(f.map=new En(i.x,i.y),f.map.depthTexture=new cc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=_c,f.map.depthTexture.magFilter=_c);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f1.setFromMatrixPosition(u.matrixWorld),e.position.copy(f1),p1.copy(e.position),p1.add(l1[t]),e.up.copy(u1[t]),e.lookAt(p1),e.updateMatrixWorld(),n.makeTranslation(-f1.x,-f1.y,-f1.z),d1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(d1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new En(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h1(e,t){let n=new function(){let t=!1,n=new wn,r=null,i=new wn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),A=ee>=1);let j=null,M={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new wn().fromArray(ne),N=new wn().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let P={};P[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),P[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),P[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),P[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),oe(e.CULL_FACE),ue(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function se(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ce={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ce[103]=e.MIN,ce[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(se(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ce[n],ce[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):se(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:se,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)},bindTexture:function(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||P[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){N.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),N.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},j=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),N.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g1(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new V,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):yt(`canvas`)}function C(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mt:pn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function j(e){ne(e.target)}function M(e){re(e.target)}function ne(e){e.removeEventListener(`dispose`,j),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ie(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function re(t){t.removeEventListener(`dispose`,M),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ne(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ie(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let N=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{fe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=ue(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=pn.getPrimaries(pn.workingColorSpace),r=i.colorSpace===``?null:pn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=be(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(le(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[tr]:e.REPEAT,[wo]:e.CLAMP_TO_EDGE,[gc]:e.MIRRORED_REPEAT},se={[_c]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Ct(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_c,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:_c),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,j),ee(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ie(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=ue(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=pn.getPrimaries(pn.workingColorSpace),r=i.colorSpace===``?null:pn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=be(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);le(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=ap(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=ap(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=xe(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=xe(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function pe(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ve(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function me(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ye(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function he(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):ae(i.depthTexture,0);let l=s.__webglTexture,u=ve(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ye(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ge(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)he(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?he(i.__webglFramebuffer[0],t,0):he(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),me(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),me(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let _e=[];function ve(e){return Math.min(l.maxSamples,e.samples)}function ye(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(pn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=N;return e>=l.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&pe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ge(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,M),ee(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ye(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ve(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),me(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)pe(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),le(l,o),pe(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)pe(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else pe(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ge(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ye(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(_e.length=0,_e.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_e.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,_e))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ye,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?re(t):ne(t))}y.clear(),g.clear()}}function _1(e,t){return{convert:function(n,r=``){let i,a=pn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y1=`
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

}`,b1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new uc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new td({vertexShader:v1,fragmentShader:y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gs(new _u(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x1=class extends Tt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new b1,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new V,k=null,A=null,ee=new pf;ee.viewport=new wn;let te=new pf;te.viewport=new wn;let j=[ee,te],M=new xf,ne=null,re=null;function ie(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,re=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new oi,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new En(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new cc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new En(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=te.near=ee.near=t,M.far=te.far=ee.far=n,(ne!==M.near||re!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,re=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,te.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;P(M,i);for(let e=0;e<a.length;e++)P(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=tn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,M,i)},this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let oe=null,se=new op;se.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=j[n];o===void 0&&(o=new pf,o.layers.enable(n),o.viewport=new wn,j[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new uc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}oe&&oe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){oe=e},this.dispose=function(){}}},S1=new W,C1=new U;C1.set(-1,0,0,0,1,0,0,0,1);function w1(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C1),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,wu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function T1(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),e0=null,t0=class{constructor(e={}){let{canvas:t=function(){let e=yt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([ee,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),te={textures:[],min:[],max:[],resolution:[],intensity:[]},j=null,M=null,ne=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,ae=!1,P=null,oe=null,se=null,ce=null;this._outputColorSpace=pt;let le=0,ue=0,de=null,fe=-1,pe=null,me=new wn,he=new wn,ge=null,_e=new G(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new wn(0,0,ye,be),Te=new wn(0,0,ye,be),Ee=!1,et=new ic,tt=new oc,nt=!1,rt=!1,it=new W,at=new H,ot=new wn,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function lt(){return de===null?xe:1}let F=n;function ut(e,n){return t.getContext(e,n)}let dt,ft,I,mt,L,ht,gt,_t,bt,St,Ct,wt,Tt,Et,en,tn,nn,B,rn,an,on,V,sn;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,U,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),F===null){let t=`webgl2`;if((F=ut(t,e))===null)throw ut(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}cn()}catch(e){throw t.removeEventListener(`webglcontextlost`,U,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),z(`WebGLRenderer: `+e.message),e}function cn(){dt=new um(F),dt.init(),on=new _1(F,dt),ft=new Tp(F,dt,e,on),I=new h1(F,dt),ft.reversedDepthBuffer&&b&&I.buffers.depth.setReversed(!0),oe=F.createFramebuffer(),se=F.createFramebuffer(),ce=F.createFramebuffer(),mt=new pm(F),L=new C_,ht=new g1(F,dt,I,L,ft,on,mt),gt=new lm(N),_t=new sp(F),V=new Cp(F,_t),bt=new dm(F,_t,mt,V),St=new hm(F,bt,_t,V,mt),B=new mm(F,ft,ht),en=new Ep(L),Ct=new S_(N,gt,dt,ft,V,en),wt=new w1(N,L),Tt=new e1,Et=new o1(dt),nn=new Sp(N,gt,I,St,S,u),tn=new m1(N,St,ft),sn=new T1(F,mt,ft,I),rn=new wp(F,dt,mt),an=new fm(F,dt,mt),mt.programs=Ct.programs,N.capabilities=ft,N.extensions=dt,N.properties=L,N.renderLists=Tt,N.shadowMap=tn,N.state=I,N.info=mt}C!==1009&&(ie=new _m(C,t.width,t.height,s,r,i));let ln=new x1(N,F);function U(e){e.preventDefault(),xt(`WebGLRenderer: Context Lost.`),ae=!0}function un(){xt(`WebGLRenderer: Context Restored.`),ae=!1;let e=mt.autoReset,t=tn.enabled,n=tn.autoUpdate,r=tn.needsUpdate,i=tn.type;cn(),mt.autoReset=e,tn.enabled=t,tn.autoUpdate=n,tn.needsUpdate=r,tn.type=i}function dn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){Ct.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ct.releaseShaderCache(e)})(e),L.remove(e)}(t)}function mn(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),nt===!0&&en.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.xr=ln,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=dt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&e!==xe&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){ln.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),I.viewport(me.copy(we).multiplyScalar(lt()).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.scissor(he.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){I.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(nn.getClearColor())},this.setClearColor=function(){nn.setClearColor(...arguments)},this.getClearAlpha=function(){return nn.getClearAlpha()},this.setClearAlpha=function(){nn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=w.has(t)}if(e){let e=de.texture.type,t=T.has(e),n=nn.getClearColor(),r=nn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferuiv(F.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,F.clearBufferiv(F.COLOR,0,D))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,U,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),ie!==null&&ie.dispose(),nn.dispose(),Tt.dispose(),Et.dispose(),ht.dispose(),L.dispose(),gt.dispose(),St.dispose(),bt.dispose(),V.dispose(),sn.dispose(),Ct.dispose(),ln.dispose(),ln.removeEventListener(`sessionstart`,gn),ln.removeEventListener(`sessionend`,_n),vn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=st);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=st),ht.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=de===null?N.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:pn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=gt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(_=N.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=L.get(r),x=M.state.lights;if(nt===!0&&(rt===!0||e!==pe)){let t=e===pe&&r.id===fe;en.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==en.numPlanes||b.numIntersection!==en.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===Tn(M.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):er(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(I.useProgram(w.program)&&(D=E=T=!0),r.id!==fe&&(fe=r.id,E=!0),T||pe!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(F,`projectionMatrix`,e.projectionMatrix),O.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(F,at.setFromMatrixPosition(e.matrixWorld)),ft.logarithmicDepthBuffer&&O.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(F,`sunShadowMap`,x.state.sunShadowMap,ht),x.state.directionalShadowMap.length>0&&O.setValue(F,`directionalShadowMap`,x.state.directionalShadowMap,ht),x.state.spotShadowMap.length>0&&O.setValue(F,`spotShadowMap`,x.state.spotShadowMap,ht),x.state.pointShadowMap.length>0&&O.setValue(F,`pointShadowMap`,x.state.pointShadowMap,ht)),i.isSkinnedMesh){O.setOptional(F,i,`bindMatrix`),O.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(F,`boneTexture`,e.boneTexture,ht))}i.isBatchedMesh&&(O.setOptional(F,i,`batchingTexture`),O.setValue(F,`batchingTexture`,i._matricesTexture,ht),O.setOptional(F,i,`batchingIdTexture`),O.setValue(F,`batchingIdTexture`,i._indirectTexture,ht),O.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(F,`batchingColorTexture`,i._colorsTexture,ht));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&B.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(e0===null&&(e0=new vs(E1,16,16,k,g),e0.name=`DFG_LUT`,e0.minFilter=o,e0.magFilter=o,e0.wrapS=wo,e0.wrapT=wo,e0.generateMipmaps=!1,e0.needsUpdate=!0),e0)),E){if(O.setValue(F,`toneMappingExposure`,N.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&wt.refreshFogUniforms(A,a),wt.refreshMaterialUniforms(A,r,xe,be,M.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=te,t=0;for(let n of M.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}wg.upload(F,tr(b),A,ht)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(wg.upload(F,tr(b),A,ht),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(F,`center`,i.center),O.setValue(F,`modelViewMatrix`,i.modelViewMatrix),O.setValue(F,`normalMatrix`,i.normalMatrix),O.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];sn.update(n,w),sn.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=bt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;V.setup(i,r,c,n,l);let _,v=rn;if(l!==null&&(_=_t.get(l),(v=an).setIndex(_)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*lt()),v.setMode(F.LINES)):v.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*lt()),i.isLineSegments?v.setMode(F.LINES):i.isLineLoop?v.setMode(F.LINE_LOOP):v.setMode(F.LINE_STRIP)}else i.isPoints?v.setMode(F.POINTS):i.isSprite&&v.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(dt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?_t.get(l).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),M=Et.get(n),M.init(t),re.push(M),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(M.pushLight(e),e.castShadow&&M.pushShadow(e))}),M.setupLights(),P!==null&&P.updateLights(M.state.lightsArray),rt=this.localClippingEnabled,(nt=en.init(this.clippingPlanes,rt))===!0&&en.setGlobalState(this.clippingPlanes,t),P!==null&&tn.render(M.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];mn(o,n,t,e),r.add(o)}else mn(i,n,t,e),r.add(i)}}),M=re.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}dt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let hn=null;function gn(){vn.stop()}function _n(){vn.start()}let vn=new op;function yn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)M.pushLight(e),e.castShadow&&M.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ot.setFromMatrixPosition(e.matrixWorld).applyMatrix4(it);let i=St.update(e),a=e.material;a.visible&&j.push(e,i,a,n,ot.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?tt:et;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=St.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ot.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ot.copy(e.boundingSphere.center)),ot.applyMatrix4(e.matrixWorld).applyMatrix4(it)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&j.push(e,i,c,n,ot.z,s,t)}}else a.visible&&j.push(e,i,a,n,ot.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yn(i[e],t,n,r)}function bn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;M.setupLightsView(n),nt===!0&&en.setGlobalState(N.clippingPlanes,n),r&&I.viewport(me.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function xn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[r.id]===void 0){let e=dt.has(`EXT_color_buffer_half_float`)||dt.has(`EXT_color_buffer_float`);M.state.transmissionRenderTarget[r.id]=new En(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,ft.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pn.workingColorSpace})}let a=M.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(_e),(ve=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),ct&&nn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),M.setupLightsView(r),nt===!0&&en.setGlobalState(N.clippingPlanes,r),Sn(e,n,r),ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a),dt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ht.updateMultisampleRenderTarget(a),ht.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=st);let r=L.get(e),i=M.state.lights,a=M.state.shadowsArray,o=i.state.version,s=Ct.getParameters(e,i.state,a,t,n,M.state.lightProbeGridArray),c=Ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=gt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=Ct.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=Ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=en.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tn(M.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=wg.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ft.textureFormatReadable(e.format),t.__typeReadable=ft.textureTypeReadable(e.type)),t}vn.setAnimationLoop(function(e){hn&&hn(e)}),typeof self<`u`&&vn.setContext(self),this.setAnimationLoop=function(e){hn=e,ln.setAnimationLoop(e),e===null?vn.stop():vn.start()},ln.addEventListener(`sessionstart`,gn),ln.addEventListener(`sessionend`,_n),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;P!==null&&P.renderStart(e,t);let n=ln.enabled===!0&&ln.isPresenting===!0,r=ie!==null&&(de===null||n)&&ie.begin(N,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ln.enabled===!0&&ln.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(ln.cameraAutoUpdate===!0&&ln.updateCamera(t),t=ln.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,de),M=Et.get(e,re.length),M.init(t),M.state.textureUnits=ht.getTextureUnits(),re.push(M),it.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?tt.setFromArrayCamera(t):et.setFromProjectionMatrix(it,vt,t.reversedDepth),rt=this.localClippingEnabled,nt=en.init(this.clippingPlanes,rt),j=Tt.get(e,ne.length),j.init(),ne.push(j),this.info.render.frame++,ln.enabled===!0&&ln.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&yn(e,t,-1/0,N.sortObjects)}yn(e,t,0,N.sortObjects),j.finish(),P!==null&&P.updateLights(M.state.lightsArray),N.sortObjects===!0&&j.sort(Se,Ce),(ct=ln.enabled===!1||ln.isPresenting===!1||ln.hasDepthSensing()===!1)&&nn.addToRenderList(j,e),this.info.autoReset===!0&&this.info.reset(),nt===!0&&en.beginShadows();let i=M.state.shadowsArray;if(tn.render(i,e,t),nt===!0&&en.endShadows(),(r&&ie.hasRenderPass())===!1){let n=j.opaque,r=j.transmissive;if(M.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)xn(n,r,e,i[t]);ct&&nn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bn(j,e,n,n.viewport)}}else r.length>0&&xn(n,r,e,t),ct&&nn.render(e),bn(j,e,t)}de!==null&&ue===0&&(ht.updateMultisampleRenderTarget(de),ht.updateRenderTargetMipmap(de)),r&&ie.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),V.resetDefaultState(),fe=-1,pe=null,re.pop(),re.length>0?(M=re[re.length-1],ht.setTextureUnits(M.state.textureUnits),nt===!0&&en.setGlobalState(N.clippingPlanes,M.state.camera)):M=null,ne.pop(),j=ne.length>0?ne[ne.length-1]:null,P!==null&&P.renderEnd()},this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,I.viewport(me),I.scissor(he),I.setScissorTest(ge),fe=-1;return}if(o.__webglFramebuffer===void 0)ht.setupRenderTarget(e);else if(o.__hasExternalTextures)ht.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ht.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ht.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).round(),he.copy(Te).multiplyScalar(xe).round(),ge=Ee;if(n!==0&&(r=oe),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(me),I.scissor(he),I.setScissorTest(ge),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=rr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,on.convert(c),on.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=rr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,on.convert(u),on.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ht.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=on.convert(t.format),_=on.convert(t.type),v;t.isData3DTexture?(ht.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ht.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(ht.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,se),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&ht.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ht.setTextureCube(e,0):e.isData3DTexture?ht.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ht.setTexture2DArray(e,0):ht.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){le=0,ue=0,de=null,I.reset(),V.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pn._getDrawingBufferColorSpace(e),t.unpackColorSpace=pn._getUnpackColorSpace()}},n0={get(e){try{return localStorage.getItem(`scrapdash.${e}`)??localStorage.getItem(`rustline.${e}`)}catch{return null}},set(e,t){try{localStorage.setItem(`scrapdash.${e}`,t)}catch{}}},r0=Math.PI*2,J=(e,t,n)=>e<t?t:e>n?n:e,i0=(e,t,n)=>e+(t-e)*n,a0=(e,t,n)=>{let r=(e=>J(e,0,1))((n-e)/(t-e));return r*r*(3-2*r)},o0=(e,t)=>1-Math.exp(-e*t),s0=e=>((e=(e+Math.PI)%r0)<0?e+r0:e)-Math.PI,c0=(e,t)=>(e%t+t)%t;function l0(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var u0=e=>e*e*e*(e*(e*6-15)+10);function d0(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=u0(e-r),s=u0(t-i),c=u0(n-a),l=(e,t,n)=>function(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n,0x4bf19f61);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}(r+e,i+t,a+n);return i0(i0(i0(l(0,0,0),l(1,0,0),o),i0(l(0,1,0),l(1,1,0),o),s),i0(i0(l(0,0,1),l(1,0,1),o),i0(l(0,1,1),l(1,1,1),o),s),c)*2-1}var f0=(e,t)=>d0(e,t,7.31),p0=e=>d0(e,3.17,9.73);function m0(e,t,n,r){let i=0,a=.5,o=0;for(let s=0;s<r;s++)i+=a*d0(e,t,n),o+=a,a*=.5,e=e*2.03+11.7,t=t*2.03+5.3,n=n*2.03+3.9;return i/o}var h0=(e,t,n)=>m0(e,t,.5,n);function g0(e,t){let n=e.length;t=c0(t,1);for(let r=0;r<n;r++){let i=e[r],a=e[(r+1)%n],o=c0(a[0]-i[0],1)||1,s=c0(t-i[0],1);if(s<=o){let e=s/o;return i0(i[1],a[1],e*e*(3-2*e))}}return e[0][1]}var _0=matchMedia(`(pointer: coarse)`).matches,v0=_0?1.15:.75,y0=[0,13,23,34,46,75],b0=class{p;v;sent;constructor(e){this.p=e,this.v=this.sent=e.value}to(e,t,n){this.v+=(e-this.v)*(1-Math.exp(-t/n)),Math.abs(this.v-this.sent)>Math.abs(this.sent)*.004+1e-4&&(this.p.value=this.sent=this.v)}},x0=class{tone;out;oscs=[];filter;whine;whineGain;cut;whineF;whineV;vol;gear=1;rpm=900;constructor(e,t,n){this.tone=n,this.out=e.createGain(),this.out.gain.value=0,this.filter=e.createBiquadFilter(),this.filter.type=`lowpass`,this.filter.Q.value=1.4;let r=e.createWaveShaper(),i=new Float32Array(512);for(let e=0;e<512;e++){let t=e/511*2-1;i[e]=Math.tanh(t*3.4)*.8}r.curve=i;let a=e.createGain();a.gain.value=.4;for(let[t,n,r]of[[`sawtooth`,.5,.6],[`sawtooth`,1,.42],[`square`,.25,.4],[`sawtooth`,1.507,.16]]){let i=e.createOscillator(),o=e.createGain();i.type=t,o.gain.value=r,i.connect(o).connect(a),i.start(),this.oscs.push({f:new b0(i.frequency),k:n})}a.connect(r).connect(this.filter).connect(this.out).connect(t),this.whine=e.createOscillator(),this.whineGain=e.createGain(),this.whineGain.gain.value=0,this.whine.connect(this.whineGain).connect(this.out),this.whine.start(),this.cut=new b0(this.filter.frequency),this.whineF=new b0(this.whine.frequency),this.whineV=new b0(this.whineGain.gain),this.vol=new b0(this.out.gain)}update(e,t,n,r,i){let a=Math.abs(t);a>y0[this.gear]+.8&&this.gear<5?this.gear++:a<y0[this.gear-1]-1.5&&this.gear>1&&this.gear--;let o=y0[this.gear-1],s=y0[this.gear],c=J((a-o*.55)/(s-o*.55),0,1.1),l=a<1.5?950+n*2600:i0(1700,5900,c)+(r?700:0)-(n?0:500);this.rpm+=(l-this.rpm)*.2;let u=this.rpm/60*2*this.tone;for(let t of this.oscs)t.f.to(u*t.k,e,.03);this.cut.to(280+this.rpm*(n?.42:.2)+(r?900:0),e,.05),this.whineF.to(u*6.1,e,.03),this.whineV.to(n*J(this.rpm/6e3,0,1)*.045,e,.08),this.vol.to(i*(.5+.5*n),e,.06)}},S0=class{ctx=null;master;engine;rivals=[];noise;skid;skidTone;wind;windTone;jet;rumble;gravel;drops;rain=!1;croak=3;last=0;muted=n0.get(`mute`)===`1`;wasBoost=!1;unlock(){if(this.ctx){this.ctx.state!==`running`&&this.ctx.resume();return}let e=navigator.audioSession;e?e.type=`playback`:/iP(hone|ad|od)/.test(navigator.userAgent)&&this.mediaFallback();let t=this.ctx=new AudioContext;t.resume(),this.master=t.createGain(),this.master.gain.value=this.muted?0:v0;let n=t.createDynamicsCompressor();n.threshold.value=-16,n.ratio.value=5,this.master.connect(n).connect(t.destination),this.noise=t.createBuffer(1,t.sampleRate*2.5,t.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;this.engine=new x0(t,this.master,1),this.rivals=[.86,1.17].slice(0,_0?1:2).map(e=>new x0(t,this.master,e));let i=(e,n,r)=>{let i=t.createBufferSource(),a=t.createBiquadFilter(),o=t.createGain();return i.buffer=this.noise,i.loop=!0,a.type=e,a.frequency.value=n,a.Q.value=r,o.gain.value=0,i.connect(a).connect(o).connect(this.master),i.start(0,Math.random()*2),[new b0(o.gain),new b0(a.frequency)]};[this.skid,this.skidTone]=i(`bandpass`,900,2.2),[this.wind,this.windTone]=i(`bandpass`,400,.6),[this.jet]=i(`highpass`,1500,.7),[this.rumble]=i(`lowpass`,130,1),[this.gravel]=i(`bandpass`,260,.8),[this.drops]=i(`highpass`,3200,.4)}mediaFallback(){let e=new DataView(new ArrayBuffer(4044)),t=(t,n)=>[...n].forEach((n,r)=>e.setUint8(t+r,n.charCodeAt(0)));t(0,`RIFF`),e.setUint32(4,4036,!0),t(8,`WAVEfmt `),e.setUint32(16,16,!0),e.setUint16(20,1,!0),e.setUint16(22,1,!0),e.setUint32(24,8e3,!0),e.setUint32(28,8e3,!0),e.setUint16(32,1,!0),e.setUint16(34,8,!0),t(36,`data`),e.setUint32(40,4e3,!0);for(let t=0;t<4e3;t++)e.setUint8(44+t,128);let n=new Audio(URL.createObjectURL(new Blob([e],{type:`audio/wav`})));n.loop=!0,n.play().catch(()=>{})}get running(){return this.ctx?.state===`running`}toggleMute(){return this.muted=!this.muted,n0.set(`mute`,this.muted?`1`:`0`),this.ctx&&this.master.gain.setTargetAtTime(this.muted?0:v0,this.ctx.currentTime,.03),this.muted}suspend(e){this.ctx&&(e?this.ctx.suspend():this.ctx.resume())}update(e,t,n){if(!this.ctx)return;let r=e[0],i=performance.now()/1e3,a=Math.min(.1,i-this.last),o=n?1:.35;if(a<.024)return;this.last=i;let s=r.boosting?1:r.controls.throttle;this.engine.update(a,r.forward,s,r.boosting,.3*o);let c=e.slice(1).map(e=>({c:e,d:e.pos.distanceTo(t)})).sort((e,t)=>e.d-t.d);this.rivals.forEach((e,t)=>{let n=c[t];n&&e.update(a,n.c.forward,1,n.c.boosting,.2*o*J(1-n.d/60,0,1)**2)});let l=(e,t,n=.06)=>e.to(t,a,n),u=+(r.grounded>1),d=J(r.speed/60,0,1),f=u*J((Math.abs(r.slip)-.12)*2.4+(r.braking?.35:0),0,1)*J(r.speed/14,0,1);if(l(this.skid,f*.42*o),l(this.skidTone,620+r.speed*13+Math.abs(r.slip)*260,.08),l(this.wind,d*d*.3*o,.2),l(this.windTone,280+d*900,.2),l(this.drops,this.rain?.075:0,.5),r.star>0&&n?this.jingle(a):this.beat=0,this.rain&&(this.croak-=a)<0){this.croak=2+Math.random()*6;let e=130+Math.random()*120,t=2+Math.floor(Math.random()*3);for(let n=0;n<t;n++)setTimeout(()=>this.tone(e,.11,.022,`sawtooth`,e*.72),n*170)}l(this.gravel,u*d*.26*o),l(this.jet,r.boosting?.2*o:0,r.boosting?.04:.16),l(this.rumble,r.boosting?.95*o:0,.08),r.boosting&&!this.wasBoost&&this.burst(.5,700,`bandpass`,.5),this.wasBoost=r.boosting}burst(e,t,n,r){if(!this.ctx)return;let i=this.ctx,a=i.createBufferSource(),o=i.createBiquadFilter(),s=i.createGain(),c=i.currentTime;a.buffer=this.noise,o.type=n,o.frequency.setValueAtTime(t,c),o.frequency.exponentialRampToValueAtTime(Math.max(40,t*.3),c+e),s.gain.setValueAtTime(r,c),s.gain.exponentialRampToValueAtTime(.001,c+e),a.connect(o).connect(s).connect(this.master),a.start(c,Math.random()),a.stop(c+e)}tone(e,t,n,r=`square`,i=e){if(!this.ctx)return;let a=this.ctx,o=a.createOscillator(),s=a.createGain(),c=a.currentTime;o.type=r,o.frequency.setValueAtTime(e,c),o.frequency.exponentialRampToValueAtTime(i,c+t),s.gain.setValueAtTime(n,c),s.gain.exponentialRampToValueAtTime(.001,c+t),o.connect(s).connect(this.master),o.start(c),o.stop(c+t)}beep(e){this.tone(e?880:440,e?.7:.22,.2,`square`)}hit(e){this.burst(.22+e*.25,900,`lowpass`,.35+e*.8),this.tone(95,.2,.4*e+.08,`triangle`,38)}land(e){this.burst(.25,260,`lowpass`,.4+e*.7)}splash(e){this.burst(.6,2600,`bandpass`,.35+e*.35)}cube(){[784,988,1175,1568].forEach((e,t)=>setTimeout(()=>this.tone(e,.11,.07,`square`),t*45))}wheel(){this.tone(1050+Math.random()*500,.035,.035,`square`)}toy(e,t){t===`trap`?e===0?(this.tone(900,.09,.12,`square`,1500),setTimeout(()=>this.tone(700,.2,.1,`triangle`,300),80)):e===1?(this.burst(.28,1500,`lowpass`,.6),this.tone(620,.3,.06,`sine`,300)):e===2?(this.burst(.14,900,`bandpass`,.9),this.tone(190,.14,.3,`triangle`,90)):(this.tone(330,.12,.2,`triangle`,180),this.burst(.1,1200,`bandpass`,.4)):e===0?this.burst(.35,3e3,`bandpass`,.5):e===1?this.burst(.4,800,`lowpass`,.8):e===2?(this.tone(420,.09,.22,`triangle`,260),setTimeout(()=>this.tone(360,.08,.14,`triangle`,230),110)):this.boing()}boing(){this.tone(180,.32,.22,`triangle`,620)}whoosh(){this.burst(.5,1800,`bandpass`,.5),this.tone(300,.4,.08,`square`,1200)}spinOut(){this.tone(1400,.75,.1,`triangle`,220)}note=0;beat=0;jingle(e){if((this.beat-=e)>0)return;this.beat=.105;let t=[0,7,12,16,12,7,14,19,2,9,14,17,14,9,16,21][this.note++%16];this.tone(523*2**(t/12),.1,.055,`square`),this.note%4==1&&this.tone(131*2**((this.note%16>8?2:0)/12),.16,.16,`triangle`)}chime(){this.tone(1320,.14,.07,`sine`,1760)}lap(){this.tone(660,.16,.12,`triangle`),setTimeout(()=>this.tone(990,.3,.12,`triangle`),110)}},C0={Escape:`pause`,KeyP:`pause`,KeyR:`reset`,KeyG:`lab`,KeyV:`demo`,KeyM:`mute`,KeyE:`item`,Enter:`item`},w0=new Set([`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`ShiftLeft`,`ShiftRight`]),T0=class{keys=new Set;touch={active:!1,turned:!1,mode:`round`,gas:0,back:0,steer:0,brake:!1,drift:!1,nitro:!1};onAction=()=>{};driving=!1;padWas=[];constructor(){addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;this.driving&&w0.has(e.code)&&e.preventDefault(),this.keys.add(e.code);let t=C0[e.code];t&&!e.repeat&&this.onAction(t)}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.keys.clear())}down(...e){return e.some(e=>this.keys.has(e))}read(e){let t=this.down(`KeyA`,`ArrowLeft`);e.steer=+this.down(`KeyD`,`ArrowRight`)-t,e.throttle=+this.down(`KeyW`,`ArrowUp`),e.brake=+this.down(`KeyS`,`ArrowDown`),e.drift=this.down(`Space`),e.nitro=this.down(`ShiftLeft`,`ShiftRight`);let n=this.touch;n.active&&(n.steer&&(e.steer=n.steer),n.mode===`round`?(e.throttle=Math.max(e.throttle,n.gas),e.brake=Math.max(e.brake,n.back)):n.brake?e.brake=1:e.throttle=1,e.drift||=n.drift,e.nitro||=n.nitro);let r=navigator.getGamepads?.().find(e=>e?.connected);if(r){let t=e=>r.buttons[e]?.value??0,n=r.axes[0]??0,i=Math.abs(n)<.12?0:(n-Math.sign(n)*.12)/.88,a=t(15)-t(14);(i||a)&&(e.steer=J(i+a,-1,1)),e.throttle=Math.max(e.throttle,t(7)),e.brake=Math.max(e.brake,t(6)),e.drift||=t(0)>.5||t(5)>.5,e.nitro||=t(1)>.5||t(2)>.5}}poll(){let e=navigator.getGamepads?.().find(e=>e?.connected);if(!e)return;let t=e.buttons.map(e=>e.pressed),n=e=>t[e]&&!this.padWas[e];n(9)&&this.onAction(`pause`),n(3)&&this.onAction(`reset`),n(8)&&this.onAction(`lab`),n(4)&&this.onAction(`item`),n(0)&&!this.driving&&document.activeElement?.click?.(),this.padWas=t}},E0=matchMedia(`(pointer: coarse)`).matches,ev={aoSlices:0,aoSteps:0,fogSteps:0,shafts:!1,lite:!0},tv={mini:{...ev,dpr:1,scale:.6,msaa:0,shadowSize:512,shadowTaps:4,reflection:0,bloomLevels:4,particles:.18,debris:0,lod:.3,off:[`ao`,`planar`,`bloom`,`rim`]},low:{...ev,dpr:1,scale:.8,msaa:0,shadowSize:768,shadowTaps:4,reflection:0,bloomLevels:4,particles:.35,debris:.3,lod:.5,off:[`ao`,`planar`]},medium:{dpr:1,scale:1,msaa:2,shadowSize:1536,shadowTaps:8,reflection:.35,aoSlices:2,aoSteps:3,fogSteps:14,bloomLevels:5,particles:.7,debris:.65,lod:.8,off:[],shafts:!0,lite:!1},high:{dpr:1.5,scale:1,msaa:4,shadowSize:2048,shadowTaps:12,reflection:.5,aoSlices:3,aoSteps:4,fogSteps:24,bloomLevels:6,particles:1,debris:1,lod:1,off:[],shafts:!0,lite:!1}},nv={mini:{...tv.mini,dpr:2,scale:.65,msaa:4},low:{...tv.low,dpr:2,scale:.75,msaa:4,shadowSize:1024,debris:.4},medium:{...ev,dpr:2.5,scale:.75,msaa:4,shadowSize:1024,shadowTaps:6,reflection:0,bloomLevels:5,particles:.6,debris:.7,lod:.75,off:[`ao`,`planar`]},high:{...ev,dpr:2.75,scale:.85,msaa:4,shadowSize:1536,shadowTaps:8,reflection:0,bloomLevels:5,particles:.85,debris:1,lod:1,off:[`ao`,`planar`]}},rv=E0?nv:tv,iv=[`mini`,`low`,`medium`,`high`],av=class{fixed;scale=1;level;ceiling=3;bottom=+!E0;acc=0;frames=0;settle=1.5;slow=0;good=0;trial=null;futile=!1;quiet=0;onChange=()=>{};constructor(e=!1){this.fixed=e,this.level=E0?2:(navigator.hardwareConcurrency??4)>=8?3:2}get preset(){return iv[this.level]}reset(){this.scale=1,this.trial=null,this.futile=!1,this.quiet=this.slow=this.good=this.acc=this.frames=0,this.settle=1.5}change(e,t=this.level){t!==this.level&&(this.futile=!1),this.scale=e,this.level=t,this.settle=1,this.slow=this.good=0,this.onChange()}sample(e){if(e>3)return;if((this.settle-=e)>0){this.acc=this.frames=0;return}if(this.acc+=e,this.frames++,this.acc<1)return;let t=this.frames/this.acc;this.quiet-=this.acc,this.acc=this.frames=0;let n=this.fixed?.6:.65;if(this.trial){let{fps:e,scale:n}=this.trial;if(this.trial=null,t<e*1.1&&t<52){this.futile=!0,this.change(n,this.fixed||this.level<=this.bottom?this.level:this.level-1),this.fixed||(this.ceiling=this.level),this.quiet=30;return}}if(t<52){if(this.good=0,++this.slow<2)return;!this.futile&&this.scale>n?(this.trial={fps:t,scale:this.scale},this.change(Math.max(n,this.scale*(t<40?.72:.85)))):!this.fixed&&this.level>this.bottom&&(this.change(1,this.level-1),this.ceiling=this.level,this.quiet=30)}else{if(this.slow=0,t<57||this.quiet>0||++this.good<8)return;this.scale<1?(this.change(Math.min(1,this.scale*1.15)),this.quiet=12):!this.fixed&&this.level<this.ceiling&&(this.change(.85,this.level+1),this.quiet=12)}}},ov=new W,sv=new H,cv=new H,lv=class{cars;mesh;constructor(e){this.cars=e,this.mesh=new ec(new _u(2,2).rotateX(-Math.PI/2),new td({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:5,blendSrc:200,blendDst:202,vertexShader:`varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vP; void main() { vec2 q = max(abs(vP) - vec2(0.42, 0.55), 0.0) / vec2(0.58, 0.45); float k = smoothstep(1.0, 0.0, length(q)); gl_FragColor = vec4(vec3(1.0 - 0.62 * k * k), 1.0); }`}),e.length),this.mesh.frustumCulled=!1,this.mesh.renderOrder=14}update(){this.cars.forEach((e,t)=>{let n=e.grounded>1?1:.001;this.mesh.setMatrixAt(t,ov.compose(sv.copy(e.pos).setY(e.pos.y+.05),e.quat,cv.set((e.spec.half[1]+.45)*n,1,(e.spec.half[0]+.4)*n)))}),this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}};function uv(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new lo;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=dv(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=dv(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function dv(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ya(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var fv=new Float64Array(1),pv=new Int32Array(fv.buffer);function mv(e,t=1e-4){t=Math.max(t,2**-52);let n=e.getIndex(),r=Object.values(e.attributes),i=0;for(let e of r)i+=e.itemSize;let a=r.length>0?r[0].count:0,o=n?n.count:a,s=t*.5,c=10**Math.log10(1/t),l=s*c,u=new Float64Array(a*i),d=0;for(let e of r){let t=e.itemSize;for(let n=0;n<a;n++)for(let r=0;r<t;r++){let t=Math.trunc(e.getComponent(n,r)*c+l)+0;u[n*i+d+r]=t===t?t:.5}d+=t}let f=1;for(;f<a*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(0xffffffff),h=new Uint32Array(a).fill(0xffffffff),g=new Uint32Array(a),_=new Uint32Array(o),v=0;for(let e=0;e<o;e++){let t=n?n.getX(e):e,r=h[t];if(r===0xffffffff){let e=t*i,n=-0x7ee3623b;for(let t=0;t<i;t++)fv[0]=u[e+t],n^=pv[0]^pv[1],n=Math.imul(n,0x9e3779b1),n^=n>>>16;n=Math.imul(n,0x85ebca6b),n^=n>>>13,n=Math.imul(n,0xc2b2ae35),n^=n>>>16;let a=n&p;for(;;){let n=m[a];if(n===0xffffffff){g[v]=t,r=v++,m[a]=t;break}let o=n*i,s=!0;for(let t=0;t<i;t++)if(u[o+t]!==u[e+t]){s=!1;break}if(s){r=h[n];break}a=a+1&p}h[t]=r}_[e]=r}let y=g.subarray(0,v),b=new Map,x=e.clone();for(let t in e.attributes)x.setAttribute(t,hv(e.attributes[t],y,b));for(let t in e.morphAttributes)x.morphAttributes[t]=e.morphAttributes[t].map(e=>hv(e,y,b));return x.setIndex(v>65535?new xa(_.buffer,1):new ba(_,1)),x}function hv(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];(o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute)).setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var Y=(e,t=0,n=.7,r=0,i=0)=>({color:e,metal:t,rough:n,rust:r,glow:i}),X={chrome:Y(0xe4e4e4,1,.09,0),steel:Y(9144194,1,.38,.3),iron:Y(3485741,.8,.55,.45),rusty:Y(8209702,.35,.85,1),rubber:Y(1644310,0,.93,0),black:Y(1710620,.1,.6,.1),glass:Y(1317922,.2,.06,0),leather:Y(4861728,0,.8,0),tail:Y(0xff1a08,0,.35,0,1),head:Y(0xffe6b8,0,.2,0,.55),bone:Y(0xd8c9a6,0,.8,.1)},gv=new H(0,1,0),Z=class e{static light=!1;parts=[];add(e,t,n=[0,0,0],r=[0,0,0]){let i=e.index?e.toNonIndexed():e;i.deleteAttribute(`uv`),i.applyMatrix4(new W().compose(new H(...n),new sn().setFromEuler(new dr(...r)),new H(1,1,1)));let a=i.attributes.position.count,o=new Float32Array(a*3),s=new Float32Array(a*4),c=new G(t.color);for(let e=0;e<a;e++)o.set([c.r,c.g,c.b],e*3),s.set([t.metal,t.rough,t.rust,t.glow??0],e*4);return i.setAttribute(`color`,new ya(o,3)),i.setAttribute(`aMat`,new ya(s,4)),this.parts.push(i),this}box(t,n,r,i=[0,0,0],a=.025){return!a||e.light?this.add(new dc(...n),t,r,i):this.add(_v(n,Math.min(a,Math.min(...n)*.35)),t,r,i)}wedge(e,t,n,r,i,a=[0,0,0]){let o=_v(t,.03),s=o.attributes.position;for(let e=0;e<s.count;e++){let i=s.getY(e)/t[1]+.5;s.setX(e,s.getX(e)*(1+(n[0]-1)*i)+r[0]*i),s.setZ(e,s.getZ(e)*(1+(n[1]-1)*i)+r[1]*i)}return o.computeVertexNormals(),this.add(o,e,i,a)}cyl(t,n,r,i,a=[0,0,0],o=14){let[s,c]=typeof n==`number`?[n,n]:n;return this.add(new fc(s,c,r,e.light?Math.max(4,o>>1):o),t,i,a)}sphere(e,t,n,r=12){return this.add(new vu(t,r,Math.ceil(r*.7)),e,n)}torus(t,n,r,i,a=[0,0,0]){return this.add(new yu(n,r,e.light?5:8,e.light?12:18),t,i,a)}bar(t,n,r,i=.03,a=8){let o=new H(...n),s=new H(...r),c=s.clone().sub(o),l=new fc(i,i,c.length(),e.light?4:a);return l.applyQuaternion(new sn().setFromUnitVectors(gv,c.normalize())),this.add(l,t,o.add(s).multiplyScalar(.5).toArray())}bars(e,t,n,r=.03){return this.bar(e,t,n,r).bar(e,[-t[0],t[1],t[2]],[-n[0],n[1],n[2]],r)}tube(e,t,n,r=18,i=9){return this.add(new bu(new Cc(t.map(e=>new H(...e))),r,n,i),e)}cone(e,t,n,r,i=[0,0,0],a=8){return this.cyl(e,[.002,t],n,r,i,a)}build(){let e=mv(uv(this.parts),1e-4);return e.computeBoundingSphere(),e}};function _v([e,t,n],r){let i=new dc(e,t,n,3,3,3),a=i.attributes.position,o=(e,t)=>Math.abs(e)>t*.9?e:Math.sign(e)*(t-r),s=[e/2,t/2,n/2],c=new H;for(let e=0;e<a.count;e++){c.set(o(a.getX(e),s[0]),o(a.getY(e),s[1]),o(a.getZ(e),s[2]));let t=[Math.abs(c.x)>s[0]-1e-4,Math.abs(c.y)>s[1]-1e-4,Math.abs(c.z)>s[2]-1e-4];+t[0]+ +t[1]+ +t[2]>1&&(t[0]&&(c.x-=Math.sign(c.x)*r*.55),t[1]&&(c.y-=Math.sign(c.y)*r*.55),t[2]&&(c.z-=Math.sign(c.z)*r*.55)),a.setXYZ(e,c.x,c.y,c.z)}let l=i.toNonIndexed();return l.computeVertexNormals(),l}function vv(e,t,n=16){let r=new Z,i=[0,0,Math.PI/2];r.cyl(X.rubber,.9,.86,[0,0,0],i,28),r.cyl(X.rubber,[.78,.9],.08,[-.47,0,0],i,28),r.cyl(X.rubber,[.9,.78],.08,[.47,0,0],i,28);for(let e=0;e<n;e++){let t=e/n*Math.PI*2;for(let e of[-1,1]){let i=t+e*Math.PI/n/2;r.box(X.rubber,[.44,.17,.2],[e*.27,Math.cos(i)*.92,Math.sin(i)*.92],[i,0,e*0],.03)}}for(let n of[-1,1]){r.cyl(e,[.56,.56],.05,[n*.47,0,0],i,20),r.torus(e,.57,.05,[n*.5,0,0],[0,Math.PI/2,0]),r.cyl(X.iron,.17,.1,[n*.52,0,0],i,10);for(let i=0;i<t;i++){let a=i/t*Math.PI*2;r.box(i%1?X.iron:e,[.07,.4,.13],[n*.5,Math.cos(a)*.32,Math.sin(a)*.32],[a,0,0],.02)}}return r.build()}var yv=new id,bv=new ic,xv=new W,Sv=new H,Cv=new H,wv=4e3,Tv=class{group=new ii;kinds=[];wait=0;lastEye=new H(1e9,0,0);lastLook=new H;constructor(e){let t=new Map;for(let n of e){let e=`${n.full.id},${n.light.id},${n.mesh.material.id},${n.near},${n.reach},${n.mesh.castShadow}`;(t.get(e)??t.set(e,[]).get(e)).push(n)}for(let e of t.values()){let{full:t,light:n,near:r,reach:i,mesh:a}=e[0],o=Math.min(wv,e.reduce((e,t)=>e+t.mesh.count,0)),s=(e,t)=>{let n=new ec(e,a.material,o);return n.instanceMatrix.setUsage(_t),n.count=0,n.frustumCulled=!1,n.receiveShadow=!0,n.castShadow=t,n.customDepthMaterial=yv,this.group.add(n),n};t.boundingSphere||t.computeBoundingSphere();let c=t.boundingSphere,l=e.map(e=>{let t=e.mesh.boundingSphere.center,n=e.mesh.instanceMatrix.array,r=e.mesh.count,i=new Float32Array(r*4);for(let e=0;e<r;e++){let t=e*16,r=Math.max(Math.hypot(n[t],n[t+1],n[t+2]),Math.hypot(n[t+4],n[t+5],n[t+6]));i.set([n[t+12],n[t+13]+c.center.y*r,n[t+14],(c.radius+Math.hypot(c.center.x,c.center.z))*r],e*4)}return{x:t.x,y:t.y,z:t.z,r:e.mesh.boundingSphere.radius,mesh:e.mesh,spheres:i}});this.kinds.push({cells:l,near:s(t,a.castShadow),far:s(n,!1),nearDist:r,reach:i})}}update(e){if(e.getWorldPosition(Sv),e.getWorldDirection(Cv),--this.wait>0&&Sv.distanceToSquared(this.lastEye)<25&&Cv.dot(this.lastLook)>.997)return;this.wait=3,this.lastEye.copy(Sv),this.lastLook.copy(Cv),bv.setFromProjectionMatrix(xv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let[t,n,r,i]=[0,1,2,3].map(e=>bv.planes[e]),a=Sv.x,o=Sv.y,s=Sv.z,c=(e,a,o)=>Math.min(t.normal.x*e+t.normal.y*a+t.normal.z*o+t.constant,n.normal.x*e+n.normal.y*a+n.normal.z*o+n.constant,r.normal.x*e+r.normal.y*a+r.normal.z*o+r.constant,i.normal.x*e+i.normal.y*a+i.normal.z*o+i.constant);for(let e of this.kinds){let t=e.near.instanceMatrix.array,n=e.far.instanceMatrix.array,r=e.near.instanceMatrix.count,i=e.near.castShadow,l=0,u=0;for(let d of e.cells){let f=Math.hypot(d.x-a,d.y-o,d.z-s)-d.r;if(f>e.reach||c(d.x,d.y,d.z)<-(d.r+3+Math.max(f,0)*.08+(i?18:0)))continue;let p=d.mesh.instanceMatrix.array,m=d.spheres,h=Math.min(d.mesh.count,m.length/4);for(let d=0;d<h;d++){let f=d*4,h=m[f],g=m[f+1],_=m[f+2],v=m[f+3];if(v<=0)continue;let y=Math.hypot(h-a,g-o,_-s);if(y-v>e.reach||c(h,g,_)<-(v+1.5+y*.08+(i&&y<40?18:0)))continue;let b=y<e.nearDist;if((b?l:u)>=r)continue;let x=b?t:n,S=(b?l++:u++)*16,C=d*16;for(let e=0;e<16;e++)x[S+e]=p[C+e]}}for(let[t,n]of[[e.near,l],[e.far,u]])t.count=n,t.visible=n>0,n&&(t.instanceMatrix.clearUpdateRanges(),t.instanceMatrix.addUpdateRange(0,n*16),t.instanceMatrix.needsUpdate=!0)}}dispose(){for(let e of this.group.children)e.dispose();this.group.removeFromParent(),this.group.clear()}},Ev=new H;function ey(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Ev.copy(t),Ev[r]=0,Ev.normalize();let l=.5*o/(o+s),u=1-Ev.angleTo(e)/c;return Math.sign(Ev[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ty=class e extends dc{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new H,c=new H,l=new H(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new H,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ey(m,c,`z`,`y`,i,n),f[a+1]=1-ey(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ey(m,c,`z`,`y`,i,n),f[a+1]=1-ey(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ey(m,c,`x`,`z`,i,e),f[a+1]=ey(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ey(m,c,`x`,`z`,i,e),f[a+1]=1-ey(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ey(m,c,`x`,`y`,i,e),f[a+1]=1-ey(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ey(m,c,`x`,`y`,i,e),f[a+1]=1-ey(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},ny=[{id:`noise`,name:`Procedural noise`},{id:`normal`,name:`Normal mapping`},{id:`rough`,name:`Roughness maps`},{id:`ao`,name:`Ambient occlusion`},{id:`shadow`,name:`Soft shadows`},{id:`sss`,name:`Subsurface scattering`},{id:`planar`,name:`Planar reflection`},{id:`rim`,name:`Fresnel rim light`},{id:`fog`,name:`Volumetric fog`},{id:`bloom`,name:`Emissive bloom`},{id:`aces`,name:`ACES tone mapping`}],ry=e=>Object.fromEntries(ny.map(t=>[t.id,e])),iy=new H(0,.3,1).normalize(),ay=new G(1,.7,.4),oy=e=>({value:e}),Q={uTime:oy(0),uSunDir:oy(iy),uSunColor:oy(new G),uRes:oy(new V(1,1)),uDepth:oy(null),uInvViewProj:oy(new W),uNear:oy(.2),uFar:oy(4e3),uMirror:oy(0),uDirect:oy(0),uLap:oy(1),uZenith:oy(new H),uMid:oy(new H),uLow:oy(new H),uGlow:oy(new H),uFog:oy(new H),uFogLight:oy(new H),uFogTint:oy(new H),uWall:oy(new H),uWallShade:oy(new H),uFloor:oy(new H),uDust:oy([new H,new H]),uRut:oy(new H),uCloud:oy(.6),uExposure:oy(1.7),uTNoise:oy(0),uTNormal:oy(0),uTRough:oy(0),uTShadow:oy(0),uTSss:oy(0),uTPlanar:oy(0),uTRim:oy(0),uTFog:oy(0),uTBloom:oy(0),uTAces:oy(0)},sy=0,cy=`
uniform float uTime, uMirror, uDirect;
uniform float uTNoise, uTNormal, uTRough, uTShadow, uTSss, uTPlanar, uTRim, uTFog, uTBloom, uTAces;
uniform vec3 uSunDir, uSunColor, uZenith, uMid, uLow, uGlow, uFog, uFogLight, uFogTint, uWall, uWallShade, uFloor, uDust[2], uRut;
uniform float uCloud, uExposure, uLap;
`,ly=()=>({uTime:Q.uTime,uMirror:Q.uMirror,uDirect:Q.uDirect,uSunDir:Q.uSunDir,uSunColor:Q.uSunColor,uTNoise:Q.uTNoise,uTNormal:Q.uTNormal,uTRough:Q.uTRough,uTShadow:Q.uTShadow,uTSss:Q.uTSss,uZenith:Q.uZenith,uMid:Q.uMid,uLow:Q.uLow,uGlow:Q.uGlow,uFog:Q.uFog,uFogLight:Q.uFogLight,uFogTint:Q.uFogTint,uWall:Q.uWall,uWallShade:Q.uWallShade,uFloor:Q.uFloor,uDust:Q.uDust,uRut:Q.uRut,uCloud:Q.uCloud,uExposure:Q.uExposure,uLap:Q.uLap,uTPlanar:Q.uTPlanar,uTRim:Q.uTRim,uTFog:Q.uTFog,uTBloom:Q.uTBloom,uTAces:Q.uTAces}),uy=new W,dy=new sn,fy=new sn,py=new H,my=new H,hy=new H(0,1,0),gy=new H,_y=`vec3 rainbow(float k) { vec3 c = 0.5 + 0.5 * cos(6.2832 * (k + vec3(0.0, 0.33, 0.67))); return c * c * 1.25; }`,vy=(e,t=14,n=10)=>new vu(1,t,n).scale(...typeof e==`number`?[e,e,e]:e);function yy(e,t,n=.12,r=3){let i=new gu(1,r),a=i.attributes.position;for(let r=0;r<a.count;r++){let i=a.getX(r),o=a.getY(r),s=a.getZ(r),c=1+n*d0(i*1.7+t*5,o*1.7,s*1.7)+n*.4*d0(i*5,o*5+t,s*5);a.setXYZ(r,i*c*e[0],o*c*e[1],s*c*e[2])}i.deleteAttribute(`normal`),i.deleteAttribute(`uv`);let o=mv(i,1e-4);return o.computeVertexNormals(),o}var by=[[function(){let e=new Z,t=l0(4),n=Y(7049029,0,.8,0),r=Y(5074226,0,.9,0),i=Y(0xd8c79a,0,.8,0),a=Y(8014378,0,1,0),o=(t,a,o,s,c,l)=>{e.cyl(r,c*.93,o-a,[t,(a+o)/2,s],[0,0,0],12).add(vy([c*.95,c*.9,c*.95],12,6),r,[t,o,s]);for(let r=0;r<l;r++){let u=r/l*6.283,d=Math.sin(u)*c*.9,f=Math.cos(u)*c*.9;e.bar(n,[t+d,a,s+f],[t+d,o+c*.1,s+f],c*.2,5).bar(n,[t+d,o+c*.1,s+f],[t+d*.25,o+c*.9,s+f*.25],c*.17,5);for(let n=a+.08;n<o;n+=.17)for(let r of[-1,1])e.bar(i,[t+d*1.15,n,s+f*1.15],[t+d*1.55+r*f*.3,n+.05,s+f*1.55-r*d*.3],.007,3)}};o(0,.05,1.42,0,.3,11);for(let[t,n,i]of[[-1,.62,.46],[1,.84,.36]])e.bar(r,[0,n,0],[t*.58,n+.04,0],.13,9).add(vy(.145,10,7),r,[t*.58,n+.04,0]),o(t*.58,n,n+i,0,.145,8);e.add(yy([.62,.17,.62],3,.3),a,[0,.03,0]);for(let n=0;n<7;n++){let r=n*.9+t();e.bar(a,[0,.12,0],[Math.sin(r)*(.6+t()*.3),.02,Math.cos(r)*(.6+t()*.3)],.03,5)}return e.build()},function(){let e=new Z,t=l0(9),n=[9268288,7164208,0xa8854e].map(e=>Y(e,0,.97,0)),r=Y(4863776,0,1,0),i=e=>{let n=t()*6.283,r=t()*2-1,i=Math.sqrt(1-r*r)*e;return[Math.cos(n)*i,r*e,Math.sin(n)*i]};e.add(yy([.62,.62,.62],4,.4),r);for(let r=0;r<26;r++)e.torus(n[r%3],.74+t()*.2,.016+t()*.014,[0,0,0],[t()*6.28,t()*6.28,0]);for(let t=0;t<90;t++){let r=i(.72),a=i(.35);e.bar(n[t%3],r,[r[0]*1.32+a[0],r[1]*1.32+a[1],r[2]*1.32+a[2]],.013,3)}return e.build()}],[function(){let e=new Z,t=Y(0xe9eef4,0,.75,0),n=Y(1513242,0,.7,0),r=Y(4863268,0,.95,0),i=Y(8004640,0,.98,.2);e.add(yy([.64,.52,.62],1),t,[0,.42,0]).add(yy([.46,.4,.45],2),t,[0,1.06,.01]).add(yy([.32,.3,.32],3),t,[.02,1.56,.03]),e.torus(i,.27,.07,[.01,1.34,.02],[Math.PI/2-.1,0,0]).box(i,[.15,.42,.05],[.16,1.12,.42],[-.25,.1,.12]),e.cone(Y(0xb8602a,0,.8,0),.05,.34,[.02,1.54,.48],[Math.PI/2,0,0],8);for(let t of[-1,1])e.add(vy(.035,8,6),n,[.02+t*.11,1.64,.31]),e.bar(r,[t*.38,1.12,0],[t*.86,1.42,.1],.026,5).bar(r,[t*.76,1.36,.08],[t*.94,1.32,.18],.015,4).bar(r,[t*.76,1.36,.08],[t*.82,1.58,.06],.015,4);for(let t of[.9,1.08])e.add(vy(.045,8,6),n,[.01,t,.44]);return e.cyl(X.rusty,[.2,.26],.34,[.03,1.94,0],[.08,0,-.16],16).torus(X.iron,.26,.018,[0,1.78,.01],[Math.PI/2+.08,-.16,0]),e.build()},function(){let e=new Z,t=l0(5);e.add(yy([1,1,1],6,.13,5),Y(0xe9eef4,0,.75,0));for(let n=0;n<14;n++){let r=t()*6.283,i=t()*1.8-.9,a=Math.sqrt(1-i*i),o=[Math.cos(r)*a,i,Math.sin(r)*a];n%3?e.add(yy([.09,.07,.08],n,.3,1),Y(5922146,0,.9,0),o):e.bar(Y(4863268,0,.95,0),o,[o[0]*1.22+.1,o[1]*1.22,o[2]*1.22],.02,4)}return e.build()}],[function(){let e=new Z,t=l0(7),n=Y(4864552,0,.96,0),r=Y(0x9a7446,0,.9,0),i=Y(7229230,0,.95,0),a=Y(5008166,0,1,0),o=Y(0xa8663a,0,.6,0);e.cyl(n,[.46,.6],.95,[0,.46,0],[0,0,0],16);for(let r=0;r<15;r++){let i=r/15*6.283+t()*.2;e.bar(n,[Math.sin(i)*.6,.02,Math.cos(i)*.6],[Math.sin(i)*.46,.86+t()*.26,Math.cos(i)*.46],.06+t()*.03,5)}e.cyl(r,.43,.03,[0,.945,0],[0,0,0],16).cyl(i,.3,.02,[.02,.965,0],[0,0,0],14).cyl(r,.24,.02,[.02,.973,0],[0,0,0],12).cyl(i,.1,.02,[.03,.98,0],[0,0,0],10);for(let r=0;r<6;r++){let i=r*1.05+t()*.4,a=Math.sin(i),o=Math.cos(i),s=.95+t()*.3;e.bar(n,[a*.45,.24,o*.45],[a*.76,.13,o*.76],.12,7).bar(n,[a*.76,.13,o*.76],[a*s+.05,0,o*s],.075,6)}for(let[t,n,r,i]of[[.34,.86,.26,.24],[-.4,.66,.24,.22],[.1,.3,.58,.26],[-.2,.93,-.25,.2]])e.add(yy([i,i*.42,i],t*9,.3,2),a,[t,n,r]);for(let[t,n,r]of[[.5,.52,.17],[.75,.66,.13],[-.7,.45,.15]])e.add(vy([r,r*.3,r],10,6),o,[Math.sin(t)*.6,n,Math.cos(t)*.6]);return e.build()},function(){let e=new Z,t=l0(6),n=Y(4864552,0,.96,0),r=Y(0xa67c4a,0,.88,0),i=Y(7623471,0,.95,0),a=Y(5008166,0,1,0),o=[0,0,Math.PI/2];e.cyl(n,.92,2.1,[0,0,0],o,22);for(let r=0;r<24;r++){let i=r/24*6.283,a=.75+t()*.3;e.bar(n,[-a,Math.cos(i)*.92,Math.sin(i)*.92],[.75+t()*.3,Math.cos(i+.05)*.92,Math.sin(i+.05)*.92],.07+t()*.035,5)}for(let t of[-1,1])[.86,.62,.56,.32,.27,.1].forEach((n,a)=>e.cyl(a%2?r:a?i:r,n,.02,[t*(1.055+a*.006),.01*a,0],o,18));for(let n=0;n<6;n++){let r=n*1.9;e.add(yy([.34,.14,.26],n,.35,2),a,[t()*1.4-.7,Math.cos(r)*.95,Math.sin(r)*.95],[r,0,0])}return e.bar(n,[.4,.8,.3],[.55,1.12,.42],.1,7).bar(n,[-.5,-.85,.2],[-.6,-1.12,.3],.08,7),e.build()}],[function(){let e=new Z,t=Y(0xc4501a,0,.62,.12),n=Y(0xb9b6ad,.1,.5,.12),r=e=>.33-(e-.1)*.2,i=(t,n,i,a=0)=>e.cyl(t,[r(i)+a,r(n)+a],i-n,[0,(n+i)/2,0],[0,0,0],20);return e.box(X.rubber,[.98,.1,.98],[0,.05,0],[0,.1,0],.04),i(t,.1,1.42),i(n,.48,.74,.006),i(n,.98,1.16,.006),e.cyl(X.black,r(1.42)*.8,.02,[0,1.42,0],[0,0,0],14),e.build()},function(){let e=new Z,t=[0,0,Math.PI/2],n=Y(0xb08a2a,0,.8,.2);e.add(new yu(.72,.27,12,32).rotateY(Math.PI/2).scale(1.35,1,1),X.rubber);for(let t=0;t<28;t++){let n=t/28*6.283;for(let t of[-1,1])e.box(X.rubber,[.26,.05,.13],[t*.15,Math.cos(n)*.985,Math.sin(n)*.985],[n,t*.3,0],0)}e.cyl(X.steel,.5,.42,[0,0,0],t,20);for(let r of[-1,1]){e.add(new yu(.76,.022,5,36).rotateY(Math.PI/2),n,[r*.36,0,0]).add(new yu(.49,.045,6,26).rotateY(Math.PI/2),X.steel,[r*.25,0,0]);for(let t=0;t<5;t++){let n=t*1.257;e.bar(X.iron,[r*.25,0,0],[r*.23,Math.cos(n)*.48,Math.sin(n)*.48],.055,6)}e.cyl(X.rusty,.13,.08,[r*.27,0,0],t,10)}return e.build()}]],xy=class{items;group=new ii;cubes;traps;balls;auras;grown=[];constructor(e,t,n,r){this.items=e;let i=(e,t,n,r=!1)=>{let i=new ec(e,t,n);return i.instanceMatrix.setUsage(_t),i.count=0,i.frustumCulled=!1,i.castShadow=r,this.group.add(i),i};this.cubes=i(new ty(1.5,1.5,1.5,3,.17),new td({transparent:!0,uniforms:ly(),vertexShader:`varying vec3 vP, vN, vV; varying float vS; void main() { mat4 m = modelMatrix * instanceMatrix; vP = position / 0.75; vN = normal; vec4 w = m * vec4(position, 1.0); vV = transpose(mat3(m)) * (cameraPosition - w.xyz); vS = m[3].x + m[3].z; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`
        ${cy} ${_y}
        varying vec3 vP, vN, vV; varying float vS;
        void main() {
          vec3 n = normalize(vN), v = normalize(vV), a = abs(n);
          vec2 q = a.x > a.y && a.x > a.z ? vec2(-vP.z * sign(n.x), vP.y) : a.y > a.z ? vec2(vP.x, -vP.z * sign(n.y)) : vec2(vP.x * sign(n.z), vP.y);
          float F = pow(1.0 - max(dot(n, v), 0.0), 2.0), px = length(fwidth(q)) + 0.004;
          vec3 col = rainbow(dot(vP, vec3(0.16, 0.24, 0.12)) + F * 0.35 + uTime * 0.3 + vS * 0.1);
          // Glass rim and a slanted gleam.
          float rim = smoothstep(0.76, 0.97, max(abs(q.x), abs(q.y)));
          col = mix(col, vec3(1.15), rim * 0.75 + F * 0.3);
          col += smoothstep(0.05, 0.0, abs(q.x + q.y * 0.6 - mod(uTime * 1.3 + vS, 5.0) + 1.6) - 0.09) * 0.5;
          // Exclamation mark: a tapered bar and a dot, white with a dark edge.
          vec2 b = q - vec2(0.0, 0.17);
          float bar = max(abs(b.x) - (0.13 + 0.09 * clamp(b.y + 0.4, 0.0, 0.8)), abs(b.y) - 0.40) - 0.03, dot1 = length(q - vec2(0.0, -0.5)) - 0.15, d = min(bar, dot1);
          col = mix(col, vec3(0.05, 0.02, 0.16), smoothstep(px, -px, d - 0.075));
          col = mix(col, vec3(1.35), smoothstep(px, -px, d));
          gl_FragColor = vec4(col, mix(0.42, 0.95, max(rim * 0.65, smoothstep(px, -px, d - 0.075))));
        }`}),e.cubes.length,!0);let[a,o]=by[n].map(e=>e());this.traps=i(a,r,16,!0),this.balls=i(o,r,8,!0),this.traps.customDepthMaterial=this.balls.customDepthMaterial=yv,this.auras=i(new vu(1,28,18),new td({transparent:!0,depthWrite:!1,blending:2,uniforms:ly(),vertexShader:`varying vec3 vP, vN, vW; void main() { mat4 m = modelMatrix * instanceMatrix; vP = position; vN = normalize(mat3(m) * normal); vec4 w = m * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${cy} varying vec3 vP, vN, vW; void main() { float F = 1.0 - abs(dot(normalize(vN), normalize(cameraPosition - vW))); float k = pow(F, 2.6) * 0.9 + 0.05; float w = 0.6 + 0.4 * sin(vP.z * 9.0 - uTime * 11.0 + sin(vP.y * 7.0 + uTime * 5.0)); gl_FragColor = vec4(vec3(1.0, 0.55, 0.14) * k * w * 1.5, 1.0); }`}),t),this.traps.receiveShadow=this.balls.receiveShadow=!0}update(e,t,n,r){if(this.group.visible=r,!r)return;let i=(e,t)=>e.setMatrixAt(t,uy.compose(py,dy,my)),a=(e,t)=>{for(let n of e)n.count=t;t&&(e[0].instanceMatrix.needsUpdate=!0)},o=0;this.items.cubes.forEach((e,r)=>{let a=this.grown[r]=e.gone?0:Math.min(1,(this.grown[r]??0)+n*3.5);a&&(my.setScalar(a<1?1.25*Math.sin(a*2.2):1),py.set(e.x,e.y+Math.sin(t*2.1+r)*.14,e.z),dy.setFromAxisAngle(hy,t*1.1+r*.6).multiply(fy.setFromAxisAngle(gy.set(1,0,0),.22)),i(this.cubes,o++))}),a([this.cubes],o);let s=0,c=0,l=e[0].pos;for(let e of this.items.hazards){if(Math.hypot(e.x-l.x,e.z-l.z)>170)continue;let n=this.items.heading(e);e.kind===`trap`&&s<16?(dy.setFromAxisAngle(hy,n+Math.PI+Math.sin(e.s*7)*.5),Sy(this.traps,s++,e.x,e.y,e.z,1)):e.kind===`ball`&&c<8&&(dy.setFromAxisAngle(hy,n).multiply(fy.setFromAxisAngle(gy.set(1,0,0),e.v*t/e.r)),Sy(this.balls,c++,e.x,e.y+Math.abs(Math.sin(t*6))*.16,e.z,e.r))}a([this.traps],s),a([this.balls],c);let u=0;for(let n of e)if(n.star>0){let e=Math.min(1,n.star*2.5)*(1+Math.sin(t*14)*.03);dy.copy(n.quat),py.copy(n.pos).setY(n.pos.y+.75),my.set((n.spec.half[1]+.75)*e,1.55*e,(n.spec.half[0]+.8)*e),i(this.auras,u++)}a([this.auras],u)}dispose(){for(let e of this.group.children)e.geometry.dispose(),e.material instanceof td&&e.material.dispose(),e.dispose();this.group.removeFromParent()}};function Sy(e,t,n,r,i,a){e.setMatrixAt(t,uy.compose(py.set(n,r,i),dy,my.setScalar(a)))}var Cy=192;function wy(){let e=new Z,t=Y(0xc9c2b4,0,.4,0),n=Y(0xb5391c,0,.5,0),r=Y(3814190,0,.6,0),i=Y(8209702,0,.9,0);e.cyl(t,.36,1.1,[0,0,0],[0,0,0],28).cyl(n,[.25,.36],.34,[0,.72,0],[0,0,0],28).cyl(n,[.09,.25],.32,[0,1.05,0],[0,0,0],28).sphere(n,.09,[0,1.21,0]);for(let t of[-.42,.5])e.cyl(i,.375,.07,[0,t,0],[0,0,0],28);e.cyl(r,[.24,.32],.2,[0,-.65,0],[0,0,0],22);for(let t=0;t<4;t++){let r=t*1.571+.6;e.wedge(n,[.07,.62,.42],[.8,.35],[0,-.13],[Math.sin(r)*.52,-.42,Math.cos(r)*.52],[0,r,0])}e.cyl(r,.16,.05,[0,.2,.345],[Math.PI/2,0,0],18).cyl(Y(8369352,0,.1,0),.115,.07,[0,.2,.35],[Math.PI/2,0,0],18);for(let t=0;t<9;t++)e.sphere(r,.022,[Math.sin(t*.7)*.365,.38,Math.cos(t*.7)*.365]);return e.cone(Y(0xff7a1a,0,1,0,1),.23,.8,[0,-1.13,0],[Math.PI,0,0],16).cone(Y(0xffd98a,0,1,0,1),.13,.5,[0,-.99,.1],[Math.PI,0,0],12),e.build()}function Ty(){let e=Y(0xe0a02c,0,.35,0),t=new ul;for(let e=0;e<10;e++){let n=e*Math.PI/5,r=e%2?.5:1.02;t[e?`lineTo`:`moveTo`](Math.sin(n)*r,Math.cos(n)*r)}return t.closePath(),new Z().add(new mu(t,{depth:.1,bevelEnabled:!0,bevelThickness:.24,bevelSize:.2,bevelOffset:-.14,bevelSegments:1}).translate(0,0,-.05),e).build()}var Ey=new Map,e2={vertPars:``,vert:``,pars:``,body:``,uniforms:{}},t2=function(e){return e[e.Dust=0]=`Dust`,e[e.Smoke=1]=`Smoke`,e[e.Fire=2]=`Fire`,e[e.Spray=3]=`Spray`,e[e.Spark=4]=`Spark`,e[e.Mud=5]=`Mud`,e[e.Glitter=6]=`Glitter`,e}({}),n2=class{size;mesh;a;b;c;attrs;geo=new _f;head=0;from=-1;wrote=0;density=1;breeze={value:1};set limit(e){(e=Math.min(e,this.size))!==this.geo.instanceCount&&(this.geo.instanceCount=e,this.head=0,this.clear())}constructor(e=3e3){this.size=e;let t=new _u(2,2);this.geo.setAttribute(`position`,t.attributes.position),this.geo.setIndex(t.index);let n=t=>{let n=new ys(new Float32Array(e*4),4).setUsage(_t);return this.geo.setAttribute(t,n),n};this.attrs=[n(`aPos`),n(`aVel`),n(`aLook`)],[this.a,this.b,this.c]=this.attrs.map(e=>e.array);for(let t=0;t<e;t++)this.a[t*4+3]=-99;this.geo.instanceCount=e;let r=new td({transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{...ly(),uBreeze:this.breeze,uDepth:Q.uDepth,uRes:Q.uRes,uNear:Q.uNear,uFar:Q.uFar,...e2.uniforms},vertexShader:`
        ${cy}
        uniform float uBreeze;
        attribute vec4 aPos, aVel, aLook; // xyz+birth, velocity+life, size0, size1, type, seed
        varying vec2 vUv; varying float vAge, vType, vSeed, vZ; varying vec3 vWPos; varying float vLit, vRise;
        ${e2.vertPars}
        void main() {
          vLit = 1.0;
          float t = uTime - aPos.w, k = t / max(aVel.w, 0.001);
          vAge = k; vType = aLook.z; vSeed = aLook.w; vUv = position.xy; vZ = 0.0; vRise = 1.0; vWPos = aPos.xyz;
          if (k < 0.0 || k >= 1.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
          bool fire = vType > 1.5 && vType < 2.5, wet = vType > 2.5;
          float drag = fire ? 5.0 : wet ? 0.5 : 2.1;
          vec3 p = aPos.xyz + aVel.xyz * (1.0 - exp(-drag * t)) / drag;
          p.y += wet ? -7.0 * t * t : fire ? 0.6 * t : 0.32 * t;
          if (!wet) p += vec3(1.5, 0.0, -0.8) * uBreeze * t * (fire ? 0.2 : 1.0);
          ${e2.vert}
          vec4 v = viewMatrix * vec4(p, 1.0);
          float size = mix(aLook.x, aLook.y, wet ? k : sqrt(k));
          float r = vSeed * 6.28 + (vSeed - 0.5) * t * 1.4;
          vec2 q = mat2(cos(r), sin(r), -sin(r), cos(r)) * position.xy;
          v.xy += q * size;
          vZ = -v.z; vWPos = p + vec3(q * size, 0.0) * mat3(viewMatrix);
          vRise = vWPos.y - aPos.y;
          gl_Position = projectionMatrix * v;
        }`,fragmentShader:`
        ${cy}
        #include <packing>
        uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar;
        varying vec2 vUv; varying float vAge, vType, vSeed, vZ, vLit, vRise; varying vec3 vWPos;
        ${e2.pars}
        void main() {
          float d = length(vUv);
          if (d > 1.0) discard;
          float scene = -perspectiveDepthToViewZ(texture2D(uDepth, gl_FragCoord.xy / uRes).x, uNear, uFar);
          if (uDirect < 0.5 && scene < vZ - 0.02) discard;
          // Without a depth texture the height above where the puff was born stands in for the distance to the ground.
          float soft = (uDirect > 0.5 ? (vType > 2.5 ? 1.0 : smoothstep(0.0, 0.6, vRise)) : clamp((scene - vZ) / 0.7, 0.0, 1.0)) * smoothstep(3.0, 9.0, vZ);
          bool smoke = vType > 0.5 && vType < 1.5, fire = vType > 1.5 && vType < 2.5, spray = vType > 2.5 && vType < 3.5, spark = vType > 3.5 && vType < 4.5, mud = vType > 4.5 && vType < 5.5, glitter = vType > 5.5;
          vec3 col = vec3(0.86, 0.56, 0.34);
          if (smoke) col = vec3(0.24, 0.20, 0.19);
          if (spray) col = vec3(0.75, 0.88, 0.9);
          // Flat look: solid discs that shrink away.
          float alpha = step(d, 1.0 - vAge * vAge) * 0.42 * (1.0 - vAge);
          if (mud) { col = uDust[0] * 1.3; alpha = step(d, 0.9); }
          if (glitter) { col = 0.5 + 0.5 * cos(6.2832 * (vSeed + vec3(0.0, 0.33, 0.67))); col *= col * 1.5; vec2 g = abs(vUv); alpha = step(pow(g.x, 0.6) + pow(g.y, 0.6), 0.9) * step(vAge, 0.92); }
          if (spray) alpha *= 1.6;
          if (fire || spark) { col = mix(vec3(1.0, 0.8, 0.2), vec3(0.95, 0.25, 0.05), step(0.35, vAge)); alpha = step(d, 1.0 - vAge); }
          // With bloom, sparks and fire are light: they add up softly instead of covering what is behind.
          if (uTBloom > 0.5 && fire) { col = mix(vec3(1.0, 0.30, 0.05), vec3(1.0, 0.10, 0.01), vAge) * 1.3; alpha = pow(1.0 - d, 1.5) * (1.0 - vAge); }
          if (uTBloom > 0.5 && spark) col = vec3(9.0, 3.2, 0.6);
          bool lit = !fire && !spark && !glitter;
          ${e2.body}
          alpha *= lit ? soft : 1.0;
          gl_FragColor = vec4(col * alpha, lit || glitter ? alpha : (uTBloom > 0.5 ? 0.0 : alpha));
        }`});this.mesh=new gs(this.geo,r),this.mesh.frustumCulled=!1}spawn(e,t,n,r,i,a,o,s,c,l){if(this.density<1&&Math.random()>this.density)return;let u=this.head,d=u*4;this.a[d]=t,this.a[d+1]=n,this.a[d+2]=r,this.a[d+3]=Q.uTime.value,this.b[d]=i,this.b[d+1]=a,this.b[d+2]=o,this.b[d+3]=s,this.c[d]=c,this.c[d+1]=l,this.c[d+2]=e,this.c[d+3]=Math.random(),this.from<0&&(this.from=u),this.wrote++,this.head=(u+1)%this.geo.instanceCount}flush(){if(this.from<0)return;let e=this.geo.instanceCount,t=Math.min(this.wrote,e),n=this.from+t;for(let t of this.attrs)t.clearUpdateRanges(),t.addUpdateRange(this.from*4,(Math.min(n,e)-this.from)*4),n>e&&t.addUpdateRange(0,(n-e)*4),t.needsUpdate=!0;this.from=-1,this.wrote=0}clear(){for(let e=0;e<this.size;e++)this.a[e*4+3]=-99;this.from=0,this.wrote=this.size}},r2=class{size;mesh;pos;info;aPos;aInfo;head=0;last=new Map;constructor(e=900){this.size=e,this.pos=new Float32Array(e*12),this.info=new Float32Array(e*12),this.info.fill(-99);let t=new lo,n=new Uint16Array(e*6);for(let t=0;t<e;t++)n.set([0,1,2,2,1,3].map(e=>t*4+e),t*6);this.aPos=new ya(this.pos,3).setUsage(_t),this.aInfo=new ya(this.info,3).setUsage(_t),t.setAttribute(`position`,this.aPos),t.setAttribute(`aInfo`,this.aInfo),t.setIndex(new ya(n,1)),this.mesh=new gs(t,new td({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:ly(),vertexShader:`attribute vec3 aInfo; varying vec3 vI; void main() { vI = aInfo; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        ${cy} varying vec3 vI;
        void main() {
          float a = clamp(1.0 - (uTime - vI.x) / 14.0, 0.0, 1.0) * vI.z;
          if (uTNoise > 0.5) a *= smoothstep(1.0, 0.55, abs(vI.y));
          gl_FragColor = vec4(uTRough > 0.5 ? uRut : mix(uRut, uDust[0], 0.5), a * 0.6);
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=15}mark(e,t,n,r,i,a,o,s){if(s<=0){this.last.delete(e);return}let c=Math.hypot(i,a)||1,l=a/c*o,u=-i/c*o,d=[t-l,n,r-u,t+l,r+u,s],f=this.last.get(e);if(!f){this.last.set(e,d);return}let p=Math.hypot(t-(f[0]+f[3])/2,r-(f[2]+f[4])/2);if(p<.45||(this.last.set(e,d),p>4))return;let m=this.head,h=m*12,g=Q.uTime.value;this.pos.set([f[0],f[1],f[2],f[3],f[1],f[4],d[0],n,d[2],d[3],n,d[4]],h),this.info.set([g,-1,f[5],g,1,f[5],g,-1,s,g,1,s],h);for(let e of[this.aPos,this.aInfo])e.addUpdateRange(h,12),e.needsUpdate=!0;this.head=(m+1)%this.size}afterRender(){this.aPos.clearUpdateRanges(),this.aInfo.clearUpdateRanges()}clear(){this.info.fill(-99),this.aInfo.clearUpdateRanges(),this.aInfo.needsUpdate=!0,this.last.clear()}},i2=new H,a2=new H,o2=e=>(Math.random()-.5)*2*e,s2=class{terrain;particles=new n2;skids=new r2;due=new Map;paved;muddy;constructor(e,t=0){this.terrain=e,this.paved=t===3,this.muddy=t===2,this.particles.breeze.value=this.muddy?.1:1}update(e,t,n){for(let r of e){let e=r.pos.distanceToSquared(t)>28900,i=r.spec.wheels,a=Math.min(1,Math.abs(r.slip)*2.2),o=r.grounded>1,s=this.paved&&Math.abs(r.track.lat)<8.5,c=(this.due.get(r.index)??0)+(o&&!e?n*(r.speed*(s?.02:r.index?.85:.55)+a*26+(r.braking?14:0)):0);for(;c>=1;){c--;let e=i[i.length-1-(Math.random()<.5?0:1)];i2.set(e.x+o2(.2),.12,e.z-.3).applyQuaternion(r.quat).add(r.pos);let t=Math.min(1,r.speed/40);if(r.wet>.3)this.particles.spawn(t2.Spray,i2.x,i2.y,i2.z,r.vel.x*.45+o2(3),2+Math.random()*5*t,r.vel.z*.45+o2(3),.35+Math.random()*.45,.07,.34),this.particles.spawn(t2.Spray,i2.x,i2.y,i2.z,r.vel.x*.3+o2(4),1+Math.random()*6*t,r.vel.z*.3+o2(4),.3+Math.random()*.5,.05,.2);else if(this.muddy){for(let e=0;e<2;e++)this.particles.spawn(t2.Mud,i2.x,i2.y,i2.z,r.vel.x*.4+o2(2.2),1.5+Math.random()*4.5*t,r.vel.z*.4+o2(2.2),.35+Math.random()*.45,.028+Math.random()*.035,.02);Math.random()<.3&&this.particles.spawn(t2.Spray,i2.x,i2.y,i2.z,r.vel.x*.35+o2(2),.8+Math.random()*2*t,r.vel.z*.35+o2(2),.25+Math.random()*.3,.06,.4)}else{let e=.5+t*.7+a*.7;this.particles.spawn(t2.Dust,i2.x,i2.y+.1,i2.z,r.vel.x*.24+o2(1.6),.7+Math.random()*1.5,r.vel.z*.24+o2(1.6),.9+Math.random()*1.3+a*.5,.2,.75+e*(.7+.8*Math.random()))}}if(r.star>0&&n&&Math.random()<n*30&&this.sparks(r,1),this.due.set(r.index,c),i.forEach((t,n)=>{let i=o&&r.wet<.3&&r.speed>7&&Math.abs(r.pos.y-this.terrain.height(r.pos.x,r.pos.z))<.4?Math.max(a*(t.z<0?1:.4)-.22,r.braking?.35:0,r.controls.drift?.4:0):0;i<=0||e?this.skids.mark(r.index*8+n,0,0,0,0,0,0,0):(i2.set(t.x,0,t.z).applyQuaternion(r.quat).add(r.pos),this.skids.mark(r.index*8+n,i2.x,this.terrain.height(i2.x,i2.z)+.03,i2.z,r.vel.x,r.vel.z,t.w*.42,Math.min(1,i)))}),!e)for(let e of r.spec.exhausts){let t=r.boosting?n*55:n*(r.controls.throttle>0?7:2);Math.random()>t||(i2.set(...e.p).applyQuaternion(r.quat).add(r.pos),a2.set(...e.d).applyQuaternion(r.quat).multiplyScalar(r.boosting?9:2),r.boosting?this.particles.spawn(t2.Fire,i2.x,i2.y,i2.z,r.vel.x*.82+a2.x+o2(.8),r.vel.y+a2.y+o2(.6),r.vel.z*.82+a2.z+o2(.8),.13+Math.random()*.16,.13,.03):this.particles.spawn(t2.Smoke,i2.x,i2.y,i2.z,r.vel.x*.5+a2.x,a2.y+.5,r.vel.z*.5+a2.z,.35+Math.random()*.4,.05,.36))}}}sparks(e,t){for(let n=0;n<t;n++)this.particles.spawn(t2.Spark,e.pos.x+o2(1.2),e.pos.y+.7+o2(.6),e.pos.z+o2(1.6),e.vel.x*.6+o2(2.5),1+Math.random()*4,e.vel.z*.6+o2(2.5),.35+Math.random()*.5,.05,.01)}glitter(e,t,n,r,i,a,o=5){for(let s=0;s<a;s++)this.particles.spawn(t2.Glitter,e+o2(.7),t+o2(.6),n+o2(.7),r+o2(o),1.5+Math.random()*5,i+o2(o),.45+Math.random()*.5,.17+Math.random()*.12,.05)}burst(e,t){for(let n=0;n<6+t*18;n++)this.particles.spawn(t2.Spark,e.pos.x+e.fx*1.6+o2(.8),e.pos.y+.6+o2(.3),e.pos.z+e.fz*1.6+o2(.8),e.vel.x*.6+o2(6),2+Math.random()*5,e.vel.z*.6+o2(6),.25+Math.random()*.4,.045,.01);this.cloud(e,.4+t)}cloud(e,t){if(this.muddy)this.splash(e,t*.4);else for(let n=0;n<5+t*12;n++)this.particles.spawn(t2.Dust,e.pos.x+o2(1.3),e.pos.y+.2,e.pos.z+o2(1.8),e.vel.x*.4+o2(3.4),.6+Math.random()*1.8,e.vel.z*.4+o2(3.4),.9+Math.random(),.4,1.6+Math.random()*t)}splash(e,t){for(let n=0;n<24+t*50;n++){let n=Math.random()<.5?-1:1;this.particles.spawn(t2.Spray,e.pos.x+e.fz*n*.9,e.pos.y+.1,e.pos.z-e.fx*n*.9,e.vel.x*.6+e.fz*n*(2+Math.random()*5),2+Math.random()*7*t,e.vel.z*.6-e.fx*n*(2+Math.random()*5),.4+Math.random()*.6,.08,.42)}}dispose(){for(let e of[this.particles.mesh,this.skids.mesh])e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}clear(){this.particles.clear(),this.skids.clear(),this.due.clear()}},c2=new W,l2=new sn,u2=new H,d2=new H,f2=new H,p2=new H(0,0,1),m2=class{cars;mesh;heat;level;constructor(e){this.cars=e;let t=e.reduce((e,t)=>e+t.spec.exhausts.length,0),n=new fc(.02,1,1,14,10,!0).translate(0,.5,0).rotateX(Math.PI/2);this.heat=new ys(new Float32Array(t),1),n.setAttribute(`aHeat`,this.heat);let r=new td({transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendSrc:201,blendDst:205,uniforms:{...ly(),uDepth:Q.uDepth,uRes:Q.uRes,uNear:Q.uNear,uFar:Q.uFar},vertexShader:`
        ${cy}
        attribute float aHeat; varying float vL, vHeat, vZ, vEdge;
        void main() {
          vL = position.z; vHeat = aHeat;
          float id = instanceMatrix[3].x * 3.0 + instanceMatrix[3].z;
          vec3 p = position;
          float belly = 1.0 + 0.9 * sin(min(vL * 3.6, 3.1416)) * (1.0 - vL);
          p.xy *= belly * (1.0 + 0.16 * sin(uTime * 60.0 + vL * 14.0 + id));
          p.xy += vL * vL * 0.7 * vec2(sin(uTime * 37.0 + id), cos(uTime * 43.0 + id));
          vec4 v = modelViewMatrix * instanceMatrix * vec4(p, 1.0);
          vec3 n = normalize(mat3(modelViewMatrix) * mat3(instanceMatrix) * vec3(position.xy + 1e-4, 0.25));
          vEdge = abs(dot(n, normalize(-v.xyz)));
          vZ = -v.z;
          gl_Position = projectionMatrix * v;
        }`,fragmentShader:`
        ${cy}
        #include <packing>
        uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar;
        varying float vL, vHeat, vZ, vEdge;
        void main() {
          float scene = -perspectiveDepthToViewZ(texture2D(uDepth, gl_FragCoord.xy / uRes).x, uNear, uFar);
          if (vHeat < 0.02 || (uDirect < 0.5 && scene < vZ - 0.03)) discard;
          float a = pow(1.0 - vL, 1.3) * vHeat;
          // Blue core at the pipe, orange tongue behind it.
          vec3 c = mix(vec3(0.35, 0.6, 1.0), vec3(1.0, 0.34, 0.06), smoothstep(0.02, 0.32, vL));
          if (uTBloom > 0.5) c = mix(vec3(0.9, 0.34, 0.22), vec3(1.0, 0.13, 0.008), smoothstep(0.0, 0.3, vL));
          if (uTBloom > 0.5) gl_FragColor = vec4(c * a * (0.2 + vEdge * vEdge) * mix(5.0, 9.0, vL), 0.0);
          else gl_FragColor = vec4(c, 1.0) * step(0.18, a) * 0.95;
        }`});this.mesh=new ec(n,r,t),this.mesh.frustumCulled=!1,this.level=e.map(()=>0)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}update(e){let t=0;this.cars.forEach((n,r)=>{this.level[r]+=(+!!n.boosting-this.level[r])*Math.min(1,e*(n.boosting?14:7));let i=this.level[r];for(let e of n.spec.exhausts){u2.set(...e.p).applyQuaternion(n.quat).add(n.pos),f2.set(...e.d).normalize().applyQuaternion(n.quat);let r=n.spec.name===`NEEDLE`?.27:.085,a=(.55+Math.random()*.5)*(r>.2?2:1.25)*i+.001;this.mesh.setMatrixAt(t,c2.compose(u2,l2.setFromUnitVectors(p2,f2),d2.set(r,r,a))),this.heat.setX(t++,i)}}),this.mesh.instanceMatrix.needsUpdate=this.heat.needsUpdate=!0}},h2=1400,g2=class{mesh;geo=new _f;rain={value:0};set kind(e){this.mesh.visible=e!==null,this.rain.value=+(e===`rain`)}set amount(e){this.geo.instanceCount=Math.round(h2*e)}constructor(){let e=new _u(2,2),t=new Float32Array(h2*4);for(let e=0;e<t.length;e++)t[e]=Math.random();this.geo.setAttribute(`position`,e.attributes.position),this.geo.setIndex(e.index),this.geo.setAttribute(`aSeed`,new ys(t,4)),this.amount=1,this.mesh=new gs(this.geo,new td({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...ly(),uRain:this.rain,uDepth:Q.uDepth,uRes:Q.uRes,uNear:Q.uNear,uFar:Q.uFar},vertexShader:`
        ${cy}
        uniform float uRain; attribute vec4 aSeed; varying vec2 vUv; varying float vZ, vA;
        void main() {
          const vec3 BOX = vec3(44.0, 24.0, 44.0);
          vec3 p = aSeed.xyz * BOX + vec3(uTime * 1.6 + sin(uTime * 0.9 + aSeed.w * 40.0) * 0.6, -uTime * mix(1.5 + aSeed.w, 17.0 + 5.0 * aSeed.w, uRain), -uTime * 0.8);
          p = cameraPosition + mod(p - cameraPosition + BOX * 0.5, BOX) - BOX * 0.5;
          vec4 v = viewMatrix * vec4(p, 1.0);
          // Drops are drawn as streaks along their fall.
          vec3 down = mat3(viewMatrix) * vec3(0.05, 1.0, -0.03);
          v.xyz += uRain > 0.5 ? vec3(position.x * 0.0075, 0.0, 0.0) + down * position.y * 0.34 : vec3(position.xy * mix(0.018, 0.045, aSeed.w), 0.0);
          vUv = position.xy; vZ = -v.z;
          vA = smoothstep(0.8, 2.5, vZ) * smoothstep(23.0, 14.0, vZ);
          gl_Position = projectionMatrix * v;
        }`,fragmentShader:`
        ${cy}
        #include <packing>
        uniform float uRain; uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar; varying vec2 vUv; varying float vZ, vA;
        void main() {
          float a = uRain > 0.5 ? (1.0 - abs(vUv.x)) * (1.0 - vUv.y * vUv.y) * vA * 0.26 : smoothstep(1.0, 0.2, length(vUv)) * vA * 0.8;
          if (a < 0.01) discard;
          if (uDirect < 0.5 && -perspectiveDepthToViewZ(texture2D(uDepth, gl_FragCoord.xy / uRes).x, uNear, uFar) < vZ) discard;
          gl_FragColor = vec4(uRain > 0.5 ? uLow * 0.95 : uMid * 0.7 + uSunColor * 0.09, a);
        }`})),this.mesh.frustumCulled=!1,this.mesh.visible=!1}},_2=`
vec3 skyGradient(vec3 d) {
  float h = clamp(d.y, 0.0, 1.0), s = max(dot(d, uSunDir), 0.0);
  float flat2 = max(dot(normalize(d.xz + 1e-5), normalize(uSunDir.xz)), 0.0);
  vec3 c = mix(uLow, uMid, smoothstep(0.0, 0.26, h));
  c = mix(c, uZenith, smoothstep(0.12, 0.8, h));
  c += uGlow * pow(flat2, 5.0) * exp(-h * 5.5) * 0.75;
  c += mix(uGlow, vec3(1.0), 0.2) * (pow(s, 24.0) * 0.55 + pow(s, 180.0) * 1.1);
  return c;
}
vec3 skyFlat(vec3 d) {
  // Hard bands, like cut paper.
  float h = d.y;
  vec3 blue = mix(uZenith, uMid, 0.55) + vec3(0.12, 0.20, 0.18), c = mix(uLow, vec3(1.0), 0.08);
  c = mix(c, mix(uLow, blue, 0.35) + 0.08, step(0.09, h));
  c = mix(c, mix(uLow, blue, 0.7) + 0.06, step(0.2, h));
  c = mix(c, blue, step(0.36, h));
  return c;
}
`,v2={pars:``,clouds:``,final:``,uniforms:{}},y2={pars:``,body:``,uniforms:{}},b2=new mf(-1,1,1,-1,0,1),x2=new class extends lo{constructor(){super(),this.setAttribute(`position`,new Sa([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Sa([0,2,0,0,2,0],2))}},S2=class{constructor(e){this._mesh=new gs(x2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,b2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},C2=`
uniform sampler2D uDepth; uniform vec2 uRes; uniform float uNear, uFar; uniform vec2 uTan;
float viewZ(vec2 uv) { float d = texture2D(uDepth, uv).x; return uNear * uFar / (uFar - d * (uFar - uNear)); }
vec3 viewPos(vec2 uv, float z) { return vec3((uv * 2.0 - 1.0) * uTan * z, -z); }
/** Position at the centre of the depth texel under uv. Half-res pixels sit on texel borders, so this matters. */
vec3 scenePos(vec2 uv) { uv = (floor(uv * uRes + 0.25) + 0.5) / uRes; return viewPos(uv, viewZ(uv)); }
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,w2={value:new V(1,1)},T2=()=>({uDepth:Q.uDepth,uRes:Q.uRes,uNear:Q.uNear,uFar:Q.uFar,uTan:w2}),E2=class{target=new En(1,1,{type:l,format:w,minFilter:o,magFilter:o,depthBuffer:!1});temp=this.target.clone();dir={value:new V};tAo={value:this.target.texture};main=y4({...T2()},`
    ${C2}
    const float R = 1.9, PI = 3.14159265;
    vec3 normalAt(vec2 uv, vec3 p) {
      // Take the smaller of each pair of differences, so edges stay clean.
      vec2 e = 1.0 / uRes;
      vec3 l = p - scenePos(uv - vec2(e.x, 0.0)), r = scenePos(uv + vec2(e.x, 0.0)) - p;
      vec3 b = p - scenePos(uv - vec2(0.0, e.y)), t = scenePos(uv + vec2(0.0, e.y)) - p;
      return normalize(cross(abs(l.z) < abs(r.z) ? l : r, abs(b.z) < abs(t.z) ? b : t));
    }
    void main() {
      vec3 c = scenePos(vUv); float z = -c.z;
      if (z > 130.0) { gl_FragColor = vec4(1.0); return; }
      vec3 p = c * 0.9985, N = normalAt(vUv, c), V = normalize(-p);
      vec2 cell = floor(gl_FragCoord.xy);
      float n1 = ign(cell), n2 = ign(cell + 41.7), vis = 0.0;
      // World radius in uv units, capped so close-ups stay cache friendly.
      vec2 reach = min(R / (z * uTan * 2.0), vec2(0.16));
      for (int s = 0; s < AO_SLICES; s++) {
        float phi = (float(s) + n1) * PI / float(AO_SLICES);
        vec3 dir = vec3(cos(phi), sin(phi), 0.0);
        vec3 ortho = dir - dot(dir, V) * V, axis = normalize(cross(ortho, V));
        vec3 pn = N - axis * dot(N, axis); float len = length(pn) + 1e-5;
        float cosN = clamp(dot(pn, V) / len, 0.0, 1.0), n = sign(dot(ortho, pn)) * acos(cosN), h[2];
        for (int k = 0; k < 2; k++) {
          float side = k == 0 ? 1.0 : -1.0, low = cos(n + side * PI * 0.5), best = low;
          for (int i = 0; i < AO_STEPS; i++) {
            float t = (float(i) + n2) / float(AO_STEPS);
            vec2 uv = vUv + side * dir.xy * reach * (t * t + 0.012);
            if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) break;
            vec3 d = scenePos(uv) - p; float l = length(d);
            best = max(best, mix(low, dot(d / l, V), clamp(1.3 - l * l / (R * R) * 1.3, 0.0, 1.0)));
          }
          h[k] = n + clamp((k == 0 ? acos(best) : -acos(best)) - n, -PI * 0.5, PI * 0.5);
        }
        float a = 0.0;
        for (int k = 0; k < 2; k++) a += 0.25 * (cosN + 2.0 * h[k] * sin(n) - cos(2.0 * h[k] - n));
        vis += len * a;
      }
      vis = clamp(vis / float(AO_SLICES), 0.0, 1.0);
      gl_FragColor = vec4(mix(pow(vis, 1.7), 1.0, smoothstep(70.0, 125.0, z)));
    }`,{defines:{AO_SLICES:2,AO_STEPS:4}});blur=y4({...T2(),tAo:this.tAo,uDir:this.dir},`
    ${C2}
    uniform sampler2D tAo; uniform vec2 uDir;
    void main() {
      float z = -scenePos(vUv).z, s = texture2D(tAo, vUv).r, w = 1.0;
      for (int i = -3; i <= 3; i++) {
        if (i == 0) continue;
        vec2 uv = vUv + uDir * float(i);
        float k = exp(-abs(-scenePos(uv).z - z) * 9.0 / (0.4 + z * 0.12)) * (1.0 - abs(float(i)) * 0.2);
        s += texture2D(tAo, uv).r * k; w += k;
      }
      gl_FragColor = vec4(s / w);
    }`);configure(e){this.main.defines={AO_SLICES:Math.max(1,e.aoSlices),AO_STEPS:Math.max(1,e.aoSteps)},this.main.needsUpdate=!0}resize(e,t){let n=Math.max(1,e>>1),r=Math.max(1,t>>1);this.target.setSize(n,r),this.temp.setSize(n,r)}render(e){e(this.main,this.target),this.tAo.value=this.target.texture,this.dir.value.set(1/this.target.width,0),e(this.blur,this.temp),this.tAo.value=this.temp.texture,this.dir.value.set(0,1/this.target.height),e(this.blur,this.target)}},e4={value:null},t4={value:new W},n4={value:12},r4=.24,i4=new H,a4=new H,o4=new H,s4=class{sun;radius=62;constructor(e){this.sun=e;let t=e.shadow,n=t.camera;e.castShadow=!0,n.near=1,n.far=260,t.bias=-7e-4,t.normalBias=.05,i4.set(0,1,0).cross(iy).normalize(),a4.copy(iy).cross(i4).normalize()}configure(e){let t=this.sun.shadow,n=t.camera,r=this.radius=e.lite?36:62;n.left=n.bottom=-r,n.right=n.top=r,n.updateProjectionMatrix(),t.mapSize.set(e.shadowSize,e.shadowSize),t.map?.dispose(),t.map=null,t.radius=r4/(this.radius*2)*e.shadowSize,n4.value=e.shadowTaps}follow(e,t){let n=this.radius*2/this.sun.shadow.mapSize.x;o4.copy(e).addScaledVector(t,this.radius*.62);let r=Math.round(o4.dot(i4)/n)*n,i=Math.round(o4.dot(a4)/n)*n,a=o4.dot(iy);this.sun.target.position.copy(i4).multiplyScalar(r).addScaledVector(a4,i).addScaledVector(iy,a),this.sun.position.copy(this.sun.target.position).addScaledVector(iy,130),this.sun.updateMatrixWorld(),this.sun.target.updateMatrixWorld()}reuse(){this.sun.shadow.autoUpdate=!1}enable(e){this.sun.shadow.intensity=+!!e,this.sun.shadow.autoUpdate=e}},c4=null;function l4(e,t,n,{cx:r,cz:i,hx:a,hz:s}){c4?.depthTexture?.dispose(),c4?.dispose();let c=2048,l=Math.hypot(a,s)+170,u=l*iy.y+110,d=new mf(-l,l,u,-u,1,3400),f=new H(r,20,i);d.position.copy(f).addScaledVector(iy,1700),d.lookAt(f),d.updateMatrixWorld();let p=new cc(c,c,m);p.compareFunction=515,p.minFilter=p.magFilter=o;let h=c4=new En(c,c,{depthTexture:p}),g=[];for(let e of t.children)e.visible&&!n.includes(e)&&(e.visible=!1,g.push(e));t.overrideMaterial=new To({color:new G(1,1,1),side:2});let _=e.shadowMap.enabled;e.shadowMap.enabled=!1,e.setRenderTarget(h),e.clear(),e.render(t,d),e.setRenderTarget(null),e.shadowMap.enabled=_,t.overrideMaterial.dispose(),t.overrideMaterial=null;for(let e of g)e.visible=!0;e4.value=p,t4.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(d.projectionMatrix).multiply(d.matrixWorldInverse)}var u4=`
  uniform highp sampler2DShadow uSunMap; uniform mat4 uSunMatrix;
  float sunTap(vec3 p, float bias) {
    vec3 c = (uSunMatrix * vec4(p, 1.0)).xyz;
    if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0) return 1.0;
    return texture(uSunMap, vec3(c.xy, c.z - bias / 3399.0));
  }`,d4=()=>({uSunMap:e4,uSunMatrix:t4}),f4={uniforms:{...d4(),uShadowTaps:n4},pars:`
    ${u4}
    float farShadow(vec3 p) {
      // Four bilinear taps 1.3 texels apart add up to a smooth tent, with no dither to show in wide borders.
      vec3 c = (uSunMatrix * vec4(p, 1.0)).xyz;
      if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0) return 1.0;
      c.z -= 3.2 / 3399.0;
      #ifdef LITE
        vec2 h = vec2(0.5, 0.9) / 2048.0;
        return 0.5 * (texture(uSunMap, c + vec3(h, 0.0)) + texture(uSunMap, c - vec3(h, 0.0)));
      #endif
      vec2 o = vec2(0.65) / 2048.0; o.y *= 1.8;
      float s = texture(uSunMap, c + vec3(o, 0.0)) + texture(uSunMap, c + vec3(-o, 0.0))
        + texture(uSunMap, c + vec3(o.x, -o.y, 0.0)) + texture(uSunMap, c + vec3(-o.x, o.y, 0.0));
      return s * 0.25;
    }`,slots:{light:`if (uTShadow > 0.5) { float far = farShadow(vWPos + normalize(vWNor) * (1.4 + viewDist * 0.014)); reflectedLight.directDiffuse *= far; reflectedLight.directSpecular *= far; }`},patch:e=>{let t=K.shadowmap_pars_fragment,n=t.indexOf(`shadow = (
`),r=t.indexOf(`* 0.2;`,n);if(n<0||r<0)throw Error(`three.js shadow chunk changed: update 05-shadows.ts`);return t=`uniform int uShadowTaps;
${t.slice(0,n)}
      shadow = 0.0;
      for (int i = 0; i < uShadowTaps; i++) shadow += texture(shadowMap, vec3(shadowCoord.xy + vogelDiskSample(i, uShadowTaps, phi) * radius, shadowCoord.z));
      vec2 border = smoothstep(vec2(0.0), vec2(0.06), min(shadowCoord.xy, 1.0 - shadowCoord.xy));
      shadow = mix(1.0, shadow / float(uShadowTaps), border.x * border.y);
      ${t.slice(r+6)}`,e.replace(`#include <shadowmap_pars_fragment>`,t)}};Object.assign(e2.uniforms,d4()),e2.vertPars+=u4,e2.vert+=`if (uTShadow > 0.5) vLit = 0.5 * (sunTap(p, 0.5) + sunTap(p + vec3(0.0, 1.5, 0.0), 0.5));`,e2.body+=`
  if (lit && uTRough > 0.5) {
    float toSun = max(dot(normalize(vWPos - cameraPosition), uSunDir), 0.0);
    col *= mix(vec3(0.50, 0.42, 0.42), vec3(1.0, 0.92, 0.80) * (1.0 + 1.3 * pow(toSun, 10.0)), vLit);
  }`;var p4=`
  /** Optical depth from ro along rd over distance t. */
  float fogDepth(vec3 ro, vec3 rd, float t) {
    float k = abs(rd.y) < 1e-4 ? 1e-4 : rd.y, x = clamp(k * t / uFog.y, -30.0, 30.0);
    return uFog.x * exp(-max(ro.y, 0.0) / uFog.y) * t * (abs(x) < 1e-3 ? 1.0 : (1.0 - exp(-x)) / x) + uFog.z * t;
  }
  float hg(float c, float g) { return (1.0 - g * g) / (12.566 * pow(1.0 + g * g - 2.0 * g * c, 1.5)); }
  vec3 fogSun(vec3 rd) { float c = dot(rd, uSunDir); return uSunColor * uFogTint * (0.11 * hg(c, 0.66) + 1.15 * hg(c, 0.10)); }
  vec3 fogColor(vec3 rd) { return uFogLight + fogSun(rd) * 0.75; }
`,m4=class{target=new En(1,1,{type:g,format:w,minFilter:o,magFilter:o,depthBuffer:!1});sun={value:new H};camera={uCamPos:{value:new H},uCamMat:{value:new W}};marched=!1;mat=y4({...T2(),...this.camera,uSunUv:this.sun,uNoise:w4,...d4()},`
    ${C2} ${u4} ${p4}
    uniform vec3 uCamPos, uSunUv; uniform mat4 uCamMat; uniform sampler2D uNoise;
    void main() {
      vec3 v = scenePos(vUv); float z = -v.z, len = length(v);
      vec3 rd = mat3(uCamMat) * (v / len);
      float t = z > uFar * 0.98 ? 1500.0 : len, T = min(t, 340.0);
      float j = ign(gl_FragCoord.xy), tr = 1.0, prev = 0.0;
      vec3 sum = vec3(0.0), sunL = fogSun(rd);
      bool shade = uTShadow > 0.5;
      for (int i = 0; i < FOG_STEPS; i++) {
        // Steps grow with distance: shafts near the car matter most.
        float k = (float(i) + 1.0) / float(FOG_STEPS), next = T * k * k, mid = mix(prev, next, 0.15 + 0.7 * j);
        vec3 p = uCamPos + rd * mid;
        float n = texture2D(uNoise, p.xz * 0.006 + uTime * vec2(0.0035, -0.002) + p.y * 0.01).a;
        float d = (uFog.x * exp(-max(p.y, 0.0) / uFog.y) * mix(0.35, 1.65, smoothstep(0.32, 0.68, n)) + uFog.z) * (next - prev);
        float vis = shade ? sunTap(p, 0.0) : 1.0, a = 1.0 - exp(-d);
        sum += tr * a * (uFogLight + sunL * vis);
        tr *= 1.0 - a; prev = next;
      }
      if (t > T) {
        float a = 1.0 - exp(-fogDepth(uCamPos + rd * T, rd, t - T));
        sum += tr * a * fogColor(rd); tr *= 1.0 - a;
      }
      // Beams around silhouettes: how much open sky lies between this pixel and the sun.
      if (uSunUv.z > 0.0) {
        vec2 step2 = (uSunUv.xy - vUv) / float(FOG_STEPS), q = vUv + step2 * j; float open = 0.0, w = 1.0, ws = 0.0;
        for (int i = 0; i < FOG_STEPS; i++) {
          if (q.x > 0.0 && q.y > 0.0 && q.x < 1.0 && q.y < 1.0) open += w * step(0.99995, texture2D(uDepth, q).x);
          ws += w; w *= 0.94; q += step2;
        }
        vec2 r = (uSunUv.xy - vUv) * vec2(uRes.x / uRes.y, 1.0);
        sum += uSunColor * uFogTint * vec3(1.0, 0.95, 0.84) * pow(open / ws, 2.2) * exp(-dot(r, r) * 3.4) * 0.050 * uSunUv.z * (1.0 - tr * 0.45);
      }
      gl_FragColor = vec4(sum, tr);
    }`,{defines:{FOG_STEPS:16}});configure(e){this.marched=e.shafts&&e.fogSteps>0,this.mat.defines={FOG_STEPS:Math.max(1,e.fogSteps)},this.mat.needsUpdate=!0}resize(e,t){this.target.setSize(Math.max(1,e>>1),Math.max(1,t>>1))}update(e){this.camera.uCamPos.value.copy(e.position),this.camera.uCamMat.value.copy(e.matrixWorld);let t=this.sun.value.copy(e.position).addScaledVector(iy,1e3).project(e),n=h4.set(0,0,-1).transformDirection(e.matrixWorld).dot(iy),r=Math.max(Math.abs(t.x),Math.abs(t.y));t.set(t.x*.5+.5,t.y*.5+.5,n>0?Math.max(0,Math.min(1,(1.7-r)/.7)):0)}render(e){e(this.mat,this.target)}},h4=new H,g4={pars:p4,slots:{final:`if (uMirror + uDirect > 0.5 && uTFog > 0.5) {
      vec3 rd = -wView; float a = 1.0 - exp(-fogDepth(cameraPosition * vec3(1.0, uMirror > 0.5 ? -1.0 : 1.0, 1.0), rd, distance(cameraPosition, vWPos)));
      // Two looks at the sun along the way: haze in the shade of a cliff or tree stays dark.
      float open = 1.0;
      if (uTShadow > 0.5 && uMirror < 0.5) open = 0.5 * (sunTap(mix(cameraPosition, vWPos, 0.3), 0.0) + sunTap(mix(cameraPosition, vWPos, 0.72), 0.0));
      outgoingLight = mix(outgoingLight, uFogLight + fogSun(rd) * 0.75 * (0.18 + 0.82 * open), a);
    }`}};v2.pars+=p4,v2.final+=`if (uDirect > 0.5 && uTFog > 0.5) c = mix(c, fogColor(d), 1.0 - exp(-fogDepth(cameraPosition, d, 1500.0)));`,y2.pars+=p4,y2.body+=`
  if (uDirect > 0.5 && uTFog > 0.5) {
    vec3 rd = vWPos - cameraPosition; float l = length(rd); rd /= l;
    col = mix(col, fogColor(rd), 1.0 - exp(-fogDepth(cameraPosition, rd, l)));
  }`,e2.pars+=p4,e2.body+=`
  if (lit && uTFog > 0.5) {
    vec3 rd = vWPos - cameraPosition; float l = length(rd); rd /= l;
    float a = 1.0 - exp(-fogDepth(cameraPosition, rd, l));
    col = mix(col, uFogLight + fogSun(rd) * mix(0.3, 0.9, vLit), a);
  }`;var _4=class{levels=[b4()];src={value:null};px={value:new V};bright=y4({tSrc:this.src,uPx:this.px},`
    uniform sampler2D tSrc; uniform vec2 uPx;
    vec4 tap(vec2 o) {
      vec3 c = min(texture2D(tSrc, vUv + o * uPx).rgb, vec3(200.0));
      float l = max(c.r, max(c.g, c.b)), k = clamp(l - ${3.2.toFixed(1)}, 0.0, 2.0);
      c *= max(k * k * 0.25, l - ${4.2.toFixed(1)}) / max(l, 1e-3);
      return vec4(c, 1.0) / (1.0 + 0.03 * l);   // one hot pixel must not flicker
    }
    void main() {
      vec4 s = tap(vec2(-1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0)) + tap(vec2(0.0)) * 2.0;
      gl_FragColor = vec4(s.rgb / s.a, 1.0);
    }`);down=y4({tSrc:this.src,uPx:this.px},`
    uniform sampler2D tSrc; uniform vec2 uPx;
    vec3 t(float x, float y) { return texture2D(tSrc, vUv + vec2(x, y) * uPx).rgb; }
    void main() {
      vec3 c = t(0.0, 0.0) * 0.125 + (t(-1.0, -1.0) + t(1.0, -1.0) + t(-1.0, 1.0) + t(1.0, 1.0)) * 0.125
        + (t(-2.0, 0.0) + t(2.0, 0.0) + t(0.0, -2.0) + t(0.0, 2.0)) * 0.0625
        + (t(-2.0, -2.0) + t(2.0, -2.0) + t(-2.0, 2.0) + t(2.0, 2.0)) * 0.03125;
      gl_FragColor = vec4(c, 1.0);
    }`);up=y4({tSrc:this.src,uPx:this.px},`
    uniform sampler2D tSrc; uniform vec2 uPx;
    vec3 t(float x, float y) { return texture2D(tSrc, vUv + vec2(x, y) * uPx).rgb; }
    void main() {
      vec3 c = t(0.0, 0.0) * 4.0 + (t(-1.0, 0.0) + t(1.0, 0.0) + t(0.0, -1.0) + t(0.0, 1.0)) * 2.0
        + t(-1.0, -1.0) + t(1.0, -1.0) + t(-1.0, 1.0) + t(1.0, 1.0);
      gl_FragColor = vec4(c / 16.0 * 0.8, 1.0);
    }`,{blending:2,transparent:!0});get texture(){return this.levels[0].texture}shift=1;configure(e,t){this.shift=t?2:1,this.levels.forEach(e=>e.dispose()),this.levels=Array.from({length:e},()=>b4())}resize(e,t){this.levels.forEach((n,r)=>n.setSize(Math.max(1,e>>r+this.shift),Math.max(1,t>>r+this.shift)))}render(e,t,n,r){this.src.value=t,this.px.value.set(this.shift/n,this.shift/r),e(this.bright,this.levels[0]);for(let t=1;t<this.levels.length;t++)this.from(t-1),e(this.down,this.levels[t]);for(let t=this.levels.length-1;t>0;t--)this.from(t),e(this.up,this.levels[t-1])}from(e){let t=this.levels[e];this.src.value=t.texture,this.px.value.set(1/t.width,1/t.height)}},v4=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 1.0, 1.0); }`,y4=(e,t,n={})=>new td({uniforms:{...ly(),...e},vertexShader:v4,fragmentShader:`${cy}
varying vec2 vUv;
${t}`,depthTest:!1,depthWrite:!1,...n}),b4=(e=1,t=1)=>new En(e,t,{type:g,format:w,minFilter:o,magFilter:o,depthBuffer:!1}),x4=class{renderer;sceneRT;comp=b4();quad=new S2;preset;w=1;h=1;gtao=new E2;fog=new m4;bloom=new _4;composite=y4({tScene:{value:null},tAo:{value:this.gtao.target.texture},uAoOn:{value:0},tFog:{value:this.fog.target.texture},uFogOn:{value:0},...T2(),...this.fog.camera},`
    ${C2} ${p4}
    uniform sampler2D tScene, tAo, tFog; uniform float uAoOn, uFogOn; uniform vec3 uCamPos; uniform mat4 uCamMat;
    void main() {
      vec3 col = texture2D(tScene, vUv).rgb;
      
  if (uAoOn > 0.5) {
    float ao = texture2D(tAo, vUv).r;
    float lit = smoothstep(0.5, 2.2, dot(col, vec3(0.3, 0.55, 0.15)));
    vec3 bounce = clamp(col / (max(max(col.r, col.g), col.b) + 1e-3), 0.0, 1.0);
    vec3 occ = ao / (1.0 - (1.0 - ao) * bounce * 0.35);
    col *= mix(occ, vec3(1.0), lit * 0.55);
  }
      
  if (uFogOn > 1.5) {
    // Joint bilateral upsample: pick the half-res neighbours that lie at this pixel's depth.
    vec2 hr = uRes * 0.5, b = vUv * hr - 0.5, i = floor(b), f = b - i;
    float z = viewZ(vUv), ws = 1e-4; vec4 fog = vec4(0.0);
    for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++) {
      vec2 o = vec2(x, y), uv = (i + o + 0.5) / hr;
      float w = mix(1.0 - f.x, f.x, o.x) * mix(1.0 - f.y, f.y, o.y) + 0.02;
      w *= 1.0 / (0.02 + abs(-scenePos(uv).z - z) / z);
      fog += texture2D(tFog, uv) * w; ws += w;
    }
    fog /= ws;
    col = col * fog.a + fog.rgb;
  } else if (uFogOn > 0.5) {
    vec3 v = scenePos(vUv), rd = mat3(uCamMat) * normalize(v);
    float a = 1.0 - exp(-fogDepth(uCamPos, rd, -v.z > uFar * 0.98 ? 1500.0 : length(v)));
    col = mix(col, fogColor(rd), a);
  }
      gl_FragColor = vec4(col, 1.0);
    }`);output=y4({tHdr:{value:null},tBloom:{value:null},uRes:Q.uRes,uFxaa:{value:0},uSharp:{value:0}},`
    uniform sampler2D tHdr, tBloom; uniform vec2 uRes; uniform float uFxaa, uSharp;
    
  vec3 aces(vec3 c) {
    const mat3 toAces = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
    const mat3 fromAces = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
    c = toAces * (c * uExposure);
    c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.4329510) + 0.238081);
    return clamp(fromAces * c, 0.0, 1.0);
  }
  vec3 toSRGB(vec3 c) { c = clamp(c, 0.0, 1.0); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
  float dither(vec2 p) { return (fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0; }

    vec3 tap(vec2 o) { return min(texture2D(tHdr, vUv + o / uRes).rgb, vec3(8.0)); }
    float luma(vec3 c) { float l = dot(c, vec3(0.3, 0.59, 0.11)); return sqrt(l / (1.0 + l)); }
    // FXAA for presets without multisampling: blur along the edge, judged on roughly display-like brightness.
    vec3 fxaa(vec3 c) {
      float nw = luma(tap(vec2(-1.0, 1.0))), ne = luma(tap(vec2(1.0))), sw = luma(tap(vec2(-1.0))), se = luma(tap(vec2(1.0, -1.0))), m = luma(min(c, vec3(8.0)));
      float lo = min(m, min(min(nw, ne), min(sw, se))), hi = max(m, max(max(nw, ne), max(sw, se)));
      if (hi - lo < max(0.03, hi * 0.11)) return c;
      vec2 d = vec2(sw + se - nw - ne, nw + sw - ne - se);
      d = clamp(d / (min(abs(d.x), abs(d.y)) + max((nw + ne + sw + se) * 0.03, 0.008)), -8.0, 8.0);
      vec3 a = 0.5 * (tap(d * (1.0 / 3.0 - 0.5)) + tap(d * (2.0 / 3.0 - 0.5))), b = a * 0.5 + 0.25 * (tap(d * -0.5) + tap(d * 0.5));
      float l = luma(b);
      return l < lo || l > hi ? a : b;
    }
    vec3 fold(vec3 c) { return c / (1.0 + max(c.r, max(c.g, c.b))); }
    // Scaled up to a denser screen: sharpen against the four neighbours, but never past their range, so nothing rings.
    vec3 sharpen(vec3 c) {
      vec3 m = fold(c), n = fold(tap(vec2(0.0, 1.0))), s = fold(tap(vec2(0.0, -1.0))), e = fold(tap(vec2(1.0, 0.0))), w = fold(tap(vec2(-1.0, 0.0)));
      vec3 lo = min(m, min(min(n, s), min(e, w))), hi = max(m, max(max(n, s), max(e, w)));
      m = clamp(m + (m - (n + s + e + w) * 0.25) * uSharp, lo, hi);
      return m / max(1.0 - max(m.r, max(m.g, m.b)), 0.02);
    }
    void main() {
      vec3 col = texture2D(tHdr, vUv).rgb;
      if (uFxaa > 0.5) col = fxaa(col);
      else if (uSharp > 0.0 && max(col.r, max(col.g, col.b)) < 6.0) col = sharpen(col);
      if (uTBloom > 0.5) col += texture2D(tBloom, vUv).rgb * 0.13;
      if (uTAces > 0.5) col = aces(col);
      gl_FragColor = vec4(toSRGB(col) + dither(gl_FragCoord.xy), 1.0);
    }`);shadows;planar;constructor(e){this.renderer=e}attach(e,t){this.shadows=e,this.planar=t}configure(e){this.preset=e,this.sceneRT?.depthTexture?.dispose(),this.sceneRT?.dispose();let t=null;e.lite||(t=new cc(1,1,m),t.minFilter=t.magFilter=_c),this.sceneRT=new En(1,1,{...e.lite?this.compact():{type:g,format:w},samples:e.msaa,...t?{depthTexture:t}:{depthBuffer:!0}}),Q.uDirect.value=+e.lite,this.output.uniforms.uFxaa.value=+(e.msaa===0),this.output.uniforms.uSharp.value=e.lite&&e.msaa?.9:0,this.gtao.configure(e),this.fog.configure(e),this.bloom.configure(e.bloomLevels,e.lite),this.planar.configure(e.reflection),this.resize(this.w,this.h)}compact(){return this.renderer.extensions.has(`EXT_color_buffer_float`)?{type:x,format:C}:{type:g,format:w}}resize(e,t){this.w=Math.max(1,Math.round(e)),this.h=Math.max(1,Math.round(t)),this.sceneRT.setSize(this.w,this.h);let[n,r]=this.preset.lite?[2,2]:[this.w,this.h];this.comp.setSize(n,r),this.gtao.resize(n,r),this.fog.resize(n,r),this.bloom.resize(this.w,this.h),this.planar.resize(this.w,this.h),Q.uRes.value.set(this.w,this.h)}render(e,t,n){let r=this.renderer;if(!n){this.draw(e,t);return}let i=Math.round(n.at*r.domElement.width);r.setScissorTest(!1),this.draw(e,n.to,[0,i]),this.draw(e,n.from,[i,r.domElement.width]),r.setScissorTest(!1)}effective(e){let t={...e};for(let e of this.preset.off)t[e]=!1;return t}draw(e,t,n){let r=this.renderer,i=this.effective(t);(function(e){Q.uTNoise.value=+e.noise,Q.uTNormal.value=+e.normal,Q.uTRough.value=+e.rough,Q.uTShadow.value=+e.shadow,Q.uTSss.value=+e.sss,Q.uTPlanar.value=+e.planar,Q.uTRim.value=+e.rim,Q.uTFog.value=+e.fog,Q.uTBloom.value=+e.bloom,Q.uTAces.value=+e.aces})(i),this.shadows.enable(i.shadow),i.planar&&this.planar.visible(e.camera)&&(this.planar.render(r,e.scene,e.camera),this.shadows.reuse()),function(e){let t=Math.tan(e.fov*Math.PI/360);w2.value.set(t*e.aspect,t),Q.uNear.value=e.near,Q.uFar.value=e.far}(e.camera),Q.uDepth.value=null,r.setRenderTarget(this.sceneRT),r.clear(),this.preset.lite?(e.scene.add(e.fx),r.render(e.scene,e.camera),e.scene.remove(e.fx)):(r.render(e.scene,e.camera),this.compose(e,i));let a=this.preset.lite?this.sceneRT.texture:this.comp.texture;if(i.bloom&&this.bloom.render(this.pass,a,this.w,this.h),this.output.uniforms.tBloom.value=this.bloom.texture,this.output.uniforms.tHdr.value=a,n){let e=r.getPixelRatio(),t=r.domElement.height;r.setRenderTarget(null),r.setScissorTest(!0),r.setScissor(n[0]/e,0,(n[1]-n[0])/e,t/e)}this.pass(this.output,null),n&&r.setScissorTest(!1)}compose(e,t){let n=this.renderer;Q.uDepth.value=this.sceneRT.depthTexture,t.ao&&this.gtao.render(this.pass),this.composite.uniforms.uAoOn.value=+t.ao,this.fog.update(e.camera),t.fog&&this.fog.marched&&this.fog.render(this.pass),this.composite.uniforms.uFogOn.value=t.fog?this.fog.marched?2:1:0,this.composite.uniforms.tScene.value=this.sceneRT.texture,this.pass(this.composite,this.comp),n.setRenderTarget(this.comp),n.render(e.fx,e.camera)}pass=(e,t)=>{this.renderer.setRenderTarget(t),this.quad.material=e,this.quad.render(this.renderer)}},S4=`
uint hashu(uvec3 v) { v = v * 1664525u + 1013904223u; v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y; v ^= v >> 16u; v.x += v.y * v.z; v.y += v.z * v.x; return v.x ^ (v.y >> 3u); }
float h1(vec2 c, float per, float seed) { vec2 w = mod(c, per); return float(hashu(uvec3(w, seed)) & 0xffffffu) / 16777215.0; }
vec2 h2(vec2 c, float per, float seed) { return vec2(h1(c, per, seed), h1(c, per, seed + 57.0)); }
float gnoise(vec2 uv, float per, float seed) {
  vec2 p = uv * per, i = floor(p), f = p - i, u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  #define GR(o) dot(normalize(h2(i + o, per, seed) * 2.0 - 1.0 + 1e-4), f - o)
  return mix(mix(GR(vec2(0, 0)), GR(vec2(1, 0)), u.x), mix(GR(vec2(0, 1)), GR(vec2(1, 1)), u.x), u.y) * 1.5;
}
float fbm(vec2 uv, float per, int oct, float seed) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < oct; i++) { s += a * gnoise(uv, per, seed + float(i) * 13.0); per *= 2.0; a *= 0.5; }
  return s;
}
float ridged(vec2 uv, float per, int oct, float seed) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < oct; i++) { float n = 1.0 - abs(gnoise(uv, per, seed + float(i) * 13.0)); s += a * n * n; per *= 2.0; a *= 0.5; }
  return s;
}
/** x: distance to the nearest cell border, y: random value of the cell. */
vec2 cells(vec2 uv, float per, float seed) {
  vec2 p = uv * per, i = floor(p), f = p - i, mr = vec2(0.0), mg = vec2(0.0); float md = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y), r = g + 0.1 + 0.8 * h2(i + g, per, seed) - f; float d = dot(r, r);
    if (d < md) { md = d; mr = r; mg = g; }
  }
  float e = 8.0;
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) {
    vec2 g = mg + vec2(x, y), r = g + 0.1 + 0.8 * h2(i + g, per, seed) - f;
    if (dot(mr - r, mr - r) > 1e-5) e = min(e, dot(0.5 * (mr + r), normalize(r - mr)));
  }
  return vec2(e, h1(i + mg, per, seed + 99.0));
}
`;function C4(e,t,n,r=t,i={}){let a=new En(t,r,{type:l,format:w,depthBuffer:!1,generateMipmaps:!0,minFilter:c,magFilter:o,wrapS:tr,wrapT:tr,anisotropy:matchMedia(`(pointer: coarse)`).matches?4:8}),s=y4(i,`${S4}
${n}
void main() { gl_FragColor = bake(vUv); }`),u=new S2(s);return e.setRenderTarget(a),u.render(e),e.setRenderTarget(null),s.dispose(),u.dispose(),a.texture.addEventListener(`dispose`,()=>a.dispose()),a.texture}var w4={value:null},T4=`
  vec3 strataAt(float y) {
    float broad = texture2D(uNoise, vec2(0.13, y * 0.0105)).r, thin = texture2D(uNoise, vec2(0.71, y * 0.045)).a, line = texture2D(uNoise, vec2(0.37, y * 0.13)).r;
    #if BIOME == 1
      const vec3 A = vec3(0.17, 0.18, 0.205), B = vec3(0.29, 0.30, 0.32), C = vec3(0.40, 0.40, 0.41), D = vec3(0.095, 0.105, 0.125);
    #elif BIOME == 2
      const vec3 A = vec3(0.14, 0.13, 0.09), B = vec3(0.25, 0.23, 0.155), C = vec3(0.33, 0.31, 0.22), D = vec3(0.07, 0.075, 0.05);
    #else
      const vec3 A = vec3(0.33, 0.092, 0.048), B = vec3(0.60, 0.225, 0.095), C = vec3(0.72, 0.42, 0.235), D = vec3(0.205, 0.070, 0.055);
    #endif
    vec3 c = mix(A, B, smoothstep(0.38, 0.62, broad));
    c = mix(c, C, smoothstep(0.58, 0.68, thin) * 0.8);
    c = mix(c, D, smoothstep(0.42, 0.33, thin) * 0.75);
    return c * (0.72 + 0.56 * line);
  }`,E4={value:null},e3={uniforms:{uNoise:w4,uStrata:E4},pars:`
    uniform sampler2D uNoise, uRockMap;
    #ifdef LITE
      vec3 gDx, gDy; // screen derivatives of sPos, taken once outside any branch
      // Drop the weak projections and skip their lookups: most pixels then read one texel instead of three.
      vec3 triSharp(vec3 w) { w = max(w / (w.x + w.y + w.z) - 0.2, 0.0); return w / (w.x + w.y + w.z); }
      vec4 triplanar(sampler2D t, vec3 p, vec3 w, float k) {
        vec3 dx = gDx * k, dy = gDy * k; vec4 c = vec4(0.0);
        if (w.x > 0.0) c += textureGrad(t, p.zy, dx.zy, dy.zy) * w.x;
        if (w.y > 0.0) c += textureGrad(t, p.xz, dx.xz, dy.xz) * w.y;
        if (w.z > 0.0) c += textureGrad(t, p.xy, dx.xy, dy.xy) * w.z;
        return c;
      }
    #else
      vec3 triSharp(vec3 w) { return w / (w.x + w.y + w.z); }
      vec4 triplanar(sampler2D t, vec3 p, vec3 w, float k) { return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }
    #endif
    vec3 triWeights(vec3 n) { return triSharp(pow(abs(n), vec3(5.0))); }
    /** Sedimentary layers by height, slightly folded. */
    #ifdef LITE
      uniform sampler2D uStrata;
      vec3 strata(vec3 p, float warp) { return texture2D(uStrata, vec2((p.y + warp * 3.2 + 0.012 * p.x + 20.0) / 256.0, 0.5)).rgb; }
    #else
      ${T4}
      vec3 strata(vec3 p, float warp) { return strataAt(p.y + warp * 3.2 + 0.012 * p.x); }
    #endif`,slots:{albedo:{ground:`
        if (uTNoise > 0.5) {
          
  #if BIOME != 0
    vec2 q = vWPos.xz;
    vec4 a = texture2D(uNoise, q * 0.0043), b = texture2D(uNoise, q * 0.037 + 0.3), c = texture2D(uNoise, q * 0.31);
    float lat = abs(vTrack.x);
  #endif
  #if BIOME == 1
    // Old asphalt under drifting snow: bare where wheels run, buried at the edges.
    vec3 white = mix(vec3(0.60, 0.68, 0.80), vec3(0.90, 0.93, 0.97), smoothstep(0.3, 0.7, a.r * 0.5 + b.r * 0.5));
    white *= 0.93 + 0.14 * c.g;
    float lane = min(abs(abs(vTrack.y + (a.a - 0.5) * 4.0) - 0.95), abs(abs(vTrack.y - 3.0 + (a.r - 0.5) * 5.0) - 0.95));
    float bare = smoothstep(0.9, 0.2, lane) * 0.75 + smoothstep(0.50, 0.66, b.a) * 0.55;
    bare *= smoothstep(6.6, 4.4, lat + (b.r - 0.5) * 4.0);
    bare = smoothstep(0.30, 0.62, bare + (c.r - 0.5) * 0.35);
    vec3 tar = vec3(0.085, 0.092, 0.105) * (0.7 + 0.6 * c.g);
    // Grey slush between the two.
    base = mix(white, vec3(0.36, 0.40, 0.46), smoothstep(6.8, 4.6, lat + (b.r - 0.5) * 3.0) * 0.55);
    base = mix(base, tar, bare);
    rutMask = bare; wetness = bare * 0.5;
  #elif BIOME == 2
    float road = smoothstep(7.6, 4.8, lat + (b.r - 0.5) * 5.0);
    vec3 moss = mix(vec3(0.055, 0.105, 0.022), vec3(0.15, 0.215, 0.05), smoothstep(0.3, 0.7, b.r * 0.6 + c.r * 0.4));
    moss = mix(moss, vec3(0.13, 0.085, 0.04), smoothstep(0.55, 0.7, b.a) * 0.6); // fallen leaves
    vec3 dirt2 = mix(vec3(0.115, 0.066, 0.034), vec3(0.235, 0.140, 0.075), b.a * 0.6 + c.r * 0.4);
    float w = vTrack.y + (a.a - 0.5) * 5.0, ruts = smoothstep(0.42, 0.18, abs(abs(w) - 0.98)) * smoothstep(0.30, 0.50, b.a + 0.1);
    base = mix(moss, dirt2, road) * (0.72 + 0.56 * c.g);
    // A strip of grass survives between the wheels.
    base = mix(base, moss * 1.1, smoothstep(0.55, 0.2, abs(w)) * smoothstep(0.50, 0.62, b.r) * 0.8);
    base *= 1.0 - ruts * road * 0.42;
    rutMask = ruts * road;
    // Rain stands in the ruts and hollows.
    float puddle = road * smoothstep(0.53, 0.60, b.r * 0.55 + a.r * 0.25 + c.a * 0.10 + rutMask * 0.16);
    wetness = max(smoothstep(0.55, 0.06, vWPos.y + (b.r - 0.5) * 0.4), puddle);
    base = mix(base, base * vec3(0.42, 0.38, 0.34), wetness);
  #elif BIOME == 3
    float px = max(fwidth(vTrack.x), 0.02);
    // Mown grass in bands, gravel outside the bends, asphalt with a dark racing line.
    float band = step(0.5, fract(vTrack.z / 28.0));
    vec3 grass = mix(vec3(0.075, 0.150, 0.030), vec3(0.120, 0.205, 0.048), band * 0.5 + b.r * 0.5) * (0.75 + 0.5 * c.g);
    grass = mix(grass, vec3(0.20, 0.20, 0.075), smoothstep(0.58, 0.74, a.a) * 0.4);
    float outer = -vTrack.x * sign(vTrack.w), trap = step(0.0060, abs(vTrack.w)) * smoothstep(13.0, 14.0, outer + (b.r - 0.5) * 3.0) * smoothstep(27.0, 25.0, outer + (b.a - 0.5) * 3.0);
    vec3 land = mix(grass, vec3(0.50, 0.41, 0.28) * (0.7 + 0.6 * c.g), trap);
    vec3 tar = mix(vec3(0.078, 0.080, 0.086), vec3(0.120, 0.120, 0.122), a.r * 0.6 + b.r * 0.4) * (0.74 + 0.52 * c.g);
    tar *= 1.0 - 0.34 * smoothstep(3.2, 0.4, abs(vTrack.y));
    tar *= 1.0 - 0.30 * smoothstep(0.62, 0.70, b.b); // sealed cracks
    float kerb = step(0.0035, abs(vTrack.w)), stripe = step(0.5, fract(vTrack.z * 0.25));
    vec3 edge = mix(tar, mix(vec3(0.62, 0.045, 0.035), vec3(0.80), stripe) * (0.8 + 0.4 * c.g), kerb);
    base = mix(land, edge, smoothstep(8.9 + px, 8.9 - px, lat) * max(kerb, smoothstep(8.3, 8.1, lat)));
    base = mix(base, tar, smoothstep(7.5 + px, 7.5 - px, lat));
    float line = smoothstep(7.08 - px, 7.08 + px, lat) * smoothstep(7.42 + px, 7.42 - px, lat);
    // Start line and grid boxes.
    float s = vTrack.z > uLap * 0.5 ? vTrack.z - uLap : vTrack.z;
    float grid = step(abs(s), 1.0) * step(0.5, fract((vTrack.x + floor(s + 1.0) * 0.6) / 1.2));
    line = max(line, step(lat, 7.4) * grid);
    float slot = floor((-s - 5.6) / 7.5), into = fract((-s - 5.6) / 7.5) * 7.5, side = mod(slot, 2.0) < 0.5 ? -3.4 : 3.4;
    if (slot >= 0.0 && slot < 8.0) line = max(line, step(into, 0.22) * step(abs(vTrack.x - side), 1.4));
    base = mix(base, vec3(0.74) * (0.8 + 0.4 * c.g), line * (0.72 + 0.28 * b.r));
    float onRoad = step(lat, 8.9);
    rutMask = onRoad;
  #endif
          #if BIOME == 0
          vec2 q = vWPos.xz;
          vec4 a = texture2D(uNoise, q * 0.0043), b = texture2D(uNoise, q * 0.037 + 0.3), c = texture2D(uNoise, q * 0.31);
          float lat = abs(vTrack.x), road = smoothstep(10.5, 6.5, lat + (b.r - 0.5) * 7.0);
          base = mix(vec3(0.47, 0.205, 0.095), vec3(0.73, 0.40, 0.21), smoothstep(0.3, 0.7, a.r * 0.6 + b.r * 0.4));
          // Wind-blown dunes: pale crests, dark lee sides, only on untouched sand.
          float dune = sin((q.x * 0.8 + q.y * 0.45) * 0.9 + (b.a - 0.5) * 13.0 + a.a * 20.0);
          base *= 1.0 + 0.13 * dune * (1.0 - road) * smoothstep(120.0, 20.0, viewDist);
          // Packed, lighter road with dirt patches.
          base = mix(base, mix(vec3(0.53, 0.285, 0.155), vec3(0.70, 0.43, 0.255), b.a), road * 0.8);
          base *= 0.80 + 0.40 * c.g;
          base = mix(base, base * vec3(0.62, 0.52, 0.48), smoothstep(0.60, 0.74, b.b) * 0.55);
          // Tyre tracks along the racing line.
          #ifdef LITE
            float w = vTrack.y + (a.a - 0.5) * 9.0, ruts = smoothstep(0.30, 0.16, abs(abs(w + 0.6) - 0.95)) * smoothstep(0.34, 0.55, b.a);
          #else
          float w = vTrack.y + (texture2D(uNoise, q * 0.011).r - 0.5) * 7.0, ruts = 0.0;
          for (int i = 0; i < 3; i++) {
            float o = float(i) * 2.3 - 2.6, d = abs(abs(w - o + float(i) * (a.a - 0.5) * 6.0) - 0.95);
            ruts = max(ruts, smoothstep(0.30, 0.16, d) * smoothstep(0.30, 0.52, texture2D(uNoise, q * 0.05 + float(i) * 0.37).a));
          }
          #endif
          base *= 1.0 - ruts * 0.38 * (0.75 + 0.5 * c.r);
          rutMask = ruts;
          // Damp margin around the water.
          wetness = smoothstep(0.42, 0.06, vWPos.y + (b.r - 0.5) * 0.3);
          base = mix(base, base * vec3(0.40, 0.34, 0.32), wetness);
          #endif
          // Grain underfoot, only where the eye can resolve it.
          float close = smoothstep(26.0, 5.0, viewDist);
          base *= 1.0 + close * (texture2D(uNoise, vWPos.xz * 1.35).g - 0.5) * 0.75;
        }`,rock:`
        if (uTNoise > 0.5) {
          #ifdef LITE
            // Mapped along the face: five plain lookups in all.
            vec3 w = vec3(0.0, abs(sNor.y), 0.0);
            vec4 a = texture2D(uNoise, vFace * 0.016), b = vec4(a.a, texture2D(uRockMap, vFace * 0.085).a, a.b, a.r);
            broad = a.a;
            float streak = texture2D(uNoise, vFace * vec2(0.055, 0.0045)).b;
          #else
            vec3 w = triWeights(sNor);
            vec4 a = triplanar(uNoise, sPos * 0.016, w, 0.016), b = triplanar(uNoise, sPos * 0.13, w, 0.13);
            float streak = texture2D(uNoise, vec2((sPos.x + sPos.z) * 0.047, sPos.y * 0.0045)).b;
          #endif
          base = strata(sPos, a.r - 0.5 + (b.r - 0.5) * 0.18);
          // Thin layers shimmer in the distance; let them melt into the average there.
          #if BIOME == 1
            base = mix(base, vec3(0.24, 0.25, 0.28), smoothstep(200.0, 520.0, viewDist) * 0.85);
          #endif
          base *= 0.72 + 0.56 * b.g;
          // Desert varnish: dark streaks running down the faces.
          base = mix(base, base * vec3(0.42, 0.36, 0.38), smoothstep(0.58, 0.78, streak) * (1.0 - w.y) * 0.75);
          // Sand settles on ledges and tops.
          #if BIOME == 1
            float top = smoothstep(0.28, 0.50, sNor.y + (b.a - 0.5) * 0.45);
            base = mix(base, vec3(0.80, 0.86, 0.95) * (0.88 + 0.24 * b.g), top);
          #elif BIOME == 2
            float top = smoothstep(0.10, 0.60, sNor.y + (b.a - 0.5) * 0.9 + (a.a - 0.5) * 0.8);
            base = mix(base, vec3(0.085, 0.155, 0.030) * (0.6 + 0.8 * b.g), top * 0.92);
          #else
            float top = smoothstep(0.55, 0.85, sNor.y + (b.a - 0.5) * 0.5);
            base = mix(base, vec3(0.60, 0.31, 0.155) * (0.75 + 0.5 * b.g), top * 0.8);
          #endif
          sandTop = top;
        }`,car:`
        if (uTNoise > 0.5) {
          vec3 w = triWeights(sNor);
          vec4 a = triplanar(uNoise, sPos * 0.23 + 0.17, w, 0.23), b = triplanar(uNoise, sPos * 1.15, w, 1.15);
          float eat = a.r * 0.62 + b.a * 0.38 + (0.35 - sPos.y * 0.10) * 0.35, need = 1.02 - rust * 0.60;
          rustMask = rust > 0.01 ? smoothstep(need - 0.015, need + 0.03, eat) : 0.0;
          // A chipped rim of bare primer around each rust patch.
          float rim = rust > 0.01 ? smoothstep(need - 0.05, need - 0.02, eat) * (1.0 - rustMask) : 0.0;
          vec3 oxide = mix(vec3(0.115, 0.036, 0.018), vec3(0.43, 0.145, 0.04), smoothstep(0.3, 0.7, b.r * 0.6 + b.g * 0.4));
          base *= 0.82 + 0.36 * b.g;
          base = mix(base, vec3(0.42, 0.36, 0.30), rim * 0.55);
          base = mix(base, oxide, rustMask);
          // Road dust, heavier low down and on top surfaces.
          dirt = clamp(smoothstep(1.35, 0.15, sPos.y) * 0.62 + sNor.y * 0.24, 0.0, 1.0) * smoothstep(0.32, 0.68, b.a * 0.55 + a.a * 0.45) * (glow > 0.0 ? 0.25 : 1.0) * (rough > 0.9 ? 0.55 : 1.0);
          base = mix(base, mix(uDust[0], uDust[1], 0.3), dirt * 0.72);
        }`,leaf:`
        if (uTNoise > 0.5) {
          // Mapped on the two sides a crown shows, whichever the surface faces more: no stretched streaks.
          vec3 an = abs(sNor);
          vec2 lq = an.y > max(an.x, an.z) ? vWPos.xz : an.x > an.z ? vWPos.zy : vWPos.xy;
          vec4 n = texture2D(uNoise, lq * 0.21), f = texture2D(uNoise, lq * 0.62 + 0.4);
          if (vMat.x > 0.0) {
            // Clumps of leaves: dark gaps between lit tufts, and single leaves within them.
            base *= (0.55 + 0.9 * n.r) * mix(0.46, 1.32, smoothstep(0.36, 0.70, f.b)) * (0.62 + 0.76 * f.g);
          } else base *= 0.55 + 0.9 * n.r;
          #if BIOME == 1
            base = mix(base, vec3(0.80, 0.86, 0.94), smoothstep(0.20, 0.42, sNor.y + (f.a - 0.5) * 0.95 + (n.a - 0.5) * 0.4) * step(0.01, vMat.x) * 0.92);
          #endif
        }`,flag:`
        if (uTNoise > 0.5) {
          vec4 a = texture2D(uNoise, vCloth * 0.35), b = texture2D(uNoise, vCloth * vec2(2.2, 1.4));
          base = mix(uFlag * 0.88, uFlag * 0.62 + 0.012, a.r);
          base *= 0.75 + 0.5 * b.g;
          base = mix(base, base * 0.35 + uDust[0] * 0.28, smoothstep(0.55, 0.75, a.a + 0.25 * vCloth.x) * 0.55);
        }`}}};v2.uniforms.uNoise=w4,v2.pars+=`uniform sampler2D uNoise;`,v2.clouds+=`
  // High, streaky cloud lit from below by the sun.
  if (d.y > 0.01) {
    vec2 q = d.xz / (d.y + 0.16);
    float n = texture2D(uNoise, q * vec2(0.055, 0.12) + uTime * 0.0004).r * 0.65 + texture2D(uNoise, q * vec2(0.19, 0.33)).a * 0.35;
    float k = smoothstep(0.50, 0.74, n) * smoothstep(0.02, 0.22, d.y);
    c = mix(c, mix(uLow * 0.8 + 0.05, uGlow * 1.4 + 0.25, pow(max(s, 0.0), 5.0)), k * uCloud);
  }`,e2.uniforms.uNoise=w4,e2.pars+=`uniform sampler2D uNoise;`,e2.body+=`
  if (uTNoise > 0.5 && !fire && !spark && !mud && !glitter) {
    // Billowing puffs: noise eats the disc from the edge inwards as it ages.
    float n = texture2D(uNoise, vUv * 0.13 + vSeed * 7.0 + vAge * 0.03).r * 0.65 + texture2D(uNoise, vUv * 0.33 + vSeed * 3.0).a * 0.35;
    float body = smoothstep(1.0, 0.1, d + (0.5 - n) * 1.5) * smoothstep(1.0, 0.65, d);
    alpha = body * (1.0 - vAge) * smoothstep(0.0, 0.08, vAge) * (spray ? 0.55 : smoke ? 0.3 : 0.44);
    if (!spray && !smoke) col = mix(uDust[0], uDust[1], n);
  }`;var t3={value:null},n3={value:null},r3={value:null},i3={uniforms:{uRockMap:t3,uGroundMap:n3,uMetalMap:r3},pars:`
    uniform sampler2D uGroundMap, uMetalMap;
    vec3 triW(vec3 n) { return triSharp(pow(abs(n), vec3(4.0))); }
    /** Slopes from three projections, back in the space of p. The fourth value is the map's blue channel. */
    vec4 triSlope(sampler2D t, vec3 p, vec3 w, float k) {
      vec3 a = vec3(0.5), b = a, c = a;
      #ifdef LITE
        vec3 dx = gDx * k, dy = gDy * k;
        if (w.x > 0.0) a = textureGrad(t, p.zy, dx.zy, dy.zy).rgb;
        if (w.y > 0.0) b = textureGrad(t, p.xz, dx.xz, dy.xz).rgb;
        if (w.z > 0.0) c = textureGrad(t, p.xy, dx.xy, dy.xy).rgb;
      #else
        a = texture2D(t, p.zy).rgb; b = texture2D(t, p.xz).rgb; c = texture2D(t, p.xy).rgb;
      #endif
      float blue = a.b * w.x + b.b * w.y + c.b * w.z;
      a = a * 2.0 - 1.0; b = b * 2.0 - 1.0; c = c * 2.0 - 1.0;
      return vec4(vec3(0.0, a.y, a.x) * w.x + vec3(b.x, 0.0, b.y) * w.y + vec3(c.x, c.y, 0.0) * w.z, blue);
    }`,slots:{normal:{ground:`
        if (uTNormal > 0.5) {
          
  #if BIOME != 0
    vec2 q = vWPos.xz;
    vec4 g = texture2D(uGroundMap, q * 0.21) * 2.0 - 1.0;
    float lat = abs(vTrack.x);
    #if BIOME == 1
      vec2 s = mix(g.zw * 0.34, g.xy * 0.10, rutMask);
      cavity = 1.0;
    #elif BIOME == 2
      // Trampled earth: ripples crossed at two scales, deeper beside the wheel tracks.
      vec2 r = (texture2D(uGroundMap, q.yx * 0.47 + 0.2).ba * 2.0 - 1.0).yx;
      vec2 s = (r * 0.75 + g.zw * 0.45) * (1.0 - 0.85 * wetness);
      cavity = 1.0 - 0.25 * smoothstep(0.3, 0.9, length(r));
      base *= cavity; diffuseColor.rgb = base;
    #else
      vec2 s = (texture2D(uGroundMap, q.yx * 0.6).ba * 2.0 - 1.0) * mix(0.6, 0.06, rutMask);
      cavity = 1.0;
    #endif
    bent = normalize(sNor + vec3(s.x, 0.0, s.y));
  #endif
          #if BIOME == 0
          vec2 q = vWPos.xz;
          vec4 g = texture2D(uGroundMap, q * 0.21) * 2.0 - 1.0;
          #ifdef LITE
            vec4 f = g.yxwz;
          #else
            vec4 f = texture2D(uGroundMap, q.yx * 0.055) * 2.0 - 1.0;
          #endif
          float lat = abs(vTrack.x);
          // Mud plates near water and in patches along the road, wind ripples on open sand.
          float plate = smoothstep(1.7, 0.35, vWPos.y) * 0.9;
          plate = max(plate, smoothstep(0.1, 0.5, sin(q.x * 0.043) + sin(q.y * 0.051 + q.x * 0.02)) * smoothstep(13.0, 8.0, lat));
          vec2 s = g.xy * plate * 0.95 + g.zw * mix(0.62, 0.22, plate) * (lat < 9.0 ? 0.6 : 1.0) + f.zw * 0.42 * smoothstep(7.0, 11.0, lat) + f.xy * 0.25 * plate;
          bent = normalize(sNor + vec3(s.x, 0.0, s.y) * smoothstep(0.03, 0.12, vWPos.y));
          float gap = plate * smoothstep(0.25, 0.75, length(g.xy)) * smoothstep(90.0, 25.0, viewDist);
          base *= 1.0 - 0.45 * gap; diffuseColor.rgb = base; cavity = 1.0 - gap * 0.6;
          #endif
        }`,rock:`
        if (uTNormal > 0.5) {
          float soft = 1.0 - 0.65 * sandTop;
          #ifdef LITE
            soft *= mix(0.35, 1.0, smoothstep(0.36, 0.62, broad));
            vec4 big = texture2D(uRockMap, vFace * 0.085);
            vec2 e = (big.rg * 2.0 - 1.0) * 0.85;
            if (viewDist < 40.0) e += (texture2D(uRockMap, vFace * 0.41 + 0.37).rg * 2.0 - 1.0) * 0.5;
            vec3 T = normalize(vec3(sNor.z, 1e-3, -sNor.x)), B = cross(sNor, T);
            bent = normalize(sNor + (T * e.x + B * e.y) * soft);
            float high = big.b;
          #else
            vec3 w = triW(sNor);
            soft *= mix(0.35, 1.0, smoothstep(0.36, 0.62, triplanar(uNoise, sPos * 0.021 + 0.4, w, 0.021).a));
            vec4 big = triSlope(uRockMap, sPos * 0.085, w, 0.085);
            bent = normalize(sNor + (big.xyz * 0.85 + triSlope(uRockMap, sPos * 0.41 + 0.37, w, 0.41).xyz * 0.5) * soft);
            float high = big.w;
          #endif
          cavity = mix(0.55, 1.05, smoothstep(0.18, 0.55, high));
          base *= mix(1.0, cavity, soft); diffuseColor.rgb = base;
        }`,car:`
        if (uTNormal > 0.5) {
          vec3 w = triW(sNor);
          float sheet = rough > 0.9 ? 0.0 : metal > 0.9 ? 0.16 : 0.5;
          vec4 m = triSlope(uMetalMap, sPos * 0.62, w, 0.62); vec3 s = m.xyz * sheet;
          // Rust is pitted: borrow the rock map at a fine scale.
          #ifndef LITE
          s += triSlope(uRockMap, sPos * 1.9, w, 1.9).xyz * (rustMask * 0.55 + (rough > 0.9 ? 0.18 : 0.0));
          #endif
          bent = normalize(sNor + s);
          float scr = m.w * step(rough, 0.9) * (1.0 - rustMask) * step(glow, 0.01);
          base = mix(base, vec3(0.55, 0.53, 0.50), scr * 0.5 * step(metal, 0.9)); diffuseColor.rgb = base;
        }`,flag:`
        if (uTNormal > 0.5) {
          // Coarse weave plus creases.
          vec2 k = cos(vCloth * vec2(330.0, 200.0)) * 0.10 * smoothstep(9.0, 3.0, viewDist) + (texture2D(uRockMap, vCloth * 0.5).rg - 0.5) * 0.7;
          vec3 up = vec3(0.0, 1.0, 0.0);
          bent = normalize(sNor + cross(up, sNor) * k.x + up * k.y);
        }`}}},a3={value:null},o3={value:new W},s3={value:Array.from({length:8},()=>new wn)},c3=new wn,l3=new wn,u3=new mo,d3=new H(0,1,0),f3=new H,p3=new W,m3=class{patches;target=new En(1,1,{type:g,minFilter:o,magFilter:o});cam=new pf;frustum=new ic;scale=.5;skip=[];constructor(e){this.patches=e,a3.value=this.target.texture}configure(e){this.scale=e}resize(e,t){this.target.setSize(Math.max(1,Math.round(e*this.scale)),Math.max(1,Math.round(t*this.scale)))}dispose(){this.target.dispose()}visible(e){return this.frustum.setFromProjectionMatrix(p3.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.patches.some(t=>t.center.distanceTo(e.position)<320&&this.frustum.intersectsSphere(t))}render(e,t,n){let r=this.cam;r.position.set(n.position.x,-n.position.y,n.position.z),n.getWorldDirection(f3),r.up.set(0,1,0).transformDirection(n.matrixWorld),r.up.y*=-1,r.lookAt(n.position.x+f3.x,-n.position.y-f3.y,n.position.z+f3.z),r.near=n.near,r.far=n.far,r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix),o3.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse),u3.setFromNormalAndCoplanarPoint(d3,f3.set(0,-.02,0)).applyMatrix4(r.matrixWorldInverse),l3.set(u3.normal.x,u3.normal.y,u3.normal.z,u3.constant);let i=r.projectionMatrix.elements;c3.set((Math.sign(l3.x)+i[8])/i[0],(Math.sign(l3.y)+i[9])/i[5],-1,(1+i[10])/i[14]),l3.multiplyScalar(2/l3.dot(c3)),i[2]=l3.x,i[6]=l3.y,i[10]=l3.z+1,i[14]=l3.w,r.projectionMatrixInverse.copy(r.projectionMatrix).invert();let a=this.skip.map(e=>e.visible),o=Q.uTNormal.value;for(let e of this.skip)e.visible=!1;Q.uMirror.value=1,Q.uTNormal.value=0,e.setRenderTarget(this.target),e.clear(),e.render(t,r),Q.uMirror.value=0,Q.uTNormal.value=o,this.skip.forEach((e,t)=>{e.visible=a[t]})}};Object.assign(y2.uniforms,{uNoise:w4,uGroundMap:n3,uMirrorTex:a3,uMirrorMatrix:o3,uWakes:s3},d4()),y2.pars+=`
  uniform sampler2D uNoise, uMirrorTex, uGroundMap; uniform mat4 uMirrorMatrix; uniform vec4 uWakes[8];
  ${u4}
  /** Sky above a dark rim of rock or trees: what still water would show if nothing is mirrored. */
  vec3 around(vec3 r) {
    vec3 wall = mix(uWallShade, uWall, 0.5 - 0.5 * dot(normalize(r.xz + 1e-4), normalize(uSunDir.xz))) * 0.55;
    float rim = 0.20 + 0.16 * (texture2D(uNoise, vec2(atan(r.x, r.z) * 0.5, 0.31)).r - 0.5);
    return mix(wall, skyGradient(r), smoothstep(rim - 0.05, rim + 0.07, r.y));
  }
  float ripple(vec2 p) {
    float t = uTime, h = (texture2D(uNoise, p * 0.021 + t * vec2(0.012, 0.007)).a + texture2D(uNoise, p.yx * 0.047 - t * vec2(0.011, 0.016)).r - 1.0) * 0.5 + (texture2D(uNoise, p * 0.13 + t * 0.03).g - 0.5) * 0.045;
    for (int i = 0; i < 8; i++) {
      float d = distance(p, uWakes[i].xy);
      if (d < 14.0) h += uWakes[i].z * 0.22 * sin(d * 4.2 - t * 13.0) * exp(-d * 0.33);
    }
    return h;
  }`,y2.body+=`
  #if BIOME == 1
  if (uTRough > 0.5 || uTPlanar > 0.5) { 
  vec3 V = cameraPosition - vWPos; float dist = length(V); V /= dist;
  vec4 cr = texture2D(uGroundMap, vWPos.xz * 0.045) * 2.0 - 1.0, fine = texture2D(uGroundMap, vWPos.zx * 0.13 + 0.4) * 2.0 - 1.0;
  float n1 = texture2D(uNoise, vWPos.xz * 0.021).r, n2 = texture2D(uNoise, vWPos.xz * 0.11 + 0.3).a;
  vec3 n = normalize(vec3((n2 - 0.5) * 0.05 + cr.x * 0.03, 1.0, (n1 - 0.5) * 0.05 + cr.y * 0.03));
  float F = 0.05 + 0.75 * pow(1.0 - max(dot(n, V), 0.0), 4.0);
  vec3 R = reflect(-V, n); R.y = abs(R.y);
  vec3 mirror = around(normalize(R));
  if (uTPlanar > 0.5) {
    vec4 q = uMirrorMatrix * vec4(vWPos, 1.0);
    vec2 uv = q.xy / q.w + n.xz * 0.22 * clamp(9.0 / dist, 0.1, 0.6), e = vec2(0.006, 0.010);
    mirror = (texture2D(uMirrorTex, clamp(uv, 0.002, 0.998)).rgb * 2.0 + texture2D(uMirrorTex, clamp(uv + e, 0.002, 0.998)).rgb + texture2D(uMirrorTex, clamp(uv - e, 0.002, 0.998)).rgb) * 0.25;
  }
  float sunny = uTShadow > 0.5 ? sunTap(vWPos, 1.0) : 1.0, crack = smoothstep(0.3, 0.8, length(cr.xy)), hair = smoothstep(0.35, 0.8, length(fine.xy)) * 0.5;
  vec3 light = uMid * 0.75 + uSunColor * 0.10 * sunny;
  vec3 ice = mix(vec3(0.10, 0.27, 0.36), vec3(0.33, 0.55, 0.66), n1) + (crack * 0.4 + hair * 0.3) * vec3(0.55, 0.66, 0.70);
  float dusted = smoothstep(0.52, 0.70, n2 * 0.6 + n1 * 0.4 + smoothstep(0.12, 0.0, vDepth) * 0.25);
  col = mix(ice * light, mirror, clamp(F, 0.0, 1.0) * (1.0 - dusted));
  col = mix(col, vec3(0.82, 0.87, 0.95) * light * 1.25, dusted);
  col += uSunColor * sunny * pow(max(dot(R, uSunDir), 0.0), 260.0) * 0.9 * (1.0 - dusted);
  alpha = smoothstep(0.0, 0.03, vDepth); }
  #else
  if (uTRough > 0.5 || uTPlanar > 0.5) {
    vec3 V = cameraPosition - vWPos; float dist = length(V); V /= dist;
    float e = 0.06 + dist * 0.004, h = ripple(vWPos.xz);
    vec2 g = vec2(ripple(vWPos.xz + vec2(e, 0.0)) - h, ripple(vWPos.xz + vec2(0.0, e)) - h) / e;
    vec3 n = normalize(vec3(-g.x * 0.16, 1.0, -g.y * 0.16));
    float F = 0.045 + 0.955 * pow(1.0 - max(dot(n, V), 0.0), 4.0);
    vec3 R = reflect(-V, n); R.y = abs(R.y);
    vec3 mirror = around(normalize(R));
    if (uTPlanar > 0.5) {
      vec4 q = uMirrorMatrix * vec4(vWPos, 1.0);
      vec2 uv = q.xy / q.w + n.xz * vec2(0.55, 0.9) * clamp(9.0 / dist, 0.12, 0.6);
      mirror = texture2D(uMirrorTex, clamp(uv, 0.002, 0.998)).rgb;
    }
    float sunny = uTShadow > 0.5 ? sunTap(vWPos, 1.0) : 1.0;
    // Silty shallows: the bottom shows through near the shore.
    float deep = smoothstep(0.0, 0.3, vDepth);
    vec3 silt = mix(vec3(0.20, 0.115, 0.065), vec3(0.075, 0.075, 0.055), deep) * (0.35 + 0.75 * sunny);
    col = mix(silt, mirror, clamp(F, 0.0, 1.0));
    col += uSunColor * sunny * pow(max(dot(R, uSunDir), 0.0), 900.0) * 2.5;
    alpha = smoothstep(0.0, 0.045, vDepth) * mix(mix(0.45, 0.93, deep), 1.0, F);
  }
  #endif`;var h3=`
    ${_2}
    vec3 environment(vec3 d) {
      // Less blue than the visible sky: canyon shade is filled by light bounced off red rock.
      vec3 c = skyGradient(d) * mix(vec3(1.0), mix(vec3(1.0), normalize(uWall + 0.12) * 1.75, 0.55), smoothstep(0.1, 0.7, d.y));
      // A ring of canyon walls, so chrome has a horizon to reflect and ambient light is not a full dome.
      float a = atan(d.x, d.z) / 6.2831853, sunSide = max(dot(normalize(d.xz), normalize(uSunDir.xz)), 0.0);
      float ridge = 0.12 + 0.34 * texture2D(uNoise, vec2(a, 0.31)).r - 0.14 * pow(sunSide, 6.0);
      vec3 wall = mix(uWall, uWallShade, smoothstep(-0.5, 0.7, dot(normalize(d.xz), normalize(uSunDir.xz))));
      wall *= 0.8 + 0.5 * texture2D(uNoise, vec2(0.4, d.y * 0.6)).r;
      c = mix(wall, c, smoothstep(ridge - 0.012, ridge + 0.012, d.y));
      vec3 floorCol = uFloor * (0.75 + 0.5 * texture2D(uNoise, d.xz / max(-d.y, 0.05) * 0.12).r);
      c = mix(floorCol, c, smoothstep(-0.03, 0.0, d.y));
      return c;
    }`,g3=null,_3={slots:{rough:{ground:`
        #ifndef LITE
        if (uTRough > 0.5) {
          
  #if BIOME == 1
    rough = mix(0.62, 0.42, rutMask);
  #elif BIOME == 2
    rough = mix(0.95, 0.22, wetness * smoothstep(0.75, 0.3, texture2D(uNoise, vWPos.xz * 0.09).r + 0.1));
  #elif BIOME == 3
    rough = mix(0.95, 0.72, rutMask);
  #endif
          #if BIOME == 0
          rough = 0.94 - rutMask * 0.16;
          rough = mix(rough, 0.24, wetness * smoothstep(0.75, 0.3, texture2D(uNoise, vWPos.xz * 0.09).r + 0.1));
          #endif
        }
        #endif`,rock:`
        #ifdef LITE
          rough = 0.9;
        #else
          if (uTRough > 0.5) rough = 0.74 + 0.32 * texture2D(uRockMap, sPos.xz * 0.2 + sPos.y * 0.11).a;
        #endif`,car:`
        if (uTRough > 0.5) {
          vec3 w = triW(sNor);
          #ifdef LITE
            float smear = 0.5;
            // No occlusion pass here: undersides see the ground, not the sky.
            cavity *= 0.42 + 0.58 * smoothstep(-0.75, 0.35, normalize(vWNor).y);
          #else
            float smear = triplanar(uMetalMap, sPos * 0.8, w, 0.8).a;
          #endif
          // Fingerprints and heat haze on chrome, chalking on paint. Rubber stays flat.
          rough *= rough > 0.9 ? 1.0 : 0.62 + 0.76 * smear;
          rough = mix(rough, 0.95, max(rustMask, dirt * 0.85));
          metal *= (1.0 - rustMask * 0.92) * (1.0 - dirt * 0.8);
        }`,flag:`rough = 0.92;`},final:{ground:`
  #if BIOME == 2
    if (uTRough > 0.5 && uTNoise > 0.5) {
      float film = wetness * smoothstep(0.7, 0.98, vWNor.y), F = 0.05 + 0.75 * pow(1.0 - clamp(wView.y, 0.0, 1.0), 4.0);
      float ring = 0.0;
      #ifndef LITE
        vec2 rp = vWPos.xz * 2.2, cell = floor(rp); float seed = fract(sin(dot(cell, vec2(12.9, 78.2))) * 43758.5), age = fract(uTime * 1.4 + seed), rd = length(fract(rp) - 0.5);
        ring = smoothstep(0.05, 0.0, abs(rd - age * 0.45)) * (1.0 - age) * smoothstep(40.0, 10.0, viewDist);
      #endif
      outgoingLight = mix(outgoingLight, mix(uLow, uMid, 0.5) * 0.62 + ring * 0.25, film * (F + ring * 0.3));
    }
  #endif`},light:`reflectedLight.indirectDiffuse *= cavity; reflectedLight.indirectSpecular *= cavity;`}},v3={slots:{final:{flag:`
        if (uTSss > 0.5) {
          vec3 V = wView, L = uSunDir;
          float behind = max(-dot(wNor, L), 0.0);
          // Bend the light a little around the weave, so glow does not stop at grazing angles.
          float through = pow(clamp(dot(V, -normalize(L + wNor * 0.35)), 0.0, 1.0), 3.0);
          float folds = 0.62 + 0.38 * smoothstep(-0.2, 0.6, sin(vCloth.x * 23.0 + vCloth.y * 5.0 - uTime * 11.0));
          float weave = 0.86 + 0.14 * cos(vCloth.x * 330.0) * cos(vCloth.y * 200.0) * smoothstep(9.0, 3.0, viewDist);
          // How much sun reaches the cloth at all: cliffs and other cars still shade it.
          float open = 1.0;
          if (uTShadow > 0.5) open = farShadow(vWPos);
          vec3 dye = pow(max(base, vec3(0.0)), vec3(0.72)) * vec3(1.35, 0.95, 0.68);
          outgoingLight += dye * uSunColor * open * folds * weave * (behind * 0.10 + through * 0.24);
        }`}}},y3={slots:{final:{car:`
        if (uTRim > 0.5) {
          // Geometry normal plus a little of the bumped one: a clean line that still breaks up on dents.
          vec3 gN = normalize(mix(normalize(vWNor), wNor, 0.35));
          float edge = pow(1.0 - clamp(dot(gN, wView), 0.0, 1.0), 2.3);
          float sunSide = smoothstep(-0.35, 0.75, dot(gN, uSunDir)), up = 0.55 + 0.45 * gN.y;
          float open = 0.4;
          if (uTShadow < 0.5 || farShadow(vWPos) > 0.5) open = 1.0;
          float mass = smoothstep(0.1, 0.5, sNor.y * 0.5 + 0.6);
          outgoingLight += uSunColor * vec3(0.118, 0.097, 0.083) * edge * (0.42 + 2.1 * sunSide) * up * open * mass * (rough > 0.9 ? 0.45 : 1.0);
        }`}}},b3={value:Array.from({length:6},()=>new H(1,1,1))},x3=[],S3=(e,t)=>x3.map(n=>{let r=n.slots?.[e];return typeof r==`string`?r:r?.[t]??``}).join(`
`),C3={ground:`
  #if BIOME == 0
    base = mix(vec3(0.80, 0.42, 0.20), vec3(0.92, 0.58, 0.31), step(abs(vTrack.x), 8.0));
    if (vWPos.y < 0.12) base = vec3(0.62, 0.32, 0.17);
  #elif BIOME == 1
    base = mix(vec3(0.86, 0.91, 0.97), vec3(0.42, 0.47, 0.55), step(abs(vTrack.x), 6.5));
  #elif BIOME == 2
    base = mix(vec3(0.20, 0.44, 0.13), vec3(0.52, 0.31, 0.16), step(abs(vTrack.x), 6.5));
    if (vWPos.y < 0.12) base = vec3(0.30, 0.20, 0.11);
  #else
    float fl = abs(vTrack.x);
    base = mix(vec3(0.26, 0.52, 0.17), vec3(0.24, 0.25, 0.27), step(fl, 7.5));
    base = mix(base, vec3(0.9), step(7.1, fl) * step(fl, 7.5));
    base = mix(base, mix(vec3(0.85, 0.10, 0.08), vec3(0.95), step(0.5, fract(vTrack.z * 0.25))), step(7.5, fl) * step(fl, 8.9) * step(0.0035, abs(vTrack.w)));
  #endif`,rock:`#if BIOME == 1
    base = mix(vec3(0.40, 0.43, 0.49), vec3(0.93, 0.96, 1.0), step(0.42, sNor.y));
    #elif BIOME == 2
    base = mix(vec3(0.36, 0.34, 0.25), vec3(0.24, 0.42, 0.13), step(0.4, sNor.y));
    #else
    base = vec3(0.70, 0.235, 0.115);
    #endif`,car:`base = vColor.rgb; metal = vMat.x; rough = vMat.y; rust = vMat.z; glow = vMat.w;`,flag:`base = uFlag;`,leaf:`base = vColor.rgb; rough = vMat.y;`},w3=new Set,T3=`
  #ifndef LITE
    if (uTNoise > 0.5 && vMat.x > 0.0 && viewDist < 130.0) {
      float facing = abs(dot(normalize(vWNor), normalize(cameraPosition - vWPos)));
      float bite = texture2D(uNoise, vec2(vWPos.x - vWPos.z * 0.7, vWPos.y + vWPos.z * 0.4) * 0.5).a;
      if (bite < 0.62 - facing * 0.75) discard;
    }
  #endif`,E3=`
  if (uTRough > 0.5) {
    outgoingLight *= vMat.z;
    if (vMat.x > 0.0) outgoingLight += base * uSunColor * vec3(0.10, 0.11, 0.03) * pow(max(-dot(wView, uSunDir), 0.0), 2.0) * vMat.z;
  }`;function e6(e,t={}){let n=new rd({color:new G(1,1,1),vertexColors:e===`car`||e===`leaf`,side:e===`flag`||e===`rock`||e===`leaf`?2:0});e===`rock`&&(n.shadowSide=1);let r=e===`ground`?`attribute vec4 aTrack; varying vec4 vTrack;`:e===`car`||e===`leaf`?`attribute vec4 aMat; varying vec4 vMat;`:e===`rock`?`attribute vec2 aFace; varying vec2 vFace;`:``,i=sy,a=e===`car`||e===`flag`,o=a?`varying vec3 vWPos, vWNor, vSPos, vSNor;
#ifndef LITE
varying mat3 vToView;
#endif`:`varying vec3 vWPos, vWNor;
#define vSPos vWPos
#define vSNor vWNor`,s=e===`ground`||e===`rock`||e===`leaf`;return n.onBeforeCompile=n=>{Object.assign(n.uniforms,ly(),...x3.map(e=>e.uniforms??{}),t.uniforms??{}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
        #define BIOME ${i}
        ${cy}
        ${o}
        ${r} ${t.vertPars??``}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
${t.vertNormal??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${t.vertPos??``}`).replace(`#include <shadowmap_vertex>`,`
        mat4 sfModel = modelMatrix;
        #ifdef USE_INSTANCING
          sfModel = modelMatrix * instanceMatrix;
        #endif
        vWPos = (sfModel * vec4(transformed, 1.0)).xyz;
        vWNor = normalize(mat3(sfModel) * objectNormal);
        ${a?`vSPos = transformed; vSNor = objectNormal;
        #ifndef LITE
          vToView = mat3(viewMatrix) * mat3(sfModel);
        #endif`:``}
        ${e===`ground`?`vTrack = aTrack;`:e===`car`||e===`leaf`?`vMat = aMat;`:e===`rock`?`vFace = aFace * length(sfModel[0].xyz);`:``}
        #include <shadowmap_vertex>`);let c=n.fragmentShader;c=c.replace(`#include <common>`,`#include <common>
        #define BIOME ${i}
        ${cy}
        ${o}
        ${e===`ground`?`varying vec4 vTrack;`:e===`car`||e===`leaf`?`varying vec4 vMat;`:e===`rock`?`varying vec2 vFace;`:``}
        uniform vec3 uAmbient[6];
        ${t.fragPars??``}
        ${x3.map(e=>e.pars??``).join(`
`)}
        // Three hard bands. Direct light is divided by its own maximum, so shadows land in the dark band.
        vec3 toonLight(vec3 alb, vec3 direct, vec3 n) {
          float k = dot(direct, vec3(1.0)) / max(dot(alb * uSunColor, vec3(0.31831)), 1e-4);
          float band = 0.34 * step(0.1, k) + 0.26 * step(0.45, k);
          vec3 sky = mix(vec3(0.46, 0.33, 0.34), vec3(0.50, 0.50, 0.62), step(0.2, n.y));
          return alb * (sky + band * vec3(1.55, 1.18, 0.82));
        }`).replace(`#include <map_fragment>`,`
        vec3 sPos = vSPos, sNor = normalize(vSNor), base = vec3(1.0);
        float metal = 0.0, rough = 0.9, rust = 0.0, glow = 0.0, cavity = 1.0;
        float rustMask = 0.0, dirt = 0.0, wetness = 0.0, rutMask = 0.0, sandTop = 0.0, broad = 0.5; // written by noise, read by later slots
        float viewDist = length(vViewPosition);
        #ifdef LITE
          gDx = dFdx(sPos); gDy = dFdy(sPos);
        #endif
        ${t.discardIf?`if (${t.discardIf}) discard;`:``}
        ${C3[e]}
        ${e===`leaf`?T3:``}
        ${S3(`albedo`,e)}
        diffuseColor.rgb = base;`).replace(`#include <color_fragment>`,``).replace(`#include <roughnessmap_fragment>`,`
        ${S3(`rough`,e)}
        float roughnessFactor = uTRough > 0.5 ? clamp(rough, 0.04, 1.0) : 1.0;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = uTRough > 0.5 ? metal : 0.0;`).replace(`#include <normal_fragment_maps>`,`
        vec3 bent = sNor;
        ${S3(`normal`,e)}
        ${a?`#ifdef LITE
          // The bumps' own direction does not turn with the car; nobody can tell.
          normal = normalize(mat3(viewMatrix) * (normalize(vWNor) + bent - sNor)) * faceDirection;
        #else
          normal = normalize(vToView * bent) * faceDirection;
        #endif`:`normal = normalize(mat3(viewMatrix) * bent) * faceDirection;`}`).replace(`#include <lights_fragment_begin>`,s?`
        #ifdef LITE
          // Matt surfaces: sun, shadow and sky light, without the highlight maths nobody would see on sand.
          float sunShadow = 1.0;
          // Rock keeps only the baked cliff shadows.
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0 && ${+(e===`ground`)}
            DirectionalLightShadow sunS = directionalLightShadows[0];
            sunShadow = receiveShadow ? getShadow(directionalShadowMap[0], sunS.shadowMapSize, sunS.shadowIntensity, sunS.shadowBias, sunS.shadowRadius, vDirectionalShadowCoord[0]) : 1.0;
          #endif
          vec3 aN = (vec4(normal, 0.0) * viewMatrix).xyz, aW = aN * aN;
          reflectedLight.directDiffuse = diffuseColor.rgb * RECIPROCAL_PI * uSunColor * max(dot(aN, uSunDir), 0.0) * sunShadow;
          reflectedLight.indirectDiffuse = diffuseColor.rgb * (uAmbient[aN.x > 0.0 ? 0 : 1] * aW.x + uAmbient[aN.y > 0.0 ? 2 : 3] * aW.y + uAmbient[aN.z > 0.0 ? 4 : 5] * aW.z);
        #else
          #include <lights_fragment_begin>
          #include <lights_fragment_maps>
          #include <lights_fragment_end>
        #endif`:`#include <lights_fragment_begin>`).replace(`#include <lights_fragment_maps>
	#include <lights_fragment_end>`,s?S3(`light`,e):`#include <lights_fragment_maps>
#include <lights_fragment_end>
${S3(`light`,e)}`).replace(`#include <opaque_fragment>`,`
        vec3 wNor = normalize((vec4(normal, 0.0) * viewMatrix).xyz);
        vec3 wView = normalize(cameraPosition - vWPos);
        if (uTRough < 0.5) outgoingLight = toonLight(base, reflectedLight.directDiffuse, wNor);
        if (glow > 0.0) outgoingLight = mix(outgoingLight, base * (uTBloom > 0.5 ? 10.0 : 1.0), clamp(glow, 0.0, 1.0));
        ${e===`leaf`?E3:``}
        ${S3(`final`,e)}
        #include <opaque_fragment>`).replace(`#include <tonemapping_fragment>`,``).replace(`#include <colorspace_fragment>`,``);for(let e of x3)e.patch&&(c=e.patch(c));n.fragmentShader=c},n.customProgramCacheKey=()=>e+i+`:`+x3.length+(t.vertPos??``),w3.add(n),n.addEventListener(`dispose`,()=>w3.delete(n)),n}x3.push(e3,i3,_3,f4,v3,y3,g4,{uniforms:{uAmbient:b3}});var t6=`modulepreload`,n6={},r6={},i6=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},a6=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return i6(n6,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?r6[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:t6,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete r6[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(r6[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function o6(e,t){let n=[],r=[],i=t.onPeers(()=>n.forEach(e=>e()),()=>r.forEach(e=>e()));return{name:e,members:()=>t.peers().filter(e=>e.kind===`viewer`).map(e=>({id:e.peer,me:e.sameTab,data:e.presence})),set:e=>{t.presence(e).catch(()=>{})},onChange:e=>{n.push(e)},onLost:e=>{r.push(e)},leave:()=>{i(),t.leave?.().catch(()=>{})}}}var s6=class e{ws;id;rooms=new Map;constructor(e,t){this.ws=e,this.id=t,e.onmessage=e=>{let t=JSON.parse(String(e.data));this.rooms.get(t.room)?.got(t.list)},e.onclose=()=>{for(let e of this.rooms.values())e.lost()}}static open(){return new Promise(t=>{let n;try{n=new WebSocket(`${location.protocol===`https:`?`wss`:`ws`}://${location.host}/relay`)}catch{t(null);return}let r=setTimeout(()=>{n.close(),t(null)},4e3);n.onerror=()=>{clearTimeout(r),t(null)},n.onmessage=i=>{clearTimeout(r);try{t(new e(n,JSON.parse(String(i.data)).hello))}catch{t(null)}}})}channel(e){let t=this.rooms.get(e);if(t)return t.channel;let n=[{id:this.id,me:!0,data:{}}],r={},i=0,a=[],o=[],s={name:e,members:()=>n,set:t=>{r={...r,...t};for(let e in r)r[e]===null&&delete r[e];n=n.map(e=>e.me?{...e,data:r}:e),i||=window.setTimeout(()=>{i=0,this.ws.readyState===1&&this.rooms.has(e)&&this.ws.send(JSON.stringify({room:e,data:r}))},33)},onChange:e=>{a.push(e)},onLost:e=>{o.push(e)},leave:()=>{this.rooms.delete(e),this.ws.readyState===1&&this.ws.send(JSON.stringify({room:e,leave:!0}))}};return this.rooms.set(e,{channel:s,got:e=>{n=e.map(e=>e.id===this.id?{id:e.id,me:!0,data:r}:{id:e.id,me:!1,data:e.data}),n.some(e=>e.me)||n.push({id:this.id,me:!0,data:r}),a.forEach(e=>e())},lost:()=>o.forEach(e=>e())}),this.ws.send(JSON.stringify({room:e,data:r})),s}},c6=null;function l6(){return c6??=u6().then(e=>(e||(c6=null),e))}async function u6(){let e=window.claude;if(e?.use){let t=await Promise.race([e.use(`room`).catch(()=>null),new Promise(e=>setTimeout(e,15e3,null))]);if(!t?.join)return null;for(let e=0;e<40&&!(t.connected?.()??!0);e++)await new Promise(e=>setTimeout(e,200));return t.connected?.()??!0?{patience:4e3,lobby:o6(`lobby`,t),join:async e=>o6(e,await t.join(e))}:null}if(document.querySelector(`meta[name="relay"]`)){let e=await s6.open();return e&&{patience:3e3,lobby:e.channel(`lobby`),join:async t=>e.channel(t)}}return(await a6(async()=>{let{p2pNet:e}=await import(`./p2p-CFiWWDoX.js`);return{p2pNet:e}},[],import.meta.url)).p2pNet()}var d6=[{name:`Teal`,color:1806218},{name:`Red`,color:0xb02a1e},{name:`Orange`,color:0xd2691a},{name:`Yellow`,color:0xd6a616},{name:`Green`,color:4160812},{name:`Blue`,color:2185128},{name:`Purple`,color:6961818},{name:`Pink`,color:0xc94f86},{name:`White`,color:0xcfc9ba},{name:`Black`,color:2500395}],f6=[{name:`Red`,color:0xd9230f},{name:`Orange`,color:0xf07a12},{name:`Yellow`,color:0xf2c414},{name:`Green`,color:3120698},{name:`Mint`,color:3525032},{name:`Blue`,color:2057174},{name:`Purple`,color:9060305},{name:`Pink`,color:0xee5aa0},{name:`White`,color:0xf1ece0},{name:`Black`,color:1908002}],p6=e=>`#`+e.toString(16).padStart(6,`0`),m6=(e,t)=>typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<t.length?e:0;function h6(e,t){let n=[5,2,3,6,1,8,7,4,9,0].filter(t=>!e.includes(t));return Array.from({length:t},(e,t)=>n[t%n.length])}var g6={id:`canyon`,name:`Rust Canyon`,blurb:`Red rock, cracked mud and a low sun.`,biome:0,card:[`#e9b98a`,`#a8462a`,`#d08a55`],control:[[0,-150],[0,-30],[2,80],[30,180],[112,238],[206,222],[262,150],[300,66],[372,2],[452,16],[520,62],[596,34],[606,-48],[548,-100],[466,-96],[404,-150],[420,-238],[372,-306],[286,-290],[256,-206],[196,-170],[140,-216],[150,-312],[120,-400],[34,-390],[2,-290]],relax:170,elevation:[[0,1.4],[.045,.45],[.09,.4],[.15,2.2],[.24,6],[.32,9],[.39,3],[.44,.45],[.48,.45],[.56,7],[.63,11],[.7,6],[.745,.5],[.79,.5],[.87,5],[.94,2.6]],width:[[0,17],[.06,19],[.12,21],[.22,17],[.3,13.5],[.37,15],[.45,21],[.55,24],[.64,22],[.72,14.5],[.8,16],[.9,15]],cliffL:[[0,13],[.05,22],[.1,26],[.16,18],[.24,34],[.31,46],[.38,34],[.44,24],[.5,-4],[.54,-16],[.61,-18],[.65,6],[.72,40],[.8,44],[.88,24],[.95,14]],cliffR:[[0,24],[.045,26],[.075,6],[.095,-9],[.17,-10],[.205,6],[.27,38],[.34,44],[.41,20],[.47,30],[.525,9],[.56,-16],[.625,-18],[.68,22],[.75,38],[.82,32],[.9,38],[.96,28]],crests:[[.545,1.5,11],[.6,1.9,12],[.885,1.2,10]],water:[[.071,4.5,34,8.5],[.462,-4,36,11],[.768,1.5,30,8]],ice:!1,arch:.325,road:8,line:6.5,grip:1,land:{base:3.2,amp:3.4,bumps:1,bank:.013},rocks:1,theme:{sunElevation:14,sunAzimuth:-10,sun:[1,.68,.38],sunIntensity:8.5,zenith:[.13,.235,.43],mid:[.46,.45,.47],low:[.98,.6,.34],glow:[1,.5,.2],fog:[.0033,30,2e-4],fogLight:[.2,.14,.12],fogTint:[1,.74,.5],wall:[.78,.33,.16],wallShade:[.27,.12,.08],floor:[.46,.25,.14],dust:[[.42,.235,.13],[.72,.45,.27]],rut:[.055,.025,.014],cloud:.62,exposure:1.7}},_6=[g6,{id:`snow`,name:`Frost Pass`,blurb:`A snowed-in mountain road. The lakes are frozen and slippery.`,biome:1,card:[`#a9c4de`,`#eef3f8`,`#6d7785`],control:[[0,-120],[0,0],[-10,110],[-70,200],[-170,232],[-250,180],[-274,90],[-345,30],[-440,50],[-520,120],[-615,92],[-645,-10],[-595,-105],[-490,-118],[-425,-190],[-455,-290],[-400,-380],[-290,-390],[-228,-310],[-165,-245],[-115,-320],[-60,-400],[8,-350],[8,-235]],relax:150,elevation:[[0,.5],[.05,.4],[.12,6],[.2,15],[.27,21],[.33,14],[.39,4],[.43,.45],[.47,.45],[.54,8],[.61,18],[.68,25],[.75,14],[.8,4],[.835,.45],[.88,.45],[.94,3]],width:[[0,14],[.1,12],[.2,11],[.3,13],[.42,18],[.5,13],[.64,11],[.74,13],[.85,17],[.94,13]],cliffL:[[0,-12],[.08,-10],[.13,26],[.2,48],[.28,40],[.34,16],[.38,-10],[.5,-12],[.56,30],[.64,52],[.71,44],[.77,12],[.8,-10],[.93,-12]],cliffR:[[0,18],[.06,26],[.1,10],[.14,-20],[.32,-20],[.37,14],[.43,34],[.5,22],[.54,-20],[.75,-20],[.8,16],[.87,36],[.95,26]],crests:[[.3,1.3,11],[.735,1.5,12]],water:[[.05,1,30,9],[.45,-2,44,13],[.857,2,40,12]],ice:!0,road:6.5,line:4.6,grip:.8,land:{base:5,amp:9,bumps:.8,bank:.016},rocks:.7,theme:{sunElevation:21,sunAzimuth:-24,sun:[1,.86,.7],sunIntensity:6.6,zenith:[.1,.23,.5],mid:[.36,.5,.7],low:[.8,.8,.84],glow:[1,.72,.44],fog:[.0019,45,22e-5],fogLight:[.26,.32,.42],fogTint:[1,.9,.8],wall:[.66,.7,.78],wallShade:[.22,.27,.37],floor:[.62,.68,.78],dust:[[.62,.68,.78],[.92,.95,1]],rut:[.16,.19,.25],cloud:.5,exposure:1.25}},{id:`jungle`,name:`Mudvine`,blurb:`A mud track through a jungle swamp, in the rain.`,biome:2,card:[`#9fb3a0`,`#2c5a34`,`#5a3d25`],control:[[0,-110],[0,20],[40,122],[140,172],[232,130],[254,32],[196,-50],[224,-142],[322,-172],[402,-110],[432,0],[522,52],[612,0],[624,-110],[564,-204],[584,-302],[504,-384],[392,-354],[302,-292],[218,-332],[158,-424],[60,-424],[26,-330],[-14,-224]],relax:130,elevation:[[0,.7],[.05,.5],[.09,.45],[.15,1.5],[.22,4],[.29,1.4],[.33,.45],[.39,.45],[.45,2.4],[.53,5.5],[.6,2.2],[.65,.5],[.72,.45],[.78,2.6],[.86,5],[.93,1.2]],width:[[0,13],[.08,15],[.18,11],[.3,13],[.4,14],[.52,11],[.68,15],[.8,11],[.92,12]],cliffL:[[0,-14],[.12,-14],[.18,14],[.25,20],[.31,-12],[.47,-12],[.52,16],[.58,12],[.63,-14],[.95,-14]],cliffR:[[0,-14],[.4,-14],[.46,10],[.5,-12],[.74,-12],[.79,18],[.87,22],[.92,-12]],crests:[[.23,1.4,10],[.545,1.8,11],[.87,1.5,10]],water:[[.075,0,24,9],[.36,1,30,11],[.68,-1,32,11],[.03,25,26,11],[.055,-26,30,12],[.1,24,24,10],[.335,-25,28,11],[.35,27,32,13],[.385,-27,28,12],[.655,26,28,12],[.7,-26,34,13],[.715,25,26,11],[.985,-24,24,10]],ice:!1,arch:.225,road:6.5,line:4.6,grip:.86,land:{base:1.7,amp:2.4,bumps:1.3,bank:.004},rocks:.4,theme:{sunElevation:38,sunAzimuth:-28,sun:[.92,.96,.86],sunIntensity:3.6,zenith:[.25,.31,.33],mid:[.43,.5,.48],low:[.6,.66,.58],glow:[.55,.6,.48],fog:[.0105,8.5,9e-4],fogLight:[.235,.28,.25],fogTint:[.86,.95,.84],wall:[.17,.22,.13],wallShade:[.085,.115,.075],floor:[.13,.12,.075],dust:[[.075,.048,.028],[.17,.115,.07]],rut:[.028,.018,.011],cloud:.35,exposure:1.95}},{id:`circuit`,name:`Kestrel Ring`,blurb:`A race circuit in green country: wide asphalt, long straights, fast bends.`,biome:3,card:[`#b9d3ea`,`#4f8a3a`,`#4a4d52`],control:function(e){let t=[[0,0]],n=e.length,r=(e,n)=>{let[r,i]=t[t.length-1],a=Math.hypot(e-r,n-i),o=Math.max(1,Math.round(a/30));for(let a=1;a<=o;a++)t.push([r+(e-r)*a/o,i+(n-i)*a/o])};return e.forEach(([i,a,o],s)=>{let[c,l]=e[(s+n-1)%n],[u,d]=e[(s+1)%n],f=Math.hypot(c-i,l-a),p=Math.hypot(u-i,d-a),m=(c-i)/f,h=(l-a)/f,g=(u-i)/p,_=(d-a)/p,v=Math.acos(m*g+h*_)/2,y=o/Math.tan(v),b=m+g,x=h+_,S=Math.hypot(b,x),C=o/Math.sin(v),w=i+b/S*C,T=a+x/S*C;r(i+m*y,a+h*y);let E=Math.atan2(a+h*y-T,i+m*y-w),D=Math.PI-2*v,O=Math.sign(m*_-h*g)*-1,k=Math.max(2,Math.round(o*D/28));for(let e=1;e<=k;e++)t.push([w+Math.cos(E+O*D*e/k)*o,T+Math.sin(E+O*D*e/k)*o])}),r(0,-30),t}([[0,450,70],[265,350,85],[460,590,95],[790,560,60],[730,240,120],[460,85,60],[590,-180,85],[420,-465,95],[170,-365,80],[0,-505,62]]),relax:24,elevation:[[0,2.2],[.12,3.4],[.22,2.4],[.34,3.6],[.45,5],[.55,4],[.7,2.6],[.84,1.4],[.93,1.6]],width:[[0,10],[.5,10]],crests:[],water:[],ice:!1,road:7.5,line:6,grip:1.15,land:{base:2.6,amp:.7,bumps:.12,bank:0},rocks:0,theme:{sunElevation:32,sunAzimuth:-38,sun:[1,.9,.74],sunIntensity:7,zenith:[.1,.25,.52],mid:[.34,.52,.74],low:[.78,.83,.86],glow:[1,.86,.6],fog:[9e-4,40,16e-5],fogLight:[.24,.31,.38],fogTint:[1,.94,.82],wall:[.2,.3,.13],wallShade:[.09,.14,.07],floor:[.17,.2,.12],dust:[[.4,.36,.28],[.66,.62,.52]],rut:[.012,.012,.013],cloud:1,exposure:1.4}}],v6={map:`canyon`,laps:3,top:190,rivals:5,items:!0},y6=[1,2,3,5,8,12],b6=[120,160,190,240,300],x6=[0,2,3,5];function S6(e){let t=e&&typeof e==`object`?e:{},n=(e,t,n)=>t.includes(e)?e:n;return{map:_6.some(e=>e.id===t.map)?t.map:v6.map,laps:n(t.laps,y6,v6.laps),top:n(t.top,b6,v6.top),rivals:n(t.rivals,x6,v6.rivals),items:t.items!==!1}}var C6=[{pace:.985,grip:.97,bold:.8,seed:1},{pace:.975,grip:.99,bold:.6,seed:2},{pace:.95,grip:.94,bold:.3,seed:3},{pace:.995,grip:.92,bold:.9,seed:4},{pace:.935,grip:.92,bold:.4,seed:5}],w6={pace:1,grip:1,bold:.8,seed:9},T6=(e,t,n,r=0)=>typeof e==`number`&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):r,E6=(e,t)=>typeof e==`string`?e.replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2060-\u206f]/g,``).trim().slice(0,t):``,eb=(e,t)=>Math.round(e*10**t)/10**t;function tb(e,t){if(!Array.isArray(e)||e.length<13)return null;let n=T6(e[10],0,63);return{x:T6(e[0],-5e3,5e3),y:T6(e[1],-50,500),z:T6(e[2],-5e3,5e3),yaw:T6(e[3],-7,7),pitch:T6(e[4],-1,1),roll:T6(e[5],-1,1),vx:T6(e[6],-150,150),vy:T6(e[7],-80,80),vz:T6(e[8],-150,150),steer:T6(e[9],-1,1),boost:!!(n&1),drift:!!(n&2),brake:!!(n&4),gas:!!(n&8),star:!!(n&16),spin:!!(n&32),nitro:T6(e[11],0,1),dist:T6(e[12],-500,1e6),at:t}}var nb=e=>[e.n,e.who,+(e.kind===`ball`),eb(e.s,1),eb(e.lat,2),eb(e.v,1),eb(e.t,2)];function rb(e,t){return!Array.isArray(e)||!t||e[0]!==t?[]:e.slice(1,9).filter(e=>Array.isArray(e)).map(e=>({n:T6(e[0],0,1e6),who:E6(e[1],40),kind:e[2]===1?`ball`:`trap`,s:T6(e[3],0,1e5),lat:T6(e[4],-60,60),v:T6(e[5],0,200),t:T6(e[6],0,1e5)}))}var ib=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),e=>`abcdefghjkmnpqrstuvwxyz23456789`[e%31]).join(``),ab=e=>e.toLowerCase().replace(/^.*#/,``).replace(/^room-/,``).replace(/[^a-z0-9]/g,``).slice(0,12),ob=class e{code;ch;lobby;look;players=[];rules;race=null;ai={cars:[],finish:[]};lost=!1;onChange=()=>{};since=0;seen=new Map;constructor(e,t,n,r,i){this.code=e,this.ch=t,this.lobby=n,this.look=i,this.rules=r,t.onChange(()=>this.read()),t.onLost(()=>{this.lost=!0,this.onChange()})}static async join(t,n,r,i,a){let o=new e(n,await t.join(`race-`+n),t.lobby,r,i),s=()=>o.ch.members().filter(e=>!e.me&&typeof e.data.t==`number`);for(let e=Date.now()+(a?0:t.patience);Date.now()<e&&!s().length;)await new Promise(e=>setTimeout(e,100));return s().length&&await new Promise(e=>setTimeout(e,400)),o.since=Math.max(Date.now(),...s().map(e=>T6(e.data.t,0,1e14)+1)),o.setLook(o.look),o.read(),o}get me(){return this.players.find(e=>e.me)}get leader(){return this.players[0]}get leads(){return this.players[0]?.me??!1}get full(){return this.players.length>8}setLook(e){this.look=e,this.ch.set({n:e.name,c:e.paint,f:e.flag,t:this.since})}get myLook(){return this.look}setRules(e){this.leads&&(this.rules=e,this.publish(),this.read())}publish(){this.ch.set({cfg:{...this.rules},race:this.race}),this.lobby.set({group:this.code,by:this.look.name,count:this.players.length,busy:!!this.race})}read(){let e=performance.now()/1e3,t=this.players[0]?.id,n=[];for(let t of this.ch.members()){let r=t.data;if(!t.me&&typeof r.t!=`number`||t.me&&!this.since)continue;let i=this.seen.get(t.id),a=i?.state??null;i&&i.raw===r.s||(a=tb(r.s,e),this.seen.set(t.id,{raw:r.s,state:a}));let o=Array.isArray(r.fin)?r.fin:null;n.push({id:t.id,me:t.me,name:E6(r.n,16)||`Driver`,paint:m6(r.c,d6),flag:m6(r.f,f6),since:t.me?this.since:T6(r.t,0,1e14),loaded:E6(r.rd,16),inRace:E6(r.in,16),car:a,drops:rb(r.it,this.race?.id),finish:o&&{race:E6(o[0],16),time:T6(o[1],0,1e5),best:typeof o[2]==`number`?T6(o[2],0,1e5):null}})}n.sort((e,t)=>e.since-t.since||(e.id<t.id?-1:1)),this.players=n;let r=n.findIndex(e=>e.me);if(r>0&&!this.race&&n.slice(0,r).some(e=>e.flag===this.look.flag)){let e=f6.findIndex((e,t)=>!n.some(e=>!e.me&&e.flag===t));e>=0&&(n[r].flag=e,this.setLook({...this.look,flag:e}))}let i=n[0],a=i&&this.ch.members().find(e=>e.id===i.id)?.data;if(i&&!i.me&&a){a.cfg&&(this.rules=S6(a.cfg));let t=a.race;t&&typeof t==`object`?this.race={id:E6(t.id,16),go:t.go===!0,rules:S6(t.rules),grid:Array.isArray(t.grid)?t.grid.slice(0,8).map(e=>E6(e,40)):[]}:a.cfg&&(this.race=null),Array.isArray(a.ai)&&(this.ai.cars=a.ai.slice(0,8).map((t,n)=>{let r=`ai`+n,i=this.seen.get(r);if(i&&JSON.stringify(i.raw)===JSON.stringify(t))return i.state;let a=tb(t,e);return this.seen.set(r,{raw:t,state:a}),a})),Array.isArray(a.af)&&(this.ai.finish=a.af.slice(0,8).map(e=>typeof e==`number`?T6(e,0,1e5):null))}i?.me&&(t!==i.id||this.announced!==n.length)&&(this.announced=n.length,this.publish()),!i?.me&&this.announced&&(this.announced=0,this.lobby.set({group:null,by:null,count:null,busy:null})),this.onChange()}announced=0;call(){if(!this.leads)return;let e=this.players.slice(0,8).map(e=>e.id).sort(()=>Math.random()-.5),t=Math.min(this.rules.rivals,8-e.length);this.race={id:ib(),go:!1,rules:{...this.rules},grid:[...Array.from({length:t},(e,t)=>`ai`+t),...e]},this.publish(),this.read()}go(){this.leads&&this.race&&!this.race.go&&(this.race={...this.race,go:!0},this.publish(),this.onChange())}endRace(){this.leads&&this.race&&(this.race=null,this.publish(),this.onChange())}loaded(e){this.ch.set({rd:e,in:e,fin:null,s:null,it:null}),this.dropped=[]}dropped=[];drop(e){this.race&&(this.dropped=[...this.dropped,e].slice(-8),this.ch.set({it:[this.race.id,...this.dropped.map(nb)]}))}leaveRace(){this.ch.set({in:null,s:null,ai:null,af:null})}get ready(){let e=this.race;return!!e&&this.players.filter(t=>e.grid.includes(t.id)).every(t=>t.loaded===e.id)}send(e,t,n){this.ch.set(t?{s:e,ai:t,af:n}:{s:e,ai:null,af:null})}finished(e,t){this.race&&this.ch.set({fin:[this.race.id,eb(e,3),t===null?null:eb(t,3)]})}leave(){this.onChange=()=>{},this.lobby.set({group:null,by:null,count:null,busy:null}),this.ch.leave()}};function sb(e){return e.lobby.members().filter(e=>!e.me&&typeof e.data.group==`string`).map(e=>({code:ab(String(e.data.group)),by:E6(e.data.by,16)||`Driver`,count:T6(e.data.count,1,99,1),busy:e.data.busy===!0})).filter(e=>e.code).slice(0,6)}var cb=[`turbo`,`trap`,`ball`,`star`],lb=1.25,ub=1.3,db=5,fb=45,pb=3.6,mb=10,hb={turbo:[24,34,44],trap:[68,34,10],ball:[8,29,28],star:[0,3,18]};function gb(e,t,n=Math.random()){if(t<2)return n<.8?`turbo`:`star`;let r=J((e-1)/(t-1),0,1)*2,i=Math.min(1,Math.floor(r)),a=r-i,o=cb.map(e=>hb[e][i]*(1-a)+hb[e][i+1]*a),s=n*o.reduce((e,t)=>e+t);for(let e=0;e<o.length;e++)if((s-=o[e])<0)return cb[e];return`turbo`}var _b=class{track;terrain;cubes=[];hazards=[];lures=[];slots=[];onCube=()=>{};onUse=()=>{};onHit=()=>{};onDrop=()=>{};count=0;known=new Set;constructor(e,t,n){this.track=e,this.terrain=t;let r=e.length,i=J(Math.round(r/800),3,5),a=[-.62,-.21,.21,.62].map(t=>t*e.def.road);for(let o=0;o<i;o++){let s=0,c=1/0;for(let l=-110;l<=110;l+=5){let u=c0((o+.45)/i*r+l,r),d=e.index(u),f=Math.abs(l)*.01+Math.abs(e.curv[d])*400;for(let r of a){let i=e.at(u,r);t.ground(i.x,i.z)<.1&&(f+=20);for(let e of n)Math.hypot(e.x-i.x,e.z-i.z)<e.r+2.5&&(f+=10)}f<c&&(c=f,s=u)}for(let n of a){let r=e.at(s,n);this.cubes.push({s,lat:n,x:r.x,y:t.height(r.x,r.z)+1.25,z:r.z,gone:0})}}}reset(e){this.slots=Array.from({length:e},()=>({item:null,roll:0,wait:0})),this.hazards.length=0,this.known.clear(),this.count=0;for(let e of this.cubes)e.gone=0;this.lure()}lure(){this.lures.length=0;for(let e of this.hazards)e.kind===`trap`&&this.lures.push({s:e.s,lat:e.lat,r:e.r,cost:9});for(let e of this.cubes)e.gone||this.lures.push({s:e.s,lat:e.lat,r:.8,cost:-3})}step(e,t,n,r,i,a){let o=!1;for(let t of this.cubes)t.gone>0&&(t.gone-=e)<=0&&(t.gone=0,o=!0);for(let e=this.hazards.length-1;e>=0;e--){let t=this.hazards[e];r-t.born>(t.kind===`trap`?fb:pb)?(this.hazards.splice(e,1),o=!0):t.kind===`ball`&&this.put(t,r)}t.forEach((s,c)=>{if(s.pos.y<-100)return;let l=this.slots[c],u=s.spec.half[0]-s.spec.half[1],d=s.spec.half[1],f=(e,t,n,r)=>{let i=e-s.pos.x,a=n-s.pos.z;if(i*i+a*a>30||Math.abs(t-s.pos.y)>2.6)return!1;let o=J(i*s.fx+a*s.fz,-u,u);return Math.hypot(i-s.fx*o,a-s.fz*o)<r+d};for(let e of this.cubes)!e.gone&&f(e.x,e.y,e.z,.85)&&(e.gone=db,o=!0,!s.net&&!l.item&&(l.item=gb(i(s),t.filter(e=>e.pos.y>-100).length),l.roll=ub,l.wait=1.2+Math.random()*4),this.onCube(s,e));for(let e=this.hazards.length-1;e>=0;e--){let t=this.hazards[e];t.who===n[c]&&r-t.born<1.2||!f(t.x,t.y,t.z,t.r)||(this.hazards.splice(e,1),o=!0,s.net||s.hit(),this.onHit(s,t))}l.roll>0?l.roll-=e:l.item&&a(c)&&!s.net&&s.spin<=0&&(l.wait-=e)<0&&this.autoUse(c,t,n,r)}),o&&this.lure()}autoUse(e,t,n,r){let i=t[e],a=this.slots[e],o=this.track.length,s=a.wait<-8,c=e=>c0(e.track.s-i.track.s+o/2,o)-o/2;(a.item===`star`||(a.item===`turbo`?this.track.speed[(i.track.i+40)%this.track.n]>52&&i.speed>12:a.item===`trap`?t.some(e=>e!==i&&c(e)<-5&&c(e)>-45):t.some(e=>e!==i&&c(e)>8&&c(e)<70&&Math.abs(e.track.lat-i.track.lat)<2.2))||s)&&this.use(i,n[e],r)}use(e,t,n){let r=this.slots[e.index],i=r?.item;if(!i||r.roll>0||e.spin>0)return!1;if(r.item=null,i===`star`)e.star=6;else if(i===`turbo`)e.turbo=lb;else{let r=i===`ball`,a={n:++this.count,who:t,kind:i,s:c0(e.track.s+(r?5:-5),this.track.length),lat:e.track.lat,v:r?Math.max(e.speed+17,42):0,t:n};this.add(`me`,a),this.onDrop(a)}return this.onUse(e,i),!0}add(e,t){let n=e+`:`+t.n;if(this.known.has(n))return;this.known.add(n);let r={key:n,who:t.who,kind:t.kind,s:t.s,lat:t.lat,v:t.v,born:t.t,x:0,y:0,z:0,r:t.kind===`trap`?.75:.8,at:t.s};this.put(r,t.t),this.hazards.push(r);let i=this.hazards.filter(e=>e.kind===`trap`);i.length>mb&&this.hazards.splice(this.hazards.indexOf(i[0]),1),this.lure()}heading(e){return this.track.heading(e.at)}put(e,t){e.at=c0(e.s+e.v*Math.max(0,t-e.born),this.track.length);let n=e.kind===`ball`?e.lat*Math.exp(-Math.max(0,t-e.born)*.35):e.lat,r=this.track.at(e.at,n);e.x=r.x,e.z=r.z,e.y=Math.max(0,this.terrain.height(e.x,e.z))+(e.kind===`ball`?e.r:0)}};function $(e,t={},...n){let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);i.length&&(a.className=i.join(` `));for(let[e,n]of Object.entries(t))typeof n==`function`?a.addEventListener(e.replace(/^on/,``),n):typeof n==`boolean`?a.toggleAttribute(e,n):a.setAttribute(e,n);return a.append(...n),a}function vb(e,t){e.classList.remove(t),e.offsetWidth,e.classList.add(t)}var yb=[{trap:[`Cactus`,`Ouch!`],ball:[`Tumbleweed`,`Tangled!`]},{trap:[`Snowman`,`Brrr!`],ball:[`Snowball`,`Splat!`]},{trap:[`Tree stump`,`Crack!`],ball:[`Rolling log`,`Timber!`]},{trap:[`Traffic cone`,`Bonk!`],ball:[`Runaway wheel`,`Bonk!`]}],bb=class{faces=cb.map(()=>$(`img`,{alt:``,draggable:`false`,hidden:!0}));art=$(`i`,{},...this.faces);root=$(`button.item`,{type:`button`,hidden:!0,tabindex:`-1`},this.art,$(`b`,{},`E`));shown=``;biome=0;dress(e,t){this.biome=e,this.shown=`-`,this.faces.forEach((e,n)=>{e.src=t[cb[n]]})}face=0;wait=0;constructor(e){this.root.addEventListener(`pointerdown`,t=>{t.preventDefault(),e()}),this.root.addEventListener(`contextmenu`,e=>e.preventDefault())}update(e,t,n){let r=e,i=!1;e&&t&&((this.wait-=n)<=0&&(this.wait=.09,this.face=(this.face+1)%cb.length,i=!0),r=cb[this.face]);let a=(r??``)+t+this.biome;return a===this.shown||(this.shown=a,this.faces.forEach((e,t)=>{e.hidden=cb[t]!==r}),this.root.classList.toggle(`full`,!!e),this.root.classList.toggle(`ready`,!!e&&!t),this.root.setAttribute(`aria-label`,e&&!t?`Use `+((e,t)=>e===`trap`||e===`ball`?yb[t][e][0]:e===`turbo`?`Rocket`:`Star`)(e,this.biome):`Item`)),i}},xb=class{open=!1;onOpen=()=>{};works=!1;busy=!1;last=-1/0;on=!1;loaded=!1;constructor(){}safe(e){if(this.works)try{e()}catch{}}ready(){this.loaded=!0,this.safe(()=>void 0)}playing(e){e!==this.on&&(this.on=e,this.safe(()=>void 0))}async break(){performance.now()/1e3}},Sb=130,Cb=class{track;laps;time=0;entries=[];onLap=()=>{};onFinish=()=>{};constructor(e,t=3){this.track=e,this.laps=t}start(e){this.time=0,this.entries=e.map(e=>{let t=e.track.s,n=t>this.track.length/2?t-this.track.length:t;return{car:e,dist:n,lastS:t,lap:1,lapStart:0,laps:[],best:n,finish:null,wrongWay:0,off:!1}})}relocate(e){let t=this.entries[e.index],n=this.track.length;t.dist+=c0(e.track.s-t.lastS+n/2,n)-n/2,t.lastS=e.track.s,t.off=!1}step(e){this.time+=e;let t=this.track.length;for(let n of this.entries){if(n.car.net)continue;let r=n.car.track.s,i=c0(r-n.lastS+t/2,t)-t/2;if(n.off=Math.abs(i)>(n.off?60:Sb),n.off)n.wrongWay=0;else if(n.lastS=r,n.dist+=i,n.wrongWay=i<-.004&&n.car.speed>4?n.wrongWay+e:0,n.dist>n.best&&(n.best=n.dist,n.finish===null&&n.best>=n.lap*t)){let e=this.time-(n.best-n.lap*t)/Math.max(n.car.speed,1);n.laps.push(e-n.lapStart),n.lapStart=e,n.lap>=this.laps?(n.finish=e,this.onFinish(n)):(n.lap++,this.onLap(n))}}}report(e,t,n,r){let i=this.entries[e.index];i.dist=t,i.lastS=e.track.s,i.lap=Math.min(this.laps,Math.max(1,Math.floor(t/this.track.length)+1)),n!==null&&i.finish===null&&(i.finish=n,i.laps=r===null?[]:[r])}order(){return[...this.entries].sort((e,t)=>e.finish!==null&&t.finish!==null?e.finish-t.finish:e.finish===null?t.finish===null?t.dist-e.dist:1:-1)}position(e){return this.order().findIndex(t=>t.car===e)+1}results(){let e=this.track.length*this.laps;return this.order().map((t,n)=>({place:n+1,index:t.car.index,player:t.car.index===0,time:t.finish??this.time+(e-t.dist)/Math.max(t.dist/Math.max(this.time,1),12),best:t.laps.length?Math.min(...t.laps):null,projected:t.finish===null}))}},wb=e=>{let t=Math.floor(e/60);return`${t}:${(e-t*60).toFixed(2).padStart(5,`0`)}`},Tb=class{posN=document.createTextNode(`6`);posS=$(`sup`,{},`TH`);posT=$(`span`,{},`/ 6`);speed=document.createTextNode(`0`);bar=$(`i`);nitro=$(`div.nitro`,{role:`meter`,"aria-label":`Nitro`},this.bar);lapN=document.createTextNode(``);lapS=$(`small`);timeN=document.createTextNode(``);timeS=$(`small`);pop=$(`div.hud-pop`);ban=$(`div.banner`);count=$(`div.count`,{"aria-live":`assertive`});root=$(`div.hud`,{hidden:!0},$(`div.hud-pos`,{},this.posN,this.posS,this.posT),$(`div.hud-speed`,{},this.speed,$(`span`,{},`km/h`),this.nitro,$(`div.nitro-label`,{},`Nitro`)),$(`div.hud-lap`,{},this.lapN,this.lapS),$(`div.hud-time`,{},this.timeN,this.timeS),this.pop,this.ban,this.count);set(e,t){e instanceof Text?e.data!==t&&(e.data=t):e.textContent!==t&&(e.textContent=t)}update(e,t,n,r,i,a){this.set(this.posN,String(n)),this.set(this.posS,(e=>e===1?`ST`:e===2?`ND`:e===3?`RD`:`TH`)(n)),this.set(this.posT,`/ `+r),this.set(this.speed,String(Math.round(e.speed*3.6))),this.bar.style.transform=`scaleX(${e.nitro.toFixed(3)})`,this.nitro.classList.toggle(`on`,e.boosting),this.set(this.lapN,`Lap ${Math.min(t.lap,i)}/${i}`),this.root.classList.toggle(`wrong`,t.off||t.wrongWay>.8),this.set(this.lapS,t.off?`Off course, R to go back`:t.wrongWay>.8?`Wrong way`:t.laps.length?`Best `+wb(Math.min(...t.laps)):``),this.set(this.timeN,wb(Math.max(0,(t.finish??a)-(t.finish===null?t.lapStart:t.lapStart-t.laps[t.laps.length-1])))),this.set(this.timeS,`Total `+wb(t.finish??a))}note=$(`div.hud-wait`);wait(e){this.note.parentNode||this.root.append(this.note),this.set(this.note,e)}toast(e){this.pop.textContent=e,vb(this.pop,`show`)}banner(e){this.ban.textContent=e,vb(this.ban,`show`)}tick(e){this.count.textContent=e,vb(this.count,`tick`)}clear(){this.pop.classList.remove(`show`),this.ban.classList.remove(`show`),this.count.classList.remove(`tick`),this.count.textContent=this.ban.textContent=this.pop.textContent=``}},Eb=[[`auto`,`Auto`],[`low`,`Low`],[`medium`,`Medium`],[`high`,`High`]],e8=[[`round`,`Round stick`],[`slider`,`Slider, auto gas`]];function t8(e,t,n){let r=t.map(([e,t])=>$(`button`,{type:`button`,"aria-pressed":`false`,onclick:()=>n(e)},t));return{root:$(`div.seg`,{role:`group`,"aria-label":e},...r),set:e=>r.forEach((n,r)=>n.setAttribute(`aria-pressed`,String(t[r][0]===e))),enable:e=>r.forEach(t=>{t.disabled=!e})}}var n8=e=>t8(`Graphics quality`,Eb,e),r8=(e,...t)=>$(`div.field`,{},$(`span.label`,{},e),...t);function i8(e,t,n){let r=t.map((e,t)=>{let r=$(`button`,{type:`button`,"aria-label":e.name,"aria-pressed":`false`,title:e.name,onclick:()=>n(t)});return r.style.setProperty(`--c`,p6(e.color)),r});return{root:$(`div.swatches`,{role:`group`,"aria-label":e},...r),set:e=>r.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(n===e))),block:e=>r.forEach((t,n)=>{t.disabled=e.includes(n)})}}function a8(e){let t=_6.map(t=>{let n=$(`button.map`,{type:`button`,"aria-pressed":`false`,title:t.blurb,onclick:()=>e(t.id)},function(e){let t=e.control.map(([e,t])=>[-e,-t]),n=t.map(e=>e[0]),r=t.map(e=>e[1]),i=Math.min(...n),a=Math.min(...r),o=Math.max(...n)-i,s=Math.max(...r)-a,c=Math.max(o,s)*.07,l=`http://www.w3.org/2000/svg`,u=document.createElementNS(l,`svg`),d=document.createElementNS(l,`path`);u.setAttribute(`viewBox`,`${i-c} ${a-c} ${o+c*2} ${s+c*2}`),u.setAttribute(`aria-hidden`,`true`);let f=e=>{let n=t[e%t.length],r=t[(e+1)%t.length];return`${((n[0]+r[0])/2).toFixed(0)} ${((n[1]+r[1])/2).toFixed(0)}`};return d.setAttribute(`d`,`M${f(0)}`+t.map((e,n)=>{let r=t[(n+1)%t.length];return`Q${r[0]} ${r[1]} ${f(n+1)}`}).join(``)+`Z`),u.append(d),u}(t),$(`span`,{},t.name));return t.card.forEach((e,t)=>n.style.setProperty(`--m${t}`,e)),n});return{root:$(`div.maps`,{role:`group`,"aria-label":`Track`},...t),set:e=>t.forEach((t,n)=>t.setAttribute(`aria-pressed`,String(_6[n].id===e))),enable:e=>t.forEach(t=>{t.disabled=!e})}}function o8(e){let t,n=t8(`Laps`,y6.map(e=>[e,String(e)]),n=>e({...t,laps:n})),r=t8(`Top speed`,b6.map(e=>[e,String(e)]),n=>e({...t,top:n})),i=t8(`Computer rivals`,x6.map(e=>[e,e?String(e):`None`]),n=>e({...t,rivals:n})),a=t8(`Item cubes`,[[1,`On`],[0,`Off`]],n=>e({...t,items:n===1}));return{nodes:[r8(`Laps`,n.root),r8(`Top speed, km/h`,r.root),r8(`Computer rivals`,i.root),r8(`Item cubes`,a.root)],set:e=>{t=e,n.set(e.laps),r.set(e.top),i.set(e.rivals),a.set(+!!e.items)},enable:e=>[n,r,i,a].forEach(t=>t.enable(e))}}var s8=class{on;mutes=[];quals=[];sticks=[];flagSets=[];body=$(`tbody`);title=$(`h2`);line=$(`p`);again;toGroup;toMenu;restart;pauseTitle=$(`h2`,{},`Paused`);cards;soloRules;myCar;paints;names=[];groupName;friendsBody=$(`div.stack`);groupCards;groupRules;groupFlags;look={name:``,paint:0,flag:0};rules;open=null;from=`menu`;el;loading=$(`div.loading`,{hidden:!0,role:`status`},`Loading`);root;constructor(e,t,n){this.on=e;let r=(e,t,n=``)=>$(`button.btn`+n,{type:`button`,onclick:t},e),i=()=>{let t=r(``,()=>this.setMuted(e.mute()));return this.mutes.push(t),t},a=()=>{let t=n8(e.quality);return this.quals.push(t),r8(`Graphics`,t.root)},o=()=>{let t=t8(`Touch steering`,e8,e.stick);this.sticks.push(t);let n=r8(`Steering`,t.root);return n.classList.add(`touch-only`),n},s=()=>{let e=i8(`Flag`,f6,e=>this.setLook({...this.look,flag:e},!0));return this.flagSets.push(e),e},c=(e,...t)=>$(`section.screen.panel`,{hidden:!0,"aria-label":e},$(`header`,{},$(`h2`,{},e),r(`Back`,()=>this.back(),`.quiet`)),...t),l=(e,t)=>[$(`b`,{},e),$(`span`,{},t)];this.cards=a8(t=>e.rules({...this.rules,map:t}));let u=$(`section.screen.menu`,{"aria-label":`Start page`},$(`div.turn-hint`,{},`Turn your phone sideways`),$(`header`,{},$(`h1`,{},`SCRAPDASH`),$(`button.gear`,{type:`button`,"aria-label":`Settings`,title:`Settings`,onclick:()=>this.show(`settings`)},function(){let e=`http://www.w3.org/2000/svg`,t=document.createElementNS(e,`svg`),n=document.createElementNS(e,`path`),r=[];for(let e=0;e<8;e++)for(let[t,n]of[[-.3,34],[-.19,47],[.19,47],[.3,34]]){let i=(e+t)/8*Math.PI*2;r.push(`${(Math.sin(i)*n).toFixed(1)} ${(-Math.cos(i)*n).toFixed(1)}`)}return t.setAttribute(`viewBox`,`-50 -50 100 100`),t.setAttribute(`aria-hidden`,`true`),n.setAttribute(`d`,`M${r.join(`L`)}ZM15 0A15 15 0 1 0 -15 0A15 15 0 1 0 15 0Z`),n.setAttribute(`fill-rule`,`evenodd`),t.append(n),t}())),$(`nav`,{},r(`Play`,()=>this.show(`setup`),`.main`),r(`Play with friends`,()=>this.show(`friends`))));this.paints=i8(`Paint`,d6,e=>this.setLook({...this.look,paint:e},!0));let d=t=>{let n=$(`input`,{type:`text`,maxlength:`16`,id:t,autocomplete:`off`,placeholder:`Driver`,oninput:()=>{this.look={...this.look,name:n.value.trim().slice(0,16)},e.look(this.look)}});return this.names.push(n),n};this.myCar=$(`div.stack`,{},r8(`Paint`,this.paints.root),r8(`Flag`,s().root),$(`div.field`,{},$(`label.label`,{for:`driver-name`},`Name for friends`),d(`driver-name`))),this.soloRules=o8(e.rules);let f=c(`New race`,r8(`Track`,this.cards.root),...this.soloRules.nodes,$(`div.go`,{},r(`Start`,e.race,`.main`)));f.classList.add(`wide`,`setup`);let p=c(`Settings`,a(),r8(`Sound`,i()),o(),this.myCar,...n?[$(`div.row`,{},r(`Graphics Lab`,e.lab),r(`Demo mode`,e.demo))]:[],$(`div.keys`,{},...l(`W A S D or arrows`,`Drive`),...l(`Space`,`Drift, fills nitro`),...l(`Shift`,`Nitro`),...l(`E`,`Use item`),...l(`R`,`Back on the road`),...l(`Esc`,`Pause`),...l(`M`,`Sound on or off`)));this.groupCards=a8(t=>e.rules({...this.rules,map:t})),this.groupRules=o8(e.rules),this.groupFlags=s(),this.groupName=$(`div.field`,{},$(`label.label`,{for:`group-name`},`Your name`),d(`group-name`));let m=c(`Play with friends`,this.friendsBody);m.classList.add(`wide`),this.restart=r(`Restart race`,e.restart);let h=$(`section.screen.pause`,{hidden:!0,"aria-label":`Paused`},this.pauseTitle,$(`div.row`,{},r(`Resume`,e.resume,`.main`),this.restart,r(`Settings`,()=>this.show(`settings`)),r(`Quit to menu`,e.quit)));this.again=r(`Race again`,e.restart,`.main`),this.toGroup=r(`Back to group`,e.backToGroup,`.main`),this.toMenu=r(`Main menu`,e.quit);let g=$(`section.screen.results`,{hidden:!0,"aria-label":`Results`},this.title,this.line,$(`table.results`,{},$(`thead`,{},$(`tr`,{},...[``,`Driver`,`Best lap`].map(e=>$(`th`,{},e)),$(`th.n`,{},`Time`))),this.body),$(`div.row`,{},this.again,this.toGroup,this.toMenu));this.el={menu:u,setup:f,settings:p,friends:m,pause:h,results:g},this.root=[...Object.values(this.el),this.loading],this.setMuted(t),this.setShared(!1)}setMuted(e){for(let t of this.mutes)t.textContent=e?`Sound is off`:`Sound is on`}setQuality(e){for(let t of this.quals)t.set(e)}setStick(e){for(let t of this.sticks)t.set(e)}setRules(e){this.rules=e,this.cards.set(e.map),this.soloRules.set(e),this.groupCards.set(e.map),this.groupRules.set(e)}setLook(e,t=!1){this.look=e,this.paints.set(e.paint);for(let t of this.flagSets)t.set(e.flag);for(let t of this.names)document.activeElement!==t&&(t.value=e.name);t&&this.on.look(e)}get current(){return this.open}back(){this.show(this.from)}show(e){let t=this.open;(e===`menu`||e===`pause`)&&(this.from=e),this.myCar.hidden=this.from===`pause`,this.open=e;for(let t in this.el)this.el[t].hidden=t!==e;e?(this.el[e].querySelector(`.main:not([hidden])`)??this.el[e].querySelector(`header button`))?.focus({preventScroll:!0,focusVisible:!1}):document.activeElement?.blur?.(),e===`setup`||e===`settings`||e===`friends`?this.on.view(e):t&&e===`menu`&&this.on.view(null)}setShared(e){this.pauseTitle.textContent=e?`Race goes on`:`Paused`,this.restart.hidden=e,this.again.hidden=this.toMenu.hidden=e,this.toGroup.hidden=!e}drawn=``;drawFriends(e){let t=JSON.stringify(e);if(t===this.drawn)return;this.drawn=t;let n=$(`input`,{type:`text`,id:`group-code`,maxlength:`80`,autocomplete:`off`,autocapitalize:`none`,placeholder:`Code or link`}),r=()=>{n.value.trim()&&this.on.joinGroup(n.value)};n.addEventListener(`keydown`,e=>{e.key===`Enter`&&r()});let i=this.friendsBody.querySelector(`#group-code`);i&&(n.value=i.value);let a=i&&document.activeElement===i,o=[];e.problem&&o.push($(`p.note`,{role:`alert`},e.problem)),e.busy?o.push($(`p`,{role:`status`},e.busy)):(e.open?.length&&o.push(r8(`Open groups`,$(`div.stack`,{},...e.open.map(e=>$(`button.btn.group`,{type:`button`,onclick:()=>this.on.joinGroup(e.code)},$(`b`,{},`${e.by}'s group`),$(`span`,{},`${((e,t,n)=>`${e} ${e===1?t:n}`)(e.count,`player`,`players`)}${e.busy?`, racing`:``}`)))))),o.push($(`div.row`,{},$(`button.btn.main`,{type:`button`,onclick:()=>this.on.createGroup()},`New group`))),o.push($(`div.field`,{},$(`label.label`,{for:`group-code`},`Got a code or link?`),$(`div.row.tight`,{},n,$(`button.btn`,{type:`button`,onclick:r},`Join`))))),this.friendsBody.replaceChildren(...o),a&&n.focus()}drawGroup(e,t,n=!1){let r=JSON.stringify([n,e.code,e.rules,e.race?.id,e.players.map(e=>[e.id,e.name,e.flag,e.inRace])]);if(r===this.drawn)return;this.drawn=r;let i=e.leads,a=!!e.race,o=$(`button.btn.main`,{type:`button`,onclick:()=>this.on.startGroup()},`Start race`),s=$(`button.btn`,{type:`button`,onclick:()=>{let e=e=>{s.textContent=e,setTimeout(()=>{s.textContent=`Copy link`},1800)};navigator.clipboard?.writeText(t).then(()=>e(`Copied`),()=>{c.select(),e(`Copy the marked text`)})}},`Copy link`),c=$(`input`,{type:`text`,readonly:!0,"aria-label":`Link to this group`});c.value=t,this.groupCards.enable(i),this.groupRules.enable(i),this.groupFlags.block(e.players.filter(e=>!e.me).map(e=>e.flag));let l=this.groupName.contains(document.activeElement);this.friendsBody.replaceChildren(...t?[$(`div.row.tight`,{},c,s)]:[],$(`p`,{},`Code `,$(`b.code`,{},e.code),t?`. Friends open the link, or type the code under Play with friends.`:`. Friends open the game here and type it under Play with friends.`),...n?[$(`p.note`,{role:`status`},`Nobody else is here yet. Check the code and that your friend has the group open. If you still do not meet, one of you should switch between Wi-Fi and mobile data: some networks block direct connections.`)]:[],$(`ul.players`,{},...e.players.map((t,n)=>{let r=$(`i`);return r.style.background=p6(f6[t.flag].color),$(`li`,{},r,t.name+(t.me?` (you)`:``),$(`span`,{},n===0?`leads`:a&&t.inRace===e.race?.id?`racing`:``))})),$(`div.row`,{},...i?[o]:[$(`p.note`,{role:`status`},a?`A race is on. You join the next one.`:`${e.leader?.name??`The leader`} chooses the settings and starts the race.`)],$(`button.btn`,{type:`button`,onclick:()=>this.on.leaveGroup()},`Leave group`)),this.groupName,r8(`Your flag`,this.groupFlags.root),r8(`Track`,this.groupCards.root),...this.groupRules.nodes),l&&this.groupName.querySelector(`input`).focus()}fillResults(e,t,n){let r=e.results().filter(t=>e.entries[t.index].dist>-1e4),i=r.find(e=>e.player);this.title.textContent=i.place===1?`You won`:`You finished ${[``,``,`second`,`third`,`fourth`,`fifth`,`sixth`,`seventh`,`eighth`][i.place]}`,this.line.textContent=n!==null&&i.best!==null&&i.best<=n?`New best lap here: ${wb(i.best)}`:n===null?``:`Your best lap here is ${wb(n)}`,this.body.replaceChildren(...r.map(e=>$(e.player?`tr.me`:`tr`,{},$(`td`,{},String(e.place)),$(`td`,{},e.player?`You`:t[e.index].name),$(`td`,{},e.best?wb(e.best):`-`),$(e.projected?`td.n.proj`:`td.n`,{},e.projected?`Still racing`:wb(e.time)))))}},c8=class{state;test;toggles=new Map;info=$(`span`);picker;result=$(`div.speed`,{hidden:!0});root;constructor(e,t,n){this.state=e,this.test=t;let r=t=>()=>{for(let n of ny)e[n.id]=t;this.sync()};this.picker=n8(n),this.root=$(`aside.lab`,{hidden:!0,"aria-label":`Graphics Lab`},$(`header`,{},`Graphics Lab`,this.info),$(`div.row`,{},$(`button.btn`,{type:`button`,onclick:r(!1)},`All off`),$(`button.btn`,{type:`button`,onclick:r(!0)},`All on`)),...ny.map(t=>{let n=$(`button.tog`,{type:`button`,role:`switch`,onclick:()=>{e[t.id]=!e[t.id],this.sync()}},t.name);return this.toggles.set(t.id,n),n}),this.picker.root,$(`button.btn.test`,{type:`button`,onclick:()=>this.test()},`Speed test, 25 seconds`),this.result),this.root.addEventListener(`pointerup`,()=>setTimeout(()=>document.activeElement?.blur?.())),this.sync()}sync(){for(let[e,t]of this.toggles)t.setAttribute(`aria-checked`,String(this.state[e]&&!t.disabled))}setQuality(e,t){this.picker.set(e);for(let[e,n]of this.toggles)n.disabled=t.includes(e);this.sync()}showTest(e){this.result.replaceChildren(...e.map(e=>$(`div`,{},...e.map(e=>$(`span`,{},e))))),this.result.hidden=!1,this.root.hidden=!1,this.root.classList.add(`tested`),this.result.append($(`button.btn`,{type:`button`,onclick:()=>{this.result.hidden=!0,this.root.classList.remove(`tested`)}},`Done`))}setInfo(e){this.info.textContent!==e&&(this.info.textContent=e)}toggle(){this.root.hidden=!this.root.hidden}},l8=50,u8=e=>{let t=t=>Math.round((e>>t&255)*.8)<<t;return t(16)|t(8)|t(0)},d8=(e,[t,n,r],i)=>e.bar(X.steel,i,[t,n+.04,r],.016,6).sphere(X.chrome,.035,[t,n+.05,r],8);function f8(e,[t,n,r],i=1){let a=(e,a,o)=>[t+e*i,n+a*i,r+o*i];e.box(X.iron,[.42*i,.34*i,.86*i],a(0,0,0));for(let t of[-1,1]){e.box(X.steel,[.24*i,.3*i,.8*i],a(t*.25,.2,0),[0,0,-t*.75]),e.box(X.chrome,[.17*i,.12*i,.78*i],a(t*.37,.33,0),[0,0,-t*.75],.04);for(let n=0;n<4;n++){let r=-.3+n*.2;e.tube(X.chrome,[a(t*.38,.14,r),a(t*.56,.12,r-.02),a(t*.62,-.06,r-.12),a(t*.6,-.2,r-.3)],.042*i,10,8),e.cyl(Y(0xb3261b,0,.6,.1),.018*i,.1*i,a(t*.43,.42,r),[0,0,-t*.75],6)}}e.box(X.steel,[.3*i,.16*i,.6*i],a(0,.34,0)),e.box(X.chrome,[.34*i,.22*i,.56*i],a(0,.51,0),[0,0,0],.07);for(let t=0;t<6;t++)e.box(X.chrome,[.36*i,.235*i,.025*i],a(0,.51,-.23+t*.092));e.wedge(X.chrome,[.36*i,.22*i,.5*i],[1.05,.86],[0,.03*i],a(0,.73,.02)),e.box(X.black,[.3*i,.12*i,.03*i],a(0,.75,.27));for(let t of[-1,0,1])e.cyl(Y(0xb3261b,.4,.4,.1),.045*i,.02*i,a(t*.1,.75,.29),[Math.PI/2,0,0],10);e.cyl(X.chrome,.13*i,.05*i,a(0,.5,.34),[Math.PI/2,0,0],18),e.cyl(X.steel,.15*i,.05*i,a(0,.02,.48),[Math.PI/2,0,0],18),e.box(X.rubber,[.05*i,.5*i,.04*i],a(.12,.26,.42)),e.box(X.rubber,[.05*i,.5*i,.04*i],a(-.12,.26,.42))}function p8(e,[t,n,r],i=5916210,a=0xcfa94a){e.box(X.leather,[.5,.75,.13],[t,n+.18,r-.25],[-.15,0,0],.05),e.box(X.leather,[.5,.12,.5],[t,n-.14,r],[0,0,0],.05),e.wedge(Y(i,0,.9,0),[.38,.46,.26],[1.15,1],[0,0],[t,n+.16,r-.06]);for(let a of[-1,1])e.bar(Y(i,0,.9,0),[t+a*.23,n+.3,r],[t+a*.12,n+.14,r+.42],.06);e.sphere(Y(a,.1,.35,.15),.155,[t,n+.54,r],14),e.box(X.glass,[.24,.09,.1],[t,n+.55,r+.1],[0,0,0],.03),e.torus(X.black,.15,.018,[t,n+.16,r+.46],[.5,0,0])}function m8(e,t,n,r,i,a,o=.15,s=2.6,c=6){let l=new dc(a,.035,1,1,1,c*2),u=l.attributes.position;for(let e=0;e<u.count;e++){let t=o+(u.getZ(e)+.5)*(s-o),n=i+u.getY(e);u.setXYZ(e,u.getX(e),Math.sin(t)*n,Math.cos(t)*n)}l.computeVertexNormals(),l.index.array.reverse(),l.computeVertexNormals(),e.add(l,t,[n,i*.86,r])}var h8=(e,t,n=.11)=>e.cyl(X.iron,[n*.75,n*1.12],.13,[t[0],t[1],t[2]-.05],[Math.PI/2,0,0],14).cyl(X.head,n,.03,[t[0],t[1],t[2]+.012],[Math.PI/2,0,0],14),g8=(e,t,n,r,i=.2,a=.1)=>e.box(X.iron,[i+.06,a+.06,.08],[t,n,r+.03]).box(X.tail,[i,a,.05],[t,n,r-.02],[0,0,0],.02),_8=(e,t,n,r=.2)=>({p:[e,t,n],d:[0,r,-1]}),v8=(e,t,n,r,i,a=r,o=i)=>[{x:e,z:t,r,w:i},{x:-e,z:t,r,w:i},{x:e,z:n,r:a,w:o},{x:-e,z:n,r:a,w:o}],y8={name:`YOU`,tint:`#35b8b0`,body:function(e=1806218){let t=new Z,n=Y(e,.25,.5,.62),r=Y(u8(e),.25,.55,.8),i=X.rusty;t.box(X.iron,[1.05,.1,3.3],[0,.42,-.05]),t.wedge(n,[1.06,.36,1.35],[.8,.94],[0,-.05],[0,.63,1.2]),t.wedge(r,[.8,.3,.42],[.75,.5],[0,-.07],[0,.6,1.98]),t.box(X.black,[.56,.16,.03],[0,.6,2.19],[-.2,0,0]);for(let e=0;e<5;e++)t.box(X.steel,[.03,.17,.04],[-.2+e*.1,.6,2.2],[-.2,0,0],.008);for(let e of[-1,1]){t.wedge(e>0?n:r,[.09,.44,1.35],[.8,.88],[-e*.03,0],[e*.6,.68,-.12]),t.box(i,[.03,.2,.5],[e*.655,.66,-.3],[0,0,e*.06]);for(let n=0;n<5;n++)t.cyl(X.steel,.016,.02,[e*.68,.74,-.5+n*.1],[0,0,Math.PI/2],6);t.box(X.iron,[.16,.07,1.7],[e*.72,.42,-.1])}t.wedge(n,[1.02,.12,.4],[.9,.6],[0,-.03],[0,.88,.45]),t.wedge(n,[1.1,.34,.95],[.86,.85],[0,.03],[0,.66,-1.2]),t.cyl(Y(9252636,.3,.5,.7),.19,.78,[0,.98,-1.12],[0,0,Math.PI/2],18);for(let e of[-1,1])t.torus(X.black,.195,.015,[e*.22,.98,-1.12],[0,Math.PI/2,0]);t.box(Y(9075284,0,.9,.2),[.42,.2,.26],[0,1.23,-1.05],[.1,.2,0],.06);let a=X.rusty,o=.034;t.bars(a,[.56,.86,.5],[.44,1.56,.02],o).bars(a,[.44,1.56,.02],[.44,1.6,-.62],o).bars(a,[.44,1.6,-.62],[.54,.62,-.8],o).bars(a,[.44,1.6,-.62],[.42,.8,-1.62],o).bars(a,[.55,1.05,-.72],[.52,1.1,.35],.026),t.bar(a,[-.44,1.56,.02],[.44,1.56,.02],o).bar(a,[-.44,1.6,-.62],[.44,1.6,-.62],o).bar(a,[-.44,1.6,-.62],[.5,.8,-.78],.024).bar(a,[.44,1.56,.02],[-.44,1.6,-.62],.024),t.box(r,[.8,.03,.5],[0,1.6,-.3],[.04,0,.02]);for(let e of[-.33,-.11,.11,.33])h8(t,[e,1.68,.06],.085);p8(t,[0,.72,-.28]),f8(t,[0,.86,1.06],.98);for(let e of[-1,1])for(let n of[0,1]){let r=.74+n*.1,i=.56+n*.13;t.tube(X.chrome,[[e*.6,.66,.85-n*.24],[e*r,i,.42],[e*r,i,-.5],[e*(.62+n*.05),.9+n*.07,-1.15],[e*(.26+n*.23),1+n*.05,-1.62],[e*(.26+n*.23),1.08+n*.05,-2]],.05,34,10),t.cyl(X.steel,[.072,.062],.2,[e*(.26+n*.23),1.08+n*.05,-1.98],[-Math.PI/2+.2,0,0],14),t.cyl(X.black,.055,.012,[e*(.26+n*.23),1.1+n*.05,-2.085],[-Math.PI/2+.2,0,0],12)}for(let e of[-1,1]){for(let[n,r,i]of[[1.42,.78,.46],[-1.36,.74,.55]])t.bar(X.iron,[e*.35,.44,n+.25],[e*r,i-.04,n],.03).bar(X.iron,[e*.35,.44,n-.25],[e*r,i-.04,n],.03),t.bar(Y(0xd6a21e,.2,.45,.3),[e*.42,.96,n-.08],[e*(r-.05),i,n],.05).bar(X.chrome,[e*.42,1,n-.08],[e*.52,.8,n-.05],.028);m8(t,e>0?r:n,e*1.02,1.42,.6,.4,.7,2.5,5),m8(t,e>0?n:i,e*1.03,-1.36,.72,.5,.6,2.5,6),h8(t,[e*.42,.72,2.12],.13),g8(t,e*.56,.72,-1.74,.17,.1)}return t.tube(X.steel,[[-.72,.42,1.95],[-.5,.42,2.36],[.5,.42,2.36],[.72,.42,1.95]],.045).tube(X.steel,[[-.46,.42,2.36],[-.36,.84,2.34],[.36,.84,2.34],[.46,.42,2.36]],.035),t.tube(i,[[-.74,.5,-1.62],[-.5,.5,-1.92],[.5,.5,-1.92],[.74,.5,-1.62]],.045),t.box(i,[.5,.2,.03],[0,.66,-1.72],[.1,0,0]),d8(t,[-.52,2.98,-1.78],[-.5,.8,-1.55]),t.build()},rim:Y(0x9a8f80,.9,.4,.45),spokes:6,wheels:v8(.98,1.42,-1.36,.47,.4,.57,.54),exhausts:[_8(-.49,1.14,-2.1),_8(-.26,1.09,-2.1),_8(.26,1.09,-2.1),_8(.49,1.14,-2.1)],flag:[-.52,2.98,-1.78],mass:1,half:[2.15,1.12]},b8=[{flag:[-.7,3.05,-2.3],name:`PLOWJAW`,tint:`#d9782a`,body:function(){let e=new Z,t=Y(0xc0661c,.2,.55,.7),n=X.rusty;e.box(X.iron,[1.2,.16,4.1],[0,.55,0]),e.wedge(t,[1.5,.5,1.35],[.9,.95],[0,-.03],[0,.88,1.15]),e.wedge(t,[1.56,.42,1.2],[1,1],[0,0],[0,.84,-.05]),e.wedge(t,[1.46,.56,1.15],[.82,.66],[0,-.06],[0,1.32,-.1]),e.wedge(X.glass,[1.36,.4,1.17],[.84,.72],[0,-.06],[0,1.33,-.1]);for(let r of[-1,1])e.box(r>0?t:n,[.08,.46,1.6],[r*.74,.9,-1.45]),e.cyl(X.chrome,.07,1.5,[r*.62,1.45,-.78],[.08,0,0],14).cyl(X.black,.055,.02,[r*.62,2.2,-.72],[.08,0,0],12),m8(e,n,r*.95,1.3,.66,.36,.5,2.6),h8(e,[r*.55,1,1.86],.12),g8(e,r*.62,.86,-2.24),e.bar(X.steel,[r*.5,.6,1.8],[r*.6,.55,2.35],.06);e.box(t,[1.5,.4,.07],[0,.88,-2.2]),e.box(X.iron,[1.4,.06,1.5],[0,.72,-1.45]),e.cyl(Y(5069370,.3,.6,.6),.27,.8,[-.3,1.14,-1.55],[0,0,0],16).cyl(n,.27,.8,[.32,1.14,-1.75],[0,0,0],16),e.cyl(X.rubber,.42,.26,[.1,1.05,-1.05],[.3,0,.2],20),e.box(Y(0xb09a62,.5,.6,.7),[2.1,.62,.09],[0,.6,2.42],[-.18,0,0]).box(X.steel,[2.14,.08,.16],[0,.32,2.5]);for(let t=0;t<7;t++)e.cone(X.steel,.06,.32,[-.9+t*.3,.36,2.66],[Math.PI/2,0,0]);return d8(e,[-.7,3.05,-2.3],[-.72,1,-2.1]),e.build()},rim:X.rusty,spokes:5,wheels:v8(.95,1.3,-1.35,.54,.4),exhausts:[{p:[-.62,2.22,-.72],d:[0,1,-.6]},{p:[.62,2.22,-.72],d:[0,1,-.6]}],mass:1.35,half:[2.4,1.05]},{flag:[-.74,2.75,-2.3],name:`MOTHER RUST`,tint:`#c23a30`,body:function(){let e=new Z,t=Y(7151386,.35,.42,.6),n=Y(0xb9ab8c,.2,.6,.6);e.box(X.iron,[1.4,.12,4.3],[0,.4,0]),e.wedge(t,[1.78,.42,1.8],[.92,.98],[0,-.03],[0,.7,1.25]),e.wedge(t,[1.8,.44,1.5],[.95,1],[0,0],[0,.7,-.35]),e.wedge(t,[1.78,.42,1.2],[.9,.92],[0,.05],[0,.72,-1.65]),e.wedge(t,[1.56,.46,1.7],[.74,.5],[0,-.12],[0,1.12,-.45]),e.wedge(X.glass,[1.5,.34,1.74],[.79,.62],[0,-.09],[0,1.1,-.45]);for(let t of[-.28,.28])e.box(n,[.2,.012,1.75],[t,.93,1.25],[.01,0,0]);f8(e,[0,.72,1.2],.8);for(let n of[-1,1]){for(let t=0;t<4;t++)e.tube(X.chrome,[[n*.8,.62,1.3-t*.18],[+n,.56,1.2-t*.18],[n*(1+t*.012),.36,.9-t*.18]],.045,8,8);e.cyl(X.chrome,.075,1.6,[+n,.34,-.1],[Math.PI/2,0,0],12),h8(e,[n*.66,.7,2.14],.12),h8(e,[n*.4,.7,2.14],.1),g8(e,n*.55,.75,-2.26,.46,.09),m8(e,t,n*.93,-1.4,.68,.34,.45,2.6);for(let t=0;t<6;t++)e.cone(X.steel,.045,.28,[n*.56,1.44,-.05-t*.16],[0,0,-n*.5])}return e.box(X.chrome,[1.7,.12,.12],[0,.46,2.2]).box(X.chrome,[1.7,.12,.12],[0,.5,-2.3]),e.box(X.black,[1.3,.2,.04],[0,.7,2.13]),e.box(t,[1.7,.04,.34],[0,1.24,-2.1],[-.18,0,0]).bars(X.iron,[.6,.9,-2],[.6,1.23,-2.1],.03),d8(e,[-.74,2.75,-2.3],[-.72,.85,-2.05]),e.build()},rim:X.chrome,spokes:5,wheels:v8(.92,1.35,-1.4,.42,.32,.5,.42),exhausts:[_8(-1,.34,-.95,0),_8(1,.34,-.95,0)],mass:1.1,half:[2.25,1.02]},{flag:[-.7,3.5,-2],name:`TIN PRIEST`,tint:`#a9a68f`,body:function(){let e=new Z,t=Y(9276028,.75,.5,.65),n=Y(5135156,.2,.7,.6),r=X.rusty;e.box(X.iron,[1.4,.16,4],[0,.55,0]),e.wedge(t,[1.8,1.45,2.7],[.86,.95],[0,0],[0,1.4,-.55]),e.wedge(n,[1.72,.62,.95],[.9,.7],[0,-.14],[0,.98,1.32]),e.wedge(X.glass,[1.56,.5,.3],[.88,.5],[0,-.1],[0,1.6,.82]);for(let t=0;t<7;t++)e.box(r,[.05,.56,.05],[-.66+t*.22,1.58,.93],[-.28,0,0],.01);for(let t of[-1,1]){e.box(n,[.05,.6,1.1],[t*.9,1.15,-.9],[0,0,t*.08]).box(r,[.05,.5,.8],[t*.87,1.5,.1],[.05,0,t*.08]),e.box(X.glass,[.04,.12,.7],[t*.86,1.85,-.9],[0,0,t*.09]);for(let n=0;n<8;n++)e.cyl(X.steel,.022,.04,[t*.935,.92,-1.38+n*.14],[0,0,Math.PI/2],6);h8(e,[t*.56,1,1.78],.14),g8(e,t*.68,1.05,-1.95,.14,.26),m8(e,n,t*.96,1.25,.64,.32,.4,2.7),m8(e,r,t*.96,-1.3,.64,.32,.4,2.7),e.cyl(X.chrome,.06,.8,[t*.82,.5,-1.7],[Math.PI/2,0,0],12)}for(let t of[-.4,.4])e.cyl(Y(0xc9a13a,.4,.5,.5),[.09,.3],.5,[t,2.34,.05],[Math.PI/2,0,0],16).cyl(X.black,.26,.02,[t,2.34,.3],[Math.PI/2,0,0],16);for(let t of[-.25,.25])e.bar(r,[t,.8,-2],[t,2.16,-1.9],.025);for(let t=0;t<6;t++)e.bar(r,[-.25,.95+t*.22,-1.99],[.25,.95+t*.22,-1.99],.02);e.box(X.steel,[1.9,.2,.12],[0,.6,1.92]);for(let t=0;t<6;t++)e.cone(X.bone,.05,.26,[-.7+t*.28,.76,1.98],[.7,0,0]);return d8(e,[-.7,3.5,-2],[-.7,1.9,-1.7]),e.build()},rim:X.iron,spokes:8,wheels:v8(.95,1.25,-1.3,.5,.36),exhausts:[_8(-.82,.5,-2.12),_8(.82,.5,-2.12)],mass:1.3,half:[2.05,1.02]},{flag:[-.72,2.95,-2.35],name:`NEEDLE`,tint:`#e0b92f`,body:function(){let e=new Z,t=Y(0xc9a227,.3,.4,.45),n=Y(2500652,.4,.5,.3);e.wedge(t,[.72,.42,2.6],[.6,.94],[0,-.05],[0,.6,.95]),e.cyl(t,[.05,.3],.9,[0,.58,2.65],[Math.PI/2,0,0],14),e.wedge(t,[1,.5,1.4],[.7,.85],[0,.04],[0,.68,-.8]),e.box(n,[.5,.04,.9],[0,.88,1.3]),p8(e,[0,.7,-.15],2894896,0x9c2a1c),e.cyl(X.steel,[.36,.42],1.5,[0,1.12,-1.45],[Math.PI/2,0,0],22).cyl(X.chrome,[.42,.36],.24,[0,1.12,-.64],[Math.PI/2,0,0],22),e.cyl(X.black,.33,.04,[0,1.12,-.55],[Math.PI/2,0,0],20).cyl(X.iron,[.3,.36],.3,[0,1.12,-2.28],[Math.PI/2,0,0],20);for(let t=0;t<9;t++){let n=t/9*6.283;e.box(X.chrome,[.05,.28,.02],[Math.sin(n)*.17,1.12+Math.cos(n)*.17,-.52],[0,0,-n])}for(let n of[-1,1])e.bars(X.steel,[.2,.62,2],[.82,.44,2.05],.028),e.bars(X.steel,[.2,.6,1.7],[.82,.44,2.05],.028),e.wedge(t,[.42,.36,1.1],[.6,.7],[0,0],[n*.52,.68,-.9]),e.bar(X.chrome,[n*.3,.9,-.4],[n*.3,1.42,-.62],.03),g8(e,n*.42,.72,-1.72,.14,.14),h8(e,[n*.3,.84,1.75],.09),e.box(t,[.05,.62,.7],[n*.78,1.42,-2],[-.25,0,0]);return e.bar(X.chrome,[-.3,1.42,-.62],[.3,1.42,-.62],.03),e.box(t,[1.6,.05,.5],[0,1.72,-2.1],[-.14,0,0]),d8(e,[-.72,2.95,-2.35],[-.7,1.6,-2.05]),e.build()},rim:X.chrome,spokes:12,wheels:v8(.92,2.05,-1.2,.38,.24,.6,.56),exhausts:[_8(0,1.12,-2.45,0)],mass:.85,half:[2.5,1.05]},{flag:[-.8,3.2,-2.75],name:`SIX-TOE`,tint:`#5f86b3`,body:function(){let e=new Z,t=Y(3625067,.25,.5,.7),n=Y(0xc7bfa8,.1,.7,.5),r=X.rusty;e.box(X.iron,[1.1,.2,5],[0,.6,-.2]),e.wedge(t,[1.6,.95,1.05],[.9,.78],[0,-.05],[0,1.2,.95]),e.wedge(X.glass,[1.5,.42,1.09],[.92,.84],[0,-.03],[0,1.44,.95]),e.wedge(t,[1.3,.56,.95],[.85,.95],[0,-.02],[0,.98,1.85]),e.box(X.chrome,[.9,.44,.04],[0,.98,2.34]);for(let t=0;t<7;t++)e.box(X.black,[.04,.4,.05],[-.36+t*.12,.98,2.35],[0,0,0],.008);e.cyl(n,.6,2.3,[0,1.36,-1.35],[Math.PI/2,0,0],24);for(let t of[-.4,-1.35,-2.3])e.torus(r,.61,.035,[0,1.36,t]);e.sphere(n,.58,[0,1.36,-2.42],18);for(let n of[-1,1])e.cyl(X.chrome,.085,1.9,[n*.78,1.6,.3],[-.04,0,0],14).cyl(X.steel,.12,.7,[n*.78,1.3,.3],[-.04,0,0],14).cyl(X.black,.07,.02,[n*.78,2.56,.26],[0,0,0],12),m8(e,t,n*.9,1.75,.66,.36,.4,2.7),e.box(r,[.4,.05,2.2],[n*.9,1.26,-1.55]).box(r,[.4,.4,.04],[n*.9,.95,-2.66],[.2,0,0]),h8(e,[n*.62,1.02,2.3],.13),g8(e,n*.42,.72,-2.72,.24,.12),e.bar(r,[n*.5,.75,-.2],[n*.52,1.3,-.2],.04);e.box(X.steel,[1.8,.26,.14],[0,.6,2.42]),e.box(X.iron,[1,.1,.12],[0,.72,-2.68]);for(let t of[-.45,0,.45])h8(e,[t,1.76,1.2],.09);return d8(e,[-.8,3.2,-2.75],[-.85,1.2,-2.5]),e.build()},rim:Y(0xa39b88,.8,.5,.6),spokes:6,wheels:[...v8(.92,1.75,-1.1,.5,.38),{x:.92,z:-2.1,r:.5,w:.38},{x:-.92,z:-2.1,r:.5,w:.38}],exhausts:[{p:[-.78,2.58,.26],d:[0,1,-.6]},{p:[.78,2.58,.26],d:[0,1,-.6]}],mass:1.5,half:[2.6,1]}],x8=new W,S8=new sn,C8=new H,w8=new H,T8=new dr,E8=new Map;function ex(e,t,n){let r=E8.get(e+t);return r||(Z.light=t,r=n(),Z.light=!1,E8.set(e+t,r)),r}var tx=typeof matchMedia<`u`&&matchMedia(`(pointer: coarse)`).matches,nx=class{car;group=new ii;wheels;body;fullBody;lightBody;fullWheel;simpleWheel;flag;cloth={value:new G};wind={value:new H};constructor(e,t,n,r,i=0xd9230f){this.car=e;let a=e.spec.name,o=a+(r??``);this.fullBody=ex(o,!1,()=>e.spec.body(r)),this.lightBody=ex(o,!0,()=>e.spec.body(r));let s=this.body=new gs(this.fullBody,t);s.castShadow=s.receiveShadow=!0,this.fullWheel=ex(a+` wheel`,tx,()=>vv(e.spec.rim,e.spec.spokes)),this.simpleWheel=ex(a+` simple`,!1,()=>function(e,t){let n=new Z,r=[0,0,Math.PI/2];n.cyl(X.rubber,.92,.96,[0,0,0],r,18);for(let e=0;e<16;e++){let t=(e+.25)/16*Math.PI*2;n.box(X.rubber,[.9,.15,.17],[0,Math.cos(t)*.93,Math.sin(t)*.93],[t,0,0],0)}for(let i of[-1,1]){n.cyl(e,[.56,.56],.05,[i*.47,0,0],r,12);for(let r=0;r<t;r++){let a=r/t*Math.PI*2;n.box(e,[.07,.4,.13],[i*.5,Math.cos(a)*.32,Math.sin(a)*.32],[a,0,0],0)}}return n.build()}(e.spec.rim,e.spec.spokes)),this.wheels=new ec(this.fullWheel,n,e.spec.wheels.length),this.wheels.castShadow=this.wheels.receiveShadow=!0,this.wheels.customDepthMaterial=yv,this.wheels.boundingSphere=new Ea(new H(0,.6,0),4),this.group.add(s,this.wheels),this.cloth.value.set(i),this.flag=function(e,t){let n=new _u(1,1,34,16).translate(.5,-.5,0),r=l0(8),i=n.attributes.position,a=[.93,.96,.9,.94,.88,.62,.86,.97,1,.95,.98,.9,.52,.8,.86,.78,.7];for(let e=0;e<i.count;e++){let t=Math.floor(e/35),n=i.getX(e);i.setX(e,n*(1+(a[t]+(r()-.5)*.03-1)*n*n))}let o=`
      uniform vec3 uWind; varying vec2 vCloth;
      vec3 flagPos(vec2 q) {
        float sp = length(uWind), k = clamp(sp / 26.0, 0.0, 1.0);
        vec3 dir = uWind / max(sp, 0.01);
        // Gravity bends the cloth down when the air is slow.
        dir = normalize(vec3(dir.x, dir.y - mix(0.75, 0.05, k), dir.z));
        vec3 side = normalize(cross(vec3(0.0, 1.0, 0.0), dir) + 1e-4);
        float x = q.x * ${1.45.toFixed(2)}, y = q.y * ${.82.toFixed(2)};
        float f = uTime * mix(5.0, 19.0, k), a = x * mix(0.16, 0.13, k);
        float w = sin(x * 5.2 - f + y * 1.5) * a + sin(x * 10.5 - f * 1.63 - y * 3.4) * a * 0.38 + sin(x * 3.0 - f * 0.7 + y * 5.0) * a * 0.4;
        vec3 o = dir * x * (1.0 - 0.1 * abs(w)) + side * w;
        o.y += y + sin(x * 6.0 - f * 0.8) * 0.03 * x;
        return o;
      }`,s=e6(`flag`,{uniforms:{uWind:e,uFlag:t},vertPars:o,vertNormal:`
      vCloth = position.xy;
      vec3 fp0 = flagPos(position.xy), fpx = flagPos(position.xy + vec2(0.02, 0.0)), fpy = flagPos(position.xy + vec2(0.0, 0.02));
      objectNormal = normalize(cross(fpx - fp0, fpy - fp0));`,vertPos:`transformed = fp0;`,fragPars:`varying vec2 vCloth; uniform vec3 uFlag;`,discardIf:`length((vCloth - vec2(0.55, -0.34)) * vec2(1.5, 1.0)) < 0.05 || length((vCloth - vec2(0.36, -0.72)) * vec2(1.3, 1.0)) < 0.04`});n.boundingSphere=new Ea(new H,2.2);let c=new gs(n,s);c.castShadow=c.receiveShadow=!0;let l=new id;return l.onBeforeCompile=t=>{Object.assign(t.uniforms,ly(),{uWind:e}),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
${o}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = flagPos(position.xy); vCloth = position.xy;`)},c.customDepthMaterial=l,c}(this.wind,this.cloth),this.flag.position.set(...e.spec.flag),this.group.add(this.flag),this.update(0)}repaint(e,t){this.cloth.value.set(t),this.fullBody=ex(this.car.spec.name+(e??``),!1,()=>this.car.spec.body(e)),this.lightBody=ex(this.car.spec.name+(e??``),!0,()=>this.car.spec.body(e)),this.body.geometry=this.fullBody}dispose(){this.flag.geometry.dispose(),this.wheels.dispose(),this.flag.material.dispose(),this.flag.customDepthMaterial?.dispose(),this.group.removeFromParent()}detail(e,t){let n=this.car.pos.distanceTo(e),r=this.car.index>0&&n>(t<.6?0:tx?12*t:34*t);this.wheels.geometry=r?this.simpleWheel:this.fullWheel,this.body.geometry=this.car.index>0&&(tx||r&&n>16)?this.lightBody:this.fullBody}shadowPass(e){e?(this.seen=[this.body.geometry,this.wheels.geometry],this.body.geometry=this.lightBody,this.wheels.geometry=this.simpleWheel):[this.body.geometry,this.wheels.geometry]=this.seen}seen=[null,null];update(e){let{car:t,group:n}=this;n.position.copy(t.pos),n.quaternion.copy(t.quat),t.spec.wheels.forEach((e,n)=>{let r=e.z>.5?-t.steer*.42:0;S8.setFromEuler(T8.set(t.wheelSpin[n],r,0,`YXZ`)),this.wheels.setMatrixAt(n,x8.compose(C8.set(e.x,e.r+t.wheelY[n],e.z),S8,w8.set(e.w,e.r,e.r)))}),this.wheels.instanceMatrix.needsUpdate=!0;{let n=this.wind.value,r=-t.vel.x+4.5,i=-t.vel.z-2.5,a=-t.vel.y*.4;C8.set(r,a,i).applyQuaternion(S8.copy(t.quat).invert()),C8.x+=1.5+t.speed*.55,n.lerp(C8,e?Math.min(1,e*7):1)}}},rx=9,ix=new W,ax=new sn,ox=new H,sx=new H,cx=new H,lx=new H(4.6,0,-2.6),ux=class{terrain;mesh;items=Array.from({length:rx},()=>({x:0,z:0,roll:Math.random()*6,size:.45+Math.random()*.4,phase:Math.random()*6,live:!1}));constructor(e,t){this.terrain=t;let n=new Z,r=l0(9),i=Y(0x9a7a48,0,.95),a=Y(7296048,0,.95);for(let e=0;e<26;e++){let t=()=>{let e=r()*6.283,t=r()*2-1,n=Math.sqrt(1-t*t);return[Math.cos(e)*n,t,Math.sin(e)*n]};n.bar(e%2?i:a,t(),t(),.022,3)}this.mesh=new ec(n.build(),e,rx),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}update(e,t,n,r){cx.set(lx.z,0,-lx.x).normalize(),this.items.forEach((i,a)=>{let o=.6+.5*Math.sin(r*.7+i.phase),s=i.x-e.x,c=i.z-e.z;if(!i.live||s*s+c*c>14400){let n=35+Math.random()*70,r=(Math.random()-.7)*80;i.x=e.x+t.x*n-lx.x*6+t.z*r,i.z=e.z+t.z*n-lx.z*6-t.x*r,i.live=!0}i.x+=lx.x*o*n,i.z+=lx.z*o*n,i.roll+=o*5.3*n/i.size;let l=Math.abs(Math.sin(i.roll*.5+i.phase))*.35*o;this.mesh.setMatrixAt(a,ix.compose(ox.set(i.x,this.terrain.height(i.x,i.z)+i.size*.9+l,i.z),ax.setFromAxisAngle(cx,-i.roll),sx.setScalar(i.size)))}),this.mesh.instanceMatrix.needsUpdate=!0}},dx=27,fx=class{def;n;ds;length;x;y;z;tx;tz;wL;wR;hL;hR;line;speed;curv;water;bounds;archS;constructor(e){this.def=e;let t=new Cc(e.control.map(([e,t])=>new H(e,0,t)),!0,`centripetal`),n=this.n=Math.round(t.getLength()),r=t.getSpacedPoints(n).slice(0,n),i=Float64Array.from(r,e=>e.x),a=Float64Array.from(r,e=>e.z);for(let t=0;t<e.relax;t++){let e=new Float64Array(n),t=new Float64Array(n);for(let r=0;r<n;r++){let o=(r+n-1)%n,s=(r+1)%n;e[r]=i[r]*.5+(i[o]+i[s])*.25,t[r]=a[r]*.5+(a[o]+a[s])*.25}i=e,a=t}let o=()=>new Float32Array(n);this.x=Float32Array.from(i),this.z=Float32Array.from(a),this.y=o(),this.tx=o(),this.tz=o(),this.wL=o(),this.wR=o(),this.hL=o(),this.hR=o(),this.line=o(),this.speed=o(),this.curv=o();let s=0;for(let e=0;e<n;e++){let t=(e+n-1)%n,r=(e+1)%n,o=i[r]-i[t],c=a[r]-a[t],l=Math.hypot(o,c);this.tx[e]=o/l,this.tz[e]=c/l,s+=Math.hypot(i[r]-i[e],a[r]-a[e])}this.length=s,this.ds=s/n;for(let t=0;t<n;t++){let r=t/n;t*this.ds,this.y[t]=g0(e.elevation,r);let i=Math.cos(r*Math.PI*2)*14,a=Math.sin(r*Math.PI*2)*14,o=g0(e.width,r),s=e.biome===3?0:2.2;this.wL[t]=o+f0(i+9,a)*s,this.wR[t]=o+f0(i,a+40)*s,this.hL[t]=(e.cliffL?g0(e.cliffL,r):-20)*(1+.22*f0(i*2+3,a*2)),this.hR[t]=(e.cliffR?g0(e.cliffR,r):-20)*(1+.22*f0(i*2,a*2+70));let c=(t+6)%n,l=(t+n-6)%n,u=this.tx[l]*this.tz[c]-this.tz[l]*this.tx[c];this.curv[t]=Math.asin(J(u,-1,1))/(12*this.ds)}for(let[t,r,i]of e.crests){let e=Math.round(t*n);for(let t=-30;t<=30;t++){let a=t<0?a0(-i*1.7,0,t):1-a0(0,i,t);this.y[c0(e+t,n)]+=r*a}}let c=e=>e.reduce((e,t)=>Math.min(e,t)),l=e=>e.reduce((e,t)=>Math.max(e,t)),[u,d,f,p]=[c(this.x),l(this.x),c(this.z),l(this.z)];this.bounds={cx:(u+d)/2,cz:(f+p)/2,hx:(d-u)/2,hz:(p-f)/2},this.water=e.water.map(([e,t,n,r])=>({s:e*s,lat:t,halfLen:n,halfWid:r})),this.archS=e.arch===void 0?null:e.arch*s,this.buildLine()}buildLine(){let{n:e,line:t}=this,n=Math.floor(e/6),r=new Float64Array(n),i=t=>Math.round(c0(t,n)/n*e)%e,a=e=>this.x[i(e)]-this.tz[i(e)]*r[c0(e,n)],o=e=>this.z[i(e)]+this.tx[i(e)]*r[c0(e,n)];for(let e=0;e<900;e++)for(let e=0;e<n;e++){let t=i(e),n=(a(e-1)+a(e+1))/2-this.x[t],s=(o(e-1)+o(e+1))/2-this.z[t],c=-n*this.tz[t]+s*this.tx[t];r[e]=J(r[e]+(c-r[e])*.9,-this.def.line,this.def.line)}for(let i=0;i<e;i++){let a=i/e*n,o=Math.floor(a),s=a-o;t[i]=r[o%n]*(1-s)+r[(o+1)%n]*s}for(let n=0;n<e;n++){let r=n=>{let r=c0(n,e);return[this.x[r]-this.tz[r]*t[r],this.z[r]+this.tx[r]*t[r]]},[i,a]=r(n-9),[o,s]=r(n),[c,l]=r(n+9),u=Math.atan2(o-i,s-a),d=Math.atan2(c-o,l-s)-u;d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2);let f=Math.abs(d)/(9*this.ds);this.speed[n]=Math.min(90,Math.sqrt(dx*Math.min(1.1,.4+.6*this.def.grip)/Math.max(f,1e-4)))}for(let t=0;t<2;t++)for(let t=e-1;t>=0;t--){let n=this.speed[(t+1)%e];this.speed[t]=Math.min(this.speed[t],Math.sqrt(n*n+38*this.ds))}}project(e,t,n,r){let{n:i}=this,a=1/0,o=0;if(n>=0)for(let r=-12;r<=12;r++){let s=c0(n+r,i),c=e-this.x[s],l=t-this.z[s],u=c*c+l*l;u<a&&(a=u,o=s)}else for(let n=0;n<i;n++){let r=e-this.x[n],i=t-this.z[n],s=r*r+i*i;s<a&&(a=s,o=n)}let s=e-this.x[o],c=t-this.z[o];return r.i=o,r.s=c0(o*this.ds+s*this.tx[o]+c*this.tz[o],this.length),r.lat=-s*this.tz[o]+c*this.tx[o],r}index(e){return Math.floor(c0(e,this.length)/this.ds)%this.n}at(e,t,n=new H){let r=c0(e,this.length)/this.ds,i=Math.floor(r)%this.n,a=(i+1)%this.n,o=r-Math.floor(r),s=e=>e[i]+(e[a]-e[i])*o;return n.set(s(this.x)-s(this.tz)*t,s(this.y),s(this.z)+s(this.tx)*t)}heading(e){let t=this.index(e);return Math.atan2(this.tx[t],this.tz[t])}wall(e,t){return t>0?this.wR[e]:this.wL[e]}waterMask(e,t){let n=0;for(let r of this.water){let i=e-r.s;if(i>this.length/2&&(i-=this.length),i<-this.length/2&&(i+=this.length),Math.abs(i)>r.halfLen*1.6)continue;let a=1+.3*p0(e*.12+r.s)+.15*p0(e*.4),o=Math.hypot(i/r.halfLen,(t-r.lat)/(r.halfWid*a));n=Math.max(n,1-a0(.55,1.25,o))}return n}};function px(e,t=11){let n=l0(t),r=[],i=new H,a=(t,a,o)=>{e.index(t),e.at(t,a,i),r.push({x:i.x,z:i.z,y:0,r:o,s:c0(t,e.length),lat:a,variant:Math.floor(n()*4),rot:n()*6.28,squash:.75+n()*.4})};for(let t=0;t<e.length;t+=5){let r=e.index(t);for(let i of[-1,1]){let o=e.wall(r,i),s=t<40||t>e.length-70;if(n()<.42*e.def.rocks){let e=.5+n()*n()*2.2;a(t+n()*5,i*(o+7-.6-n()*1.8),e)}if(!s&&n()<.05*e.def.rocks&&o>14){let s=.7+n()*.9,c=i*(9.5+n()*(o-12.5));Math.abs(c-e.line[r])>5.5&&a(t,c,s)}}}return r}var mx=(()=>{let e=l0(77),t=[];for(let n=-4;n<150;)t.push({y:n,out:e()*1.9+(t.length%3==1?.9:0)}),n+=1.4+e()*e()*5.5;return t})();function hx(e){let t=0;for(;t<mx.length-2&&mx[t+1].y<=e;)t++;let n=mx[t],r=mx[t+1];return i0(n.out,r.out,a0(r.y-.35,r.y,e))}var gx=mx.flatMap((e,t)=>t+1<mx.length?[e.y+.02,mx[t+1].y-.4]:[]).filter(e=>e<72),_x=e=>gx.filter((t,n)=>n%e===0||n===gx.length-1),vx=[{rows:gx,col:2,dist:0},{rows:_x(3),col:5,dist:130},{rows:_x(7),col:12,dist:300}],yx=60;function bx(e,t,n){let r=.5+.5*m0(e*.055,t*.012,n*.055,2),i=(1-Math.abs(d0(e*.14,t*.02,n*.14)))**7,a=.5+.5*d0(e*.5,t*.35,n*.5);return r*6+i*2.8+a*.7}var xx=class{track;terrain;constructor(e,t){this.track=e,this.terrain=t}rim(e,t){let n=this.track,r=n.x[e]+t*900,i=n.z[e];return(t>0?n.hR[e]:n.hL[e])*(1+.3*(Math.round(f0(r*.045,i*.045)*2.4)/2.4))+f0(r*.2,i*.2)*.5}vertex(e,t,n,r,i){let a=this.track,o=a.wall(e,t),s=a.y[e]+this.rim(e,t),c=-a.tz[e]*t,l=a.tx[e]*t,u,d,f=t=>{let n=a.x[e]+c*o,r=a.z[e]+l*o,i=Math.max(0,t-a.y[e]),s=1.6*(1-a0(0,3.5,i));return o+7+.4-s*.2+hx(t)+bx(n,t,r)*a0(-1,5,i+1.5)+i*.1};if(r===0)d=Math.min(n,s),u=f(d);else{let t=s-a.y[e],n=[0,5,13+t*.12,20+t*.3][r];u=f(s)+n,d=r===3?-2:s+f0(a.x[e]*.09+r*7,a.z[e]*.09)*t*.09-(r===2?t*.18:0)}return i.set(a.x[e]+c*u,d,a.z[e]+l*u),i}chunk(e,t,n,r,i){let a=[];for(let n=e;n<t;n+=i)a.push(n);a.push(t);let o=r.length+3,s=new Float32Array(a.length*o*3),c=new Float32Array(a.length*o*2),l=[],u=new H,d={i:0,s:0,lat:0},f=this.track;a.forEach((e,t)=>{let i=c0(e,f.n);for(let a=0;a<o;a++){let p=a<r.length?0:a-r.length+1;this.vertex(i,n,r[a]??0,p,u),p>0&&(f.project(u.x,u.z,-1,d),Math.abs(d.lat)-f.wall(d.i,d.lat)<9&&(u.y=Math.min(u.y,this.terrain.height(u.x,u.z)-3)));let m=(t*o+a)*3;if(s[m]=u.x,s[m+1]=u.y,s[m+2]=u.z,c[(t*o+a)*2]=e*f.ds+n*300,c[(t*o+a)*2+1]=p?80+p*9:u.y,t&&a){let e=(t-1)*o+a-1,r=e+o;n>0?l.push(e,e+1,r,r,e+1,r+1):l.push(e,r,e+1,e+1,r,r+1)}}});let p=new lo;return p.setAttribute(`position`,new ya(s,3)),p.setAttribute(`aFace`,new ya(c,2)),p.setIndex(l),p.computeVertexNormals(),p}solids=[];build(e){let t=new ii,n=this.track,r=Math.round(n.n/yx);for(let i of[-1,1])for(let a=0;a<r;a++){let o=Math.round(a*n.n/r),s=Math.round((a+1)*n.n/r),c=Math.floor((o+s)/2)%n.n,l=n.wall(c,i)+6,u=-1/0;for(let e=o;e<=s;e++)u=Math.max(u,i>0?n.hR[e%n.n]:n.hL[e%n.n]);if(u<-3)continue;let d=new yo;d.position.set(n.x[c]-n.tz[c]*i*l,0,n.z[c]+n.tx[c]*i*l);for(let t of vx){let n=this.chunk(o,s,i,t.rows,t.col).translate(-d.position.x,0,-d.position.z);n.computeBoundingSphere(),t===vx[0]&&this.solids.push({geometry:n,x:d.position.x,z:d.position.z});let r=new gs(n,e);r.castShadow=r.receiveShadow=!0,d.addLevel(r,t.dist,.05)}t.add(d)}if(n.archS!==null){let r=this.arch(e,n.archS);this.solids.push({geometry:r.geometry,x:0,z:0,low:!0}),t.add(r)}return t}arch(e,t){let n=this.track,r=n.index(t),i=[],a=[],o=[],s=Math.max(n.wL[r],n.wR[r])+7+3,c=-n.tz[r],l=n.tx[r];for(let e=0;e<=40;e++){let t=e/40*Math.PI,u=Math.cos(t)*s,d=Math.sin(t)*26*.62-1,f=3.2+3.4*Math.abs(Math.cos(t))**1.5;for(let s=0;s<=16;s++){let p=s/16*r0,m=Math.cos(p)*f,h=Math.sin(p)*f*1.25,g=u+Math.cos(t)*m,_=n.y[r]+d+Math.sin(t)*m,v=n.x[r]+c*g+n.tx[r]*h,y=n.z[r]+l*g+n.tz[r]*h,b=m0(v*.22,_*.3,y*.22,3)*1.1+hx(_)*.35;if(i.push(v+c*Math.cos(t)*Math.cos(p)*b+n.tx[r]*Math.sin(p)*b,_+Math.sin(t)*Math.cos(p)*b,y+l*Math.cos(t)*Math.cos(p)*b+n.tz[r]*Math.sin(p)*b),o.push(u,_+h),e&&s){let t=(e-1)*17+s-1,n=t+16+1;a.push(t,t+1,n,n,t+1,n+1)}}}let u=new lo;u.setAttribute(`position`,new ya(new Float32Array(i),3)),u.setIndex(a),u.computeVertexNormals(),u.setAttribute(`aFace`,new ya(new Float32Array(o),2));let d=new gs(u,e);return d.castShadow=d.receiveShadow=!0,d}};function Sx(e,t){let n=new Map,r=new ii;for(let t of e){t.computeBoundingSphere();let e=t.boundingSphere.center,r=`${Math.floor(e.x/260)},${Math.floor(e.z/260)}`;(n.get(r)??n.set(r,[]).get(r)).push(t)}for(let e of n.values()){let n=new gs(uv(e),t);n.receiveShadow=!0,r.add(n)}return r}var Cx=new sn,wx=new H,Tx=new H,Ex=new W,e5=new H(0,1,0),t5=(e,t=1,n=1)=>Y(e,t,.75,n),n5=e=>Y(e,0,.92,.9);function r5(e,t,n,r=.8){let i=new gu(1,t),a=i.attributes.position;for(let t=0;t<a.count;t++){let i=a.getX(t),o=a.getY(t),s=a.getZ(t),c=e*(1+.38*d0(i*1.9+n*7,o*1.9,s*1.9));a.setXYZ(t,i*c,o*c*r,s*c)}if(t===0){let e=i.attributes.normal;for(let t=0;t<a.count;t++)Tx.set(a.getX(t),a.getY(t)/r,a.getZ(t)).normalize(),e.setXYZ(t,Tx.x,Tx.y,Tx.z)}return i}function i5(e,t,n,r,i){let a=[],o=[],s=[];for(let c=0;c<=i;c++){let l=c/i,u=t*Math.sin(Math.PI*Math.min(1,.12+l*.88))*.5+.01,d=n*l-r*l*l,f=e*l*(1-.18*l);if(a.push(-u,d-u*.35,f,0,d,f,u,d-u*.35,f),o.push(-.35,.93,0,0,1,.1,.35,.93,0),c)for(let e of[0,1]){let t=(c-1)*3+e,n=t+3;s.push(t,n,t+1,t+1,n,n+1)}}let c=new lo;return c.setAttribute(`position`,new ya(new Float32Array(a),3)),c.setAttribute(`normal`,new ya(new Float32Array(o),3)),c.setIndex(s),c.setAttribute(`uv`,new ya(new Float32Array(a.length/3*2),2)),c}function a5(e,t){let n=new Z,r=l0(t),i=e?3:5;n.cyl(n5(4863526),[.1,.24],2.4,[0,.9,0],[0,0,0],e?4:7);for(let t=0;t<i;t++){let a=t/(i-1),o=2.15*(1-a*.78),s=3.57*(1-a*.35),c=new fc(.02,o,s,e?6:10,1,!0),l=c.attributes.position;for(let e=0;e<l.count;e++)if(l.getY(e)<0){let t=1+(r()-.5)*.34;l.setXYZ(e,l.getX(e)*t,l.getY(e)-r()*.35,l.getZ(e)*t)}c.computeVertexNormals(),n.add(c,t5([1849900,2311727,2773302][t%3],.35+a*.5,.55+a*.5),[0,1.9+a*4.9+s*.2,0],[0,r()*6,0])}return n.build()}function o5(e,t){let n=new Z,r=l0(t),i=9+r()*3,a=(r()-.5)*1.6;if(n.bar(n5(5982773),[0,-.5,0],[a*.4,i*.55,0],.34,e?4:8).bar(n5(5982773),[a*.4,i*.55,0],[a,i*.82,.3],.22,e?4:7),!e)for(let e=0;e<4;e++){let t=e*1.6+r();n.bar(n5(5062446),[Math.sin(t)*1.1,-.3,Math.cos(t)*1.1],[0,1.6,0],.13,4)}let o=[2906652,3829282,4949033,2378010],s=e?3:6;for(let c=0;c<s;c++){let s=c*2.4+r(),l=c?1.6+r()*1.4:0,u=(c?1.9:2.7)+r()*.7;n.add(r5(u*(e?1.22:1),+!e,t+c,.72),t5(o[c%4],.6,c?.72+r()*.35:1),[a+Math.sin(s)*l,i*.86+(r()-.35)*2,Math.cos(s)*l])}return n.build()}function s5(e,t){let n=new Z,r=l0(t),i=e?5:9;for(let t=0;t<i;t++)n.add(i5(.9+r()*.8,.42,.9+r()*.5,1+r()*.4,e?1:3).rotateY(t/i*6.283+r()*.5),t5([3963428,5214512,2973469][t%3],.8,.7+r()*.35));return n.build()}function c5(e,t){let n=new Z,r=l0(t),i=e?2:4;for(let a=0;a<i;a++)n.add(r5((.8+r()*.5)*(e?1.2:1),+!e,t+a,.9),t5([2841115,4027428,2312728][a%3],.5,.7+r()*.3),[(r()-.5)*1.8,.5+r()*.8,(r()-.5)*1.8]);for(let t=0;t<(e?3:7);t++)n.add(i5(1.5+r(),.5,1.5+r()*.6,1.2,e?1:3).rotateY(r()*6.283),t5(5016108,.9,.95),[0,.6,0]);return n.build()}function l5(e,t){let n=new Z,r=l0(t),i=12+r()*3,a=n5(4867126);n.cyl(a,[.34,1.05],2.6,[0,.9,0],[0,0,0],e?6:10).bar(a,[0,1.8,0],[.3,i*.9,0],.33,e?4:8);for(let t=0;t<(e?2:4);t++){let e=t*1.7+r(),i=1.3+r();n.cone(a,.16,.9+r()*.7,[Math.sin(e)*i,.3,Math.cos(e)*i],[0,0,0],5)}let o=e?4:7;for(let s=0;s<o;s++){let c=s*2.4+r(),l=1.2+r()*1.9,u=i*(.66+s/o*.32),d=Math.sin(c)*l,f=Math.cos(c)*l;n.bar(a,[.2,u-.9,0],[d,u,f],.09,4),n.add(r5(1.25+r()*.7,+!e,t+s,.45),t5([4151856,5007416,3558954][s%3],.5,.75+r()*.3),[d,u+.25,f]);for(let t=0;t<(e?1:3);t++){let e=1.4+r()*1.9;n.add(i5(e,.34,0,0,2).rotateX(Math.PI/2),t5(7766890,.35,.9),[d+(r()-.5)*1.6,u,f+(r()-.5)*1.6],[0,r()*3,0])}}return n.build()}function u5(e,t){let n=new Z,r=l0(t),i=6+r()*4,a=n5(7169882);n.bar(a,[0,-.6,0],[.4,i*.6,.2],.24,e?4:7).bar(a,[.4,i*.6,.2],[.1,i,-.3],.13,e?3:6);for(let t=0;t<(e?4:8);t++){let e=t*2.2+r(),o=i*(.4+.5*r()),s=1+r()*1.8,c=[Math.sin(e)*s,o+.5+r(),Math.cos(e)*s];n.bar(a,[.25,o,0],c,.055,3).bar(a,c,[c[0]*1.3,c[1]+r()*.7,c[2]*1.2],.03,3)}return n.build()}function d5(e,t){let n=new Z,r=l0(t);for(let t=0;t<(e?7:14);t++){let e=(r()-.5)*1.5,i=(r()-.5)*1.5,a=1.5+r()*.9;n.add(i5(.35,.07,a,.12,2).rotateY(r()*6.283),t5([6126133,7309887,5073452][t%3],.9,.9),[e,0,i]),t%3==0&&n.bar(t5(7306565,.8,.9),[e,0,i],[e,a,i],.014,3).cyl(t5(4860951,.8,.9),.045,.24,[e,a+.05,i],[0,0,0],5)}return n.build()}function f5(e,t){let n=new Z,r=l0(t);for(let t=0;t<(e?6:11);t++){let i=(r()-.5)*3.4,a=(r()-.5)*3.4,o=.22+r()*.26;if(n.cyl(t5([4160053,5016124,3500590][t%3],.01,1),o,.02,[i,.03,a],[0,0,0],e?6:9),t%4==0)for(let t=0;t<(e?1:6);t++)n.add(i5(.2,.12,.16,.04,1).rotateY(t*1.05),t5(t%2?0xf3e6ee:0xe9a9c4,.01,1),[i,.05,a])}return n.build()}function p5(e,t){let n=new Z,r=l0(t),i=3.4+r()*1.6,a=Y(5204789,0,.85,.95),o=e?6:10;n.cyl(a,[.24,.3],i,[0,i/2-.2,0],[0,0,0],o).sphere(a,.24,[0,i-.2,0],o);for(let t=0;t<2+Math.floor(r()*2);t++){let o=t*2.6+r(),s=i*(.35+.25*r()),c=Math.sin(o)*.75,l=Math.cos(o)*.75,u=.8+r()*1.1;n.bar(a,[0,s,0],[c,s+.12,l],.15,e?5:8).bar(a,[c,s+.05,l],[c,s+u,l],.15,e?5:8).sphere(a,.15,[c,s+u,l],e?5:8)}if(!e)for(let e=0;e<5;e++)n.sphere(Y(0xc94f6a,0,.7,1),.06,[(r()-.5)*.3,i+.02,(r()-.5)*.3],5);return n.build()}function m5(e,t){let n=new Z,r=l0(t),i=6+r()*2;n.bar(n5(4930090),[0,-.4,0],[0,i*.6,0],.22,e?4:7);let a=e?2:4;for(let o=0;o<a;o++)n.add(r5((o?1.7:2.6)*(e?1.15:1),+!e,t+o,.95),t5([3496234,4352560,2968612][o%3],.4,o?.85:1),[o?(r()-.5)*3:0,i*.75+(o?(r()-.4)*2.2:0),o?(r()-.5)*3:0]);return n.build()}function h5(e,t,n=!1,r=!1){let i=new Z,a=l0(12);for(let o=0;o<(r?5:n?10:7);o++)i.add(i5((n?.1+a()*.12:.22+a()*.3)*e,(n?.022:.075)*(r?1.5:1),(.34+a()*.3)*e,(n?.05:.16)*e,r?1:2).rotateY(o/7*6.283+a()),t5(t[o%t.length],.7,.8+a()*.25),[(a()-.5)*(n?.5:.3),0,(a()-.5)*(n?.5:.3)]);return i.build()}var g5=14,_5=new sn,v5=new H,y5=new H,b5=new W,x5=new H(0,1,0);function S5(e,t){let n=new gu(1,t);n.deleteAttribute(`uv`),n.deleteAttribute(`normal`),n=mv(n,1e-4);let r=n.attributes.position,i=new H;for(let t=0;t<r.count;t++){i.fromBufferAttribute(r,t).normalize();let n=1+.22*m0(i.x*1.6+e*9,i.y*1.6,i.z*1.6,3);for(let t=0;t<7;t++){let r=new H(d0(t,e,1.5),d0(t,e,9.5)*1.1,d0(t,e,5.5)).normalize(),a=i.dot(r);a>.1&&(n=Math.min(n,(.7+.16*d0(t*3,e,3.5))/a))}r.setXYZ(t,i.x*n,i.y*n,i.z*n)}let a=new Float32Array(r.count*2);for(let e=0;e<r.count;e++)a[e*2]=Math.atan2(r.getX(e),Math.abs(r.getZ(e))+.05)*1.3,a[e*2+1]=r.getY(e)+r.getZ(e)*.4;return n.setAttribute(`aFace`,new ya(a,2)),n.computeVertexNormals(),n}function C5(){let e=new Z,t=Y(0xe0d2ac,.1,.75,.6),n=Y(2759702,0,.8,.2);e.bar(X.rusty,[-.8,0,0],[-.8,2.2,.05],.05).bar(X.rusty,[.8,0,0],[.8,2.1,0],.05),e.box(t,[2.1,.9,.05],[0,1.6,.06],[0,0,.03]);for(let t of[-.55,.1,.75])for(let r of[-1,1])e.box(n,[.5,.13,.03],[t-.1,1.6+r*.15,.1],[0,0,r*.72]);return e.build()}var w5=1,T5=class{terrain;nx;nz;d;constructor(e,t){this.terrain=e;let n=this.nx=(e.nx-1)*e.cell/w5+1,r=this.nz=(e.nz-1)*e.cell/w5+1,i=new Float32Array(n*r).fill(-1e3);for(let e of t)this.raster(i,e);let a=new Float32Array(n*r),o=new Float32Array(n*r);for(let t=0;t<r;t++)for(let r=0;r<n;r++){let s=t*n+r,c=i[s]>-900&&i[s]>e.height(e.x0+r*w5,e.z0+t*w5)+.9;a[s]=c?0:1e3,o[s]=c?1e3:0}this.spread(a),this.spread(o);for(let e=0;e<a.length;e++)a[e]=a[e]>0?a[e]-.5:.5-o[e];this.d=a}raster(e,t){let{nx:n,nz:r,terrain:i}=this,a=t.geometry.attributes.position,o=t.geometry.index,s=t.x-i.x0,c=t.z-i.z0;for(let l=0;l<o.count;l+=3){let u=o.getX(l),d=o.getX(l+1),f=o.getX(l+2),p=(a.getX(u)+s)/w5,m=(a.getZ(u)+c)/w5,h=(a.getX(d)+s)/w5,g=(a.getZ(d)+c)/w5,_=(a.getX(f)+s)/w5,v=(a.getZ(f)+c)/w5,y=Math.max(0,Math.ceil(Math.min(p,h,_))),b=Math.min(n-1,Math.floor(Math.max(p,h,_))),x=Math.max(0,Math.ceil(Math.min(m,g,v))),S=Math.min(r-1,Math.floor(Math.max(m,g,v))),C=(h-p)*(v-m)-(_-p)*(g-m);if(b<y||S<x||Math.abs(C)<1e-6)continue;let w=a.getY(u),T=a.getY(d),E=a.getY(f);if(!(t.low&&Math.min(w,T,E)>i.height(t.x+a.getX(u),t.z+a.getZ(u))+3))for(let t=x;t<=S;t++)for(let r=y;r<=b;r++){let i=((r-p)*(v-m)-(_-p)*(t-m))/C,a=((h-p)*(t-m)-(r-p)*(g-m))/C;if(i<-.001||a<-.001||i+a>1.001)continue;let o=w+(T-w)*i+(E-w)*a,s=t*n+r;o>e[s]&&(e[s]=o)}}}spread(e){let{nx:t,nz:n}=this,r=Math.SQRT2*w5;for(let i=1;i<n-1;i++)for(let n=1;n<t-1;n++){let a=i*t+n;e[a]=Math.min(e[a],e[a-1]+w5,e[a-t]+w5,e[a-t-1]+r,e[a-t+1]+r)}for(let i=n-2;i>0;i--)for(let n=t-2;n>0;n--){let a=i*t+n;e[a]=Math.min(e[a],e[a+1]+w5,e[a+t]+w5,e[a+t+1]+r,e[a+t-1]+r)}}distance(e,t){let n=J((e-this.terrain.x0)/w5,0,this.nx-1.001),r=J((t-this.terrain.z0)/w5,0,this.nz-1.001),i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=a*this.nx+i,l=this.d;return(l[c]*(1-o)+l[c+1]*o)*(1-s)+(l[c+this.nx]*(1-o)+l[c+this.nx+1]*o)*s}normal(e,t,n){let r=this.distance(e+1.2,t)-this.distance(e-1.2,t),i=this.distance(e,t+1.2)-this.distance(e,t-1.2),a=Math.hypot(r,i)||1;return n[0]=r/a,n[1]=i/a,n}},E5=2,e7=32,t7=[1,2,4],n7=[0,150,320],r7=class{track;x0;z0;nx;nz;cell=E5;h;info;constructor(e){this.track=e;let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let a=0;a<e.n;a++)t=Math.min(t,e.x[a]),n=Math.max(n,e.x[a]),r=Math.min(r,e.z[a]),i=Math.max(i,e.z[a]);this.x0=Math.floor((t-150)/64)*64,this.z0=Math.floor((r-150)/64)*64,this.nx=Math.ceil((n+150-this.x0)/64)*e7+1,this.nz=Math.ceil((i+150-this.z0)/64)*e7+1;let a=this.nx*this.nz;this.h=new Float32Array(a),this.info=new Float32Array(a*4),this.fill()}fill(){let{track:e,nx:t,nz:n}=this,{land:r,ice:i,road:a}=e.def,o={i:0,s:0,lat:0},s=[];for(let i=0;i<n;i+=16)for(let c=0;c<t;c+=16){let l=this.x0+(c+8)*E5,u=this.z0+(i+8)*E5,d=1/0;for(let t=0;t<e.n;t+=4)d=Math.min(d,Math.hypot(l-e.x[t],u-e.z[t]));if(s.length=0,d<138)for(let t=0;t<e.n;t+=4)Math.hypot(l-e.x[t],u-e.z[t])<d+48&&s.push(t);for(let l=i;l<Math.min(n,i+16);l++)for(let i=c;i<Math.min(t,c+16);i++){let c=this.x0+i*E5,u=this.z0+l*E5,d=l*t+i,f=Math.max(.8,r.base+r.amp*h0(c*.011,u*.011,4)+(r.amp>1?.35*Math.sin(c*.12+u*.05+3*f0(c*.02,u*.02)):0)),p=1/0,m=0;for(let t of s){let n=c-e.x[t],r=u-e.z[t],i=n*n+r*r;i<p&&(p=i,m=t)}if(p>8100){let e=Math.min(i,l,t-1-i,n-1-l)*E5;this.h[d]=1+(f-1)*a0(0,60,e),this.info[d*4]=this.info[d*4+1]=99;continue}e.project(c,u,m,o);let h=o.i,g=o.lat,_=Math.abs(g),v=e.wall(h,g),y=e.waterMask(o.s,g),b=((.1+.16*a0(4,14,_))*h0(c*.16,u*.16,2)+.05*f0(c*.45,u*.45))*r.bumps,x=r.bank*Math.max(0,_-a+.5)**2,S=e.y[h]+b*(1-y)+Math.min(x,4)*(1-y*.9);S=S*(1-y)+y*-.32+y*b*.25,S=Math.max(S,y>.02?-.4:.16);let C=a0(v+4,v+42,_);this.h[d]=S*(1-C)+f*C,this.info.set([g,g-e.line[h],o.s,e.curv[h]],d*4)}}this.hard=i}height(e,t){let n=this.ground(e,t);return this.hard&&n<0?0:n}ice(e,t){return this.hard?J(-this.ground(e,t)/.1,0,1):0}hard=!1;ground(e,t){let n=J((e-this.x0)/E5,0,this.nx-1.001),r=J((t-this.z0)/E5,0,this.nz-1.001),i=Math.floor(n),a=Math.floor(r),o=n-i,s=r-a,c=a*this.nx+i,l=this.h,u=l[c],d=l[c+1],f=l[c+this.nx],p=l[c+this.nx+1];return o+s<1?u+(d-u)*o+(f-u)*s:p+(f-p)*(1-o)+(d-p)*(1-s)}build(e){let t=new ii,n=(this.nx-1)/e7,r=(this.nz-1)/e7,i=new Map;for(let a=0;a<r;a++)for(let r=0;r<n;r++){let n=new yo,o=this.x0+(r+.5)*e7*E5,s=this.z0+(a+.5)*e7*E5;t7.forEach((t,i)=>{let c=new gs(this.chunk(r*e7,a*e7,t,o,s),e);c.receiveShadow=!0,c.matrixAutoUpdate=!1,n.addLevel(c,n7[i],.05)}),n.position.set(o,0,s),t.add(n),i.set(`${r},${a}`,{x:o,z:s,r:32*Math.SQRT2,mesh:null,lod:n,kids:[],from:0})}for(let[n,r,a,o]of[[2,4,300,1.2],[4,8,620,3]]){let s=new Map;for(let[c,l]of i){let[u,d]=c.split(`,`).map(Number),f=Math.floor(u/2),p=Math.floor(d/2),m=`${f},${p}`,h=[[0,0],[1,0],[0,1],[1,1]].map(([e,t])=>i.get(`${f*2+e},${p*2+t}`));if(h.some(e=>!e||n===4&&!e.mesh)){this.tiles.push(l);continue}if(s.has(m))continue;let g=this.x0+(f+.5)*n*e7*E5,_=this.z0+(p+.5)*n*e7*E5,v=new gs(this.chunk(f*n*e7,p*n*e7,r,g,_,n*e7,o),e);v.receiveShadow=!0,v.visible=!1,v.position.set(g,0,_),t.add(v),s.set(m,{x:g,z:_,r:32*n*Math.SQRT2,mesh:v,lod:null,kids:h,from:a})}i=s}this.tiles.push(...i.values());let a=this.x0+this.nx,o=this.z0+this.nz,s=new gs(this.ringGeometry(a,o),e);return s.position.set(a,.72,o),t.add(s),t}tiles=[];arrange(e,t,n){let r=(i,a)=>{if(i.lod){i.lod.visible=a;return}let o=a&&Math.hypot(i.x-e,i.z-t)-i.r>i.from*n;i.mesh.visible=o;for(let e of i.kids)r(e,a&&!o)};for(let e of this.tiles)r(e,!0)}ringGeometry(e,t){let n=[-3200,this.x0-e,this.x0+(this.nx-1)*E5-e,3200],r=[-3200,this.z0-t,this.z0+(this.nz-1)*E5-t,3200],i=[],a=[];for(let e of r)for(let t of n)i.push(t,.28,e);for(let e=0;e<3;e++)for(let t=0;t<3;t++){if(e===1&&t===1)continue;let n=e*4+t;a.push(n,n+4,n+1,n+1,n+4,n+5)}let o=new lo;return o.setAttribute(`position`,new ya(new Float32Array(i),3)),o.setAttribute(`normal`,new ya(new Float32Array(i.length).map((e,t)=>+(t%3==1)),3)),o.setAttribute(`aTrack`,new ya(new Float32Array(i.length/3*4).map((e,t)=>t%4<2?99:0),4)),o.setIndex(a),o}chunk(e,t,n,r,i,a=e7,o=1.2){let s=a/n+1,c=s*4,l=new Float32Array((s*s+c)*3),u=new Float32Array(l.length),d=new Float32Array((s*s+c)*4),f=(e,t)=>this.h[J(t,0,this.nz-1)*this.nx+J(e,0,this.nx-1)],p=(a,o,s,c)=>{let p=e+o*n,m=t+s*n,h=m*this.nx+p;l[a*3]=this.x0+p*E5-r,l[a*3+1]=this.h[h]-c,l[a*3+2]=this.z0+m*E5-i;let g=f(p-1,m)-f(p+1,m),_=f(p,m-1)-f(p,m+1),v=Math.hypot(g,4,_);u[a*3]=g/v,u[a*3+1]=4/v,u[a*3+2]=_/v;for(let e=0;e<4;e++)d[a*4+e]=this.info[h*4+e]},m=[];for(let e=0;e<s;e++)for(let t=0;t<s;t++)if(p(e*s+t,t,e,0),t<s-1&&e<s-1){let n=e*s+t;m.push(n,n+s,n+1,n+1,n+s,n+s+1)}let h=s*s,g=[[],[],[],[]];for(let e=0;e<s;e++)g[0].push([s-1-e,0]),g[1].push([e,s-1]),g[2].push([0,e]),g[3].push([s-1,s-1-e]);for(let e of g){let t=h;e.forEach(([e,t])=>p(h++,e,t,o));for(let n=0;n<s-1;n++){let r=e[n][1]*s+e[n][0],i=e[n+1][1]*s+e[n+1][0];m.push(r,t+n,i,i,t+n,t+n+1)}}let _=new lo;return _.setAttribute(`position`,new ya(l,3)),_.setAttribute(`normal`,new ya(u,3)),_.setAttribute(`aTrack`,new ya(d,4)),_.setIndex(m),_.computeBoundingSphere(),_}},i7=class{def;scene=new fi;track;terrain;rocks;sun;shadows;casters=[];solid;metal;metalMany;rockMat;water;planar;props;scenery;tumbleweeds=null;cliffs=null;lods=[];constructor(e){this.def=e,function(e){let t=e.theme,n=t.sunElevation*Math.PI/180,r=t.sunAzimuth*Math.PI/180;sy=e.biome,iy.set(Math.sin(r)*Math.cos(n),Math.sin(n),Math.cos(r)*Math.cos(n)),ay.setRGB(...t.sun),Q.uSunColor.value.copy(ay).multiplyScalar(t.sunIntensity),Q.uZenith.value.set(...t.zenith),Q.uMid.value.set(...t.mid),Q.uLow.value.set(...t.low),Q.uGlow.value.set(...t.glow),Q.uFog.value.set(...t.fog),Q.uFogLight.value.set(...t.fogLight),Q.uFogTint.value.set(...t.fogTint),Q.uWall.value.set(...t.wall),Q.uWallShade.value.set(...t.wallShade),Q.uFloor.value.set(...t.floor),Q.uDust.value[0].set(...t.dust[0]),Q.uDust.value[1].set(...t.dust[1]),Q.uRut.value.set(...t.rut),Q.uCloud.value=t.cloud,Q.uExposure.value=t.exposure}(e);let{scene:t}=this,n=this.track=new fx(e),r=this.terrain=new r7(n);Q.uLap.value=n.length,this.rocks=px(n),this.sun=new gf(ay,e.theme.sunIntensity),this.shadows=new s4(this.sun),this.metal=e6(`car`),this.metalMany=e6(`car`),this.rockMat=e6(`rock`);let i=e6(`rock`);t.add(function(){let e=new td({side:1,depthWrite:!1,depthTest:!0,uniforms:{...ly(),...v2.uniforms},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w * 0.999999;
      }`,fragmentShader:`
      ${cy} ${_2} ${v2.pars}
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float s = dot(d, uSunDir);
        vec3 c = skyFlat(d);
        if (uTNoise > 0.5) { c = skyGradient(d); ${v2.clouds} }
        float disc = smoothstep(0.99925, 0.99945, s);
        // Without bloom the sun is a plain disc; with it, it is far brighter than white.
        c = mix(c, uTBloom > 0.5 ? uSunColor * vec3(22.0, 16.0, 9.0) : uTNoise > 0.5 ? vec3(1.8, 1.6, 1.25) : vec3(1.0, 0.93, 0.7), disc);
        ${v2.final}
        gl_FragColor = vec4(c, 1.0);
      }`}),t=new gs(new vu(100,48,24),e);return t.frustumCulled=!1,t.renderOrder=10,t}(),r.build(e6(`ground`)));let a=[];if(e.cliffL||e.cliffR){let e=new xx(n,r);this.cliffs=e.build(this.rockMat),this.casters.push(this.cliffs),a.push(...e.solids)}if(e.biome===0||e.biome===1){let t=e.biome?function(e,t){let n=l0(17),r=[],{cx:i,cz:a,hx:o,hz:s}=e.bounds,c={i:0,s:0,lat:0},l=(e,t,n,i)=>{let a=n>90?44:26,o=n>90?16:10,s=[],c=[],l=[];for(let r=0;r<=a;r++){let u=r/a*Math.PI*2,d=Math.cos(u),f=Math.sin(u);for(let a=0;a<=o;a++){let p=a/o,m=n*(1-p),h=1-Math.abs(d0(d*2.2+e*.01,f*2.2+t*.01,p*.8)),g=d*m*(.8+.4*h),_=f*m*(.8+.4*h),v=i*p**1.35*(.78+.22*h)+d0(g*.06+e,p*5,_*.06+t)*i*.09*(1-p)*!!a;if(s.push(e+g,a?v:-4,t+_),c.push(u*n*.6,v),r&&a){let e=(r-1)*(o+1)+a-1,t=e+o+1;l.push(e,e+1,t,t,e+1,t+1)}}}let u=new lo;u.setAttribute(`position`,new ya(new Float32Array(s),3)),u.setAttribute(`aFace`,new ya(new Float32Array(c),2)),u.setIndex(l),u.computeVertexNormals(),r.push(u)},u=(t,n,r)=>(e.project(t,n,-1,c),Math.hypot(t-e.x[c.i],n-e.z[c.i])>r*1.25+46);for(let e=0;e<60;e++){let e=i+(n()-.5)*2*o,t=a+(n()-.5)*2*s,r=16+n()*34;u(e,t,r)&&l(e,t,r,r*(.9+n()*.8))}for(let t=0;t<2;t++)for(let r=0;r<26;r++){let c=(r+t*.5)/26*Math.PI*2+n()*.12,d=Math.max(o,s)+260+t*420+n()*200,f=150+t*110+n()*90,p=i+Math.sin(c)*d,m=a+Math.cos(c)*d,h=Math.atan2(p-i,m-a)-e.def.theme.sunAzimuth*Math.PI/180,g=Math.abs(Math.atan2(Math.sin(h),Math.cos(h)))<.3;u(p,m,f)&&l(p,m,f,f*(g?.5:.95+n()*.45))}return Sx(r,t)}(n,this.rockMat):function(e,t){let n=l0(5),r=[],i=(e,t,i,a)=>{let o=_x(i>90?4:2).filter(e=>e<a),s=[],c=[],l=[],u=o.length+2,d=.7+n()*.6,f=a>72?a/72:1;for(let n=0;n<=44;n++){let r=n/44*r0,p=Math.cos(r),m=Math.sin(r),h=1+.34*f0(p*1.7+e,m*1.7+t)+.12*f0(p*6+e,m*6+t);for(let g=0;g<u;g++){let _=g<o.length?o[g]*f:a+f0(p*2+e,m*2)*2.5,v=J(_/a,0,1),y=1+.75*(1-a0(0,.5,v))-v*.08,b=i*h*y-(hx(_/f)+bx(e+p*i,_,t+m*i)*.7)*f*a0(.1,.5,v);if(g===u-1&&(b=0),s.push(e+p*b*d,g===0?-4:_,t+m*b/d),l.push(r*i,g===u-1?_+i:_),n&&g){let e=(n-1)*u+g-1,t=e+u;c.push(e,e+1,t,t,e+1,t+1)}}}let p=new lo;p.setAttribute(`position`,new ya(new Float32Array(s),3)),p.setIndex(c),p.computeVertexNormals(),p.setAttribute(`aFace`,new ya(new Float32Array(l),2)),r.push(p)},a={i:0,s:0,lat:0},{cx:o,cz:s,hx:c,hz:l}=e.bounds,u=(t,n,r)=>(e.project(t,n,-1,a),Math.hypot(t-e.x[a.i],n-e.z[a.i])>r*2.1+62);for(let e=0;e<90;e++){let e=o+(n()-.5)*2*c,t=s+(n()-.5)*2*l,r=7+n()*22;u(e,t,r)&&i(e,t,r,24+n()*44)}for(let e=0;e<44;e++){let t=e/44*r0+n()*.1,r=560+n()*900,a=40+n()*110,c=o+Math.sin(t)*r,l=s+Math.cos(t)*r,d=Math.atan2(c-o,l-s),f=Math.abs(d+.17)<.2;u(c,l,a)&&i(c,l,f?a*.7:a,(f?.05:.1)*r*(.6+n()*.5)+14)}return Sx(r,t)}(n,this.rockMat);this.casters.push(t);for(let e of t.children)a.push({geometry:e.geometry,x:0,z:0})}this.solid=new T5(r,a);let o=e6(`leaf`,{vertPos:a7});this.scenery=function(e,t,n,r,i,a){let o=new ii,s=[],c=[],l=[],u=[],d=[],f=l0(33),p=e.def.biome,m={i:0,s:0,lat:0},h=p===0?function(){let e=new Z,t=X.bone;for(let n=0;n<7;n++){let r=-n*.34,i=.75-Math.abs(n-2.5)*.09;e.box(t,[.12,.12,.22],[0,i,r],[0,0,0],0);for(let n of[-1,1])e.bar(t,[0,i,r],[n*.42,i*.72,r-.05],.028,4).bar(t,[n*.42,i*.72,r-.05],[n*.34,.02,r-.1],.024,4)}e.wedge(t,[.34,.26,.62],[.7,.8],[0,0],[.1,.22,.75],[.25,.3,0]);for(let n of[-1,1])e.bar(t,[.1+n*.16,.32,.55],[.1+n*.62,.42,.5],.045,5).bar(t,[.1+n*.62,.42,.5],[.1+n*.78,.78,.62],.028,5).box(X.black,[.09,.08,.05],[.1+n*.1,.26,.98],[0,.3,0],0);return e.build()}():new lo,g=(e,t,n)=>{let i=new Map;for(let e of n){let t=e.far?190:95,n=`${Math.floor(e.x/t)},${Math.floor(e.z/t)},${e.far}`;(i.get(n)??i.set(n,[]).get(n)).push(e)}for(let n of i.values()){let i=new ec(e,r,n.length);n.forEach((e,t)=>i.setMatrixAt(t,Ex.compose(Tx.set(e.x,e.y-.1,e.z),Cx.setFromAxisAngle(e5,f()*6.283),wx.set(e.r,e.r*(.88+f()*.3),e.r)))),i.castShadow=i.receiveShadow=!0,i.computeBoundingSphere(),o.add(i),s.push({mesh:i,full:e,light:t,count:n.length,far:n[0].far})}},_=(r,i,a,o)=>{let s=e.index(r);e.at(r,i*(e.wall(s,i)+a),Tx);let{x:c,z:l}=Tx;e.project(c,l,-1,m);let u=Math.abs(m.lat)-e.wall(m.i,m.lat),d=t.ground(c,l);return u<o||d<.22||n&&n.distance(c,l)<1?null:{x:c,y:d,z:l,free:u}},v=(t,n,r,i,a,o,s)=>{let l=t.map(()=>[]),u=t.reduce((e,t)=>e+t[1],0);for(let d=0;d<e.length;d+=n)for(let p of[-1,1])for(let m=0;m<r;m++){if(e.def.biome!==2&&d0(d*.02,p*9,4.4)<-.12)continue;let r=_(d+f()*n,p,a+f()**1.5*i,a);if(!r)continue;let m=f()*u,h=0;for(;(m-=t[h][1])>0&&h<t.length-1;)h++;let g=o[0]+f()*(o[1]-o[0]),v=r.free>15;l[h].push({...r,r:g,far:v}),s&&!v&&c.push({x:r.x,y:r.y,z:r.z,r:s*g})}t.forEach(([e],t)=>g(e(!1,t+3),e(!0,t+3),l[t]))};if(p===0){v([[e=>p5(e,3),3],[e=>p5(e,8),3],[e=>function(e,t){let n=new Z,r=l0(t);for(let t=0;t<4;t++){let t=.2+r()*.2,i=(r()-.5)*1.1,a=(r()-.5)*1.1;n.sphere(Y(6257210,0,.85,.95),t,[i,t*.75,a],e?6:10).sphere(Y(0xe0b13a,0,.7,1),t*.3,[i,t*1.65,a],5)}return n.build()}(e,5),2]],13,1,34,2.2,[.8,1.3],.32);let t=[];for(let n=90;n<e.length;n+=170+f()*120){let e=_(n,f()<.5?-1:1,2+f()*7,1.4);e&&t.push(new W().compose(Tx.set(e.x,e.y-.05,e.z),Cx.setFromAxisAngle(e5,f()*6.283),wx.setScalar(1.1+f()*.7)))}for(let e=0;e<t.length;e+=2){let n=t.slice(e,e+2),r=new ec(h,a,n.length);n.forEach((e,t)=>r.setMatrixAt(t,e)),r.castShadow=r.receiveShadow=!0,r.computeBoundingSphere(),o.add(r),d.push(r)}}if(p===1&&v([[e=>a5(e,3),1],[e=>a5(e,8),1]],5.5,2,75,3,[.7,1.55],.34),p===2){v([[e=>function(e,t){let n=new Z,r=l0(t);n.bar(n5(5522735),[0,-.5,0],[.4,10.2,0],.62,e?5:10).bar(n5(5522735),[.4,10.2,0],[0,14.45,.5],.4,e?4:8);for(let e=0;e<5;e++){let t=e*1.257+r()*.4;n.bar(n5(4865065),[Math.sin(t)*1.9,-.4,Math.cos(t)*1.9],[0,2.6,0],.22,4)}let i=e?5:9;for(let a=0;a<i;a++){let i=a*2.4+r()*.5,o=a?3.2+r()*2.4:0,s=(a?2.7:3.6)+r();n.add(r5(s*(e?1.15:1),+!e,t+a,.55),t5([2775580,3895843,2114842][a%3],.5,a?.7+r()*.35:1),[Math.sin(i)*o,14.62+(r()-.5)*2.6,Math.cos(i)*o])}for(let t=0;t<(e?3:9);t++){let e=r()*6.283,t=2+r()*3.4,i=Math.sin(e)*t,a=Math.cos(e)*t,o=4+r()*5;n.bar(t5(3889700,.25,.7),[i,13.94,a],[i+(r()-.5),13.94-o,a+(r()-.5)],.05,3)}return n.build()}(e,21),1]],21,1,9,2.2,[.8,1.2],.75),v([[e=>o5(e,4),3],[e=>o5(e,9),3],[e=>l5(e,5),3],[e=>l5(e,12),3],[e=>function(e,t){let n=new Z,r=l0(t),i=7+r()*3,a=.8+r()*1.4,o=e=>[a*e*e,i*e,0],s=e?2:5;for(let t=0;t<s;t++)n.bar(n5(7166528),o(t/s),o((t+1)/s),.2-.02*t,e?4:7);let c=e?7:11;for(let t=0;t<c;t++){let i=i5(3.4+r()*.8,e?1.1:.85,1.2+r()*.7,2.5+r()*.9,e?2:5).rotateY(t/c*6.283+r()*.3);n.add(i,t5([4160034,5541932,3369503][t%3],1,.75+r()*.3),o(1))}return n.build()}(e,5),.8],[e=>u5(e,6),1.2]],4.6,4,58,1.6,[.8,1.55],.42),v([[e=>c5(e,2),1],[e=>c5(e,7),1]],3.2,2,26,1.4,[.8,1.9],0),v([[e=>s5(e,2),1],[e=>s5(e,6),1]],3,2,9,.2,[.8,1.9],0);let n=[],r=[],i=[];for(let a of e.water)for(let o=0;o<a.halfLen*5;o++){e.at(a.s+(f()-.5)*2.6*a.halfLen,a.lat+(f()-.5)*3*a.halfWid,Tx);let{x:o,z:s}=Tx,l=t.ground(o,s);e.project(o,s,-1,m),Math.abs(m.lat)<e.def.road+1.5||(l>-.14&&l<.24?n.push({x:o,y:l,z:s,r:.8+f()*.6,far:!1}):l<-.22&&Math.abs(m.lat)>e.wall(m.i,m.lat)&&f()<.6?r.push({x:o,y:.09,z:s,r:.8+f()*.7,far:!1}):l<-.2&&Math.abs(m.lat)>e.wall(m.i,m.lat)+2&&f()<.12&&(i.push({x:o,y:l,z:s,r:.7+f()*.5,far:!1}),c.push({x:o,y:l,z:s,r:.35})))}g(d5(!1,4),d5(!0,4),n),g(f5(!1,7),f5(!0,7),r),g(u5(!1,9),u5(!0,9),i)}if(p===3&&(v([[e=>m5(e,4),1],[e=>m5(e,7),1]],9,2,70,34,[.8,1.5],.3),function(){let n=e.length,r=Y(0xd9dde0,.1,.55),s=Y(9146518,.6,.45),l=Y(2303788,.3,.5),f=Y(1911350,.3,.08),p=(t,n,r)=>(e.project(t,n,-1,m),Math.abs(m.lat)>=r),h=(()=>{let e=new Z;for(let t of[.5,.82])e.box(s,[.07,.26,4.05],[0,t,0]);return e.box(l,[.1,1,.1],[0,.45,0]),e.build()})(),g=e=>{let t=new Z;for(let n=0;n<3;n++)t.cyl(n===1?Y(e,0,.8):X.rubber,[.46,.5],.3,[0,.16+n*.32,0],[0,0,0],9);return t.build()},_=[],v=[];for(let r=0;r<n;r+=4)for(let n of[-1,1]){if(e.at(r,n*29,Tx),!p(Tx.x,Tx.z,27.5))continue;let i=t.height(Tx.x,Tx.z);_.push(new W().compose(Tx.setY(i),Cx.setFromAxisAngle(e5,e.heading(r)),wx.set(1,1,1)));for(let t of[-1.4,0,1.4])e.at(r+t,n*29,Tx),c.push({x:Tx.x,y:i,z:Tx.z,r:.75,quiet:!0});let a=e.curv[e.index(r)];if(Math.abs(a)>.008&&Math.sign(a)===-n)for(let i of[-1.5,-.5,.5,1.5])e.at(r+i,n*27.9,Tx),v.push(new W().compose(Tx.setY(t.height(Tx.x,Tx.z)),Cx.identity(),wx.set(1,1,1)))}let y=(e,t,n)=>{for(let r=0;r<t.length;r+=n){let i=t.slice(r,r+n),s=new ec(e,a,i.length);i.forEach((e,t)=>s.setMatrixAt(t,e)),s.castShadow=s.receiveShadow=!0,s.computeBoundingSphere(),o.add(s),d.push(s)}};y(h,_,40);let b=[[0xf2f2ee,0xc8252c],[1916815,0xf2f2ee],[0xf0b81e,1842208],[2062922,0xf2f2ee]].map(([e,t])=>{let n=new Z;n.box(Y(e,0,.6),[.06,.95,3.9],[0,.5,0],[0,0,0],0);for(let e of[-1.2,0,1.2])n.box(Y(t,0,.6),[.08,.34,.8],[0,.52,e],[.35,0,0],0);return{g:n.build(),at:[]}});for(let r=0;r<n;r+=4)for(let n of[-1,1]){let i=Math.floor((r+(n>0?90:0))/180);(r+(n>0?90:0))%180>72||Math.abs(e.curv[e.index(r)])>.004||(e.at(r,n*28.6,Tx),p(Tx.x,Tx.z,27.5)&&b[i%4].at.push(new W().compose(Tx.setY(t.height(Tx.x,Tx.z)),Cx.setFromAxisAngle(e5,e.heading(r)),wx.set(1,1,1))))}for(let e of b)y(e.g,e.at,20);y(g(0xc22a22),v.filter((e,t)=>t%4<2),60),y(g(0xe8e8e6),v.filter((e,t)=>t%4>=2),60);let x=(n,r,a,s=0)=>{let c=new gs(n,i);return e.at(r,a,c.position),c.position.y=t.height(c.position.x,c.position.z),c.rotation.y=e.heading(r)+s,c.castShadow=c.receiveShadow=!0,o.add(c),c},S=()=>{let e=new Z;for(let t=0;t<9;t++)e.box(t%2?s:r,[1.1,.55*(t+1),44],[t*1.1,.275*(t+1),0],[0,0,0],0);for(let t=0;t<6;t++){let n=-20+t*8;e.bar(l,[10.3,0,n],[10.3,9.4,n],.16).bar(l,[10.3,9.3,n],[.6,8.5,n],.12)}return e.box(r,[11.4,.18,45],[5.25,9.15,0],[0,0,.07],0).box(l,[.12,1.6,44],[-.6,.8,0],[0,0,0],0),e.build()},C=()=>{let e=new Z,t=l0(5),n=[0xc8322b,2841016,0xe9e6dc,0xf0b429,3115594,3356220,0xe07b2a];for(let r=0;r<9;r++)for(let i=-21;i<21;i+=.75)t()<.74&&e.box(Y(n[Math.floor(t()*7)],0,.9),[.34,.62,.42],[r*1.1+.1,.55*(r+1)+.31,i+t()*.3],[0,0,0],0);return e.build()},w=S(),T=C();for(let[t,r]of[[.02,-1],[.035,-1],[.985,-1],[.075,-1],[.33,1],[.345,1],[.5,-1],[.62,-1],[.8,-1],[.815,-1],[.93,-1],[.945,-1]]){if(e.at(t*n,r*41,Tx),!p(Tx.x,Tx.z,36))continue;let a=x(w,t*n,r*34,r>0?Math.PI:0),s=new gs(T,i);s.position.copy(a.position),s.rotation.copy(a.rotation),u.push(s),o.add(s)}let E=new Z;for(let e=0;e<13;e++){let t=-78+e*13;E.box(r,[13,3.6,12.6],[0,1.8,t],[0,0,0],0).box(l,[.2,3,9.6],[6.55,1.55,t],[0,0,0],0).box(f,[12,3.2,12.8],[.4,5.2,t],[0,0,0],0),E.box(Y(0xeef1f3,.3,.35),[17,.35,13.4],[.8,8+Math.sin(e*.9)*.8,t],[Math.cos(e*.9)*.1,0,.1],0)}x(E.build(),0,40);let D=new Z;for(let e of[-1,1])D.box(l,[.5,7.4,.5],[e*10.4,3.7,0],[0,0,0],.04);D.box(l,[21.4,1.5,.6],[0,7.2,0],[0,0,0],.04);for(let e=0;e<5;e++)D.box(Y(1052947,.2,.5),[.7,1,.16],[-3.2+e*1.6,7.2,-.36],[0,0,0],.03).cyl(Y(0xff2212,0,.4,0,.9),.24,.06,[-3.2+e*1.6,7.2,-.46],[Math.PI/2,0,0],14);x(D.build(),0,0);for(let n of[-1,1])e.at(0,n*10.4,Tx),c.push({x:Tx.x,y:t.height(Tx.x,Tx.z),z:Tx.z,r:.45})}()),p===1||p===2)for(let e of s)l.push(e.mesh);return{group:o,patches:s,posts:c,casters:l,crowd:u,furniture:d}}(n,r,a.length?this.solid:null,o,this.metal,this.metalMany),e.biome>=2&&t.add(function(e,t){let{cx:n,cz:r,hx:i,hz:a}=e.bounds,o=e.def.biome===2?95:34,s=[],c=[],l=[],u=[],d=new G,f=e.def.biome===2?[2904608,3826728]:[3560492,7178821];for(let e=0;e<=220;e++){let t=e/220*Math.PI*2,p=Math.sin(t),m=Math.cos(t);for(let t=0;t<=9;t++){let h=t/9,g=200+h*620,_=n+p*(i+g),v=r+m*(a+g),y=.5+.5*d0(p*2.6+3,m*2.6,h*1.6),b=d0(_*.02,v*.02,2.2),x=-6+Math.sin(Math.min(1,h*1.25)*Math.PI*.5)*o*(.25+.95*y)+b*o*.1;if(s.push(_,x,v),d.set(d0(_*.006,v*.006,8.1)+b*.3>.02?f[0]:f[1]),c.push(d.r,d.g,d.b),l.push(0,.95,1,0),e&&t){let n=(e-1)*10+t-1,r=n+9+1;u.push(n,r,n+1,n+1,r,r+1)}}}let p=new lo;return p.setAttribute(`position`,new ya(new Float32Array(s),3)),p.setAttribute(`color`,new ya(new Float32Array(c),3)),p.setAttribute(`aMat`,new ya(new Float32Array(l),4)),p.setIndex(u),p.computeVertexNormals(),new gs(p,t)}(n,e6(`leaf`,{vertPos:a7}))),this.scenery.casters.length?this.casters.push(this.scenery.group):t.add(this.scenery.group),this.casters.length&&t.add(...this.casters),this.props=function(e,t,n,r,i,a,o){let s=new ii,c=l0(21),l=e.length,u=[0,1,2,3].map(e=>S5(e+1,4)),d=[0,1,2,3].map(e=>S5(e+1,2)),f=[],p=e=>Math.min(13,Math.floor(c0(e,l)/l*g5));for(let e=0;e<u.length;e++)for(let i=0;i<g5;i++){let a=n.filter(t=>t.variant===e&&p(t.s)===i);if(!a.length)continue;let o=new ec(u[e],r,a.length);a.forEach((e,n)=>{e.y=t.height(e.x,e.z),b5.compose(y5.set(e.x,e.y+e.r*.22,e.z),_5.setFromAxisAngle(x5,e.rot),v5.set(e.r*1.08,e.r*e.squash,e.r*1.08)),o.setMatrixAt(n,b5)}),o.castShadow=o.receiveShadow=!0,o.computeBoundingSphere(),s.add(o),f.push({mesh:o,full:u[e],light:d[e]})}let m=[],h=[],g=S5(7,1),_=function(){let e=new Z,t=l0(3),n=Y(7031339,0,.95,0),r=Y(0x9a7442,0,.95,0);for(let i=0;i<16;i++){let i=t()*6.28,a=.4+t()*.45,o=.35+t()*.75,s=[Math.sin(i)*Math.sin(o)*a,Math.cos(o)*a,Math.cos(i)*Math.sin(o)*a];e.bar(n,[0,0,0],s,.012,3);for(let n=0;n<2;n++)e.bar(r,[s[0]*.7,s[1]*.7,s[2]*.7],[s[0]*1.1+(t()-.5)*.35,s[1]*1.15+t()*.12,s[2]*1.1+(t()-.5)*.35],.007,3)}return e.build()}();if(e.def.biome<2)for(let n=0;n<g5;n++){let i=new ec(g,r,260),o=new ec(_,a,26),u=r=>{let i=(n+c())/g5*l,a=e.index(i),o=c()<.5?-1:1,s=o*(r+(e.wall(a,o)+1-r)*Math.sqrt(c()));return e.at(i,s,y5),y5.y=t.height(y5.x,y5.z),y5.y};for(let e=0;e<i.count;e++){let t=u(4);for(let e=0;e<4&&t<.05;e++)t=u(4);let n=.035+c()**3*.3;_5.setFromAxisAngle(v5.set(c()-.5,c(),c()-.5).normalize(),c()*6.28),i.setMatrixAt(e,b5.compose(y5,_5,v5.set(n,n*.75,n)))}for(let e=0;e<o.count;e++){let t=u(10);for(let e=0;e<6&&t<.1;e++)t=u(10);let n=.7+c()*.9;o.setMatrixAt(e,b5.compose(y5,_5.setFromAxisAngle(x5,c()*6.28),v5.set(n,n,n)))}o.castShadow=!0;for(let e of[i,o])e.receiveShadow=!0,e.computeBoundingSphere(),m.push(e),h.push(e.count),s.add(e)}if(e.def.biome>=2){let n=e.def.biome===2,r=h5(n?1.4:.6,n?[4885036,6528056,3700774]:[6459439,7577658,5603114],!n),i=h5(n?1.4:.6,n?[4885036,6528056,3700774]:[6459439,7577658,5603114],!n,!0),a=Math.round(l/90),u=n?560:900;for(let d=0;d<a;d++){let f=new ec(r,o,u);for(let r=0;r<u;r++){let i=(d+c())/a*l,o=c()<.5?-1:1,s=n?6.2:9.3;e.at(i,o*(s+c()**(n?1.8:1.4)*15),y5),y5.y=t.ground(y5.x,y5.z)-.03;let u=y5.y<.2?0:.7+c()*.9;f.setMatrixAt(r,b5.compose(y5,_5.setFromAxisAngle(x5,c()*6.28),v5.set(u,u,u)))}f.receiveShadow=!0,f.computeBoundingSphere(),f.userData.light=i,m.push(f),h.push(u),s.add(f)}}let v=[],y=[],b=[];if(e.def.biome!==3)for(let n=60;n<l-60;n+=13){let r=e.index(n+12),i=e.curv[r];if(Math.abs(i)<.011)continue;let a=i>0?-1:1,o=e.wall(r,a)-.6;if(e.at(n,a*o,y5),y5.y=t.height(y5.x,y5.z)-.1,y5.y<0)continue;let s=e.heading(n)+(a>0?-.45:.45)+Math.PI;if(b.push({x:y5.x,y:y5.y,z:y5.z,r:.9}),v.push(new W().compose(y5,_5.setFromAxisAngle(x5,s),v5.set(a>0?1:-1,1,1))),c()<.6){let i=e.wall(r,-a)-.7;e.at(n,-a*i,y5),y5.y=t.height(y5.x,y5.z)-.05,b.push({x:y5.x,y:y5.y,z:y5.z,r:.6}),y.push(new W().compose(y5,_5.identity(),v5.set(1,1,1)))}}let x=C5();for(let e of[`position`,`normal`]){let t=x.attributes[e];for(let e=0;e<t.count;e++)t.setX(e,-t.getX(e))}for(let e of Object.keys(x.attributes)){let t=x.attributes[e],n=t.itemSize,r=t.array;for(let e=0;e<t.count;e+=3)for(let t=0;t<n;t++){let i=(e+1)*n+t,a=(e+2)*n+t,o=r[i];r[i]=r[a],r[a]=o}}let S=(e,t)=>{for(let n=0;n<t.length;n+=6){let r=t.slice(n,n+6),i=new ec(e,a,r.length);r.forEach((e,t)=>i.setMatrixAt(t,e)),i.castShadow=i.receiveShadow=!0,i.computeBoundingSphere(),s.add(i)}},C=new W().makeScale(-1,1,1);if(S(C5(),v.filter(e=>e.determinant()>0)),S(x,v.filter(e=>e.determinant()<0).map(e=>e.multiply(C))),S(function(){let e=new Z;for(let t=0;t<4;t++)e.torus(X.rubber,.4,.15,[Math.sin(t*2.1)*.05,.15+t*.27,Math.cos(t*1.7)*.05],[Math.PI/2,0,0]);return e.build()}(),y),e.def.biome===3)return{group:s,boulders:f,debris:m,debrisCounts:h,posts:b};let w=new gs(function(e){let t=new Z,n=X.rusty;for(let r of[-1,1]){let i=r*e;for(let[e,r]of[[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]])t.bar(n,[i+e,-.5,r],[i+e*.8,8.2,r*.8],.075);for(let e=0;e<6;e++){let a=e*1.36,o=a+1.36,s=e%2?1:-1;for(let e of[-.42,.42])t.bar(n,[i-s*.42,a,e],[i+s*.42,o,e],.035,6);t.bar(n,[i+r*.42,a,-s*.42],[i+r*.42,o,s*.42],.035,6)}t.cyl(X.rubber,.62,.4,[i,.3,-.9],[Math.PI/2,0,0],20),t.box(X.iron,[.5,.5,.5],[i,8.35,-.2]).cyl(X.head,.24,.05,[i,8.35,-.48],[Math.PI/2,0,0],16)}for(let[r,i]of[[7.999999999999999,-.36],[7.999999999999999,.36],[6.6,-.36],[6.6,.36]])t.bar(n,[-e,r,i],[e,r,i],.07);let r=(e*2-1.6)/24;for(let n=0;n<24;n++)for(let i=0;i<2;i++)t.box((n+i)%2?Y(0xe8dfc8,.1,.7,.35):Y(1775384,.1,.7,.3),[r*.98,.62,.05],[-e+.8+(n+.5)*r,6.9799999999999995+i*.64,-.46],[0,0,0],.01);return t.build()}(Math.min(e.wL[0],e.wR[0])-1.2),i);return e.at(0,0,w.position),w.position.y=t.height(w.position.x,w.position.z),w.rotation.y=e.heading(0),w.castShadow=w.receiveShadow=!0,s.add(w),{group:s,boulders:f,debris:m,debrisCounts:h,posts:b}}(n,r,this.rocks,i,this.metal,this.metalMany,o),e.biome===0&&(this.tumbleweeds=new ux(this.metalMany,r),t.add(this.tumbleweeds.mesh)),this.water=function(e,t){let n=new ii,r=[],i={i:0,s:0,lat:0};for(let n of e.water){let a=[],o=[],s=[],c=e.at(n.s,n.lat),l=Math.ceil(n.halfLen*1.7),u=new Map,d=(e,n)=>{let r=e+`,`+n,i=u.get(r);return i===void 0&&(u.set(r,i=a.length/3),a.push(e,0,n),o.push(-t.ground(e,n))),i},f=Math.round(c.x),p=Math.round(c.z);for(let n=-l;n<l;n+=1)for(let r=-l;r<l;r+=1){let a=f+n,o=p+r;if(Math.min(t.ground(a,o),t.ground(a+1,o),t.ground(a,o+1),t.ground(a+1,o+1))>.02||(e.project(a,o,-1,i),Math.abs(i.lat)>e.wall(i.i,i.lat)+(e.def.biome===2?34:6)))continue;let c=[d(a,o),d(a+1,o),d(a,o+1),d(a+1,o+1)];s.push(c[0],c[2],c[1],c[1],c[2],c[3])}if(!s.length)continue;let m=new lo;m.setAttribute(`position`,new ya(new Float32Array(a),3)),m.setAttribute(`aDepth`,new ya(new Float32Array(o),1)),m.setIndex(s),r.push(m)}let a=new td({transparent:!0,depthWrite:!0,uniforms:{...ly(),...y2.uniforms},vertexShader:`
      attribute float aDepth; varying float vDepth; varying vec3 vWPos; varying vec4 vClip;
      void main() {
        vDepth = aDepth; vWPos = position;
        vClip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position = vClip;
      }`,fragmentShader:`
      #define BIOME ${sy}
      ${cy} ${_2}
      varying float vDepth; varying vec3 vWPos; varying vec4 vClip;
      ${y2.pars}
      void main() {
        if (vDepth < 0.0) discard;
        #if BIOME == 1
          vec3 col = vec3(0.66, 0.84, 0.95);
        #else
          vec3 col = vec3(0.30, 0.62, 0.66);
        #endif
        float alpha = 0.9;
        if (vDepth < 0.05) col = vec3(0.86, 0.93, 0.88);
        ${y2.body}
        gl_FragColor = vec4(col, alpha);
      }`});for(let e of r){let t=new gs(e,a);t.renderOrder=20,n.add(t)}return n}(n,r),t.add(this.props.group,this.water),this.planar=new m3(n.water.map(e=>new Ea(n.at(e.s,e.lat).setY(0),e.halfLen*1.3))),this.planar.skip.push(this.water,...this.props.debris),t.add(this.sun,this.sun.target),t.traverse(e=>{e instanceof yo&&(e.autoUpdate=!1,this.lods.push({lod:e,base:e.levels.map(e=>e.distance)}))}),t.traverse(e=>{e instanceof ec&&(e.customDepthMaterial=yv)}),t.updateMatrixWorld(),t.matrixWorldAutoUpdate=!1}get obstacles(){return[...this.rocks,...this.props.posts,...this.scenery.posts]}configure(e){(function(e){for(let t of w3)`LITE`in t.defines!==e&&(e?t.defines.LITE=``:delete t.defines.LITE,t.needsUpdate=!0)})(e.lite),this.lite=e.lite;for(let t of this.props.boulders)t.mesh.geometry=e.lite?t.light:t.full;this.props.debris.forEach((t,n)=>{t.count=Math.round(this.props.debrisCounts[n]*e.debris)}),this.cliffs?.traverse(t=>{t.castShadow=!e.lite});for(let t of this.scenery.patches)t.mesh.castShadow=!e.lite,t.far&&(t.mesh.count=Math.ceil(t.count*(e.lite?.35+e.debris*.5:e.debris*.4+.6)));for(let t of this.props.group.children)!this.props.boulders.some(e=>e.mesh===t)&&!this.props.debris.includes(t)&&(t.castShadow=!e.lite);for(let t of this.scenery.crowd)t.visible=!e.lite||e.lod>=.7;for(let t of this.scenery.furniture)t.castShadow=!e.lite;this.reach=e.lite?130+170*e.lod:1/0,this.near=e.lite?e.lod<.7?-1:38*e.lod:70*e.lod,this.herd?.dispose(),this.herd=null;let{props:t,scenery:n}=this,r=[...n.patches.map(e=>e.mesh),...n.furniture,...t.group.children.filter(e=>e instanceof ec)];for(let t of r)t.visible=!e.lite;if(e.lite){let e=[],r=Math.min(this.reach+60,this.def.biome===2?190:1e3),i=(t,n,r)=>e.push({mesh:t,full:t.geometry,light:t.geometry,near:n,reach:r});for(let t of n.patches)e.push({mesh:t.mesh,full:t.full,light:t.light,near:t.far?-1:this.near,reach:r});for(let e of n.furniture)i(e,-1,this.reach);for(let n of t.group.children)if(n instanceof ec&&n.count){let r=t.debris.includes(n),a=n.userData.light;a?e.push({mesh:n,full:n.geometry,light:a,near:26,reach:this.reach*.35}):i(n,n.castShadow?60:-1,r?this.reach*.35:this.reach)}this.herd=new Tv(e),this.scene.add(this.herd.group)}this.scale=e.lod;for(let{lod:t,base:n}of this.lods)t.levels.forEach((t,r)=>{t.distance=n[r]*e.lod});this.tick=0}updateLods(e){if(this.herd?.update(e),this.tick++%5)return;let t=e.position;this.terrain.arrange(t.x,t.z,this.scale);for(let{lod:t}of this.lods)t.visible&&t.update(e);if(this.lite)for(let e of this.scenery.crowd)e.visible=this.scale>=.7&&e.position.distanceTo(t)<this.reach+40;else{for(let t of this.props.group.children){let n=t instanceof ec?t.boundingSphere:null;n&&(t.visible=n.center.distanceTo(e.position)-n.radius<(this.props.debris.includes(t)?this.reach*.35:this.reach))}for(let t of this.scenery.furniture)t.visible=t.boundingSphere.center.distanceTo(e.position)-t.boundingSphere.radius<this.reach;for(let{mesh:t,full:n,light:r}of this.scenery.patches){let i=t.boundingSphere,a=i.center.distanceTo(e.position)-i.radius;t.geometry=a<this.near?n:r,t.visible=a<1200}}}herd=null;scale=1;lite=!1;near=70;tick=0;reach=1/0;dispose(){this.herd?.dispose(),this.herd=null;let e=new Set;this.scene.traverse(t=>{if(t instanceof yo)for(let e of t.levels)e.object.geometry.dispose();if(t instanceof ec&&t.dispose(),t instanceof gs){t.geometry.dispose();for(let n of[t.material].flat())e.add(n)}});for(let e of this.scenery.patches)e.full.dispose(),e.light.dispose();for(let e of this.props.boulders)e.full.dispose(),e.light.dispose();for(let e of this.props.debris)e.userData.light?.dispose();for(let t of e)t.dispose();this.sun.dispose(),this.planar.dispose(),this.scene.clear()}},a7=`
  float swA = uTime * 1.5;
  #ifdef USE_INSTANCING
    swA += instanceMatrix[3].x * 0.31 + instanceMatrix[3].z * 0.17;
  #endif
  transformed.xz += vec2(sin(swA + position.y * 0.5), cos(swA * 0.83 + position.x)) * aMat.x * 0.045 * max(position.y, 0.0) * 0.35;`,o7=class{car;skill;track;rocks;lane=0;goal=0;stuck=0;reverse=0;tried=!1;think=0;nitroHold=0;p=new H;wantsReset=!1;lures=[];mark=0;markTime=0;constructor(e,t,n,r){this.car=e,this.skill=t,this.track=n,this.rocks=r}reset(e=0){this.lane=this.goal=e,this.stuck=this.reverse=this.nitroHold=this.markTime=0,this.mark=-1e6,this.wantsReset=this.tried=!1}step(e,t,n){let{car:r,track:i,skill:a}=this,o=r.controls,s=r.track.i,c=i.n;(this.think-=e)<=0&&(this.think=.12,this.plan(t,n)),this.lane+=(this.goal-this.lane)*o0(1.9,e);let l=7+r.speed*.36,u=r.track.s+l,d=i.index(u),f=e=>i.wall(d,e)-2.6,p=J(i.line[d]+this.lane,-f(-1),f(1));i.at(u,p,this.p);let m=s0(Math.atan2(this.p.x-r.pos.x,this.p.z-r.pos.z)-r.yaw);o.steer=J(-m*2.9+r.yawRate*.12,-1,1);let h=1/0;for(let e=1;e<=3;e++)h=Math.min(h,i.speed[(s+Math.round(e*(2+r.speed*.08)))%c]);h*=a.grip;let g=r.speed-h;o.throttle=g<-.5?1:g<1?.4:0,o.brake=g>2.5?J(g/7,.2,1):0,o.drift=Math.abs(i.curv[(s+10)%c])>.0125&&r.speed>24&&Math.abs(m)>.2&&a.bold>.45,this.nitroHold-=e;let _=i.speed[(s+60)%c]>62&&i.speed[(s+110)%c]>48&&Math.abs(m)<.12;if(this.nitroHold<=0&&r.nitro>.9-a.bold*.5&&_&&(this.nitroHold=1.2+a.bold*1.6),o.nitro=this.nitroHold>0&&h>50&&g<0,(this.markTime+=e)>7){let e=i.length;Math.abs(c0(r.track.s-this.mark+e/2,e)-e/2)<25&&(this.wantsReset=!0),this.mark=r.track.s,this.markTime=0}this.reverse>0?(this.reverse-=e,o.throttle=0,o.brake=1,o.steer=-o.steer,o.nitro=o.drift=!1):r.speed<2.5?(this.stuck+=e,this.stuck>1.6&&this.stuck<1.7&&(this.tried?this.wantsReset=!0:(this.tried=!0,this.reverse=1.1),this.stuck=1.8),this.stuck>4.5&&(this.wantsReset=!0,this.stuck=0)):r.speed>6&&(this.stuck=0,r.speed>14&&(this.tried=!1))}plan(e,t){let{car:n,track:r}=this,i=r.length,a=n.track,o=10+n.speed*.95,s=0,c=1/0,l=p0(t*.18+this.skill.seed*13)*1.5,u=this.rocks.filter(e=>c0(e.s-a.s,i)<=o+8),d=this.lures.filter(e=>c0(e.s-a.s,i)<=o+8);for(let t=-8;t<=8;t++){let f=t*1.15,p=Math.abs(f-l)*.5+Math.abs(f-this.goal)*.35,m=r.index(a.s+o*.6),h=r.line[m]+f,g=Math.min(r.wR[m]-h,r.wL[m]+h);g<4&&(p+=(4-g)*5);for(let t of e){if(t===n)continue;let e=c0(t.track.s-a.s+i/2,i)-i/2,s=n.speed-t.speed;if(e>0&&e<o&&s>-2){let n=Math.abs(h+(r.line[t.track.i]-r.line[m])-t.track.lat);n<3&&(p+=(3-n)*(6+Math.max(0,s))*(1.25-e/o))}else if(Math.abs(e)<5){let e=h-t.track.lat,n=a.lat-t.track.lat;(Math.abs(e)<2.8||Math.sign(e)!==Math.sign(n))&&(p+=14)}}for(let e of u){let t=r.index(e.s),n=Math.abs(r.line[t]+f-e.lat)-e.r;n<2.2&&(p+=(2.2-n)*22)}for(let e of d){let t=r.index(e.s),n=Math.abs(r.line[t]+f-e.lat)-e.r;n<1.6&&(p+=(1.6-n)*e.cost)}p<c&&(c=p,s=f)}this.goal=s}},s7=.13,c7=21/s7,l7=.68*Math.sqrt(c7),u7=1.31,d7=11,f7=1.05,p7=class{spec;pos=new H;vel=new H;yaw=0;pitch=0;roll=0;yawRate=0;pitchRate=0;rollRate=0;steer=0;nitro=.35;boosting=!1;drifting=!1;slip=0;speed=0;forward=0;grounded=4;wet=0;braking=!1;power=1;top=52;hold=1;ice=0;net=null;star=0;turbo=0;spin=0;safe=0;track={i:-1,s:0,lat:0};controls={throttle:0,brake:0,steer:0,drift:!1,nitro:!1};wheelY;wheelSpin;events={bump:0,land:0,splash:0,scrape:0};quat=new sn;lastComp;airTime=0;index;constructor(e,t){this.spec=e,this.index=t,this.wheelY=e.wheels.map(()=>0),this.wheelSpin=e.wheels.map(()=>0),this.lastComp=e.wheels.map(()=>s7)}place(e,t,n,r){e.at(n,r,this.pos),this.pos.y=t.height(this.pos.x,this.pos.z)+.15,this.vel.set(0,0,0),this.yaw=e.heading(n),this.pitch=this.roll=this.yawRate=this.pitchRate=this.rollRate=this.steer=this.slip=0,this.boosting=this.drifting=!1,this.star=this.turbo=this.spin=0,this.safe=1,this.lastComp.fill(s7),e.project(this.pos.x,this.pos.z,e.index(n),this.track),this.updateQuat()}get fx(){return Math.sin(this.yaw)}get fz(){return Math.cos(this.yaw)}get twirl(){if(this.spin<=0)return 0;let e=this.spin/f7;return(1-e*e)*Math.PI*4}updateQuat(){this.quat.setFromEuler(h7.set(this.pitch,this.yaw+this.twirl,this.roll,`YXZ`))}tick(e){this.star=Math.max(0,this.star-e),this.turbo=Math.max(0,this.turbo-e),this.spin=Math.max(0,this.spin-e),this.safe=Math.max(0,this.safe-e)}hit(){return this.star>0||this.safe>0||this.spin>0?!1:(this.spin=f7,this.safe=3.05,this.turbo=0,this.vel.y+=3,!0)}step(e,t,n,r){let i=this.controls,a=this.fx,o=this.fz;this.tick(e),this.spin>0&&(i.throttle=i.brake=i.steer=0,i.drift=i.nitro=!1);let s=this.star>0,c=this.vel.x*a+this.vel.z*o,l=this.vel.x*o-this.vel.z*a,u=Math.hypot(c,l),d=this.grounded>=2;this.steer+=(J(i.steer,-1,1)-this.steer)*o0(i.steer===0?10:7.5,e);let f=i.nitro&&this.nitro>0&&(this.boosting||this.nitro>.04);this.boosting=f||this.turbo>0,f&&this.turbo<=0&&(this.nitro=Math.max(0,this.nitro-e/2.9));let p=this.top/52,m=this.top*(this.boosting?u7:s?1.17:1)*this.power,h=s?1:1-this.ice,g=0;if(this.braking=!1,d){let e=this.boosting?1:i.throttle;if(e>0){let t=(this.boosting?27:s?23:17)*this.power*Math.max(1,p)*(.42+.58*h);g+=e*t*Math.max(c>m?-.35:0,1-(Math.max(c,0)/m)**1.7),c<0&&(g+=14)}i.brake>0&&(c>1?(g-=27*i.brake*(.22+.78*h),this.braking=!0):c>-11&&(g-=12*i.brake)),e===0&&i.brake===0&&(g-=J(c,-1,1)*3.2),g-=.0011/Math.max(1,p)*c*Math.abs(c);let n=J((Math.abs(this.track.lat)-t.def.road-1.5)/6,0,1),r=J((Math.abs(this.track.lat)-t.wall(this.track.i,this.track.lat)+1)/5,0,1);g-=c*(n*.09+r*.46+this.wet*.1)*(s?.3:1),this.spin>0&&(g-=c*.75)}let _=i.drift&&d&&c>9;if(_&&(this.drifting||Math.abs(this.steer)>.18)?this.drifting=!0:!_&&Math.abs(this.slip)<.16&&(this.drifting=!1),(c<7||!d)&&(this.drifting=this.drifting&&!d&&c>9),d){let t=(this.drifting?i.drift?2:4.2:9.5)*this.hold*(.1+.9*h),n=Math.exp(-t*e),r=Math.abs(l)*(1-n);l*=n,this.drifting&&(c+=r*.42*Math.sign(c)),i.drift&&!this.drifting&&c>1&&(g-=5),c+=g*e;let a=Math.max(Math.abs(c),0),o=Math.min(a*.24,(this.drifting?46:33)/Math.max(a,6));o=Math.min(o,this.drifting?2.1:1.75)*Math.sign(c||1);let s=-this.steer*o*(.72+.28*h)*Math.min(1.1,.5+.5*this.hold);this.yawRate+=(s-this.yawRate)*o0((this.drifting?5.5:10)*(.3+.7*h),e)}else this.yawRate+=(-this.steer*.7-this.yawRate)*o0(1.2,e);this.vel.x=c*a+l*o,this.vel.z=c*o-l*a;let v=Math.sin(this.pitch),y=Math.sin(this.roll),b=0,x=0,S=0,C=0,w=0,T=this.spec.wheels,E=4/T.length;for(let t=0;t<T.length;t++){let r=T[t],s=this.pos.x+a*r.z+o*r.x,l=this.pos.z+o*r.z-a*r.x,u=n.height(s,l),d=this.pos.y-r.z*v+r.x*y,f=u-d+s7,p=(f-this.lastComp[t])/e;if(this.lastComp[t]=f,f>0){C++;let e=Math.max(0,f-.42)*c7*2.4,t=Math.max(0,c7*f+e+l7*J(p,-9,9))*.25*E;b+=t,x-=t*r.z,S+=t*r.x,w=Math.max(w,f)}let m=J(u-d,-.24,.3);this.wheelY[t]+=(m-this.wheelY[t])*o0(40,e);let h=i.drift&&r.z<0&&this.drifting;this.wheelSpin[t]+=(h?c*.35:c+(this.boosting&&r.z<0?6:0))/r.r*e}let D=this.grounded<2;this.grounded=C*4/T.length,this.grounded<1?this.airTime+=e:(D&&this.airTime>.22&&(this.events.land=Math.max(this.events.land,J(-this.vel.y/9,.15,1))),this.airTime=0),this.vel.y+=(b-21)*e,C||(this.vel.y=Math.min(this.vel.y,d7)),w>.75&&(this.pos.y+=w-.75,this.vel.y=Math.max(this.vel.y,0));let O=this.yawRate*c;this.pitchRate+=(x-(d?g*.42:0))/1.75*e,this.rollRate+=(S+(d?O*.3:0))/1.15*e,C||(this.pitchRate+=(.12-this.pitch)*2.2*e,this.rollRate-=this.roll*5*e);let k=Math.exp(-(C?1.4:.9)*e);this.pitchRate*=k,this.rollRate*=k,this.pitch=J(this.pitch+this.pitchRate*e,-.6,.6),this.roll=J(this.roll+this.rollRate*e,-.55,.55),this.yaw=s0(this.yaw+this.yawRate*e),this.pos.addScaledVector(this.vel,e),this.rock(r),this.locate(e,t),this.ice=n.ice(this.pos.x,this.pos.z)*+(this.grounded>1);let A=J(-n.height(this.pos.x,this.pos.z)/.2,0,1);A>.3&&this.wet<=.3&&u>6&&(this.events.splash=J(u/40,.2,1)),this.wet=A,this.forward=c,this.speed=Math.hypot(this.vel.x,this.vel.z),this.slip=this.speed>3?Math.atan2(l,Math.abs(c)):0,this.drifting&&this.speed>11&&d&&this.addNitro(Math.min(Math.abs(this.slip),.8)*(this.speed/45)*.52*e),this.updateQuat()}locate(e,t){let n=Math.abs(this.track.lat)>t.wall(this.track.i,this.track.lat)+6;this.search=n?this.search-e:.2;let r=this.search<=0;r&&(this.search=.2),t.project(this.pos.x,this.pos.z,r?-1:this.track.i,this.track)}search=0;spun=!1;follow(e,t,n,r){this.tick(e);let i=this.net,a=J(t-i.at+.05,0,.4),o=i.x+i.vx*a,s=i.y+i.vy*a,c=i.z+i.vz*a;this.vel.set(i.vx,i.vy,i.vz),this.pos.addScaledVector(this.vel,e);let l=Math.hypot(o-this.pos.x,c-this.pos.z)>14,u=l?1:o0(9,e);this.pos.x+=(o-this.pos.x)*u,this.pos.y+=(s-this.pos.y)*u,this.pos.z+=(c-this.pos.z)*u,this.pos.y=Math.max(this.pos.y,r.height(this.pos.x,this.pos.z)-.1);let d=this.yaw;this.yaw=s0(this.yaw+s0(i.yaw-this.yaw)*(l?1:o0(12,e))),this.yawRate=s0(this.yaw-d)/Math.max(e,1e-4),this.pitch+=(i.pitch-this.pitch)*o0(12,e),this.roll+=(i.roll-this.roll)*o0(12,e),this.steer+=(i.steer-this.steer)*o0(12,e),i.star&&(this.star=Math.max(this.star,.5)),i.spin&&!this.spun&&(this.spin=f7),this.spun=!!i.spin,this.boosting=i.boost,this.drifting=i.drift,this.braking=i.brake,this.nitro=i.nitro,Object.assign(this.controls,{throttle:+i.gas,brake:+i.brake,steer:i.steer,drift:i.drift,nitro:i.boost}),this.speed=Math.hypot(i.vx,i.vz),this.forward=i.vx*this.fx+i.vz*this.fz,this.slip=this.speed>3?Math.atan2(i.vx*this.fz-i.vz*this.fx,Math.abs(this.forward)):0,this.spec.wheels.forEach((t,n)=>{let i=this.pos.x+this.fx*t.z+this.fz*t.x,a=this.pos.z+this.fz*t.z-this.fx*t.x;this.wheelY[n]+=(J(r.height(i,a)-(this.pos.y-t.z*Math.sin(this.pitch)+t.x*Math.sin(this.roll)),-.24,.3)-this.wheelY[n])*o0(40,e),this.wheelSpin[n]+=this.forward/t.r*e}),this.grounded=this.pos.y-r.height(this.pos.x,this.pos.z)<.45?4:0;let f=J(-r.height(this.pos.x,this.pos.z)/.2,0,1);f>.3&&this.wet<=.3&&this.speed>6&&(this.events.splash=J(this.speed/40,.2,1)),this.wet=f,this.locate(e,n),this.updateQuat()}addNitro(e){this.nitro=Math.min(1,this.nitro+e)}rock(e){let t=this.spec.half[1],n=this.spec.half[0]-t;if(!(e.distance(this.pos.x,this.pos.z)>this.spec.half[0]+1))for(let r of[n,-n]){let n=this.pos.x+this.fx*r,i=this.pos.z+this.fz*r,a=t+.1-e.distance(n,i);if(a<=0)continue;let[o,s]=e.normal(n,i,m7);this.pos.x+=o*a,this.pos.z+=s*a;let c=this.vel.x*o+this.vel.z*s;if(c>=0)continue;this.vel.x-=o*c*1.25,this.vel.z-=s*c*1.25;let l=-c,u=J(1-l*.02,.62,1);this.vel.x*=u,this.vel.z*=u;let d=this.fx*s-this.fz*o>0?1:-1,f=s0(Math.atan2(s*d,-o*d)-this.yaw);this.forward>0&&(this.yaw+=J(f,-.5,.5)*Math.min(.3,.05+l*.02)),l>3&&(this.events.bump=Math.max(this.events.bump,J(l/18,0,1))),this.events.scrape=1}}},m7=[0,0],h7=new dr,g7=new H,_7=new H,v7=class{terrain;solid;camera=new pf(62,1,.2,4e3);yaw=0;boost=0;shake=0;dist=6;y=0;roll=0;walk=0;constructor(e,t){this.terrain=e,this.solid=t}kick(e){this.shake=Math.min(1,this.shake+e)}snap(e){this.yaw=e.yaw,this.y=e.pos.y,this.dist=6,this.boost=this.shake=this.roll=0,this.chase(e,e.pos,0,0)}chase(e,t,n,r){let i=this.camera,a=e.yaw+J(e.slip,-.9,.9)*(e.forward>3?.55:0);this.yaw=s0(this.yaw+s0(a-this.yaw)*o0(6.5,r)),this.boost+=(+!!e.boosting-this.boost)*o0(e.boosting?5:2.6,r),this.shake*=Math.exp(-5*r),this.y+=(t.y-this.y)*o0(11,r);let o=J(e.speed/55,0,1);this.dist+=(i0(5.9,6.9,o)+this.boost*.7-(e.braking?.6:0)-this.dist)*o0(4,r);let s=Math.sin(this.yaw),c=Math.cos(this.yaw);_7.set(t.x-s*this.dist,this.y+i0(2.55,2.2,o),t.z-c*this.dist);for(let e=0;e<6&&this.solid.distance(_7.x,_7.z)<.6;e++)_7.x+=(t.x-_7.x)*.22,_7.z+=(t.z-_7.z)*.22;_7.y=Math.max(_7.y,this.terrain.height(_7.x,_7.z)+.9);let l=this.shake*.22+this.boost*.026+o*.007,u=n*24;_7.x+=p0(u)*l,_7.y+=p0(u+50)*l,_7.z+=p0(u+90)*l,i.position.copy(_7),g7.set(t.x+s*6.5,this.y+1.25,t.z+c*6.5),i.up.set(0,1,0),i.lookAt(g7),this.roll+=(J(-e.yawRate*e.speed*.0011,-.05,.05)-this.roll)*o0(4,r),i.rotateZ(this.roll),this.fov(i0(60,68,o)+this.boost*14)}orbit(e,t,n=!1){this.walk+=(+!!n-this.walk)*.06;let r=n?2.3+t*.25:2.55+Math.sin(t*.13)*.55,i=6.4-this.walk*.7;_7.set(e.x+Math.sin(r)*i,e.y+1.35+.35*Math.sin(t*.21),e.z+Math.cos(r)*i),_7.y=Math.max(_7.y,this.terrain.height(_7.x,_7.z)+.5),this.camera.position.copy(_7),this.camera.up.set(0,1,0);let a=this.camera.aspect>1.1?1.7:0;g7.set(e.x-Math.cos(r)*a,e.y+1.1,e.z+Math.sin(r)*a),this.camera.lookAt(g7),this.fov(46)}fov(e){this.camera.aspect<1&&(e=Math.min(92,e*1.28)),Math.abs(this.camera.fov-e)>.01&&(this.camera.fov=e,this.camera.updateProjectionMatrix())}};function y7(e,t){let n=e.spec.half[0]-e.spec.half[1];t[0]=e.pos.x+e.fx*n,t[1]=e.pos.z+e.fz*n,t[2]=e.pos.x-e.fx*n,t[3]=e.pos.z-e.fz*n}var b7=[0,0,0,0],x7=[0,0,0,0],S7=class e{cells=new Map;static CELL=12;static key(e,t){return Math.floor(e/12)*4096+Math.floor(t/12)}onNearMiss=()=>{};onRam=()=>{};cooldown=new Map;time=0;constructor(t){for(let n of t){let t=e.key(n.x,n.z);(this.cells.get(t)??this.cells.set(t,[]).get(t)).push(n)}}reset(){this.cooldown.clear(),this.time=0}step(e,t){this.time+=t;for(let t=0;t<e.length;t++){e[t].net||this.rocks(e[t]);for(let n=t+1;n<e.length;n++)this.pair(e[t],e[n])}}near(e,t,n,r,i){let a=e.index+`:`+t;r<.12?this.cooldown.set(a,this.time+3):r>1.15||i<9||(this.cooldown.get(a)??-1)>this.time||(this.cooldown.set(a,this.time+3),this.onNearMiss(e,n))}pair(e,t){let n=t.pos.x-e.pos.x,r=t.pos.z-e.pos.z;if(n*n+r*r>60||Math.abs(e.pos.y-t.pos.y)>1.9)return;y7(e,b7),y7(t,x7);let i=e.spec.half[1],a=t.spec.half[1],o=1/0;for(let n=0;n<4;n+=2)for(let r=0;r<4;r+=2){let s=x7[r]-b7[n],c=x7[r+1]-b7[n+1],l=Math.hypot(s,c)||.001,u=l-i-a;if(o=Math.min(o,u),u>=0)continue;let d=s/l,f=c/l,p=e.net?1e5:e.spec.mass*(e.star>0?6:1),m=t.net?1e5:t.spec.mass*(t.star>0?6:1),h=1/(p+m);e.pos.x+=d*u*m*h,e.pos.z+=f*u*m*h,t.pos.x-=d*u*p*h,t.pos.z-=f*u*p*h;let g=(t.vel.x-e.vel.x)*d+(t.vel.z-e.vel.z)*f;if(g<0){let i=-1.35*g*h;e.vel.x-=d*i*m,e.vel.z-=f*i*m,t.vel.x+=d*i*p,t.vel.z+=f*i*p;let a=n===0?1:-1,o=r===0?1:-1,s=d*e.fz-f*e.fx,c=d*t.fz-f*t.fx;e.yawRate-=J(a*s*i*m*.07,-.8,.8),t.yawRate+=J(o*c*i*p*.07,-.8,.8);let l=J(-g/14,0,1);l>.06&&(e.events.bump=Math.max(e.events.bump,l),t.events.bump=Math.max(t.events.bump,l))}}if(o<.25&&e.star>0!=t.star>0){let[n,r]=e.star>0?[e,t]:[t,e];r.spin<=0&&r.safe<=0&&(r.net||r.hit())&&this.onRam(n,r)}let s=Math.hypot(e.vel.x-t.vel.x,e.vel.z-t.vel.z),c=`c`+e.index+t.index;this.near(e,c,`car`,o,e.speed>22?s+3:0),this.near(t,c,`car`,o,t.speed>22?s+3:0)}rocks(t){y7(t,b7);let n=t.spec.half[1];for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=this.cells.get(e.key(t.pos.x+r*e.CELL,t.pos.z+i*e.CELL));if(a)for(let e of a){if(t.pos.y>e.y+e.r*1.1)continue;let r=1/0;for(let i=0;i<4;i+=2){let a=b7[i]-e.x,o=b7[i+1]-e.z,s=Math.hypot(a,o)||.001,c=s-e.r*.9-n;if(r=Math.min(r,c),c>=0)continue;let l=a/s,u=o/s;t.pos.x-=l*c,t.pos.z-=u*c;let d=t.vel.x*l+t.vel.z*u;if(d<0){t.vel.x-=l*d*1.35,t.vel.z-=u*d*1.35;let e=l*t.fz-u*t.fx;t.yawRate+=J((i===0?1:-1)*e*-d*.07,-1.4,1.4),t.vel.y+=Math.min(2.5,-d*.09),t.events.bump=Math.max(t.events.bump,J(-d/16,0,1))}}e.quiet||this.near(t,`r`+e.x,`rock`,r,t.speed>20?t.speed:0)}}}},C7=1/120,w7=3,T7=1.1,E7=135,e9=1/15,t9=e=>e.charAt(0)+e.slice(1).toLowerCase(),n9=class{renderer;world;racers=[];cars=[];drivers=[];views=[];race;items;toys;slot=new bb(()=>this.act(`item`));collisions;effects;flames;contact;chase;fxScene=new fi;snowfall=new g2;input=new T0;audio=new S0;ads=new xb;raced=!1;pipeline;tech=ry(!0);auto=new av;trim=new av(!0);hud=new Tb;lab;screens;showcase;uTime=Q.uTime;mode=`menu`;paused=!1;rules;look;group=null;net=null;raceId=``;waited=0;sendWait=0;panel=null;quality;preset;acc=0;modeTime=0;count=0;demoTime=0;fps=0;fpsAcc=0;fpsN=0;driftBank=0;resetWait=0;eye=new H;ahead=new H;touch;tags=$(`div.tags`);wipeLine=$(`div.wipe`,{hidden:!0});demoName=$(`div.demo-name`,{hidden:!0});app;constructor(e,t){this.renderer=e,this.app=t.parentElement,function(e){(function(e){w4.value=C4(e,1024,`
    vec4 bake(vec2 uv) {
      return vec4(0.5 + 0.8 * fbm(uv, 4.0, 7, 1.0), 0.5 + 0.8 * fbm(uv, 48.0, 4, 2.0), ridged(uv, 6.0, 6, 3.0), 0.5 + 0.8 * fbm(uv, 7.0, 6, 4.0));
    }`)})(e),function(e){let t=(e,t,n)=>`vec2 ${e}Slope(vec2 uv) { float e = ${(1/n).toFixed(8)}, h = ${e}(uv); return clamp(vec2(h - ${e}(uv + vec2(e, 0.0)), h - ${e}(uv + vec2(0.0, e))) * ${t.toFixed(1)}, -0.94, 0.94); }`;t3.value=C4(e,1024,`
    float rock(vec2 uv) {
      vec2 w = uv + 0.018 * vec2(fbm(uv, 6.0, 4, 20.0), fbm(uv, 6.0, 4, 25.0));
      float big = smoothstep(0.0, 0.075, cells(w, 5.0, 3.0).x), small = smoothstep(0.0, 0.10, cells(w * 1.0 + 0.31, 15.0, 8.0).x);
      // Bedding planes: thin horizontal ledges.
      float bed = 0.5 + 0.5 * gnoise(vec2(uv.x * 0.25, uv.y), 32.0, 31.0);
      return big * 0.42 + small * 0.13 + bed * 0.09 + 0.30 * ridged(uv, 8.0, 5, 11.0) + 0.16 * fbm(uv, 40.0, 4, 14.0);
    }
    ${t(`rock`,26,1024)}
    vec4 bake(vec2 uv) { return vec4(rockSlope(uv) * 0.5 + 0.5, rock(uv), 0.5 + 0.8 * fbm(uv, 10.0, 5, 42.0)); }`),n3.value=C4(e,1024,`
    float mud(vec2 uv) {
      vec2 w = uv + 0.010 * vec2(fbm(uv, 12.0, 3, 20.0), fbm(uv, 12.0, 3, 25.0));
      vec2 a = cells(w, 9.0, 3.0), b = cells(w, 23.0, 5.0);
      // Plates curl up slightly at their rims.
      return smoothstep(0.0, 0.055, a.x) * (0.55 + 0.25 * smoothstep(0.5, 0.0, a.x)) + 0.16 * smoothstep(0.0, 0.08, b.x) + 0.06 * fbm(uv, 60.0, 3, 9.0);
    }
    float sand(vec2 uv) {
      float r = 0.5 + 0.5 * sin(6.2831853 * (uv.y * 14.0 + 0.55 * fbm(uv, 5.0, 4, 6.0)));
      return 0.30 * r * r * (0.6 + 0.4 * gnoise(uv, 7.0, 2.0)) + 0.16 * fbm(uv, 90.0, 3, 17.0);
    }
    ${t(`mud`,17,1024)} ${t(`sand`,26,1024)}
    vec4 bake(vec2 uv) { return vec4(mudSlope(uv), sandSlope(uv)) * 0.5 + 0.5; }`),r3.value=C4(e,1024,`
    float scratches(vec2 uv) {
      // Long thin lines at a few angles; integer directions keep them tiling.
      float s = 0.0;
      vec2 dirs[4] = vec2[4](vec2(1, 3), vec2(-2, 5), vec2(3, 1), vec2(5, -2));
      for (int i = 0; i < 4; i++) {
        vec2 d = dirs[i]; float across = dot(uv, vec2(d.y, -d.x)) * 9.0, along = dot(uv, d) * 2.0;
        float id = floor(across), f = abs(fract(across) - 0.2 - 0.6 * h1(vec2(id, float(i)), 512.0, 4.0));
        float cut = smoothstep(0.35, 0.6, gnoise(vec2(along / 8.0, (id + 0.5) / 64.0), 16.0, 60.0 + float(i)) + 0.35);
        s = max(s, smoothstep(0.022, 0.004, f) * cut * h1(vec2(id, float(i) + 9.0), 512.0, 7.0));
      }
      return s;
    }
    float metal(vec2 uv) {
      float dent = -0.55 * smoothstep(0.42, 0.75, gnoise(uv, 7.0, 71.0) + 0.5 * gnoise(uv, 3.0, 75.0) + 0.18);
      return dent + 0.10 * gnoise(uv, 9.0, 80.0) - 0.05 * scratches(uv) + 0.004 * fbm(uv, 120.0, 2, 5.0);
    }
    ${t(`metal`,24,1024)}
    vec4 bake(vec2 uv) { return vec4(metalSlope(uv) * 0.5 + 0.5, scratches(uv), 0.5 + 0.8 * fbm(uv, 5.0, 6, 33.0)); }`)}(e)}(e);let n=e.shadowMap,r=n.render;n.render=(...e)=>{for(let e of this.views)e.shadowPass(!0);r.apply(n,e);for(let e of this.views)e.shadowPass(!1)},this.pipeline=new x4(e);let i=e=>{try{return JSON.parse(n0.get(e)??`null`)}catch{return null}};this.rules=S6(i(`rules`)??v6);let a=i(`look`)??{};this.look={name:typeof a.name==`string`?a.name.slice(0,16):``,paint:m6(a.paint,d6),flag:m6(a.flag,f6)};let o=matchMedia(`(pointer: coarse)`).matches?`quality.phone2`:`quality`,s=n0.get(o);this.quality=s&&(s===`auto`||s in rv&&s!==`mini`)?s:`auto`;let c=e=>{n0.set(o,e),this.setQuality(e)};this.lab=new c8(this.tech,()=>void this.speedTest(),c),this.showcase=new URLSearchParams(location.search).has(`lab`),this.screens=new s8({race:()=>{this.goFullscreen(),this.next()},resume:()=>this.setPaused(!1),restart:()=>void this.next(),quit:()=>this.quit(),lab:()=>this.lab.toggle(),demo:()=>this.startDemo(),mute:()=>this.audio.toggleMute(),quality:c,stick:e=>{n0.set(`stick`,e),l(e)},rules:e=>this.setRules(e),look:e=>this.setLook(e),view:e=>this.view(e),createGroup:()=>void this.enterGroup(ib(),!0),joinGroup:e=>void this.enterGroup(ab(e)),leaveGroup:()=>this.leaveGroup(),startGroup:()=>{this.goFullscreen(),this.group?.call()},backToGroup:()=>this.backToGroup()},this.audio.muted,this.showcase);let l=e=>{this.input.touch.mode=e,this.app.classList.toggle(`round`,e===`round`),this.screens.setStick(e)};l(n0.get(`stick`)===`slider`?`slider`:`round`),this.touch=function(e,t,n){let r=$(`i`),i=$(`div.stick`,{},r),a=$(`div.steer`,{"aria-label":`Steer`},i),o=e.touch,s=-1,c=e=>{let t=i.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,a=e.clientY-t.top-t.height/2,s=o.mode===`round`,[c,l]=o.turned?[a,-n]:[n,a],u=J(c/l8,-1,1),d=s?J(l/l8,-1,1):0;o.steer=Math.abs(u)<(s?.1:.06)?0:Math.sign(u)*Math.min(1,Math.abs(u)*1.1)**1.25,s&&(o.back=J((d-.12)/.4,0,1),o.gas=o.back?0:Math.max(J(-d/.35,0,1),Math.abs(u)>.35?.55:0));let f=Math.max(1,Math.hypot(u,d));r.style.transform=`translate(${u/f*38}px, ${d/f*38}px)`},l=()=>{s=-1,o.steer=o.gas=o.back=0,r.style.transform=``,i.classList.remove(`held`)};a.addEventListener(`pointerdown`,e=>{s===-1&&(s=e.pointerId,a.setPointerCapture(s),i.classList.add(`held`),c(e))}),a.addEventListener(`pointermove`,e=>{e.pointerId===s&&c(e)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])a.addEventListener(e,e=>{e.pointerId===s&&l()});let u=(t,n,r)=>{let i=$(`button.`+t,{type:`button`},n),a=t=>{e.touch[r]=t,i.classList.toggle(`on`,t)};return i.addEventListener(`pointerdown`,e=>{i.setPointerCapture(e.pointerId),a(!0)}),i.addEventListener(`pointerup`,()=>a(!1)),i.addEventListener(`pointercancel`,()=>a(!1)),i.addEventListener(`contextmenu`,e=>e.preventDefault()),i};return $(`div.touch`,{hidden:!0},a,u(`t-drift`,`Drift`,`drift`),u(`t-nitro`,`Nitro`,`nitro`),u(`t-brake`,`Brake`,`brake`),$(`button.t-pause`,{type:`button`,onclick:t},`II`),$(`button.t-reset`,{type:`button`,onclick:n,"aria-label":`Reset car`},`R`))}(this.input,()=>this.act(`pause`),()=>this.act(`reset`)),t.append(this.tags,this.hud.root,this.touch,this.slot.root,this.wipeLine,this.demoName,...this.screens.root,this.lab.root),this.input.onAction=e=>this.act(e);let u=()=>this.audio.unlock();for(let e of[`pointerup`,`touchend`,`click`,`keydown`])addEventListener(e,u);addEventListener(`touchstart`,()=>{this.input.touch.active=!0,this.app.classList.add(`is-touch`),this.resize()},{once:!0,passive:!0}),matchMedia(`(pointer: coarse)`).matches&&(this.input.touch.active=!0,this.app.classList.add(`is-touch`)),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.playing&&!this.group&&this.setPaused(!0),this.audio.suspend(document.hidden||this.ads.open)}),addEventListener(`resize`,()=>{document.activeElement instanceof HTMLInputElement||(this.seen=this.visible()),this.resize()});for(let e of[`resize`,`scroll`])visualViewport?.addEventListener(e,()=>{this.alert=performance.now()+700});for(let e of[`gesturestart`,`gesturechange`,`dblclick`])document.addEventListener(e,e=>e.preventDefault(),{passive:!1});document.addEventListener(`touchmove`,e=>{e.touches.length>1&&e.cancelable&&e.preventDefault()},{passive:!1}),this.auto.onChange=()=>{this.quality===`auto`&&this.applyPreset()},this.trim.onChange=()=>this.resize(),this.fxScene.add(this.snowfall.mesh),this.snowfall.mesh.renderOrder=32,this.loadMap(this.rules.map),this.crew(this.soloField()),this.setQuality(this.quality),this.screens.setRules(this.rules),this.screens.setLook(this.look),this.toMenu(),this.ads.onOpen=e=>{this.audio.suspend(e||document.hidden)},this.ads.ready();let d=/^#room-([a-z0-9]{3,12})$/.exec(location.hash)?.[1];d&&(this.screens.show(`friends`),this.enterGroup(d)),addEventListener(`hashchange`,()=>{let e=/^#room-([a-z0-9]{3,12})$/.exec(location.hash)?.[1];e&&e!==this.group?.code&&this.mode===`menu`&&(this.screens.show(`friends`),this.enterGroup(e))})}get playing(){return(this.mode===`race`||this.mode===`countdown`)&&!this.paused}get record(){return Number(n0.get(this.bestKey))||null}get bestKey(){return`best.${this.rules.map}.${this.rules.top}${this.rules.items?`.items`:``}`}loadMap(e){if(this.world?.def.id!==e&&(this.dropCars(),this.world?.dispose(),this.world=new i7((e=>_6.find(t=>t.id===e)??g6)(e)),function(e,t){(function(e){E4.value?.dispose(),E4.value=C4(e,2048,`#define BIOME ${sy}
uniform sampler2D uNoise; ${T4}
vec4 bake(vec2 uv) { return vec4(strataAt(uv.x * 256.0 - 20.0), 1.0); }`,4,{uNoise:w4})})(e),t.scene.environment=function(e){g3?.dispose();let t=new fi,n=y4({uNoise:w4},`
    varying vec3 vDir; uniform sampler2D uNoise;
    ${h3}
    void main() { gl_FragColor = vec4(environment(normalize(vDir)), 1.0); }`,{side:1,vertexShader:`varying vec3 vDir; void main() { vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`}),r=new vu(10,48,24);t.add(new gs(r,n)),Q.uTime.value=0;let i=new cm(e),a=i.fromScene(t,.01),o=a.texture;return g3=a,i.dispose(),n.dispose(),r.dispose(),o}(e),function(e){let t=new En(6,1,{type:l,depthBuffer:!1}),n=y4({uNoise:w4},`
    uniform sampler2D uNoise; ${h3}
    void main() {
      float k = floor(gl_FragCoord.x), s = mod(k, 2.0) < 0.5 ? 1.0 : -1.0;
      vec3 n = k < 2.0 ? vec3(s, 0.0, 0.0) : k < 4.0 ? vec3(0.0, s, 0.0) : vec3(0.0, 0.0, s), sum = vec3(0.0);
      vec3 t = normalize(cross(n, vec3(0.31, 0.52, 0.79))), b = cross(n, t);
      for (int i = 0; i < 512; i++) {
        float u = (float(i) + 0.5) / 512.0, a = float(i) * 2.3999632, r = sqrt(u);
        sum += min(environment(normalize(t * cos(a) * r + b * sin(a) * r + n * sqrt(1.0 - u))), vec3(20.0));
      }
      gl_FragColor = vec4(sqrt(sum / 512.0 / 4.0), 1.0);
    }`),r=new S2(n),i=new Uint8Array(24);e.setRenderTarget(t),r.render(e),e.readRenderTargetPixels(t,0,0,6,1,i),e.setRenderTarget(null),b3.value.forEach((e,t)=>{let n=e=>(i[t*4+e]/255)**2*4;e.set(n(0),n(1),n(2))}),t.dispose(),n.dispose(),r.dispose()}(e),l4(e,t.scene,t.casters,t.track.bounds)}(this.renderer,this.world),this.pipeline.attach(this.world.shadows,this.world.planar),this.effects?.dispose(),this.effects=new s2(this.world.terrain,this.world.def.biome),this.world.scene.add(this.effects.skids.mesh),this.world.planar.skip.push(this.effects.skids.mesh),this.fxScene.add(this.effects.particles.mesh),this.effects.particles.mesh.renderOrder=30,this.snowfall.kind=this.world.def.biome===1?`snow`:this.world.def.biome===2?`rain`:null,this.audio.rain=this.world.def.biome===2,this.chase=new v7(this.world.terrain,this.world.solid),this.preset)){let e=this.preset;this.preset=void 0,this.usePreset(e),this.resize()}}dropCars(){for(let e of this.views)e.dispose();this.flames?.dispose(),this.contact?.dispose(),this.toys?.dispose(),this.views=[]}crew(e){this.dropCars();let{world:t,rules:n}=this;this.racers=e,this.ids=e.map(e=>e.id),this.cars=e.map((e,r)=>{let i=new p7(e.spec,r);return i.top=n.top/3.6,i.hold=t.def.grip,i}),this.drivers=e.map((e,n)=>new o7(this.cars[n],e.kind===`ai`?C6[e.skill??0]:w6,t.track,t.rocks)),this.views=e.map((e,n)=>new nx(this.cars[n],t.metal,t.metalMany,e.paint,f6[e.flag].color));for(let e of this.views)t.scene.add(e.group);this.flames=new m2(this.cars),this.flames.mesh.material.depthTest=this.preset?.lite??!1,this.fxScene.add(this.flames.mesh),this.flames.mesh.renderOrder=31,this.contact=new lv(this.cars),this.contact.mesh.visible=this.preset?.lite??!1,t.scene.add(this.contact.mesh),t.planar.skip.push(this.contact.mesh),this.collisions=new S7(t.obstacles),this.race=new Cb(t.track,n.laps),this.items=new _b(t.track,t.terrain,t.rocks),this.items.reset(this.cars.length),this.toys=new xy(this.items,this.cars.length,t.def.biome,t.metalMany),this.slot.dress(t.def.biome,function(e,t){let n=[[`turbo`,`turbo`,wy,.35,-.62,.05],[`star`,`star`,Ty,-.42,0,.12],[`trap`,`trap`+t,by[t][0],t===1?.35:.5,0,t===2?.5:.26],[`ball`,`ball`+t,by[t][1],.95,0,.3]],r={},i=n.filter(([,e])=>!Ey.has(e));if(i.length){let t=new fi,n=new pf(24,1,.1,50),r=new En(Cy,Cy,{samples:4}),a=new rd({vertexColors:!0,roughness:.62});a.onBeforeCompile=e=>{e.vertexShader=`attribute vec4 aMat; varying float vGlow;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGlow = aMat.w;`),e.fragmentShader=`varying float vGlow;
`+e.fragmentShader.replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += vColor.rgb * vGlow * 0.9;`)};let o=(e,n,r,i,a)=>{let o=new gf(e,n);o.position.set(r,i,a),t.add(o)};t.add(new ef(0xdfe8f2,5718060,1.5)),o(0xfff0d8,3.6,-3,5,5),o(0xffb878,3.2,5,2.5,-4),o(0x9cc4ff,1.4,-5,1,-3);let s=new gs(void 0,a),c=new Uint8Array(147456),l=document.createElement(`canvas`),u=l.getContext(`2d`);l.width=l.height=Cy,t.add(s);let d=e.getClearAlpha();for(let[,o,d,f,p,m]of i){a.color.setScalar(/^(trap|ball)1$/.test(o)?.58:o===`ball0`||o===`trap2`?1.5:1);let i=o===`trap2`?.8:1.06,h=d();h.center(),h.computeBoundingBox(),s.geometry=h,s.rotation.set(0,f,p,`ZYX`);let g=h.attributes.position,_=new H,v=0;s.updateMatrixWorld(),n.position.set(0,Math.sin(m),Math.cos(m)).multiplyScalar(12),n.lookAt(0,0,0),n.updateMatrixWorld();let y=9,b=-9,x=9,S=-9;for(let e=0;e<g.count;e++)_.fromBufferAttribute(g,e).applyMatrix4(s.matrixWorld).applyMatrix4(n.matrixWorldInverse),y=Math.min(y,_.x),b=Math.max(b,_.x),x=Math.min(x,_.y),S=Math.max(S,_.y);v=Math.max(b-y,S-x)/2,n.fov=Math.atan(v*i/11.2)*360/Math.PI,n.updateProjectionMatrix(),n.setViewOffset(Cy,Cy,(y+b)/2/(v*i)*(Cy/2),-(x+S)/2/(v*i)*(Cy/2),Cy,Cy),e.setRenderTarget(r),e.setClearAlpha(0),e.clear(),e.render(t,n),e.readRenderTargetPixels(r,0,0,Cy,Cy,c);let C=u.createImageData(Cy,Cy);for(let e=0;e<Cy;e++)for(let t=0;t<Cy;t++){let n=((191-e)*Cy+t)*4,r=(e*Cy+t)*4,i=c[n+3]/255;for(let e=0;e<3;e++)C.data[r+e]=i?255*Math.min(1,c[n+e]/255/i)**(1/2.2):0;C.data[r+3]=c[n+3]}u.putImageData(C,0,0),Ey.set(o,l.toDataURL()),h.dispose(),n.clearViewOffset()}e.setRenderTarget(null),e.setClearAlpha(d),r.dispose(),a.dispose()}for(let[e,t]of n)r[e]=Ey.get(t);return r}(this.renderer,t.def.biome)),t.scene.add(this.toys.group),t.planar.skip.push(this.toys.group);for(let e of this.drivers)e.lures=n.items?this.items.lures:[];let r=e=>e.index===0&&this.mode!==`menu`,i=e=>e.pos.distanceTo(this.eye)<45;this.items.onCube=(e,t)=>{this.effects.glitter(t.x,t.y,t.z,e.vel.x*.5,e.vel.z*.5,22,7),r(e)&&this.audio.cube()},this.items.onUse=(e,t)=>this.usedItem(e,t),this.items.onHit=(e,n)=>{this.effects.cloud(e,.9),n.kind===`trap`&&t.def.biome===3&&this.effects.burst(e,.3),i(e)&&this.audio.toy(t.def.biome,n.kind),r(e)&&e.spin>0&&(this.audio.spinOut(),this.chase.kick(.5),this.hud.toast(yb[t.def.biome][n.kind][1]))},this.items.onDrop=e=>this.group?.drop(e),this.collisions.onRam=(e,t)=>{this.effects.burst(t,.7),r(t)?(this.audio.spinOut(),this.chase.kick(.6)):r(e)&&this.audio.boing()},this.race.onLap=e=>{e.car.index||this.mode===`demo`||(this.audio.lap(),this.hud.banner(e.lap===this.race.laps?`Final lap`:`Lap ${e.lap}`))},this.race.onFinish=e=>{e.car.index===0&&this.mode===`race`&&this.finish()},this.collisions.onNearMiss=(e,t)=>{e.net||(e.addNitro(.1),e.index===0&&this.mode===`race`&&(this.hud.toast(t===`car`?`Near miss`:`Close shave`),this.audio.chime()))},this.tags.replaceChildren(...e.map(e=>{let t=$(`div`,{hidden:!0},e.name);return t.style.borderColor=`#`+new G(f6[e.flag].color).getHexString(),t}))}usedItem(e,t){e.pos.distanceTo(this.eye)>45||(t===`trap`||t===`ball`?this.audio.toy(this.world.def.biome,t):t===`turbo`&&this.audio.whoosh(),t===`star`&&this.effects.sparks(e,26),!e.index&&t===`star`&&this.hud.toast(`Star power`))}soloField(){let e=this.rules.rivals,t=h6([this.look.flag],e);return[{id:`me`,kind:`me`,name:`You`,spec:y8,paint:d6[this.look.paint].color,flag:this.look.flag,slot:e},...b8.slice(0,e).map((e,n)=>({id:`ai`+n,kind:`ai`,name:t9(e.name),spec:e,flag:t[n],slot:n,skill:n}))]}groupField(e){let t=e.race,n=new Map(e.players.map(e=>[e.id,e])),r=h6([...n.values()].map(e=>e.flag),b8.length);return t.grid.map((e,t)=>{let i=/^ai(\d)$/.exec(e),a=n.get(e);if(i){let n=Number(i[1])%b8.length;return{id:e,kind:`ai`,name:t9(b8[n].name),spec:b8[n],flag:r[n],slot:t,skill:n}}return{id:e,kind:a?.me?`me`:`net`,name:a?.name??`Driver`,spec:y8,paint:d6[a?.paint??0].color,flag:a?.flag??0,slot:t}}).sort((e,t)=>+(t.kind===`me`)-(e.kind===`me`))}async busy(e){this.world.def.id!==this.rules.map&&(this.screens.loading.hidden=!1,await new Promise(e=>requestAnimationFrame(()=>setTimeout(e,30))));try{e()}finally{this.screens.loading.hidden=!0}}setRules(e){if(this.group){this.group.leads&&this.group.setRules(e);return}let t=e.rivals!==this.rules.rivals;this.rules=e,n0.set(`rules`,JSON.stringify(e)),this.screens.setRules(e);for(let t of this.drivers)t.lures=e.items?this.items.lures:[];this.busy(()=>{(this.world.def.id!==e.map||t)&&(this.loadMap(e.map),this.crew(this.soloField()),this.grid())})}setLook(e){this.look=e,n0.set(`look`,JSON.stringify(e)),this.group?.setLook({...e,name:e.name||`Driver`}),this.racers[0]&&this.mode===`menu`&&(Object.assign(this.racers[0],{paint:d6[e.paint].color,flag:e.flag}),this.views[0].repaint(d6[e.paint].color,f6[e.flag].color))}view(e){this.panel=e,e===`friends`&&(this.group?this.drawGroup():(this.screens.drawFriends({busy:`Connecting`}),l6().then(e=>{e&&e!==this.net&&(this.net=e,e.lobby.onChange(()=>{this.panel===`friends`&&!this.group&&!this.joining&&this.screens.drawFriends({open:sb(e)})})),this.panel===`friends`&&!this.group&&!this.joining&&this.screens.drawFriends(e?{open:sb(e)}:{problem:a9})})))}joining=!1;alone=!1;async enterGroup(e,t=!1){if(!(!e||this.joining||this.group)){this.joining=!0,this.panel=`friends`,this.screens.drawFriends({busy:t?`Opening the group`:`Looking for your friends. This can take a few seconds.`});try{let n=this.net??await l6();if(!n){this.screens.drawFriends({problem:a9});return}let r=await ob.join(n,e,{...this.rules},{...this.look,name:this.look.name||`Driver`},t);this.group=r,this.alone=!t&&r.players.length<2,r.onChange=()=>this.onGroup(),location.hash=`room-`+e,this.screens.setShared(!0),this.onGroup()}catch{this.screens.drawFriends({problem:`Could not join that group. Try again in a moment.`})}finally{this.joining=!1}}}drawGroup(){let e=this.group,t=document.querySelector(`meta[name="share-url"]`)?.content;this.screens.setRules(e.rules),this.screens.drawGroup(e,`${t||location.href.split(`#`)[0]}#room-${e.code}`,this.alone)}onGroup(){let e=this.group;if(!e)return;if(e.players.length>1&&(this.alone=!1),e.myLook.flag!==this.look.flag&&this.mode===`menu`){let t={...this.look,flag:e.myLook.flag};this.screens.setLook(t),this.setLook(t)}if(e.lost){let e=this.mode!==`menu`;this.leaveGroup(),e||this.screens.drawFriends({problem:`The connection to the group was lost.`});return}let t=e.race;t&&t.id!==this.raceId&&t.grid.includes(e.me?.id??``)&&(this.raceId=t.id,this.toGrid(t.id)),this.panel===`friends`&&this.mode===`menu`&&this.drawGroup()}async toGrid(e){let t=this.group;this.rules={...t.race.rules},this.screens.show(null),this.lab.root.hidden=!0,await this.busy(()=>{this.loadMap(this.rules.map),this.crew(this.groupField(t)),this.grid()}),this.group===t&&t.race?.id===e&&(this.setMode(`waiting`),this.waited=0,t.loaded(e))}leaveGroup(){this.group?.leave(),this.group=null,this.raceId=``,location.hash&&(location.hash=``),this.screens.setShared(!1),this.rules=S6(JSON.parse(n0.get(`rules`)??`null`)??v6),this.screens.setRules(this.rules),this.mode===`menu`?(this.view(this.panel),this.busy(()=>{this.loadMap(this.rules.map),this.crew(this.soloField()),this.grid()})):this.toMenu()}backToGroup(){this.group?.leaveRace(),this.group?.leads&&this.group.endRace(),this.toMenu(),this.screens.show(`friends`)}exchange(e){let t=this.group;if(!t||!this.raceId||this.mode===`menu`)return;if(this.mode===`waiting`){this.waited+=e;let n=t.players.filter(e=>t.race?.grid.includes(e.id)&&e.loaded!==this.raceId);t.leads&&(t.ready||this.waited>25)&&t.go(),t.race?.id===this.raceId&&t.race.go?(this.count=4,this.setMode(`countdown`)):this.hud.wait(n.length?`Waiting for ${n.map(e=>e.name).join(`, `)}`:`Waiting`)}let n=e=>e.dist+Math.hypot(e.vx,e.vz)*Math.min(.4,Math.max(0,performance.now()/1e3-e.at+.05)),r=t.leads,i=new Map(t.players.map(e=>[e.id,e]));if(this.racers.forEach((e,a)=>{let o=this.cars[a];if(e.kind!==`me`){if(e.kind===`net`){let t=i.get(e.id),r=!t||t.inRace!==this.raceId&&this.mode!==`waiting`&&this.mode!==`countdown`;if(this.views[a].group.visible=!r,r){o.net={...i9,at:performance.now()/1e3},this.race.report(o,-1e5,null,null);return}o.net=t.car??o.net??this.hold(o),this.mode!==`countdown`&&this.mode!==`waiting`&&this.race.report(o,n(o.net),t.finish?.race===this.raceId?t.finish.time:null,t.finish?.best??null)}else if(r)o.net&&(o.net=null,this.drivers[a].reset());else{let r=Number(e.id.slice(2));o.net=t.ai.cars[r]??o.net??this.hold(o),(this.mode===`race`||this.mode===`finished`)&&this.race.report(o,n(o.net),t.ai.finish[r]??null,null)}}}),this.mode===`race`||this.mode===`finished`){for(let e of t.players)if(!e.me)for(let t of e.drops)this.items.add(e.id,t)}if(this.mode===`waiting`||(this.sendWait-=e)>0)return;this.sendWait=e9;let a=e=>{var t;let n=this.cars[e],r=n.controls;return t={x:n.pos.x,y:n.pos.y,z:n.pos.z,yaw:n.yaw,pitch:n.pitch,roll:n.roll,vx:n.vel.x,vy:n.vel.y,vz:n.vel.z,steer:n.steer,boost:n.boosting,drift:n.drifting,brake:n.braking,star:n.star>0,spin:n.spin>.3,gas:r.throttle>.1,nitro:n.nitro,dist:this.race.entries[e].dist},[eb(t.x,2),eb(t.y,2),eb(t.z,2),eb(t.yaw,3),eb(t.pitch,3),eb(t.roll,3),eb(t.vx,1),eb(t.vy,1),eb(t.vz,1),eb(t.steer,2),+!!t.boost|(t.drift?2:0)|(t.brake?4:0)|(t.gas?8:0)|(t.star?16:0)|(t.spin?32:0),eb(t.nitro,2),eb(t.dist,1)]},o=this.racers.map((e,t)=>({r:e,i:t})).filter(({r:e})=>e.kind===`ai`).sort((e,t)=>e.r.id<t.r.id?-1:1);t.send(a(0),r&&o.length?o.map(({i:e})=>a(e)):null,r?o.map(({i:e})=>this.race.entries[e].finish):null)}hold(e){return{x:e.pos.x,y:e.pos.y,z:e.pos.z,yaw:e.yaw,pitch:0,roll:0,vx:0,vy:0,vz:0,steer:0,boost:!1,drift:!1,brake:!1,gas:!1,nitro:0,dist:this.race.entries[e.index]?.dist??0,at:performance.now()/1e3}}grid(){let{world:e}=this,{track:t,terrain:n}=e;this.cars.forEach((e,r)=>{let i=(e=>({s:-9-e*7.5,lat:e%2?3.4:-3.4}))(this.racers[r].slot);e.net=null,e.place(t,n,i.s,Math.sign(i.lat)*Math.min(Math.abs(i.lat),t.def.road-2.6)),e.nitro=r?.3:.35,e.power=1,e.events.land=0,Object.assign(e.controls,{throttle:0,brake:0,steer:0,drift:!1,nitro:!1}),this.drivers[r].reset(e.track.lat-t.line[e.track.i]),this.views[r].group.visible=!0}),this.race.start(this.cars),this.collisions.reset(),this.items.reset(this.cars.length),this.effects.clear(),this.hud.clear(),this.chase.snap(this.cars[0]),this.driftBank=this.acc=0;for(let r=0;r<90;r++)for(let r of this.cars)r.step(C7,t,n,e.solid);for(let e of this.cars)e.events.land=0}setMode(e){this.mode=e,this.modeTime=0,this.paused=!1,this.input.driving=e===`race`||e===`countdown`,this.ads.playing(e===`race`),this.hud.root.hidden=e===`menu`||e===`demo`||e===`finished`,this.touch.hidden=!this.input.touch.active||e!==`race`&&e!==`countdown`,this.slot.root.hidden=!this.rules.items||e!==`race`&&e!==`countdown`,this.demoName.hidden=this.wipeLine.hidden=e!==`demo`,this.tags.hidden=!this.group||e===`menu`,e!==`waiting`&&this.hud.wait(``)}toMenu(){this.racers.some(e=>e.kind===`net`)&&this.crew(this.soloField()),this.grid(),this.setMode(`menu`),this.screens.show(`menu`)}quit(){this.group?this.backToGroup():this.toMenu()}async next(){if(this.raced){this.raced=!1;let e=this.screens.loading;e.hidden=!1;try{await this.ads.break()}finally{e.hidden=!0}}await this.busy(()=>this.startRace())}startRace(){this.group||(this.loadMap(this.rules.map),this.crew(this.soloField()),this.grid(),this.count=4,this.setMode(`countdown`),this.screens.show(null),this.lab.root.hidden=!0)}startDemo(){this.grid(),this.demoTime=0,this.setMode(`demo`),this.screens.show(null),this.lab.root.hidden=!0}finish(){this.raced=!this.group;let e=this.race.entries[0],t=Math.min(...e.laps);this.hud.banner(`Finish`),this.audio.lap(),this.setMode(`finished`),this.hud.root.hidden=!1,this.oldRecord=this.record,(this.oldRecord===null||t<this.oldRecord)&&n0.set(this.bestKey,String(t)),this.group?.finished(e.finish,t),this.drivers[0].reset(this.cars[0].track.lat-this.world.track.line[this.cars[0].track.i])}oldRecord=null;setPaused(e){(this.mode===`race`||this.mode===`countdown`)&&(this.paused=e,this.input.driving=!e,this.ads.playing(!e&&this.mode===`race`),this.touch.hidden=e||!this.input.touch.active,this.slot.root.hidden=e||!this.rules.items,this.screens.show(e?`pause`:null))}get frozen(){return this.paused&&!this.group}act(e){document.activeElement instanceof HTMLInputElement&&e!==`pause`||(e===`pause`?this.mode===`demo`?this.toMenu():this.mode===`menu`?this.screens.current!==`menu`&&this.screens.show(`menu`):this.paused&&this.screens.current===`settings`?this.screens.back():this.setPaused(!this.paused):e===`reset`?this.mode===`race`&&!this.paused&&this.resetWait<=0&&this.resetCar(this.cars[0]):e===`item`?this.mode===`race`&&!this.paused&&this.items.use(this.cars[0],this.racers[0].id,this.race.time):e===`lab`?this.showcase&&this.mode!==`demo`&&this.lab.toggle():e===`demo`?this.mode===`demo`?this.toMenu():this.showcase&&!this.group&&this.startDemo():e===`mute`&&this.screens.setMuted(this.audio.toggleMute()))}resetCar(e){let{track:t,terrain:n}=this.world,r=t.length,i=this.race.entries[e.index],a=i.off?i.lastS:e.track.s,o=t.line[t.index(a)];for(let t=0;t<8&&this.cars.some(t=>t!==e&&Math.abs((t.track.s-a+r*1.5)%r-r/2)<6&&Math.abs(t.track.lat-o)<3);t++)a-=5;e.place(t,n,a,o),this.race.relocate(e),this.drivers[e.index].reset(),this.resetWait=1,e.index===0&&this.chase.snap(e)}setQuality(e){this.quality=e,this.trim.reset(),this.auto.reset(),this.applyPreset(),this.screens.setQuality(e)}usePreset(e){if(e!==this.preset){this.preset=e,this.pipeline.configure(e),this.world.configure(e),this.world.shadows.configure(e),this.effects.particles.density=e.particles,this.effects.particles.limit=e.lite?Math.round(2e3*e.particles):3e3,this.snowfall.amount=e.lite?e.particles:1,this.contact.mesh.visible=e.lite;for(let t of[this.effects.particles.mesh,this.flames.mesh,this.snowfall.mesh])t.material.depthTest=e.lite}}applyPreset(){let e=rv[this.quality===`auto`?this.auto.preset:this.quality];this.usePreset(e),this.lab.setQuality(this.quality,e.off),this.resize()}visible(){let e=visualViewport;return e?{x:e.offsetLeft,y:e.offsetTop,w:Math.round(e.width),h:Math.round(e.height)}:{x:0,y:0,w:innerWidth,h:innerHeight}}seen=this.visible();moved=0;look0=0;alert=0;fitScreen(e){if(document.activeElement instanceof HTMLInputElement||(this.look0+=e)<(performance.now()<this.alert?.1:1))return;e=this.look0,this.look0=0;let t=this.visible(),n=this.seen;Math.abs(t.w-n.w)<1&&Math.abs(t.h-n.h)<1&&Math.abs(t.x-n.x)<1&&Math.abs(t.y-n.y)<1?this.moved=0:(this.alert=performance.now()+700,(this.moved+=Math.min(e,.1))<.12||(this.moved=0,this.seen=t,this.resize()))}resize(){let e=this.seen,t=this.input.touch.active&&e.h>e.w&&e.w<600,n=t?e.h:e.w,r=t?e.w:e.h,i=Math.min(devicePixelRatio||1,this.preset.dpr),a=this.app.style;this.app.classList.toggle(`turned`,t),a.width=n+`px`,a.height=r+`px`,a.left=e.x+(t?e.w:0)+`px`,a.top=e.y+`px`,this.input.touch.turned=t,this.renderer.setPixelRatio(i),this.renderer.setSize(n,r,!1);let o=i*this.preset.scale*(this.quality===`auto`?this.auto.scale:this.input.touch.active?this.trim.scale:1);this.pipeline.resize(n*o,r*o),this.chase.camera.aspect=n/r,this.chase.camera.updateProjectionMatrix()}goFullscreen(){if(!this.input.touch.active||document.fullscreenElement)return;let e=()=>screen.orientation.lock?.(`landscape`).catch(()=>{});try{document.documentElement.requestFullscreen?.({navigationUI:`hide`}).then(e,()=>{})}catch{}}step(e){let{track:t,terrain:n,solid:r}=this.world,{cars:i,race:a}=this,o=a.time,s=this.mode===`race`||this.mode===`finished`||this.mode===`demo`,c=performance.now()/1e3;this.resetWait-=e;let l=this.group?Math.max(...this.racers.map((e,t)=>e.kind===`ai`?-1/0:a.entries[t].dist)):a.entries[0].dist;if(i.forEach((u,d)=>{u.net?u.follow(e,c,t,n):(s?d===0&&this.mode===`race`?this.paused?Object.assign(u.controls,{throttle:0,brake:0,steer:0,drift:!1,nitro:!1}):this.input.read(u.controls):(this.drivers[d].step(e,i,o),this.drivers[d].wantsReset&&this.resetCar(u)):this.mode===`countdown`&&d===0&&(this.input.read(u.controls),this.revving=u.controls.throttle,u.controls.throttle=u.controls.brake=0,u.controls.nitro=u.controls.drift=!1),this.racers[d].kind===`ai`&&(u.power=function(e,t){let n=Math.max(-1,Math.min(1,t/130));return e*(1-(n>0?.08:.11)*n)}(C6[this.racers[d].skill??0].pace,a.entries[d].dist-l)),u.step(e,t,n,r))}),this.collisions.step(i,e),this.rules.items&&(this.mode===`race`||this.mode===`finished`)&&this.items.step(e,i,this.ids,o,e=>a.position(e),e=>this.racers[e].kind===`ai`),s)for(let e of i)!e.net&&Math.abs(e.track.lat)>E7&&(this.resetCar(e),e.index||this.hud.toast(`Back on the road`));s&&a.step(e),this.wedge(e),this.handleEvents(e)}revving=0;wedge(e){let t=this.cars[0],n=t.controls;this.mode!==`race`||!(n.throttle||n.brake)||t.pos.distanceTo(this.wedged)>4?(this.wedged.copy(t.pos),this.wedgeTime=0):(this.wedgeTime+=e)>3&&(this.wedgeTime=0,this.hud.toast(`Stuck? Press R`))}wedged=new H;wedgeTime=0;ids=[];handleEvents(e){for(let e of this.cars){let t=e.events,n=e.index===0;t.bump>.08&&(this.effects.burst(e,t.bump),n&&(this.audio.hit(t.bump),this.chase.kick(t.bump))),t.land>0&&(this.effects.cloud(e,t.land),n&&(this.audio.land(t.land),this.chase.kick(t.land*.6))),t.splash>0&&(this.effects.splash(e,t.splash),n&&this.audio.splash(t.splash)),t.bump=t.land=t.splash=t.scrape=0}let t=this.cars[0];this.mode===`race`&&t.drifting&&Math.abs(t.slip)>.2?this.driftBank+=e:(this.driftBank>1.1&&this.hud.toast(this.driftBank>2.2?`Great drift`:`Drift`),this.driftBank=0)}frame(e){if(this.ads.open)return;let t=performance.now();this.advance(e),this.last=performance.now()-t}advance(e){this.input.poll(),this.fitScreen(e),this.sampleFps(e);let t=Math.min(e,.1);if(this.exchange(e),!this.frozen)for(this.modeTime+=t,this.mode===`countdown`&&this.countdown(),this.mode===`finished`&&this.showResults(),this.acc+=t;this.acc>=C7;)this.acc-=C7,Q.uTime.value+=C7,this.step(C7);this.present(this.frozen?0:t)}countdown(){let e=3-Math.floor(Math.max(0,this.modeTime-.5));if(!(this.modeTime<.5||e===this.count)){if(this.count=e,e>0)this.hud.tick(String(e)),this.audio.beep(!1);else{let e=this.paused;this.hud.tick(`GO`),this.audio.beep(!0),this.setMode(`race`),e&&this.setPaused(!0)}}}hudWait=0;resultsAt=0;showResults(){if(this.modeTime<2.2)return;let e=this.screens;e.current!==`results`&&(this.hud.root.hidden=!0,e.show(`results`),this.resultsAt=0),this.modeTime>this.resultsAt&&(this.resultsAt=this.modeTime+.5,e.fillResults(this.race,this.racers,this.oldRecord))}present(e){let{cars:t,chase:n,race:r}=this,i=Q.uTime.value;this.views.forEach((n,r)=>{n.update(e),this.frozen||n.group.position.addScaledVector(t[r].vel,this.acc)}),this.mode===`menu`?n.orbit(t[0].pos,i,this.panel===`settings`):(e||this.mode===`countdown`)&&n.chase(t[0],this.views[0].group.position,i,e);let a=n.camera;if(a.updateMatrixWorld(),this.eye.copy(a.position),this.effects.update(t,this.eye,e),this.effects.particles.flush(),e&&this.flames.update(e),this.contact.mesh.visible&&this.contact.update(),this.toys.update(t,i,e,this.rules.items&&this.mode!==`demo`),!this.slot.root.hidden){let t=this.items.slots[0];this.slot.update(t.item,t.roll>0,e)&&this.audio.wheel()}s3.value.forEach((e,n)=>{let r=t[n];r?e.set(r.pos.x,r.pos.z,r.wet*Math.min(1,r.speed/18),0):e.set(0,0,0,0)});for(let e of this.views)e.group.updateMatrixWorld(!0);this.world.updateLods(a);for(let e of this.views)e.detail(a.position,this.preset.lod);a.getWorldDirection(this.ahead).setY(0).normalize(),this.world.shadows.follow(t[0].pos,this.ahead),e&&this.world.tumbleweeds?.update(t[0].pos,this.ahead,e,i),(this.testing||this.mode===`race`||this.mode===`countdown`||this.mode===`waiting`||this.mode===`finished`)&&((this.hudWait-=e)<=0||!e)&&(this.hudWait=this.input.touch.active?.09:.03,this.hud.update(t[0],r.entries[0],r.position(t[0]),r.entries.filter(e=>e.dist>-1e4).length,r.laps,r.time)),this.group&&!this.tags.hidden&&this.nameTags();let o=t[0].controls,s=o.throttle;this.mode===`countdown`&&(o.throttle=this.revving),this.audio.update(t,this.eye,!this.frozen&&this.mode!==`menu`),o.throttle=s;let c=this.mode===`demo`&&!this.testing?this.demo(e):null;this.pipeline.render({renderer:this.renderer,scene:this.world.scene,fx:this.fxScene,camera:a},c?.state??this.tech,c?.wipe??null),this.effects.skids.afterRender()}nameTags(){let e=this.chase.camera,t=parseFloat(this.app.style.width),n=parseFloat(this.app.style.height);this.racers.forEach((r,i)=>{let a=this.tags.children[i],o=r9.copy(this.views[i].group.position),s=o.distanceTo(e.position);o.y+=3.3,o.project(e),a.hidden=r.kind!==`net`||!this.views[i].group.visible||o.z>1||s>140||Math.abs(o.x)>1.1,a.hidden||(a.style.transform=`translate(${((o.x*.5+.5)*t).toFixed(1)}px, ${((.5-o.y*.5)*n).toFixed(1)}px) translate(-50%, -100%)`)})}demo(e){let t=this.demoTime+=e,n=Math.floor(t/w7),r=t-n*w7,i=ny.length,a=e=>{let t=ry(!1);return ny.forEach((n,r)=>{t[n.id]=r<e}),t},o=Math.min(n,i),s=n===0?[``,`All techniques off`]:n<=i?[`${o} / ${i}`,ny[o-1].name]:[``,`All techniques on`],c=s.join(`|`);this.demoName.dataset.t!==c&&(this.demoName.dataset.t=c,this.demoName.replaceChildren($(`small`,{},s[0]),s[1]));let l=n>0&&n<=i&&r<T7;if(this.wipeLine.hidden=!l,!l)return{state:a(o),wipe:null};let u=r/T7,d=u*u*(3-2*u);return this.wipeLine.style.left=`${d*100}%`,{state:a(o),wipe:{from:a(o-1),to:a(o),at:d}}}testing=!1;async speedTest(){if(this.testing||this.group)return;this.testing=!0,this.lab.root.hidden=!0,this.screens.show(null),this.startDemo(),this.setMode(`demo`),this.demoName.hidden=!0;let e=this.pipeline,t=this.world,n={w:e.w,h:e.h},r=e.render,i={...this.tech},a=[t.scenery.group,t.props.group,...t.herd?[t.herd.group]:[]],o=this.views.slice(1).map(e=>e.group),s=t=>e.resize(n.w*t,n.h*t),c=t.sun,l=[[`Everything`,()=>{},()=>{}],[`Half the resolution`,()=>s(.5),()=>s(1)],[`No shadow map`,()=>{c.castShadow=!1},()=>{c.castShadow=!0}],[`No plants and stones`,()=>a.forEach(e=>{e.visible=!1}),()=>a.forEach(e=>{e.visible=!0})],[`No other cars`,()=>{o.forEach(e=>{e.visible=!1})},()=>{o.forEach(e=>{e.visible=!0})}],[`No bloom`,()=>{this.tech.bloom=!1},()=>{this.tech.bloom=i.bloom}],[`No dust and flames`,()=>{this.fxScene.visible=!1},()=>{this.fxScene.visible=!0}],[`No text on screen`,()=>{this.hud.root.hidden=!0,this.app.classList.add(`bare`)},()=>{this.app.classList.remove(`bare`)}],[`Nothing drawn`,()=>{e.render=()=>{}},()=>{e.render=r}],[`Everything again`,()=>{},()=>{}]],u=()=>new Promise(requestAnimationFrame),d=[];this.hud.root.hidden=!1;for(let[e,t,n]of l){t(),this.hud.wait(`Speed test: ${e}`);for(let e=performance.now()+700;performance.now()<e;)await u();let r=0,i=0,a=performance.now(),o=a;for(;o-a<1700;)await u(),i+=this.last,r++,o=performance.now();n(),d.push([e,`${(r/((o-a)/1e3)).toFixed(0)} fps`,`${(i/r).toFixed(1)} ms code`])}let f=t.scene,p=0;f.traverseVisible(e=>{let t=e.geometry;t?.attributes.position&&(p+=t.attributes.position.count*(e.count??1))}),d.push([``,`${n.w}×${n.h}, ${this.quality}`,`${(p/1e3).toFixed(0)}k points loaded`]),this.testing=!1,this.hud.wait(``),this.toMenu(),this.lab.showTest(d)}last=0;sampleFps(e){if(this.fpsAcc+=e,this.fpsN++,this.fpsAcc>.5){this.fps=this.fpsN/this.fpsAcc,this.fpsAcc=this.fpsN=0;let e=this.quality===`auto`?this.auto.preset:this.quality;this.lab.setInfo(`${e[0].toUpperCase()+e.slice(1)}, ${this.pipeline.w}×${this.pipeline.h}, ${Math.round(this.fps)} fps`)}document.hidden||this.testing||!(this.mode===`race`&&!this.paused||this.mode===`demo`)||(this.quality===`auto`?this.auto.sample(e):this.input.touch.active&&this.trim.sample(e))}},r9=new H,i9={x:0,y:-400,z:0,yaw:0,pitch:0,roll:0,vx:0,vy:0,vz:0,steer:0,boost:!1,drift:!1,brake:!1,gas:!1,nitro:0,dist:-1e5},a9=`Other players cannot be reached from here. Inside Claude you must be signed in and invited to this page. Otherwise open the game in a normal browser.`,o9=document.querySelector(`#view`),s9=document.querySelector(`#ui`);(function(){let e;try{e=new t0({canvas:o9,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`})}catch{s9.innerHTML=`<p style="padding:2rem;font-size:20px">This game needs WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari, with hardware acceleration on.</p>`;return}e.toneMapping=0,e.outputColorSpace=I,e.shadowMap.enabled=!0,e.shadowMap.type=1,e.autoClear=!1,e.info.autoReset=!1;let t=new n9(e,s9);if(window.game=t,new URLSearchParams(location.search).has(`manual`))return;let n=performance.now();e.setAnimationLoop(r=>{let i=Math.max(0,(r-n)/1e3);n=r,e.info.reset(),t.frame(i)})})();