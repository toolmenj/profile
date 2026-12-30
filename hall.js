(()=>{var du=0,rl=1,fu=2;var _h=1,Cc=2,Cn=3,Jn=0,Ie=1,en=2,Yn=0,ts=1,ol=2,al=3,cl=4,pu=5,xi=100,mu=101,gu=102,_u=103,xu=104,vu=200,yu=201,Mu=202,Su=203,sa=204,ra=205,bu=206,Eu=207,wu=208,Tu=209,Au=210,Ru=211,Cu=212,Iu=213,Pu=214,oa=0,aa=1,ca=2,ss=3,la=4,ha=5,ua=6,da=7,xh=0,Lu=1,Uu=2,$n=0,Du=1,Nu=2,Fu=3,Ou=4,Bu=5,Ic=6,zu=7;var vh=300,rs=301,os=302,fa=303,pa=304,po=306,as=1e3,Mi=1001,ma=1002,Ve=1003,ku=1004;var lr=1005;var dn=1006,bo=1007;var Si=1008;var Un=1009,yh=1010,Mh=1011,Vs=1012,Pc=1013,bi=1014,fn=1015,Qs=1016,Lc=1017,Uc=1018,cs=1020,Sh=35902,bh=1021,Eh=1022,nn=1023,wh=1024,Th=1025,es=1026,ls=1027,Dc=1028,Nc=1029,Ah=1030,Fc=1031;var Oc=1033,Nr=33776,Fr=33777,Or=33778,Br=33779,ga=35840,_a=35841,xa=35842,va=35843,ya=36196,Ma=37492,Sa=37496,ba=37808,Ea=37809,wa=37810,Ta=37811,Aa=37812,Ra=37813,Ca=37814,Ia=37815,Pa=37816,La=37817,Ua=37818,Da=37819,Na=37820,Fa=37821,zr=36492,Oa=36494,Ba=36495,Rh=36283,za=36284,ka=36285,Va=36286;var kr=2300,Ha=2301,Eo=2302,ll=2400,hl=2401,ul=2402;var Vu=3200,Hu=3201;var Ch=0,Gu=1,un="",Le="srgb",gs="srgb-linear",mo="linear",ee="srgb";var Oi=7680;var dl=519,Wu=512,Xu=513,qu=514,Ih=515,Zu=516,Yu=517,$u=518,Ju=519,fl=35044;var pl="300 es",Pn=2e3,Vr=2001,Kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wo=Math.PI/180,Ga=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function we(i,t,e){return Math.max(t,Math.min(e,i))}function Ku(i,t){return(i%t+t)%t}function To(i,t,e){return(1-e)*i+e*t}function As(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var nt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],f=s[6],w=s[1],S=s[4],v=s[7],N=s[2],A=s[5],I=s[8];return r[0]=o*_+a*w+c*N,r[3]=o*m+a*S+c*A,r[6]=o*f+a*v+c*I,r[1]=l*_+h*w+u*N,r[4]=l*m+h*S+u*A,r[7]=l*f+h*v+u*I,r[2]=d*_+p*w+g*N,r[5]=d*m+p*S+g*A,r[8]=d*f+p*v+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ao.makeScale(t,e)),this}rotate(t){return this.premultiply(Ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ao=new zt;function Ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=Hs("canvas");return i.style.display="block",i}var ml={};function Ns(i){i in ml||(ml[i]=!0,console.warn(i))}function Qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function td(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function ed(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yt={enabled:!0,workingColorSpace:gs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ee&&(i.r=Ln(i.r),i.g=Ln(i.g),i.b=Ln(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ee&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===un?mo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Ln(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gl=[.64,.33,.3,.6,.15,.06],_l=[.2126,.7152,.0722],xl=[.3127,.329],vl=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[gs]:{primaries:gl,whitePoint:xl,transfer:mo,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:_l,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:gl,whitePoint:xl,transfer:ee,toXYZ:vl,fromXYZ:yl,luminanceCoefficients:_l,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}});var Bi,Wa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=Hs("canvas")),Bi.width=t.width,Bi.height=t.height;let n=Bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ln(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ln(e[n]/255)*255):e[n]=Ln(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nd=0,Hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ro(s[o].image)):r.push(Ro(s[o]))}else r=Ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var id=0,Ue=class i extends Kn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=dn,o=Si,a=nn,c=Un,l=i.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=_s(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case as:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case as:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=vh;Ue.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,v=(p+1)/2,N=(f+1)/2,A=(h+d)/4,I=(u+_)/4,L=(g+m)/4;return S>v&&S>N?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=I/n):v>N?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=L/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=I/r,s=L/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-_)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ue(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Hr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Ue{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==p||h!==g){let m=1-a,f=c*d+l*p+h*g+u*_,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let N=Math.sqrt(S),A=Math.atan2(N,f*w);m=Math.sin(m*A)/N,a=Math.sin(a*A)/N}let v=a*w;if(c=c*m+d*v,l=l*m+p*v,h=h*m+g*v,u=u*m+_*v,m===1-a){let N=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=N,l*=N,h*=N,u*=N}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-a*p,t[e+2]=l*g+h*p+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ml.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ml.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Co.copy(this).projectOnVector(t),this.sub(Co)}reflect(t){return this.sub(Co.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(we(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Co=new C,Ml=new jn,Nn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,je):je.fromBufferAttribute(r,o),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),ur.subVectors(this.max,Rs),zi.subVectors(t.a,Rs),ki.subVectors(t.b,Rs),Vi.subVectors(t.c,Rs),Hn.subVectors(ki,zi),Gn.subVectors(Vi,ki),ui.subVectors(zi,Vi);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ui.z,ui.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ui.z,0,-ui.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ui.y,ui.x,0];return!Io(e,zi,ki,Vi,ur)||(e=[1,0,0,0,1,0,0,0,1],!Io(e,zi,ki,Vi,ur))?!1:(dr.crossVectors(Hn,Gn),e=[dr.x,dr.y,dr.z],Io(e,zi,ki,Vi,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},En=[new C,new C,new C,new C,new C,new C,new C,new C],je=new C,hr=new Nn,zi=new C,ki=new C,Vi=new C,Hn=new C,Gn=new C,ui=new C,Rs=new C,ur=new C,dr=new C,di=new C;function Io(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);let a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=t.dot(di),l=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var sd=new Nn,Cs=new C,Po=new C,Ei=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);let e=Cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(Po)),this.expandByPoint(Cs.copy(t.center).sub(Po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wn=new C,Lo=new C,fr=new C,Wn=new C,Uo=new C,pr=new C,Do=new C,Wr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(Lo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fr),a=Wn.dot(this.direction),c=-Wn.dot(fr),l=Wn.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lo).addScaledVector(fr,d),p}intersectSphere(t,e){wn.subVectors(t.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){Uo.subVectors(e,t),pr.subVectors(n,t),Do.crossVectors(Uo,pr);let o=this.direction.dot(Do),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);let c=a*this.direction.dot(pr.crossVectors(Wn,pr));if(c<0)return null;let l=a*this.direction.dot(Uo.cross(Wn));if(l<0||c+l>o)return null;let h=-a*Wn.dot(Do);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,p,g,_,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),o=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,od)}lookAt(t,e,n){let s=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Xn.crossVectors(n,ze),Xn.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Xn.crossVectors(n,ze)),Xn.normalize(),mr.crossVectors(ze,Xn),s[0]=Xn.x,s[4]=mr.x,s[8]=ze.x,s[1]=Xn.y,s[5]=mr.y,s[9]=ze.y,s[2]=Xn.z,s[6]=mr.z,s[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],w=n[3],S=n[7],v=n[11],N=n[15],A=s[0],I=s[4],L=s[8],b=s[12],y=s[1],R=s[5],H=s[9],O=s[13],k=s[2],Y=s[6],V=s[10],tt=s[14],G=s[3],at=s[7],pt=s[11],yt=s[15];return r[0]=o*A+a*y+c*k+l*G,r[4]=o*I+a*R+c*Y+l*at,r[8]=o*L+a*H+c*V+l*pt,r[12]=o*b+a*O+c*tt+l*yt,r[1]=h*A+u*y+d*k+p*G,r[5]=h*I+u*R+d*Y+p*at,r[9]=h*L+u*H+d*V+p*pt,r[13]=h*b+u*O+d*tt+p*yt,r[2]=g*A+_*y+m*k+f*G,r[6]=g*I+_*R+m*Y+f*at,r[10]=g*L+_*H+m*V+f*pt,r[14]=g*b+_*O+m*tt+f*yt,r[3]=w*A+S*y+v*k+N*G,r[7]=w*I+S*R+v*Y+N*at,r[11]=w*L+S*H+v*V+N*pt,r[15]=w*b+S*O+v*tt+N*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*p-n*c*p)+_*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+f*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],w=u*m*l-_*d*l+_*c*p-a*m*p-u*c*f+a*d*f,S=g*d*l-h*m*l-g*c*p+o*m*p+h*c*f-o*d*f,v=h*_*l-g*u*l+g*a*p-o*_*p-h*a*f+o*u*f,N=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,A=e*w+n*S+s*v+r*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/A;return t[0]=w*I,t[1]=(_*d*r-u*m*r-_*s*p+n*m*p+u*s*f-n*d*f)*I,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*f+n*c*f)*I,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*p-n*c*p)*I,t[4]=S*I,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*I,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*f-e*c*f)*I,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*I,t[8]=v*I,t[9]=(g*u*r-h*_*r-g*n*p+e*_*p+h*n*f-e*u*f)*I,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*f+e*a*f)*I,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*I,t[12]=N*I,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*I,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*I,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,p=r*h,g=r*u,_=o*h,m=o*u,f=a*u,w=c*l,S=c*h,v=c*u,N=n.x,A=n.y,I=n.z;return s[0]=(1-(_+f))*N,s[1]=(p+v)*N,s[2]=(g-S)*N,s[3]=0,s[4]=(p-v)*A,s[5]=(1-(d+f))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+S)*I,s[9]=(m-w)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Hi.set(s[0],s[1],s[2]).length(),o=Hi.set(s[4],s[5],s[6]).length(),a=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qe.copy(this);let l=1/r,h=1/o,u=1/a;return Qe.elements[0]*=l,Qe.elements[1]*=l,Qe.elements[2]*=l,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=u,Qe.elements[9]*=u,Qe.elements[10]*=u,e.setFromRotationMatrix(Qe),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(a===Pn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,p=(n+s)*h,g,_;if(a===Pn)g=(o+r)*u,_=-2*u;else if(a===Vr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Hi=new C,Qe=new ie,rd=new C(0,0,0),od=new C(1,1,1),Xn=new C,mr=new C,ze=new C,Sl=new ie,bl=new jn,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(we(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bl.setFromEuler(this),this.setFromQuaternion(bl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ad=0,El=new C,Gi=new jn,Tn=new ie,gr=new C,Is=new C,cd=new C,ld=new jn,wl=new C(1,0,0),Tl=new C(0,1,0),Al=new C(0,0,1),Rl={type:"added"},hd={type:"removed"},Wi={type:"childadded",child:null},No={type:"childremoved",child:null},ve=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new pn,n=new jn,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new zt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(wl,t)}rotateY(t){return this.rotateOnAxis(Tl,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return El.copy(t).applyQuaternion(this.quaternion),this.position.add(El.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wl,t)}translateY(t){return this.translateOnAxis(Tl,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Tn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tn.lookAt(Is,gr,this.up):Tn.lookAt(gr,Is,this.up),this.quaternion.setFromRotationMatrix(Tn),s&&(Tn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Tn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ve.DEFAULT_UP=new C(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new C,An=new C,Fo=new C,Rn=new C,Xi=new C,qi=new C,Cl=new C,Oo=new C,Bo=new C,zo=new C,ko=new ne,Vo=new ne,Ho=new ne,vi=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),tn.subVectors(t,e),s.cross(tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){tn.subVectors(s,e),An.subVectors(n,e),Fo.subVectors(t,e);let o=tn.dot(tn),a=tn.dot(An),c=tn.dot(Fo),l=An.dot(An),h=An.dot(Fo),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rn.x),c.addScaledVector(o,Rn.y),c.addScaledVector(a,Rn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return ko.setScalar(0),Vo.setScalar(0),Ho.setScalar(0),ko.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,n),Ho.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ko,r.x),o.addScaledVector(Vo,r.y),o.addScaledVector(Ho,r.z),o}static isFrontFacing(t,e,n,s){return tn.subVectors(n,e),An.subVectors(t,e),tn.cross(An).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return tn.subVectors(this.c,this.b),An.subVectors(this.a,this.b),tn.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Xi.subVectors(s,n),qi.subVectors(r,n),Oo.subVectors(t,n);let c=Xi.dot(Oo),l=qi.dot(Oo);if(c<=0&&l<=0)return e.copy(n);Bo.subVectors(t,s);let h=Xi.dot(Bo),u=qi.dot(Bo);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Xi,o);zo.subVectors(t,r);let p=Xi.dot(zo),g=qi.dot(zo);if(g>=0&&p<=g)return e.copy(r);let _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(qi,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Cl.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Cl,a);let f=1/(m+_+d);return o=_*f,a=d*f,e.copy(n).addScaledVector(Xi,o).addScaledVector(qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},_r={h:0,s:0,l:0};function Go(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=Ku(t,1),e=we(e,0,1),n=we(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Go(o,r,t+1/3),this.g=Go(o,r,t),this.b=Go(o,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Lh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ln(t.r),this.g=Ln(t.g),this.b=Ln(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Yt.fromWorkingColorSpace(Ce.copy(this),t),Math.round(we(Ce.r*255,0,255))*65536+Math.round(we(Ce.g*255,0,255))*256+Math.round(we(Ce.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ce.copy(this),e);let n=Ce.r,s=Ce.g,r=Ce.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Le){Yt.fromWorkingColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,s=Ce.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(_r);let n=To(qn.h,_r.h,e),s=To(qn.s,_r.s,e),r=To(qn.l,_r.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new kt;kt.NAMES=Lh;var ud=0,wi=class extends Kn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=_s(),this.name="",this.blending=ts,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},hs=class extends wi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new C,xr=new nt,He=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xr.fromBufferAttribute(this,e),xr.applyMatrix3(t),this.setXY(e,xr.x,xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=As(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=As(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=As(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=As(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=As(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fl&&(t.usage=this.usage),t}};var Xr=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},dd=0,qe=new ie,Wo=new ve,Zi=new C,ke=new Nn,Ps=new Nn,be=new C,Ge=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ph(t)?qr:Xr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return Wo.lookAt(t),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ke.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ps.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(ke.min,Ps.min),ke.expandByPoint(be),be.addVectors(ke.max,Ps.max),ke.expandByPoint(be)):(ke.expandByPoint(Ps.min),ke.expandByPoint(Ps.max))}ke.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)be.fromBufferAttribute(a,l),c&&(Zi.fromBufferAttribute(t,l),be.add(Zi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new C,c[L]=new C;let l=new C,h=new C,u=new C,d=new nt,p=new nt,g=new nt,_=new C,m=new C;function f(L,b,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[L].add(_),a[b].add(_),a[y].add(_),c[L].add(m),c[b].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,b=w.length;L<b;++L){let y=w[L],R=y.start,H=y.count;for(let O=R,k=R+H;O<k;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new C,v=new C,N=new C,A=new C;function I(L){N.fromBufferAttribute(s,L),A.copy(N);let b=a[L];S.copy(b),S.sub(N.multiplyScalar(N.dot(b))).normalize(),v.crossVectors(A,b);let R=v.dot(c[L])<0?-1:1;o.setXYZW(L,S.x,S.y,S.z,R)}for(let L=0,b=w.length;L<b;++L){let y=w[L],R=y.start,H=y.count;for(let O=R,k=R+H;O<k;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new He(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Il=new ie,fi=new Wr,vr=new Ei,Pl=new C,yr=new C,Mr=new C,Sr=new C,Xo=new C,br=new C,Ll=new C,Er=new C,$t=class extends ve{constructor(t=new Ge,e=new hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){br.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Xo.fromBufferAttribute(u,t),o?br.addScaledVector(Xo,h):br.addScaledVector(Xo.sub(e),h))}e.add(br)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),fi.copy(t.ray).recast(t.near),!(vr.containsPoint(fi.origin)===!1&&(fi.intersectSphere(vr,Pl)===null||fi.origin.distanceToSquared(Pl)>(t.far-t.near)**2))&&(Il.copy(r).invert(),fi.copy(t.ray).applyMatrix4(Il),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,N=S;v<N;v+=3){let A=a.getX(v),I=a.getX(v+1),L=a.getX(v+2);s=wr(this,f,t,n,l,h,u,A,I,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let w=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);s=wr(this,o,t,n,l,h,u,w,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],f=o[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=w,N=S;v<N;v+=3){let A=v,I=v+1,L=v+2;s=wr(this,f,t,n,l,h,u,A,I,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){let w=m,S=m+1,v=m+2;s=wr(this,o,t,n,l,h,u,w,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function fd(i,t,e,n,s,r,o,a){let c;if(t.side===Ie?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Jn,a),c===null)return null;Er.copy(a),Er.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Er);return l<e.near||l>e.far?null:{distance:l,point:Er.clone(),object:i}}function wr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,yr),i.getVertexPosition(c,Mr),i.getVertexPosition(l,Sr);let h=fd(i,t,e,n,yr,Mr,Sr,Ll);if(h){let u=new C;vi.getBarycoord(Ll,yr,Mr,Sr,u),s&&(h.uv=vi.getInterpolatedAttribute(s,a,c,l,u,new nt)),r&&(h.uv1=vi.getInterpolatedAttribute(r,a,c,l,u,new nt)),o&&(h.normal=vi.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new C,materialIndex:0};vi.getNormal(yr,Mr,Sr,d.normal),h.face=d,h.barycoord=u}return h}var ye=class i extends Ge{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function g(_,m,f,w,S,v,N,A,I,L,b){let y=v/I,R=N/L,H=v/2,O=N/2,k=A/2,Y=I+1,V=L+1,tt=0,G=0,at=new C;for(let pt=0;pt<V;pt++){let yt=pt*R-O;for(let Ft=0;Ft<Y;Ft++){let Kt=Ft*y-H;at[_]=Kt*w,at[m]=yt*S,at[f]=k,l.push(at.x,at.y,at.z),at[_]=0,at[m]=0,at[f]=A>0?1:-1,h.push(at.x,at.y,at.z),u.push(Ft/I),u.push(1-pt/L),tt+=1}}for(let pt=0;pt<L;pt++)for(let yt=0;yt<I;yt++){let Ft=d+yt+Y*pt,Kt=d+yt+Y*(pt+1),Z=d+(yt+1)+Y*(pt+1),it=d+(yt+1)+Y*pt;c.push(Ft,Kt,it),c.push(Kt,Z,it),G+=6}a.addGroup(p,G,b),p+=G,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function us(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pe(i){let t={};for(let e=0;e<i.length;e++){let n=us(i[e]);for(let s in n)t[s]=n[s]}return t}function pd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var md={clone:us,merge:Pe},gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_d=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends wi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=_d,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=us(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zr=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Pn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zn=new C,Ul=new nt,Dl=new nt,Te=class extends Zr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Dl),e.subVectors(Dl,Ul)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Yi=-90,$i=1,Za=class extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(Yi,$i,t,e);s.layers=this.layers,this.add(s);let r=new Te(Yi,$i,t,e);r.layers=this.layers,this.add(r);let o=new Te(Yi,$i,t,e);o.layers=this.layers,this.add(o);let a=new Te(Yi,$i,t,e);a.layers=this.layers,this.add(a);let c=new Te(Yi,$i,t,e);c.layers=this.layers,this.add(c);let l=new Te(Yi,$i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yr=class extends Ue{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ya=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ye(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:Yn});r.uniforms.tEquirect.value=e;let o=new $t(s,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=dn),new Za(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},qo=new C,xd=new C,vd=new zt,In=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=qo.subVectors(n,e).cross(xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(qo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vd.getNormalMatrix(t),s=this.coplanarPoint(qo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new Ei,Tr=new C,Ws=class{constructor(t=new In,e=new In,n=new In,s=new In,r=new In,o=new In){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],_=s[10],m=s[11],f=s[12],w=s[13],S=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-p,v-f).normalize(),n[1].setComponents(c+r,d+l,m+p,v+f).normalize(),n[2].setComponents(c+o,d+h,m+g,v+w).normalize(),n[3].setComponents(c-o,d-h,m-g,v-w).normalize(),n[4].setComponents(c-a,d-u,m-_,v-S).normalize(),e===Pn)n[5].setComponents(c+a,d+u,m+_,v+S).normalize();else if(e===Vr)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Tr.x=s.normal.x>0?t.max.x:t.min.x,Tr.y=s.normal.y>0?t.max.y:t.min.y,Tr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Dh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let _=u[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var sn=class i extends Ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let w=f*d-o;for(let S=0;S<l;S++){let v=S*u-r;g.push(v,-w,0),_.push(0,0,1),m.push(S/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<a;w++){let S=w+l*f,v=w+l*(f+1),N=w+1+l*(f+1),A=w+1+l*f;p.push(S,v,A),p.push(v,N,A)}this.setIndex(p),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sd=`#ifdef USE_ALPHAHASH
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
#endif`,bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ed=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Td=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ad=`#ifdef USE_AOMAP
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
#endif`,Rd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wd=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Xd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lf=`#ifdef USE_GRADIENTMAP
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
}`,hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,pf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,yf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ef=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,If=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pf=`#if defined( USE_POINTS_UV )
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
#endif`,Lf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Uf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`#ifdef USE_MORPHTARGETS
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
#endif`,Bf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,kf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wf=`#ifdef USE_NORMALMAP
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
#endif`,Xf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,rp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,op=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hp=`#ifdef USE_SKINNING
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
#endif`,up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sp=`uniform sampler2D t2D;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ep=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`#include <common>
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
}`,Rp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Cp=`#define DISTANCE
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
}`,Ip=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`uniform float scale;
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Np=`#include <common>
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#define LAMBERT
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
}`,Bp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zp=`#define MATCAP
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
}`,kp=`#define MATCAP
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
}`,Vp=`#define NORMAL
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
}`,Hp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Gp=`#define PHONG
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
}`,Wp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xp=`#define STANDARD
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
}`,qp=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Zp=`#define TOON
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
}`,Yp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,$p=`uniform float size;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,jp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Qp=`uniform float rotation;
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
}`,tm=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Md,alphahash_pars_fragment:Sd,alphamap_fragment:bd,alphamap_pars_fragment:Ed,alphatest_fragment:wd,alphatest_pars_fragment:Td,aomap_fragment:Ad,aomap_pars_fragment:Rd,batching_pars_vertex:Cd,batching_vertex:Id,begin_vertex:Pd,beginnormal_vertex:Ld,bsdfs:Ud,iridescence_fragment:Dd,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Fd,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:zd,color_fragment:kd,color_pars_fragment:Vd,color_pars_vertex:Hd,color_vertex:Gd,common:Wd,cube_uv_reflection_fragment:Xd,defaultnormal_vertex:qd,displacementmap_pars_vertex:Zd,displacementmap_vertex:Yd,emissivemap_fragment:$d,emissivemap_pars_fragment:Jd,colorspace_fragment:Kd,colorspace_pars_fragment:jd,envmap_fragment:Qd,envmap_common_pars_fragment:tf,envmap_pars_fragment:ef,envmap_pars_vertex:nf,envmap_physical_pars_fragment:pf,envmap_vertex:sf,fog_vertex:rf,fog_pars_vertex:of,fog_fragment:af,fog_pars_fragment:cf,gradientmap_pars_fragment:lf,lightmap_pars_fragment:hf,lights_lambert_fragment:uf,lights_lambert_pars_fragment:df,lights_pars_begin:ff,lights_toon_fragment:mf,lights_toon_pars_fragment:gf,lights_phong_fragment:_f,lights_phong_pars_fragment:xf,lights_physical_fragment:vf,lights_physical_pars_fragment:yf,lights_fragment_begin:Mf,lights_fragment_maps:Sf,lights_fragment_end:bf,logdepthbuf_fragment:Ef,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:Af,map_fragment:Rf,map_pars_fragment:Cf,map_particle_fragment:If,map_particle_pars_fragment:Pf,metalnessmap_fragment:Lf,metalnessmap_pars_fragment:Uf,morphinstance_vertex:Df,morphcolor_vertex:Nf,morphnormal_vertex:Ff,morphtarget_pars_vertex:Of,morphtarget_vertex:Bf,normal_fragment_begin:zf,normal_fragment_maps:kf,normal_pars_fragment:Vf,normal_pars_vertex:Hf,normal_vertex:Gf,normalmap_pars_fragment:Wf,clearcoat_normal_fragment_begin:Xf,clearcoat_normal_fragment_maps:qf,clearcoat_pars_fragment:Zf,iridescence_pars_fragment:Yf,opaque_fragment:$f,packing:Jf,premultiplied_alpha_fragment:Kf,project_vertex:jf,dithering_fragment:Qf,dithering_pars_fragment:tp,roughnessmap_fragment:ep,roughnessmap_pars_fragment:np,shadowmap_pars_fragment:ip,shadowmap_pars_vertex:sp,shadowmap_vertex:rp,shadowmask_pars_fragment:op,skinbase_vertex:ap,skinning_pars_vertex:cp,skinning_vertex:lp,skinnormal_vertex:hp,specularmap_fragment:up,specularmap_pars_fragment:dp,tonemapping_fragment:fp,tonemapping_pars_fragment:pp,transmission_fragment:mp,transmission_pars_fragment:gp,uv_pars_fragment:_p,uv_pars_vertex:xp,uv_vertex:vp,worldpos_vertex:yp,background_vert:Mp,background_frag:Sp,backgroundCube_vert:bp,backgroundCube_frag:Ep,cube_vert:wp,cube_frag:Tp,depth_vert:Ap,depth_frag:Rp,distanceRGBA_vert:Cp,distanceRGBA_frag:Ip,equirect_vert:Pp,equirect_frag:Lp,linedashed_vert:Up,linedashed_frag:Dp,meshbasic_vert:Np,meshbasic_frag:Fp,meshlambert_vert:Op,meshlambert_frag:Bp,meshmatcap_vert:zp,meshmatcap_frag:kp,meshnormal_vert:Vp,meshnormal_frag:Hp,meshphong_vert:Gp,meshphong_frag:Wp,meshphysical_vert:Xp,meshphysical_frag:qp,meshtoon_vert:Zp,meshtoon_frag:Yp,points_vert:$p,points_frag:Jp,shadow_vert:Kp,shadow_frag:jp,sprite_vert:Qp,sprite_frag:tm},ct={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},hn={basic:{uniforms:Pe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Pe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Pe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Pe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Pe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new kt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Pe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Pe([ct.points,ct.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Pe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Pe([ct.common,ct.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Pe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Pe([ct.sprite,ct.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Pe([ct.common,ct.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Pe([ct.lights,ct.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};hn.physical={uniforms:Pe([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Ar={r:0,b:0,g:0},mi=new pn,em=new ie;function nm(i,t,e,n,s,r,o){let a=new kt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function _(w){let S=!1,v=g(w);v===null?f(a,c):v&&v.isColor&&(f(v,1),S=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,S){let v=g(S);v&&(v.isCubeTexture||v.mapping===po)?(h===void 0&&(h=new $t(new ye(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:us(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mi.copy(S.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(em.makeRotationFromEuler(mi)),h.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ee,(u!==v||d!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $t(new sn(2,2),new mn({name:"BackgroundMaterial",uniforms:us(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(v.colorSpace)!==ee,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,S){w.getRGB(Ar,Uh(i)),n.buffers.color.setClear(Ar.r,Ar.g,Ar.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),c=S,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(a,c)},render:_,addToRenderList:m}}function im(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,R,H,O,k){let Y=!1,V=u(O,H,R);r!==V&&(r=V,l(r.object)),Y=p(y,O,H,k),Y&&g(y,O,H,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(y,R,H,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,R,H){let O=H.wireframe===!0,k=n[y.id];k===void 0&&(k={},n[y.id]=k);let Y=k[R.id];Y===void 0&&(Y={},k[R.id]=Y);let V=Y[O];return V===void 0&&(V=d(c()),Y[O]=V),V}function d(y){let R=[],H=[],O=[];for(let k=0;k<e;k++)R[k]=0,H[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:O,object:y,attributes:{},index:null}}function p(y,R,H,O){let k=r.attributes,Y=R.attributes,V=0,tt=H.getAttributes();for(let G in tt)if(tt[G].location>=0){let pt=k[G],yt=Y[G];if(yt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),pt===void 0||pt.attribute!==yt||yt&&pt.data!==yt.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(y,R,H,O){let k={},Y=R.attributes,V=0,tt=H.getAttributes();for(let G in tt)if(tt[G].location>=0){let pt=Y[G];pt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor));let yt={};yt.attribute=pt,pt&&pt.data&&(yt.data=pt.data),k[G]=yt,V++}r.attributes=k,r.attributesNum=V,r.index=O}function _(){let y=r.newAttributes;for(let R=0,H=y.length;R<H;R++)y[R]=0}function m(y){f(y,0)}function f(y,R){let H=r.newAttributes,O=r.enabledAttributes,k=r.attributeDivisors;H[y]=1,O[y]===0&&(i.enableVertexAttribArray(y),O[y]=1),k[y]!==R&&(i.vertexAttribDivisor(y,R),k[y]=R)}function w(){let y=r.newAttributes,R=r.enabledAttributes;for(let H=0,O=R.length;H<O;H++)R[H]!==y[H]&&(i.disableVertexAttribArray(H),R[H]=0)}function S(y,R,H,O,k,Y,V){V===!0?i.vertexAttribIPointer(y,R,H,k,Y):i.vertexAttribPointer(y,R,H,O,k,Y)}function v(y,R,H,O){_();let k=O.attributes,Y=H.getAttributes(),V=R.defaultAttributeValues;for(let tt in Y){let G=Y[tt];if(G.location>=0){let at=k[tt];if(at===void 0&&(tt==="instanceMatrix"&&y.instanceMatrix&&(at=y.instanceMatrix),tt==="instanceColor"&&y.instanceColor&&(at=y.instanceColor)),at!==void 0){let pt=at.normalized,yt=at.itemSize,Ft=t.get(at);if(Ft===void 0)continue;let Kt=Ft.buffer,Z=Ft.type,it=Ft.bytesPerElement,Mt=Z===i.INT||Z===i.UNSIGNED_INT||at.gpuType===Pc;if(at.isInterleavedBufferAttribute){let rt=at.data,Ct=rt.stride,Dt=at.offset;if(rt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<G.locationSize;Lt++)f(G.location+Lt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Lt=0;Lt<G.locationSize;Lt++)m(G.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Lt=0;Lt<G.locationSize;Lt++)S(G.location+Lt,yt/G.locationSize,Z,pt,Ct*it,(Dt+yt/G.locationSize*Lt)*it,Mt)}else{if(at.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)f(G.location+rt,at.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let rt=0;rt<G.locationSize;rt++)S(G.location+rt,yt/G.locationSize,Z,pt,yt*it,yt/G.locationSize*rt*it,Mt)}}else if(V!==void 0){let pt=V[tt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(G.location,pt);break;case 3:i.vertexAttrib3fv(G.location,pt);break;case 4:i.vertexAttrib4fv(G.location,pt);break;default:i.vertexAttrib1fv(G.location,pt)}}}}w()}function N(){L();for(let y in n){let R=n[y];for(let H in R){let O=R[H];for(let k in O)h(O[k].object),delete O[k];delete R[H]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let R=n[y.id];for(let H in R){let O=R[H];for(let k in O)h(O[k].object),delete O[k];delete R[H]}delete n[y.id]}function I(y){for(let R in n){let H=n[R];if(H[y.id]===void 0)continue;let O=H[y.id];for(let k in O)h(O[k].object),delete O[k];delete H[y.id]}}function L(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function sm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function rm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let L=I===Qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Un&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==fn&&!L)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:N,maxSamples:A}}function om(i){let t=this,e=null,n=0,s=!1,r=!1,o=new In,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,S=w*4,v=f.clippingState||null;c.value=v,v=h(g,d,S,p);for(let N=0;N!==S;++N)v[N]=e[N];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let f=p+_*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,v=p;S!==_;++S,v+=4)o.copy(u[S]).applyMatrix4(w,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function am(i){let t=new WeakMap;function e(o,a){return a===fa?o.mapping=rs:a===pa&&(o.mapping=os),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fa||a===pa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ya(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var $r=class extends Zr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ji=4,Nl=[.125,.215,.35,.446,.526,.582],yi=20,Zo=new $r,Fl=new kt,Yo=null,$o=0,Jo=0,Ko=!1,_i=(1+Math.sqrt(5))/2,Ji=1/_i,Ol=[new C(-_i,Ji,0),new C(_i,Ji,0),new C(-Ji,0,_i),new C(Ji,0,_i),new C(0,_i,-Ji),new C(0,_i,Ji),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],ds=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Yo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yo,$o,Jo),this._renderer.xr.enabled=Ko,t.scissorTest=!1,Rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yo=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),Ko=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Qs,format:nn,colorSpace:gs,depthBuffer:!1},s=Bl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cm(r)),this._blurMaterial=lm(r,t,e)}return s}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Zo)}_sceneToCubeUV(t,e,n,s){let a=new Te(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Fl),h.toneMapping=$n,h.autoClear=!1;let p=new hs({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),g=new $t(new ye,p),_=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Fl),_=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(a.up.set(0,c[f],0),a.lookAt(l[f],0,0)):w===1?(a.up.set(0,0,c[f]),a.lookAt(0,l[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,l[f]));let S=this._cubeSize;Rr(s,w*S,f>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rs||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zl());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new $t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Rr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Zo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ol[(s-r-1)%Ol.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*yi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):yi;m>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${yi}`);let f=[],w=0;for(let I=0;I<yi;++I){let L=I/_,b=Math.exp(-L*L/2);f.push(b),I===0?w+=b:I<m&&(w+=2*b)}for(let I=0;I<f.length;I++)f[I]=f[I]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let v=this._sizeLods[s],N=3*v*(s>S-ji?s-S+ji:0),A=4*(this._cubeSize-v);Rr(e,N,A,3*v,2*v),c.setRenderTarget(e),c.render(u,Zo)}};function cm(i){let t=[],e=[],n=[],s=i,r=i-ji+1+Nl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ji?c=Nl[o-i+ji-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,w=new Float32Array(_*g*p),S=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let A=0;A<p;A++){let I=A%3*2/3-1,L=A>2?0:-1,b=[I,L,0,I+2/3,L,0,I+2/3,L+1,0,I,L,0,I+2/3,L+1,0,I,L+1,0];w.set(b,_*g*A),S.set(d,m*g*A);let y=[A,A,A,A,A,A];v.set(y,f*g*A)}let N=new Ge;N.setAttribute("position",new He(w,_)),N.setAttribute("uv",new He(S,m)),N.setAttribute("faceIndex",new He(v,f)),t.push(N),s>ji&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bl(i,t,e){let n=new Dn(i,t,e);return n.texture.mapping=po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lm(i,t,e){let n=new Float32Array(yi),s=new C(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function zl(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function kl(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fa||c===pa,h=c===rs||c===os;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new ds(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new ds(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function um(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ns("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dm(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,f=_.length;m<f;m++)t.remove(_[m])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let _=p[g];for(let m=0,f=_.length;m<f;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let S=0,v=w.length;S<v;S+=3){let N=w[S+0],A=w[S+1],I=w[S+2];d.push(N,A,A,I,I,N)}}else if(g!==void 0){let w=g.array;_=g.version;for(let S=0,v=w.length/3-1;S<v;S+=3){let N=S+0,A=S+1,I=S+2;d.push(N,A,A,I,I,N)}}else return;let m=new(Ph(d)?qr:Xr)(d,1);m.version=_;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function fm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,_,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*_[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,t,e){let n=new WeakMap,s=new ne;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,N=1;v>t.maxTextureSize&&(N=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let A=new Float32Array(v*N*4*u),I=new Gr(A,v,N,u);I.type=fn,I.needsUpdate=!0;let L=S*4;for(let y=0;y<u;y++){let R=m[y],H=f[y],O=w[y],k=v*N*4*y;for(let Y=0;Y<R.count;Y++){let V=Y*L;p===!0&&(s.fromBufferAttribute(R,Y),A[k+V+0]=s.x,A[k+V+1]=s.y,A[k+V+2]=s.z,A[k+V+3]=0),g===!0&&(s.fromBufferAttribute(H,Y),A[k+V+4]=s.x,A[k+V+5]=s.y,A[k+V+6]=s.z,A[k+V+7]=0),_===!0&&(s.fromBufferAttribute(O,Y),A[k+V+8]=s.x,A[k+V+9]=s.y,A[k+V+10]=s.z,A[k+V+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new nt(v,N)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Jr=class extends Ue{constructor(t,e,n,s,r,o,a,c,l,h=es){if(h!==es&&h!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===es&&(n=bi),n===void 0&&h===ls&&(n=cs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=c!==void 0?c:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Nh=new Ue,Vl=new Jr(1,1),Fh=new Gr,Oh=new qa,Bh=new Yr,Hl=[],Gl=[],Wl=new Float32Array(16),Xl=new Float32Array(9),ql=new Float32Array(4);function xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hl[s];if(r===void 0&&(r=new Float32Array(s),Hl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function go(i,t){let e=Gl[t];e===void 0&&(e=new Int32Array(t),Gl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;ql.set(n),i.uniformMatrix2fv(this.addr,!1,ql),Se(e,n)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Xl.set(n),i.uniformMatrix3fv(this.addr,!1,Xl),Se(e,n)}}function bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Wl.set(n),i.uniformMatrix4fv(this.addr,!1,Wl),Se(e,n)}}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Rm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vl.compareFunction=Ih,r=Vl):r=Nh,e.setTexture2D(t||r,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Oh,s)}function Dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bh,s)}function Nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fh,s)}function Fm(i){switch(i){case 5126:return _m;case 35664:return xm;case 35665:return vm;case 35666:return ym;case 35674:return Mm;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return Em;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return Rm;case 36294:return Cm;case 36295:return Im;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Dm;case 36289:case 36303:case 36311:case 36292:return Nm}}function Om(i,t){i.uniform1fv(this.addr,t)}function Bm(i,t){let e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function zm(i,t){let e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function km(i,t){let e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Vm(i,t){let e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hm(i,t){let e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gm(i,t){let e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wm(i,t){i.uniform1iv(this.addr,t)}function Xm(i,t){i.uniform2iv(this.addr,t)}function qm(i,t){i.uniform3iv(this.addr,t)}function Zm(i,t){i.uniform4iv(this.addr,t)}function Ym(i,t){i.uniform1uiv(this.addr,t)}function $m(i,t){i.uniform2uiv(this.addr,t)}function Jm(i,t){i.uniform3uiv(this.addr,t)}function Km(i,t){i.uniform4uiv(this.addr,t)}function jm(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nh,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Oh,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bh,r[o])}function eg(i,t,e){let n=this.cache,s=t.length,r=go(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fh,r[o])}function ng(i){switch(i){case 5126:return Om;case 35664:return Bm;case 35665:return zm;case 35666:return km;case 35674:return Vm;case 35675:return Hm;case 35676:return Gm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return Zm;case 5125:return Ym;case 36294:return $m;case 36295:return Jm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}var $a=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fm(e.type)}},Ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}},Ka=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},jo=/(\w+)(\])?(\[|\.)?/g;function Zl(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){let n=i.name,s=n.length;for(jo.lastIndex=0;;){let r=jo.exec(n),o=jo.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Zl(e,l===void 0?new $a(a,i,t):new Ja(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ka(a),Zl(e,u)),e=u}}}var is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ig(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Yl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sg=37297,rg=0;function og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $l=new zt;function ag(i){Yt._getMatrix($l,Yt.workingColorSpace,i);let t=`mat3( ${$l.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case mo:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+og(i.getShaderSource(t),o)}else return s}function cg(i,t){let e=ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,t){let e;switch(t){case Du:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case Ou:e="ACESFilmic";break;case Ic:e="AgX";break;case zu:e="Neutral";break;case Bu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cr=new C;function hg(){Yt.getLuminanceCoefficients(Cr);let i=Cr.x.toFixed(4),t=Cr.y.toFixed(4),e=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fs).join(`
`)}function dg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fs(i){return i!==""}function Kl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(i){return i.replace(pg,gg)}var mg=new Map;function gg(i,t){let e=Ht[t];if(e===void 0){let n=mg.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ja(e)}var _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(i){return i.replace(_g,xg)}function xg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function th(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function vg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Cc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function yg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case po:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===os&&(t="ENVMAP_MODE_REFRACTION"),t}function Sg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xh:t="ENVMAP_BLENDING_MULTIPLY";break;case Lu:t="ENVMAP_BLENDING_MIX";break;case Uu:t="ENVMAP_BLENDING_ADD";break}return t}function bg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Eg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=vg(e),l=yg(e),h=Mg(e),u=Sg(e),d=bg(e),p=ug(e),g=dg(r),_=s.createProgram(),m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Fs).join(`
`),f.length>0&&(f+=`
`)):(m=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),f=[th(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Ht.tonemapping_pars_fragment:"",e.toneMapping!==$n?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fs).join(`
`)),o=ja(o),o=Kl(o,e),o=jl(o,e),a=ja(a),a=Kl(a,e),a=jl(a,e),o=Ql(o),a=Ql(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+m+o,v=w+f+a,N=Yl(s,s.VERTEX_SHADER,S),A=Yl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,N),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(R){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(N).trim(),k=s.getShaderInfoLog(A).trim(),Y=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,N,A);else{let tt=Jl(s,N,"vertex"),G=Jl(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+tt+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(O===""||k==="")&&(V=!1);V&&(R.diagnostics={runnable:Y,programLog:H,vertexShader:{log:O,prefix:m},fragmentShader:{log:k,prefix:f}})}s.deleteShader(N),s.deleteShader(A),L=new is(s,_),b=fg(s,_)}let L;this.getUniforms=function(){return L===void 0&&I(this),L};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,sg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=A,this}var wg=0,Qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tc(t),e.set(t,n)),n}},tc=class{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}};function Tg(i,t,e,n,s,r,o){let a=new Gs,c=new Qa,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,y,R,H,O){let k=H.fog,Y=O.geometry,V=b.isMeshStandardMaterial?H.environment:null,tt=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),G=tt&&tt.mapping===po?tt.image.height:null,at=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=pt!==void 0?pt.length:0,Ft=0;Y.morphAttributes.position!==void 0&&(Ft=1),Y.morphAttributes.normal!==void 0&&(Ft=2),Y.morphAttributes.color!==void 0&&(Ft=3);let Kt,Z,it,Mt;if(at){let te=hn[at];Kt=te.vertexShader,Z=te.fragmentShader}else Kt=b.vertexShader,Z=b.fragmentShader,c.update(b),it=c.getVertexShaderID(b),Mt=c.getFragmentShaderID(b);let rt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Dt=O.isInstancedMesh===!0,Lt=O.isBatchedMesh===!0,Zt=!!b.map,J=!!b.matcap,et=!!tt,T=!!b.aoMap,Tt=!!b.lightMap,j=!!b.bumpMap,_t=!!b.normalMap,ot=!!b.displacementMap,It=!!b.emissiveMap,mt=!!b.metalnessMap,E=!!b.roughnessMap,x=b.anisotropy>0,F=b.clearcoat>0,X=b.dispersion>0,K=b.iridescence>0,q=b.sheen>0,St=b.transmission>0,lt=x&&!!b.anisotropyMap,gt=F&&!!b.clearcoatMap,Wt=F&&!!b.clearcoatNormalMap,Q=F&&!!b.clearcoatRoughnessMap,xt=K&&!!b.iridescenceMap,Pt=K&&!!b.iridescenceThicknessMap,Ut=q&&!!b.sheenColorMap,vt=q&&!!b.sheenRoughnessMap,qt=!!b.specularMap,Vt=!!b.specularColorMap,se=!!b.specularIntensityMap,P=St&&!!b.transmissionMap,ht=St&&!!b.thicknessMap,W=!!b.gradientMap,$=!!b.alphaMap,ft=b.alphaTest>0,ut=!!b.alphaHash,Ot=!!b.extensions,ge=$n;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ge=i.toneMapping);let Ae={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:Kt,fragmentShader:Z,defines:b.defines,customVertexShaderID:it,customFragmentShaderID:Mt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&O._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&O.instanceColor!==null,instancingMorph:Dt&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:gs,alphaToCoverage:!!b.alphaToCoverage,map:Zt,matcap:J,envMap:et,envMapMode:et&&tt.mapping,envMapCubeUVHeight:G,aoMap:T,lightMap:Tt,bumpMap:j,normalMap:_t,displacementMap:d&&ot,emissiveMap:It,normalMapObjectSpace:_t&&b.normalMapType===Gu,normalMapTangentSpace:_t&&b.normalMapType===Ch,metalnessMap:mt,roughnessMap:E,anisotropy:x,anisotropyMap:lt,clearcoat:F,clearcoatMap:gt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:Q,dispersion:X,iridescence:K,iridescenceMap:xt,iridescenceThicknessMap:Pt,sheen:q,sheenColorMap:Ut,sheenRoughnessMap:vt,specularMap:qt,specularColorMap:Vt,specularIntensityMap:se,transmission:St,transmissionMap:P,thicknessMap:ht,gradientMap:W,opaque:b.transparent===!1&&b.blending===ts&&b.alphaToCoverage===!1,alphaMap:$,alphaTest:ft,alphaHash:ut,combine:b.combine,mapUv:Zt&&_(b.map.channel),aoMapUv:T&&_(b.aoMap.channel),lightMapUv:Tt&&_(b.lightMap.channel),bumpMapUv:j&&_(b.bumpMap.channel),normalMapUv:_t&&_(b.normalMap.channel),displacementMapUv:ot&&_(b.displacementMap.channel),emissiveMapUv:It&&_(b.emissiveMap.channel),metalnessMapUv:mt&&_(b.metalnessMap.channel),roughnessMapUv:E&&_(b.roughnessMap.channel),anisotropyMapUv:lt&&_(b.anisotropyMap.channel),clearcoatMapUv:gt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(b.sheenRoughnessMap.channel),specularMapUv:qt&&_(b.specularMap.channel),specularColorMapUv:Vt&&_(b.specularColorMap.channel),specularIntensityMapUv:se&&_(b.specularIntensityMap.channel),transmissionMapUv:P&&_(b.transmissionMap.channel),thicknessMapUv:ht&&_(b.thicknessMap.channel),alphaMapUv:$&&_(b.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(_t||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Y.attributes.uv&&(Zt||$),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ct,skinning:O.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:Zt&&b.map.isVideoTexture===!0&&Yt.getTransfer(b.map.colorSpace)===ee,decodeVideoTextureEmissive:It&&b.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(b.emissiveMap.colorSpace)===ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===en,flipSided:b.side===Ie,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ot&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&b.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function f(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)y.push(R),y.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(w(y,b),S(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function w(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let y=g[b.type],R;if(y){let H=hn[y];R=md.clone(H.uniforms)}else R=b.uniforms;return R}function N(b,y){let R;for(let H=0,O=h.length;H<O;H++){let k=h[H];if(k.cacheKey===y){R=k,++R.usedTimes;break}}return R===void 0&&(R=new Eg(i,y,b,r),h.push(R)),R}function A(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function I(b){c.remove(b)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:N,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:L}}function Ag(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function eh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,_,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,_,m){let f=o(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Rg),n.length>1&&n.sort(d||eh),s.length>1&&s.sort(d||eh)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Cg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new nh,i.set(n,[o])):s>=r.length?(o=new nh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new kt};break;case"SpotLight":e={position:new C,direction:new C,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lg=0;function Ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dg(i){let t=new Ig,e=Pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new ie,o=new ie;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,w=0,S=0,v=0,N=0,A=0,I=0;l.sort(Ug);for(let b=0,y=l.length;b<y;b++){let R=l[b],H=R.color,O=R.intensity,k=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=H.r*O,u+=H.g*O,d+=H.b*O;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],O);I++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let tt=R.shadow,G=e.get(R);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=R.shadow.matrix,w++}n.directional[p]=V,p++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(H).multiplyScalar(O),V.distance=k,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[_]=V;let tt=R.shadow;if(R.map&&(n.spotLightMap[N]=R.map,N++,tt.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=tt.matrix,R.castShadow){let G=e.get(R);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=Y,v++}_++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(H).multiplyScalar(O),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let tt=R.shadow,G=e.get(R);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,G.shadowCameraNear=tt.camera.near,G.shadowCameraFar=tt.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(O),V.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[f]=V,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==f||L.numDirectionalShadows!==w||L.numPointShadows!==S||L.numSpotShadows!==v||L.numSpotMaps!==N||L.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+N-A,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=I,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=f,L.numDirectionalShadows=w,L.numPointShadows=S,L.numSpotShadows=v,L.numSpotMaps=N,L.numLightProbes=I,n.version=Lg++)}function c(l,h){let u=0,d=0,p=0,g=0,_=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let S=l[f];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function ih(i){let t=new Dg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ng(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ih(i),t.set(s,[a])):r>=o.length?(a=new ih(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ec=class extends wi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nc=class extends wi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bg(i,t,e){let n=new Ws,s=new nt,r=new nt,o=new ne,a=new ec({depthPacking:Hu}),c=new nc,l={},h=e.maxTextureSize,u={[Jn]:Ie,[Ie]:Jn,[en]:en},d=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Fg,fragmentShader:Og}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ge;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let f=this.type;this.render=function(A,I,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Yn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=f!==Cn&&this.type===Cn,k=f===Cn&&this.type!==Cn;for(let Y=0,V=A.length;Y<V;Y++){let tt=A[Y],G=tt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let at=G.getFrameExtents();if(s.multiply(at),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,G.mapSize.y=r.y)),G.map===null||O===!0||k===!0){let yt=this.type!==Cn?{minFilter:Ve,magFilter:Ve}:{};G.map!==null&&G.map.dispose(),G.map=new Dn(s.x,s.y,yt),G.map.texture.name=tt.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let pt=G.getViewportCount();for(let yt=0;yt<pt;yt++){let Ft=G.getViewport(yt);o.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),H.viewport(o),G.updateMatrices(tt,yt),n=G.getFrustum(),v(I,L,G.camera,tt,this.type)}G.isPointLightShadow!==!0&&this.type===Cn&&w(G,L),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,R)};function w(A,I){let L=t.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Dn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(I,null,L,d,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(I,null,L,p,_,null)}function S(A,I,L,b){let y=null,R=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)y=R;else if(y=L.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let H=y.uuid,O=I.uuid,k=l[H];k===void 0&&(k={},l[H]=k);let Y=k[O];Y===void 0&&(Y=y.clone(),k[O]=Y,I.addEventListener("dispose",N)),y=Y}if(y.visible=I.visible,y.wireframe=I.wireframe,b===Cn?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:u[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=i.properties.get(y);H.light=L}return y}function v(A,I,L,b,y){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Cn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let O=t.update(A),k=A.material;if(Array.isArray(k)){let Y=O.groups;for(let V=0,tt=Y.length;V<tt;V++){let G=Y[V],at=k[G.materialIndex];if(at&&at.visible){let pt=S(A,at,b,y);A.onBeforeShadow(i,A,I,L,O,pt,G),i.renderBufferDirect(L,null,O,pt,A,G),A.onAfterShadow(i,A,I,L,O,pt,G)}}}else if(k.visible){let Y=S(A,k,b,y);A.onBeforeShadow(i,A,I,L,O,Y,null),i.renderBufferDirect(L,null,O,Y,A,null),A.onAfterShadow(i,A,I,L,O,Y,null)}}let H=A.children;for(let O=0,k=H.length;O<k;O++)v(H[O],I,L,b,y)}function N(A){A.target.removeEventListener("dispose",N);for(let L in l){let b=l[L],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var zg={[oa]:aa,[ca]:ua,[la]:da,[ss]:ha,[aa]:oa,[ua]:ca,[da]:la,[ha]:ss};function kg(i,t){function e(){let P=!1,ht=new ne,W=null,$=new ne(0,0,0,0);return{setMask:function(ft){W!==ft&&!P&&(i.colorMask(ft,ft,ft,ft),W=ft)},setLocked:function(ft){P=ft},setClear:function(ft,ut,Ot,ge,Ae){Ae===!0&&(ft*=ge,ut*=ge,Ot*=ge),ht.set(ft,ut,Ot,ge),$.equals(ht)===!1&&(i.clearColor(ft,ut,Ot,ge),$.copy(ht))},reset:function(){P=!1,W=null,$.set(-1,0,0,0)}}}function n(){let P=!1,ht=!1,W=null,$=null,ft=null;return{setReversed:function(ut){if(ht!==ut){let Ot=t.get("EXT_clip_control");ht?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let ge=ft;ft=null,this.setClear(ge)}ht=ut},getReversed:function(){return ht},setTest:function(ut){ut?rt(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(ut){W!==ut&&!P&&(i.depthMask(ut),W=ut)},setFunc:function(ut){if(ht&&(ut=zg[ut]),$!==ut){switch(ut){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ut}},setLocked:function(ut){P=ut},setClear:function(ut){ft!==ut&&(ht&&(ut=1-ut),i.clearDepth(ut),ft=ut)},reset:function(){P=!1,W=null,$=null,ft=null,ht=!1}}}function s(){let P=!1,ht=null,W=null,$=null,ft=null,ut=null,Ot=null,ge=null,Ae=null;return{setTest:function(te){P||(te?rt(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(te){ht!==te&&!P&&(i.stencilMask(te),ht=te)},setFunc:function(te,Je,Sn){(W!==te||$!==Je||ft!==Sn)&&(i.stencilFunc(te,Je,Sn),W=te,$=Je,ft=Sn)},setOp:function(te,Je,Sn){(ut!==te||Ot!==Je||ge!==Sn)&&(i.stencilOp(te,Je,Sn),ut=te,Ot=Je,ge=Sn)},setLocked:function(te){P=te},setClear:function(te){Ae!==te&&(i.clearStencil(te),Ae=te)},reset:function(){P=!1,ht=null,W=null,$=null,ft=null,ut=null,Ot=null,ge=null,Ae=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,S=null,v=null,N=null,A=null,I=new kt(0,0,0),L=0,b=!1,y=null,R=null,H=null,O=null,k=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,tt=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=tt>=2);let at=null,pt={},yt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Kt=new ne().fromArray(yt),Z=new ne().fromArray(Ft);function it(P,ht,W,$){let ft=new Uint8Array(4),ut=i.createTexture();i.bindTexture(P,ut),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<W;Ot++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(ht+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return ut}let Mt={};Mt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(ss),j(!1),_t(rl),rt(i.CULL_FACE),T(Yn);function rt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ct(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Dt(P,ht){return u[P]!==ht?(i.bindFramebuffer(P,ht),u[P]=ht,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Lt(P,ht){let W=p,$=!1;if(P){W=d.get(ht),W===void 0&&(W=[],d.set(ht,W));let ft=P.textures;if(W.length!==ft.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ut=0,Ot=ft.length;ut<Ot;ut++)W[ut]=i.COLOR_ATTACHMENT0+ut;W.length=ft.length,$=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,$=!0);$&&i.drawBuffers(W)}function Zt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let J={[xi]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};J[_u]=i.MIN,J[xu]=i.MAX;let et={[vu]:i.ZERO,[yu]:i.ONE,[Mu]:i.SRC_COLOR,[sa]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[bu]:i.DST_ALPHA,[Su]:i.ONE_MINUS_SRC_COLOR,[ra]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[Eu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function T(P,ht,W,$,ft,ut,Ot,ge,Ae,te){if(P===Yn){_===!0&&(Ct(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),P!==pu){if(P!==m||te!==b){if((f!==xi||v!==xi)&&(i.blendEquation(i.FUNC_ADD),f=xi,v=xi),te)switch(P){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.ONE,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ol:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,S=null,N=null,A=null,I.set(0,0,0),L=0,m=P,b=te}return}ft=ft||ht,ut=ut||W,Ot=Ot||$,(ht!==f||ft!==v)&&(i.blendEquationSeparate(J[ht],J[ft]),f=ht,v=ft),(W!==w||$!==S||ut!==N||Ot!==A)&&(i.blendFuncSeparate(et[W],et[$],et[ut],et[Ot]),w=W,S=$,N=ut,A=Ot),(ge.equals(I)===!1||Ae!==L)&&(i.blendColor(ge.r,ge.g,ge.b,Ae),I.copy(ge),L=Ae),m=P,b=!1}function Tt(P,ht){P.side===en?Ct(i.CULL_FACE):rt(i.CULL_FACE);let W=P.side===Ie;ht&&(W=!W),j(W),P.blending===ts&&P.transparent===!1?T(Yn):T(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let $=P.stencilWrite;a.setTest($),$&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),It(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(P){y!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),y=P)}function _t(P){P!==du?(rt(i.CULL_FACE),P!==R&&(P===rl?i.cullFace(i.BACK):P===fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),R=P}function ot(P){P!==H&&(V&&i.lineWidth(P),H=P)}function It(P,ht,W){P?(rt(i.POLYGON_OFFSET_FILL),(O!==ht||k!==W)&&(i.polygonOffset(ht,W),O=ht,k=W)):Ct(i.POLYGON_OFFSET_FILL)}function mt(P){P?rt(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function E(P){P===void 0&&(P=i.TEXTURE0+Y-1),at!==P&&(i.activeTexture(P),at=P)}function x(P,ht,W){W===void 0&&(at===null?W=i.TEXTURE0+Y-1:W=at);let $=pt[W];$===void 0&&($={type:void 0,texture:void 0},pt[W]=$),($.type!==P||$.texture!==ht)&&(at!==W&&(i.activeTexture(W),at=W),i.bindTexture(P,ht||Mt[P]),$.type=P,$.texture=ht)}function F(){let P=pt[at];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Wt(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ut(P){Kt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),Kt.copy(P))}function vt(P){Z.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Z.copy(P))}function qt(P,ht){let W=l.get(ht);W===void 0&&(W=new WeakMap,l.set(ht,W));let $=W.get(P);$===void 0&&($=i.getUniformBlockIndex(ht,P.name),W.set(P,$))}function Vt(P,ht){let $=l.get(ht).get(P);c.get(ht)!==$&&(i.uniformBlockBinding(ht,$,P.__bindingPointIndex),c.set(ht,$))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,pt={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,w=null,S=null,v=null,N=null,A=null,I=new kt(0,0,0),L=0,b=!1,y=null,R=null,H=null,O=null,k=null,Kt.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Ct,bindFramebuffer:Dt,drawBuffers:Lt,useProgram:Zt,setBlending:T,setMaterial:Tt,setFlipSided:j,setCullFace:_t,setLineWidth:ot,setPolygonOffset:It,setScissorTest:mt,activeTexture:E,bindTexture:x,unbindTexture:F,compressedTexImage2D:X,compressedTexImage3D:K,texImage2D:xt,texImage3D:Pt,updateUBOMapping:qt,uniformBlockBinding:Vt,texStorage2D:Wt,texStorage3D:Q,texSubImage2D:q,texSubImage3D:St,compressedTexSubImage2D:lt,compressedTexSubImage3D:gt,scissor:Ut,viewport:vt,reset:se}}function sh(i,t,e,n){let s=Vg(n);switch(e){case bh:return i*t;case wh:return i*t;case Th:return i*t*2;case Dc:return i*t/s.components*s.byteLength;case Nc:return i*t/s.components*s.byteLength;case Ah:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case Oc:return i*t*4/s.components*s.byteLength;case Nr:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _a:case va:return Math.max(i,16)*Math.max(t,8)/4;case ga:case xa:return Math.max(i,8)*Math.max(t,8)/2;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zr:case Oa:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rh:case za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vg(i){switch(i){case Un:case yh:return{byteLength:1,components:1};case Vs:case Mh:case Qs:return{byteLength:2,components:1};case Lc:case Uc:return{byteLength:2,components:4};case bi:case Pc:case fn:return{byteLength:4,components:1};case Sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Hg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return p?new OffscreenCanvas(E,x):Hs("canvas")}function _(E,x,F){let X=1,K=mt(E);if((K.width>F||K.height>F)&&(X=F/Math.max(K.width,K.height)),X<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let q=Math.floor(X*K.width),St=Math.floor(X*K.height);u===void 0&&(u=g(q,St));let lt=x?g(q,St):u;return lt.width=q,lt.height=St,lt.getContext("2d").drawImage(E,0,0,q,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+St+")."),lt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,F,X,K=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=x;if(x===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),x===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),x===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){let St=K?mo:Yt.getTransfer(X);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=St===ee?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(E,x){let F;return E?x===null||x===bi||x===cs?F=i.DEPTH24_STENCIL8:x===fn?F=i.DEPTH32F_STENCIL8:x===Vs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===bi||x===cs?F=i.DEPTH_COMPONENT24:x===fn?F=i.DEPTH_COMPONENT32F:x===Vs&&(F=i.DEPTH_COMPONENT16),F}function N(E,x){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ve&&E.minFilter!==dn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){let x=E.target;x.removeEventListener("dispose",A),L(x),x.isVideoTexture&&h.delete(x)}function I(E){let x=E.target;x.removeEventListener("dispose",I),y(x)}function L(E){let x=n.get(E);if(x.__webglInit===void 0)return;let F=E.source,X=d.get(F);if(X){let K=X[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(E),Object.keys(X).length===0&&d.delete(F)}n.remove(E)}function b(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let F=E.source,X=d.get(F);delete X[x.__cacheKey],o.memory.textures--}function y(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let K=0;K<x.__webglFramebuffer[X].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[X][K]);else i.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)i.deleteFramebuffer(x.__webglFramebuffer[X]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let F=E.textures;for(let X=0,K=F.length;X<K;X++){let q=n.get(F[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[X])}n.remove(E)}let R=0;function H(){R=0}function O(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function k(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function Y(E,x){let F=n.get(E);if(E.isVideoTexture&&ot(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){let X=E.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,E,x);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function V(E,x){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Z(F,E,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function tt(E,x){let F=n.get(E);if(E.version>0&&F.__version!==E.version){Z(F,E,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function G(E,x){let F=n.get(E);if(E.version>0&&F.__version!==E.version){it(F,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let at={[as]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},pt={[Ve]:i.NEAREST,[ku]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},yt={[Wu]:i.NEVER,[Ju]:i.ALWAYS,[Xu]:i.LESS,[Ih]:i.LEQUAL,[qu]:i.EQUAL,[$u]:i.GEQUAL,[Zu]:i.GREATER,[Yu]:i.NOTEQUAL};function Ft(E,x){if(x.type===fn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===dn||x.magFilter===bo||x.magFilter===lr||x.magFilter===Si||x.minFilter===dn||x.minFilter===bo||x.minFilter===lr||x.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,at[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,at[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,at[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,pt[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,pt[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ve||x.minFilter!==lr&&x.minFilter!==Si||x.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Kt(E,x){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",A));let X=x.source,K=d.get(X);K===void 0&&(K={},d.set(X,K));let q=k(x);if(q!==E.__cacheKey){K[q]===void 0&&(K[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[q].usedTimes++;let St=K[E.__cacheKey];St!==void 0&&(K[E.__cacheKey].usedTimes--,St.usedTimes===0&&b(x)),E.__cacheKey=q,E.__webglTexture=K[q].texture}return F}function Z(E,x,F){let X=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(X=i.TEXTURE_3D);let K=Kt(E,x),q=x.source;e.bindTexture(X,E.__webglTexture,i.TEXTURE0+F);let St=n.get(q);if(q.version!==St.__version||K===!0){e.activeTexture(i.TEXTURE0+F);let lt=Yt.getPrimaries(Yt.workingColorSpace),gt=x.colorSpace===un?null:Yt.getPrimaries(x.colorSpace),Wt=x.colorSpace===un||lt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Q=_(x.image,!1,s.maxTextureSize);Q=It(x,Q);let xt=r.convert(x.format,x.colorSpace),Pt=r.convert(x.type),Ut=S(x.internalFormat,xt,Pt,x.colorSpace,x.isVideoTexture);Ft(X,x);let vt,qt=x.mipmaps,Vt=x.isVideoTexture!==!0,se=St.__version===void 0||K===!0,P=q.dataReady,ht=N(x,Q);if(x.isDepthTexture)Ut=v(x.format===ls,x.type),se&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Ut,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Ut,Q.width,Q.height,0,xt,Pt,null));else if(x.isDataTexture)if(qt.length>0){Vt&&se&&e.texStorage2D(i.TEXTURE_2D,ht,Ut,qt[0].width,qt[0].height);for(let W=0,$=qt.length;W<$;W++)vt=qt[W],Vt?P&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,vt.width,vt.height,xt,Pt,vt.data):e.texImage2D(i.TEXTURE_2D,W,Ut,vt.width,vt.height,0,xt,Pt,vt.data);x.generateMipmaps=!1}else Vt?(se&&e.texStorage2D(i.TEXTURE_2D,ht,Ut,Q.width,Q.height),P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,xt,Pt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,Q.width,Q.height,0,xt,Pt,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Vt&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Ut,qt[0].width,qt[0].height,Q.depth);for(let W=0,$=qt.length;W<$;W++)if(vt=qt[W],x.format!==nn)if(xt!==null)if(Vt){if(P)if(x.layerUpdates.size>0){let ft=sh(vt.width,vt.height,x.format,x.type);for(let ut of x.layerUpdates){let Ot=vt.data.subarray(ut*ft/vt.data.BYTES_PER_ELEMENT,(ut+1)*ft/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ut,vt.width,vt.height,1,xt,Ot)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,Q.depth,xt,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ut,vt.width,vt.height,Q.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,Q.depth,xt,Pt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Ut,vt.width,vt.height,Q.depth,0,xt,Pt,vt.data)}else{Vt&&se&&e.texStorage2D(i.TEXTURE_2D,ht,Ut,qt[0].width,qt[0].height);for(let W=0,$=qt.length;W<$;W++)vt=qt[W],x.format!==nn?xt!==null?Vt?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,vt.width,vt.height,xt,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?P&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,vt.width,vt.height,xt,Pt,vt.data):e.texImage2D(i.TEXTURE_2D,W,Ut,vt.width,vt.height,0,xt,Pt,vt.data)}else if(x.isDataArrayTexture)if(Vt){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,Ut,Q.width,Q.height,Q.depth),P)if(x.layerUpdates.size>0){let W=sh(Q.width,Q.height,x.format,x.type);for(let $ of x.layerUpdates){let ft=Q.data.subarray($*W/Q.data.BYTES_PER_ELEMENT,($+1)*W/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,Q.width,Q.height,1,xt,Pt,ft)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xt,Pt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,Q.width,Q.height,Q.depth,0,xt,Pt,Q.data);else if(x.isData3DTexture)Vt?(se&&e.texStorage3D(i.TEXTURE_3D,ht,Ut,Q.width,Q.height,Q.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xt,Pt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,Q.width,Q.height,Q.depth,0,xt,Pt,Q.data);else if(x.isFramebufferTexture){if(se)if(Vt)e.texStorage2D(i.TEXTURE_2D,ht,Ut,Q.width,Q.height);else{let W=Q.width,$=Q.height;for(let ft=0;ft<ht;ft++)e.texImage2D(i.TEXTURE_2D,ft,Ut,W,$,0,xt,Pt,null),W>>=1,$>>=1}}else if(qt.length>0){if(Vt&&se){let W=mt(qt[0]);e.texStorage2D(i.TEXTURE_2D,ht,Ut,W.width,W.height)}for(let W=0,$=qt.length;W<$;W++)vt=qt[W],Vt?P&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,xt,Pt,vt):e.texImage2D(i.TEXTURE_2D,W,Ut,xt,Pt,vt);x.generateMipmaps=!1}else if(Vt){if(se){let W=mt(Q);e.texStorage2D(i.TEXTURE_2D,ht,Ut,W.width,W.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Pt,Q)}else e.texImage2D(i.TEXTURE_2D,0,Ut,xt,Pt,Q);m(x)&&f(X),St.__version=q.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function it(E,x,F){if(x.image.length!==6)return;let X=Kt(E,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let q=n.get(K);if(K.version!==q.__version||X===!0){e.activeTexture(i.TEXTURE0+F);let St=Yt.getPrimaries(Yt.workingColorSpace),lt=x.colorSpace===un?null:Yt.getPrimaries(x.colorSpace),gt=x.colorSpace===un||St===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Wt=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,xt=[];for(let $=0;$<6;$++)!Wt&&!Q?xt[$]=_(x.image[$],!0,s.maxCubemapSize):xt[$]=Q?x.image[$].image:x.image[$],xt[$]=It(x,xt[$]);let Pt=xt[0],Ut=r.convert(x.format,x.colorSpace),vt=r.convert(x.type),qt=S(x.internalFormat,Ut,vt,x.colorSpace),Vt=x.isVideoTexture!==!0,se=q.__version===void 0||X===!0,P=K.dataReady,ht=N(x,Pt);Ft(i.TEXTURE_CUBE_MAP,x);let W;if(Wt){Vt&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,qt,Pt.width,Pt.height);for(let $=0;$<6;$++){W=xt[$].mipmaps;for(let ft=0;ft<W.length;ft++){let ut=W[ft];x.format!==nn?Ut!==null?Vt?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft,0,0,ut.width,ut.height,Ut,ut.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft,qt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft,0,0,ut.width,ut.height,Ut,vt,ut.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft,qt,ut.width,ut.height,0,Ut,vt,ut.data)}}}else{if(W=x.mipmaps,Vt&&se){W.length>0&&ht++;let $=mt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,qt,$.width,$.height)}for(let $=0;$<6;$++)if(Q){Vt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,xt[$].width,xt[$].height,Ut,vt,xt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qt,xt[$].width,xt[$].height,0,Ut,vt,xt[$].data);for(let ft=0;ft<W.length;ft++){let Ot=W[ft].image[$].image;Vt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft+1,0,0,Ot.width,Ot.height,Ut,vt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft+1,qt,Ot.width,Ot.height,0,Ut,vt,Ot.data)}}else{Vt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ut,vt,xt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qt,Ut,vt,xt[$]);for(let ft=0;ft<W.length;ft++){let ut=W[ft];Vt?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft+1,0,0,Ut,vt,ut.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ft+1,qt,Ut,vt,ut.image[$])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),q.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Mt(E,x,F,X,K,q){let St=r.convert(F.format,F.colorSpace),lt=r.convert(F.type),gt=S(F.internalFormat,St,lt,F.colorSpace),Wt=n.get(x),Q=n.get(F);if(Q.__renderTarget=x,!Wt.__hasExternalTextures){let xt=Math.max(1,x.width>>q),Pt=Math.max(1,x.height>>q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,q,gt,xt,Pt,x.depth,0,St,lt,null):e.texImage2D(K,q,gt,xt,Pt,0,St,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),_t(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,K,Q.__webglTexture,0,j(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,K,Q.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(E,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let X=x.depthTexture,K=X&&X.isDepthTexture?X.type:null,q=v(x.stencilBuffer,K),St=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=j(x);_t(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,q,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,E)}else{let X=x.textures;for(let K=0;K<X.length;K++){let q=X[K],St=r.convert(q.format,q.colorSpace),lt=r.convert(q.type),gt=S(q.internalFormat,St,lt,q.colorSpace),Wt=j(x);F&&_t(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,gt,x.width,x.height):_t(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Wt,gt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,gt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(x.depthTexture);X.__renderTarget=x,(!X.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Y(x.depthTexture,0);let K=X.__webglTexture,q=j(x);if(x.depthTexture.format===es)_t(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===ls)_t(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Dt(E){let x=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),X){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,X.removeEventListener("dispose",K)};X.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=X}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ct(x.__webglFramebuffer,E)}else if(F){x.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[X]),x.__webglDepthbuffer[X]===void 0)x.__webglDepthbuffer[X]=i.createRenderbuffer(),rt(x.__webglDepthbuffer[X],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),rt(x.__webglDepthbuffer,E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(E,x,F){let X=n.get(E);x!==void 0&&Mt(X.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Dt(E)}function Zt(E){let x=E.texture,F=n.get(E),X=n.get(x);E.addEventListener("dispose",I);let K=E.textures,q=E.isWebGLCubeRenderTarget===!0,St=K.length>1;if(St||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=x.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[lt]=[];for(let gt=0;gt<x.mipmaps.length;gt++)F.__webglFramebuffer[lt][gt]=i.createFramebuffer()}else F.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)F.__webglFramebuffer[lt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(St)for(let lt=0,gt=K.length;lt<gt;lt++){let Wt=n.get(K[lt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&_t(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let lt=0;lt<K.length;lt++){let gt=K[lt];F.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[lt]);let Wt=r.convert(gt.format,gt.colorSpace),Q=r.convert(gt.type),xt=S(gt.internalFormat,Wt,Q,gt.colorSpace,E.isXRRenderTarget===!0),Pt=j(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,F.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)Mt(F.__webglFramebuffer[lt][gt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,gt);else Mt(F.__webglFramebuffer[lt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let lt=0,gt=K.length;lt<gt;lt++){let Wt=K[lt],Q=n.get(Wt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Ft(i.TEXTURE_2D,Wt),Mt(F.__webglFramebuffer,E,Wt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(Wt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(lt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,X.__webglTexture),Ft(lt,x),x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)Mt(F.__webglFramebuffer[gt],E,x,i.COLOR_ATTACHMENT0,lt,gt);else Mt(F.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,lt,0);m(x)&&f(lt),e.unbindTexture()}E.depthBuffer&&Dt(E)}function J(E){let x=E.textures;for(let F=0,X=x.length;F<X;F++){let K=x[F];if(m(K)){let q=w(E),St=n.get(K).__webglTexture;e.bindTexture(q,St),f(q),e.unbindTexture()}}}let et=[],T=[];function Tt(E){if(E.samples>0){if(_t(E)===!1){let x=E.textures,F=E.width,X=E.height,K=i.COLOR_BUFFER_BIT,q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(E),lt=x.length>1;if(lt)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let Wt=n.get(x[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,F,X,0,0,F,X,K,i.NEAREST),c===!0&&(et.length=0,T.length=0,et.push(i.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(et.push(q),T.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,St.__webglColorRenderbuffer[gt]);let Wt=n.get(x[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function j(E){return Math.min(s.maxSamples,E.samples)}function _t(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ot(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function It(E,x){let F=E.colorSpace,X=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==gs&&F!==un&&(Yt.getTransfer(F)===ee?(X!==nn||K!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function mt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=V,this.setTexture3D=tt,this.setTextureCube=G,this.rebindTextures=Lt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=_t}function Gg(i,t){function e(n,s=un){let r,o=Yt.getTransfer(s);if(n===Un)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.BYTE;if(n===Mh)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Pc)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===bh)return i.ALPHA;if(n===Eh)return i.RGB;if(n===nn)return i.RGBA;if(n===wh)return i.LUMINANCE;if(n===Th)return i.LUMINANCE_ALPHA;if(n===es)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===Ah)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Nr||n===Fr||n===Or||n===Br)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===_a||n===xa||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ya||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ya||n===Ma)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ba||n===Ea||n===wa||n===Ta||n===Aa||n===Ra||n===Ca||n===Ia||n===Pa||n===La||n===Ua||n===Da||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ba)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ea)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ra)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===La)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ua)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zr||n===Oa||n===Ba)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zr)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rh||n===za||n===ka||n===Va)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ic=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},me=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),f=this._getHandJoint(l,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ue,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends Kn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,_=new sc,m=e.getContextAttributes(),f=null,w=null,S=[],v=[],N=new nt,A=null,I=new Te;I.viewport=new ne;let L=new Te;L.viewport=new ne;let b=[I,L],y=new ic,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=S[Z];return it===void 0&&(it=new Os,S[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=S[Z];return it===void 0&&(it=new Os,S[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=S[Z];return it===void 0&&(it=new Os,S[Z]=it),it.getHandSpace()};function O(Z){let it=v.indexOf(Z.inputSource);if(it===-1)return;let Mt=S[it];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,l||o),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Y);for(let Z=0;Z<S.length;Z++){let it=v[Z];it!==null&&(v[Z]=null,S[Z].disconnect(it))}R=null,H=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Dn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,Mt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?ls:es,Mt=m.stencil?cs:bi);let Ct={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new Dn(d.textureWidth,d.textureHeight,{format:nn,type:Un,depthTexture:new Jr(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(Z){for(let it=0;it<Z.removed.length;it++){let Mt=Z.removed[it],rt=v.indexOf(Mt);rt>=0&&(v[rt]=null,S[rt].disconnect(Mt))}for(let it=0;it<Z.added.length;it++){let Mt=Z.added[it],rt=v.indexOf(Mt);if(rt===-1){for(let Dt=0;Dt<S.length;Dt++)if(Dt>=v.length){v.push(Mt),rt=Dt;break}else if(v[Dt]===null){v[Dt]=Mt,rt=Dt;break}if(rt===-1)break}let Ct=S[rt];Ct&&Ct.connect(Mt)}}let V=new C,tt=new C;function G(Z,it,Mt){V.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(Mt.matrixWorld);let rt=V.distanceTo(tt),Ct=it.projectionMatrix.elements,Dt=Mt.projectionMatrix.elements,Lt=Ct[14]/(Ct[10]-1),Zt=Ct[14]/(Ct[10]+1),J=(Ct[9]+1)/Ct[5],et=(Ct[9]-1)/Ct[5],T=(Ct[8]-1)/Ct[0],Tt=(Dt[8]+1)/Dt[0],j=Lt*T,_t=Lt*Tt,ot=rt/(-T+Tt),It=ot*-T;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(It),Z.translateZ(ot),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ct[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let mt=Lt+ot,E=Zt+ot,x=j-It,F=_t+(rt-It),X=J*Zt/E*mt,K=et*Zt/E*mt;Z.projectionMatrix.makePerspective(x,F,X,K,mt,E),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function at(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,Mt=Z.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),y.near=L.near=I.near=it,y.far=L.far=I.far=Mt,(R!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,H=y.far),I.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,y.layers.mask=I.layers.mask|L.layers.mask;let rt=Z.parent,Ct=y.cameras;at(y,rt);for(let Dt=0;Dt<Ct.length;Dt++)at(Ct[Dt],rt);Ct.length===2?G(y,I,L):y.projectionMatrix.copy(I.projectionMatrix),pt(Z,y,rt)};function pt(Z,it,Mt){Mt===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ga*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let yt=null;function Ft(Z,it){if(h=it.getViewerPose(l||o),g=it,h!==null){let Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let rt=!1;Mt.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Dt=0;Dt<Mt.length;Dt++){let Lt=Mt[Dt],Zt=null;if(p!==null)Zt=p.getViewport(Lt);else{let et=u.getViewSubImage(d,Lt);Zt=et.viewport,Dt===0&&(t.setRenderTargetTextures(w,et.colorTexture,d.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(w))}let J=b[Dt];J===void 0&&(J=new Te,J.layers.enable(Dt),J.viewport=new ne,b[Dt]=J),J.matrix.fromArray(Lt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Lt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Dt===0&&(y.matrix.copy(J.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(J)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")){let Dt=u.getDepthInformation(Mt[0]);Dt&&Dt.isValid&&Dt.texture&&_.init(t,Dt,s.renderState)}}for(let Mt=0;Mt<S.length;Mt++){let rt=v[Mt],Ct=S[Mt];rt!==null&&Ct!==void 0&&Ct.update(rt,it,l||o)}yt&&yt(Z,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}let Kt=new Dh;Kt.setAnimationLoop(Ft),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}},gi=new pn,Zg=new ie;function Yg(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Uh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,S,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,w,S):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ie&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ie&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),S=w.envMap,v=w.envMapRotation;S&&(m.envMap.value=S,gi.copy(v),gi.x*=-1,gi.y*=-1,gi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(gi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=S*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ie&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $g(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){let v=S.program;n.uniformBlockBinding(w,v)}function l(w,S){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",m));let N=S.program;n.updateUBOMapping(w,N);let A=t.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){let S=u();w.__bindingPointIndex=S;let v=i.createBuffer(),N=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,N,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=s[w.id],v=w.uniforms,N=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,I=v.length;A<I;A++){let L=Array.isArray(v[A])?v[A]:[v[A]];for(let b=0,y=L.length;b<y;b++){let R=L[b];if(p(R,A,b,N)===!0){let H=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],k=0;for(let Y=0;Y<O.length;Y++){let V=O[Y],tt=_(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,H+k,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,k),k+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,S,v,N){let A=w.value,I=S+"_"+v;if(N[I]===void 0)return typeof A=="number"||typeof A=="boolean"?N[I]=A:N[I]=A.clone(),!0;{let L=N[I];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return N[I]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(w){let S=w.uniforms,v=0,N=16;for(let I=0,L=S.length;I<L;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let y=0,R=b.length;y<R;y++){let H=b[y],O=Array.isArray(H.value)?H.value:[H.value];for(let k=0,Y=O.length;k<Y;k++){let V=O[k],tt=_(V),G=v%N,at=G%tt.boundary,pt=G+at;v+=at,pt!==0&&N-pt<tt.storage&&(v+=N-pt),H.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=tt.storage}}}let A=v%N;return A>0&&(v+=N-A),w.__size=v,w.__cache={},this}function _(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Kr=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,f=null,w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=$n,this.toneMappingExposure=1;let v=this,N=!1,A=0,I=0,L=null,b=-1,y=null,R=new ne,H=new ne,O=null,k=new kt(0),Y=0,V=e.width,tt=e.height,G=1,at=null,pt=null,yt=new ne(0,0,V,tt),Ft=new ne(0,0,V,tt),Kt=!1,Z=new Ws,it=!1,Mt=!1,rt=new ie,Ct=new ie,Dt=new C,Lt=new ne,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function et(){return L===null?G:1}let T=n;function Tt(M,U){return e.getContext(M,U)}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),T===null){let U="webgl2";if(T=Tt(U,M),T===null)throw Tt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let j,_t,ot,It,mt,E,x,F,X,K,q,St,lt,gt,Wt,Q,xt,Pt,Ut,vt,qt,Vt,se,P;function ht(){j=new um(T),j.init(),Vt=new Gg(T,j),_t=new rm(T,j,t,Vt),ot=new kg(T,j),_t.reverseDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),It=new pm(T),mt=new Ag,E=new Hg(T,j,ot,mt,_t,Vt,It),x=new am(v),F=new hm(v),X=new yd(T),se=new im(T,X),K=new dm(T,X,It,se),q=new gm(T,K,X,It),Ut=new mm(T,_t,E),Q=new om(mt),St=new Tg(v,x,F,j,_t,se,Q),lt=new Yg(v,mt),gt=new Cg,Wt=new Ng(j),Pt=new nm(v,x,F,ot,q,p,c),xt=new Bg(v,q,_t),P=new $g(T,It,_t,ot),vt=new sm(T,j,It),qt=new fm(T,j,It),It.programs=St.programs,v.capabilities=_t,v.extensions=j,v.properties=mt,v.renderLists=gt,v.shadowMap=xt,v.state=ot,v.info=It}ht();let W=new rc(v,T);this.xr=W,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let M=j.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=j.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(V,tt,!1))},this.getSize=function(M){return M.set(V,tt)},this.setSize=function(M,U,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=M,tt=U,e.width=Math.floor(M*G),e.height=Math.floor(U*G),B===!0&&(e.style.width=M+"px",e.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(V*G,tt*G).floor()},this.setDrawingBufferSize=function(M,U,B){V=M,tt=U,G=B,e.width=Math.floor(M*B),e.height=Math.floor(U*B),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(R)},this.getViewport=function(M){return M.copy(yt)},this.setViewport=function(M,U,B,z){M.isVector4?yt.set(M.x,M.y,M.z,M.w):yt.set(M,U,B,z),ot.viewport(R.copy(yt).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Ft)},this.setScissor=function(M,U,B,z){M.isVector4?Ft.set(M.x,M.y,M.z,M.w):Ft.set(M,U,B,z),ot.scissor(H.copy(Ft).multiplyScalar(G).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(M){ot.setScissorTest(Kt=M)},this.setOpaqueSort=function(M){at=M},this.setTransparentSort=function(M){pt=M},this.getClearColor=function(M){return M.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(M=!0,U=!0,B=!0){let z=0;if(M){let D=!1;if(L!==null){let st=L.texture.format;D=st===Oc||st===Fc||st===Nc}if(D){let st=L.texture.type,dt=st===Un||st===bi||st===Vs||st===cs||st===Lc||st===Uc,bt=Pt.getClearColor(),Et=Pt.getClearAlpha(),Nt=bt.r,Bt=bt.g,wt=bt.b;dt?(g[0]=Nt,g[1]=Bt,g[2]=wt,g[3]=Et,T.clearBufferuiv(T.COLOR,0,g)):(_[0]=Nt,_[1]=Bt,_[2]=wt,_[3]=Et,T.clearBufferiv(T.COLOR,0,_))}else z|=T.COLOR_BUFFER_BIT}U&&(z|=T.DEPTH_BUFFER_BIT),B&&(z|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),gt.dispose(),Wt.dispose(),mt.dispose(),x.dispose(),F.dispose(),q.dispose(),se.dispose(),P.dispose(),St.dispose(),W.dispose(),W.removeEventListener("sessionstart",Kc),W.removeEventListener("sessionend",jc),hi.stop()};function $(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let M=It.autoReset,U=xt.enabled,B=xt.autoUpdate,z=xt.needsUpdate,D=xt.type;ht(),It.autoReset=M,xt.enabled=U,xt.autoUpdate=B,xt.needsUpdate=z,xt.type=D}function ut(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ot(M){let U=M.target;U.removeEventListener("dispose",Ot),ge(U)}function ge(M){Ae(M),mt.remove(M)}function Ae(M){let U=mt.get(M).programs;U!==void 0&&(U.forEach(function(B){St.releaseProgram(B)}),M.isShaderMaterial&&St.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,B,z,D,st){U===null&&(U=Zt);let dt=D.isMesh&&D.matrixWorld.determinant()<0,bt=lu(M,U,B,z,D);ot.setMaterial(z,dt);let Et=B.index,Nt=1;if(z.wireframe===!0){if(Et=K.getWireframeAttribute(B),Et===void 0)return;Nt=2}let Bt=B.drawRange,wt=B.attributes.position,Jt=Bt.start*Nt,re=(Bt.start+Bt.count)*Nt;st!==null&&(Jt=Math.max(Jt,st.start*Nt),re=Math.min(re,(st.start+st.count)*Nt)),Et!==null?(Jt=Math.max(Jt,0),re=Math.min(re,Et.count)):wt!=null&&(Jt=Math.max(Jt,0),re=Math.min(re,wt.count));let ce=re-Jt;if(ce<0||ce===1/0)return;se.setup(D,z,bt,B,Et);let Ne,jt=vt;if(Et!==null&&(Ne=X.get(Et),jt=qt,jt.setIndex(Ne)),D.isMesh)z.wireframe===!0?(ot.setLineWidth(z.wireframeLinewidth*et()),jt.setMode(T.LINES)):jt.setMode(T.TRIANGLES);else if(D.isLine){let At=z.linewidth;At===void 0&&(At=1),ot.setLineWidth(At*et()),D.isLineSegments?jt.setMode(T.LINES):D.isLineLoop?jt.setMode(T.LINE_LOOP):jt.setMode(T.LINE_STRIP)}else D.isPoints?jt.setMode(T.POINTS):D.isSprite&&jt.setMode(T.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)jt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))jt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let At=D._multiDrawStarts,bn=D._multiDrawCounts,Qt=D._multiDrawCount,Ke=Et?X.get(Et).bytesPerElement:1,Fi=mt.get(z).currentProgram.getUniforms();for(let Be=0;Be<Qt;Be++)Fi.setValue(T,"_gl_DrawID",Be),jt.render(At[Be]/Ke,bn[Be])}else if(D.isInstancedMesh)jt.renderInstances(Jt,ce,D.count);else if(B.isInstancedBufferGeometry){let At=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,bn=Math.min(B.instanceCount,At);jt.renderInstances(Jt,ce,bn)}else jt.render(Jt,ce)};function te(M,U,B){M.transparent===!0&&M.side===en&&M.forceSinglePass===!1?(M.side=Ie,M.needsUpdate=!0,cr(M,U,B),M.side=Jn,M.needsUpdate=!0,cr(M,U,B),M.side=en):cr(M,U,B)}this.compile=function(M,U,B=null){B===null&&(B=M),f=Wt.get(B),f.init(U),S.push(f),B.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),M!==B&&M.traverseVisible(function(D){D.isLight&&D.layers.test(U.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();let z=new Set;return M.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let st=D.material;if(st)if(Array.isArray(st))for(let dt=0;dt<st.length;dt++){let bt=st[dt];te(bt,B,D),z.add(bt)}else te(st,B,D),z.add(st)}),S.pop(),f=null,z},this.compileAsync=function(M,U,B=null){let z=this.compile(M,U,B);return new Promise(D=>{function st(){if(z.forEach(function(dt){mt.get(dt).currentProgram.isReady()&&z.delete(dt)}),z.size===0){D(M);return}setTimeout(st,10)}j.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Je=null;function Sn(M){Je&&Je(M)}function Kc(){hi.stop()}function jc(){hi.start()}let hi=new Dh;hi.setAnimationLoop(Sn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(M){Je=M,W.setAnimationLoop(M),M===null?hi.stop():hi.start()},W.addEventListener("sessionstart",Kc),W.addEventListener("sessionend",jc),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,U,L),f=Wt.get(M,S.length),f.init(U),S.push(f),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Z.setFromProjectionMatrix(Ct),Mt=this.localClippingEnabled,it=Q.init(this.clippingPlanes,Mt),m=gt.get(M,w.length),m.init(),w.push(m),W.enabled===!0&&W.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&So(st,U,-1/0,v.sortObjects)}So(M,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(at,pt),J=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,J&&Pt.addToRenderList(m,M),this.info.render.frame++,it===!0&&Q.beginShadows();let B=f.state.shadowsArray;xt.render(B,M,U),it===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,D=m.transmissive;if(f.setupLights(),U.isArrayCamera){let st=U.cameras;if(D.length>0)for(let dt=0,bt=st.length;dt<bt;dt++){let Et=st[dt];tl(z,D,M,Et)}J&&Pt.render(M);for(let dt=0,bt=st.length;dt<bt;dt++){let Et=st[dt];Qc(m,M,Et,Et.viewport)}}else D.length>0&&tl(z,D,M,U),J&&Pt.render(M),Qc(m,M,U);L!==null&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(v,M,U),se.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(f=S[S.length-1],it===!0&&Q.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function So(M,U,B,z){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)B=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Z.intersectsSprite(M)){z&&Lt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ct);let dt=q.update(M),bt=M.material;bt.visible&&m.push(M,dt,bt,B,Lt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Z.intersectsObject(M))){let dt=q.update(M),bt=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Lt.copy(M.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Lt.copy(dt.boundingSphere.center)),Lt.applyMatrix4(M.matrixWorld).applyMatrix4(Ct)),Array.isArray(bt)){let Et=dt.groups;for(let Nt=0,Bt=Et.length;Nt<Bt;Nt++){let wt=Et[Nt],Jt=bt[wt.materialIndex];Jt&&Jt.visible&&m.push(M,dt,Jt,B,Lt.z,wt)}}else bt.visible&&m.push(M,dt,bt,B,Lt.z,null)}}let st=M.children;for(let dt=0,bt=st.length;dt<bt;dt++)So(st[dt],U,B,z)}function Qc(M,U,B,z){let D=M.opaque,st=M.transmissive,dt=M.transparent;f.setupLightsView(B),it===!0&&Q.setGlobalState(v.clippingPlanes,B),z&&ot.viewport(R.copy(z)),D.length>0&&ar(D,U,B),st.length>0&&ar(st,U,B),dt.length>0&&ar(dt,U,B),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function tl(M,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new Dn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Qs:Un,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let st=f.state.transmissionRenderTarget[z.id],dt=z.viewport||R;st.setSize(dt.z,dt.w);let bt=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor(k),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),J&&Pt.render(B);let Et=v.toneMapping;v.toneMapping=$n;let Nt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),it===!0&&Q.setGlobalState(v.clippingPlanes,z),ar(M,B,z),E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st),j.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let wt=0,Jt=U.length;wt<Jt;wt++){let re=U[wt],ce=re.object,Ne=re.geometry,jt=re.material,At=re.group;if(jt.side===en&&ce.layers.test(z.layers)){let bn=jt.side;jt.side=Ie,jt.needsUpdate=!0,el(ce,B,z,Ne,jt,At),jt.side=bn,jt.needsUpdate=!0,Bt=!0}}Bt===!0&&(E.updateMultisampleRenderTarget(st),E.updateRenderTargetMipmap(st))}v.setRenderTarget(bt),v.setClearColor(k,Y),Nt!==void 0&&(z.viewport=Nt),v.toneMapping=Et}function ar(M,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let D=0,st=M.length;D<st;D++){let dt=M[D],bt=dt.object,Et=dt.geometry,Nt=z===null?dt.material:z,Bt=dt.group;bt.layers.test(B.layers)&&el(bt,U,B,Et,Nt,Bt)}}function el(M,U,B,z,D,st){M.onBeforeRender(v,U,B,z,D,st),M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),D.onBeforeRender(v,U,B,z,M,st),D.transparent===!0&&D.side===en&&D.forceSinglePass===!1?(D.side=Ie,D.needsUpdate=!0,v.renderBufferDirect(B,U,z,D,M,st),D.side=Jn,D.needsUpdate=!0,v.renderBufferDirect(B,U,z,D,M,st),D.side=en):v.renderBufferDirect(B,U,z,D,M,st),M.onAfterRender(v,U,B,z,D,st)}function cr(M,U,B){U.isScene!==!0&&(U=Zt);let z=mt.get(M),D=f.state.lights,st=f.state.shadowsArray,dt=D.state.version,bt=St.getParameters(M,D.state,st,U,B),Et=St.getProgramCacheKey(bt),Nt=z.programs;z.environment=M.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(M.isMeshStandardMaterial?F:x).get(M.envMap||z.environment),z.envMapRotation=z.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Nt===void 0&&(M.addEventListener("dispose",Ot),Nt=new Map,z.programs=Nt);let Bt=Nt.get(Et);if(Bt!==void 0){if(z.currentProgram===Bt&&z.lightsStateVersion===dt)return il(M,bt),Bt}else bt.uniforms=St.getUniforms(M),M.onBeforeCompile(bt,v),Bt=St.acquireProgram(bt,Et),Nt.set(Et,Bt),z.uniforms=bt.uniforms;let wt=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(wt.clippingPlanes=Q.uniform),il(M,bt),z.needsLights=uu(M),z.lightsStateVersion=dt,z.needsLights&&(wt.ambientLightColor.value=D.state.ambient,wt.lightProbe.value=D.state.probe,wt.directionalLights.value=D.state.directional,wt.directionalLightShadows.value=D.state.directionalShadow,wt.spotLights.value=D.state.spot,wt.spotLightShadows.value=D.state.spotShadow,wt.rectAreaLights.value=D.state.rectArea,wt.ltc_1.value=D.state.rectAreaLTC1,wt.ltc_2.value=D.state.rectAreaLTC2,wt.pointLights.value=D.state.point,wt.pointLightShadows.value=D.state.pointShadow,wt.hemisphereLights.value=D.state.hemi,wt.directionalShadowMap.value=D.state.directionalShadowMap,wt.directionalShadowMatrix.value=D.state.directionalShadowMatrix,wt.spotShadowMap.value=D.state.spotShadowMap,wt.spotLightMatrix.value=D.state.spotLightMatrix,wt.spotLightMap.value=D.state.spotLightMap,wt.pointShadowMap.value=D.state.pointShadowMap,wt.pointShadowMatrix.value=D.state.pointShadowMatrix),z.currentProgram=Bt,z.uniformsList=null,Bt}function nl(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=is.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function il(M,U){let B=mt.get(M);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function lu(M,U,B,z,D){U.isScene!==!0&&(U=Zt),E.resetTextureUnits();let st=U.fog,dt=z.isMeshStandardMaterial?U.environment:null,bt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:gs,Et=(z.isMeshStandardMaterial?F:x).get(z.envMap||dt),Nt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Bt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),wt=!!B.morphAttributes.position,Jt=!!B.morphAttributes.normal,re=!!B.morphAttributes.color,ce=$n;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ce=v.toneMapping);let Ne=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,jt=Ne!==void 0?Ne.length:0,At=mt.get(z),bn=f.state.lights;if(it===!0&&(Mt===!0||M!==y)){let Xe=M===y&&z.id===b;Q.setState(z,M,Xe)}let Qt=!1;z.version===At.__version?(At.needsLights&&At.lightsStateVersion!==bn.state.version||At.outputColorSpace!==bt||D.isBatchedMesh&&At.batching===!1||!D.isBatchedMesh&&At.batching===!0||D.isBatchedMesh&&At.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&At.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&At.instancing===!1||!D.isInstancedMesh&&At.instancing===!0||D.isSkinnedMesh&&At.skinning===!1||!D.isSkinnedMesh&&At.skinning===!0||D.isInstancedMesh&&At.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&At.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&At.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&At.instancingMorph===!1&&D.morphTexture!==null||At.envMap!==Et||z.fog===!0&&At.fog!==st||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==Q.numPlanes||At.numIntersection!==Q.numIntersection)||At.vertexAlphas!==Nt||At.vertexTangents!==Bt||At.morphTargets!==wt||At.morphNormals!==Jt||At.morphColors!==re||At.toneMapping!==ce||At.morphTargetsCount!==jt)&&(Qt=!0):(Qt=!0,At.__version=z.version);let Ke=At.currentProgram;Qt===!0&&(Ke=cr(z,U,D));let Fi=!1,Be=!1,ws=!1,le=Ke.getUniforms(),ln=At.uniforms;if(ot.useProgram(Ke.program)&&(Fi=!0,Be=!0,ws=!0),z.id!==b&&(b=z.id,Be=!0),Fi||y!==M){ot.buffers.depth.getReversed()?(rt.copy(M.projectionMatrix),td(rt),ed(rt),le.setValue(T,"projectionMatrix",rt)):le.setValue(T,"projectionMatrix",M.projectionMatrix),le.setValue(T,"viewMatrix",M.matrixWorldInverse);let kn=le.map.cameraPosition;kn!==void 0&&kn.setValue(T,Dt.setFromMatrixPosition(M.matrixWorld)),_t.logarithmicDepthBuffer&&le.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&le.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Be=!0,ws=!0)}if(D.isSkinnedMesh){le.setOptional(T,D,"bindMatrix"),le.setOptional(T,D,"bindMatrixInverse");let Xe=D.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),le.setValue(T,"boneTexture",Xe.boneTexture,E))}D.isBatchedMesh&&(le.setOptional(T,D,"batchingTexture"),le.setValue(T,"batchingTexture",D._matricesTexture,E),le.setOptional(T,D,"batchingIdTexture"),le.setValue(T,"batchingIdTexture",D._indirectTexture,E),le.setOptional(T,D,"batchingColorTexture"),D._colorsTexture!==null&&le.setValue(T,"batchingColorTexture",D._colorsTexture,E));let Ts=B.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&Ut.update(D,B,Ke),(Be||At.receiveShadow!==D.receiveShadow)&&(At.receiveShadow=D.receiveShadow,le.setValue(T,"receiveShadow",D.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(ln.envMap.value=Et,ln.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(ln.envMapIntensity.value=U.environmentIntensity),Be&&(le.setValue(T,"toneMappingExposure",v.toneMappingExposure),At.needsLights&&hu(ln,ws),st&&z.fog===!0&&lt.refreshFogUniforms(ln,st),lt.refreshMaterialUniforms(ln,z,G,tt,f.state.transmissionRenderTarget[M.id]),is.upload(T,nl(At),ln,E)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(is.upload(T,nl(At),ln,E),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&le.setValue(T,"center",D.center),le.setValue(T,"modelViewMatrix",D.modelViewMatrix),le.setValue(T,"normalMatrix",D.normalMatrix),le.setValue(T,"modelMatrix",D.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Xe=z.uniformsGroups;for(let kn=0,Vn=Xe.length;kn<Vn;kn++){let sl=Xe[kn];P.update(sl,Ke),P.bind(sl,Ke)}}return Ke}function hu(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function uu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,U,B){mt.get(M.texture).__webglTexture=U,mt.get(M.depthTexture).__webglTexture=B;let z=mt.get(M);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){let B=mt.get(M);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,B=0){L=M,A=U,I=B;let z=!0,D=null,st=!1,dt=!1;if(M){let Et=mt.get(M);if(Et.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(T.FRAMEBUFFER,null),z=!1;else if(Et.__webglFramebuffer===void 0)E.setupRenderTarget(M);else if(Et.__hasExternalTextures)E.rebindTextures(M,mt.get(M.texture).__webglTexture,mt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let wt=M.depthTexture;if(Et.__boundDepthTexture!==wt){if(wt!==null&&mt.has(wt)&&(M.width!==wt.image.width||M.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(M)}}let Nt=M.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);let Bt=mt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Bt[U])?D=Bt[U][B]:D=Bt[U],st=!0):M.samples>0&&E.useMultisampledRTT(M)===!1?D=mt.get(M).__webglMultisampledFramebuffer:Array.isArray(Bt)?D=Bt[B]:D=Bt,R.copy(M.viewport),H.copy(M.scissor),O=M.scissorTest}else R.copy(yt).multiplyScalar(G).floor(),H.copy(Ft).multiplyScalar(G).floor(),O=Kt;if(ot.bindFramebuffer(T.FRAMEBUFFER,D)&&z&&ot.drawBuffers(M,D),ot.viewport(R),ot.scissor(H),ot.setScissorTest(O),st){let Et=mt.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+U,Et.__webglTexture,B)}else if(dt){let Et=mt.get(M.texture),Nt=U||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Et.__webglTexture,B||0,Nt)}b=-1},this.readRenderTargetPixels=function(M,U,B,z,D,st,dt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=mt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){ot.bindFramebuffer(T.FRAMEBUFFER,bt);try{let Et=M.texture,Nt=Et.format,Bt=Et.type;if(!_t.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-z&&B>=0&&B<=M.height-D&&T.readPixels(U,B,z,D,Vt.convert(Nt),Vt.convert(Bt),st)}finally{let Et=L!==null?mt.get(L).__webglFramebuffer:null;ot.bindFramebuffer(T.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(M,U,B,z,D,st,dt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=mt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&dt!==void 0&&(bt=bt[dt]),bt){let Et=M.texture,Nt=Et.format,Bt=Et.type;if(!_t.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-z&&B>=0&&B<=M.height-D){ot.bindFramebuffer(T.FRAMEBUFFER,bt);let wt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,wt),T.bufferData(T.PIXEL_PACK_BUFFER,st.byteLength,T.STREAM_READ),T.readPixels(U,B,z,D,Vt.convert(Nt),Vt.convert(Bt),0);let Jt=L!==null?mt.get(L).__webglFramebuffer:null;ot.bindFramebuffer(T.FRAMEBUFFER,Jt);let re=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Qu(T,re,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,wt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,st),T.deleteBuffer(wt),T.deleteSync(re),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,B=0){M.isTexture!==!0&&(Ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);let z=Math.pow(2,-B),D=Math.floor(M.image.width*z),st=Math.floor(M.image.height*z),dt=U!==null?U.x:0,bt=U!==null?U.y:0;E.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,B,0,0,dt,bt,D,st),ot.unbindTexture()},this.copyTextureToTexture=function(M,U,B=null,z=null,D=0){M.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,M=arguments[1],U=arguments[2],D=arguments[3]||0,B=null);let st,dt,bt,Et,Nt,Bt,wt,Jt,re,ce=M.isCompressedTexture?M.mipmaps[D]:M.image;B!==null?(st=B.max.x-B.min.x,dt=B.max.y-B.min.y,bt=B.isBox3?B.max.z-B.min.z:1,Et=B.min.x,Nt=B.min.y,Bt=B.isBox3?B.min.z:0):(st=ce.width,dt=ce.height,bt=ce.depth||1,Et=0,Nt=0,Bt=0),z!==null?(wt=z.x,Jt=z.y,re=z.z):(wt=0,Jt=0,re=0);let Ne=Vt.convert(U.format),jt=Vt.convert(U.type),At;U.isData3DTexture?(E.setTexture3D(U,0),At=T.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),At=T.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),At=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,U.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,U.unpackAlignment);let bn=T.getParameter(T.UNPACK_ROW_LENGTH),Qt=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Ke=T.getParameter(T.UNPACK_SKIP_PIXELS),Fi=T.getParameter(T.UNPACK_SKIP_ROWS),Be=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ce.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ce.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Et),T.pixelStorei(T.UNPACK_SKIP_ROWS,Nt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Bt);let ws=M.isDataArrayTexture||M.isData3DTexture,le=U.isDataArrayTexture||U.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let ln=mt.get(M),Ts=mt.get(U),Xe=mt.get(ln.__renderTarget),kn=mt.get(Ts.__renderTarget);ot.bindFramebuffer(T.READ_FRAMEBUFFER,Xe.__webglFramebuffer),ot.bindFramebuffer(T.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Vn=0;Vn<bt;Vn++)ws&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mt.get(M).__webglTexture,D,Bt+Vn),M.isDepthTexture?(le&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mt.get(U).__webglTexture,D,re+Vn),T.blitFramebuffer(Et,Nt,st,dt,wt,Jt,st,dt,T.DEPTH_BUFFER_BIT,T.NEAREST)):le?T.copyTexSubImage3D(At,D,wt,Jt,re+Vn,Et,Nt,st,dt):T.copyTexSubImage2D(At,D,wt,Jt,re+Vn,Et,Nt,st,dt);ot.bindFramebuffer(T.READ_FRAMEBUFFER,null),ot.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else le?M.isDataTexture||M.isData3DTexture?T.texSubImage3D(At,D,wt,Jt,re,st,dt,bt,Ne,jt,ce.data):U.isCompressedArrayTexture?T.compressedTexSubImage3D(At,D,wt,Jt,re,st,dt,bt,Ne,ce.data):T.texSubImage3D(At,D,wt,Jt,re,st,dt,bt,Ne,jt,ce):M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,D,wt,Jt,st,dt,Ne,jt,ce.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,D,wt,Jt,ce.width,ce.height,Ne,ce.data):T.texSubImage2D(T.TEXTURE_2D,D,wt,Jt,st,dt,Ne,jt,ce);T.pixelStorei(T.UNPACK_ROW_LENGTH,bn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Qt),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ke),T.pixelStorei(T.UNPACK_SKIP_ROWS,Fi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Be),D===0&&U.generateMipmaps&&T.generateMipmap(At),ot.unbindTexture()},this.copyTextureToTexture3D=function(M,U,B=null,z=null,D=0){return M.isTexture!==!0&&(Ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,M=arguments[2],U=arguments[3],D=arguments[4]||0),Ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,B,z,D)},this.initRenderTarget=function(M){mt.get(M).__webglFramebuffer===void 0&&E.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?E.setTextureCube(M,0):M.isData3DTexture?E.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?E.setTexture2DArray(M,0):E.setTexture2D(M,0),ot.unbindTexture()},this.resetState=function(){A=0,I=0,L=null,ot.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var jr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new kt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fs=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var oc=class extends Ue{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ve,h=Ve,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qr=class extends He{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ki=new ie,rh=new ie,Ir=[],oh=new Nn,Jg=new ie,Ls=new $t,Us=new Ei,to=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),oh.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(oh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ei),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Us.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Us)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Us.copy(this.boundingSphere),Us.applyMatrix4(n),t.ray.intersectsSphere(Us)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),rh.multiplyMatrices(n,Ki),Ls.matrixWorld=rh,Ls.raycast(t,Ir);for(let o=0,a=Ir.length;o<a;o++){let c=Ir[o];c.instanceId=r,c.object=this,e.push(c)}Ir.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oc(new Float32Array(s*this.count),s,this.count,Dc,fn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var eo=class extends Ue{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ze=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new nt:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,s=[],r=[],o=[],a=new C,c=new ie;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(we(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(we(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xs=class extends Ze{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ac=class extends Xs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zc(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Pr=new C,Qo=new zc,ta=new zc,ea=new zc,cc=class extends Ze{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Pr.subVectors(s[0],s[1]).add(s[0]),l=Pr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Pr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Qo.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),ta.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),ea.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Qo.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ta.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),ea.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Qo.calc(c),ta.calc(c),ea.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ah(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Kg(i,t){let e=1-i;return e*e*t}function jg(i,t){return 2*(1-i)*i*t}function Qg(i,t){return i*i*t}function Bs(i,t,e,n){return Kg(i,t)+jg(i,e)+Qg(i,n)}function t0(i,t){let e=1-i;return e*e*e*t}function e0(i,t){let e=1-i;return 3*e*e*i*t}function n0(i,t){return 3*(1-i)*i*i*t}function i0(i,t){return i*i*i*t}function zs(i,t,e,n,s){return t0(i,t)+e0(i,e)+n0(i,n)+i0(i,s)}var no=class extends Ze{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lc=class extends Ze{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zs(t,s.x,r.x,o.x,a.x),zs(t,s.y,r.y,o.y,a.y),zs(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},io=class extends Ze{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends Ze{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Ze{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends Ze{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bs(t,s.x,r.x,o.x),Bs(t,s.y,r.y,o.y),Bs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ro=class extends Ze{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ah(a,c.x,l.x,h.x,u.x),ah(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:cc,CubicBezierCurve:no,CubicBezierCurve3:lc,EllipseCurve:Xs,LineCurve:io,LineCurve3:hc,QuadraticBezierCurve:so,QuadraticBezierCurve3:uc,SplineCurve:ro}),fc=class extends Ze{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new dc[s.type]().fromJSON(s))}return this}},Qn=class extends fc{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new io(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new so(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new no(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Xs(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ti=class i extends Ge{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new C,d=new nt,p=new C,g=new C,_=new C,m=0,f=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[w+1].x-t[w].x,f=t[w+1].y-t[w].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let w=0;w<=e;w++){let S=n+w*h*s,v=Math.sin(S),N=Math.cos(S);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*v,u.y=t[A].y,u.z=t[A].x*N,o.push(u.x,u.y,u.z),d.x=w/e,d.y=A/(t.length-1),a.push(d.x,d.y);let I=c[3*A+0]*v,L=c[3*A+1],b=c[3*A+0]*N;l.push(I,L,b)}}for(let w=0;w<e;w++)for(let S=0;S<t.length-1;S++){let v=S+w*t.length,N=v,A=v+t.length,I=v+t.length+1,L=v+1;r.push(N,A,L),r.push(I,L,A)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},qs=class i extends ti{constructor(t=1,e=1,n=4,s=8){let r=new Qn;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},oo=class i extends Ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new C,h=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ps=class i extends Ge{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,_=[],m=n/2,f=0;w(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(p,2));function w(){let v=new C,N=new C,A=0,I=(e-t)/n;for(let L=0;L<=r;L++){let b=[],y=L/r,R=y*(e-t)+t;for(let H=0;H<=s;H++){let O=H/s,k=O*c+a,Y=Math.sin(k),V=Math.cos(k);N.x=R*Y,N.y=-y*n+m,N.z=R*V,u.push(N.x,N.y,N.z),v.set(Y,I,V).normalize(),d.push(v.x,v.y,v.z),p.push(O,1-y),b.push(g++)}_.push(b)}for(let L=0;L<s;L++)for(let b=0;b<r;b++){let y=_[b][L],R=_[b+1][L],H=_[b+1][L+1],O=_[b][L+1];(t>0||b!==0)&&(h.push(y,R,O),A+=3),(e>0||b!==r-1)&&(h.push(R,H,O),A+=3)}l.addGroup(f,A,0),f+=A}function S(v){let N=g,A=new nt,I=new C,L=0,b=v===!0?t:e,y=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),g++;let R=g;for(let H=0;H<=s;H++){let k=H/s*c+a,Y=Math.cos(k),V=Math.sin(k);I.x=b*V,I.y=m*y,I.z=b*Y,u.push(I.x,I.y,I.z),d.push(0,y,0),A.x=Y*.5+.5,A.y=V*.5*y+.5,p.push(A.x,A.y),g++}for(let H=0;H<s;H++){let O=N+H,k=R+H;v===!0?h.push(k,k+1,O):h.push(k+1,k,O),L+=3}l.addGroup(f,L,v===!0?1:2),f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class extends Qn{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qn().fromJSON(s))}return this}},s0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zh(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,p;if(n&&(r=l0(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-a,h-c),p=p!==0?32767/p:0}return Zs(r,o,e,a,c,p,0),o}};function zh(i,t,e,n,s){let r,o;if(s===y0(i,t,e,n)>0)for(r=t;r<e;r+=n)o=ch(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=ch(r,i[r],i[r+1],o);return o&&_o(o,o.next)&&($s(o),o=o.next),o}function Ti(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_o(e,e.next)||pe(e.prev,e,e.next)===0)){if($s(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zs(i,t,e,n,s,r,o){if(!i)return;!o&&r&&p0(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?o0(i,n,s,r):r0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),$s(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=a0(Ti(i),t,e),Zs(i,t,e,n,s,r,2)):o===2&&c0(i,t,e,n,s,r):Zs(Ti(i),t,e,n,s,r,1);break}}}function r0(i){let t=i.prev,e=i,n=i.next;if(pe(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,p=a>c?a>l?a:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Qi(s,a,r,c,o,l,g.x,g.y)&&pe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function o0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(pe(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,p=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=a>c?a>l?a:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=pc(p,g,t,e,n),w=pc(_,m,t,e,n),S=i.prevZ,v=i.nextZ;for(;S&&S.z>=f&&v&&v.z<=w;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Qi(a,h,c,u,l,d,S.x,S.y)&&pe(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qi(a,h,c,u,l,d,v.x,v.y)&&pe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&Qi(a,h,c,u,l,d,S.x,S.y)&&pe(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=w;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Qi(a,h,c,u,l,d,v.x,v.y)&&pe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function a0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!_o(s,r)&&kh(s,n,n.next,r)&&Ys(s,r)&&Ys(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),$s(n),$s(n.next),n=i=r),n=n.next}while(n!==i);return Ti(n)}function c0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_0(o,a)){let c=Vh(o,a);o=Ti(o,o.next),c=Ti(c,c.next),Zs(o,t,e,n,s,r,0),Zs(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function l0(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=zh(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(g0(l));for(s.sort(h0),r=0;r<s.length;r++)e=u0(s[r],e);return e}function h0(i,t){return i.x-t.x}function u0(i,t){let e=d0(i,t);if(!e)return t;let n=Vh(e,i);return Ti(n,n.next),Ti(e,e.next)}function d0(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Qi(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Ys(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&f0(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function f0(i,t){return pe(i.prev,i,t.prev)<0&&pe(t.next,i,i.next)<0}function p0(i,t,e,n){let s=i;do s.z===0&&(s.z=pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,m0(s)}function m0(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function g0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qi(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function _0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!x0(i,t)&&(Ys(i,t)&&Ys(t,i)&&v0(i,t)&&(pe(i.prev,i,t.prev)||pe(i,t.prev,t))||_o(i,t)&&pe(i.prev,i,i.next)>0&&pe(t.prev,t,t.next)>0)}function pe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _o(i,t){return i.x===t.x&&i.y===t.y}function kh(i,t,e,n){let s=Ur(pe(i,t,e)),r=Ur(pe(i,t,n)),o=Ur(pe(e,n,i)),a=Ur(pe(e,n,t));return!!(s!==r&&o!==a||s===0&&Lr(i,e,t)||r===0&&Lr(i,n,t)||o===0&&Lr(e,i,n)||a===0&&Lr(e,t,n))}function Lr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ur(i){return i>0?1:i<0?-1:0}function x0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ys(i,t){return pe(i.prev,i,i.next)<0?pe(i,t,i.next)>=0&&pe(i,i.prev,t)>=0:pe(i,t,i.prev)<0||pe(i,i.next,t)<0}function v0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vh(i,t){let e=new mc(i.i,i.x,i.y),n=new mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ch(i,t,e,n){let s=new mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $s(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function y0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ks=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lh(t),hh(n,t);let o=t.length;e.forEach(lh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,hh(n,e[c]);let a=s0.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function lh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ai=class i extends Ge{constructor(t=new ei([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:M0,S,v=!1,N,A,I,L;f&&(S=f.getSpacedPoints(h),v=!0,d=!1,N=f.computeFrenetFrames(h,!1),A=new C,I=new C,L=new C),d||(m=0,p=0,g=0,_=0);let b=a.extractPoints(l),y=b.shape,R=b.holes;if(!ks.isClockWise(y)){y=y.reverse();for(let J=0,et=R.length;J<et;J++){let T=R[J];ks.isClockWise(T)&&(R[J]=T.reverse())}}let O=ks.triangulateShape(y,R),k=y;for(let J=0,et=R.length;J<et;J++){let T=R[J];y=y.concat(T)}function Y(J,et,T){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(et,T)}let V=y.length,tt=O.length;function G(J,et,T){let Tt,j,_t,ot=J.x-et.x,It=J.y-et.y,mt=T.x-J.x,E=T.y-J.y,x=ot*ot+It*It,F=ot*E-It*mt;if(Math.abs(F)>Number.EPSILON){let X=Math.sqrt(x),K=Math.sqrt(mt*mt+E*E),q=et.x-It/X,St=et.y+ot/X,lt=T.x-E/K,gt=T.y+mt/K,Wt=((lt-q)*E-(gt-St)*mt)/(ot*E-It*mt);Tt=q+ot*Wt-J.x,j=St+It*Wt-J.y;let Q=Tt*Tt+j*j;if(Q<=2)return new nt(Tt,j);_t=Math.sqrt(Q/2)}else{let X=!1;ot>Number.EPSILON?mt>Number.EPSILON&&(X=!0):ot<-Number.EPSILON?mt<-Number.EPSILON&&(X=!0):Math.sign(It)===Math.sign(E)&&(X=!0),X?(Tt=-It,j=ot,_t=Math.sqrt(x)):(Tt=ot,j=It,_t=Math.sqrt(x/2))}return new nt(Tt/_t,j/_t)}let at=[];for(let J=0,et=k.length,T=et-1,Tt=J+1;J<et;J++,T++,Tt++)T===et&&(T=0),Tt===et&&(Tt=0),at[J]=G(k[J],k[T],k[Tt]);let pt=[],yt,Ft=at.concat();for(let J=0,et=R.length;J<et;J++){let T=R[J];yt=[];for(let Tt=0,j=T.length,_t=j-1,ot=Tt+1;Tt<j;Tt++,_t++,ot++)_t===j&&(_t=0),ot===j&&(ot=0),yt[Tt]=G(T[Tt],T[_t],T[ot]);pt.push(yt),Ft=Ft.concat(yt)}for(let J=0;J<m;J++){let et=J/m,T=p*Math.cos(et*Math.PI/2),Tt=g*Math.sin(et*Math.PI/2)+_;for(let j=0,_t=k.length;j<_t;j++){let ot=Y(k[j],at[j],Tt);rt(ot.x,ot.y,-T)}for(let j=0,_t=R.length;j<_t;j++){let ot=R[j];yt=pt[j];for(let It=0,mt=ot.length;It<mt;It++){let E=Y(ot[It],yt[It],Tt);rt(E.x,E.y,-T)}}}let Kt=g+_;for(let J=0;J<V;J++){let et=d?Y(y[J],Ft[J],Kt):y[J];v?(I.copy(N.normals[0]).multiplyScalar(et.x),A.copy(N.binormals[0]).multiplyScalar(et.y),L.copy(S[0]).add(I).add(A),rt(L.x,L.y,L.z)):rt(et.x,et.y,0)}for(let J=1;J<=h;J++)for(let et=0;et<V;et++){let T=d?Y(y[et],Ft[et],Kt):y[et];v?(I.copy(N.normals[J]).multiplyScalar(T.x),A.copy(N.binormals[J]).multiplyScalar(T.y),L.copy(S[J]).add(I).add(A),rt(L.x,L.y,L.z)):rt(T.x,T.y,u/h*J)}for(let J=m-1;J>=0;J--){let et=J/m,T=p*Math.cos(et*Math.PI/2),Tt=g*Math.sin(et*Math.PI/2)+_;for(let j=0,_t=k.length;j<_t;j++){let ot=Y(k[j],at[j],Tt);rt(ot.x,ot.y,u+T)}for(let j=0,_t=R.length;j<_t;j++){let ot=R[j];yt=pt[j];for(let It=0,mt=ot.length;It<mt;It++){let E=Y(ot[It],yt[It],Tt);v?rt(E.x,E.y+S[h-1].y,S[h-1].x+T):rt(E.x,E.y,u+T)}}}Z(),it();function Z(){let J=s.length/3;if(d){let et=0,T=V*et;for(let Tt=0;Tt<tt;Tt++){let j=O[Tt];Ct(j[2]+T,j[1]+T,j[0]+T)}et=h+m*2,T=V*et;for(let Tt=0;Tt<tt;Tt++){let j=O[Tt];Ct(j[0]+T,j[1]+T,j[2]+T)}}else{for(let et=0;et<tt;et++){let T=O[et];Ct(T[2],T[1],T[0])}for(let et=0;et<tt;et++){let T=O[et];Ct(T[0]+V*h,T[1]+V*h,T[2]+V*h)}}n.addGroup(J,s.length/3-J,0)}function it(){let J=s.length/3,et=0;Mt(k,et),et+=k.length;for(let T=0,Tt=R.length;T<Tt;T++){let j=R[T];Mt(j,et),et+=j.length}n.addGroup(J,s.length/3-J,1)}function Mt(J,et){let T=J.length;for(;--T>=0;){let Tt=T,j=T-1;j<0&&(j=J.length-1);for(let _t=0,ot=h+m*2;_t<ot;_t++){let It=V*_t,mt=V*(_t+1),E=et+Tt+It,x=et+j+It,F=et+j+mt,X=et+Tt+mt;Dt(E,x,F,X)}}}function rt(J,et,T){c.push(J),c.push(et),c.push(T)}function Ct(J,et,T){Lt(J),Lt(et),Lt(T);let Tt=s.length/3,j=w.generateTopUV(n,s,Tt-3,Tt-2,Tt-1);Zt(j[0]),Zt(j[1]),Zt(j[2])}function Dt(J,et,T,Tt){Lt(J),Lt(et),Lt(Tt),Lt(et),Lt(T),Lt(Tt);let j=s.length/3,_t=w.generateSideWallUV(n,s,j-6,j-3,j-2,j-1);Zt(_t[0]),Zt(_t[1]),Zt(_t[3]),Zt(_t[1]),Zt(_t[2]),Zt(_t[3])}function Lt(J){s.push(c[J*3+0]),s.push(c[J*3+1]),s.push(c[J*3+2])}function Zt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return S0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dc[s.type]().fromJSON(s)),new i(n,t.options)}},M0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,c),new nt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-u),new nt(d,1-g),new nt(_,1-f)]:[new nt(a,1-c),new nt(h,1-u),new nt(p,1-g),new nt(m,1-f)]}};function S0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var We=class i extends Ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,d=new C,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){let w=[],S=f/n,v=0;f===0&&o===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let N=0;N<=e;N++){let A=N/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+S*a),u.y=t*Math.cos(o+S*a),u.z=t*Math.sin(s+A*r)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+v,1-S),w.push(l++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<e;w++){let S=h[f][w+1],v=h[f][w],N=h[f+1][w],A=h[f+1][w+1];(f!==0||o>0)&&p.push(S,v,A),(f!==n-1||c<Math.PI)&&p.push(v,N,A)}this.setIndex(p),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ri=class i extends Ge{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new C,u=new C,d=new C;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let _=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,w=(s+1)*p+g;o.push(_,m,w),o.push(m,f,w)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fn=class extends wi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Dr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function b0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ll,endingEnd:ll}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case hl:r=t,a=2*e-n;break;case ul:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case hl:o=t,c=2*n-e;break;case ul:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,f=-d*m+2*d*_-d*g,w=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*_+.5*g,v=p*m-p*_;for(let N=0;N!==a;++N)r[N]=f*o[h+N]+w*o[l+N]+S*o[c+N]+v*o[u+N];return r}},_c=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},xc=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&b0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Ha;var Ci=class extends rn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=kr;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends rn{};vc.prototype.ValueTypeName="color";var yc=class extends rn{};yc.prototype.ValueTypeName="number";var Mc=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)jn.slerpFlat(r,0,o,l-a,o,l,c);return r}},ao=class extends rn{InterpolantFactoryMethodLinear(t){return new Mc(this.times,this.values,this.getValueSize(),t)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends rn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=kr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Sc=class extends rn{};Sc.prototype.ValueTypeName="vector";var uh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},bc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},E0=new bc,Js=class{constructor(t){this.manager=t!==void 0?t:E0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Js.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ec=class extends Js{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=uh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=Hs("img");function c(){h(),uh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}};var co=class extends Js{constructor(t){super(t)}load(t,e,n,s){let r=new Ue,o=new Ec(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ks=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},lo=class extends Ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},na=new ie,dh=new C,fh=new C,ho=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),fh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fh),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ph=new ie,Ds=new C,ia=new C,wc=class extends ho{constructor(){super(new Te(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ds.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ds),ia.copy(n.position),ia.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ia),n.updateMatrixWorld(),s.makeTranslation(-Ds.x,-Ds.y,-Ds.z),ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ph)}},uo=class extends Ks{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Tc=class extends ho{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new Tc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var kc="\\[\\]\\.:\\/",w0=new RegExp("["+kc+"]","g"),Vc="[^"+kc+"]",T0="[^"+kc.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",Vc),R0=/(WCOD+)?/.source.replace("WCOD",T0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vc),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vc),P0=new RegExp("^"+A0+R0+C0+I0+"$"),L0=["material","materials","bones","map"],Ac=class{constructor(t,e,n){let s=n||he.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},he=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(w0,"")}static parseTrackName(t){let e=P0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};he.Composite=Ac;he.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};he.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};he.prototype.GetterByBindingType=[he.prototype._getValue_direct,he.prototype._getValue_array,he.prototype._getValue_arrayElement,he.prototype._getValue_toArray];he.prototype.SetterByBindingTypeAndVersioning=[[he.prototype._setValue_direct,he.prototype._setValue_direct_setNeedsUpdate,he.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[he.prototype._setValue_array,he.prototype._setValue_array_setNeedsUpdate,he.prototype._setValue_array_setMatrixWorldNeedsUpdate],[he.prototype._setValue_arrayElement,he.prototype._setValue_arrayElement_setNeedsUpdate,he.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[he.prototype._setValue_fromArray,he.prototype._setValue_fromArray_setNeedsUpdate,he.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q0=new Float32Array(1);var mh=new ie,fo=class{constructor(t,e,n=0,s=1/0){this.ray=new Wr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mh),this}intersectObject(t,e=!0,n=[]){return Rc(t,this,n,e),n.sort(gh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Rc(t[s],this,n,e);return n.sort(gh),n}};function gh(i,t){return i.distance-t.distance}function Rc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Rc(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var xo=class extends fs{constructor(){super();let t=new ye;t.deleteAttribute("uv");let e=new Fn({side:Ie}),n=new Fn,s=new uo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new $t(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new $t(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let c=new $t(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);let l=new $t(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let h=new $t(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new $t(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new $t(t,vs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new $t(t,vs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new $t(t,vs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let _=new $t(t,vs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new $t(t,vs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new $t(t,vs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function vs(i){let t=new hs;return t.color.setScalar(i),t}var tr=new C;function Ye(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;tr.copy(t),tr[n]=0,tr.normalize();let l=.5*o/(o+a),h=1-tr.angleTo(i)/c;return Math.sign(tr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var On=class extends ye{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new C,c=new C,l=new C(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new C,_=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[m+0]=l.x*Math.sign(a.x)+c.x*r,h[m+1]=l.y*Math.sign(a.y)+c.y*r,h[m+2]=l.z*Math.sign(a.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=Ye(g,c,"z","y",r,n),d[f+1]=1-Ye(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[f+0]=1-Ye(g,c,"z","y",r,n),d[f+1]=1-Ye(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[f+0]=1-Ye(g,c,"x","z",r,t),d[f+1]=Ye(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-Ye(g,c,"x","z",r,t),d[f+1]=1-Ye(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-Ye(g,c,"x","y",r,t),d[f+1]=1-Ye(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[f+0]=Ye(g,c,"x","y",r,t),d[f+1]=1-Ye(g,c,"y","x",r,e);break}}};var ys="https://github.com/toolmenj/",ue=[{id:"manxin",repo:ys+"manxin",demo:"demo/manxin/",color:"#1f6b4c",zh:{t:"\u6162\u4FE1",by:"\u5718\u968A\u4F5C\u54C1\u30FB\u7DB2\u9801 App",meta:["React","TypeScript","Node.js"],d:"\u6A21\u64EC\u5BEB\u4FE1\u3001\u5BC4\u4FE1\u3001\u6536\u4FE1\u7684\u7DB2\u9801 App\u3002\u5BEB\u932F\u4E0D\u80FD\u522A\uFF0C\u53EA\u80FD\u5283\u6389\uFF1B\u5BEB\u5B8C\u5230\u6AC3\u53F0\u6311\u4FE1\u5C01\u3001\u8CBC\u90F5\u7968\u3001\u84CB\u90F5\u6233\uFF0C\u518D\u6295\u9032\u90F5\u7B52\u3002\u6536\u4EF6\u4EBA\u6536\u5230\u901A\u77E5\u5F8C\uFF0C\u81EA\u5DF1\u6253\u958B\u4FE1\u5C01\u3002\u8A66\u73A9\u6642\u4FE1\u7D04 10 \u79D2\u5C31\u9001\u9054\u3002"},en:{t:"Slow Mail",by:"Team project \xB7 Web app",meta:["React","TypeScript","Node.js"],d:"A web app for writing, posting and receiving letters. You can\u2019t delete a mistake, only cross it out. At the counter you pick an envelope, stamp it, postmark it and drop it in the postbox. The recipient gets a notice and opens it themselves. In the demo, letters arrive in about 10 seconds."},img:"manxin-home.jpg",pins:[{at:[0,.86,.36],img:"manxin-post.jpg",zh:["\u6295\u4FE1\u53E3","\u5728\u6AC3\u53F0\u6311\u4FE1\u5C01\u548C\u90F5\u7968\uFF0C\u84CB\u4E0A\u90F5\u6233\uFF0C\u518D\u628A\u4FE1\u62D6\u9032\u90F5\u7B52\u7684\u6295\u4FE1\u53E3\u3002\u756B\u9762\u7531\u7D44\u54E1\u624B\u7E6A\u3002"],en:["Letter slot","Pick an envelope and a stamp, postmark it, then drag the letter into the slot. The artwork is hand-drawn by a teammate."]},{at:[.5,.3,.44],img:"manxin-desk.jpg",zh:["\u4FE1","\u6C92\u6709\u5FA9\u539F\u3001\u6C92\u6709\u6A61\u76AE\u64E6\uFF0C\u4E5F\u4E0D\u80FD\u8907\u88FD\u8CBC\u4E0A\u3002\u5283\u6389\u7684\u75D5\u8DE1\u6703\u7559\u5728\u7D19\u4E0A\uFF0C\u771F\u7684\u4E0D\u884C\u5C31\u8B04\u4E00\u5F35\u65B0\u7684\u3002"],en:["The letter","No undo, no eraser, no paste. Crossed-out words stay on the page. If it\u2019s beyond saving, you copy it out again."]}]},{id:"wood",repo:ys+"Wood-Identificaiton",color:"#8a4f2a",zh:{t:"\u6A1F\u79D1\u6728\u6750\u8FA8\u8B58",by:"\u7814\u7A76\u30FB\u8207\u6797\u696D\u8A66\u9A57\u6240\u5408\u4F5C",meta:["Vision Transformer","PyTorch","ACPA 2025"],d:"\u7528\u5E73\u677F\u6383\u63CF\u5668\u6383\u63CF\u6728\u6750\u5207\u9762\uFF0C\u518D\u7531 Vision Transformer \u5206\u8FA8 10 \u7A2E\u6A1F\u79D1\u6728\u6750\uFF0C\u5354\u52A9\u8FFD\u67E5\u76DC\u4F10\u8207\u9A57\u8B49\u6728\u6750\u8CBF\u6613\u3002\u6700\u4F73\u6A21\u578B\u7684\u6E2C\u8A66\u6E96\u78BA\u7387\u662F 97.17%\u3002"},en:{t:"Timber Identification",by:"Research \xB7 with the Taiwan Forestry Research Institute",meta:["Vision Transformer","PyTorch","ACPA 2025"],d:"A flatbed scanner captures the cut face of the wood, and a Vision Transformer tells ten Lauraceae species apart, to help trace illegal logging and verify trade. The best model reaches 97.17% test accuracy."},img:"wood-species.jpg",pins:[{at:[.42,.66,.4],img:"wood-scan.jpg",zh:["\u653E\u5927\u93E1\u88E1","\u9019\u662F 1200 DPI \u7684\u771F\u5BE6\u6383\u63CF\u5F71\u50CF\u3002\u5713\u5B54\u662F\u5C0E\u7BA1\uFF0C\u76F4\u7DDA\u662F\u6728\u8CEA\u7DDA\uFF0C\u6A21\u578B\u9760\u9019\u4E9B\u7D0B\u7406\u5206\u8FA8\u6A39\u7A2E\u3002"],en:["Under the lens","A real 1200 DPI scan. The round holes are vessels and the lines are rays: the texture the model reads to name a species."]},{at:[-.3,1.15,.2],img:"wood-matrix.jpg",zh:["\u5BB9\u6613\u8A8D\u932F\u7684\u6A39\u7A2E","\u932F\u8AA4\u96C6\u4E2D\u5728\u5927\u8449\u6960\u3001\u9999\u6960\u548C\u9999\u6842\u3002\u6DF7\u6DC6\u77E9\u9663\u88E1\u6700\u5927\u7684\u4E00\u683C\u932F\u8AA4\uFF0C\u662F 43 \u5F35\u9999\u6842\u88AB\u8A8D\u6210\u5927\u8449\u6960\u3002"],en:["Where it slips","Errors cluster in three look-alike species. The largest single confusion is 43 scans of Cinnamomum randaiense read as Machilus kusanoi."]}]},{id:"esun",repo:ys+"esun-agent",demo:"demo/esun/",report:!0,color:"#2f6f7a",zh:{t:"AI \u57FA\u91D1\u7D93\u7406\u4EBA",by:"2026 \u7389\u5C71 AI CUP \u53C3\u8CFD\u5C08\u6848",meta:["LLM Agent","LightGBM","Python"],d:"\u6BCF\u5929\u81EA\u52D5\u7522\u51FA ETF \u6295\u8CC7\u8A08\u756B\u7684 Agent\u3002\u6A5F\u5668\u5B78\u7FD2\u5148\u66FF\u9AD8\u6CE2\u52D5\u80A1\u7968\u6392\u5E8F\uFF0C\u8A9E\u8A00\u6A21\u578B\u8B80\u91CD\u5927\u8A0A\u606F\u5F8C\u53EF\u4EE5\u5426\u6C7A\u6216\u964D\u6B0A\uFF0C\u6700\u5F8C\u7531\u898F\u5247\u6AA2\u67E5\u5668\u628A\u95DC\u3002"},en:{t:"AI Fund Manager",by:"Entry for the 2026 E.SUN AI Cup",meta:["LLM agent","LightGBM","Python"],d:"An agent that writes an ETF investment plan every trading day. Machine learning ranks high-volatility stocks, a language model reads company filings and may veto or cut a position, and a rule checker has the final say."},img:"esun-backtest.jpg",pins:[{at:[0,.98,.26],img:"esun-backtest.jpg",zh:["Agent","\u8A9E\u8A00\u6A21\u578B\u7684\u6BCF\u4E00\u6B21\u5426\u6C7A\u6216\u964D\u6B0A\uFF0C\u90FD\u5FC5\u9808\u9644\u4E0A\u539F\u59CB\u8B49\u64DA\u3002\u6C92\u6709\u8B49\u64DA\uFF0C\u7A0B\u5F0F\u6703\u76F4\u63A5\u62CB\u932F\u3002"],en:["The agent","Every veto or cut by the language model must cite its original source. Without evidence, the program raises an error."]},{at:[.62,.74,.4],img:"esun-backtest.jpg",zh:["22 \u6839\u67F1\u5B50","\u4EE3\u8868\u6295\u8CC7\u7D44\u5408\u88E1\u7684 22 \u6A94\u80A1\u7968\u3002\u56DE\u6E2C\u7684\u5168\u671F\u5831\u916C\u9AD8\u65BC\u7B49\u6B0A\u57FA\u6E96\uFF0C\u4F46 2026 \u5E74 5 \u6708\u5E95\u5230 10 \u6708\u662F \u22126.7%\uFF0C\u843D\u5F8C\u57FA\u6E96\u7684 +11.8%\u3002"],en:["22 columns","One for each stock held. The full backtest beat the equal-weight baseline, but from late May to October 2026 it returned \u22126.7% against the baseline\u2019s +11.8%."]},{at:[-.7,.16,.6],img:"esun-backtest.jpg",zh:["\u5916\u5708","\u898F\u5247\u6AA2\u67E5\u5668\u3002\u6A21\u64EC 24 \u500B\u4EA4\u6613\u65E5\uFF0C\u6BCF\u5929\u7684\u8A08\u756B\u90FD\u80FD\u63D0\u4EA4\uFF0C\u6C92\u6709\u4EFB\u4F55\u4E00\u4EFD\u88AB\u62D2\u6536\u3002"],en:["Outer ring","The rule checker. Across 24 simulated trading days, every plan was ready to submit and none was rejected."]}]},{id:"mev",repo:ys+"MEV-Sharing-Analysis-from-the-Perspective-of-the-Ultimatum-Game",color:"#34508f",zh:{t:"\u5340\u584A\u600E\u9EBC\u5206",by:"\u5340\u584A\u93C8\u5C0E\u8AD6\u30FB\u56DB\u4EBA\u5C0F\u7D44\u5C08\u984C",meta:["\u8CFD\u5C40\u7406\u8AD6","Ethereum","92,587 \u500B\u5340\u584A"],d:"\u628A\u4EE5\u592A\u574A\u4E0A Builder \u4ED8\u9322\u7D66 Proposer \u7684\u904E\u7A0B\uFF0C\u770B\u6210\u591A\u4EBA\u7AF6\u722D\u7684\u6700\u5F8C\u901A\u7252\u8CFD\u5C40\uFF1A\u5148\u63A8\u5C0E\u7406\u8AD6\u4E0A\u8A72\u600E\u9EBC\u5206\uFF0C\u518D\u7528 14 \u5929\u7684\u516C\u958B\u51FA\u50F9\u8CC7\u6599\u6AA2\u9A57\u3002"},en:{t:"Splitting the Block",by:"Blockchain course \xB7 Team of four",meta:["Game theory","Ethereum","92,587 blocks"],d:"On Ethereum, builders pay proposers to have their block chosen. We model this as an ultimatum game with many competing bidders, derive the split theory predicts, then test it on 14 days of public bids."},img:"mev-share.jpg",pins:[{at:[-.62,.62,.24],img:"mev-share.jpg",zh:["\u8F03\u91CD\u7684\u4E00\u908A","Proposer \u62FF\u5230\u5340\u584A\u50F9\u503C\u7684 64%\uFF08\u4E2D\u4F4D\u6578\uFF09\uFF0C\u9AD8\u65BC\u6700\u5F8C\u901A\u7252\u5BE6\u9A57\u88E1\u5E38\u898B\u7684\u56DB\u5230\u4E94\u6210\u3002"],en:["The heavier side","The median proposer receives 64% of the block\u2019s value, more than the 40\u201350% usually offered in ultimatum experiments."]},{at:[.62,.78,.24],img:"mev-builders.jpg",zh:["\u8F03\u8F15\u7684\u4E00\u908A","\u5269\u4E0B\u7684\u7531 Builder \u7559\u8457\u3002\u6700\u5927\u7684\u4E00\u5BB6 Builder \u5E02\u5360 53%\uFF0C\u7559\u4E0B\u7684\u6BD4\u4F8B\u4E5F\u6700\u9AD8\u3002"],en:["The lighter side","Builders keep the rest. The largest builder wins 53% of blocks and also keeps the largest share."]},{at:[0,1.32,.1],img:"mev-rival.jpg",zh:["\u652F\u9EDE","\u6C7A\u5B9A\u50F9\u683C\u7684\u662F\u7B2C\u4E8C\u540D\uFF1A\u5F97\u6A19\u50F9\u8207\u5C0D\u624B\u6700\u9AD8\u51FA\u50F9\u7684\u6BD4\u503C\uFF0C\u4E2D\u4F4D\u6578\u662F 0.9997\u3002"],en:["The pivot","The runner-up sets the price. The median ratio of the winning bid to the best rival bid is 0.9997."]}]},{id:"n2v",repo:ys+"n2v-denoising",color:"#6a5a86",zh:{t:"\u5F9E\u96DC\u8A0A\u88E1\u8A8D\u51FA\u4E00\u96BB\u96DE",by:"\u8AB2\u7A0B\u5C08\u984C\u30FB\u81EA\u76E3\u7763\u5F71\u50CF\u53BB\u566A",meta:["Noise2Void","TensorFlow","U-Net"],d:"\u7528 Noise2Void \u53BB\u9664\u5F71\u50CF\u96DC\u8A0A\uFF0C\u8A13\u7DF4\u6642\u4E0D\u9700\u8981\u4E7E\u6DE8\u7684\u5C0D\u7167\u5716\u3002\u6E2C\u8A66\u5F71\u50CF\u4F86\u81EA\u96DE\u820D\uFF0C\u6240\u4EE5\u9019\u4EF6\u5C55\u54C1\u662F\u4E00\u96BB\u5F9E\u96DC\u8A0A\u88E1\u6D6E\u73FE\u7684\u96DE\u3002"},en:{t:"A Hen Out of the Noise",by:"Course project \xB7 Self-supervised denoising",meta:["Noise2Void","TensorFlow","U-Net"],d:"Image denoising with Noise2Void, which trains without any clean reference images. The test pictures come from a poultry house, so this piece is a hen emerging from noise."},img:"n2v-pair.jpg",cap:{zh:"\u5DE6\uFF1A\u539F\u5716\u3000\u53F3\uFF1A\u53BB\u566A\u5F8C",en:"Left: original. Right: denoised."},pins:[{at:[-.55,.95,.2],img:"n2v-pair.jpg",zh:["\u96DC\u8A0A\u7AEF","\u65B9\u6CD5\u7684\u524D\u63D0\u662F\uFF1A\u76F8\u9130\u50CF\u7D20\u5F7C\u6B64\u76F8\u95DC\uFF0C\u96DC\u8A0A\u5247\u5404\u81EA\u7368\u7ACB\u3002\u6240\u4EE5\u770B\u5468\u570D\uFF0C\u5C31\u80FD\u731C\u51FA\u9019\u4E00\u683C\u539F\u672C\u7684\u6A23\u5B50\u3002"],en:["The noisy end","The method assumes neighbouring pixels are related while noise is independent, so the surroundings can predict what a pixel should be."]},{at:[.2,.62,.36],img:"n2v-pair.jpg",zh:["\u9ED1\u8272\u90A3\u4E00\u683C","\u8A13\u7DF4\u6642\u628A\u90E8\u5206\u50CF\u7D20\u906E\u4F4F\uFF0C\u8981\u6A21\u578B\u5F9E\u65C1\u908A\u731C\u56DE\u4F86\u3002\u770B\u4E0D\u5230\u7B54\u6848\uFF0C\u5C31\u6C92\u8FA6\u6CD5\u76F4\u63A5\u7167\u6284\u96DC\u8A0A\u3002"],en:["The black cell","During training some pixels are hidden and the model must guess them from their neighbours. It can\u2019t copy noise it can\u2019t see."]}]},{id:"choir",repo:ys+"minion-choir",demo:"demo/choir/",color:"#c08a1e",ui:"#8a5f0c",zh:{t:"3D \u5408\u5531\u5718",by:"\u500B\u4EBA\u4F5C\u54C1\u30FB\u4E92\u52D5\u7DB2\u9801",meta:["three.js","Web Audio","\u7D14\u524D\u7AEF"],d:"\u4E5D\u500B\u89D2\u8272\u7AD9\u5728\u821E\u53F0\u4E0A\uFF0C\u9EDE\u8AB0\uFF0C\u8AB0\u5C31\u63A5\u8457\u5531\u4E0B\u4E00\u53E5\uFF0C\u4E5F\u80FD\u6574\u5718\u5408\u5531\u4E00\u6574\u9996\u3002\u539F\u4F5C\u7684\u89D2\u8272\u6A21\u578B\u6709\u7248\u6B0A\uFF0C\u9019\u88E1\u7684\u6728\u5076\u662F\u53E6\u5916\u505A\u7684\u3002\u9EDE\u9EDE\u770B\uFF0C\u4ED6\u5011\u6703\u51FA\u8072\u3002"},en:{t:"3D Choir",by:"Personal project \xB7 Interactive page",meta:["three.js","Web Audio","Front end only"],d:"Nine characters on a stage. Click one and it sings the next line, or let the whole choir perform a song. The original models are copyrighted, so these wooden singers were made for this hall. Click them, they make sound."},img:"choir-score.jpg",pins:[{at:[.72,.2,.5],img:"choir-score.jpg",zh:["\u6A02\u8B5C","\u6B4C\u7528\u7C21\u8B5C\u8F38\u5165\uFF0C\u53EF\u4EE5\u63DB\u8ABF\u3001\u6539\u901F\u5EA6\uFF0C\u4E5F\u80FD\u8CBC\u4E0A\u81EA\u5DF1\u7684\u6B4C\u3002\u5531\u5B8C\u9084\u80FD\u9304\u6210\u5F71\u7247\u4E0B\u8F09\u3002"],en:["The score","Songs are typed in numbered notation. You can change key and tempo, paste your own, and record the performance as a video."]},{at:[-.64,.86,0],img:"choir-score.jpg",zh:["\u4E5D\u7A2E\u8072\u97F3","\u6BCF\u500B\u89D2\u8272\u5404\u7528\u4E00\u500B\u4E0D\u540C\u7684\u5E95\u8072\u3002\u6BCF\u500B\u53D6\u6A23\u90FD\u91CF\u904E\u97F3\u9AD8\u548C\u5E73\u7A69\u5EA6\uFF0C\u4E0D\u5408\u683C\u7684\u4E0D\u6536\u3002"],en:["Nine voices","Each character has its own base voice. Every sample is checked for pitch and steadiness, and rejected if it fails."]}]}],Pi={zh:{title:"\u9127\u6770\u4FEE Jay Teng",name:"\u9127\u6770\u4FEE",sub:"Jay Teng",intro:"\u81FA\u5927\u751F\u6A5F\u6240\u78A9\u58EB\u751F\uFF0C\u7814\u7A76\u6A5F\u5668\u5B78\u7FD2\u8207\u96FB\u8166\u8996\u89BA\uFF0C\u4E3B\u984C\u662F\u4F5C\u7269\u5F71\u50CF\u8FA8\u8B58\u3002\u9019\u88E1\u5C55\u51FA\u6211\u516C\u958B\u7684\u516D\u4EF6\u4F5C\u54C1\u3002",enter:"\u958B\u59CB\u53C3\u89C0",works:"\u4F5C\u54C1",papers:"\u8AD6\u6587",about:"\u95DC\u65BC\u6211",contact:"\u806F\u7D61",home:"\u56DE\u5230\u5165\u53E3",next:"\u4E0B\u4E00\u4EF6",back:"\u56DE\u5230\u5165\u53E3",code:"\u770B\u539F\u59CB\u78BC",play:"\u76F4\u63A5\u8A66\u73A9",read:"\u770B\u4E92\u52D5\u5831\u544A",close:"\u95DC\u9589",prev:"\u4E0A\u4E00\u4EF6",hide:"\u6536\u8D77\u8AAA\u660E",show:"\u5C55\u958B\u8AAA\u660E",hint:"\u62D6\u66F3\u53EF\u4EE5\u8F49\u52D5\u5C55\u54C1\uFF0C\u767D\u9EDE\u6709\u8AAA\u660E",zoom:"\u653E\u5927\u5716\u7247",lang:"EN",langLabel:"Switch to English",turn:"\u8F49\u52D5\u5C55\u54C1",nogl:"\u9019\u500B\u700F\u89BD\u5668\u7121\u6CD5\u986F\u793A 3D \u5C55\u5EF3\uFF0C\u4EE5\u4E0B\u662F\u4F5C\u54C1\u5217\u8868\u3002"},en:{title:"Jay Teng",name:"Jay Teng",sub:"\u9127\u6770\u4FEE Chieh-Hsiu Teng",intro:"Master\u2019s student in Biomechatronics Engineering at National Taiwan University, working on machine learning and computer vision for crop images. Six of my public projects are on show here.",enter:"Start the tour",works:"Works",papers:"Papers",about:"About",contact:"Contact",home:"Back to entrance",next:"Next piece",back:"Back to entrance",code:"View source",play:"Try it live",read:"Open the report",close:"Close",prev:"Previous piece",hide:"Hide notes",show:"Show notes",hint:"Drag to turn the piece. White dots open notes.",zoom:"Enlarge image",lang:"\u4E2D\u6587",langLabel:"\u5207\u63DB\u6210\u4E2D\u6587",turn:"Turn the piece",nogl:"This browser can\u2019t show the 3D hall, so here is the list of works."}};var Ms=(i,t)=>new Fn({color:i,roughness:t});function ni(i,t,e,n=[0,0,0],s=[0,0,0]){let r=new $t(t,e);return r.position.set(...n),r.rotation.set(...s),r.castShadow=r.receiveShadow=!0,i.add(r),r}var U0=["#c4473a","#2f6f7a","#e2a32f","#5b7f4a","#7a5a96","#d9784a","#34508f","#b9507a","#3f8f7c"],D0=["#f0d2b0","#d9a878","#b57d52","#f3dcc2"],N0=["#2a1c16","#6b3f22","#c98a3a","#3b3b44"],Hh;function Gh(i){let t=new me;Hh||=new ti([[0,0],[.13,0],[.135,.02],[.115,.14],[.075,.27],[.045,.31],[0,.32]].map(r=>new nt(...r)),40),ni(t,Hh,Ms(U0[i],.42)),ni(t,new Ri(.062,.018,12,32),Ms("#f6efe0",.6),[0,.285,0],[Math.PI/2,0,0]),ni(t,new We(.115,40,28),Ms(D0[i%4],.5),[0,.4,0]);let e=Ms(N0[(i*3+1)%4],.7);if(ni(t,new We(.121,40,20,0,6.2832,0,i%3===1?1.25:1.45),e,[0,.405,-.008],[-.38,0,0]),i%3===0&&ni(t,new We(.05,24,16),e,[0,.545,-.03]),i%3===2)for(let r of[-1,1])ni(t,new We(.045,24,16),e,[r*.12,.42,-.03]);let n=Ms("#221814",.4);for(let r of[-1,1])ni(t,new We(.0125,14,10),n,[r*.042,.415,.106]);let s=ni(t,new We(.03,24,16),Ms("#6b1f1c",.6),[0,.36,.1]);return s.scale.set(.8,.55,.4),s.name="mouth",t}var Wh="data:image/jpeg;base64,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";var Gc=(i,t,e)=>new C(i,t,e),Gt=(i,t=.6,e=0,n={})=>new Fn({color:i,roughness:t,metalness:e,...n});function Rt(i,t,e,n=[0,0,0],s=[0,0,0]){let r=new $t(t,e);return r.position.set(...n),r.rotation.set(...s),r.castShadow=r.receiveShadow=!0,i.add(r),r}var gn=(i,t,e,n=.02)=>new On(i,t,e,3,n),De=(i,t,e,n=48)=>new ps(i,t,e,n);function Ss(i){return()=>{i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function si(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new eo(n);return s.colorSpace=Le,s.anisotropy=8,s}var ii=()=>Gt("#b98d45",.28,.9);function O0(){let i=new me,t=Gt("#17704c",.34,.1),e=Gt("#0a2a1e",.5),n=new ei;n.moveTo(-.38,0),n.lineTo(-.38,.86),n.absarc(0,.86,.38,Math.PI,0,!0),n.lineTo(.38,0),n.closePath();let s=new Ai(n,{depth:.5,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:5,curveSegments:40});Rt(i,s,t,[-.12,.14,-.3]),Rt(i,gn(.7,.14,.46),e,[-.12,.07,-.05]),Rt(i,gn(.5,.07,.03,.012),Gt("#04100b",.9),[-.12,.98,.232]),Rt(i,gn(.58,.035,.12,.015),t,[-.12,1.045,.27],[.25,0,0]);let r=si(512,200,(h,u,d)=>{h.fillStyle="#f7f3e6",h.fillRect(0,0,u,d),h.fillStyle="#17704c",h.font='600 132px "Noto Serif TC","PMingLiU",serif',h.textAlign="center",h.textBaseline="middle",h.fillText("\u6162\u3000\u4FE1",u/2,d/2+6)});Rt(i,new sn(.5,.195),Gt("#fff",.6,0,{map:r}),[-.12,.72,.233]),Rt(i,gn(.54,.36,.02,.01),Gt("#1b7d56",.36,.1),[-.12,.36,.232]),Rt(i,De(.025,.025,.03,20),ii(),[.08,.37,.246],[Math.PI/2,0,0]);let o=h=>si(768,480,(u,d,p)=>{u.fillStyle="#fbf6ea",u.fillRect(0,0,d,p);for(let g=-1,_=0;g*44<d+p;g++,_++){u.fillStyle=["#c23a34","#fbf6ea","#2b4f8f","#fbf6ea"][_%4];for(let m of[0,p-26])u.beginPath(),u.moveTo(g*44,m+26),u.lineTo(g*44+16,m),u.lineTo(g*44+60,m),u.lineTo(g*44+44,m+26),u.fill()}if(h){u.strokeStyle="#d8cdb5",u.lineWidth=5,u.beginPath(),u.moveTo(0,26),u.lineTo(d/2,p*.6),u.lineTo(d,26),u.stroke();return}u.fillStyle="#c23a34",u.fillRect(d-150,58,100,122),u.fillStyle="#f6e7c4",u.beginPath(),u.arc(d-100,119,32,0,7),u.fill(),u.strokeStyle="#3a4a66",u.lineWidth=5,u.beginPath(),u.arc(d-185,150,52,0,7),u.stroke(),u.beginPath(),u.arc(d-185,150,38,0,7),u.stroke(),u.strokeStyle="#6a6255",u.lineWidth=6;for(let g=0;g<3;g++)u.beginPath(),u.moveTo(250,270+g*50),u.lineTo(560-g*60,270+g*50),u.stroke()}),a=Gt("#f4ecd9",.85),c=(h,u)=>{let d=new $t(new ye(.52,.33,.014),[a,a,a,a,Gt("#fff",.85,0,{map:o()}),Gt("#fff",.85,0,{map:o(!0)})]);return d.castShadow=d.receiveShadow=!0,d.position.set(...h),d.rotation.set(...u),i.add(d),d};return c([-.12,.99,.32],[-1.25,0,.03]),c([.46,.17,.36],[-.2,-.28,.02]),c([.5,.165,.1],[-.12,-.7,0]).scale.setScalar(.95),Rt(i,gn(.5,.02,.32,.008),Gt("#d8c39a",.9),[.44,.012,.36],[0,-.35,0]),i}function vo(){let i=new me,t=.66,e=g=>1+.035*Math.sin(g*3+1)+.022*Math.sin(g*5+2.2)+.008*Math.sin(g*23)+.006*Math.sin(g*41+1),n=Ss(7),s=si(1024,1024,(g,_)=>{let m=_/2,f=g.createRadialGradient(m+30,m-20,10,m,m,m);f.addColorStop(0,"#8d4f2a"),f.addColorStop(.5,"#a9683a"),f.addColorStop(.66,"#c98f58"),f.addColorStop(.95,"#dfb47e"),f.addColorStop(1,"#8a5a34"),g.fillStyle=f,g.fillRect(0,0,_,_);for(let w=9;w<m;w+=6+n()*11){g.strokeStyle=`rgba(70,32,12,${.18+n()*.34})`,g.lineWidth=1+n()*2.6,g.beginPath();for(let S=0;S<=120;S++){let v=S/120*6.2832,N=1-w/m,A=w+Math.sin(v*3+w*.01)*5+Math.sin(v*9+w*.05)*1.6;g.lineTo(m+30*N+Math.cos(v)*A,m-20*N+Math.sin(v)*A)}g.stroke()}for(let w=0;w<9e3;w++){let S=n()*6.28,v=Math.sqrt(n())*m;g.fillStyle=`rgba(50,22,8,${n()*.4})`,g.fillRect(m+Math.cos(S)*v,m+Math.sin(S)*v,2,2)}g.strokeStyle="rgba(40,18,8,.75)";for(let[w,S]of[[.6,.62],[2.5,.35],[4.3,.48]]){g.lineWidth=5,g.beginPath(),g.moveTo(m+30,m-20);for(let v=1;v<14;v++){let N=S*m*v/14;g.lineTo(m+30+Math.cos(w)*N+n()*7,m-20+Math.sin(w)*N+n()*7),g.lineWidth=5}g.stroke()}}),r=si(1024,256,(g,_,m)=>{g.fillStyle="#5a4433",g.fillRect(0,0,_,m);for(let f=0;f<1500;f++)g.fillStyle=n()<.5?`rgba(28,18,12,${n()*.55})`:`rgba(150,122,96,${n()*.35})`,g.fillRect(n()*_,n()*m-60,1+n()*3.5,60+n()*200)}),o=new ps(t,t,.36,220,1),a=o.attributes.position;for(let g=0;g<a.count;g++){let _=a.getX(g),m=a.getZ(g);if(Math.hypot(_,m)>.01){let f=e(Math.atan2(m,_));a.setX(g,_*f),a.setZ(g,m*f)}}o.computeVertexNormals();let c=Gt("#d9b697",.75,0,{map:s}),l=new $t(o,[Gt("#fff",.95,0,{map:r,bumpMap:r,bumpScale:4}),c,c]);l.rotation.x=Math.PI/2,l.castShadow=l.receiveShadow=!0;let h=new me;h.add(l),h.position.set(-.12,.72,-.12),h.rotation.set(-.06,.12,0),i.add(h),Rt(i,gn(.9,.08,.5,.02),Gt("#3a2a20",.6),[-.12,.04,-.12]);let u=new co().load(Wh,()=>vo.ready&&vo.ready());u.colorSpace=Le,u.anisotropy=8;let d=new me,p=Gt("#fff",.16,0,{map:u,side:en});return Rt(d,new oo(.27,64),p),Rt(d,new Ri(.28,.026,20,80),ii()),Rt(d,De(.02,.02,.1,20),ii(),[0,-.34,0]),Rt(d,De(.034,.028,.34,24),Gt("#2a1a12",.35),[0,-.53,0]),d.position.set(.38,.62,.36),d.rotation.set(-.08,.1,.32),i.add(d),Rt(i,De(.12,.13,.05),ii(),[.6,.025,.4]),i}function B0(){let i=new me,t=22,e=Gt("#1f5a66",.35,.15),n=Gt("#8fc0c0",.4,.05),s=Ss(3);for(let l=0;l<t;l++){let h=.75-l/t*Math.PI*2,u=.16+.62*Math.pow(1-l/(t-1),1.1)+s()*.07;Rt(i,gn(.13,u,.13,.018),l<10?e:n,[Math.cos(h)*.62,u/2+.03,Math.sin(h)*.62],[0,-h,0])}Rt(i,De(.76,.78,.035,96),Gt("#e9ecea",.5)),Rt(i,new Ri(.86,.024,16,120),ii(),[0,.12,0],[Math.PI/2,0,0]);for(let l=0;l<4;l++){let h=l*Math.PI/2+.785;Rt(i,De(.014,.014,.12,12),ii(),[Math.cos(h)*.86,.06,Math.sin(h)*.86])}let r=Gt("#f5f5f1",.28),o=Gt("#15272c",.18,.2),a=Gt("#c9fff5",.4,0,{emissive:"#7ff0de",emissiveIntensity:1.3});Rt(i,De(.17,.25,.42),r,[0,.42,0]),Rt(i,De(.26,.28,.2),e,[0,.12,0]),Rt(i,De(.07,.07,.12,24),o,[0,.68,0]);let c=new me;c.position.set(0,.96,0),c.rotation.x=.06,i.add(c),Rt(c,new On(.52,.42,.4,8,.14),r),Rt(c,new On(.42,.24,.06,6,.03),o,[0,.01,.185]);for(let l of[-.09,.09])Rt(c,new qs(.026,.035,6,16),a,[l,.015,.215]);for(let l of[-.27,.27])Rt(c,De(.075,.075,.05,32),e,[l,0,0],[0,0,Math.PI/2]);return Rt(c,De(.01,.01,.13,10),o,[0,.27,0]),Rt(c,new We(.036,24,16),a,[0,.35,0]),i}function z0(){let i=new me,t=ii(),e=.12;Rt(i,De(.34,.38,.07,72),Gt("#1d2a48",.35)),i.children[0].position.y=.035,Rt(i,new ti([[.12,0],[.1,.05],[.035,.12],[.03,.55],[.05,.6],[.03,.65],[.024,1.2],[.05,1.24],[0,1.27]].map(r=>new nt(...r)),40),t,[0,.07,0]);let n=Rt(i,new qs(.02,1.2,8,20),t,[0,1.24,0],[0,0,Math.PI/2+e]);n.scale.z=.8,Rt(i,new We(.055,32,20),t,[0,1.24,0]);let s=(r,o,a)=>{let c=r*.62,l=1.24+r*Math.sin(e)*.62,h=l-.86;Rt(i,new ti([[0,0],[.2,.004],[.3,.035],[.315,.055],[.3,.05],[.19,.018],[0,.014]].map(u=>new nt(...u)),64),t,[c,h,0]);for(let u=0;u<3;u++){let d=u*2.094+.5236,p=Gc(c+Math.cos(d)*.3,h+.05,Math.sin(d)*.3),g=Gc(c,l,0),_=Rt(i,De(.005,.005,p.distanceTo(g),6),t);_.position.copy(p).lerp(g,.5),_.quaternion.setFromUnitVectors(Gc(0,1,0),g.clone().sub(p).normalize())}for(let u=0;u<o;u++)Rt(i,gn(.31,.043,.31,.01),Gt(a[u%2],.32,.05),[c,h+.045+u*.05,0])};return s(-1,9,["#3b62b8","#6f93dc"]),s(1,5,["#e08a4a","#f0b27e"]),i}function k0(){let i=new me,t=Ss(11),e=.046,n=[[[.47,.5,0],[.075,.035,.035],"#e0a030"],[[.4,.41,0],[.04,.075,.03],"#c5352c"],[[.3,.66,0],[.13,.07,.03],"#cf3a30"],[[.31,.51,0],[.13,.125,.115],"#f4eee2"],[[.2,.3,0],[.18,.28,.17],"#efe6d5"],[[-.06,.06,.2],[.3,.17,.13],"#d9c7a8"],[[-.06,.06,-.2],[.3,.17,.13],"#d9c7a8"],[[0,.04,0],[.42,.29,.27],"#f1e9da"],[[-.42,.28,0],[.17,.28,.1],"#c9b48f"]],s=(h,u,d)=>n.find(([p,g])=>((h-p[0])/g[0])**2+((u-p[1])/g[1])**2+((d-p[2])/g[2])**2<=1),r=[];for(let h=-.62;h<.58;h+=e)for(let u=-.28;u<.78;u+=e)for(let d=-.36;d<.36;d+=e){let p=s(h,u,d);if(!p||s(h+e,u,d)&&s(h-e,u,d)&&s(h,u+e,d)&&s(h,u-e,d)&&s(h,u,d+e)&&s(h,u,d-e))continue;let g=Math.min(1,Math.max(0,(.08-h)/.62)),_=g*g*(3-2*g);if(t()<_*.3)continue;let m=new kt(p[2]).multiplyScalar(.94+t()*.08);t()<_*.75&&m.lerp(new kt().setHSL(t(),.55,.3+t()*.4),.35+.5*_);let f=_*.16;r.push([h+(t()-.75)*f,u+(t()-.4)*f,d+(t()-.5)*f*1.3,e*(.97-_*t()*.5),_,m])}for(let h=0;h<150;h++){let u=t()*6.28,d=t()*.3;r.push([-.5-t()*.24,.16+Math.sin(u)*d,Math.cos(u)*d,e*(.25+t()*.5),1,new kt().setHSL(t(),.55,.35+t()*.35)])}let o=new to(new ye(1,1,1),Gt("#fff",.62),r.length),a=new ve;r.forEach(([h,u,d,p,g,_],m)=>{a.position.set(h,u,d),a.rotation.set(t()*g,t()*g,t()*g),a.scale.setScalar(p),a.updateMatrix(),o.setMatrixAt(m,a.matrix),o.setColorAt(m,_)}),o.castShadow=o.receiveShadow=!0;let c=new me;c.add(o),c.position.y=.56,c.scale.setScalar(1.08),i.add(c);let l=Gt("#101014",.5);Rt(c,new ye(e*2.1,e*2.1,.03),l,[.18,.07,.27]);for(let h of[-.12,.12]){Rt(c,new We(.022,16,12),l,[.36,.54,h]);let u=Gt("#d8962c",.6);Rt(i,gn(.05,.3,.05,.01),u,[.03,.17,h]);for(let d of[-.45,0,.45])Rt(i,gn(.17,.03,.035,.01),u,[.09,.02,h+d*.13],[0,-d,0])}return i}var Wc=new Map;function V0(){let i=new me,t=Gt("#8a5a34",.55),e=Gt("#5f3b22",.55);Rt(i,De(.86,.88,.09,96),e,[0,.045,0]),Rt(i,new ps(.84,.84,.24,64,1,!1,Math.PI/2,Math.PI),t,[0,.21,-.08]);for(let s=0;s<9;s++){let r=s>3,o=r?s-4:s,a=r?5:4,c=(o-(a-1)/2)*(r?.32:.33),l=r?-.24-Math.abs(o-2)*-.02:.24+(o===0||o===3?-.04:.06),h=new me;h.position.set(c,r?.33:.09,l),h.rotation.y=-c*.35,h.scale.setScalar(r?1.12:1),h.add(Gh(s));let u=h.getObjectByName("mouth"),d={p:h,i:s,mouth:u,y:h.position.y};h.traverse(p=>Wc.set(p,d)),i.add(h)}let n=si(256,180,(s,r,o)=>{s.fillStyle="#fffaf0",s.fillRect(0,0,r,o),s.fillStyle="#3a2c22",s.font="600 27px sans-serif",["1 1 5 5 6 6 5","4 4 3 3 2 2 1","5 5 4 4 3 3 2"].forEach((a,c)=>s.fillText(a,36,52+c*46))});return Rt(i,De(.008,.008,.2,10),ii(),[.66,.17,.36]),Rt(i,new ye(.2,.14,.008),[0,1,2,3,4,5].map(s=>s===5||s===4?Gt("#fff",.8,0,{map:n}):Gt("#fffaf0")),[.66,.29,.36],[-.35,.25,0]),i}var Xh={manxin:O0,wood:vo,esun:B0,mev:z0,n2v:k0,choir:V0},qh=i=>{vo.ready=i};var Xt=i=>document.querySelector(i),li=i=>[...document.querySelectorAll(i)],Es=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ui=(i,t,e)=>i+(t-i)*e,Qh=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Xc=matchMedia("(prefers-reduced-motion:reduce)").matches,Di=ue.length,vn=7,nr=1.05,Zh=-2.3,tu={get(){try{return localStorage.getItem("lang")}catch{return null}},set(i){try{localStorage.setItem("lang",i)}catch{}}},xe=tu.get()||((navigator.language||"zh").startsWith("zh")?"zh":"en"),fe=-1,ae=null,Ni=-1,zn=null,Oe=!0,de,Ee,an,on,er,ai=[],eu=[];function H0(){let i=Ss(5);return si(512,512,(t,e)=>{t.fillStyle="#808080",t.fillRect(0,0,e,e);for(let n=0;n<9e3;n++){let s=105+i()*50|0;t.fillStyle=`rgba(${s},${s},${s},.35)`,t.beginPath(),t.ellipse(i()*e,i()*e,2+i()*14,1+i()*4,i()*3,0,7),t.fill()}})}function Yh(i,t){let e=new Qn,n=i/2;return e.moveTo(-n,0),e.lineTo(-n,t-n),e.absarc(0,t-n,n,Math.PI,0,!0),e.lineTo(n,0),e.closePath(),e}var $h=(i,t,e)=>{let n=new Qn;return n.setFromPoints(i.getPoints(36).map(s=>s.clone().add(new nt(t,e)))),n};function G0(){de=new Kr({canvas:Xt("#cv"),antialias:!0,powerPreference:"high-performance"}),de.shadowMap.enabled=!0,de.shadowMap.type=Cc,de.toneMapping=Ic,de.toneMappingExposure=1.24,Ee=new fs,Ee.background=new kt("#ece9e4"),Ee.fog=new jr("#ece9e4",24,62);let i=new ds(de);Ee.environment=i.fromScene(new xo,.04).texture,Ee.environmentIntensity=.52,an=new Te(30,1,.1,90),on=new me,Ee.add(on);let t=-24,e=(Di-1)*vn+9,n=H0();n.wrapS=n.wrapT=as,n.repeat.set(.35,.35),n.colorSpace=un;let s=Gt("#f3f0eb",.92,0,{bumpMap:n,bumpScale:.9}),r=new ei;r.moveTo(t,0),r.lineTo(t,7.4),r.lineTo(e,7.4),r.lineTo(e,0),r.closePath(),ue.forEach((g,_)=>r.holes.push($h(Yh(3.7,4.7),_*vn,.002))),Rt(on,new Ai(r,{depth:1,bevelEnabled:!1,curveSegments:40}),s,[0,0,Zh-1]),Rt(on,new sn(.1,7.4),s,[e,3.7,3],[0,-Math.PI/2,0]).scale.x=130,ue.forEach((g,_)=>{let m=_*vn;Rt(on,new sn(3.9,4.9),Gt(g.color,.9,0,{bumpMap:n,bumpScale:.9}),[m,2.4,Zh-.98]);let f=Gt("#e4dfd7",.62,0,{bumpMap:n,bumpScale:.6});Rt(on,new On(1.95,nr-.1,1.95,3,.02),f,[m,(nr-.1)/2+.06,0]),Rt(on,new ye(1.8,.08,1.8),Gt("#8c857b",.8),[m,.04,0]),Rt(on,new On(2.05,.09,2.05,3,.02),f,[m,nr-.045,0]);let w=new me;w.add(Xh[g.id]()),w.position.set(m,nr,0),on.add(w),ai.push(w)}),er=on.clone(),er.scale.y=-1,er.traverse(g=>{g.castShadow=g.receiveShadow=!1}),Ee.add(er),eu=ai.map(g=>er.children[on.children.indexOf(g)]);let o=Ss(9),a=si(1024,1024,(g,_)=>{g.fillStyle="#dcd6cc",g.fillRect(0,0,_,_);for(let m=0;m<5200;m++)g.fillStyle=["#c9c1b4","#efeae2","#b3a898","#d1b9a0","#a7a7a4"][o()*5|0],g.globalAlpha=.35+o()*.5,g.beginPath(),g.ellipse(o()*_,o()*_,1+o()*4.5,1+o()*3,o()*3,0,7),g.fill();g.globalAlpha=1,g.strokeStyle="#b9b0a2",g.lineWidth=3,g.strokeRect(0,0,_,_)});a.wrapS=a.wrapT=as,a.repeat.set((e-t)/1.75,24/1.75);let c=Rt(Ee,new sn(e-t,24),Gt("#fff",.42,0,{map:a,transparent:!0,opacity:.86}),[(t+e)/2,0,6],[-Math.PI/2,0,0]);c.castShadow=!1,Rt(Ee,new sn(e-t,24),Gt("#efece7",1),[(t+e)/2,7.4,6],[Math.PI/2,0,0]).castShadow=!1;for(let g=-3;g<Di+1;g++)Rt(Ee,new ye(.5,.5,14),s,[(g+.5)*vn,7.15,4]).castShadow=!1;let l=new ei;l.moveTo(t-12,0),l.lineTo(t-12,9),l.lineTo(e+4,9),l.lineTo(e+4,0),l.closePath();for(let g=-4;g<Di+1;g++)l.holes.push($h(Yh(3.7,6.2),g*vn-3.9,.9));Rt(Ee,new Ai(l,{depth:.3,bevelEnabled:!1}),s,[0,0,9]);for(let g=-4;g<Di+1;g++){let _=g*vn-3.9;Rt(Ee,new ye(.1,6.4,.1),s,[_,4,9.1]);for(let m of[2.6,4.4])Rt(Ee,new ye(3.8,.1,.1),s,[_,m,9.1])}let h=(t+e)/2,u=new js("#ffe3bd",4.3);u.position.set(h-9.2,8.6,22),u.target.position.set(h,1,0),u.castShadow=!0,Object.assign(u.shadow.camera,{left:-34,right:34,top:10,bottom:-10,near:1,far:60});let d=Math.min(4096,de.capabilities.maxTextureSize);u.shadow.mapSize.set(d,d/2),u.shadow.bias=-4e-4,u.shadow.normalBias=.02,u.shadow.radius=3,Ee.add(u,u.target),Ee.add(new lo("#f4f7ff","#d9cbb8",.95));let p=new js("#dfe8ff",.7);p.position.set(h+10,9,10),p.target.position.set(h,1,0),Ee.add(p,p.target),qh(()=>{Oe=!0,su()})}var cn=1,Mn=1,yo=!1,qc=0,Zc=0,ci=ue.map(()=>0),yn=0,xn=null,ir=0,rr=0;function Yc(){cn=innerWidth,Mn=innerHeight,yo=cn<860,de&&(de.setPixelRatio(Math.min(devicePixelRatio||1,yo?2:1.75)),de.setSize(cn,Mn,!1)),Oe=!0}function Jh(i){if(i<0)return yo?{p:[-7.6,2.3,8.6],l:[4.2,1.6,-.6],f:46,ox:0,oy:-.12}:{p:[-9.6,2.1,6.6],l:[4.6,1.8,-.4],f:38,ox:-.2,oy:0};let t=i*vn,e=Es(1.05-cn/Mn,0,.6);return yo?{p:[t,2.2,8.4],l:[t,1.55,0],f:27+e*22,ox:0,oy:.17}:{p:[t,2.15,6.6],l:[t,1.66,0],f:30,ox:.115,oy:-.015}}function nu(){let i=Jh(ae?ae.from:fe);if(ae){let t=Jh(ae.to),e=Qh(ae.f),n=Math.sin(e*Math.PI)*.9;i={p:i.p.map((s,r)=>Ui(s,t.p[r],e)+(r===2?n:0)),l:i.l.map((s,r)=>Ui(s,t.l[r],e)),f:Ui(i.f,t.f,e),ox:Ui(i.ox,t.ox,e),oy:Ui(i.oy,t.oy,e)}}an.fov=i.f-ir*5,an.aspect=cn/Mn,an.position.set(i.p[0]+qc*.28,i.p[1]-Zc*.14,i.p[2]),an.lookAt(...i.l),an.setViewOffset(cn,Mn,i.ox*cn,i.oy*Mn,cn,Mn),an.updateProjectionMatrix(),an.updateMatrixWorld()}function Bn(i){if(i=Es(i,-1,Di-1),!(i===fe&&!ae)){if(or(),ir=rr=0,yn=0,xn=null,ae){ae.then=i;return}ae={from:fe,to:i,f:0,d:Xc||!de?.001:Es(1.1+Math.abs(i-fe)*.35,1.4,2.6)};try{history.replaceState(null,"",i<0?location.pathname+location.search:"#"+ue[i].id)}catch{}ou(),Oe=!0}}function W0(i){let t=Math.min(1,i*5),e=Mo.x-qc,n=Mo.y-Zc;if(Math.abs(e)+Math.abs(n)>.002&&(qc+=e*t,Zc+=n*t,Oe=!0),Math.abs(rr-ir)>.002&&(ir+=(rr-ir)*Math.min(1,i*6),Oe=!0),ae){if(ae.f+=i/ae.d,Oe=!0,ae.f>=1){let s=ae.then;fe=ae.to,ae.from>=0&&ae.from!==fe&&(ci[ae.from]=0),ae=null,ru(),s!==void 0&&s!==fe&&Bn(s)}}else fe>=0&&(xn?(xn.f+=i/.7,ci[fe]=Ui(xn.a,xn.b,Qh(Es(xn.f))),Oe=!0,xn.f>=1&&(xn=null)):!$e&&Math.abs(yn)>.01&&(ci[fe]+=yn*i,yn*=Math.pow(.05,i),Oe=!0));for(let s of sr){s.t+=i;let r=Es(s.t/s.d),o=Math.sin(r*Math.PI);s.p.mouth.scale.y=.55+o*.9,s.p.p.position.y=s.p.y+Math.abs(Math.sin(r*Math.PI*2))*.035,Oe=!0,r>=1&&sr.delete(s)}}function X0(){nu(),ai.forEach((i,t)=>{i.rotation.y=eu[t].rotation.y=ci[t]}),de.render(Ee,an),q0()}var iu=[];function su(){if(!de)return;let i=new Te(26,1,.1,40);de.setPixelRatio(1),de.setSize(260,260,!1),iu=ue.map((t,e)=>{let n=e*vn;i.position.set(n+1.3,2.3,4.1),i.lookAt(n,1.66,0);let s=ai[e].rotation.y;return ai[e].rotation.y=0,de.render(Ee,i),ai[e].rotation.y=s,de.domElement.toDataURL("image/jpeg",.86)}),Yc(),au()}var bs=[];function ru(){bs.forEach(i=>i.remove()),bs=[],!(fe<0||!de)&&(bs=ue[fe].pins.map((i,t)=>{let e=document.createElement("button");return e.className="pin",e.append(Object.assign(document.createElement("span"),{textContent:i[xe][0],className:"glass"})),e.setAttribute("aria-label",i[xe][0]),e.onclick=()=>Ni===t?or():Z0(t),Xt("#pins").append(e),e}),Oe=!0)}var Li=new C;function q0(){bs.forEach((i,t)=>{let e=ue[fe].pins[t].at;Li.set(...e).applyAxisAngle(ve.DEFAULT_UP,ci[fe]);let n=Li.z>-.05;Li.x+=fe*vn,Li.y+=nr,Li.project(an),i.style.transform=`translate(${((Li.x+1)/2*cn).toFixed(1)}px,${((1-Li.y)/2*Mn).toFixed(1)}px)`,i.classList.toggle("off",!n||!!ae),!n&&Ni===t&&or()})}function Z0(i){Ni=i,rr=1,Xt("#card").classList.remove("shut"),Jc(),bs.forEach((t,e)=>t.classList.toggle("on",e===i)),$c()}function or(){Ni<0||(Ni=-1,rr=0,bs.forEach(i=>i.classList.remove("on")),$c())}var oi=()=>ae?ae.then??ae.to:fe;function $c(){let i=oi();if(i<0)return;let t=ue[i],e=Ni>=0?t.pins[Ni]:null,n=e?e.img:t.img;Xt("#ph").textContent=e?e[xe][0]:"",Xt("#ph").hidden=!e,Xt("#desc").textContent=e?e[xe][1]:t[xe].d;let s=Xt("#pic img");s.src.endsWith(n)||(s.src="img/"+n),s.alt=`${t[xe].t}${e?"\uFF1A"+e[xe][0]:""}`,Xt("#cap").textContent=n===t.img&&t.cap?t.cap[xe]:""}function ou(){let i=oi(),t=Pi[xe];if(document.body.dataset.at=i<0?"lobby":"piece",document.documentElement.style.setProperty("--hue",i<0?"#1f6b4c":ue[i].ui||ue[i].color),Xt("#b-home").classList.toggle("on",i<0&&!zn),li("[data-go]").forEach(s=>s.classList.toggle("on",+s.dataset.go===i)),Xt("#lobby").inert=i>=0,Xt("#card").inert=i<0,Xt("#row").inert=i<0,i<0)return;let e=ue[i][xe];Xt("#ti").textContent=e.t,Xt("#by").textContent=e.by,Xt("#meta").replaceChildren(...e.meta.map(s=>Object.assign(document.createElement("span"),{textContent:s}))),Xt("#code").href=ue[i].repo;let n=Xt("#live");n.hidden=!ue[i].demo,ue[i].demo&&(n.href=ue[i].demo,n.textContent=t[ue[i].report?"read":"play"]),Xt("#next").textContent=i===Di-1?t.back:t.next,$c()}function Jc(){let i=Xt("#card").classList.contains("shut"),t=Xt("#fold");t.setAttribute("aria-expanded",!i),t.setAttribute("aria-label",Pi[xe][i?"show":"hide"])}function au(){let i=t=>iu[t]||"img/"+ue[t].img;Xt("#grid").innerHTML=ue.map((t,e)=>`<button data-go="${e}"><img src="${i(e)}" alt="" width="260" height="260"><b>${t[xe].t}</b><small>${t[xe].by}</small>${t.demo?`<em>${Pi[xe][t.report?"read":"play"]}</em>`:""}</button>`).join(""),Xt("#row").innerHTML=ue.map((t,e)=>`<button data-go="${e}" aria-label="${t[xe].t}" title="${t[xe].t}"><img src="${i(e)}" alt=""></button>`).join(""),li("[data-go]").forEach(t=>t.classList.toggle("on",+t.dataset.go===oi()))}function cu(i){xe=i,document.documentElement.lang=i==="zh"?"zh-Hant-TW":"en",document.title=Pi[i].title,li("[data-t]").forEach(t=>{t.textContent=Pi[i][t.dataset.t]}),li("[data-l]").forEach(t=>t.setAttribute("aria-label",Pi[i][t.dataset.l])),au(),ou(),ru(),Jc()}function ri(i){zn=zn===i?null:i,li(".pop").forEach(t=>{let e=t.id==="p-"+zn;t.classList.toggle("open",e),t.inert=!e}),li("#dock [data-p]").forEach(t=>{let e=t.dataset.p===zn;t.classList.toggle("on",e),t.setAttribute("aria-expanded",e)}),Xt("#b-home").classList.toggle("on",oi()<0&&!zn)}var sr=new Set,_n,Y0=[262,294,330,392,440,523,587,659,784];function $0(i){for(let t of sr)t.p===i&&sr.delete(t);sr.add({p:i,t:0,d:.75});try{_n||=new(window.AudioContext||window.webkitAudioContext),_n.resume();let t=_n.currentTime,e=_n.createGain(),n=Y0[i.i];e.gain.setValueAtTime(0,t),e.gain.linearRampToValueAtTime(.16,t+.05),e.gain.setValueAtTime(.16,t+.45),e.gain.exponentialRampToValueAtTime(.001,t+.8),e.connect(_n.destination);let s=_n.createOscillator(),r=_n.createOscillator(),o=_n.createGain();s.type="sawtooth",s.frequency.value=n,r.frequency.value=5.5,o.gain.value=n*.012,r.connect(o).connect(s.frequency);for(let[a,c]of[[800,1],[1150,.6],[2900,.15]]){let l=_n.createBiquadFilter(),h=_n.createGain();l.type="bandpass",l.frequency.value=a,l.Q.value=7,h.gain.value=c,s.connect(l).connect(h).connect(e)}for(let a of[s,r])a.start(t),a.stop(t+.85)}catch{}}var $e=null,Mo={x:0,y:0},Kh=new fo;function jh(i){return nu(),Kh.setFromCamera(new nt(i.clientX/cn*2-1,1-i.clientY/Mn*2),an),Kh}function J0(){let i=Xt("#cv");i.addEventListener("pointerdown",e=>{zn&&ri(null),!ae&&($e={x:e.clientX,t:performance.now(),far:0},yn=0,xn=null,i.setPointerCapture(e.pointerId),i.classList.add("drag"))}),i.addEventListener("pointermove",e=>{if(!$e||fe<0||ae)return;let n=e.clientX-$e.x,s=performance.now(),r=n*.0085;$e.far+=Math.abs(n),ci[fe]+=r,yn=Ui(yn,r/Math.max(.004,(s-$e.t)/1e3),.5),$e.x=e.clientX,$e.t=s,$e.far>6&&Xt("#hint").classList.add("off"),Oe=!0});let t=e=>{if(!$e)return;let n=$e;if($e=null,i.classList.remove("drag"),(performance.now()-n.t>90||Xc)&&(yn=0),yn=Es(yn,-9,9),!(n.far>6||e.type==="pointercancel"))if(fe<0){let s=jh(e).intersectObjects(ai,!0)[0];s&&Bn(Math.round(s.point.x/vn))}else{let s=jh(e).intersectObject(ai[fe],!0)[0],r=s&&Wc.get(s.object);r?$0(r):or()}};i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),Xc||addEventListener("pointermove",e=>{e.pointerType==="mouse"&&(Mo.x=e.clientX/cn*2-1,Mo.y=e.clientY/Mn*2-1)})}function K0(){document.addEventListener("click",t=>{let e=t.target.closest("[data-go]");if(e){let n=+e.dataset.go;if(!de){window.open(ue[n].repo,"_blank","noopener");return}Bn(n),ri(null)}}),li("#dock [data-p]").forEach(t=>{t.onclick=()=>ri(t.dataset.p)}),li(".pop .x").forEach(t=>{t.onclick=()=>ri(null)}),Xt("#b-home").onclick=()=>{ri(null),Bn(-1)},Xt("#enter").onclick=()=>Bn(0),Xt("#next").onclick=()=>Bn(oi()===Di-1?-1:oi()+1),Xt("#fold").onclick=()=>{Xt("#card").classList.toggle("shut"),Jc()},Xt("#b-lang").onclick=()=>{cu(xe==="zh"?"en":"zh"),tu.set(xe)};let i=Xt("#big");Xt("#pic").onclick=()=>{i.querySelector("img").src=Xt("#pic img").src,i.querySelector("img").alt=Xt("#pic img").alt,i.showModal()},i.onclick=()=>i.close(),addEventListener("keydown",t=>{t.metaKey||t.ctrlKey||t.altKey||i.open||(t.key==="Escape"&&(zn?ri(null):or()),!(!de||zn)&&(t.key==="ArrowRight"?Bn(oi()+1):t.key==="ArrowLeft"?Bn(oi()-1):fe>=0&&!ae&&(t.key==="ArrowUp"||t.key==="ArrowDown")&&!t.target.closest(".pop,#card")&&(t.preventDefault(),xn={a:ci[fe],b:ci[fe]+(t.key==="ArrowUp"?1:-1)*Math.PI/4,f:0})))}),addEventListener("hashchange",()=>{let t=ue.findIndex(e=>"#"+e.id===location.hash);de&&Bn(t)})}K0();ri(null);try{G0(),J0()}catch(i){console.warn(i),de=null,document.body.classList.add("flat")}var j0=ue.findIndex(i=>"#"+i.id===location.hash);de&&(fe=j0);Yc();addEventListener("resize",Yc);cu(xe);if(de){su();let i=0,t=e=>{let n=Math.min(.05,(e-i)/1e3||.016);i=e,W0(n),Oe&&(Oe=!1,X0()),requestAnimationFrame(t)};requestAnimationFrame(t),document.fonts?.ready.then(()=>{Oe=!0})}else ri("works");})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
