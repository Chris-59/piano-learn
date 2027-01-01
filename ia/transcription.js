(()=>{var u$=Object.create;var gf=Object.defineProperty;var l$=Object.getOwnPropertyDescriptor;var p$=Object.getOwnPropertyNames;var m$=Object.getPrototypeOf,f$=Object.prototype.hasOwnProperty;var Pt=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Ft=(r,t)=>{for(var e in t)gf(r,e,{get:t[e],enumerable:!0})},d$=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of p$(t))!f$.call(r,n)&&n!==e&&gf(r,n,{get:()=>t[n],enumerable:!(o=l$(t,n))||o.enumerable});return r};var Xc=(r,t,e)=>(e=r!=null?u$(m$(r)):{},d$(t||!r||!r.__esModule?gf(e,"default",{value:r,enumerable:!0}):e,r));var ox=Pt((IG,rx)=>{rx.exports=zt;var je=null;try{je=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function zt(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}zt.prototype.__isLong__;Object.defineProperty(zt.prototype,"__isLong__",{value:!0});function Ae(r){return(r&&r.__isLong__)===!0}zt.isLong=Ae;var Kg={},jg={};function _n(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=jg[r],o)?o:(e=Wt(r,(r|0)<0?-1:0,!0),n&&(jg[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=Kg[r],o)?o:(e=Wt(r,r<0?-1:0,!1),n&&(Kg[r]=e),e))}zt.fromInt=_n;function Xe(r,t){if(isNaN(r))return t?An:Ye;if(t){if(r<0)return An;if(r>=Qg)return ex}else{if(r<=-Yg)return Fe;if(r+1>=Yg)return tx}return r<0?Xe(-r,t).neg():Wt(r%Qa|0,r/Qa|0,t)}zt.fromNumber=Xe;function Wt(r,t,e){return new zt(r,t,e)}zt.fromBits=Wt;var pu=Math.pow;function Af(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Ye;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return Af(r.substring(1),t,e).neg();for(var n=Xe(pu(e,8)),s=Ye,a=0;a<r.length;a+=8){var i=Math.min(8,r.length-a),c=parseInt(r.substring(a,a+i),e);if(i<8){var u=Xe(pu(e,i));s=s.mul(u).add(Xe(c))}else s=s.mul(n),s=s.add(Xe(c))}return s.unsigned=t,s}zt.fromString=Af;function pr(r,t){return typeof r=="number"?Xe(r,t):typeof r=="string"?Af(r,t):Wt(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}zt.fromValue=pr;var Xg=65536,L$=1<<24,Qa=Xg*Xg,Qg=Qa*Qa,Yg=Qg/2,Zg=_n(L$),Ye=_n(0);zt.ZERO=Ye;var An=_n(0,!0);zt.UZERO=An;var Za=_n(1);zt.ONE=Za;var Jg=_n(1,!0);zt.UONE=Jg;var Ff=_n(-1);zt.NEG_ONE=Ff;var tx=Wt(-1,2147483647,!1);zt.MAX_VALUE=tx;var ex=Wt(-1,-1,!0);zt.MAX_UNSIGNED_VALUE=ex;var Fe=Wt(0,-2147483648,!1);zt.MIN_VALUE=Fe;var Q=zt.prototype;Q.toInt=function(){return this.unsigned?this.low>>>0:this.low};Q.toNumber=function(){return this.unsigned?(this.high>>>0)*Qa+(this.low>>>0):this.high*Qa+(this.low>>>0)};Q.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Fe)){var e=Xe(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Xe(pu(t,6),this.unsigned),a=this,i="";;){var c=a.div(s),u=a.sub(c.mul(s)).toInt()>>>0,l=u.toString(t);if(a=c,a.isZero())return l+i;for(;l.length<6;)l="0"+l;i=""+l+i}};Q.getHighBits=function(){return this.high};Q.getHighBitsUnsigned=function(){return this.high>>>0};Q.getLowBits=function(){return this.low};Q.getLowBitsUnsigned=function(){return this.low>>>0};Q.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Fe)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};Q.isZero=function(){return this.high===0&&this.low===0};Q.eqz=Q.isZero;Q.isNegative=function(){return!this.unsigned&&this.high<0};Q.isPositive=function(){return this.unsigned||this.high>=0};Q.isOdd=function(){return(this.low&1)===1};Q.isEven=function(){return(this.low&1)===0};Q.equals=function(t){return Ae(t)||(t=pr(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};Q.eq=Q.equals;Q.notEquals=function(t){return!this.eq(t)};Q.neq=Q.notEquals;Q.ne=Q.notEquals;Q.lessThan=function(t){return this.comp(t)<0};Q.lt=Q.lessThan;Q.lessThanOrEqual=function(t){return this.comp(t)<=0};Q.lte=Q.lessThanOrEqual;Q.le=Q.lessThanOrEqual;Q.greaterThan=function(t){return this.comp(t)>0};Q.gt=Q.greaterThan;Q.greaterThanOrEqual=function(t){return this.comp(t)>=0};Q.gte=Q.greaterThanOrEqual;Q.ge=Q.greaterThanOrEqual;Q.compare=function(t){if(Ae(t)||(t=pr(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};Q.comp=Q.compare;Q.negate=function(){return!this.unsigned&&this.eq(Fe)?Fe:this.not().add(Za)};Q.neg=Q.negate;Q.add=function(t){Ae(t)||(t=pr(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,a=t.high>>>16,i=t.high&65535,c=t.low>>>16,u=t.low&65535,l=0,p=0,m=0,f=0;return f+=s+u,m+=f>>>16,f&=65535,m+=n+c,p+=m>>>16,m&=65535,p+=o+i,l+=p>>>16,p&=65535,l+=e+a,l&=65535,Wt(m<<16|f,l<<16|p,this.unsigned)};Q.subtract=function(t){return Ae(t)||(t=pr(t)),this.add(t.neg())};Q.sub=Q.subtract;Q.multiply=function(t){if(this.isZero())return Ye;if(Ae(t)||(t=pr(t)),je){var e=je.mul(this.low,this.high,t.low,t.high);return Wt(e,je.get_high(),this.unsigned)}if(t.isZero())return Ye;if(this.eq(Fe))return t.isOdd()?Fe:Ye;if(t.eq(Fe))return this.isOdd()?Fe:Ye;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(Zg)&&t.lt(Zg))return Xe(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,a=this.low&65535,i=t.high>>>16,c=t.high&65535,u=t.low>>>16,l=t.low&65535,p=0,m=0,f=0,d=0;return d+=a*l,f+=d>>>16,d&=65535,f+=s*l,m+=f>>>16,f&=65535,f+=a*u,m+=f>>>16,f&=65535,m+=n*l,p+=m>>>16,m&=65535,m+=s*u,p+=m>>>16,m&=65535,m+=a*c,p+=m>>>16,m&=65535,p+=o*l+n*u+s*c+a*i,p&=65535,Wt(f<<16|d,p<<16|m,this.unsigned)};Q.mul=Q.multiply;Q.divide=function(t){if(Ae(t)||(t=pr(t)),t.isZero())throw Error("division by zero");if(je){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?je.div_u:je.div_s)(this.low,this.high,t.low,t.high);return Wt(e,je.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?An:Ye;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return An;if(t.gt(this.shru(1)))return Jg;s=An}else{if(this.eq(Fe)){if(t.eq(Za)||t.eq(Ff))return Fe;if(t.eq(Fe))return Za;var a=this.shr(1);return o=a.div(t).shl(1),o.eq(Ye)?t.isNegative()?Za:Ff:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(Fe))return this.unsigned?An:Ye;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=Ye}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var i=Math.ceil(Math.log(o)/Math.LN2),c=i<=48?1:pu(2,i-48),u=Xe(o),l=u.mul(t);l.isNegative()||l.gt(n);)o-=c,u=Xe(o,this.unsigned),l=u.mul(t);u.isZero()&&(u=Za),s=s.add(u),n=n.sub(l)}return s};Q.div=Q.divide;Q.modulo=function(t){if(Ae(t)||(t=pr(t)),je){var e=(this.unsigned?je.rem_u:je.rem_s)(this.low,this.high,t.low,t.high);return Wt(e,je.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};Q.mod=Q.modulo;Q.rem=Q.modulo;Q.not=function(){return Wt(~this.low,~this.high,this.unsigned)};Q.and=function(t){return Ae(t)||(t=pr(t)),Wt(this.low&t.low,this.high&t.high,this.unsigned)};Q.or=function(t){return Ae(t)||(t=pr(t)),Wt(this.low|t.low,this.high|t.high,this.unsigned)};Q.xor=function(t){return Ae(t)||(t=pr(t)),Wt(this.low^t.low,this.high^t.high,this.unsigned)};Q.shiftLeft=function(t){return Ae(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Wt(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):Wt(0,this.low<<t-32,this.unsigned)};Q.shl=Q.shiftLeft;Q.shiftRight=function(t){return Ae(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?Wt(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):Wt(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};Q.shr=Q.shiftRight;Q.shiftRightUnsigned=function(t){if(Ae(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return Wt(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?Wt(e,0,this.unsigned):Wt(e>>>t-32,0,this.unsigned)};Q.shru=Q.shiftRightUnsigned;Q.shr_u=Q.shiftRightUnsigned;Q.toSigned=function(){return this.unsigned?Wt(this.low,this.high,!1):this};Q.toUnsigned=function(){return this.unsigned?this:Wt(this.low,this.high,!0)};Q.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};Q.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};Q.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};zt.fromBytes=function(t,e,o){return o?zt.fromBytesLE(t,e):zt.fromBytesBE(t,e)};zt.fromBytesLE=function(t,e){return new zt(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};zt.fromBytesBE=function(t,e){return new zt(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var Bx=Pt(()=>{});var Mx=Pt(()=>{});var Ob=Pt((Db,hd)=>{(function(r,t,e){function o(i){var c=this,u=a();c.next=function(){var l=2091639*c.s0+c.c*23283064365386963e-26;return c.s0=c.s1,c.s1=c.s2,c.s2=l-(c.c=l|0)},c.c=1,c.s0=u(" "),c.s1=u(" "),c.s2=u(" "),c.s0-=u(i),c.s0<0&&(c.s0+=1),c.s1-=u(i),c.s1<0&&(c.s1+=1),c.s2-=u(i),c.s2<0&&(c.s2+=1),u=null}function n(i,c){return c.c=i.c,c.s0=i.s0,c.s1=i.s1,c.s2=i.s2,c}function s(i,c){var u=new o(i),l=c&&c.state,p=u.next;return p.int32=function(){return u.next()*4294967296|0},p.double=function(){return p()+(p()*2097152|0)*11102230246251565e-32},p.quick=p,l&&(typeof l=="object"&&n(l,u),p.state=function(){return n(u,{})}),p}function a(){var i=4022871197,c=function(u){u=String(u);for(var l=0;l<u.length;l++){i+=u.charCodeAt(l);var p=.02519603282416938*i;i=p>>>0,p-=i,p*=i,i=p>>>0,p-=i,i+=p*4294967296}return(i>>>0)*23283064365386963e-26};return c}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(Db,typeof hd=="object"&&hd,typeof define=="function"&&define)});var Lb=Pt((Pb,gd)=>{(function(r,t,e){function o(a){var i=this,c="";i.x=0,i.y=0,i.z=0,i.w=0,i.next=function(){var l=i.x^i.x<<11;return i.x=i.y,i.y=i.z,i.z=i.w,i.w^=i.w>>>19^l^l>>>8},a===(a|0)?i.x=a:c+=a;for(var u=0;u<c.length+64;u++)i.x^=c.charCodeAt(u)|0,i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i}function s(a,i){var c=new o(a),u=i&&i.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,u&&(typeof u=="object"&&n(u,c),l.state=function(){return n(c,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(Pb,typeof gd=="object"&&gd,typeof define=="function"&&define)});var Mb=Pt((Bb,xd)=>{(function(r,t,e){function o(a){var i=this,c="";i.next=function(){var l=i.x^i.x>>>2;return i.x=i.y,i.y=i.z,i.z=i.w,i.w=i.v,(i.d=i.d+362437|0)+(i.v=i.v^i.v<<4^(l^l<<1))|0},i.x=0,i.y=0,i.z=0,i.w=0,i.v=0,a===(a|0)?i.x=a:c+=a;for(var u=0;u<c.length+64;u++)i.x^=c.charCodeAt(u)|0,u==c.length&&(i.d=i.x<<10^i.x>>>4),i.next()}function n(a,i){return i.x=a.x,i.y=a.y,i.z=a.z,i.w=a.w,i.v=a.v,i.d=a.d,i}function s(a,i){var c=new o(a),u=i&&i.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,u&&(typeof u=="object"&&n(u,c),l.state=function(){return n(c,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(Bb,typeof xd=="object"&&xd,typeof define=="function"&&define)});var Ub=Pt((Vb,yd)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var u=i.x,l=i.i,p,m,f;return p=u[l],p^=p>>>7,m=p^p<<24,p=u[l+1&7],m^=p^p>>>10,p=u[l+3&7],m^=p^p>>>3,p=u[l+4&7],m^=p^p<<7,p=u[l+7&7],p=p^p<<13,m^=p^p<<9,u[l]=m,i.i=l+1&7,m};function c(u,l){var p,m,f=[];if(l===(l|0))m=f[0]=l;else for(l=""+l,p=0;p<l.length;++p)f[p&7]=f[p&7]<<15^l.charCodeAt(p)+f[p+1&7]<<13;for(;f.length<8;)f.push(0);for(p=0;p<8&&f[p]===0;++p);for(p==8?m=f[7]=-1:m=f[p],u.x=f,u.i=0,p=256;p>0;--p)u.next()}c(i,a)}function n(a,i){return i.x=a.x.slice(),i.i=a.i,i}function s(a,i){a==null&&(a=+new Date);var c=new o(a),u=i&&i.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,u&&(u.x&&n(u,c),l.state=function(){return n(c,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(Vb,typeof yd=="object"&&yd,typeof define=="function"&&define)});var Wb=Pt((zb,bd)=>{(function(r,t,e){function o(a){var i=this;i.next=function(){var u=i.w,l=i.X,p=i.i,m,f;return i.w=u=u+1640531527|0,f=l[p+34&127],m=l[p=p+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=l[p]=f^m,i.i=p,f+(u^u>>>16)|0};function c(u,l){var p,m,f,d,g,h=[],x=128;for(l===(l|0)?(m=l,l=null):(l=l+"\0",m=0,x=Math.max(x,l.length)),f=0,d=-32;d<x;++d)l&&(m^=l.charCodeAt((d+32)%l.length)),d===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,d>=0&&(g=g+1640531527|0,p=h[d&127]^=m+g,f=p==0?f+1:0);for(f>=128&&(h[(l&&l.length||0)&127]=-1),f=127,d=512;d>0;--d)m=h[f+34&127],p=h[f=f+1&127],m^=m<<13,p^=p<<17,m^=m>>>15,p^=p>>>12,h[f]=m^p;u.w=g,u.X=h,u.i=f}c(i,a)}function n(a,i){return i.i=a.i,i.w=a.w,i.X=a.X.slice(),i}function s(a,i){a==null&&(a=+new Date);var c=new o(a),u=i&&i.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,u&&(u.X&&n(u,c),l.state=function(){return n(c,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(zb,typeof bd=="object"&&bd,typeof define=="function"&&define)});var Hb=Pt((Gb,Cd)=>{(function(r,t,e){function o(a){var i=this,c="";i.next=function(){var l=i.b,p=i.c,m=i.d,f=i.a;return l=l<<25^l>>>7^p,p=p-m|0,m=m<<24^m>>>8^f,f=f-l|0,i.b=l=l<<20^l>>>12^p,i.c=p=p-m|0,i.d=m<<16^p>>>16^f,i.a=f-l|0},i.a=0,i.b=0,i.c=-1640531527,i.d=1367130551,a===Math.floor(a)?(i.a=a/4294967296|0,i.b=a|0):c+=a;for(var u=0;u<c.length+20;u++)i.b^=c.charCodeAt(u)|0,i.next()}function n(a,i){return i.a=a.a,i.b=a.b,i.c=a.c,i.d=a.d,i}function s(a,i){var c=new o(a),u=i&&i.state,l=function(){return(c.next()>>>0)/4294967296};return l.double=function(){do var p=c.next()>>>11,m=(c.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},l.int32=c.next,l.quick=l,u&&(typeof u=="object"&&n(u,c),l.state=function(){return n(c,{})}),l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(Gb,typeof Cd=="object"&&Cd,typeof define=="function"&&define)});var qb=Pt(()=>{});var jb=Pt((Kb,cl)=>{(function(r,t,e){var o=256,n=6,s=52,a="random",i=e.pow(o,n),c=e.pow(2,s),u=c*2,l=o-1,p;function m(S,w,N){var $=[];w=w==!0?{entropy:!0}:w||{};var R=h(g(w.entropy?[S,b(t)]:S??x(),3),$),F=new f($),A=function(){for(var D=F.g(n),O=i,L=0;D<c;)D=(D+L)*o,O*=o,L=F.g(1);for(;D>=u;)D/=2,O/=2,L>>>=1;return(D+L)/O};return A.int32=function(){return F.g(4)|0},A.quick=function(){return F.g(4)/4294967296},A.double=A,h(b(F.S),t),(w.pass||N||function(D,O,L,B){return B&&(B.S&&d(B,F),D.state=function(){return d(F,{})}),L?(e[a]=D,O):D})(A,R,"global"in w?w.global:this==e,w.state)}function f(S){var w,N=S.length,$=this,R=0,F=$.i=$.j=0,A=$.S=[];for(N||(S=[N++]);R<o;)A[R]=R++;for(R=0;R<o;R++)A[R]=A[F=l&F+S[R%N]+(w=A[R])],A[F]=w;($.g=function(D){for(var O,L=0,B=$.i,V=$.j,M=$.S;D--;)O=M[B=l&B+1],L=L*o+M[l&(M[B]=M[V=l&V+O])+(M[V]=O)];return $.i=B,$.j=V,L})(o)}function d(S,w){return w.i=S.i,w.j=S.j,w.S=S.S.slice(),w}function g(S,w){var N=[],$=typeof S,R;if(w&&$=="object")for(R in S)try{N.push(g(S[R],w-1))}catch{}return N.length?N:$=="string"?S:S+"\0"}function h(S,w){for(var N=S+"",$,R=0;R<N.length;)w[l&R]=l&($^=w[l&R]*19)+N.charCodeAt(R++);return b(w)}function x(){try{var S;return p&&(S=p.randomBytes)?S=S(o):(S=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(S)),b(S)}catch{var w=r.navigator,N=w&&w.plugins;return[+new Date,r,N,r.screen,b(t)]}}function b(S){return String.fromCharCode.apply(0,S)}if(h(e.random(),t),typeof cl=="object"&&cl.exports){cl.exports=m;try{p=qb()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+a]=m})(typeof self<"u"?self:Kb,[],Math)});var Td=Pt((prt,Xb)=>{var kA=Ob(),EA=Lb(),$A=Mb(),RA=Ub(),FA=Wb(),AA=Hb(),jn=jb();jn.alea=kA;jn.xor128=EA;jn.xorwow=$A;jn.xorshift7=RA;jn.xor4096=FA;jn.tychei=AA;Xb.exports=jn});var PE=Pt((AYt,OE)=>{function aW(r){var t=new $e(r),e=t.readChunk();if(e.id!="MThd")throw"Bad MIDI file.  Expected 'MHdr', got: '"+e.id+"'";for(var o=iW(e.data),n=[],s=0;!t.eof()&&s<o.numTracks;s++){var a=t.readChunk();if(a.id!="MTrk")throw"Bad MIDI file.  Expected 'MTrk', got: '"+a.id+"'";var i=cW(a.data);n.push(i)}return{header:o,tracks:n}}function iW(r){var t=new $e(r),e=t.readUInt16(),o=t.readUInt16(),n={format:e,numTracks:o},s=t.readUInt16();return s&32768?(n.framesPerSecond=256-(s>>8),n.ticksPerFrame=s&255):n.ticksPerBeat=s,n}function cW(r){for(var t=new $e(r),e=[];!t.eof();){var o=s();e.push(o)}return e;var n;function s(){var a={};a.deltaTime=t.readVarInt();var i=t.readUInt8();if((i&240)===240)if(i===255){a.meta=!0;var c=t.readUInt8(),u=t.readVarInt();switch(c){case 0:if(a.type="sequenceNumber",u!==2)throw"Expected length for sequenceNumber event is 2, got "+u;return a.number=t.readUInt16(),a;case 1:return a.type="text",a.text=t.readString(u),a;case 2:return a.type="copyrightNotice",a.text=t.readString(u),a;case 3:return a.type="trackName",a.text=t.readString(u),a;case 4:return a.type="instrumentName",a.text=t.readString(u),a;case 5:return a.type="lyrics",a.text=t.readString(u),a;case 6:return a.type="marker",a.text=t.readString(u),a;case 7:return a.type="cuePoint",a.text=t.readString(u),a;case 32:if(a.type="channelPrefix",u!=1)throw"Expected length for channelPrefix event is 1, got "+u;return a.channel=t.readUInt8(),a;case 33:if(a.type="portPrefix",u!=1)throw"Expected length for portPrefix event is 1, got "+u;return a.port=t.readUInt8(),a;case 47:if(a.type="endOfTrack",u!=0)throw"Expected length for endOfTrack event is 0, got "+u;return a;case 81:if(a.type="setTempo",u!=3)throw"Expected length for setTempo event is 3, got "+u;return a.microsecondsPerBeat=t.readUInt24(),a;case 84:if(a.type="smpteOffset",u!=5)throw"Expected length for smpteOffset event is 5, got "+u;var l=t.readUInt8(),p={0:24,32:25,64:29,96:30};return a.frameRate=p[l&96],a.hour=l&31,a.min=t.readUInt8(),a.sec=t.readUInt8(),a.frame=t.readUInt8(),a.subFrame=t.readUInt8(),a;case 88:if(a.type="timeSignature",u!=2&&u!=4)throw"Expected length for timeSignature event is 4 or 2, got "+u;return a.numerator=t.readUInt8(),a.denominator=1<<t.readUInt8(),u===4?(a.metronome=t.readUInt8(),a.thirtyseconds=t.readUInt8()):(a.metronome=36,a.thirtyseconds=8),a;case 89:if(a.type="keySignature",u!=2)throw"Expected length for keySignature event is 2, got "+u;return a.key=t.readInt8(),a.scale=t.readUInt8(),a;case 127:return a.type="sequencerSpecific",a.data=t.readBytes(u),a;default:return a.type="unknownMeta",a.data=t.readBytes(u),a.metatypeByte=c,a}}else if(i==240){a.type="sysEx";var u=t.readVarInt();return a.data=t.readBytes(u),a}else if(i==247){a.type="endSysEx";var u=t.readVarInt();return a.data=t.readBytes(u),a}else throw"Unrecognised MIDI event type byte: "+i;else{var m;if((i&128)===0){if(n===null)throw"Running status byte encountered before status byte";m=i,i=n,a.running=!0}else m=t.readUInt8(),n=i;var f=i>>4;switch(a.channel=i&15,f){case 8:return a.type="noteOff",a.noteNumber=m,a.velocity=t.readUInt8(),a;case 9:var d=t.readUInt8();return a.type=d===0?"noteOff":"noteOn",a.noteNumber=m,a.velocity=d,d===0&&(a.byte9=!0),a;case 10:return a.type="noteAftertouch",a.noteNumber=m,a.amount=t.readUInt8(),a;case 11:return a.type="controller",a.controllerType=m,a.value=t.readUInt8(),a;case 12:return a.type="programChange",a.programNumber=m,a;case 13:return a.type="channelAftertouch",a.amount=m,a;case 14:return a.type="pitchBend",a.value=m+(t.readUInt8()<<7)-8192,a;default:throw"Unrecognised MIDI event type: "+f}}}}function $e(r){this.buffer=r,this.bufferLen=this.buffer.length,this.pos=0}$e.prototype.eof=function(){return this.pos>=this.bufferLen};$e.prototype.readUInt8=function(){var r=this.buffer[this.pos];return this.pos+=1,r};$e.prototype.readInt8=function(){var r=this.readUInt8();return r&128?r-256:r};$e.prototype.readUInt16=function(){var r=this.readUInt8(),t=this.readUInt8();return(r<<8)+t};$e.prototype.readInt16=function(){var r=this.readUInt16();return r&32768?r-65536:r};$e.prototype.readUInt24=function(){var r=this.readUInt8(),t=this.readUInt8(),e=this.readUInt8();return(r<<16)+(t<<8)+e};$e.prototype.readInt24=function(){var r=this.readUInt24();return r&8388608?r-16777216:r};$e.prototype.readUInt32=function(){var r=this.readUInt8(),t=this.readUInt8(),e=this.readUInt8(),o=this.readUInt8();return(r<<24)+(t<<16)+(e<<8)+o};$e.prototype.readBytes=function(r){var t=this.buffer.slice(this.pos,this.pos+r);return this.pos+=r,t};$e.prototype.readString=function(r){var t=this.readBytes(r);return String.fromCharCode.apply(null,t)};$e.prototype.readVarInt=function(){for(var r=0;!this.eof();){var t=this.readUInt8();if(t&128)r+=t&127,r<<=7;else return r+t}return r};$e.prototype.readChunk=function(){var r=this.readString(4),t=this.readUInt32(),e=this.readBytes(t);return{id:r,length:t,data:e}};OE.exports=aW});var BE=Pt((_Yt,LE)=>{function uW(r,t){if(typeof r!="object")throw"Invalid MIDI data";t=t||{};var e=r.header||{},o=r.tracks||[],n,s=o.length,a=new ce;for(lW(a,e,s),n=0;n<s;n++)pW(a,o[n],t);return a.buffer}function lW(r,t,e){var o=t.format==null?1:t.format,n=128;t.timeDivision?n=t.timeDivision:t.ticksPerFrame&&t.framesPerSecond?n=-(t.framesPerSecond&255)<<8|t.ticksPerFrame&255:t.ticksPerBeat&&(n=t.ticksPerBeat&32767);var s=new ce;s.writeUInt16(o),s.writeUInt16(e),s.writeUInt16(n),r.writeChunk("MThd",s.buffer)}function pW(r,t,e){var o=new ce,n,s=t.length,a=null;for(n=0;n<s;n++)(e.running===!1||!e.running&&!t[n].running)&&(a=null),a=mW(o,t[n],a,e.useByte9ForNoteOff);r.writeChunk("MTrk",o.buffer)}function mW(r,t,e,o){var n=t.type,s=t.deltaTime,a=t.text||"",i=t.data||[],c=null;switch(r.writeVarInt(s),n){case"sequenceNumber":r.writeUInt8(255),r.writeUInt8(0),r.writeVarInt(2),r.writeUInt16(t.number);break;case"text":r.writeUInt8(255),r.writeUInt8(1),r.writeVarInt(a.length),r.writeString(a);break;case"copyrightNotice":r.writeUInt8(255),r.writeUInt8(2),r.writeVarInt(a.length),r.writeString(a);break;case"trackName":r.writeUInt8(255),r.writeUInt8(3),r.writeVarInt(a.length),r.writeString(a);break;case"instrumentName":r.writeUInt8(255),r.writeUInt8(4),r.writeVarInt(a.length),r.writeString(a);break;case"lyrics":r.writeUInt8(255),r.writeUInt8(5),r.writeVarInt(a.length),r.writeString(a);break;case"marker":r.writeUInt8(255),r.writeUInt8(6),r.writeVarInt(a.length),r.writeString(a);break;case"cuePoint":r.writeUInt8(255),r.writeUInt8(7),r.writeVarInt(a.length),r.writeString(a);break;case"channelPrefix":r.writeUInt8(255),r.writeUInt8(32),r.writeVarInt(1),r.writeUInt8(t.channel);break;case"portPrefix":r.writeUInt8(255),r.writeUInt8(33),r.writeVarInt(1),r.writeUInt8(t.port);break;case"endOfTrack":r.writeUInt8(255),r.writeUInt8(47),r.writeVarInt(0);break;case"setTempo":r.writeUInt8(255),r.writeUInt8(81),r.writeVarInt(3),r.writeUInt24(t.microsecondsPerBeat);break;case"smpteOffset":r.writeUInt8(255),r.writeUInt8(84),r.writeVarInt(5);var u={24:0,25:32,29:64,30:96},l=t.hour&31|u[t.frameRate];r.writeUInt8(l),r.writeUInt8(t.min),r.writeUInt8(t.sec),r.writeUInt8(t.frame),r.writeUInt8(t.subFrame);break;case"timeSignature":r.writeUInt8(255),r.writeUInt8(88),r.writeVarInt(4),r.writeUInt8(t.numerator);var p=Math.floor(Math.log(t.denominator)/Math.LN2)&255;r.writeUInt8(p),r.writeUInt8(t.metronome),r.writeUInt8(t.thirtyseconds||8);break;case"keySignature":r.writeUInt8(255),r.writeUInt8(89),r.writeVarInt(2),r.writeInt8(t.key),r.writeUInt8(t.scale);break;case"sequencerSpecific":r.writeUInt8(255),r.writeUInt8(127),r.writeVarInt(i.length),r.writeBytes(i);break;case"unknownMeta":t.metatypeByte!=null&&(r.writeUInt8(255),r.writeUInt8(t.metatypeByte),r.writeVarInt(i.length),r.writeBytes(i));break;case"sysEx":r.writeUInt8(240),r.writeVarInt(i.length),r.writeBytes(i);break;case"endSysEx":r.writeUInt8(247),r.writeVarInt(i.length),r.writeBytes(i);break;case"noteOff":var m=o!==!1&&t.byte9||o&&t.velocity==0?144:128;c=m|t.channel,c!==e&&r.writeUInt8(c),r.writeUInt8(t.noteNumber),r.writeUInt8(t.velocity);break;case"noteOn":c=144|t.channel,c!==e&&r.writeUInt8(c),r.writeUInt8(t.noteNumber),r.writeUInt8(t.velocity);break;case"noteAftertouch":c=160|t.channel,c!==e&&r.writeUInt8(c),r.writeUInt8(t.noteNumber),r.writeUInt8(t.amount);break;case"controller":c=176|t.channel,c!==e&&r.writeUInt8(c),r.writeUInt8(t.controllerType),r.writeUInt8(t.value);break;case"programChange":c=192|t.channel,c!==e&&r.writeUInt8(c),r.writeUInt8(t.programNumber);break;case"channelAftertouch":c=208|t.channel,c!==e&&r.writeUInt8(c),r.writeUInt8(t.amount);break;case"pitchBend":c=224|t.channel,c!==e&&r.writeUInt8(c);var f=8192+t.value,d=f&127,g=f>>7&127;r.writeUInt8(d),r.writeUInt8(g);break;default:throw"Unrecognized event type: "+n}return c}function ce(){this.buffer=[]}ce.prototype.writeUInt8=function(r){this.buffer.push(r&255)};ce.prototype.writeInt8=ce.prototype.writeUInt8;ce.prototype.writeUInt16=function(r){var t=r>>8&255,e=r&255;this.writeUInt8(t),this.writeUInt8(e)};ce.prototype.writeInt16=ce.prototype.writeUInt16;ce.prototype.writeUInt24=function(r){var t=r>>16&255,e=r>>8&255,o=r&255;this.writeUInt8(t),this.writeUInt8(e),this.writeUInt8(o)};ce.prototype.writeInt24=ce.prototype.writeUInt24;ce.prototype.writeUInt32=function(r){var t=r>>24&255,e=r>>16&255,o=r>>8&255,n=r&255;this.writeUInt8(t),this.writeUInt8(e),this.writeUInt8(o),this.writeUInt8(n)};ce.prototype.writeInt32=ce.prototype.writeUInt32;ce.prototype.writeBytes=function(r){this.buffer=this.buffer.concat(Array.prototype.slice.call(r,0))};ce.prototype.writeString=function(r){var t,e=r.length,o=[];for(t=0;t<e;t++)o.push(r.codePointAt(t));this.writeBytes(o)};ce.prototype.writeVarInt=function(r){if(r<0)throw"Cannot write negative variable-length integer";if(r<=127)this.writeUInt8(r);else{var t=r,e=[];for(e.push(t&127),t>>=7;t;){var o=t&127|128;e.push(o),t>>=7}this.writeBytes(e.reverse())}};ce.prototype.writeChunk=function(r,t){this.writeString(r),this.writeUInt32(t.length),this.writeBytes(t)};LE.exports=uW});var wg=Pt(Sg=>{Sg.parseMidi=PE();Sg.writeMidi=BE()});var Ig=Pt(zi=>{"use strict";Object.defineProperty(zi,"__esModule",{value:!0});zi.insert=zi.search=void 0;function ME(r,t,e){e===void 0&&(e="ticks");var o=0,n=r.length,s=n;if(n>0&&r[n-1][e]<=t)return n-1;for(;o<s;){var a=Math.floor(o+(s-o)/2),i=r[a],c=r[a+1];if(i[e]===t){for(var u=a;u<r.length;u++){var l=r[u];l[e]===t&&(a=u)}return a}else{if(i[e]<t&&c[e]>t)return a;i[e]>t?s=a:i[e]<t&&(o=a+1)}}return-1}zi.search=ME;function fW(r,t,e){if(e===void 0&&(e="ticks"),r.length){var o=ME(r,t[e],e);r.splice(o+1,0,t)}else r.push(t)}zi.insert=fW});var ef=Pt(hs=>{"use strict";Object.defineProperty(hs,"__esModule",{value:!0});hs.Header=hs.keySignatureKeys=void 0;var vg=Ig(),tf=new WeakMap;hs.keySignatureKeys=["Cb","Gb","Db","Ab","Eb","Bb","F","C","G","D","A","E","B","F#","C#"];var dW=(function(){function r(t){var e=this;if(this.tempos=[],this.timeSignatures=[],this.keySignatures=[],this.meta=[],this.name="",tf.set(this,480),t){tf.set(this,t.header.ticksPerBeat),t.tracks.forEach(function(n){n.forEach(function(s){s.meta&&(s.type==="timeSignature"?e.timeSignatures.push({ticks:s.absoluteTime,timeSignature:[s.numerator,s.denominator]}):s.type==="setTempo"?e.tempos.push({bpm:6e7/s.microsecondsPerBeat,ticks:s.absoluteTime}):s.type==="keySignature"&&e.keySignatures.push({key:hs.keySignatureKeys[s.key+7],scale:s.scale===0?"major":"minor",ticks:s.absoluteTime}))})});var o=0;t.tracks[0].forEach(function(n){o+=n.deltaTime,n.meta&&(n.type==="trackName"?e.name=n.text:(n.type==="text"||n.type==="cuePoint"||n.type==="marker"||n.type==="lyrics")&&e.meta.push({text:n.text,ticks:o,type:n.type}))}),this.update()}}return r.prototype.update=function(){var t=this,e=0,o=0;this.tempos.sort(function(n,s){return n.ticks-s.ticks}),this.tempos.forEach(function(n,s){var a=s>0?t.tempos[s-1].bpm:t.tempos[0].bpm,i=n.ticks/t.ppq-o,c=60/a*i;n.time=c+e,e=n.time,o+=i}),this.timeSignatures.sort(function(n,s){return n.ticks-s.ticks}),this.timeSignatures.forEach(function(n,s){var a=s>0?t.timeSignatures[s-1]:t.timeSignatures[0],i=(n.ticks-a.ticks)/t.ppq,c=i/a.timeSignature[0]/(a.timeSignature[1]/4);a.measures=a.measures||0,n.measures=c+a.measures})},r.prototype.ticksToSeconds=function(t){var e=(0,vg.search)(this.tempos,t);if(e!==-1){var o=this.tempos[e],n=o.time,s=(t-o.ticks)/this.ppq;return n+60/o.bpm*s}else{var a=t/this.ppq;return 60/120*a}},r.prototype.ticksToMeasures=function(t){var e=(0,vg.search)(this.timeSignatures,t);if(e!==-1){var o=this.timeSignatures[e],n=(t-o.ticks)/this.ppq;return o.measures+n/(o.timeSignature[0]/o.timeSignature[1])/4}else return t/this.ppq/4},Object.defineProperty(r.prototype,"ppq",{get:function(){return tf.get(this)},enumerable:!1,configurable:!0}),r.prototype.secondsToTicks=function(t){var e=(0,vg.search)(this.tempos,t,"time");if(e!==-1){var o=this.tempos[e],n=o.time,s=t-n,a=s/(60/o.bpm);return Math.round(o.ticks+a*this.ppq)}else{var i=t/.5;return Math.round(i*this.ppq)}},r.prototype.toJSON=function(){return{keySignatures:this.keySignatures,meta:this.meta,name:this.name,ppq:this.ppq,tempos:this.tempos.map(function(t){return{bpm:t.bpm,ticks:t.ticks}}),timeSignatures:this.timeSignatures}},r.prototype.fromJSON=function(t){this.name=t.name,this.tempos=t.tempos.map(function(e){return Object.assign({},e)}),this.timeSignatures=t.timeSignatures.map(function(e){return Object.assign({},e)}),this.keySignatures=t.keySignatures.map(function(e){return Object.assign({},e)}),this.meta=t.meta.map(function(e){return Object.assign({},e)}),tf.set(this,t.ppq),this.update()},r.prototype.setTempo=function(t){this.tempos=[{bpm:t,ticks:0}],this.update()},r})();hs.Header=dW});var kg=Pt(cr=>{"use strict";Object.defineProperty(cr,"__esModule",{value:!0});cr.ControlChange=cr.controlChangeIds=cr.controlChangeNames=void 0;cr.controlChangeNames={1:"modulationWheel",2:"breath",4:"footController",5:"portamentoTime",7:"volume",8:"balance",10:"pan",64:"sustain",65:"portamentoTime",66:"sostenuto",67:"softPedal",68:"legatoFootswitch",84:"portamentoControl"};cr.controlChangeIds=Object.keys(cr.controlChangeNames).reduce(function(r,t){return r[cr.controlChangeNames[t]]=t,r},{});var Ng=new WeakMap,VE=new WeakMap,hW=(function(){function r(t,e){Ng.set(this,e),VE.set(this,t.controllerType),this.ticks=t.absoluteTime,this.value=t.value}return Object.defineProperty(r.prototype,"number",{get:function(){return VE.get(this)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"name",{get:function(){return cr.controlChangeNames[this.number]?cr.controlChangeNames[this.number]:null},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"time",{get:function(){var t=Ng.get(this);return t.ticksToSeconds(this.ticks)},set:function(t){var e=Ng.get(this);this.ticks=e.secondsToTicks(t)},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{number:this.number,ticks:this.ticks,time:this.time,value:this.value}},r})();cr.ControlChange=hW});var UE=Pt(of=>{"use strict";Object.defineProperty(of,"__esModule",{value:!0});of.createControlChanges=void 0;var rf=kg();function gW(){return new Proxy({},{get:function(r,t){if(r[t])return r[t];if(rf.controlChangeIds.hasOwnProperty(t))return r[rf.controlChangeIds[t]]},set:function(r,t,e){return rf.controlChangeIds.hasOwnProperty(t)?r[rf.controlChangeIds[t]]=e:r[t]=e,!0}})}of.createControlChanges=gW});var zE=Pt(nf=>{"use strict";Object.defineProperty(nf,"__esModule",{value:!0});nf.PitchBend=void 0;var Eg=new WeakMap,xW=(function(){function r(t,e){Eg.set(this,e),this.ticks=t.absoluteTime,this.value=t.value}return Object.defineProperty(r.prototype,"time",{get:function(){var t=Eg.get(this);return t.ticksToSeconds(this.ticks)},set:function(t){var e=Eg.get(this);this.ticks=e.secondsToTicks(t)},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{ticks:this.ticks,time:this.time,value:this.value}},r})();nf.PitchBend=xW});var WE=Pt(Ao=>{"use strict";Object.defineProperty(Ao,"__esModule",{value:!0});Ao.DrumKitByPatchID=Ao.InstrumentFamilyByID=Ao.instrumentByPatchID=void 0;Ao.instrumentByPatchID=["acoustic grand piano","bright acoustic piano","electric grand piano","honky-tonk piano","electric piano 1","electric piano 2","harpsichord","clavi","celesta","glockenspiel","music box","vibraphone","marimba","xylophone","tubular bells","dulcimer","drawbar organ","percussive organ","rock organ","church organ","reed organ","accordion","harmonica","tango accordion","acoustic guitar (nylon)","acoustic guitar (steel)","electric guitar (jazz)","electric guitar (clean)","electric guitar (muted)","overdriven guitar","distortion guitar","guitar harmonics","acoustic bass","electric bass (finger)","electric bass (pick)","fretless bass","slap bass 1","slap bass 2","synth bass 1","synth bass 2","violin","viola","cello","contrabass","tremolo strings","pizzicato strings","orchestral harp","timpani","string ensemble 1","string ensemble 2","synthstrings 1","synthstrings 2","choir aahs","voice oohs","synth voice","orchestra hit","trumpet","trombone","tuba","muted trumpet","french horn","brass section","synthbrass 1","synthbrass 2","soprano sax","alto sax","tenor sax","baritone sax","oboe","english horn","bassoon","clarinet","piccolo","flute","recorder","pan flute","blown bottle","shakuhachi","whistle","ocarina","lead 1 (square)","lead 2 (sawtooth)","lead 3 (calliope)","lead 4 (chiff)","lead 5 (charang)","lead 6 (voice)","lead 7 (fifths)","lead 8 (bass + lead)","pad 1 (new age)","pad 2 (warm)","pad 3 (polysynth)","pad 4 (choir)","pad 5 (bowed)","pad 6 (metallic)","pad 7 (halo)","pad 8 (sweep)","fx 1 (rain)","fx 2 (soundtrack)","fx 3 (crystal)","fx 4 (atmosphere)","fx 5 (brightness)","fx 6 (goblins)","fx 7 (echoes)","fx 8 (sci-fi)","sitar","banjo","shamisen","koto","kalimba","bag pipe","fiddle","shanai","tinkle bell","agogo","steel drums","woodblock","taiko drum","melodic tom","synth drum","reverse cymbal","guitar fret noise","breath noise","seashore","bird tweet","telephone ring","helicopter","applause","gunshot"];Ao.InstrumentFamilyByID=["piano","chromatic percussion","organ","guitar","bass","strings","ensemble","brass","reed","pipe","synth lead","synth pad","synth effects","world","percussive","sound effects"];Ao.DrumKitByPatchID={0:"standard kit",8:"room kit",16:"power kit",24:"electronic kit",25:"tr-808 kit",32:"jazz kit",40:"brush kit",48:"orchestra kit",56:"sound fx kit"}});var HE=Pt(af=>{"use strict";Object.defineProperty(af,"__esModule",{value:!0});af.Instrument=void 0;var sf=WE(),GE=new WeakMap,yW=(function(){function r(t,e){if(this.number=0,GE.set(this,e),this.number=0,t){var o=t.find(function(n){return n.type==="programChange"});o&&(this.number=o.programNumber)}}return Object.defineProperty(r.prototype,"name",{get:function(){return this.percussion?sf.DrumKitByPatchID[this.number]:sf.instrumentByPatchID[this.number]},set:function(t){var e=sf.instrumentByPatchID.indexOf(t);e!==-1&&(this.number=e)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"family",{get:function(){return this.percussion?"drums":sf.InstrumentFamilyByID[Math.floor(this.number/8)]},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"percussion",{get:function(){var t=GE.get(this);return t.channel===9},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{family:this.family,number:this.number,name:this.name}},r.prototype.fromJSON=function(t){this.number=t.number},r})();af.Instrument=yW});var KE=Pt(cf=>{"use strict";Object.defineProperty(cf,"__esModule",{value:!0});cf.Note=void 0;function bW(r){var t=Math.floor(r/12)-1;return qE(r)+t.toString()}function qE(r){var t=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],e=r%12;return t[e]}function CW(r){var t=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"];return t.indexOf(r)}var TW=(function(){var r=/^([a-g]{1}(?:b|#|x|bb)?)(-?[0-9]+)/i,t={cbb:-2,cb:-1,c:0,"c#":1,cx:2,dbb:0,db:1,d:2,"d#":3,dx:4,ebb:2,eb:3,e:4,"e#":5,ex:6,fbb:3,fb:4,f:5,"f#":6,fx:7,gbb:5,gb:6,g:7,"g#":8,gx:9,abb:7,ab:8,a:9,"a#":10,ax:11,bbb:9,bb:10,b:11,"b#":12,bx:13};return function(e){var o=r.exec(e),n=o[1],s=o[2],a=t[n.toLowerCase()];return a+(parseInt(s,10)+1)*12}})(),Wi=new WeakMap,SW=(function(){function r(t,e,o){Wi.set(this,o),this.midi=t.midi,this.velocity=t.velocity,this.noteOffVelocity=e.velocity,this.ticks=t.ticks,this.durationTicks=e.ticks-t.ticks}return Object.defineProperty(r.prototype,"name",{get:function(){return bW(this.midi)},set:function(t){this.midi=TW(t)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"octave",{get:function(){return Math.floor(this.midi/12)-1},set:function(t){var e=t-this.octave;this.midi+=e*12},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"pitch",{get:function(){return qE(this.midi)},set:function(t){this.midi=12*(this.octave+1)+CW(t)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"duration",{get:function(){var t=Wi.get(this);return t.ticksToSeconds(this.ticks+this.durationTicks)-t.ticksToSeconds(this.ticks)},set:function(t){var e=Wi.get(this),o=e.secondsToTicks(this.time+t);this.durationTicks=o-this.ticks},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"time",{get:function(){var t=Wi.get(this);return t.ticksToSeconds(this.ticks)},set:function(t){var e=Wi.get(this);this.ticks=e.secondsToTicks(t)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"bars",{get:function(){var t=Wi.get(this);return t.ticksToMeasures(this.ticks)},enumerable:!1,configurable:!0}),r.prototype.toJSON=function(){return{duration:this.duration,durationTicks:this.durationTicks,midi:this.midi,name:this.name,ticks:this.ticks,time:this.time,velocity:this.velocity}},r})();cf.Note=SW});var Rg=Pt(lf=>{"use strict";Object.defineProperty(lf,"__esModule",{value:!0});lf.Track=void 0;var $g=Ig(),wW=kg(),IW=UE(),vW=zE(),jE=HE(),NW=KE(),uf=new WeakMap,kW=(function(){function r(t,e){var o=this;if(this.name="",this.notes=[],this.controlChanges=(0,IW.createControlChanges)(),this.pitchBends=[],uf.set(this,e),t){var n=t.find(function(m){return m.type==="trackName"});this.name=n?n.text:""}if(this.instrument=new jE.Instrument(t,this),this.channel=0,t){for(var s=t.filter(function(m){return m.type==="noteOn"}),a=t.filter(function(m){return m.type==="noteOff"}),i=function(){var m=s.shift();c.channel=m.channel;var f=a.findIndex(function(g){return g.noteNumber===m.noteNumber&&g.absoluteTime>=m.absoluteTime});if(f!==-1){var d=a.splice(f,1)[0];c.addNote({durationTicks:d.absoluteTime-m.absoluteTime,midi:m.noteNumber,noteOffVelocity:d.velocity/127,ticks:m.absoluteTime,velocity:m.velocity/127})}},c=this;s.length;)i();var u=t.filter(function(m){return m.type==="controller"});u.forEach(function(m){o.addCC({number:m.controllerType,ticks:m.absoluteTime,value:m.value/127})});var l=t.filter(function(m){return m.type==="pitchBend"});l.forEach(function(m){o.addPitchBend({ticks:m.absoluteTime,value:m.value/Math.pow(2,13)})});var p=t.find(function(m){return m.type==="endOfTrack"});this.endOfTrackTicks=p!==void 0?p.absoluteTime:void 0}}return r.prototype.addNote=function(t){var e=uf.get(this),o=new NW.Note({midi:0,ticks:0,velocity:1},{ticks:0,velocity:0},e);return Object.assign(o,t),(0,$g.insert)(this.notes,o,"ticks"),this},r.prototype.addCC=function(t){var e=uf.get(this),o=new wW.ControlChange({controllerType:t.number},e);return delete t.number,Object.assign(o,t),Array.isArray(this.controlChanges[o.number])||(this.controlChanges[o.number]=[]),(0,$g.insert)(this.controlChanges[o.number],o,"ticks"),this},r.prototype.addPitchBend=function(t){var e=uf.get(this),o=new vW.PitchBend({},e);return Object.assign(o,t),(0,$g.insert)(this.pitchBends,o,"ticks"),this},Object.defineProperty(r.prototype,"duration",{get:function(){if(!this.notes.length)return 0;for(var t=this.notes[this.notes.length-1].time+this.notes[this.notes.length-1].duration,e=0;e<this.notes.length-1;e++){var o=this.notes[e].time+this.notes[e].duration;t<o&&(t=o)}return t},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"durationTicks",{get:function(){if(!this.notes.length)return 0;for(var t=this.notes[this.notes.length-1].ticks+this.notes[this.notes.length-1].durationTicks,e=0;e<this.notes.length-1;e++){var o=this.notes[e].ticks+this.notes[e].durationTicks;t<o&&(t=o)}return t},enumerable:!1,configurable:!0}),r.prototype.fromJSON=function(t){var e=this;this.name=t.name,this.channel=t.channel,this.instrument=new jE.Instrument(void 0,this),this.instrument.fromJSON(t.instrument),t.endOfTrackTicks!==void 0&&(this.endOfTrackTicks=t.endOfTrackTicks);for(var o in t.controlChanges)t.controlChanges[o]&&t.controlChanges[o].forEach(function(n){e.addCC({number:n.number,ticks:n.ticks,value:n.value})});t.notes.forEach(function(n){e.addNote({durationTicks:n.durationTicks,midi:n.midi,ticks:n.ticks,velocity:n.velocity})})},r.prototype.toJSON=function(){for(var t={},e=0;e<127;e++)this.controlChanges.hasOwnProperty(e)&&(t[e]=this.controlChanges[e].map(function(n){return n.toJSON()}));var o={channel:this.channel,controlChanges:t,pitchBends:this.pitchBends.map(function(n){return n.toJSON()}),instrument:this.instrument.toJSON(),name:this.name,notes:this.notes.map(function(n){return n.toJSON()})};return this.endOfTrackTicks!==void 0&&(o.endOfTrackTicks=this.endOfTrackTicks),o},r})();lf.Track=kW});var YE=Pt(Fg=>{"use strict";Object.defineProperty(Fg,"__esModule",{value:!0});function EW(r){var t=[];return XE(r,t),t}Fg.flatten=EW;function XE(r,t){for(var e=0;e<r.length;e++){var o=r[e];Array.isArray(o)?XE(o,t):t.push(o)}}});var ZE=Pt(Gi=>{"use strict";var _o=Gi&&Gi.__spreadArray||function(r,t,e){if(e||arguments.length===2)for(var o=0,n=t.length,s;o<n;o++)(s||!(o in t))&&(s||(s=Array.prototype.slice.call(t,0,o)),s[o]=t[o]);return r.concat(s||Array.prototype.slice.call(t))};Object.defineProperty(Gi,"__esModule",{value:!0});Gi.encode=void 0;var $W=wg(),RW=ef(),FW=YE();function AW(r,t){return[{absoluteTime:r.ticks,channel:t,deltaTime:0,noteNumber:r.midi,type:"noteOn",velocity:Math.floor(r.velocity*127)},{absoluteTime:r.ticks+r.durationTicks,channel:t,deltaTime:0,noteNumber:r.midi,type:"noteOff",velocity:Math.floor(r.noteOffVelocity*127)}]}function _W(r){return(0,FW.flatten)(r.notes.map(function(t){return AW(t,r.channel)}))}function DW(r,t){return{absoluteTime:r.ticks,channel:t,controllerType:r.number,deltaTime:0,type:"controller",value:Math.floor(r.value*127)}}function OW(r){for(var t=[],e=0;e<127;e++)r.controlChanges.hasOwnProperty(e)&&r.controlChanges[e].forEach(function(o){t.push(DW(o,r.channel))});return t}function PW(r,t){return{absoluteTime:r.ticks,channel:t,deltaTime:0,type:"pitchBend",value:r.value}}function LW(r){var t=[];return r.pitchBends.forEach(function(e){t.push(PW(e,r.channel))}),t}function BW(r){return{absoluteTime:0,channel:r.channel,deltaTime:0,programNumber:r.instrument.number,type:"programChange"}}function MW(r){return{absoluteTime:0,deltaTime:0,meta:!0,text:r,type:"trackName"}}function VW(r){return{absoluteTime:r.ticks,deltaTime:0,meta:!0,microsecondsPerBeat:Math.floor(6e7/r.bpm),type:"setTempo"}}function UW(r){return{absoluteTime:r.ticks,deltaTime:0,denominator:r.timeSignature[1],meta:!0,metronome:24,numerator:r.timeSignature[0],thirtyseconds:8,type:"timeSignature"}}function zW(r){var t=RW.keySignatureKeys.indexOf(r.key);return{absoluteTime:r.ticks,deltaTime:0,key:t+7,meta:!0,scale:r.scale==="major"?0:1,type:"keySignature"}}function WW(r){return{absoluteTime:r.ticks,deltaTime:0,meta:!0,text:r.text,type:r.type}}function GW(r){var t={header:{format:1,numTracks:r.tracks.length+1,ticksPerBeat:r.header.ppq},tracks:_o([_o(_o(_o(_o([{absoluteTime:0,deltaTime:0,meta:!0,text:r.header.name,type:"trackName"}],r.header.keySignatures.map(function(e){return zW(e)}),!0),r.header.meta.map(function(e){return WW(e)}),!0),r.header.tempos.map(function(e){return VW(e)}),!0),r.header.timeSignatures.map(function(e){return UW(e)}),!0)],r.tracks.map(function(e){return _o(_o(_o([MW(e.name),BW(e)],_W(e),!0),OW(e),!0),LW(e),!0)}),!0)};return t.tracks=t.tracks.map(function(e){e=e.sort(function(n,s){return n.absoluteTime-s.absoluteTime});var o=0;return e.forEach(function(n){n.deltaTime=n.absoluteTime-o,o=n.absoluteTime,delete n.absoluteTime}),e.push({deltaTime:0,meta:!0,type:"endOfTrack"}),e}),new Uint8Array((0,$W.writeMidi)(t))}Gi.encode=GW});var JE=Pt(ur=>{"use strict";var HW=ur&&ur.__awaiter||function(r,t,e,o){function n(s){return s instanceof e?s:new e(function(a){a(s)})}return new(e||(e=Promise))(function(s,a){function i(l){try{u(o.next(l))}catch(p){a(p)}}function c(l){try{u(o.throw(l))}catch(p){a(p)}}function u(l){l.done?s(l.value):n(l.value).then(i,c)}u((o=o.apply(r,t||[])).next())})},qW=ur&&ur.__generator||function(r,t){var e={label:0,sent:function(){if(s[0]&1)throw s[1];return s[1]},trys:[],ops:[]},o,n,s,a;return a={next:i(0),throw:i(1),return:i(2)},typeof Symbol=="function"&&(a[Symbol.iterator]=function(){return this}),a;function i(u){return function(l){return c([u,l])}}function c(u){if(o)throw new TypeError("Generator is already executing.");for(;e;)try{if(o=1,n&&(s=u[0]&2?n.return:u[0]?n.throw||((s=n.return)&&s.call(n),0):n.next)&&!(s=s.call(n,u[1])).done)return s;switch(n=0,s&&(u=[u[0]&2,s.value]),u[0]){case 0:case 1:s=u;break;case 4:return e.label++,{value:u[1],done:!1};case 5:e.label++,n=u[1],u=[0];continue;case 7:u=e.ops.pop(),e.trys.pop();continue;default:if(s=e.trys,!(s=s.length>0&&s[s.length-1])&&(u[0]===6||u[0]===2)){e=0;continue}if(u[0]===3&&(!s||u[1]>s[0]&&u[1]<s[3])){e.label=u[1];break}if(u[0]===6&&e.label<s[1]){e.label=s[1],s=u;break}if(s&&e.label<s[2]){e.label=s[2],e.ops.push(u);break}s[2]&&e.ops.pop(),e.trys.pop();continue}u=t.call(r,e)}catch(l){u=[6,l],n=0}finally{o=s=0}if(u[0]&5)throw u[1];return{value:u[0]?u[1]:void 0,done:!0}}};Object.defineProperty(ur,"__esModule",{value:!0});ur.Header=ur.Track=ur.Midi=void 0;var KW=wg(),QE=ef(),Ag=Rg(),jW=ZE(),XW=(function(){function r(t){var e=this,o=null;if(t){var n=t instanceof ArrayBuffer?new Uint8Array(t):t;o=(0,KW.parseMidi)(n),o.tracks.forEach(function(s){var a=0;s.forEach(function(i){a+=i.deltaTime,i.absoluteTime=a})}),o.tracks=QW(o.tracks)}this.header=new QE.Header(o),this.tracks=[],t&&(this.tracks=o.tracks.map(function(s){return new Ag.Track(s,e.header)}),o.header.format===1&&this.tracks[0].duration===0&&this.tracks.shift())}return r.fromUrl=function(t){return HW(this,void 0,void 0,function(){var e,o;return qW(this,function(n){switch(n.label){case 0:return[4,fetch(t)];case 1:return e=n.sent(),e.ok?[4,e.arrayBuffer()]:[3,3];case 2:return o=n.sent(),[2,new r(o)];case 3:throw new Error("Could not load '".concat(t,"'"))}})})},Object.defineProperty(r.prototype,"name",{get:function(){return this.header.name},set:function(t){this.header.name=t},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"duration",{get:function(){var t=this.tracks.map(function(e){return e.duration});return Math.max.apply(Math,t)},enumerable:!1,configurable:!0}),Object.defineProperty(r.prototype,"durationTicks",{get:function(){var t=this.tracks.map(function(e){return e.durationTicks});return Math.max.apply(Math,t)},enumerable:!1,configurable:!0}),r.prototype.addTrack=function(){var t=new Ag.Track(void 0,this.header);return this.tracks.push(t),t},r.prototype.toArray=function(){return(0,jW.encode)(this)},r.prototype.toJSON=function(){return{header:this.header.toJSON(),tracks:this.tracks.map(function(t){return t.toJSON()})}},r.prototype.fromJSON=function(t){var e=this;this.header=new QE.Header,this.header.fromJSON(t.header),this.tracks=t.tracks.map(function(o){var n=new Ag.Track(void 0,e.header);return n.fromJSON(o),n})},r.prototype.clone=function(){var t=new r;return t.fromJSON(this.toJSON()),t},r})();ur.Midi=XW;var YW=Rg();Object.defineProperty(ur,"Track",{enumerable:!0,get:function(){return YW.Track}});var ZW=ef();Object.defineProperty(ur,"Header",{enumerable:!0,get:function(){return ZW.Header}});function QW(r){for(var t=[],e=0;e<r.length;e++)for(var o=t.length,n=new Map,s=Array(16).fill(0),a=0,i=r[e];a<i.length;a++){var c=i[a],u=o,l=c.channel;if(l!==void 0){c.type==="programChange"&&(s[l]=c.programNumber);var p=s[l],m="".concat(p," ").concat(l);n.has(m)?u=n.get(m):(u=o+n.size,n.set(m,u))}t[u]||t.push([]),t[u].push(c)}return t}});var Oo=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},Mr=class{refCount(t){return Me("refCount")}incRef(t){return Me("incRef")}timerAvailable(){return!0}time(t){return Me("time")}read(t){return Me("read")}readSync(t){return Me("readSync")}readToGPU(t,e){return Me("readToGPU")}numDataIds(){return Me("numDataIds")}disposeData(t,e){return Me("disposeData")}write(t,e,o){return Me("write")}move(t,e,o,n,s){return Me("move")}memory(){return Me("memory")}floatPrecision(){return Me("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Me("dispose")}};function Me(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function Bg(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,Yc(r,t,e)}function h$(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,Yc(r,e,o),Yc(t,e,o)}function gs(r,t,e){return Math.max(r,Math.min(t,e))}function g$(r){return r%2===0?r:r+1}function Yc(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function x$(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function y$(r,t){let e=Math.random();return t*e+(1-e)*r}function b$(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function E(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function jt(r,t,e=""){E(Ke(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function Ve(r){E(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function no(r,t=[],e=!1){if(t==null&&(t=[]),Array.isArray(r)||Re(r)&&!e)for(let o=0;o<r.length;++o)no(r[o],t,e);else t.push(r);return t}function yt(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function C$(r){return r.length===0}function Ke(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function Vr(r){return r%1===0}function T$(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function S$(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function w$(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return Bg(t),t}function Lo(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function I$(r,t=n=>0,e,o=setTimeout){return new Promise((n,s)=>{let a=0,i=()=>{if(r()){n();return}a++;let c=t(a);if(e!=null&&a>=e){s();return}o(i,c)};i()})}function v$(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function so(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),E(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),E(r.every(o=>Vr(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function xf(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:so(t,r).sort(),a=0;for(let i=0;i<r.length;++i){if(s!=null){if(s[a]===i&&r[i]!==1)throw new Error(`Can't squeeze axis ${i} since its dim '${r[i]}' is not 1`);(s[a]==null||s[a]>i)&&r[i]===1&&(e.push(r[i]),o.push(i)),s[a]<=i&&a++}r[i]!==1&&(e.push(r[i]),o.push(i))}return{newShape:e,keptDims:o}}function yf(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else throw new Error(`Unknown data type ${r}`);return e}function bf(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function Cf(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function Tf(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function N$(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function Re(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}function Zc(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function Sf(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function xs(r){return typeof r=="string"||r instanceof String}function Mg(r){return typeof r=="boolean"}function Vg(r){return typeof r=="number"}function ys(r){return Array.isArray(r)?ys(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":Vg(r)?"float32":xs(r)?"string":Mg(r)?"bool":"float32"}function Qc(r){return!!(r&&r.constructor&&r.call&&r.apply)}function bs(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Cr(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function Ug(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let a=0;a<s;a++)n[a]=e[r+a]}else{let s=t[0],a=t.slice(1),i=a.reduce((c,u)=>c*u)*(o?2:1);for(let c=0;c<s;c++)n[c]=Ug(r+c*i,a,e,o)}return n}function Po(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return Ug(0,r,t,e)}function qi(r,t){let e=Cs(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function Cs(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function k$(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return Po(r,new Float32Array(e));if(t==="int32")return Po(r,new Int32Array(e));if(t==="bool")return Po(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Ki(r){r.forEach(t=>{E(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function E$(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function $$(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function ji(r){return r&&r.then&&typeof r.then=="function"}var zg="tfjsflags",Xi=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=F$,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(ji(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);zg in t&&t[zg].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=_$(n,s)})}};function F$(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(A$(t,o[0],o[1]),o.join("="))),t}function A$(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function _$(r,t){if(t=t.toLowerCase(),t==="true"||t==="false")return t==="true";if(`${+t}`===t)return+t;throw new Error(`Could not parse value flag value ${t} for flag ${r}.`)}function _(){return wf}var wf=null;function Wg(r){wf=r}var If;function vf(){if(If==null){let r;if(typeof self<"u")r=self;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");If=r}return If}function D$(){let r=vf();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function Yi(r,t){let e=D$();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var Bo="Acos",Mo="Acosh";var Ts="AddN";var Ss="ArgMax",ws="ArgMin",Vo="Asin",Uo="Asinh",zo="Atan",Wo="Atanh",Go="Atan2",Is="AvgPool",Jc="AvgPoolGrad",vs="AvgPool3D",tu="AvgPool3DGrad",Ns="BatchMatMul",ks="BatchToSpaceND",Es="Bincount";var $s="BroadcastArgs",ao="Cast",Ho="Ceil",qo="ClipByValue",Rs="Complex",Fs="ComplexAbs",As="Concat",_s="Conv2D",Ds="Conv2DBackpropFilter",Os="Conv2DBackpropInput",Ps="Conv3D",eu="Conv3DBackpropFilterV2",Ls="Conv3DBackpropInputV2";var Ko="Cosh",Bs="Cumprod",Ms="Cumsum",Vs="CropAndResize",Us="DenseBincount",zs="DepthToSpace",Ws="DepthwiseConv2dNative",Gs="DepthwiseConv2dNativeBackpropFilter",Hs="DepthwiseConv2dNativeBackpropInput",qs="Diag",Ks="Dilation2D",Nf="Dilation2DBackpropInput",kf="Dilation2DBackpropFilter",jo="RealDiv",js="Einsum";var ru="EluGrad";var Xo="Equal";var Xs="ExpandDims",Yo="Expm1";var Ys="Fill",Zs="FlipLeftRight",Zo="Floor",Qo="FloorDiv",Qs="FusedBatchNorm",Js="GatherV2",ta="GatherNd",Jo="Greater",tn="GreaterEqual",io="Identity",ea="IFFT",ra="Imag",en="IsFinite",rn="IsInf",on="IsNan",oa="LeakyRelu",nn="Less",sn="LessEqual",na="LinSpace";var an="Log1p",cn="LogicalAnd",un="LogicalNot",ln="LogicalOr";var ou="LRNGrad";var pn="Maximum",sa="MaxPool",nu="MaxPoolGrad",aa="MaxPool3D",su="MaxPool3DGrad",ia="MaxPoolWithArgmax",ca="Mean";var mn="Minimum",ua="MirrorPad";var la="Multinomial",fn="Multiply";var dn="NotEqual",pa="NonMaxSuppressionV3",ma="NonMaxSuppressionV4",fa="NonMaxSuppressionV5",da="OnesLike",ha="OneHot",ga="Pack",xa="PadV2";var ya="Prelu",ba="Prod",Ca="RaggedGather",Ta="RaggedTensorToTensor",Sa="Range",wa="Real",hn="Reciprocal",gn="Relu",Ia="Reshape",va="ResizeNearestNeighbor",au="ResizeNearestNeighborGrad",Na="ResizeBilinear",iu="ResizeBilinearGrad",xn="Relu6",ka="Reverse",yn="Round",bn="Rsqrt",Ea="ScatterNd",$a="SearchSorted",Ra="Select",Cn="Selu",Fa="Slice";var Tn="Sinh",Sn="Sign",wn="Sigmoid",In="Softplus",vn="Sqrt";var Aa="SpaceToBatchND",_a="SplitV",Da="Softmax",Oa="SparseFillEmptyRows",Pa="SparseReshape",La="SparseSegmentMean",Ba="SparseSegmentSum",Ma="SparseToDense",Nn="SquaredDifference",cu="Square",Va="StridedSlice",Ua="StringNGrams",za="StringSplit",Wa="StringToHashBucketFast";var kn="Tanh",co="Tile",Ga="TopK",Ha="Transform",uo="Transpose",qa="Unique",Ka="Unpack",ja="UnsortedSegmentSum";var Xa="ZerosLike",En="Step",Gg="FromPixels",Ya="RotateWithOffset",$n="_FusedMatMul",Rn="FusedConv2D",Fn="FusedDepthwiseConv2D";function Ur(...r){_().getBool("IS_TEST")||_().getBool("PROD")||console.warn(...r)}function O$(...r){_().getBool("IS_TEST")||_().getBool("PROD")||console.log(...r)}var uu=Yi("kernelRegistry",()=>new Map),P$=Yi("gradRegistry",()=>new Map);function Ef(r,t){let e=qg(r,t);return uu.get(e)}function $f(r){return P$.get(r)}function Rf(r){let t=uu.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,a]=n,[i]=s.split("_");i===r&&e.push(a)}return e}function lu(r){let{kernelName:t,backendName:e}=r,o=qg(t,e);uu.has(o)&&Ur(`The kernel '${t}' for backend '${e}' is already registered`),uu.set(o,r)}function qg(r,t){return`${t}_${r}`}var y={};Ft(y,{arraysEqual:()=>Ke,assert:()=>E,assertNonNegativeIntegerDimensions:()=>Ki,assertNonNull:()=>Ve,assertShapesMatch:()=>jt,bytesFromStringArray:()=>Sf,bytesPerElement:()=>Zc,checkConversionForErrors:()=>Cf,clamp:()=>gs,computeStrides:()=>Cr,createScalarValue:()=>W$,createShuffledIndices:()=>w$,decodeString:()=>ei,distSquared:()=>b$,encodeString:()=>ti,fetch:()=>H$,fingerPrint64:()=>z$,flatten:()=>no,getArrayFromDType:()=>bf,getTypedArrayFromDType:()=>yf,hasEncodingLoss:()=>N$,hexToLong:()=>Zi,indexToLoc:()=>$$,inferDtype:()=>ys,inferFromImplicitShape:()=>v$,isBoolean:()=>Mg,isFunction:()=>Qc,isInt:()=>Vr,isNumber:()=>Vg,isPromise:()=>ji,isScalarShape:()=>C$,isString:()=>xs,isTypedArray:()=>Re,isValidDtype:()=>Tf,locToIndex:()=>E$,makeOnesTypedArray:()=>qi,makeZerosNestedTypedArray:()=>k$,makeZerosTypedArray:()=>Cs,nearestDivisor:()=>bs,nearestLargerEven:()=>g$,now:()=>Pn,parseAxisParam:()=>so,randUniform:()=>y$,repeatedTry:()=>I$,rightPad:()=>Lo,shuffle:()=>Bg,shuffleCombo:()=>h$,sizeFromShape:()=>yt,sizeToSquarishShape:()=>S$,squeezeShape:()=>xf,sum:()=>x$,swap:()=>Yc,tanh:()=>T$,toNestedArray:()=>Po,toTypedArray:()=>Ja});var Df=Xc(ox());var On=Df.default||Df;function Zi(r){return On.fromString(r,!0,16)}var sx=Zi("c3a5c85c97cb3127"),Dn=Zi("b492b66fbe98f273"),be=Zi("9ae16a3b2f90404f");function _f(r){return r.xor(r.shru(47))}function ax(r,t,e){let o=r.slice(t,t+e);return On.fromBytes(Array.from(o),!0,!0)}function Lt(r,t){return ax(r,t,8)}function nx(r,t){return ax(r,t,4)}function ae(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function lo(r,t,e=Zi("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function B$(r,t,e,o,n,s){n=n.add(r),s=ae(s.add(n).add(o),21);let a=n;return n=n.add(t),n=n.add(e),s=s.add(ae(n,44)),[n.add(o),s.add(a)]}function mu(r,t,e,o){return B$(Lt(r,t),Lt(r,t+8),Lt(r,t+16),Lt(r,t+24),e,o)}function M$(r,t=r.length){if(t>=8){let e=be.add(t*2),o=Lt(r,0).add(be),n=Lt(r,t-8),s=ae(n,37).mul(e).add(o),a=ae(o,25).add(n).mul(e);return lo(s,a,e)}if(t>=4){let e=be.add(t*2),o=nx(r,0);return lo(o.shl(3).add(t),nx(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),a=t+(n<<2);return _f(be.mul(s).xor(sx.mul(a))).mul(be)}return be}function V$(r,t=r.length){let e=be.add(t*2),o=Lt(r,0).mul(Dn),n=Lt(r,8),s=Lt(r,t-8).mul(e),a=Lt(r,t-16).mul(be);return lo(ae(o.add(n),43).add(ae(s,30)).add(a),o.add(ae(n.add(be),18)).add(s),e)}function U$(r,t=r.length){let e=be.add(t*2),o=Lt(r,0).mul(be),n=Lt(r,8),s=Lt(r,t-8).mul(e),a=Lt(r,t-16).mul(be),i=ae(o.add(n),43).add(ae(s,30)).add(a),c=lo(i,o.add(ae(n.add(be),18)).add(s),e),u=Lt(r,16).mul(e),l=Lt(r,24),p=i.add(Lt(r,t-32)).mul(e),m=c.add(Lt(r,t-24)).mul(e);return lo(ae(u.add(l),43).add(ae(p,30)).add(m),u.add(ae(l.add(o),18)).add(p),e)}function z$(r,t=r.length){let e=On.fromNumber(81,!0);if(t<=32)return t<=16?M$(r,t):V$(r,t);if(t<=64)return U$(r,t);let o=e,n=e.mul(Dn).add(113),s=_f(n.mul(be).add(113)).mul(be),a=[On.UZERO,On.UZERO],i=[On.UZERO,On.UZERO];o=o.mul(be).add(Lt(r,0));let c=0,u=(t-1>>6)*64,l=u+(t-1&63)-63;do o=ae(o.add(n).add(a[0]).add(Lt(r,c+8)),37).mul(Dn),n=ae(n.add(a[1]).add(Lt(r,c+48)),42).mul(Dn),o=o.xor(i[1]),n=n.add(a[0]).add(Lt(r,c+40)),s=ae(s.add(i[0]),33).mul(Dn),a=mu(r,c,a[1].mul(Dn),o.add(i[0])),i=mu(r,c+32,s.add(i[1]),n.add(Lt(r,c+16))),[s,o]=[o,s],c+=64;while(c!==u);let p=Dn.add(s.and(255).shl(1));return c=l,i[0]=i[0].add(t-1&63),a[0]=a[0].add(i[0]),i[0]=i[0].add(a[0]),o=ae(o.add(n).add(a[0]).add(Lt(r,c+8)),37).mul(p),n=ae(n.add(a[1]).add(Lt(r,c+48)),42).mul(p),o=o.xor(i[1].mul(9)),n=n.add(a[0].mul(9).add(Lt(r,c+40))),s=ae(s.add(i[0]),33).mul(p),a=mu(r,c,a[1].mul(p),o.add(i[0])),i=mu(r,c+32,s.add(i[1]),n.add(Lt(r,c+16))),[s,o]=[o,s],lo(lo(a[0],i[0],p).add(_f(n).mul(sx)).add(s),lo(a[1],i[1],p).add(o),p)}function W$(r,t){return t==="string"?ti(r):Ja([r],t)}function G$(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function Ja(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=no(r)),_().getBool("DEBUG")&&Cf(r,t),G$(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function Pn(){return _().platform.now()}function H$(r,t){return _().platform.fetch(r,t)}function ti(r,t="utf-8"){return t=t||"utf-8",_().platform.encode(r,t)}function ei(r,t="utf-8"){return t=t||"utf-8",_().platform.decode(r,t)}var fu=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new Of)}profileKernel(t,e,o){let n,s=()=>{n=o()},a,i=Pn();if(this.backendTimer.timerAvailable())a=this.backendTimer.time(s);else{s();for(let u of n)u.dataSync();a=Promise.resolve({kernelMs:Pn()-i})}if(_().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let u=0;u<n.length;u++){let l=n[u];l.data().then(p=>{q$(p,l.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:a.then(u=>u.kernelMs),extraInfo:a.then(u=>u.getExtraProfileInfo!=null?u.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:a}=t;o.forEach(i=>{Promise.all([i.data(),n,a]).then(c=>{this.logger.logKernelProfile(e,i,c[0],c[1],s,c[2])})})}};function q$(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var Of=class{logKernelProfile(t,e,o,n,s,a){let i=typeof n=="number"?Lo(`${n}ms`,9):n.error,c=Lo(t,25),u=e.rank,l=e.size,p=Lo(e.shape.toString(),14),m="";for(let f in s){let d=s[f];if(d!=null){let g=d.shape||e.shape,h=g.length;m+=`${f}: ${h}D ${h>0?g:""} `}}console.log(`%c${c}	%c${i}	%c${u}D ${p}	%c${l}	%c${m}	%c${a}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function ix(r,t,e){let o={},n={};for(let c=0;c<t.length;c++)o[t[c].id]=!0;for(let c=0;c<r.length;c++){let u=r[c],l=u.inputs;for(let p in l){let m=l[p],f=!1;for(let d=0;d<t.length;d++)if(o[m.id]){u.outputs.forEach(g=>o[g.id]=!0),f=!0,n[u.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let a={};for(let c=r.length-1;c>=0;c--){let u=r[c],l=u.inputs;for(let p=0;p<u.outputs.length;p++)if(s[u.outputs[p].id]){for(let m in l)s[l[m].id]=!0,a[u.id]=!0;break}}let i=[];for(let c=0;c<r.length;c++){let u=r[c];if(n[u.id]&&a[u.id]){let l={};for(let m in u.inputs){let f=u.inputs[m];o[f.id]&&(l[m]=f)}let p=Object.assign({},u);p.inputs=l,p.outputs=u.outputs,i.push(p)}}return i}function cx(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],a=[];if(s.outputs.forEach(c=>{let u=r[c.id];u!=null?a.push(u):a.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let i=s.gradient(a);for(let c in s.inputs){if(!(c in i))throw new Error(`Cannot backprop through input ${c}. Available gradients found: ${Object.keys(i)}.`);let u=e(()=>i[c]());if(u.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${c} must have 'float32' dtype, but has '${u.dtype}'`);let l=s.inputs[c];if(!Ke(u.shape,l.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${c}' has shape '${u.shape}', which does not match the shape of the input '${l.shape}'`);if(r[l.id]==null)r[l.id]=u;else{let p=r[l.id];r[l.id]=o(p,u),p.dispose()}}}}var ux=20,Qi=3,Pf=7;function lx(r,t,e,o){let n=Cr(t),s=K$(r,t,e,n),a=t.length,i=du(r,t,e,n,s),c=["Tensor"];return o&&(c.push(`  dtype: ${e}`),c.push(`  rank: ${a}`),c.push(`  shape: [${t}]`),c.push("  values:")),c.push(i.map(u=>"    "+u).join(`
`)),c.join(`
`)}function K$(r,t,e,o){let n=yt(t),s=o[o.length-1],a=new Array(s).fill(0),i=t.length,c=e==="complex64"?tc(r):r;if(i>1)for(let u=0;u<n/s;u++){let l=u*s;for(let p=0;p<s;p++)a[p]=Math.max(a[p],Ji(c[l+p],0,e).length)}return a}function Ji(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(Pf))} + ${parseFloat(r[1].toFixed(Pf))}j`:xs(r)?o=`'${r}'`:e==="bool"?o=px(r):o=parseFloat(r.toFixed(Pf)).toString(),Lo(o,t)}function px(r){return r===0?"false":"true"}function du(r,t,e,o,n,s=!0){let a=e==="complex64"?2:1,i=t[0],c=t.length;if(c===0){if(e==="complex64"){let g=tc(r);return[Ji(g[0],0,e)]}return e==="bool"?[px(r[0])]:[r[0].toString()]}if(c===1){if(i>ux){let h=Qi*a,x=Array.from(r.slice(0,h)),b=Array.from(r.slice((i-Qi)*a,i*a));return e==="complex64"&&(x=tc(x),b=tc(b)),["["+x.map((S,w)=>Ji(S,n[w],e)).join(", ")+", ..., "+b.map((S,w)=>Ji(S,n[i-Qi+w],e)).join(", ")+"]"]}return["["+(e==="complex64"?tc(r):Array.from(r)).map((h,x)=>Ji(h,n[x],e)).join(", ")+"]"]}let u=t.slice(1),l=o.slice(1),p=o[0]*a,m=[];if(i>ux){for(let g=0;g<Qi;g++){let h=g*p,x=h+p;m.push(...du(r.slice(h,x),u,e,l,n,!1))}m.push("...");for(let g=i-Qi;g<i;g++){let h=g*p,x=h+p;m.push(...du(r.slice(h,x),u,e,l,n,g===i-1))}}else for(let g=0;g<i;g++){let h=g*p,x=h+p;m.push(...du(r.slice(h,x),u,e,l,n,g===i-1))}let f=c===2?",":"";m[0]="["+m[0]+f;for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let d=`,
`;for(let g=2;g<c;g++)d+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":d),m}function tc(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var Nt=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=yt(t),o!=null){let n=o.length;E(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||bf(e,this.size),this.strides=Cr(t)}set(t,...e){e.length===0&&(e=[0]),E(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return mr().makeTensor(this.values,this.shape,this.dtype)}},mr=null,ri=null,j$=null;function mx(r){mr=r}function fx(r){ri=r}function dx(r){j$=r}var Bt=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=yt(t),this.strides=Cr(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return ri.buffer(this.shape,this.dtype,t)}bufferSync(){return ri.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return Po(this.shape,t,this.dtype==="complex64")}arraySync(){return Po(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=mr().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>ei(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),mr().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=mr().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>ei(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await mr().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(mr().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return ri.print(this,t)}clone(){return this.throwIfDisposed(),ri.clone(this)}toString(t=!1){let e=this.dataSync();return lx(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),ri.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),mr().makeVariable(this,t,e,o)}};Object.defineProperty(Bt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function X$(){return Yi("Tensor",()=>Bt)}X$();var po=class extends Bt{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Ke(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);mr().disposeTensor(this),this.dataId=t.dataId,mr().incRef(this,null)}dispose(){mr().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(po,Symbol.hasInstance,{value:r=>r instanceof Bt&&r.assign!=null&&r.assign instanceof Function});var Lf;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Lf||(Lf={}));var Bf;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(Bf||(Bf={}));var Mf;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Mf||(Mf={}));var Vf;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(Vf||(Vf={}));var Uf;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Uf||(Uf={}));var Y$={float32:Vf,int32:Bf,bool:Mf,complex64:Uf};function Qt(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return Y$[r][t]}function Ln(r){return Qt(r,"int32")}function ft(r,t){if(r.dtype===t.dtype)return[r,t];let e=Qt(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function hx(r,t){E(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function hu(r){let t=[];return gx(r,t,new Set),t}function gx(r,t,e){if(r==null)return;if(r instanceof Bt){t.push(r);return}if(!Z$(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),gx(s,t,e))}}function Z$(r){return Array.isArray(r)||typeof r=="object"}function zf(r){return r.kernelName!=null}var gu=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},ec=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new gu}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(Ur(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new fu(this.backendInstance),!0}setupRegisteredKernels(){Rf(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Rf(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof Mr)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(a=>n<this.pendingBackendInitId?!1:(this.registry[t]=a,this.pendingBackendInit=null,!0)).catch(a=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,Ur(`Initialization of backend ${t} failed`),Ur(a.stack||a.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return Ur(`Initialization of backend ${t} failed`),Ur(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),a=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,a),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=k.runKernel(io,{x:t}),o={x:t},n=a=>({x:()=>{let i="float32",c={x:a},u={dtype:i};return k.runKernel(ao,c,u)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(Ef(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(c=>{s+=c.dtype==="complex64"?3:1});let a=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],i=n-e-s-a;if(i>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${i} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,a=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let i;this.backendName==null&&this.backend;let c,u=zf(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(zf(t)){let{kernelName:d,inputs:g,attrs:h}=t;this.backendName==null&&this.backend;let x=Ef(d,this.backendName);E(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),i=()=>{let b=this.backend.numDataIds();c=x.kernelFunc({inputs:g,attrs:h,backend:this.backend});let S=Array.isArray(c)?c:[c];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,b,S);let w=S.map(N=>N.rank!=null?N:this.makeTensorFromTensorInfo(N));if(n){let N=this.getTensorsForGradient(d,g,w);o=this.saveTensorsForBackwardMode(N)}return w}}else{let{forwardFunc:d}=t,g=h=>{n&&(o=h.map(x=>this.keep(this.clone(x))))};i=()=>{let h=this.backend.numDataIds();c=this.tidy(()=>d(this.backend,g));let x=Array.isArray(c)?c:[c];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(u,h,x),x}}let{inputs:l,attrs:p}=t,m=zf(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=i():(f=this.profiler.profileKernel(u,l,()=>i()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(u,l,e,m,o,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:u,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-a,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(l).map(d=>l[d]!=null?l[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(c)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=$f(t);if(n!=null){let s=n.inputsToSave||[],a=n.outputsToSave||[],i;n.saveAllInputs?(E(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),i=Object.keys(e).map(u=>e[u])):i=s.map(u=>e[u]);let c=o.filter((u,l)=>a[l]);return i.concat(c)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&xs(t[0])&&(s=t.map(c=>ti(c)));let a=n.write(s,e,o),i=new Bt(e,o,a,this.nextTensorId());if(this.trackTensor(i,n),o==="string"){let c=this.state.tensorInfo.get(a),u=Sf(s);this.state.numBytes+=u-c.bytes,c.bytes=u}return i}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,a=new Bt(n,s,o,this.nextTensorId());return this.trackTensor(a,e),a}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new po(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*Zc(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof po||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*Zc(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,a){let i={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},c=$f(t);c!=null&&(n=c.gradFunc),n!=null&&(i.gradient=u=>(u=u.map((l,p)=>{if(l==null){let m=o[p],f=Cs(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return l}),n(u.length>1?u:u[0],s,a))),this.state.activeTape.push(i)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=hu(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let a=this.state.activeScope.track[s];!a.kept&&!o.has(a.id)&&a.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(E(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));E(s instanceof Bt,()=>"The result y returned by f() must be a tensor.");let a=ix(this.state.activeTape,e,s);if(!n&&a.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let i={};i[s.id]=o??Q$(s.shape),cx(i,a,u=>this.tidy(u),J$);let c=e.map(u=>i[u.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(u=>{for(let l of u.saved)l.dispose()}),this.state.activeTape=null),{value:s,grads:c}})}customGrad(t){return E(Qc(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{E(e.every(i=>i instanceof Bt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((i,c)=>{n[c]=i});let s=(i,c)=>(o=t(...e,c),E(o.value instanceof Bt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),E(Qc(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),a=(i,c)=>{let u=o.gradFunc(i,c),l=Array.isArray(u)?u:[u];E(l.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),E(l.every(m=>m instanceof Bt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return l.forEach((m,f)=>{p[f]=()=>m}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:a,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=Pn(),o=await this.backend.time(t);return o.wallMs=Pn()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new gu;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};ec.nextTensorId=0;ec.nextVariableId=0;function Q$(r){let t=qi(yt(r),"float32");return k.makeTensor(t,r,"float32")}function Wf(){let r=vf();if(r._tfengine==null){let t=new Xi(r);r._tfengine=new ec(t)}return Wg(r._tfengine.ENV),mx(()=>r._tfengine),r._tfengine}var k=Wf();function J$(r,t){let e={a:r,b:t};return k.runKernel("Add",e)}var mo={};Ft(mo,{isBrowser:()=>Hf,isMobile:()=>r2,mockIsMobile:()=>e2});function t2(){return typeof navigator<"u"&&navigator!=null}var Gf;function e2(r){Gf=r}function r2(r){if(Gf!==void 0)return Gf;if(r||t2()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof self<"u"?self.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function Hf(){return typeof self<"u"&&self.document!=null||typeof WorkerGlobalScope<"u"}var _e=_();_e.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});_e.registerFlag("IS_BROWSER",()=>Hf());_e.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");_e.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));_e.registerFlag("PROD",()=>!1);_e.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>_e.getBool("DEBUG"));_e.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);_e.registerFlag("IS_TEST",()=>!1);_e.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>!0);_e.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);_e.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);_e.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);_e.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function ve(r,t){let e=r;if(Re(r))return t==="string"?[]:[r.length];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||Re(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&_().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&yx(r,o,[]),o}function yx(r,t,e){if(e=e||[],!Array.isArray(r)&&!Re(r)){E(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}E(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),E(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)yx(r[n],o,e.concat(n))}function xx(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function T(r,t,e,o="numeric"){if(r instanceof Bt)return xx(o,r.dtype,t,e),r;let n=ys(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),xx(o,n,t,e),r==null||!Re(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let c=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${c}'`)}let s=ve(r,n);!Re(r)&&!Array.isArray(r)&&(r=[r]);let i=n!=="string"?Ja(r,n):no(r,[],!0);return k.makeTensor(i,s,n)}function Mn(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,a)=>T(s,`${t}[${a}]`,e,o))}var qf="__op";function I(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+qf;let n=(...s)=>{k.startScope(e);try{let a=o(...s);return ji(a)&&console.error("Cannot return a Promise inside of tidy."),k.endScope(a),a}catch(a){throw k.endScope(null),a}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function o2(r,t){let e=T(r,"real","complex"),o=T(t,"imag","complex");jt(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return k.runKernel(Rs,n)}var Ne=I({complex_:o2});function Ce(r,t,e,o){if(o==null&&(o=ys(r)),o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(!Re(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Ki(t);let n=yt(t),s=yt(e);E(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let a=0;a<e.length;++a){let i=e[a],c=a===e.length-1?i!==yt(t.slice(a)):!0;E(e[a]===t[a]||!c,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!Re(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?Ja(r,o):no(r,[],!0),k.makeTensor(r,t,o)}function le(r,t,e){let o=ve(r,e);return Ce(r,t,o,e)}var rc={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var xu=4;async function Cx(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(a=>a.name):Object.keys(r);for(let a=0;a<n.length;++a){let i=n[a],c=Array.isArray(r)?r[a].tensor:r[i];if(c.dtype!=="float32"&&c.dtype!=="int32"&&c.dtype!=="bool"&&c.dtype!=="string"&&c.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${i}': ${c.dtype}`);let u={name:i,shape:c.shape,dtype:c.dtype};if(c.dtype==="string"){let l=new Promise(async p=>{let m=await c.bytes(),f=m.reduce((h,x)=>h+x.length,0)+xu*m.length,d=new Uint8Array(f),g=0;for(let h=0;h<m.length;h++){let x=m[h],b=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(b,g),g+=xu,d.set(x,g),g+=x.length}p(d)});o.push(l)}else o.push(c.data());t!=null&&(u.group=t),e.push(u)}let s=await Promise.all(o);return{data:n2(s),specs:e}}function yu(r,t){let e={},o,n=0;for(let s of t){let a=s.name,i=s.dtype,c=s.shape,u=yt(c),l;if("quantization"in s){let p=s.quantization;if(p.dtype==="uint8"||p.dtype==="uint16"){if(!("min"in p&&"scale"in p))throw new Error(`Weight ${s.name} with quantization ${p.dtype} doesn't have corresponding metadata min and scale.`)}else if(p.dtype==="float16"){if(i!=="float32")throw new Error(`Weight ${s.name} is quantized with ${p.dtype} which only supports weights of type float32 not ${i}.`)}else throw new Error(`Weight ${s.name} has unknown quantization dtype ${p.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let m=rc[p.dtype],f=r.slice(n,n+u*m),d=p.dtype==="uint8"?new Uint8Array(f):new Uint16Array(f);if(i==="float32")if(p.dtype==="uint8"||p.dtype==="uint16"){l=new Float32Array(d.length);for(let g=0;g<d.length;g++){let h=d[g];l[g]=h*p.scale+p.min}}else if(p.dtype==="float16")o===void 0&&(o=c2()),l=o(d);else throw new Error(`Unsupported quantization type ${p.dtype} for weight type float32.`);else if(i==="int32"){if(p.dtype!=="uint8"&&p.dtype!=="uint16")throw new Error(`Unsupported quantization type ${p.dtype} for weight type int32.`);l=new Int32Array(d.length);for(let g=0;g<d.length;g++){let h=d[g];l[g]=Math.round(h*p.scale+p.min)}}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=u*m}else if(i==="string"){let p=yt(s.shape);l=[];for(let m=0;m<p;m++){let f=new Uint32Array(r.slice(n,n+xu))[0];n+=xu;let d=new Uint8Array(r.slice(n,n+f));l.push(d),n+=f}}else{let p=rc[i],m=r.slice(n,n+u*p);if(i==="float32")l=new Float32Array(m);else if(i==="int32")l=new Int32Array(m);else if(i==="bool")l=new Uint8Array(m);else if(i==="complex64"){l=new Float32Array(m);let f=new Float32Array(l.length/2),d=new Float32Array(l.length/2);for(let x=0;x<f.length;x++)f[x]=l[x*2],d[x]=l[x*2+1];let g=le(f,c,"float32"),h=le(d,c,"float32");e[a]=Ne(g,h),g.dispose(),h.dispose()}else throw new Error(`Unsupported dtype in weight '${a}': ${i}`);n+=u*p}i!=="complex64"&&(e[a]=le(l,c,i))}return e}function n2(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var Kf=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function bx(r){return Kf?Buffer.byteLength(r):new Blob([r]).size}function Tx(r){if(Kf)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function Sx(r){if(Kf){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function oi(r){if(r.length===1)return r[0];let t=0;r.forEach(n=>{t+=n.byteLength});let e=new Uint8Array(t),o=0;return r.forEach(n=>{e.set(new Uint8Array(n),o),o+=n.byteLength}),e.buffer}function jf(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function bu(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function Xf(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),o}async function ni(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),Xf(r,e,o)}function Tr(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:bx(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:bx(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:r.weightData.byteLength}}function Cu(r){let t=[];for(let e of r)t.push(...e.weights);return t}function s2(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function a2(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function i2(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function c2(){let r=s2(),t=a2(),e=i2();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let a=0;a<o.length;a++){let i=o[a],c=r[e[i>>10]+(i&1023)]+t[i>>10];s[a]=c}return new Float32Array(n)}}var ne=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(a=>{let i=a(t,o);i!==null&&n.push(i)}),n}},wx=r=>ne.registerSaveRouter(r),Ix=r=>ne.registerLoadRouter(r),vx=r=>ne.getSaveHandlers(r),Nx=(r,t)=>ne.getLoadHandlers(r,t);var Yf="tensorflowjs",Zf=1,Vn="models_store",fo="model_info_store";function kx(){if(!_().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=self,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function Qf(r){let t=r.result;t.createObjectStore(Vn,{keyPath:"modelPath"}),t.createObjectStore(fo,{keyPath:"modelPath"})}var Sr=class{constructor(t){if(this.indexedDB=kx(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(Yf,Zf);s.onupgradeneeded=()=>Qf(s),s.onsuccess=()=>{let a=s.result;if(e==null){let i=a.transaction(Vn,"readonly"),u=i.objectStore(Vn).get(this.modelPath);u.onsuccess=()=>{if(u.result==null)return a.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(u.result.modelArtifacts)},u.onerror=l=>(a.close(),n(u.error)),i.oncomplete=()=>a.close()}else{let i=Tr(e),c=a.transaction(fo,"readwrite"),u=c.objectStore(fo),l=u.put({modelPath:this.modelPath,modelArtifactsInfo:i}),p;l.onsuccess=()=>{p=a.transaction(Vn,"readwrite");let f=p.objectStore(Vn).put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:i});f.onsuccess=()=>o({modelArtifactsInfo:i}),f.onerror=d=>{u=c.objectStore(fo);let g=u.delete(this.modelPath);g.onsuccess=()=>(a.close(),n(f.error)),g.onerror=h=>(a.close(),n(f.error))}},l.onerror=m=>(a.close(),n(l.error)),c.oncomplete=()=>{p==null?a.close():p.oncomplete=()=>a.close()}}},s.onerror=a=>n(s.error)})}};Sr.URL_SCHEME="indexeddb://";var Ex=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Sr.URL_SCHEME)?u2(r.slice(Sr.URL_SCHEME.length)):null;ne.registerSaveRouter(Ex);ne.registerLoadRouter(Ex);function u2(r){return new Sr(r)}function l2(r){return r.startsWith(Sr.URL_SCHEME)?r.slice(Sr.URL_SCHEME.length):r}var Tu=class{constructor(){this.indexedDB=kx()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(Yf,Zf);o.onupgradeneeded=()=>Qf(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(fo,"readonly"),i=s.objectStore(fo).getAll();i.onsuccess=()=>{let c={};for(let u of i.result)c[u.modelPath]=u.modelArtifactsInfo;t(c)},i.onerror=c=>(n.close(),e(i.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=l2(t),new Promise((e,o)=>{let n=this.indexedDB.open(Yf,Zf);n.onupgradeneeded=()=>Qf(n),n.onsuccess=()=>{let s=n.result,a=s.transaction(fo,"readwrite"),i=a.objectStore(fo),c=i.get(t),u;c.onsuccess=()=>{if(c.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let l=i.delete(t),p=()=>{u=s.transaction(Vn,"readwrite");let f=u.objectStore(Vn).delete(t);f.onsuccess=()=>e(c.result.modelArtifactsInfo),f.onerror=d=>o(c.error)};l.onsuccess=p,l.onerror=m=>(p(),s.close(),o(c.error))}},c.onerror=l=>(s.close(),o(c.error)),a.oncomplete=()=>{u==null?s.close():u.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var zr="/",si="tensorflowjs_models",$x="info",p2="model_topology",m2="weight_specs",f2="weight_data",d2="model_metadata";function Rx(r){return{info:[si,r,$x].join(zr),topology:[si,r,p2].join(zr),weightSpecs:[si,r,m2].join(zr),weightData:[si,r,f2].join(zr),modelMetadata:[si,r,d2].join(zr)}}function Fx(r){for(let t of Object.values(r))self.localStorage.removeItem(t)}function h2(r){let t=r.split(zr);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(zr)}function g2(r){return r.startsWith(wr.URL_SCHEME)?r.slice(wr.URL_SCHEME.length):r}var wr=class{constructor(t){if(!_().getBool("IS_BROWSER")||typeof self>"u"||typeof self.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=self.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=Rx(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=Tr(t);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,Tx(t.weightData));let s={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(s)),{modelArtifactsInfo:n}}catch{throw Fx(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let i=JSON.parse(s);e.format=i.format,e.generatedBy=i.generatedBy,e.convertedBy=i.convertedBy,i.signature!=null&&(e.signature=i.signature),i.userDefinedMetadata!=null&&(e.userDefinedMetadata=i.userDefinedMetadata),i.modelInitializer!=null&&(e.modelInitializer=i.modelInitializer),i.trainingConfig!=null&&(e.trainingConfig=i.trainingConfig)}let a=this.LS.getItem(this.keys.weightData);if(a==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=Sx(a),e}};wr.URL_SCHEME="localstorage://";var Ax=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(wr.URL_SCHEME)?x2(r.slice(wr.URL_SCHEME.length)):null;ne.registerSaveRouter(Ax);ne.registerLoadRouter(Ax);function x2(r){return new wr(r)}var Su=class{constructor(){E(_().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),E(typeof self>"u"||typeof self.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=self.localStorage}async listModels(){let t={},e=si+zr,o=zr+$x;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let a=h2(s);t[a]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=g2(t);let e=Rx(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return Fx(e),o}};var ai="://",fr=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){E(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(ai)&&(t=t.slice(0,t.indexOf(ai))),E(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();E(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function wu(r){if(r.indexOf(ai)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${fr.getSchemes().join(",")}`);return{scheme:r.split(ai)[0],path:r.split(ai)[1]}}async function _x(r,t,e=!1){E(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=ne.getLoadHandlers(r);E(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),E(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=ne.getSaveHandlers(t);E(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),E(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let a=s[0],i=wu(r).scheme,c=wu(r).path,u=i===wu(r).scheme,l=await n.load();e&&u&&await fr.getManager(i).removeModel(c);let p=await a.save(l);return e&&!u&&await fr.getManager(i).removeModel(c),p.modelArtifactsInfo}async function Dx(){let r=fr.getSchemes(),t={};for(let e of r){let o=await fr.getManager(e).listModels();for(let n in o){let s=e+ai+n;t[s]=o[n]}}return t}async function Ox(r){let t=wu(r);return fr.getManager(t.scheme).removeModel(t.path)}async function Px(r,t){return _x(r,t,!1)}async function Lx(r,t){return _x(r,t,!0)}var Jf=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(!self||!_().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{self.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,self.addEventListener("message",o=>{if(o.source===self&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}};if(_().get("IS_BROWSER")){_().setPlatform("browser",new Jf);try{fr.registerManager(wr.URL_SCHEME,new Su)}catch{}try{fr.registerManager(Sr.URL_SCHEME,new Tu)}catch{}}var y2={importFetch:()=>Bx()},td;var ed=class{constructor(){this.util=Mx(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return _().global.fetch!=null?_().global.fetch(t,e):(td==null&&(td=y2.importFetch()),td(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}};_().get("IS_NODE")&&!_().get("IS_BROWSER")&&_().setPlatform("node",new ed);function tt(r,t="float32",e){return t=t||"float32",Ki(r),new Nt(r,t,e)}function b2(r,t){let e=T(r,"x","cast");if(!Tf(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return k.runKernel(ao,o,n)}var kt=I({cast_:b2});function C2(r){let e={x:T(r,"x","clone","string_or_numeric")};return k.runKernel(io,e)}var De=I({clone_:C2});function Iu(r,t=!1){console.log(r.toString(t))}Wf();var T2={buffer:tt,cast:kt,clone:De,print:Iu};fx(T2);var sc={};Ft(sc,{browserFiles:()=>Ux,browserHTTPRequest:()=>Gx,concatenateArrayBuffers:()=>oi,copyModel:()=>Px,decodeWeights:()=>yu,encodeWeights:()=>Cx,fromMemory:()=>Hx,fromMemorySync:()=>id,getLoadHandlers:()=>Nx,getModelArtifactsForJSON:()=>ni,getModelArtifactsForJSONSync:()=>Xf,getModelArtifactsInfoForJSON:()=>Tr,getSaveHandlers:()=>vx,getWeightSpecs:()=>Cu,http:()=>Nu,isHTTPScheme:()=>vu,listModels:()=>Dx,loadWeights:()=>zx,moveModel:()=>Lx,registerLoadRouter:()=>Ix,registerSaveRouter:()=>wx,removeModel:()=>Ox,weightsLoaderFactory:()=>sd,withSaveHandler:()=>qx,withSaveHandlerSync:()=>Kx});var S2="model",w2=".json",I2=".weights.bin";function Vx(r){return new Promise(t=>setTimeout(t)).then(r)}var ii=class r{constructor(t){if(!_().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=S2),this.modelJsonFileName=t+w2,this.weightDataFileName=t+I2}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=self.URL.createObjectURL(new Blob([t.weightData],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let o=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],n=bu(t,o),s=self.URL.createObjectURL(new Blob([JSON.stringify(n)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=s,await Vx(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let i=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;i.download=this.weightDataFileName,i.href=e,await Vx(()=>i.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Tr(t)}}}};ii.URL_SCHEME="downloads://";var rd=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),a=s.modelTopology;if(a==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:a});return}let c=ni(s,u=>this.loadWeights(u));t(c)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let a of t)e.push(...a.weights),o.push(...a.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(a=>this.loadWeightsFile(a,n[a]));return Promise.all(s).then(a=>[e,oi(a)])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=a=>{let i=a.target.result;o(i)},s.onerror=a=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>jf(s.name)),n={};for(let s of t)s.paths.forEach(a=>{let i=jf(a);if(e.indexOf(i)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${i}'`);if(e.push(i),o.indexOf(i)===-1)throw new Error(`Weight file with basename '${i}' is not provided.`);n[a]=this.weightsFiles[o.indexOf(i)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},v2=r=>_().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(ii.URL_SCHEME)?N2(r.slice(ii.URL_SCHEME.length)):null;ne.registerSaveRouter(v2);function N2(r="model"){return new ii(r)}function Ux(r){return new rd(r)}function od(r,t,e,o){a(r),e=e??0,o=o??1,i(e,o);let n=0,s=c=>(c.then(u=>{let l=e+ ++n/r.length*(o-e);return t(l),u}),c);function a(c){E(c!=null&&Array.isArray(c)&&c.length>0,()=>"promises must be a none empty array")}function i(c,u){E(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${c}`),E(u>=0&&u<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${u}`),E(u>=c,()=>`startFraction must be no more than endFraction, but got startFraction ${c} and endFraction ${u}`)}return Promise.all(r.map(s))}async function nd(r,t){t==null&&(t={});let e=t.fetchFunc==null?_().platform.fetch:t.fetchFunc,o=r.map(p=>e(p,t.requestInit,{isBinary:!0})),i=(t.onProgress==null?await Promise.all(o):await od(o,t.onProgress,0,.5)).map(p=>p.arrayBuffer());return t.onProgress==null?await Promise.all(i):await od(i,t.onProgress,.5,1)}async function zx(r,t="",e,o){return sd(a=>nd(a,{requestInit:o}))(r,t,e)}function sd(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},a=o!=null?o.map(()=>!1):[],i=[];if(t.forEach((f,d)=>{let g=0;f.weights.forEach(h=>{let x="quantization"in h?h.quantization.dtype:h.dtype,b=rc[x]*yt(h.shape),S=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:h,groupOffset:g,sizeBytes:b})};o!=null?o.forEach((w,N)=>{w===h.name&&(S(),a[N]=!0)}):S(),i.push(h.name),g+=b})}),!a.every(f=>f)){let f=o.filter((d,g)=>!a[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${i.join(", ")}.`)}let c=n.reduce((f,d,g)=>(d&&f.push(g),f),[]),u=[];c.forEach(f=>{t[f].paths.forEach(d=>{let g=e+(e.endsWith("/")?"":"/")+d;u.push(g)})});let l=await r(u),p={},m=0;return c.forEach(f=>{let d=t[f].paths.length,g=0;for(let w=0;w<d;w++)g+=l[m+w].byteLength;let h=new ArrayBuffer(g),x=new Uint8Array(h),b=0;for(let w=0;w<d;w++){let N=new Uint8Array(l[m+w]);x.set(N,b),b+=N.byteLength}s[f].forEach(w=>{let N=h.slice(w.groupOffset,w.groupOffset+w.sizeBytes),$=yu(N,[w.manifestEntry]);for(let R in $)p[R]=$[R]}),m+=d}),p}}var k2="application/octet-stream",E2="application/json",oc=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.onProgress=e.onProgress,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(E(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=_().platform.fetch,E(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&E(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{}}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=bu(t,o);e.body.append("model.json",new Blob([JSON.stringify(n)],{type:E2}),"model.json"),t.weightData!=null&&e.body.append("model.weights.bin",new Blob([t.weightData],{type:k2}),"model.weights.bin");let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:Tr(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async load(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let a=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?a+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":a+=" Please make sure the server is serving valid JSON for this request.",new Error(a)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return ni(e,s=>this.loadWeights(s))}async loadWeights(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=$2(e),s=this.weightPathPrefix||o,a=Cu(t),i=[],c=[];for(let l of t)for(let p of l.paths)this.weightUrlConverter!=null?c.push(this.weightUrlConverter(p)):i.push(s+p+n);this.weightUrlConverter&&i.push(...await Promise.all(c));let u=await nd(i,{requestInit:this.requestInit,fetchFunc:this.fetch,onProgress:this.onProgress});return[a,oi(u)]}};oc.URL_SCHEME_REGEX=/^https?:\/\//;function $2(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function vu(r){return r.match(oc.URL_SCHEME_REGEX)!=null}var Wx=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>vu(o)):e=vu(r),e)return Nu(r,t)}return null};ne.registerSaveRouter(Wx);ne.registerLoadRouter(Wx);function Nu(r,t){return new oc(r,t)}function Gx(r,t){return Nu(r,t)}var nc=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},ku=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},ad=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function Hx(r,t,e,o){let n=arguments;return new ad(id(...n))}function id(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new nc(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new nc({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new nc({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function qx(r){return new ku(r)}function Kx(r){return new ku(r)}function R2(r,t,e=!1,o=!1){let n=T(r,"a","matMul"),s=T(t,"b","matMul");[n,s]=ft(n,s);let a={a:n,b:s},i={transposeA:e,transposeB:o};return k.runKernel(Ns,a,i)}var St=I({matMul_:R2});function F2(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let a={indices:T(r,"indices","oneHot","int32")},i={dtype:n,depth:t,onValue:e,offValue:o};return k.runKernel(ha,a,i)}var jx=I({oneHot_:F2});function A2(r){_().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}dx(A2);function Ir(){return k}function Xt(r,t){return k.tidy(r,t)}function Xx(r){hu(r).forEach(e=>e.dispose())}function dr(r){return k.keep(r)}function cd(r){return k.setBackend(r)}function Yx(){return k.ready()}function Zx(){return k.backendName}function Eu(r,t,e=1){return k.registerBackend(r,t,e)}function _2(r){let e={input:T(r,"input","imag")};return k.runKernel(ra,e)}var ho=I({imag_:_2});function D2(r){let e={x:T(r,"x","neg")};return k.runKernel("Neg",e)}var Te=I({neg_:D2});function O2(r){let e={input:T(r,"input","real")};return k.runKernel(wa,e)}var Wr=I({real_:O2});function P2(r,t,e){let o=T(r,"x","transpose");if(t==null&&(t=o.shape.map((a,i)=>i).reverse()),E(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(a=>{E(a>=0&&a<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?Xt(()=>{let a=Wr(o),i=ho(o);return a=k.runKernel(uo,{x:a},s),i=k.runKernel(uo,{x:i},s),e&&(i=Te(i)),Ne(a,i)}):k.runKernel(uo,n,s)}var Ru=I({transpose_:P2});var vr={};Ft(vr,{assertAndGetBroadcastShape:()=>Tt,getBroadcastDims:()=>Qx,getReductionAxes:()=>Fu});function Qx(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,a=r[s]||1;(t[t.length-1-n]||1)>1&&a===1&&o.unshift(s)}return o}function Fu(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,a=t[s];(n==null||n===1&&a>1)&&e.unshift(s)}return e}function Tt(r,t){let e=[],o=Math.max(r.length,t.length);for(let n=0;n<o;n++){let s=r[r.length-n-1];s==null&&(s=1);let a=t[t.length-n-1];if(a==null&&(a=1),s===1)e.unshift(a);else if(a===1)e.unshift(s);else if(s!==a){let i=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(i)}else e.unshift(s)}return e}function Jx(r,t,e){if(Ve(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=ve(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Ce(r,t,o,e)}function L2(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(yt(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],a=1;for(let p=0;p<n.length-1;++p)a*=n[p];let i=r.shape,c=n.slice();c.pop();let u=1;for(let p=s;p<e;++p)u*=i[p],c.push(i[p]);let l=[...Cr(r.shape).map(p=>p/u),1].slice(0,s);return[c,a,u,l]}function ty(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let a=0;a<n;++a)if(e.shape[a]!==t.shape[a])throw new Error(s+` updates.shape[${a}] (${e.shape[a]}) != indices.shape[${a}] (${t.shape[a]}).`);for(let a=0;a<e.rank-n;++a)if(e.shape[a+n]!==r[a+o])throw new Error(s+` updates.shape[${a+n}] (${e.shape[a+n]}) != shape[${a+n}] (${r[a+n]})`)}function ud(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}ty(e,t,r)}function B2(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,a=1;for(let p=n;p<s;++p)a*=e[p];let i=n<1?1:n,c=yt(t.shape)/i,u=[...Cr(e.slice(0,n)),1],l=yt(e);return{sliceRank:n,numUpdates:c,sliceSize:a,strides:u,outputSize:l}}var se={};Ft(se,{assertParamsValid:()=>U2,computeFlatOffset:()=>q2,computeOutShape:()=>W2,getNormalizedAxes:()=>G2,isSliceContinous:()=>H2,maskToAxes:()=>z2,parseSliceParams:()=>K2,sliceInfo:()=>j2,startForAxis:()=>cy,startIndicesWithElidedDims:()=>sy,stopForAxis:()=>uy,stopIndicesWithElidedDims:()=>ay,stridesForAxis:()=>iy,stridesWithElidedDims:()=>ry});var ld=-2,V2=-1;function U2(r,t,e){let o=r.shape.length;E(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),E(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)E(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function z2(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function W2(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function ry(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function oy(r,t,e){return e<=r?e:e-(t-1)}function ny(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function G2(r,t,e,o,n,s,a,i,c){let u=r.length,l=new Array(u),p=new Array(u),m=new Array(u);if(t.length&&e>0){let f=t[0],d=e+1;l=sy(a,f,d,o,r),p=ay(i,f,d,n,r),m=ry(s,f,d,r)}else for(let f=0;f<u;f++)l[f]=cy(a,o,s,r,f,c),p[f]=uy(i,n,s,r,f,c),m[f]=iy(s,f,c);return{begin:l,end:p,strides:m}}function sy(r,t,e,o,n){let s=[...n],a=ny(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=0;else{let c=oy(t,e,i),u=o[c];r&1<<c&&(u=0),s[i]=u}return s}function ay(r,t,e,o,n){let s=[...n],a=ny(e,t);for(let i=0;i<s.length;i++)if(a.indexOf(i)>-1)s[i]=Number.MAX_SAFE_INTEGER;else{let c=oy(t,e,i),u=o[c];r&1<<c&&(u=Number.MAX_SAFE_INTEGER),s[i]=u}for(let i=0;i<s.length;i++){let c=n[i];s[i]<0&&(s[i]+=c),s[i]=gs(0,s[i],n[i])}return s}function iy(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function cy(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MIN_SAFE_INTEGER:a=Number.MAX_SAFE_INTEGER);let c=o[n];return a<0&&(a+=c),a=gs(0,a,c-1),a}function uy(r,t,e,o,n,s){let a=t[n],i=e[n]||1;(r&1<<n||s&1<<n||a==null)&&(i>0?a=Number.MAX_SAFE_INTEGER:a=Number.MIN_SAFE_INTEGER);let c=o[n];return a<0&&(a+=c),i>0?a=gs(0,a,c):a=gs(-1,a,c-1),a}function H2(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function q2(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function K2(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(a=>{E(a!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((a,i)=>a>=0?a:(E(a===-1,()=>`Negative size values should be exactly -1 but got ${a} for the slice() size at index ${i}.`),r.shape[i]-o[i])),[o,s]}function j2(r,t,e,o,n,s,a,i,c){let u;if(o==null?(u=new Array(t.length),u.fill(1)):u=o,a!=null&&(a&a-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let l=!1,p={dims:u.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:u.slice(),beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:c};for(let S=0;S<p.dims;S++)l&&(1<<S&i)!==0&&p.numAddAxisAfterEllipsis++,1<<S&a&&(l=!0);l||(p.ellipsisMask|=1<<p.dims,p.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};X2(p,m);let f=!0,d=!0,g=!0,h=[],x=[];for(let S=0;S<r.length;++S){if(m.strides[S]===0)throw Error(`strides[${S}] must be non-zero`);let w=!!(m.shrinkAxisMask&1<<S),N=r[S];if(N===-1){h.push(w?1:-1);continue}let $=[m.beginMask&1<<S,m.endMask&1<<S],R=[m.strides[S]>0?0:-1,m.strides[S]>0?N:N-1];if(w&&m.strides[S]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[S]===1;let F=!!(m.beginMask&1<<S&&m.endMask&1<<S);if(m.beginValid&&m.endValid){if(w){let L=m.begin[S]<0?N+m.begin[S]:m.begin[S];if(m.begin[S]=L,m.end[S]=m.begin[S]+1,L<0||L>=N)throw Error(`slice index ${m.begin[S]} of dimension ${S} out of bounds.`)}else m.begin[S]=ey(m.begin[S],0,m.strides[S],N,$,R),m.end[S]=ey(m.end[S],1,m.strides[S],N,$,R);let O=m.strides[S]===1&&m.begin[S]===0&&m.end[S]===N;f=f&&O,d=d&&(S===0&&m.strides[S]===1||O)}else f=f&&m.strides[S]===1&&F,d=d&&(S===0&&m.strides[S]===1||F);let A,D=!1;if(m.beginValid&&m.endValid?(A=m.end[S]-m.begin[S],D=!0):w?(A=1,D=!0):F&&N>=0&&(m.strides[S]<0?A=-N:A=N,D=!0),D){let O;A===0||A<0!=m.strides[S]<0?O=0:O=Math.trunc(A/m.strides[S])+(A%m.strides[S]!==0?1:0),h.push(O)}else h.push(-1)}for(let S=0;S<m.finalShapeGatherIndices.length;++S){let w=m.finalShapeGatherIndices[S];w>=0?x.push(h[w]):w===ld&&x.push(1)}return{finalShapeSparse:x.filter((S,w)=>m.finalShapeGatherIndices[w]!==ld),finalShape:x,isIdentity:f,sliceDim0:d,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function X2(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(ld),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(V2),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function ey(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let a=r<0?o+r:r;return a<s[0]?s[0]:a>s[1]?s[1]:a}}function Y2(r,t){let e=T(r,"a","add"),o=T(t,"b","add");[e,o]=ft(e,o);let n={a:e,b:o};return k.runKernel("Add",n)}var Et=I({add_:Y2});function Z2(r,t){let e=T(r,"a","floorDiv"),o=T(t,"b","floorDiv");[e,o]=ft(e,o);let n={a:e,b:o};return k.runKernel(Qo,n)}var Au=I({floorDiv_:Z2});function Q2(r,t){let e=T(r,"a","div"),o=T(t,"b","div");if([e,o]=ft(e,o),e.dtype==="int32"&&o.dtype==="int32")return Au(e,o);let n={a:e,b:o},s={};return k.runKernel(jo,n,s)}var Ht=I({div_:Q2});function J2(r,t){let e=T(r,"a","mul"),o=T(t,"b","mul");[e,o]=ft(e,o);let n={a:e,b:o};return k.runKernel(fn,n)}var at=I({mul_:J2});function tR(r){let t=T(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return k.runKernel(Fs,e)}else{let e={x:t};return k.runKernel("Abs",e)}}var he=I({abs_:tR});function eR(r){let e={x:T(r,"x","acos")};return k.runKernel(Bo,e)}var ly=I({acos_:eR});function rR(r){let e={x:T(r,"x","acosh")};return k.runKernel(Mo,e)}var py=I({acosh_:rR});function oR(r){E(Array.isArray(r),()=>"The argument passed to tf.addN() must be a list of tensors"),E(r.length>=1,()=>`Must pass at least one tensor to tf.addN(), but got ${r.length}`);let t=r.map((n,s)=>T(n,`tensors${s}`,"addN")),e=t[0];t.forEach(n=>{if(n.dtype!==e.dtype)throw new Error("All tensors passed to tf.addN() must have the same dtype")}),t.forEach(n=>{if(!Ke(n.shape,e.shape))throw new Error("All tensors passed to tf.addN() must have the same shape")});let o=t;return k.runKernel(Ts,o)}var my=I({addN_:oR});function nR(r,t=null,e=!1){let n={x:T(r,"x","all","bool")},s={axis:t,keepDims:e};return k.runKernel("All",n,s)}var fy=I({all_:nR});function sR(r,t=null,e=!1){let n={x:T(r,"x","any","bool")},s={axis:t,keepDims:e};return k.runKernel("Any",n,s)}var dy=I({any_:sR});function aR(r,t=0){let o={x:T(r,"x","argMax")},n={axis:t};return k.runKernel(Ss,o,n)}var hy=I({argMax_:aR});function iR(r,t=0){let o={x:T(r,"x","argMin")},n={axis:t};return k.runKernel(ws,o,n)}var gy=I({argMin_:iR});function cR(r){let e={x:T(r,"x","asin")};return k.runKernel(Vo,e)}var xy=I({asin_:cR});function uR(r){let e={x:T(r,"x","asinh")};return k.runKernel(Uo,e)}var yy=I({asinh_:uR});function lR(r){let e={x:T(r,"x","atan")};return k.runKernel(zo,e)}var by=I({atan_:lR});function pR(r,t){let e=T(r,"a","atan2"),o=T(t,"b","atan2");[e,o]=ft(e,o);let n={a:e,b:o};return k.runKernel(Go,n)}var Cy=I({atan2_:pR});function mR(r){let e={x:T(r,"x","atanh")};return k.runKernel(Wo,e)}var Ty=I({atanh_:mR});function fR(r,t,e,o,n="NHWC",s){let a=r[3],i=[...t,a],c=wy(n);return Wn(r,i,e,s,o,null,null,c)}function md(r,t,e,o,n,s,a="channelsLast"){let[i,c]=Ou(t),u;if(a==="channelsLast")u=[i,c,r[3],r[3]];else if(a==="channelsFirst")u=[i,c,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return Wn(r,u,e,o,n,s,!1,a)}function dR(r,t,e,o,n,s,a="NDHWC"){let[i,c,u]=pd(t),l,p;if(a==="NDHWC")p="channelsLast",l=[i,c,u,r[4],r[4]];else if(a==="NCDHW")p="channelsFirst",l=[i,c,u,r[1],r[1]];else throw new Error(`Unknown dataFormat ${a}`);return Sy(r,l,e,o,n,!1,p,s)}function Wn(r,t,e,o,n,s,a=!1,i="channelsLast"){let[c,u,l,p]=[-1,-1,-1,-1];if(i==="channelsLast")[c,u,l,p]=r;else if(i==="channelsFirst")[c,p,u,l]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,f,,d]=t,[g,h]=Ou(e),[x,b]=Ou(o),S=ci(m,x),w=ci(f,b),{padInfo:N,outHeight:$,outWidth:R}=xR(n,u,l,g,h,S,w,s,i),F=a?d*p:d,A;return i==="channelsFirst"?A=[c,F,$,R]:i==="channelsLast"&&(A=[c,$,R,F]),{batchSize:c,dataFormat:i,inHeight:u,inWidth:l,inChannels:p,outHeight:$,outWidth:R,outChannels:F,padInfo:N,strideHeight:g,strideWidth:h,filterHeight:m,filterWidth:f,effectiveFilterHeight:S,effectiveFilterWidth:w,dilationHeight:x,dilationWidth:b,inShape:r,outShape:A,filterShape:t}}function Sy(r,t,e,o,n,s=!1,a="channelsLast",i){let[c,u,l,p,m]=[-1,-1,-1,-1,-1];if(a==="channelsLast")[c,u,l,p,m]=r;else if(a==="channelsFirst")[c,m,u,l,p]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,d,g,,h]=t,[x,b,S]=pd(e),[w,N,$]=pd(o),R=ci(f,w),F=ci(d,N),A=ci(g,$),{padInfo:D,outDepth:O,outHeight:L,outWidth:B}=yR(n,u,l,p,x,b,S,R,F,A,i),V=s?h*m:h,M;return a==="channelsFirst"?M=[c,V,O,L,B]:a==="channelsLast"&&(M=[c,O,L,B,V]),{batchSize:c,dataFormat:a,inDepth:u,inHeight:l,inWidth:p,inChannels:m,outDepth:O,outHeight:L,outWidth:B,outChannels:V,padInfo:D,strideDepth:x,strideHeight:b,strideWidth:S,filterDepth:f,filterHeight:d,filterWidth:g,effectiveFilterDepth:R,effectiveFilterHeight:F,effectiveFilterWidth:A,dilationDepth:w,dilationHeight:N,dilationWidth:$,inShape:r,outShape:M,filterShape:t}}function hR(r,t,e,o,n){o==null&&(o=fd(r,t,e));let s=r[0],a=r[1],i=Un((s-t+2*o)/e+1,n),c=Un((a-t+2*o)/e+1,n);return[i,c]}function gR(r,t,e,o,n,s){n==null&&(n=fd(r,t,o));let a=r[0],i=r[1],c=r[2],u=Un((a-t+2*n)/o+1,s),l=Un((i-t+2*n)/o+1,s),p=Un((c-t+2*n)/o+1,s);return[u,l,p,e]}function fd(r,t,e,o=1){let n=ci(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function Ou(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function pd(r){return typeof r=="number"?[r,r,r]:r}function ci(r,t){return t<=1?r:r+(r-1)*(t-1)}function xR(r,t,e,o,n,s,a,i,c){let u,l,p;if(typeof r=="number"){u={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=hR([t,e],s,o,r,i);l=f[0],p=f[1]}else if(r==="same"){l=Math.ceil(t/o),p=Math.ceil(e/n);let m=Math.max(0,(l-1)*o+s-t),f=Math.max(0,(p-1)*n+a-e),d=Math.floor(m/2),g=m-d,h=Math.floor(f/2),x=f-h;u={top:d,bottom:g,left:h,right:x,type:"SAME"}}else if(r==="valid")u={top:0,bottom:0,left:0,right:0,type:"VALID"},l=Math.ceil((t-s+1)/o),p=Math.ceil((e-a+1)/n);else if(typeof r=="object"){let m=c==="channelsLast"?r[1][0]:r[2][0],f=c==="channelsLast"?r[1][1]:r[2][1],d=c==="channelsLast"?r[2][0]:r[3][0],g=c==="channelsLast"?r[2][1]:r[3][1];u={top:m,bottom:f,left:d,right:g,type:m===0&&f===0&&d===0&&g===0?"VALID":"EXPLICIT"},l=Un((t-s+m+f)/o+1,i),p=Un((e-a+d+g)/n+1,i)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:u,outHeight:l,outWidth:p}}function yR(r,t,e,o,n,s,a,i,c,u,l){let p,m,f,d;if(typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let h=gR([t,e,o,1],i,1,n,r,l);m=h[0],f=h[1],d=h[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),d=Math.ceil(o/a);let g=(m-1)*n+i-t,h=(f-1)*s+c-e,x=(d-1)*a+u-o,b=Math.floor(g/2),S=g-b,w=Math.floor(h/2),N=h-w,$=Math.floor(x/2),R=x-$;p={top:w,bottom:N,left:$,right:R,front:b,back:S,type:"SAME"}}else if(r==="valid")p={top:0,bottom:0,left:0,right:0,front:0,back:0,type:"VALID"},m=Math.ceil((t-i+1)/n),f=Math.ceil((e-c+1)/s),d=Math.ceil((o-u+1)/a);else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:m,outHeight:f,outWidth:d}}function Un(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function zn(r){let[t,e,o]=Ou(r);return t===1&&e===1&&o===1}function ge(r,t){return zn(r)||zn(t)}function wy(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function Jt(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")E(Vr(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{E(Vr(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function bR(r,t){let o={x:T(r,"x","reshape","string_or_numeric")},n={shape:t};return k.runKernel(Ia,o,n)}var P=I({reshape_:bR});function CR(r,t,e,o,n){let s=T(r,"x","avgPool","float32"),a=1;E(ge(e,a),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`);let i=s,c=!1;s.rank===3&&(c=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${i.rank}.`),Jt("avgPool",o,n);let u={x:i},l={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=k.runKernel(Is,u,l);return p=kt(p,s.dtype),c?P(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Pu=I({avgPool_:CR});function TR(r,t,e,o,n,s="NDHWC"){let a=T(r,"x","avgPool3d","float32"),i=a,c=!1;a.rank===4&&(c=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Jt("avgPool3d",o,n);let u={x:i},l={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=k.runKernel(vs,u,l);return p=kt(p,i.dtype),c?P(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var Iy=I({avgPool3d_:TR});function SR(r,t=0){E(r.length>=1,()=>"Pass at least one tensor to concat");let e=Mn(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return De(e[0]);let o=e,n={axis:t};return k.runKernel(As,o,n)}var _t=I({concat_:SR});function wR(r){let e={x:T(r,"x","sigmoid","float32")};return k.runKernel(wn,e)}var kr=I({sigmoid_:wR});function IR(r,t,e){let o=T(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return k.runKernel(Fa,n,s)}var gt=I({slice_:IR});function vR(r){let e={x:T(r,"x","tanh","float32")};return k.runKernel(kn,e)}var ic=I({tanh_:vR});function NR(r,t,e,o,n,s){let a=T(r,"forgetBias","basicLSTMCell"),i=T(t,"lstmKernel","basicLSTMCell"),c=T(e,"lstmBias","basicLSTMCell"),u=T(o,"data","basicLSTMCell"),l=T(n,"c","basicLSTMCell"),p=T(s,"h","basicLSTMCell"),m=_t([u,p],1),f=St(m,i),d=Et(f,c),g=d.shape[0],h=d.shape[1]/4,x=[g,h],b=gt(d,[0,0],x),S=gt(d,[0,h],x),w=gt(d,[0,h*2],x),N=gt(d,[0,h*3],x),$=Et(at(kr(b),ic(S)),at(l,kr(Et(a,w)))),R=at(ic($),kr(N));return[$,R]}var vy=I({basicLSTMCell_:NR});function kR(r,t,e){let o=T(r,"x","batchToSpaceND"),n=t.reduce((i,c)=>i*c);E(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),E(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),E(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},a={blockShape:t,crops:e};return k.runKernel(ks,s,a)}var Lu=I({batchToSpaceND_:kR});function Ny(r){let t;return r.rank===0||r.rank===1?t=P(r,[1,1,1,r.size]):r.rank===2?t=P(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function ER(r,t,e,o,n,s){s==null&&(s=.001);let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),c=T(e,"variance","batchNorm"),u;n!=null&&(u=T(n,"scale","batchNorm"));let l;o!=null&&(l=T(o,"offset","batchNorm")),E(i.rank===c.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),E(l==null||i.rank===l.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),E(u==null||i.rank===u.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:Ny(a),scale:u,offset:l,mean:i,variance:c},f={varianceEpsilon:s},d=k.runKernel(Qs,m,f);return P(d,a.shape)}var go=I({batchNorm_:ER});function $R(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),c=T(e,"variance","batchNorm"),u;n!=null&&(u=T(n,"scale","batchNorm"));let l;return o!=null&&(l=T(o,"offset","batchNorm")),E(a.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${a.rank}.`),E(i.rank===2||i.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${i.rank}.`),E(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${c.rank}.`),u!=null&&E(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${u.rank}.`),l!=null&&E(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${l.rank}.`),go(a,i,c,l,u,s)}var ky=I({batchNorm2d_:$R});function RR(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),c=T(e,"variance","batchNorm"),u;n!=null&&(u=T(n,"scale","batchNorm"));let l;return o!=null&&(l=T(o,"offset","batchNorm")),E(a.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${a.rank}.`),E(i.rank===3||i.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${i.rank}.`),E(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${c.rank}.`),u!=null&&E(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${u.rank}.`),l!=null&&E(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${l.rank}.`),go(a,i,c,l,u,s)}var Ey=I({batchNorm3d_:RR});function FR(r,t,e,o,n,s){let a=T(r,"x","batchNorm"),i=T(t,"mean","batchNorm"),c=T(e,"variance","batchNorm"),u;n!=null&&(u=T(n,"scale","batchNorm"));let l;return o!=null&&(l=T(o,"offset","batchNorm")),E(a.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${a.rank}.`),E(i.rank===4||i.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${i.rank}.`),E(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${c.rank}.`),u!=null&&E(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${u.rank}.`),l!=null&&E(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${l.rank}.`),go(a,i,c,l,u,s)}var $y=I({batchNorm4d_:FR});function AR(r,t,e){let o=T(r,"x","bincount"),n=T(t,"weights","bincount");E(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},a={size:e};return k.runKernel(Es,s,a)}var Bu=I({bincount_:AR});function _R(r,t){let e=T(r,"s0","broadcastArgs","int32"),o=T(t,"s1","broadcastArgs","int32");if(e.rank!==1)throw new Error(`broadcastArgs(): first input must be a vector (rank=1). Has rank ${e.rank}`);if(o.rank!==1)throw new Error(`broadcastArgs(): second input must be a vector (rank=1). Has rank ${o.rank}`);let n={s0:e,s1:o};return k.runKernel($s,n)}var Ry=I({broadcastArgs_:_R});function DR(r,t){let e=T(r,"broadcastTo","x"),o=e.shape;if(t.some(u=>!(u>0)||u%1!==0))throw new Error(`broadcastTo(): Invalid broadcast shape [${t}].`);if(t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let u=e.shape.slice();for(;u.length<t.length;)u.unshift(1);e=P(e,u)}let n=e.shape,s=Array.from(t);for(let u=t.length-1;u>=0;u--)if(n[u]===t[u])s[u]=1;else if(e.shape[u]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((u,l)=>u>1?l:-1).filter(u=>u>=0).length===0)return De(e);let i={x:e},c={reps:s};return k.runKernel(co,i,c)}var xo=I({broadcastTo_:DR});function OR(r){let e={x:T(r,"x","ceil","float32")};return k.runKernel(Ho,e)}var Fy=I({ceil_:OR});function yo(r,t,e){let o={shape:r,value:t,dtype:e};return k.runKernel(Ys,{},o)}function PR(r,t,e){let o=T(r,"x","clipByValue");if(E(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return yo(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return k.runKernel(qo,n,s)}var Ay=I({clipByValue_:PR});function LR(r){return _t(r,0)}var _y=I({concat1d_:LR});function BR(r,t){return _t(r,t)}var Dy=I({concat2d_:BR});function MR(r,t){return _t(r,t)}var Oy=I({concat3d_:MR});function VR(r,t){return _t(r,t)}var Py=I({concat4d_:VR});function UR(r,t,e,o,n="NHWC",s=[1,1],a){let i=T(r,"x","conv2d","float32"),c=T(t,"filter","conv2d","float32"),u=i,l=!1;i.rank===3&&(l=!0,u=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(u.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${u.rank}.`),E(c.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${c.rank}.`),Jt("conv2d",o,a);let p=n==="NHWC"?u.shape[3]:u.shape[1];E(p===c.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${c.shape[2]}.`),E(ge(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let m={x:u,filter:c},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(_s,m,f);return l?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var bo=I({conv2d_:UR});function zR(r,t,e,o,n="NWC",s=1,a){let i=T(r,"x","conv1d"),c=T(t,"filter","conv1d"),u=i,l=!1;i.rank===2&&(l=!0,u=P(i,[1,i.shape[0],i.shape[1]])),E(u.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${u.rank}.`),E(c.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${c.rank}.`),Jt("conv1d",o,a),E(u.shape[2]===c.shape[1],()=>`Error in conv1d: depth of input (${u.shape[2]}) must match input depth for filter ${c.shape[1]}.`),E(ge(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),E(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let p=P(c,[1,c.shape[0],c.shape[1],c.shape[2]]),m=P(u,[u.shape[0],1,u.shape[1],u.shape[2]]),h=bo(m,p,[1,e],o,"NHWC",[1,s],a);return l?P(h,[h.shape[2],h.shape[3]]):P(h,[h.shape[0],h.shape[2],h.shape[3]])}var Ly=I({conv1d_:zR});function WR(r,t,e,o,n,s="NHWC",a){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let i=r,c=t,u=!1;t.rank===3&&(u=!0,c=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]),i=[1,r[0],r[1],r[2]]),E(i.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${i.length}.`),E(c.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${c.rank}`),E(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let l=s==="NHWC"?i[3]:i[1],p=s==="NHWC"?c.shape[3]:c.shape[1];E(l===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${l}) must match input depth for filter ${e.shape[2]}.`),E(p===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${e.shape[3]}.`),Jt("conv2dDerInput",n,a);let m={dy:c,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,inputShape:i},d=k.runKernel(Os,m,f);return u?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Mu=I({conv2DBackpropInput_:WR});function GR(r,t,e,o,n,s){let a=T(r,"x","conv2dTranspose"),i=T(t,"filter","conv2dTranspose");return Mu(e,a,i,o,n,"NHWC",s)}var By=I({conv2dTranspose_:GR});function HR(r,t,e,o,n="NDHWC",s=[1,1,1]){let a=T(r,"x","conv3d"),i=T(t,"filter","conv3d"),c=a,u=!1;a.rank===4&&(u=!0,c=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(c.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${c.rank}.`),E(i.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${i.rank}.`),E(c.shape[4]===i.shape[3],()=>`Error in conv3d: depth of input (${c.shape[4]}) must match input depth for filter ${i.shape[3]}.`),E(ge(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),E(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`);let l={x:c,filter:i},p={strides:e,pad:o,dataFormat:n,dilations:s},m=k.runKernel(Ps,l,p);return u?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var My=I({conv3d_:HR});function qR(r,t,e,o,n){E(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,a=t,i=!1;t.rank===4&&(i=!0,a=P(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let c=s[4],u=a.shape[4];E(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),E(a.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${a.rank}`),E(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),E(c===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${c}) must match input depth for filter ${e.shape[3]}.`),E(u===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${u}) must match output depth for filter ${e.shape[4]}.`);let l={dy:a,filter:e},p={pad:n,strides:o,inputShape:s},m=k.runKernel(Ls,l,p);return i?P(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Vy=I({conv3DBackpropInput_:qR});function KR(r,t,e,o,n){let s=T(r,"x","conv3dTranspose"),a=T(t,"filter","conv3dTranspose");return Vy(e,s,a,o,n)}var Uy=I({conv3dTranspose_:KR});function jR(r){let e={x:T(r,"x","cos","float32")};return k.runKernel("Cos",e)}var zy=I({cos_:jR});function XR(r){let e={x:T(r,"x","cosh","float32")};return k.runKernel(Ko,e)}var Wy=I({cosh_:XR});function YR(r,t=0,e=!1,o=!1){let s={x:T(r,"x","cumprod")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(Bs,s,a)}var Gy=I({cumprod_:YR});function ZR(r,t=0,e=!1,o=!1){let s={x:T(r,"x","cumsum")},a={axis:t,exclusive:e,reverse:o};return k.runKernel(Ms,s,a)}var Hy=I({cumsum_:ZR});function QR(r,t,e,o=!1){let n=T(r,"x","denseBincount"),s=T(t,"weights","denseBincount");E(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),E(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),E(e>=0,()=>`size must be non-negative, but got ${e}.`),E(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let a={x:n,weights:s},i={size:e,binaryOutput:o};return k.runKernel(Us,a,i)}var qy=I({denseBincount_:QR});function JR(r,t,e="NHWC"){let o=T(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],a=e==="NHWC"?o.shape[3]:o.shape[1];E(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),E(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),E(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),E(a%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${a} for depthToSpace with input shape ${o.shape}`);let i={x:o},c={blockSize:t,dataFormat:e};return k.runKernel(zs,i,c)}var Ky=I({depthToSpace_:JR});function tF(r,t,e,o,n="NHWC",s=[1,1],a){let i=T(r,"x","depthwiseConv2d","float32"),c=T(t,"filter","depthwiseConv2d","float32"),u=i,l=!1;i.rank===3&&(l=!0,u=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(u.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${u.rank}.`),E(c.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${c.rank}.`);let p=n==="NHWC"?u.shape[3]:u.shape[1];E(p===c.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${c.shape[2]}.`),Jt("depthwiseConv2d",o,a);let m={x:u,filter:c},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a},d=k.runKernel(Ws,m,f);return l?P(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var ui=I({depthwiseConv2d_:tF});function eF(r){let e={x:T(r,"x","diag")};return k.runKernel(qs,e)}var jy=I({diag_:eF});function rF(r,t,e,o,n=[1,1],s="NHWC"){let a=T(r,"x","dilation2d"),i=T(t,"filter","dilation2d");E(a.rank===3||a.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${a.rank}.`),E(i.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${i.rank}.`),E(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let c=a,u=!1;a.rank===3&&(c=P(a,[1,a.shape[0],a.shape[1],a.shape[2]]),u=!0);let l={x:c,filter:i},p={strides:e,pad:o,dilations:n},m=k.runKernel(Ks,l,p);return u?P(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var Xy=I({dilation2d_:rF});function oF(r,t){let e=T(r,"a","equal","string_or_numeric"),o=T(t,"b","equal","string_or_numeric");[e,o]=ft(e,o),Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Xo,n)}var Vu=I({equal_:oF});function nF(r,t,e){let o=T(t,"a","where"),n=T(e,"b","where"),s=T(r,"condition","where","bool"),a=Tt(Tt(s.shape,o.shape),n.shape),i=xo(s,a),c=xo(o,a),u=xo(n,a),l={condition:i,t:c,e:u};return k.runKernel(Ra,l)}var hr=I({where_:nF});function sF(r){let e={x:T(r,"x","zerosLike")};return k.runKernel(Xa,e)}var li=I({zerosLike_:sF});function aF(r,t){let e=T(r,"a","div"),o=T(t,"b","div");[e,o]=ft(e,o);let n=Ht(e,o),s=li(n),a=Vu(o,s);return hr(a,s,n)}var Yy=I({divNoNan_:aF});function iF(r,t){let e=T(r,"t1","dot"),o=T(t,"t2","dot");E((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(E(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let a=P(e,[1,-1]),i=P(o,[-1,1]),c=St(a,i);return P(c,[])}else if(e.rank===1&&o.rank===2){let a=P(e,[1,-1]),i=P(o,[o.shape[0],o.shape[1]]),c=St(a,i);return P(c,[c.size])}else if(e.rank===2&&o.rank===1){let a=P(o,[-1,1]),i=St(e,a);return P(i,[i.size])}else{let a=P(o,[o.shape[0],o.shape[1]]);return St(e,a)}}var Zy=I({dot_:iF});function cF(r,...t){let e=t.map((n,s)=>T(n,`tensors${s}`,"einsum")),o={equation:r};return k.runKernel(js,e,o)}var Qy=I({einsum_:cF});function uF(r){let e={x:T(r,"x","elu","float32")};return k.runKernel("Elu",e)}var Uu=I({elu_:uF});function lF(r){let t=T(r,"x","erf");E(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=kt(t,"float32"));let e={x:t};return k.runKernel("Erf",e)}var Jy=I({erf_:lF});function dd(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function tb(r,t,e){let o=r.length+t.length,n=[],s=0,a=0;for(let i=0;i<o;i++)e.indexOf(i)===-1?n.push(r[s++]):n.push(t[a++]);return n}function pF(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function Gr(r,t){let e=t.map(o=>1);return tb(r,e,t)}function mF(r,t,e){E(dd(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function fF(r,t){if(dd(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function dF(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function hF(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function xF(r,t=null,e=!1){let n={x:T(r,"x","max")},s={reductionIndices:t,keepDims:e};return k.runKernel("Max",n,s)}var Er=I({max_:xF});function yF(r,t=null,e=!1){let n={x:T(r,"x","min")},s={axis:t,keepDims:e};return k.runKernel("Min",n,s)}var pc=I({min_:yF});function bF(r,t){let e=T(r,"base","pow"),o=T(t,"exp","pow");[e,o]=ft(e,o);let n={a:e,b:o};return k.runKernel("Pow",n)}var pi=I({pow_:bF});function lt(r,t){if((Re(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&Re(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Ce(r,[],[],t)}function CF(r){let e={x:T(r,"x","sqrt","float32")};return k.runKernel(vn,e)}var fc=I({sqrt_:CF});function TF(r){let t=T(r,"x","square"),e={};return k.runKernel("Square",{x:t},e)}var Co=I({square_:TF});function SF(r,t=null,e=!1){let o=T(r,"x","sum");o.dtype==="bool"&&(o=kt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel("Sum",n,s)}var wt=I({sum_:SF});function wF(r,t="euclidean",e=null,o=!1){r=T(r,"x","norm");let n=eb(r,t,e),s=n.shape;if(o){let a=so(e,r.shape);s=Gr(n.shape,a)}return P(n,s)}function eb(r,t,e=null){if(r.rank===0)return he(r);if(r.rank!==1&&e===null)return eb(P(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return wt(he(r),e);if(t===1/0)return Er(he(r),e);if(t===-1/0)return pc(he(r),e);if(t==="euclidean"||t===2)return fc(wt(pi(he(r),lt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Er(wt(he(r),e[0]),e[1]-1);if(t===1/0)return Er(wt(he(r),e[1]),e[0]);if(t===-1/0)return pc(wt(he(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return fc(wt(Co(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Gn=I({norm_:wF});function IF(r,t=null,e=!1){return Gn(r,"euclidean",t,e)}var rb=I({euclideanNorm_:IF});function vF(r){let e={x:T(r,"x","exp")};return k.runKernel("Exp",e)}var Ze=I({exp_:vF});function NF(r,t=0){let e=T(r,"x","expandDims","string_or_numeric");E(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return k.runKernel(Xs,o,n)}var Hr=I({expandDims_:NF});function kF(r){let e={x:T(r,"x","expm1")};return k.runKernel(Yo,e)}var ob=I({expm1_:kF});function EF(r,t){let e=T(r,"x","tile","string_or_numeric");E(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return k.runKernel(co,o,n)}var To=I({tile_:EF});function $F(r,t,e,o="float32"){t==null&&(t=r);let n=tt([r,t],o),s=r<=t?r:t;for(let i=0;i<s;++i)n.set(1,i,i);let a=P(n.toTensor(),[r,t]);if(e==null)return a;if(e.length===1)return To(Hr(a,0),[e[0],1,1]);if(e.length===2)return To(Hr(Hr(a,0),0),[e[0],e[1],1,1]);if(e.length===3)return To(Hr(Hr(Hr(a,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var Hu=I({eye_:$F});function RF(r){let e={x:T(r,"x","floor","float32")};return k.runKernel(Zo,e)}var qu=I({floor_:RF});function FF(r,t,e=0,o=0){let n=T(r,"x","gather"),s=T(t,"indices","gather","int32"),a={x:n,indices:s},i={axis:e,batchDims:o};return k.runKernel(Js,a,i)}var Ku=I({gather_:FF});function AF(r,t){let e=T(r,"a","greater","string_or_numeric"),o=T(t,"b","greater","string_or_numeric");[e,o]=ft(e,o),Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(Jo,n)}var Hn=I({greater_:AF});function _F(r,t){let e=T(r,"a","greaterEqual","string_or_numeric"),o=T(t,"b","greaterEqual","string_or_numeric");[e,o]=ft(e,o),Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(tn,n)}var ju=I({greaterEqual_:_F});function DF(r){let e={x:T(r,"x","isFinite")};return k.runKernel(en,e)}var nb=I({isFinite_:DF});function OF(r){let e={x:T(r,"x","isInf")};return k.runKernel(rn,e)}var sb=I({isInf_:OF});function PF(r){let e={x:T(r,"x","isNaN")};return k.runKernel(on,e)}var ab=I({isNaN_:PF});function LF(r,t=.2){let o={x:T(r,"x","leakyRelu")},n={alpha:t};return k.runKernel(oa,o,n)}var Xu=I({leakyRelu_:LF});function BF(r,t){let e=T(r,"a","less","string_or_numeric"),o=T(t,"b","less","string_or_numeric");[e,o]=ft(e,o),Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(nn,n)}var ib=I({less_:BF});function MF(r,t){let e=T(r,"a","lessEqual","string_or_numeric"),o=T(t,"b","lessEqual","string_or_numeric");[e,o]=ft(e,o),Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(sn,n)}var mi=I({lessEqual_:MF});function cb(r,t,e){if(e<=0)throw new Error("The number of values should be positive.");let o={start:r,stop:t,num:e};return k.runKernel(na,{},o)}function VF(r,t=5,e=1,o=1,n=.5){let s=T(r,"x","localResponseNormalization");E(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),E(Vr(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let a=s,i=!1;s.rank===3&&(i=!0,a=P(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let c={x:a},u={depthRadius:t,bias:e,alpha:o,beta:n},l=k.runKernel("LRN",c,u);return i?P(l,[l.shape[1],l.shape[2],l.shape[3]]):l}var ub=I({localResponseNormalization_:VF});function UF(r){let e={x:T(r,"x","log","float32")};return k.runKernel("Log",e)}var qr=I({log_:UF});function zF(r){let e={x:T(r,"x","log1p")};return k.runKernel(an,e)}var Zu=I({log1p_:zF});function ke(r){return k.customGrad(r)}function WF(r){let e={x:T(r,"x","softplus")};return k.runKernel(In,e)}var Qu=I({softplus_:WF});function GF(r){let t=T(r,"x","logSigmoid");return ke(o=>({value:Te(Qu(Te(o))),gradFunc:a=>at(a,kr(Te(o)))}))(t)}var lb=I({logSigmoid_:GF});function HF(r,t){let e=T(r,"a","sub"),o=T(t,"b","sub");[e,o]=ft(e,o);let n={a:e,b:o};return k.runKernel("Sub",n)}var pt=I({sub_:HF});function qF(r,t=-1){let e=T(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return ke((n,s)=>{let i=Er(n,t,!0),c=pt(n,i),u=pt(kt(c,"float32"),qr(wt(Ze(c),t,!0)));return s([u]),{value:u,gradFunc:(p,m)=>{let[f]=m,d=!0,g=Ze(f);return pt(p,at(wt(p,t,d),g))}}})(e)}var pb=I({logSoftmax_:qF});function KF(r,t=null,e=!1){let o=T(r,"x","logSumExp"),n=so(t,o.shape),s=Er(o,n,!0),a=pt(o,s),i=Ze(a),c=wt(i,n),u=qr(c),l=Et(P(s,u.shape),u);if(e){let p=Gr(l.shape,n);return P(l,p)}return l}var Ju=I({logSumExp_:KF});function jF(r,t){let e=T(r,"a","logicalAnd","bool"),o=T(t,"b","logicalAnd","bool");Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(cn,n)}var qn=I({logicalAnd_:jF});function XF(r){let e={x:T(r,"x","logicalNot","bool")};return k.runKernel(un,e)}var tl=I({logicalNot_:XF});function YF(r,t){let e=T(r,"a","logicalOr","bool"),o=T(t,"b","logicalOr","bool");Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(ln,n)}var el=I({logicalOr_:YF});function ZF(r,t){let e=T(r,"a","logicalXor","bool"),o=T(t,"b","logicalXor","bool");return Tt(e.shape,o.shape),qn(el(r,t),tl(qn(r,t)))}var mb=I({logicalXor_:ZF});var rl=2147483648;function QF(r,t,e="left"){let o=T(r,"sortedSequence","searchSorted"),n=T(t,"values","searchSorted"),s=o.shape[o.shape.length-1],a=n.shape[n.shape.length-1],i=P(o,[-1,s]),c=P(n,[-1,a]);if(i.rank<2)throw new Error("Sorted input argument must be at least 2-dimensional");if(i.shape[0]!==c.shape[0])throw new Error("Leading dimension of 'sortedSequence' and 'values' must match.");if(yt(c.shape)>=rl)throw new Error(`values tensor size must less than ${rl}`);if(i.shape[1]>=rl)throw new Error(`trailing dim_size must less than ${rl} for int32 output type, was ${i.shape[1]}`);let u={sortedSequence:i,values:c},l={side:e};return k.runKernel($a,u,l)}var xc=I({searchSorted_:QF});function fb(r,t){return xc(r,t,"left")}function JF(r,t,e,o,n){let s=T(r,"x","maxPool"),a=1,i=s,c=!1;s.rank===3&&(c=!0,i=P(s,[1,s.shape[0],s.shape[1],s.shape[2]])),E(i.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${i.rank}.`),E(ge(e,a),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${a}'`),Jt("maxPool",o,n);let u={x:i},l={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=k.runKernel(sa,u,l);return c?P(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var ol=I({maxPool_:JF});function tA(r,t=[1,1,1],e,o,n,s="NDHWC"){let a=T(r,"x","maxPool3d"),i=a,c=!1;a.rank===4&&(c=!0,i=P(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),E(i.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${i.rank}.`),E(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Jt("maxPool3d",o,n);let u={x:i},l={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=k.runKernel(aa,u,l);return c?P(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var db=I({maxPool3d_:tA});function eA(r,t,e,o,n=!1){let a={x:T(r,"x","maxPoolWithArgmax")},i={filterSize:t,strides:e,pad:o,includeBatchInIndex:n},c=k.runKernel(ia,a,i);return{result:c[0],indexes:c[1]}}var hb=I({maxPoolWithArgmax_:eA});function rA(r,t){let e=T(r,"a","maximum"),o=T(t,"b","maximum");[e,o]=ft(e,o),e.dtype==="bool"&&(e=kt(e,"int32"),o=kt(o,"int32")),Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(pn,n)}var gb=I({maximum_:rA});function oA(r,t=null,e=!1){let n={x:T(r,"x","mean")},s={axis:t,keepDims:e};return k.runKernel(ca,n,s)}var Kn=I({mean_:oA});function Qe(r,t="float32"){if(t==="complex64"){let o=Qe(r,"float32"),n=Qe(r,"float32");return Ne(o,n)}let e=Cs(yt(r),t);return k.makeTensor(e,r,t)}function $r(r,t="float32"){if(t==="complex64"){let o=$r(r,"float32"),n=Qe(r,"float32");return Ne(o,n)}let e=qi(yt(r),t);return k.makeTensor(e,r,t)}function xb(r,t,{indexing:e="xy"}={}){if(e!=="xy"&&e!=="ij")throw new TypeError(`${e} is not a valid third argument to meshgrid`);if(r===void 0)return[];let o=T(r,"x","meshgrid",r instanceof Bt?r.dtype:"float32");if(t===void 0)return[o];let n=T(t,"y","meshgrid",t instanceof Bt?t.dtype:"float32"),s=yt(o.shape),a=yt(n.shape);return e==="xy"?(o=P(o,[1,-1]),n=P(n,[-1,1]),[St($r([a,1],o.dtype),o),St(n,$r([1,s],n.dtype))]):(o=P(o,[-1,1]),n=P(n,[1,-1]),[St(o,$r([1,a],o.dtype)),St($r([s,1],n.dtype),n)])}function nA(r,t){let e=T(r,"a","minimum"),o=T(t,"b","minimum");[e,o]=ft(e,o),e.dtype==="bool"&&(e=kt(e,"int32"),o=kt(o,"int32")),Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(mn,n)}var nl=I({minimum_:nA});function sA(r,t,e){E(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=T(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");E(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let i=0;i<o.rank;i++)E(t[i].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),E(t[i][0]>=0&&t[i][0]<=o.shape[i]-n&&t[i][1]>=0&&t[i][1]<=o.shape[i]-n,()=>`Padding in dimension ${i} cannot be greater than or equal to ${o.shape[i]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},a={x:o};return k.runKernel(ua,a,s)}var yb=I({mirrorPad_:sA});function aA(r,t){let e=T(r,"a","mod"),o=T(t,"b","mod");[e,o]=ft(e,o);let n={a:e,b:o};return k.runKernel("Mod",n)}var bb=I({mod_:aA});function iA(r,t=null,e=!1){r=T(r,"x","moments");let o=so(t,r.shape),n=Kn(r,o,e),s=n.shape;e||(s=Gr(n.shape,o));let a=Co(pt(kt(r,"float32"),P(n,s))),i=Kn(a,o,e);return{mean:n,variance:i}}var Cb=I({moments_:iA});function cA(r,t,e,o){let n=T(t,"data","multiRNNCell"),s=Mn(e,"c","multiRNNCell"),a=Mn(o,"h","multiRNNCell"),i=n,c=[];for(let p=0;p<r.length;p++){let m=r[p](i,s[p],a[p]);c.push(m[0]),c.push(m[1]),i=m[1]}let u=[],l=[];for(let p=0;p<c.length;p+=2)u.push(c[p]),l.push(c[p+1]);return[u,l]}var Tb=I({multiRNNCell_:cA});function uA(r,t,e,o=!1){let n=T(r,"logits","multinomial"),s=n.size,a=n.rank;if(s<2)throw new Error(`Error in multinomial: you need at least 2 outcomes, but got ${s}.`);if(a>2)throw new Error(`Rank of probabilities must be 1 or 2, but is ${a}`);e=e||Math.random();let c={logits:a===1?P(n,[1,-1]):n},u={numSamples:t,seed:e,normalized:o},l=k.runKernel(la,c,u);return a===1?P(l,[l.size]):l}var Sb=I({multinomial_:uA});function lA(r,t){let e=T(r,"a","notEqual","string_or_numeric"),o=T(t,"b","notEqual","string_or_numeric");[e,o]=ft(e,o),Tt(e.shape,o.shape);let n={a:e,b:o};return k.runKernel(dn,n)}var sl=I({notEqual_:lA});function pA(r){let e={x:T(r,"x","onesLike")};return k.runKernel(da,e)}var wb=I({onesLike_:pA});function mA(r,t){let e=T(r,"v1","outerProduct"),o=T(t,"v2","outerProduct");E(e.rank===1&&o.rank===1,()=>`Error in outerProduct: inputs must be rank 1, but got ranks ${e.rank} and ${o.rank}.`);let n=P(e,[-1,1]),s=P(o,[1,-1]);return St(n,s)}var Ib=I({outerProduct_:mA});function fA(r,t,e=0){let o=T(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return k.runKernel(xa,s,n)}var Rr=I({pad_:fA});function dA(r,t,e=0){return E(t.length===2,()=>"Invalid number of paddings. Must be length of 2."),Rr(r,[t],e)}var vb=I({pad1d_:dA});function hA(r,t,e=0){return E(t.length===2&&t[0].length===2&&t[1].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Rr(r,t,e)}var Nb=I({pad2d_:hA});function gA(r,t,e=0){return E(t.length===3&&t[0].length===2&&t[1].length===2&&t[2].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Rr(r,t,e)}var kb=I({pad3d_:gA});function xA(r,t,e=0){return E(t.length===4&&t[0].length===2&&t[1].length===2&&t[2].length===2&&t[3].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),Rr(r,t,e)}var Eb=I({pad4d_:xA});function yA(r,t,e){let o=T(r,"x","spaceToBatchND");E(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),E(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),E(o.shape.reduce((a,i,c)=>c>0&&c<=t.length?a&&(i+e[c-1][0]+e[c-1][1])%t[c-1]===0:a,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return k.runKernel(Aa,n,s)}var al=I({spaceToBatchND_:yA});function bA(r,t,e,o,n,s,a){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let i=T(r,"x","maxPool"),c=i,u=!1;i.rank===3&&(u=!0,c=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),E(ge(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let l=md(c.shape,t,s,n,o),p=[l.dilationHeight,l.dilationWidth],m;o==="same"?m=TA([l.filterHeight,l.filterWidth],p):m=[[0,0],[0,0]];let f=p[0]===1&&p[1]===1,[d,g]=CA([l.inHeight,l.inWidth],p,m),h=f?o:"valid",x=f?c:al(c,p,d),S=(e==="avg"?()=>Pu(x,t,s,h,a):()=>ol(x,t,s,h,a))(),w=f?S:Lu(S,p,g);return u?P(w,[w.shape[1],w.shape[2],w.shape[3]]):w}function CA(r,t,e){let o=e.map(l=>l[0]),n=e.map(l=>l[1]),s=r.concat(o,n),a=t.map((l,p)=>(l-s[p]%l)%l),i=n.map((l,p)=>l+a[p]),c=t.map((l,p)=>[o[p],i[p]]),u=t.map((l,p)=>[0,a[p]]);return[c,u]}function TA(r,t){let o=r.map((a,i)=>a+(a-1)*(t[i]-1)).map(a=>a-1),n=o.map(a=>Math.floor(a/2)),s=o.map((a,i)=>a-n[i]);return o.map((a,i)=>[n[i],s[i]])}var $b=I({pool_:bA});function SA(r,t){let e=T(r,"x","prelu"),o=T(t,"alpha","prelu"),n={x:e,alpha:o};return k.runKernel(ya,n)}var il=I({prelu_:SA});function wA(r,t=null,e=!1){let o=T(r,"x","prod");o.dtype==="bool"&&(o=kt(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return k.runKernel(ba,n,s)}var Rb=I({prod_:wA});function IA(r,t,e,o){let n=r.map((l,p)=>T(l,`tensors${p}`,"raggedGather","int32")),s=T(t,"paramsDenseValues","raggedGather"),a=T(e,"indices","raggedGather","int32"),i={paramsNestedSplits:n,paramsDenseValues:s,indices:a},c={outputRaggedRank:o},u=k.runKernel(Ca,i,c);return{outputNestedSplits:u.slice(0,u.length-1),outputDenseValues:u[u.length-1]}}var Fb=I({raggedGather_:IA});function vA(r,t,e,o,n){let s=T(r,"shape","raggedTensorToTensor","int32"),a=T(t,"values","raggedTensorToTensor"),i=T(e,"defaultValue","raggedTensorToTensor",a.dtype),c=o.map((p,m)=>T(p,`tensors${m}`,"raggedTensorToTensor","int32")),u={shape:s,values:a,defaultValue:i,rowPartitionTensors:c},l={rowPartitionTypes:n};return k.runKernel(Ta,u,l)}var Ab=I({raggedTensorToTensor_:vA});function NA(r,t,e){let o=yt(r),n=null;if(e==null||e==="float32")n=new Float32Array(o);else if(e==="int32")n=new Int32Array(o);else if(e==="bool")n=new Uint8Array(o);else throw new Error(`Unknown data type ${e}`);for(let s=0;s<o;s++)n[s]=t();return k.makeTensor(n,r,e)}var _b=I({rand_:NA});var pl=Xc(Td());var Xn=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let a=s||Math.random();this.random=pl.alea(a.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,a;do n=2*this.random()-1,s=2*this.random()-1,a=n*n+s*s;while(a>=1||a===0);let i=Math.sqrt(-2*Math.log(a)/a);t=this.mean+this.stdDev*n*i,e=this.mean+this.stdDev*s*i,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}},ul=class{constructor(t,e,o,n){this.alpha=t,this.beta=1/e,this.dtype=o;let s=n||Math.random();this.randu=pl.alea(s.toString()),this.randn=new Xn(0,1,o,!1,this.randu()),t<1?this.d=t+2/3:this.d=t-1/3,this.c=1/Math.sqrt(9*this.d)}nextValue(){let t,e,o,n,s,a;for(;;){do n=this.randn.nextValue(),a=1+this.c*n;while(a<=0);if(a*=a*a,t=n*n,e=1-.331*t*t,o=.5*t+this.d*(1-a+Math.log(a)),s=this.randu(),s<e||Math.log(s)<o)break}return a=1/this.beta*this.d*a,this.alpha<1&&(a*=Math.pow(this.randu(),1/this.alpha)),this.convertValue(a)}convertValue(t){return this.dtype==="float32"?t:Math.round(t)}},ll=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=pl.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function _A(r,t,e=1,o="float32",n){if(e==null&&(e=1),o==null&&(o="float32"),o!=="float32"&&o!=="int32")throw new Error(`Unsupported data type ${o}`);let s=new ul(t,e,o,n),a=tt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var Yb=I({randomGamma_:_A});function DA(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new Xn(t,e,o,!1,n),a=tt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var ml=I({randomNormal_:DA});function OA(r,t,e){if(t!=null&&t==="bool")throw new Error(`Unsupported data type ${t}`);return ml(r,0,1,t,e)}var Zb=I({randomStandardNormal_:OA});function PA(r,t=0,e=1,o="float32",n){let s=tt(r,o),a=new ll(t,e,null,n);for(let i=0;i<s.values.length;i++)s.values[i]=a.nextValue();return s.toTensor()}var fl=I({randomUniform_:PA});function So(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return k.runKernel(Sa,{},n)}function LA(r){let e={x:T(r,"x","reciprocal")};return k.runKernel(hn,e)}var Qb=I({reciprocal_:LA});function BA(r){let e={x:T(r,"x","relu")};return k.runKernel(gn,e)}var wo=I({relu_:BA});function MA(r){let e={x:T(r,"x","relu6")};return k.runKernel(xn,e)}var dl=I({relu6_:MA});function VA(r,t){let o={x:T(r,"x","reverse")},n={dims:t};return k.runKernel(ka,o,n)}var Ue=I({reverse_:VA});function UA(r){let t=T(r,"x","reverse");return E(t.rank===1,()=>`Error in reverse1D: x must be rank 1 but got rank ${t.rank}.`),Ue(t,0)}var Jb=I({reverse1d_:UA});function zA(r,t){let e=T(r,"x","reverse");return E(e.rank===2,()=>`Error in reverse2D: x must be rank 2 but got rank ${e.rank}.`),Ue(e,t)}var t0=I({reverse2d_:zA});function WA(r,t){let e=T(r,"x","reverse");return E(e.rank===3,()=>`Error in reverse3D: x must be rank 3 but got rank ${e.rank}.`),Ue(e,t)}var e0=I({reverse3d_:WA});function GA(r,t){let e=T(r,"x","reverse");return E(e.rank===4,()=>`Error in reverse4D: x must be rank 4 but got rank ${e.rank}.`),Ue(e,t)}var r0=I({reverse4d_:GA});function HA(r){let e={x:T(r,"x","round")};return k.runKernel(yn,e)}var hl=I({round_:HA});function qA(r){let e={x:T(r,"x","rsqrt","float32")};return k.runKernel(bn,e)}var o0=I({rsqrt_:qA});function KA(r){let e={x:T(r,"x","selu")};return k.runKernel(Cn,e)}var n0=I({selu_:KA});function jA(r,t,e,o,n,s=[1,1],a="NHWC"){let i=T(r,"x","separableConv2d"),c=T(t,"depthwiseFilter","separableConv2d"),u=T(e,"pointwiseFilter","separableConv2d"),l=i,p=!1;if(i.rank===3&&(p=!0,l=P(i,[1,i.shape[0],i.shape[1],i.shape[2]])),a==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");E(l.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${l.rank}.`),E(c.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${c.rank}.`),E(u.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${c.rank}.`),E(u.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${u.shape[0]}.`),E(u.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${u.shape[1]}.`);let m=c.shape[2],f=c.shape[3];E(u.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${u.shape[2]}.`);let d=ui(l,c,o,n,a,s),h=bo(d,u,1,"valid",a);return p?P(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var s0=I({separableConv2d_:jA});async function XA(r,t){let e=T(r,"x","setdiff1d"),o=T(t,"y","setdiff1d");E(e.dtype===o.dtype,()=>`x and y should have the same dtype, but got x (${e.dtype}) and y (${o.dtype}).`),E(e.rank===1,()=>`x should be 1D tensor, but got x (${e.shape}).`),E(o.rank===1,()=>`y should be 1D tensor, but got y (${o.shape}).`);let n=await e.data(),s=await o.data(),a=new Set(s),i=0;for(let l=0;l<n.length;l++)a.has(n[l])||i++;let c=new Nt([i],e.dtype),u=new Nt([i],"int32");for(let l=0,p=0;l<n.length;l++)a.has(n[l])||(c.values[p]=n[l],u.values[p]=l,p++);return[c.toTensor(),u.toTensor()]}var a0=XA;function YA(r){let e={x:T(r,"x","sign")};return k.runKernel(Sn,e)}var i0=I({sign_:YA});function ZA(r){let e={x:T(r,"x","sin","float32")};return k.runKernel("Sin",e)}var c0=I({sin_:ZA});function QA(r){let e={x:T(r,"x","sinh")};return k.runKernel(Tn,e)}var u0=I({sinh_:QA});function JA(r,t,e){let o=T(r,"x","slice1d");return E(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),gt(o,[t],[e])}var l0=I({slice1d_:JA});function t_(r,t,e){let o=T(r,"x","slice2d");return E(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),gt(o,t,e)}var p0=I({slice2d_:t_});function e_(r,t,e){let o=T(r,"x","slice3d");return E(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),gt(o,t,e)}var m0=I({slice3d_:e_});function r_(r,t,e){let o=T(r,"x","slice4d");return E(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),gt(o,t,e)}var f0=I({slice4d_:r_});function o_(r,t=-1){let e=T(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return k.runKernel(Da,o,n)}var d0=I({softmax_:o_});function n_(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel("FFT",t)}var fi=I({fft_:n_});function s_(r){E(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return k.runKernel(ea,t)}var Yn=I({ifft_:s_});function a_(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=P(r,[e,t]);o=Yn(n)}else{let n=[e,2*(t-1)],s=P(Wr(r),[e,t]),a=P(ho(r),[e,t]),i=Ue(gt(s,[0,1],[e,t-2]),1),c=at(Ue(gt(a,[0,1],[e,t-2]),1),lt(-1)),u=_t([s,i],1),l=_t([a,c],1),p=P(Ne(u,l),[n[0],n[1]]);o=Yn(p)}if(o=Wr(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=P(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var xl=I({irfft_:a_});function i_(r,t,e=0){let n={x:T(r,"x","split")},s={numOrSizeSplits:t,axis:e};return k.runKernel(_a,n,s)}var Kr=I({split_:i_});function c_(r,t){E(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let d=r.shape.map(h=>0),g=r.shape.map(h=>h);g[r.shape.length-1]=t,n=gt(r,d,g),e=t}else if(t!=null&&t>e){let d=r.shape.map(g=>g);d[r.shape.length-1]=t-e,n=_t([r,Qe(d)],r.shape.length-1),e=t}else n=r;let s=li(n),a=P(Ne(n,s),[o,e]),i=fi(a),c=Math.floor(e/2)+1,u=Wr(i),l=ho(i),p=Kr(u,[c,e-c],u.shape.length-1),m=Kr(l,[c,e-c],l.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=c,P(Ne(p[0],m[0]),f)}var di=I({rfft_:c_});function u_(r,t){let e=T(r,"a","squaredDifference"),o=T(t,"b","squaredDifference");[e,o]=ft(e,o),Tt(e.shape,o.shape);let n={a:e,b:o},s={};return k.runKernel(Nn,n,s)}var yl=I({squaredDifference_:u_});function l_(r,t){let e=T(r,"x","squeeze","string_or_numeric");return P(e,xf(e.shape,t).newShape)}var Io=I({squeeze_:l_});function p_(r,t=0){let e=Mn(r,"tensors","stack","string_or_numeric");E(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&E(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return k.runKernel(ga,o,n)}var Se=I({stack_:p_});function m_(r,t=0){let o={x:T(r,"x","step")},n={alpha:t};return k.runKernel(En,o,n)}var bl=I({step_:m_});function f_(r,t,e,o,n=0,s=0,a=0,i=0,c=0){let l={x:T(r,"x","stridedSlice","string_or_numeric")},p={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:a,newAxisMask:i,shrinkAxisMask:c};return k.runKernel(Va,l,p)}var h0=I({stridedSlice_:f_});function d_(r){let e={x:T(r,"x","tan","float32")};return k.runKernel("Tan",e)}var g0=I({tan_:d_});function xe(r,t){Ve(r);let e=ve(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Ce(r,null,e,t)}function vo(r,t,e){if(Ve(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=ve(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Ce(r,t,o,e)}function x0(r,t,e){if(Ve(r),t!=null&&t.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=ve(r,e);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return Ce(r,t,o,e)}function y0(r,t,e){if(Ve(r),t!=null&&t.length!==5)throw new Error("tensor5d() requires shape to have five numbers");let o=ve(r,e);if(o.length!==5&&o.length!==1)throw new Error("tensor5d() requires values to be number[][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor5d() requires shape to be provided when `values` are a flat array");return Ce(r,t,o,e)}function b0(r,t,e){if(Ve(r),t!=null&&t.length!==6)throw new Error("tensor6d() requires shape to have six numbers");let o=ve(r,e);if(o.length!==6&&o.length!==1)throw new Error("tensor6d() requires values to be number[][][][][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor6d() requires shape to be provided when `values` are a flat array");return t=t||o,Ce(r,t,o,e)}function h_(r,t=1,e=!0){let o=T(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},a={k:t,sorted:e},[i,c]=k.runKernel(Ga,s,a);return{values:i,indices:c}}var C0=I({topk_:h_});function g_(r,t=0,e=1,o,n){if(o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Xn(t,e,o,!0,n),a=tt(r,o);for(let i=0;i<a.values.length;i++)a.values[i]=s.nextValue();return a.toTensor()}var T0=I({truncatedNormal_:g_});function x_(r,t=0){let e=T(r,"x","unique","string_or_numeric");E(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,a]=k.runKernel(qa,o,n);return{values:s,indices:a}}var S0=I({unique_:x_});function y_(r,t,e){let o=T(r,"x","unsortedSegmentSum"),n=T(t,"segmentIds","unsortedSegmentSum","int32");E(Vr(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},a={numSegments:e};return k.runKernel(ja,s,a)}var w0=I({unsortedSegmentSum_:y_});function b_(r,t=0){let e=T(r,"x","unstack","string_or_numeric");E(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return k.runKernel(Ka,o,n)}var ze=I({unstack_:b_});function I0(r,t){return xc(r,t,"right")}function v0(r,t=!0,e,o){return k.makeVariable(r,t,e,o)}function Cl(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=tt(r,"int32"),n=tt([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let a=o.indexToLoc(e[s]),i=s*r.length;n.values.set(a,i)}return n.toTensor()}async function C_(r){let t=T(r,"condition","whereAsync","bool"),e=await t.data(),o=Cl(t.shape,e);return r!==t&&t.dispose(),o}var Tl=C_;async function T_(r,t,e){let o=T(r,"tensor","boolMask"),n=T(t,"mask","boolMask","bool"),s=e??0,a=n.rank,i=o.shape;E(a>0,()=>"mask cannot be scalar"),jt(i.slice(s,s+a),n.shape,"mask's shape must match the first K dimensions of tensor's shape,");let c=1;for(let g=s;g<s+a;g++)c*=i[g];let u=i.slice(0,s).concat([c],i.slice(s+a)),l=P(o,u),p=P(n,[-1]),m=await Tl(p),f=Io(m,[1]),d=Ku(l,f,s);return r!==o&&o.dispose(),t!==n&&n.dispose(),f.dispose(),l.dispose(),p.dispose(),m.dispose(),d}var S_=T_;function w_(r,t,e,o,n=!0){let s=T(r,"v","movingAverage"),a=T(t,"x","movingAverage"),i=T(e,"decay","movingAverage");hx(s,a),E(Ke(s.shape,a.shape),()=>"Shape mismatch in v and x");let c=lt(1),u=pt(c,i),l=at(pt(a,s),u);if(n){E(o!=null,()=>"When using zeroDebias: true, step is required.");let p=T(o,"step","movingAverage");l=Ht(l,pt(c,pi(i,p)))}return Et(s,l)}var I_=I({movingAverage_:w_});function v_(r,t,e){let o=T(r,"indices","scatterND","int32"),n=T(t,"updates","scatterND");ud(n,o,e);let s={indices:o,updates:n},a={shape:e};return k.runKernel(Ea,s,a)}var N_=I({scatterND_:v_});function N0(r,t,e,o){if(r.dtype!=="int32")throw new Error(`tf.sparseToDense() expects the indices to be int32 type, but the dtype was ${r.dtype}.`);if(r.rank>2)throw new Error(`sparseIndices should be a scalar, vector, or matrix, but got shape ${r.shape}.`);let n=r.rank>0?r.shape[0]:1,s=r.rank>1?r.shape[1]:1;if(e.length!==s)throw new Error(`outputShape has incorrect number of elements:, ${e.length}, should be: ${s}.`);let a=t.size;if(!(t.rank===0||t.rank===1&&a===n))throw new Error(`sparseValues has incorrect shape ${t.shape}, should be [] or [${n}]`);if(t.dtype!==o.dtype)throw new Error("sparseValues.dtype must match defaultValues.dtype")}function E_(r,t,e,o=0){let n=T(r,"sparseIndices","sparseToDense","int32"),s=T(t,"sparseValues","sparseToDense","string_or_numeric"),a=T(o,"defaultValue","sparseToDense",s.dtype);N0(n,s,e,a);let i={sparseIndices:n,sparseValues:s,defaultValue:a},c={outputShape:e};return k.runKernel(Ma,i,c)}var $_=I({sparseToDense_:E_});function R_(r,t){let e=T(t,"indices","gatherND","int32"),n={params:T(r,"x","gatherND","string_or_numeric"),indices:e};return k.runKernel(ta,n)}var F_=I({gatherND_:R_});function k0(r,t){if(t==null)return r.shape.slice();if(Ke(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function A_(r,t,e,o){let n=T(r,"x","dropout");if(E(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),E(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof Bt?n.clone():n;let s=k0(n,e),a=1-t,i=Ht(qu(Et(fl(s,0,1,"float32",o),a)),a);return at(n,i)}var __=I({dropout_:A_});function Sd(r){return Math.floor(Math.pow(2,Math.ceil(Math.log(r)/Math.log(2))))}function Tc(r,t,e){let o=1-r%2,n=new Float32Array(r);for(let s=0;s<r;++s){let a=2*Math.PI*s/(r+o-1);n[s]=t-e*Math.cos(a)}return xe(n,"float32")}async function D_(r,t,e=1){let o=T(r,"predictions","inTopK"),n=T(t,"targets","inTopK");E(o.rank>1,()=>`inTopK() expects the predictions to be of rank 2 or higher, but got ${o.rank}`),E(o.rank-1===n.rank,()=>`predictions rank should be 1 larger than targets rank, but got predictions rank ${o.rank} and targets rank ${n.rank}`),jt(o.shape.slice(0,o.shape.length-1),n.shape,"predictions's shape should be align with the targets' shape, except the last dimension.");let s=o.shape[o.shape.length-1];E(e>0&&e<=s,()=>`'k' passed to inTopK() must be > 0 && <= the predictions last dimension (${s}), but got ${e}`);let a=await o.data(),i=await n.data(),[c,u]=[a.length/s,s],l=yf("bool",c);for(let p=0;p<c;p++){let m=p*u,f=a.subarray(m,m+u),d=[];for(let g=0;g<f.length;g++)d.push({value:f[g],index:g});d.sort((g,h)=>h.value-g.value),l[p]=0;for(let g=0;g<e;g++)if(d[g].index===i[p]){l[p]=1;break}}return r!==o&&o.dispose(),t!==n&&n.dispose(),le(l,n.shape,"bool")}var O_=D_;var wd={};Ft(wd,{conv2d:()=>$0,depthwiseConv2d:()=>A0,matMul:()=>_0});function P_(r,t,e,o,n,s="NHWC",a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let c=t;c.rank===3&&(c=P(t,[1,t.shape[0],t.shape[1],t.shape[2]])),E(i.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${i.shape}.`),E(c.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${c.shape}.`),E(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let u=s==="NHWC"?i.shape[3]:i.shape[1],l=s==="NHWC"?c.shape[3]:c.shape[1];E(u===e[2],()=>`Error in conv2dDerFilter: depth of input ${u}) must match input depth in filter (${e[2]}.`),E(l===e[3],()=>`Error in conv2dDerFilter: depth of dy (${l}) must match output depth for filter (${e[3]}).`),Jt("conv2dDerFilter",n,a);let p={x:i,dy:c},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:a,filterShape:e};return k.runKernel(Ds,p,m)}var E0=I({conv2DBackpropFilter_:P_});function Zn(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return at(r,bl(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function Qn(r,t){let e=t,o=Fu(r.shape,t.shape);return o.length>0&&(e=wt(e,o)),P(e,r.shape)}function Jn(r,t,e,o){if(t==="linear")return r;if(t==="relu")return wo(r);if(t==="elu")return Uu(r);if(t==="relu6")return dl(r);if(t==="prelu")return il(r,e);if(t==="leakyrelu")return Xu(r,o);if(t==="sigmoid")return kr(r);throw new Error(`Unknown fused activation ${t}.`)}var ts=(r,t)=>!(r>0)||t==="linear";function L_({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:c="linear",preluActivationWeights:u,leakyreluAlpha:l}){if(c=c||"linear",ts(k.state.gradientDepth,c)===!1){E(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let $=bo(r,t,e,o,n,s,a);return i!=null&&($=Et($,i)),Jn($,c,u,l)}let p=T(r,"x","conv2d","float32"),m=T(t,"filter","conv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=P(p,[1,p.shape[0],p.shape[1],p.shape[2]])),E(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),Jt("fused conv2d",o,a);let g=n==="NHWC"?f.shape[3]:f.shape[1];E(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),E(ge(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let h=Wn(f.shape,m.shape,e,s,o,a),x;i!=null&&(x=T(i,"bias","fused conv2d"),[x]=ft(x,p),n==="NHWC"?Tt(h.outShape,x.shape):(E(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),E(x.shape.length===0||x.shape[0]===h.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${h.outChannels})`)));let b;if(u!=null){let $=u.shape;if(E($.length<=1||$.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${$.length}.`),$.length===1)E($[0]===1||$[0]===h.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the number of output channels (${h.outChannels}).`);else if($.length===3)try{Tt($,h.outShape)}catch{let F=`Error in fused conv2d: PReLU activation weights (${$}) is not compatible with the output shape of the conv2d (${h.outShape}).`;throw Error(F)}b=T(u,"prelu weights","fused conv2d")}let S=($,R)=>{E(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[F,A,D,O]=R,L=Zn($,D,c);E(zn(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let B=Mu(A.shape,L,F,e,o),V=E0(A,L,F.shape,e,o),M=[B,V];if(O!=null){let W=Qn(O,L);M.push(W)}return M},w={x:f,filter:m,bias:x,preluActivationWeights:b},N={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:c,leakyreluAlpha:l};return i==null?ke((R,F,A)=>{let D=k.runKernel(Rn,w,N);return A([F,R,D]),d&&(D=P(D,[D.shape[1],D.shape[2],D.shape[3]])),{value:D,gradFunc:S}})(f,m):ke((R,F,A,D)=>{let O=k.runKernel(Rn,w,N);return D([F,R,O,A]),d&&(O=P(O,[O.shape[1],O.shape[2],O.shape[3]])),{value:O,gradFunc:S}})(f,m,x)}var $0=I({fusedConv2d_:L_});function B_(r,t,e,o,n,s=[1,1],a){let i=r;r.rank===3&&(i=P(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let c=t;c.rank===3&&(c=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let u={x:i,dy:c},l={strides:o,pad:n,dimRoundingMode:a,dilations:s,filterShape:e};return k.runKernel(Gs,u,l)}var R0=I({depthwiseConv2dNativeBackpropFilter_:B_});function M_(r,t,e,o,n,s=[1,1],a){let i=t,c=!1;t.rank===3&&(c=!0,i=P(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let u={dy:i,filter:e},l={strides:o,pad:n,dimRoundingMode:a,dilations:s,inputShape:r},p=k.runKernel(Hs,u,l);return c?P(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var F0=I({depthwiseConv2dNativeBackpropInput_:M_});function V_({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:a,bias:i,activation:c="linear",preluActivationWeights:u,leakyreluAlpha:l}){if(ts(k.state.gradientDepth,c)===!1){let N=ui(r,t,e,o,n,s,a);return i!=null&&(N=Et(N,i)),Jn(N,c,u,l)}let p=T(r,"x","depthwiseConv2d","float32"),m=T(t,"filter","depthwiseConv2d","float32"),f=p,d=!1;p.rank===3&&(d=!0,f=P(p,[1,p.shape[0],p.shape[1],p.shape[2]])),E(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),E(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),E(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),E(ge(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),Jt("fused depthwiseConv2d",o,a);let g=Wn(f.shape,m.shape,e,s,o,a,!0),h;i!=null&&(h=T(i,"bias","fused conv2d"),[h]=ft(h,p),Tt(g.outShape,h.shape));let x;u!=null&&(x=T(u,"prelu weights","fused depthwiseConv2d"));let b=(N,$)=>{E(zn(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[R,F,A,D]=$,O=Zn(N,A,c),L=F0(F.shape,O,R,e,o,s,a),B=R0(F,O,R.shape,e,o,s,a);if(D!=null){let V=Qn(h,O);return[L,B,V]}return[L,B]},S={x:f,filter:m,bias:h,preluActivationWeights:x},w={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:a,activation:c,leakyreluAlpha:l};return i==null?ke(($,R,F)=>{let A=k.runKernel(Fn,S,w);return F([R,$,A]),d&&(A=P(A,[A.shape[1],A.shape[2],A.shape[3]])),{value:A,gradFunc:b}})(f,m):ke(($,R,F,A)=>{let D=k.runKernel(Fn,S,w);return A([R,$,D,F]),d&&(D=P(D,[D.shape[1],D.shape[2],D.shape[3]])),{value:D,gradFunc:b}})(f,m,h)}var A0=I({fusedDepthwiseConv2d_:V_});function U_({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:a,leakyreluAlpha:i=.2}){if(ts(k.state.gradientDepth,s)===!1){let O=St(r,t,e,o);return n!=null&&(O=Et(O,n)),Jn(O,s,a,i)}let c=T(r,"a","fused matMul"),u=T(t,"b","fused matMul");[c,u]=ft(c,u);let l=e?c.shape[c.rank-2]:c.shape[c.rank-1],p=o?u.shape[u.rank-1]:u.shape[u.rank-2],m=e?c.shape[c.rank-1]:c.shape[c.rank-2],f=o?u.shape[u.rank-2]:u.shape[u.rank-1],d=c.shape.slice(0,-2),g=u.shape.slice(0,-2),h=yt(d),x=yt(g);E(l===p,()=>`Error in fused matMul: inner shapes (${l}) and (${p}) of Tensors with shapes ${c.shape} and ${u.shape} and transposeA=${e} and transposeB=${o} must match.`);let S=Tt(c.shape.slice(0,-2),u.shape.slice(0,-2)).concat([m,f]),w=e?P(c,[h,l,m]):P(c,[h,m,l]),N=o?P(u,[x,f,p]):P(u,[x,p,f]),$;n!=null&&($=T(n,"bias","fused matMul"),[$]=ft($,c),Tt(S,$.shape));let R;a!=null&&(R=T(a,"prelu weights","fused matMul"));let F=(O,L)=>{let[B,V,M,W]=L,G=Zn(P(O,M.shape),M,s),U,H;if(!e&&!o?(U=St(G,V,!1,!0),H=St(B,G,!0,!1)):!e&&o?(U=St(G,V,!1,!1),H=St(G,B,!0,!1)):e&&!o?(U=St(V,G,!1,!0),H=St(B,G,!1,!1)):(U=St(V,G,!0,!0),H=St(G,B,!0,!0)),n!=null){let K=Qn(W,G);return[U,H,K]}else return[U,H]},A={a:w,b:N,bias:$,preluActivationWeights:R},D={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:i};return n==null?ke((L,B,V)=>{let M=k.runKernel($n,A,D);return V([L,B,M]),{value:P(M,S),gradFunc:F}})(w,N):ke((L,B,V,M)=>{let W=k.runKernel($n,A,D);return M([L,B,W,V]),{value:P(W,S),gradFunc:F}})(w,N,$)}var _0=I({fusedMatMul_:U_});function z_(r){return Tc(r,.54,.46)}var D0=I({hammingWindow_:z_});function W_(r){return Tc(r,.5,.5)}var Sl=I({hannWindow_:W_});function G_(r,t,e,o=!1,n=0){let s=0,a=[];for(;s+t<=r.size;)a.push(gt(r,s,t)),s+=e;if(o)for(;s<r.size;){let i=s+t-r.size,c=_t([gt(r,s,t-i),yo([i],n)]);a.push(c),s+=e}return a.length===0?vo([],[0,t]):P(_t(a),[a.length,t])}var wl=I({frame_:G_});function H_(r,t,e,o,n=Sl){o==null&&(o=Sd(t));let s=wl(r,t,e),a=at(s,n(t));return di(a,o)}var O0=I({stft_:H_});function q_(r,t,e,o,n="bilinear",s=0){let a=T(r,"image","cropAndResize"),i=T(t,"boxes","cropAndResize","float32"),c=T(e,"boxInd","cropAndResize","int32"),u=i.shape[0];E(a.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&i.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${u},4] but had shape ${i.shape}.`),E(c.rank===1&&c.shape[0]===u,()=>`Error in cropAndResize: boxInd must be have size [${u}] but had shape ${i.shape}.`),E(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),E(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),E(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let l={image:a,boxes:i,boxInd:c},p={method:n,extrapolationValue:s,cropSize:o};return k.runKernel(Vs,l,p)}var P0=I({cropAndResize_:q_});function K_(r){let t=T(r,"image","flipLeftRight","float32");E(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return k.runKernel(Zs,e,{})}var L0=I({flipLeftRight_:K_});function j_(r){let t=T(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];E(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),E(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,To(t,n)}var B0=I({grayscaleToRGB_:j_});function X_(r,t,e=0,o=.5){let n=T(r,"image","rotateWithOffset","float32");E(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},a={radians:t,fillValue:e,center:o};return k.runKernel(Ya,s,a)}var M0=I({rotateWithOffset_:X_});function Je(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let a=r.shape[0];return e=Math.min(e,a),E(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),E(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),E(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),E(t.rank===1,()=>"scores must be a 1D tensor"),E(t.shape[0]===a,()=>`scores has incompatible shape with boxes. Expected ${a}, but was ${t.shape[0]}`),E(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function Y_(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=T(r,"boxes","nonMaxSuppression","float32"),a=T(t,"scores","nonMaxSuppression","float32"),i=Je(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let c={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return k.runKernel(pa,{boxes:s,scores:a},c)}var V0=I({nonMaxSuppression_:Y_});function U0(r,t,e){let o=Z_(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function Z_(r,t,e){return J_(r,t,e||Q_)}function Q_(r,t){return r>t?1:r<t?-1:0}function J_(r,t,e){let o=0,n=r.length,s=0,a=!1;for(;o<n;){s=o+(n-o>>>1);let i=e(t,r[s]);i>0?o=s+1:(n=s,a=!i)}return a?o:-o-1}function Il(r,t,e,o,n){return Id(r,t,e,o,n,0)}function vl(r,t,e,o,n,s){return Id(r,t,e,o,n,0,!1,s,!0)}function Nl(r,t,e,o,n,s){return Id(r,t,e,o,n,s,!0)}function Id(r,t,e,o,n,s,a=!1,i=!1,c=!1){let u=[];for(let h=0;h<t.length;h++)t[h]>n&&u.push({score:t[h],boxIndex:h,suppressBeginIndex:0});u.sort(z0);let l=s>0?-.5/s:0,p=[],m=[];for(;p.length<e&&u.length>0;){let h=u.pop(),{score:x,boxIndex:b,suppressBeginIndex:S}=h;if(x<n)break;let w=!1;for(let N=p.length-1;N>=S;--N){let $=tD(r,b,p[N]);if($>=o){w=!0;break}if(h.score=h.score*eD(o,l,$),h.score<=n)break}h.suppressBeginIndex=p.length,w||(h.score===x?(p.push(b),m.push(h.score)):h.score>n&&U0(u,h,z0))}let f=p.length,d=e-f;i&&d>0&&(p.push(...new Array(d).fill(0)),m.push(...new Array(d).fill(0)));let g={selectedIndices:p};return a&&(g.selectedScores=m),c&&(g.validOutputs=f),g}function tD(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),a=Math.min(o[1],o[3]),i=Math.max(o[0],o[2]),c=Math.max(o[1],o[3]),u=Math.min(n[0],n[2]),l=Math.min(n[1],n[3]),p=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(i-s)*(c-a),d=(p-u)*(m-l);if(f<=0||d<=0)return 0;let g=Math.max(s,u),h=Math.max(a,l),x=Math.min(i,p),b=Math.min(c,m),S=Math.max(x-g,0)*Math.max(b-h,0);return S/(f+d-S)}function eD(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function z0(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function rD(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=T(r,"boxes","nonMaxSuppressionAsync"),a=T(t,"scores","nonMaxSuppressionAsync"),i=Je(s,a,e,o,n);e=i.maxOutputSize,o=i.iouThreshold,n=i.scoreThreshold;let c=await Promise.all([s.data(),a.data()]),u=c[0],l=c[1],{selectedIndices:p}=Il(u,l,e,o,n);return s!==r&&s.dispose(),a!==t&&a.dispose(),xe(p,"int32")}var W0=rD;function oD(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=T(r,"boxes","nonMaxSuppression"),i=T(t,"scores","nonMaxSuppression"),c=Je(a,i,e,o,n,s);e=c.maxOutputSize,o=c.iouThreshold,n=c.scoreThreshold,s=c.softNmsSigma;let u={boxes:a,scores:i},l={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},p=k.runKernel(fa,u,l);return{selectedIndices:p[0],selectedScores:p[1]}}var G0=I({nonMaxSuppressionWithScore_:oD});async function nD(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let a=T(r,"boxes","nonMaxSuppressionAsync"),i=T(t,"scores","nonMaxSuppressionAsync"),c=Je(a,i,e,o,n,s);e=c.maxOutputSize,o=c.iouThreshold,n=c.scoreThreshold,s=c.softNmsSigma;let u=await Promise.all([a.data(),i.data()]),l=u[0],p=u[1],{selectedIndices:m,selectedScores:f}=Nl(l,p,e,o,n,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:xe(m,"int32"),selectedScores:xe(f)}}var H0=nD;function sD(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=T(r,"boxes","nonMaxSuppression"),i=T(t,"scores","nonMaxSuppression"),c=Je(a,i,e,o,n,null),u=c.maxOutputSize,l=c.iouThreshold,p=c.scoreThreshold,m={boxes:a,scores:i},f={maxOutputSize:u,iouThreshold:l,scoreThreshold:p,padToMaxOutputSize:s},d=k.runKernel(ma,m,f);return{selectedIndices:d[0],validOutputs:d[1]}}var q0=I({nonMaxSuppressionPadded_:sD});async function aD(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let a=T(r,"boxes","nonMaxSuppressionAsync"),i=T(t,"scores","nonMaxSuppressionAsync"),c=Je(a,i,e,o,n,null),u=c.maxOutputSize,l=c.iouThreshold,p=c.scoreThreshold,[m,f]=await Promise.all([a.data(),i.data()]),{selectedIndices:d,validOutputs:g}=vl(m,f,u,l,p,s);return a!==r&&a.dispose(),i!==t&&i.dispose(),{selectedIndices:xe(d,"int32"),validOutputs:lt(g,"int32")}}var K0=aD;function iD(r,t,e=!1,o=!1){let n=T(r,"images","resizeBilinear");E(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),E(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},c={alignCorners:e,halfPixelCenters:o,size:t},u=k.runKernel(Na,i,c);return a?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var j0=I({resizeBilinear_:iD});function cD(r,t,e=!1,o=!1){let n=T(r,"images","resizeNearestNeighbor");E(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),E(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),E(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),E(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,a=!1;n.rank===3&&(a=!0,s=P(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,i={images:s},c={alignCorners:e,halfPixelCenters:o,size:t},u=k.runKernel(va,i,c);return a?P(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var X0=I({resizeNearestNeighbor_:cD});function uD(r,t="binary",e=!1,o=.5){let n=T(r,"image","threshold"),s=.2989,a=.587,i=.114,c=n.shape[0]*n.shape[1],u=at(xe([o]),255),l,p,m,f;if(E(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),E(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),E(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),E(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[l,p,m]=Kr(n,[1,1,1],-1);let h=at(l,s),x=at(p,a),b=at(m,i);f=Et(Et(h,x),b)}else f=r;if(t==="otsu"){let h=Bu(kt(hl(f),"int32"),le([]),256);u=lD(h,c)}let d=e?mi(f,u):Hn(f,u);return kt(at(d,255),"int32")}function lD(r,t){let e=xe([-1]),o=xe([0]),n=xe([0]),s,a,i,c,u,l;for(let p=0;p<r.size-1;p++){s=gt(r,0,p+1),a=gt(r,p+1),u=Ht(wt(s),t),l=Ht(wt(a),t);let m=wt(at(s,So(0,s.size)));i=Ht(m,wt(s));let f=yo(a.shape,s.size),d=Et(So(0,a.size),f),g=at(a,d);c=Ht(wt(g),wt(a));let h=pt(i,c),x=pt(i,c),b=at(u,l);n=at(at(b,h),x);let S=Hn(n,o);o=hr(S,n,o),e=hr(S,xe([p]),e)}return e}var Y0=I({threshold_:uD});function pD(r,t,e="nearest",o="constant",n=0,s){let a=T(r,"image","transform","float32"),i=T(t,"transforms","transform","float32");E(a.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${a.rank}.`),E(i.rank===2&&(i.shape[0]===a.shape[0]||i.shape[0]===1)&&i.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),E(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let c={image:a,transforms:i},u={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return k.runKernel(Ha,c,u)}var Z0=I({transform_:pD});function mD(r,t,e){E(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),E(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`);let o=T(r,"a","bandPart");E(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,a]=o.shape.slice(-2);if(!(t<=s))throw new Error(`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`);if(!(e<=a))throw new Error(`bandPart(): numUpper (${e}) must not be greater than the number of columns (${a}).`);t<0&&(t=s),e<0&&(e=a);let i=P(So(0,s,1,"int32"),[-1,1]),c=So(0,a,1,"int32"),u=pt(i,c),l=qn(mi(u,lt(+t,"int32")),ju(u,lt(-e,"int32"))),p=Qe([s,a],o.dtype);return P(Se(ze(P(o,[-1,s,a])).map(m=>hr(l,m,p))),n)}var Q0=I({bandPart_:mD});function fD(r){let t;if(Array.isArray(r)){t=!1,E(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)E(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=Kr(r,r.shape[0],0).map(n=>Io(n,[0]));E(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(k.tidy(()=>{let s=o[n];if(n>0)for(let a=0;a<n;++a){let i=at(wt(at(e[a],s)),e[a]);s=pt(s,i)}return Ht(s,Gn(s,"euclidean"))}));return t?Se(e,0):e}var J0=I({gramSchmidt_:fD});function dD(r,t=!1){if(E(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return tC(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((c,u)=>c*u),o=ze(P(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(c=>{let[u,l]=tC(c,t);n.push(u),s.push(l)});let a=P(Se(n,0),r.shape),i=P(Se(s,0),r.shape);return[a,i]}}function tC(r,t=!1){return k.tidy(()=>{E(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=Hu(e),s=De(r),a=vo([[1]],[1,1]),i=De(a),c=e>=o?o:e;for(let u=0;u<c;++u){let l=s,p=i,m=n;[i,s,n]=k.tidy(()=>{let f=gt(s,[u,u],[e-u,1]),d=Gn(f),g=gt(s,[u,u],[1,1]),h=hr(Hn(g,0),vo([[-1]]),vo([[1]])),x=pt(g,at(h,d)),b=Ht(f,x);b.shape[0]===1?i=De(a):i=_t([a,gt(b,[1,0],[b.shape[0]-1,b.shape[1]])],0);let S=Te(Ht(St(h,x),d)),w=gt(s,[u,0],[e-u,o]),N=at(S,i),$=Ru(i);if(u===0)s=pt(w,St(N,St($,w)));else{let A=pt(w,St(N,St($,w)));s=_t([gt(s,[0,0],[u,o]),A],0)}let R=Ru(N),F=gt(n,[0,u],[e,n.shape[1]-u]);if(u===0)n=pt(F,St(St(F,i),R));else{let A=pt(F,St(St(F,i),R));n=_t([gt(n,[0,0],[e,u]),A],1)}return[i,s,n]}),Xx([l,p,m])}return!t&&e>o&&(n=gt(n,[0,0],[e,o]),s=gt(s,[0,0],[o,o])),[n,s]})}var eC=I({qr_:dD});var Yt;(function(r){r[r.NONE=0]="NONE",r[r.MEAN=1]="MEAN",r[r.SUM=2]="SUM",r[r.SUM_BY_NONZERO_WEIGHTS=3]="SUM_BY_NONZERO_WEIGHTS"})(Yt||(Yt={}));function hD(r,t,e=Yt.SUM_BY_NONZERO_WEIGHTS){let o=T(r,"losses","computeWeightedLoss"),n=null;t!=null&&(n=T(t,"weights","computeWeightedLoss"));let s=n==null?o:at(o,n);if(e===Yt.NONE)return s;if(e===Yt.SUM)return wt(s);if(e===Yt.MEAN){if(n==null)return Kn(s);{let a=o.size/n.size,i=Ht(wt(s),wt(n));return a>1?Ht(i,lt(a)):i}}if(e===Yt.SUM_BY_NONZERO_WEIGHTS){if(n==null)return Ht(wt(s),lt(o.size));{let a=at(n,$r(o.shape)),i=kt(wt(sl(a,lt(0))),"float32");return Ht(wt(s),i)}}throw Error(`Unknown reduction: ${e}`)}var pe=I({computeWeightedLoss_:hD});function gD(r,t,e,o=Yt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","absoluteDifference"),s=T(t,"predictions","absoluteDifference"),a=null;e!=null&&(a=T(e,"weights","absoluteDifference")),jt(n.shape,s.shape,"Error in absoluteDifference: ");let i=he(pt(n,s));return pe(i,a,o)}var rC=I({absoluteDifference_:gD});function xD(r,t,e,o,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","cosineDistance"),a=T(t,"predictions","cosineDistance"),i=null;o!=null&&(i=T(o,"weights","cosineDistance")),jt(s.shape,a.shape,"Error in cosineDistance: ");let c=lt(1),u=pt(c,wt(at(s,a),e,!0));return pe(u,i,n)}var oC=I({cosineDistance_:xD});function yD(r,t,e,o=Yt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","hingeLoss"),s=T(t,"predictions","hingeLoss"),a=null;e!=null&&(a=T(e,"weights","hingeLoss")),jt(n.shape,s.shape,"Error in hingeLoss: ");let i=lt(1);n=pt(at(lt(2),n),i);let c=wo(pt(i,at(n,s)));return pe(c,a,o)}var nC=I({hingeLoss_:yD});function bD(r,t,e,o=1,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","huberLoss"),a=T(t,"predictions","huberLoss"),i=null;e!=null&&(i=T(e,"weights","huberLoss")),jt(s.shape,a.shape,"Error in huberLoss: ");let c=lt(o),u=he(pt(a,s)),l=nl(u,c),p=pt(u,l),m=Et(at(lt(.5),Co(l)),at(c,p));return pe(m,i,n)}var sC=I({huberLoss_:bD});function CD(r,t,e,o=1e-7,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"labels","logLoss"),a=T(t,"predictions","logLoss"),i=null;e!=null&&(i=T(e,"weights","logLoss")),jt(s.shape,a.shape,"Error in logLoss: ");let c=lt(1),u=lt(o),l=Te(at(s,qr(Et(a,u)))),p=at(pt(c,s),qr(Et(pt(c,a),u))),m=pt(l,p);return pe(m,i,n)}var aC=I({logLoss_:CD});function TD(r,t,e,o=Yt.SUM_BY_NONZERO_WEIGHTS){let n=T(r,"labels","meanSquaredError"),s=T(t,"predictions","meanSquaredError"),a=null;e!=null&&(a=T(e,"weights","meanSquaredError")),jt(n.shape,s.shape,"Error in meanSquaredError: ");let i=yl(n,s);return pe(i,a,o)}var iC=I({meanSquaredError_:TD});function SD(r,t){let e=T(r,"labels","sigmoidCrossEntropyWithLogits"),o=T(t,"logits","sigmoidCrossEntropyWithLogits");jt(e.shape,o.shape,"Error in sigmoidCrossEntropyWithLogits: ");let n=wo(o),s=at(o,e),a=Zu(Ze(Te(he(o))));return Et(pt(n,s),a)}function wD(r,t,e,o=0,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"multiClassLabels","sigmoidCrossEntropy"),a=T(t,"logits","sigmoidCrossEntropy"),i=null;if(e!=null&&(i=T(e,"weights","sigmoidCrossEntropy")),jt(s.shape,a.shape,"Error in sigmoidCrossEntropy: "),o>0){let u=lt(o),l=lt(1),p=lt(.5);s=Et(at(s,pt(l,u)),at(p,u))}let c=SD(s,a);return pe(c,i,n)}var cC=I({sigmoidCrossEntropy_:wD});function ID(r,t,e=-1){if(e===-1&&(e=t.rank-1),e!==t.rank-1)throw Error(`Softmax cross entropy along a non-last dimension is not yet supported. Labels / logits was rank ${t.rank} and dim was ${e}`);return ke((n,s,a)=>{let c=Ju(s,[e],!0),u=pt(kt(s,"float32"),c);a([n,u]);let l=Te(at(u,n));return{value:wt(l,[e]),gradFunc:(f,d)=>{let[g,h]=d,x=Gr(f.shape,[e]);return[at(P(f,x),pt(kt(g,"float32"),Ze(h))),at(P(f,x),pt(Ze(h),kt(g,"float32")))]}}})(r,t)}function vD(r,t,e,o=0,n=Yt.SUM_BY_NONZERO_WEIGHTS){let s=T(r,"onehotLabels","softmaxCrossEntropy"),a=T(t,"logits","softmaxCrossEntropy"),i=null;if(e!=null&&(i=T(e,"weights","softmaxCrossEntropy")),jt(s.shape,a.shape,"Error in softmaxCrossEntropy: "),o>0){let u=lt(o),l=lt(1),p=lt(s.shape[1]);s=Et(at(s,pt(l,u)),Ht(u,p))}let c=ID(s,a);return pe(c,i,n)}var uC=I({softmaxCrossEntropy_:vD});function ND(r,t,e,o){let n=T(r,"indices","sparseFillEmptyRows","int32"),s=T(t,"values","sparseFillEmptyRows"),a=T(e,"denseShape","sparseFillEmptyRows","int32"),i=T(o,"defaultValue","sparseFillEmptyRows",s.dtype);if(n.rank!==2)throw new Error(`Indices should be Tensor2D but received shape
        ${n.shape}`);if(s.rank!==1)throw new Error(`Values should be Tensor1D but received shape ${s.shape}`);if(a.rank!==1)throw new Error(`Dense shape should be Tensor1D but received shape ${a.shape}`);if(i.rank!==0)throw new Error(`Default value should be a scalar but received shape ${i.shape}`);let c={indices:n,values:s,denseShape:a,defaultValue:i},u=k.runKernel(Oa,c);return{outputIndices:u[0],outputValues:u[1],emptyRowIndicator:u[2],reverseIndexMap:u[3]}}var lC=I({sparseFillEmptyRows_:ND});function kD(r,t,e){let o=T(r,"inputIndices","sparseReshape","int32"),n=T(t,"inputShape","sparseReshape","int32"),s=T(e,"newShape","sparseReshape","int32");if(o.rank!==2)throw new Error(`Input indices should be Tensor2D but received shape
        ${o.shape}`);if(n.rank!==1)throw new Error(`Input shape should be Tensor1D but received shape ${n.shape}`);if(s.rank!==1)throw new Error(`New shape should be Tensor1D but received shape ${s.shape}`);let a={inputIndices:o,inputShape:n,newShape:s},i=k.runKernel(Pa,a);return{outputIndices:i[0],outputShape:i[1]}}var pC=I({sparseReshape_:kD});function ED(r,t,e){let o=T(r,"data","sparseSegmentMean"),n=T(t,"indices","sparseSegmentMean","int32"),s=T(e,"segmentIds","sparseSegmentMean","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
          ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
          ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(La,a)}var mC=I({sparseSegmentMean_:ED});function $D(r,t,e){let o=T(r,"data","sparseSegmentSum"),n=T(t,"indices","sparseSegmentSum","int32"),s=T(e,"segmentIds","sparseSegmentSum","int32");if(o.rank<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.rank!==1)throw new Error(`Indices should be Tensor1D but received shape
         ${n.shape}`);if(s.rank!==1)throw new Error(`Segment ids should be Tensor1D but received shape
         ${s.shape}`);let a={data:o,indices:n,segmentIds:s};return k.runKernel(Ba,a)}var fC=I({sparseSegmentSum_:$D});function RD(r,t,e,o,n,s,a,i){let c=T(r,"data","stringNGrams","string");if(c.dtype!=="string")throw new Error("Data must be of datatype string");if(c.shape.length!==1)throw new Error(`Data must be a vector, saw: ${c.shape}`);let u=T(t,"dataSplits","stringNGrams");if(u.dtype!=="int32")throw new Error("Data splits must be of datatype int32");let l={separator:e,nGramWidths:o,leftPad:n,rightPad:s,padWidth:a,preserveShortSequences:i},p={data:c,dataSplits:u},m=k.runKernel(Ua,p,l);return{nGrams:m[0],nGramsSplits:m[1]}}var dC=I({stringNGrams_:RD});function FD(r,t,e=!0){let o=T(r,"input","stringSplit","string"),n=T(t,"delimiter","stringSplit","string");if(o.rank!==1)throw new Error(`Input should be Tensor1D but received shape ${o.shape}`);if(n.rank!==0)throw new Error(`Delimiter should be a scalar but received shape ${n.shape}`);let s={skipEmpty:e},a={input:o,delimiter:n},i=k.runKernel(za,a,s);return{indices:i[0],values:i[1],shape:i[2]}}var hC=I({stringSplit_:FD});function AD(r,t){let e=T(r,"input","stringToHashBucketFast","string"),o={numBuckets:t};if(t<=0)throw new Error("Number of buckets must be at least 1");let n={input:e};return k.runKernel(Wa,n,o)}var gC=I({stringToHashBucketFast_:AD});var _D={fft:fi,ifft:Yn,rfft:di,irfft:xl},DD={hammingWindow:D0,hannWindow:Sl,frame:wl,stft:O0},OD={flipLeftRight:L0,grayscaleToRGB:B0,resizeNearestNeighbor:X0,resizeBilinear:j0,rotateWithOffset:M0,cropAndResize:P0,nonMaxSuppression:V0,nonMaxSuppressionAsync:W0,nonMaxSuppressionWithScore:G0,nonMaxSuppressionWithScoreAsync:H0,nonMaxSuppressionPadded:q0,nonMaxSuppressionPaddedAsync:K0,threshold:Y0,transform:Z0},PD={bandPart:Q0,gramSchmidt:J0,qr:eC},LD={absoluteDifference:rC,computeWeightedLoss:pe,cosineDistance:oC,hingeLoss:nC,huberLoss:sC,logLoss:aC,meanSquaredError:iC,sigmoidCrossEntropy:cC,softmaxCrossEntropy:uC},BD={sparseFillEmptyRows:lC,sparseReshape:pC,sparseSegmentMean:mC,sparseSegmentSum:fC},MD={stringNGrams:dC,stringSplit:hC,stringToHashBucketFast:gC};var VD=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function vd(){return new Promise(r=>VD(()=>r()))}var v={};Ft(v,{ERF_A1:()=>oO,ERF_A2:()=>nO,ERF_A3:()=>sO,ERF_A4:()=>aO,ERF_A5:()=>iO,ERF_P:()=>rO,PARALLELIZE_THRESHOLD:()=>kl,RowPartitionType:()=>Fr,SELU_SCALE:()=>eO,SELU_SCALEALPHA:()=>tO,applyActivation:()=>Jn,assertAndGetBroadcastShape:()=>Tt,assertAxesAreInnerMostDims:()=>mF,assertParamsConsistent:()=>UD,assignToTypedArray:()=>fO,axesAreInnerMostDims:()=>dd,calculateShapes:()=>B2,checkEinsumDimSizes:()=>bO,checkPadOnDimRoundingMode:()=>Jt,combineLocations:()=>tb,combineRaggedTensorToTensorShapes:()=>WD,complexWithEvenIndex:()=>lO,complexWithOddIndex:()=>pO,computeConv2DInfo:()=>Wn,computeConv3DInfo:()=>Sy,computeDefaultPad:()=>fd,computeDilation2DInfo:()=>fR,computeOptimalWindowSize:()=>KD,computeOutAndReduceShapes:()=>pF,computeOutShape:()=>zD,computePool2DInfo:()=>md,computePool3DInfo:()=>dR,convertConv2DDataFormat:()=>wy,decodeEinsumEquation:()=>xO,eitherStridesOrDilationsAreOne:()=>ge,expandShapeToKeepDim:()=>Gr,exponent:()=>hO,exponents:()=>dO,fromStringArrayToUint8:()=>VO,fromUint8ToStringArray:()=>MO,getAxesPermutation:()=>fF,getBroadcastDims:()=>Qx,getComplexWithIndex:()=>mO,getEinsumComputePath:()=>CO,getEinsumPermutation:()=>yO,getFusedBiasGradient:()=>Qn,getFusedDyActivation:()=>Zn,getImageCenter:()=>jD,getInnerMostAxes:()=>hF,getPermuted:()=>YD,getRaggedRank:()=>HD,getReductionAxes:()=>Fu,getReshaped:()=>XD,getReshapedPermuted:()=>ZD,getRowPartitionTypesHelper:()=>GD,getSliceBeginCoords:()=>QD,getSliceSize:()=>JD,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>IO,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>vO,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>NO,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>$O,getSparseReshapeInputOutputMismatchErrorMessage:()=>FO,getSparseReshapeInputOutputMultipleErrorMessage:()=>RO,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>kO,getSparseReshapeNegativeOutputDimErrorMessage:()=>EO,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>OO,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>AO,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>_O,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>DO,getUndoAxesPermutation:()=>dF,isIdentityPermutation:()=>TO,log:()=>O$,mergeRealAndImagArrays:()=>cO,prepareAndValidate:()=>L2,prepareSplitSize:()=>wO,segment_util:()=>kd,shouldFuse:()=>ts,slice_util:()=>se,splitRealAndImagArrays:()=>uO,tupleValuesAreOne:()=>zn,upcastType:()=>Qt,validateDefaultValueShape:()=>qD,validateInput:()=>ud,validateUpdateShape:()=>ty,warn:()=>Ur});function UD(r,t){let e=r[0].length;r.forEach((n,s)=>{E(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),E(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let a=0;a<e;a++)E(a===t||n[a]===o[a],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function zD(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var Fr;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Fr||(Fr={}));function WD(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],a=o[o.length-e.length+n],i=o[a];if(s>=0)if(i>=0){if(i!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${i}`)}else o[a]=s}return o}function GD(r){let t={FIRST_DIM_SIZE:Fr.FIRST_DIM_SIZE,VALUE_ROWIDS:Fr.VALUE_ROWIDS,ROW_LENGTHS:Fr.ROW_LENGTHS,ROW_SPLITS:Fr.ROW_SPLITS,ROW_LIMITS:Fr.ROW_LIMITS,ROW_STARTS:Fr.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function HD(r){return r.length===0?0:r[0]===Fr.FIRST_DIM_SIZE?r.length-1:r.length}function qD(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],a=t[n+1];if(s>=0&&a>=0&&s!==1&&s!==a)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${a}`)}}var kl=30;function KD(r){return r<=kl?r:bs(r,Math.floor(Math.sqrt(r)))}function jD(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function XD(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let a=0;a<s;++a)n=n.concat([r[a+1]/t[a],t[a]]);n=n.concat(r.slice(s+1))}return n}function YD(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let a=1;a<r;++a)a>=t*2+1||a%2===1?s.push(a):n.push(a);o.push(...n),o.push(0),o.push(...s)}return o}function ZD(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function QD(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function JD(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var tO=1.7580993408473768,eO=1.0507009873554805;var rO=.3275911,oO=.254829592,nO=-.284496736,sO=1.421413741,aO=-1.453152027,iO=1.061405429;function cO(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function uO(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function lO(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function pO(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function mO(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function fO(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function dO(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function hO(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var Nd="->",gO=/->/g,xC=",",yC="...";function xO(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(gO,"").length)/Nd.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${Nd}").`);let[o,n]=r.split(Nd);E(o.indexOf(yC)===-1,()=>`The ellipsis notation ("${yC}") is not supported yet.`);let s=o.split(xC),a=s.length;if(t!==a)throw new Error(`Expected ${a} input tensors, received ${t}`);if(a>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let i=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(d=>d.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);i.indexOf(f)===-1&&i.push(f)}for(let m=0;m<o.length;++m){let f=o[m];i.indexOf(f)===-1&&f!==xC&&i.push(f)}let c=new Array(s.length);for(let m=0;m<a;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);c[m]=[];for(let f=0;f<s[m].length;++f)c[m].push(i.indexOf(s[m][f]))}let u=i.length,l=n.length,p=[];for(let m=l;m<u;++m)p.push(m);return{allDims:i,summedDims:p,idDims:c}}function yO(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function bO(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let a=0;a<t[n].length;++a)o[t[n][a]]===void 0?o[t[n][a]]=s[a]:E(o[t[n][a]]===s[a],()=>`Expected dimension ${o[t[n][a]]} at axis ${a} of input shaped ${JSON.stringify(s)}, but got dimension ${s[a]}`)}}function CO(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let a=0;a<n;++a)o.push([]);let s=[];for(let a=0;a<e.length;++a){let i=e[a],c=SO(t,i);for(let u of c)s.indexOf(u)===-1&&(o[a].push(u),s.push(u))}return{path:e,steps:o}}function TO(r){return r.every((t,e)=>t===e)}function SO(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function wO(r,t,e=0){let o=[];if(typeof t=="number")E(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((a,i)=>(i===-1&&(a+=1),a),0);E(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let a=t.reduce((i,c)=>c>0?i+c:i);t[s]=r.shape[e]-a}E(r.shape[e]===t.reduce((a,i)=>a+i),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function IO(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function vO(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function NO(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function kO(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function EO(r,t){return`size ${r} must be non-negative, not ${t}`}function $O(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function RO(r,t){let e=yt(r),o=yt(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function FO(r,t){let e=yt(r),o=yt(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function AO(){return"segment ids must be >= 0"}function _O(){return"segment ids are not increasing"}function DO(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function OO(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var kd={};Ft(kd,{collectGatherOpShapeInfo:()=>BO,computeOutShape:()=>LO,segOpComputeOptimalWindowSize:()=>PO});function PO(r,t){let e=!1,o;for(r<=kl?(o=r,e=!0):o=bs(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=bs(r,o+1);return o}function LO(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function BO(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let p=0;p<o;++p)if(r.shape[p]!==t.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${t.shape[p]}.`);let a=r.shape[e],i=[],c=1,u=1,l=1;for(let p=0;p<o;++p)i.push(r.shape[p]),c*=r.shape[p];for(let p=o;p<e;p++)i.push(r.shape[p]),u*=r.shape[p];for(let p=o;p<n;p++)i.push(t.shape[p]);for(let p=e+1;p<s;p++)i.push(r.shape[p]),l*=r.shape[p];return{batchSize:c,sliceSize:l,outerSize:u,dimSize:a,outputShape:i}}function MO(r){try{return r.map(t=>ei(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function VO(r){return r.map(t=>ti(t))}var me={};Ft(me,{nonMaxSuppressionV3Impl:()=>Il,nonMaxSuppressionV4Impl:()=>vl,nonMaxSuppressionV5Impl:()=>Nl,whereImpl:()=>Cl});var UO=_();UO.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var We;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(We||(We={}));var bC;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(bC||(bC={}));var WO={};function El(r){return WO[r]}function C(r,t,e,o,n){let s=t.inputParams[r];if(s&&s.inputIndexStart!==void 0){let i=s.inputIndexStart,c=s.inputIndexEnd===0?void 0:s.inputIndexEnd===void 0?i+1:s.inputIndexEnd;if(s.type==="tensor")return re(t.inputNames[s.inputIndexStart],e,o,n);if(s.type==="tensors")return t.inputNames.slice(i,c).map(m=>re(m,e,o,n));let u=re(t.inputNames.slice(i)[0],e,o,n),l=u.dataSync();return s.type==="number"?l[0]:y.toNestedArray(u.shape,l)}let a=t.attrParams[r];return a&&a.value}function re(r,t,e,o){let[n,s]=we(r);if(o!=null){let i=o.getHashTableHandleByName(n);if(i!=null)return i}let a=e.currentContextIds.find(i=>!!t[$l(n,i)]);return a!==void 0?t[$l(n,a)][s]:void 0}function CC(r,t,e){return t[$l(r,e.currentContextId)]}function tr(r,t){let[e,o,n]=we(r);return[$l(e,t&&t.currentContextId),o,n]}function $l(r,t){return t?`${r}-${t}`:r}function we(r){let t=r.split(":");if(t.length===1)return[r,0,void 0];let e=t[0],o=t.length===3?t[1]:void 0,n=Number(t[t.length-1]);return[e,n,o]}function Sc(r,t,e){let o=C("pad",r,t,e);if(o==="explicit"){o=C("explicitPaddings",r,t,e);let n=[[0,0],[0,0],[0,0],[0,0]];for(let s=0;s<4;s++)n[s][0]=o[s*2],n[s][1]=o[s*2+1];return n}return o}function gr(r){return r.kept?r:De(r)}var $d={};Ft($d,{json:()=>GO});var GO=[{tfOpName:"Add",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddV2",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AddN",category:"arithmetic",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"BiasAdd",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"Sub",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"RealDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Div",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"DivNoNan",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorDiv",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mul",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Maximum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Minimum",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Pow",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SquaredDifference",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Mod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"FloorMod",category:"arithmetic",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Rd={};Ft(Rd,{json:()=>HO});var HO=[{tfOpName:"Abs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atan2",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Ceil",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ClipByValue",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"clipValueMin",type:"number"},{start:2,name:"clipValueMax",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Complex",category:"basic_math",inputs:[{start:0,name:"real",type:"tensor"},{start:1,name:"imag",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ComplexAbs",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cos",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Cosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Elu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Exp",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Floor",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Imag",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Neg",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Real",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"Tout",name:"outputType",type:"dtype",notSupported:!0}]},{tfOpName:"Prelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"alpha",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Relu6",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Selu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sigmoid",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sin",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Rsqrt",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Square",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Tanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Sign",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Round",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Expm1",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Log1p",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Reciprocal",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Softplus",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Asinh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Acosh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Atanh",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Erf",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Prod",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axes",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LeakyRelu",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"alpha",name:"alpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"IsNan",category:"basic_math",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Fd={};Ft(Fd,{json:()=>qO});var qO=[{tfOpName:"EmptyTensorList",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"maxNumElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"LoopCond",category:"control",inputs:[{start:0,name:"pred",type:"tensor"}]},{tfOpName:"Switch",category:"control",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"pred",type:"tensor"}]},{tfOpName:"Merge",category:"control",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}]},{tfOpName:"Enter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"frame_name",name:"frameName",type:"string"},{tfName:"is_constant",name:"isConstant",type:"bool"}]},{tfOpName:"Exit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NextIteration",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayV3",category:"control",inputs:[{start:0,name:"size",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"dynamic_size",name:"dynamicSize",type:"bool"},{tfName:"clear_after_read",name:"clearAfterRead",type:"bool"},{tfName:"identical_element_shapes",name:"identicalElementShapes",type:"bool"},{tfName:"tensor_array_name",name:"name",type:"string"}]},{tfOpName:"TensorArrayWriteV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayReadV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"TensorArrayGatherV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape",name:"elementShape",type:"shape"}]},{tfOpName:"TensorArrayScatterV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"tensor",type:"tensor"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArrayConcatV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"element_shape_except0",name:"elementShapeExcept0",type:"shape",notSupported:!0}]},{tfOpName:"TensorArraySplitV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"tensor",type:"tensor"},{start:2,name:"lengths",type:"number[]"},{start:3,name:"flowIn",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"TensorArraySizeV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"},{start:1,name:"flowIn",type:"number"}]},{tfOpName:"TensorArrayCloseV3",category:"control",inputs:[{start:0,name:"tensorArrayId",type:"tensor"}]},{tfOpName:"StatelessIf",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"If",category:"control",inputs:[{start:0,name:"cond",type:"tensor"},{start:1,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"then_branch",name:"thenBranch",type:"func"},{tfName:"else_branch",name:"elseBranch",type:"func"}]},{tfOpName:"StatelessWhile",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"While",category:"control",inputs:[{start:0,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"cond",name:"cond",type:"func"},{tfName:"body",name:"body",type:"func"}]},{tfOpName:"TensorListScatter",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListScatterV2",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"},{start:3,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGather",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"indices",type:"number[]"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListGetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListSetItem",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"index",type:"number"},{start:2,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListReserve",category:"control",inputs:[{start:0,name:"elementShape",type:"shape"},{start:1,name:"numElements",type:"number"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListFromTensor",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListStack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"},{tfName:"num_elements",name:"numElements",type:"dtype"}]},{tfOpName:"TensorListSplit",category:"control",inputs:[{start:0,name:"tensor",type:"tensor"},{start:1,name:"elementShape",type:"shape"},{start:2,name:"lengths",type:"number[]"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcat",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListConcatV2",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}],attrs:[{tfName:"element_shape",name:"elementShape",type:"shape"},{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPopBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"elementShape",type:"shape"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListPushBack",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"tensor",type:"tensor"}],attrs:[{tfName:"element_dtype",name:"elementDType",type:"dtype"}]},{tfOpName:"TensorListLength",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"}]},{tfOpName:"TensorListResize",category:"control",inputs:[{start:0,name:"tensorListId",type:"tensor"},{start:1,name:"size",type:"number"}]}];var Ad={};Ft(Ad,{json:()=>KO});var KO=[{tfOpName:"AvgPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[],notSupported:!0},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPoolWithArgmax",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"include_batch_in_index",name:"includeBatchInIndex",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"AvgPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MaxPool3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"ksize",name:"kernelSize",type:"number[]"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Conv1D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"stride",name:"stride",type:"number"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NWC"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"dilation",name:"dilation",type:"number",defaultValue:1}]},{tfOpName:"Conv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"useCudnnOnGpu",name:"useCudnnOnGpu",type:"bool"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"_FusedConv2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"use_cudnn_on_gpu",name:"useCudnnOnGpu",type:"bool",defaultValue:!0},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2}]},{tfOpName:"Conv2DBackpropInput",category:"convolution",inputs:[{start:2,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:0,name:"outputShape",type:"number[]"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]",notSupported:!0}]},{tfOpName:"DepthwiseConv2d",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"DepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"FusedDepthwiseConv2dNative",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]",defaultValue:[1,1,1,1]},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"explicit_paddings",name:"explicitPaddings",type:"number[]",defaultValue:[]}]},{tfOpName:"Conv3D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"padding",name:"pad",type:"string"},{tfName:"data_format",name:"dataFormat",type:"string",defaultValue:"NHWC"},{tfName:"dilations",name:"dilations",type:"number[]"}]},{tfOpName:"Dilation2D",category:"convolution",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"filter",type:"tensor"}],attrs:[{tfName:"strides",name:"strides",type:"number[]"},{tfName:"rates",name:"dilations",type:"number[]"},{tfName:"padding",name:"pad",type:"string"}]}];var _d={};Ft(_d,{json:()=>jO});var jO=[{tfOpName:"Fill",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"},{start:1,name:"value",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"LinSpace",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"num",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"OneHot",category:"creation",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"depth",type:"number"},{start:2,name:"onValue",type:"number",defaultValue:1},{start:3,name:"offValue",type:"number",defaultValue:0}],attrs:[{tfName:"axis",name:"axis",type:"number",notSupported:!0},{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Ones",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"OnesLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"RandomStandardNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"RandomUniform",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"minval",name:"minval",type:"number",defaultValue:0},{tfName:"maxval",name:"maxval",type:"number",defaultValue:1},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"seed",name:"seed",type:"number",defaultValue:0},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Range",category:"creation",inputs:[{start:0,name:"start",type:"number"},{start:1,name:"stop",type:"number"},{start:2,name:"step",type:"number",defaultValue:0}],attrs:[{tfName:"Tidx",name:"dtype",type:"dtype"}]},{tfOpName:"TruncatedNormal",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"means",name:"mean",type:"number",defaultValue:0},{tfName:"stddev",name:"stdDev",type:"number",defaultValue:1},{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number",defaultValue:0,notSupported:!0},{tfName:"dtype",name:"dtype",type:"dtype"},{tfName:"T",name:"T",type:"number",notSupported:!0}]},{tfOpName:"Zeros",category:"creation",inputs:[{start:0,name:"shape",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"ZerosLike",category:"creation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype"}]},{tfOpName:"Multinomial",category:"creation",inputs:[{start:0,name:"logits",type:"tensor"},{start:1,name:"numSamples",type:"number"}],attrs:[{tfName:"seed",name:"seed",type:"number"},{tfName:"seed2",name:"seed2",type:"number"},{tfName:"T",name:"dtype",type:"dtype"},{tfName:"output_dtype",name:"output_dtype",type:"dtype"}]}];var Dd={};Ft(Dd,{json:()=>XO});var XO=[{tfOpName:"NonMaxSuppressionV2",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV3",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}]},{tfOpName:"NonMaxSuppressionV4",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0},{tfName:"T_threshold",name:"threshold",type:"dtype",notSupported:!0},{tfName:"pad_to_max_output_size",name:"padToMaxOutputSize",type:"bool"}]},{tfOpName:"NonMaxSuppressionV5",category:"dynamic",inputs:[{start:0,name:"boxes",type:"tensor"},{start:1,name:"scores",type:"tensor"},{start:2,name:"maxOutputSize",type:"number"},{start:3,name:"iouThreshold",type:"number"},{start:4,name:"scoreThreshold",type:"number"},{start:5,name:"softNmsSigma",type:"number"}]},{tfOpName:"Where",category:"dynamic",inputs:[{start:0,name:"condition",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ListDiff",category:"dynamic",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"y",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Od={};Ft(Od,{json:()=>YO});var YO=[{tfOpName:"LowerBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"TopKV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"k",type:"number"}],attrs:[{tfName:"sorted",name:"sorted",type:"bool"}]},{tfOpName:"UpperBound",category:"evaluation",inputs:[{start:0,name:"sortedSequence",type:"tensor"},{start:1,name:"values",type:"tensor"}]},{tfOpName:"Unique",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"UniqueV2",category:"evaluation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]}];var Pd={};Ft(Pd,{json:()=>ZO});var ZO=[{tfOpName:"PlaceholderWithDefault",category:"graph",inputs:[{start:0,name:"default",type:"tensor"}],attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Placeholder",category:"graph",attrs:[{tfName:"shape",name:"shape",type:"shape"},{tfName:"dtype",name:"dtype",type:"dtype"}]},{tfOpName:"Const",category:"graph"},{tfOpName:"Identity",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IdentityN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Snapshot",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Rank",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Size",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"Shape",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"ShapeN",category:"graph",inputs:[{start:0,end:0,name:"x",type:"tensors"}]},{tfOpName:"Print",category:"graph",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"data",type:"tensors"}],attrs:[{tfName:"message",name:"message",type:"string"},{tfName:"first_n",name:"firstN",type:"number",notSupported:!0},{tfName:"summarize",name:"summarize",type:"number",defaultValue:3}]},{tfOpName:"NoOp",category:"graph",inputs:[]},{tfOpName:"StopGradient",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"FakeQuantWithMinMaxVars",category:"graph",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"min",name:"min",type:"number"},{tfName:"max",name:"max",type:"number"}]}];var Ld={};Ft(Ld,{json:()=>QO});var QO=[{tfOpName:"HashTable",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"HashTableV2",category:"hash_table",inputs:[],attrs:[{tfName:"shared_name",name:"sharedName",type:"string"},{tfName:"use_node_name_sharing",name:"useNodeNameSharing",type:"bool"},{tfName:"key_dtype",name:"keyDType",type:"dtype"},{tfName:"value_dtype",name:"valueDType",type:"dtype"}]},{tfOpName:"LookupTableImport",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableImportV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"values",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFind",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableFindV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"},{start:1,name:"keys",type:"tensor"},{start:2,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"Tin",name:"tIn",type:"dtype",notSupported:!0},{tfName:"Tout",name:"tOut",type:"dtype",notSupported:!0}]},{tfOpName:"LookupTableSize",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]},{tfOpName:"LookupTableSizeV2",category:"hash_table",inputs:[{start:0,name:"tableHandle",type:"tensor"}]}];var Bd={};Ft(Bd,{json:()=>JO});var JO=[{tfOpName:"ResizeBilinear",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"ResizeNearestNeighbor",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"size",type:"number[]"}],attrs:[{tfName:"align_corners",name:"alignCorners",type:"bool"},{tfName:"half_pixel_centers",name:"halfPixelCenters",type:"bool"},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"CropAndResize",category:"image",inputs:[{start:0,name:"image",type:"tensor"},{start:1,name:"boxes",type:"tensor"},{start:2,name:"boxInd",type:"tensor"},{start:3,name:"cropSize",type:"number[]"}],attrs:[{tfName:"method",name:"method",type:"string"},{tfName:"extrapolation_value",name:"extrapolationValue",type:"number"}]},{tfOpName:"ImageProjectiveTransformV3",category:"image",inputs:[{start:0,name:"images",type:"tensor"},{start:1,name:"transforms",type:"tensor"},{start:2,name:"outputShape",type:"number[]"},{start:3,name:"fillValue",type:"number"}],attrs:[{tfName:"interpolation",name:"interpolation",type:"string"},{tfName:"fill_mode",name:"fillMode",type:"string"}]}];var Md={};Ft(Md,{json:()=>tP});var tP=[{tfOpName:"Equal",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"NotEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Greater",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"GreaterEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Less",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LessEqual",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalAnd",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalNot",category:"logical",inputs:[{start:0,name:"a",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"LogicalOr",category:"logical",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Select",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SelectV2",category:"logical",inputs:[{start:0,name:"condition",type:"tensor"},{start:1,name:"a",type:"tensor"},{start:2,name:"b",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]}];var Vd={};Ft(Vd,{json:()=>eP});var eP=[{tfOpName:"_FusedMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"},{start:2,end:0,name:"args",type:"tensors"}],attrs:[{tfName:"num_args",name:"numArgs",type:"number"},{tfName:"fused_ops",name:"fusedOps",type:"string[]",defaultValue:[]},{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:1e-4},{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"leakyrelu_alpha",name:"leakyreluAlpha",type:"number",defaultValue:.2},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"MatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"transpose_a",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"transpose_b",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMul",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"BatchMatMulV2",category:"matrices",inputs:[{start:0,name:"a",type:"tensor"},{start:1,name:"b",type:"tensor"}],attrs:[{tfName:"adj_x",name:"transposeA",type:"bool",defaultValue:!1},{tfName:"adj_y",name:"transposeB",type:"bool",defaultValue:!1},{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Transpose",category:"matrices",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"perm",type:"number[]"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"Einsum",category:"matrices",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"equation",name:"equation",type:"string"},{tfName:"N",name:"n",type:"number",defaultValue:2},{tfName:"T",name:"dtype",type:"dtype"}]}];var Ud={};Ft(Ud,{json:()=>rP});var rP=[{tfOpName:"EuclideanNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool",defaultValue:!1}]},{tfOpName:"FusedBatchNorm",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV2",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"FusedBatchNormV3",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"scale",type:"tensor"},{start:2,name:"offset",type:"tensor"},{start:3,name:"mean",type:"tensor"},{start:4,name:"variance",type:"tensor"}],attrs:[{tfName:"epsilon",name:"epsilon",type:"number",defaultValue:.001},{tfName:"data_format",name:"dataFormat",type:"string",notSupported:!0}]},{tfOpName:"LRN",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"depth_radius",name:"radius",type:"number",defaultValue:5},{tfName:"bias",name:"bias",type:"number",defaultValue:1},{tfName:"alpha",name:"alpha",type:"number",defaultValue:1},{tfName:"beta",name:"beta",type:"number",defaultValue:.5}]},{tfOpName:"Softmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"LogSoftmax",category:"normalization",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"SparseToDense",category:"normalization",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!0,notSupported:!0}]}];var zd={};Ft(zd,{json:()=>oP});var oP=[{tfOpName:"Bincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}]},{tfOpName:"DenseBincount",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"size",type:"number"},{start:2,name:"weights",type:"tensor"}],attrs:[{tfName:"binary_output",name:"binaryOutput",type:"bool"}]},{tfOpName:"Max",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Mean",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Min",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Sum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"All",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Any",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"ArgMax",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"ArgMin",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"Prod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}],attrs:[{tfName:"keep_dims",name:"keepDims",type:"bool"}]},{tfOpName:"Cumprod",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]},{tfOpName:"Cumsum",category:"reduction",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}],attrs:[{tfName:"exclusive",name:"exclusive",type:"bool"},{tfName:"reverse",name:"reverse",type:"bool"}]}];var Wd={};Ft(Wd,{json:()=>nP});var nP=[{tfOpName:"ConcatV2",category:"slice_join",inputs:[{start:0,end:-1,name:"tensors",type:"tensors"},{start:-1,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"Concat",category:"slice_join",inputs:[{start:1,end:0,name:"tensors",type:"tensors"},{start:0,name:"axis",type:"number"}],attrs:[{tfName:"N",name:"n",type:"number",defaultValue:2}]},{tfOpName:"GatherV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"axis",type:"number",defaultValue:0}],attrs:[{tfName:"batch_dims",name:"batchDims",type:"number",defaultValue:0}]},{tfOpName:"Gather",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",notSupported:!0}]},{tfOpName:"Reverse",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"dims",type:"bool[]"}]},{tfOpName:"ReverseV2",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number[]"}]},{tfOpName:"Slice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"size",type:"number[]"}]},{tfOpName:"StridedSlice",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"begin",type:"number[]"},{start:2,name:"end",type:"number[]"},{start:3,name:"strides",type:"number[]"}],attrs:[{tfName:"begin_mask",name:"beginMask",type:"number",defaultValue:0},{tfName:"end_mask",name:"endMask",type:"number",defaultValue:0},{tfName:"new_axis_mask",name:"newAxisMask",type:"number",defaultValue:0},{tfName:"ellipsis_mask",name:"ellipsisMask",type:"number",defaultValue:0},{tfName:"shrink_axis_mask",name:"shrinkAxisMask",type:"number",defaultValue:0}]},{tfOpName:"Pack",category:"slice_join",inputs:[{start:0,end:0,name:"tensors",type:"tensors"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0}]},{tfOpName:"Unpack",category:"slice_join",inputs:[{start:0,name:"tensor",type:"tensor"}],attrs:[{tfName:"axis",name:"axis",type:"number",defaultValue:0},{tfName:"num",name:"num",type:"number",defaultValue:0,notSupported:!0}]},{tfOpName:"Tile",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"reps",type:"number[]"}]},{tfOpName:"Split",category:"slice_join",inputs:[{start:0,name:"axis",type:"number",defaultValue:0},{start:1,name:"x",type:"tensor"}],attrs:[{tfName:"num_split",name:"numOrSizeSplits",type:"number",defaultValue:1}]},{tfOpName:"SplitV",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"numOrSizeSplits",type:"number[]"},{start:2,name:"axis",type:"number",defaultValue:0}]},{tfOpName:"ScatterNd",category:"slice_join",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"shape",type:"number[]"}]},{tfOpName:"GatherNd",category:"slice_join",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"indices",type:"tensor"}]},{tfOpName:"SparseToDense",category:"slice_join",inputs:[{start:0,name:"sparseIndices",type:"tensor"},{start:1,name:"outputShape",type:"number[]"},{start:2,name:"sparseValues",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}],attrs:[{tfName:"validate_indices",name:"validateIndices",type:"bool",defaultValue:!1,notSupported:!0}]}];var Gd={};Ft(Gd,{json:()=>sP});var sP=[{tfOpName:"SparseFillEmptyRows",category:"sparse",inputs:[{start:0,name:"indices",type:"tensor"},{start:1,name:"values",type:"tensor"},{start:2,name:"denseShape",type:"tensor"},{start:3,name:"defaultValue",type:"tensor"}]},{tfOpName:"SparseReshape",category:"sparse",inputs:[{start:0,name:"inputIndices",type:"tensor"},{start:1,name:"inputShape",type:"tensor"},{start:2,name:"newShape",type:"tensor"}],attrs:[{tfName:"T",name:"dtype",type:"dtype",notSupported:!0}]},{tfOpName:"SparseSegmentMean",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]},{tfOpName:"SparseSegmentSum",category:"sparse",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"indices",type:"tensor"},{start:2,name:"segmentIds",type:"tensor"}]}];var Hd={};Ft(Hd,{json:()=>aP});var aP=[{tfOpName:"FFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"IFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"}]},{tfOpName:"RFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]},{tfOpName:"IRFFT",category:"spectral",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"fft_length",type:"number",notSupported:!0}]}];var qd={};Ft(qd,{json:()=>iP});var iP=[{tfOpName:"StringNGrams",category:"string",inputs:[{start:0,name:"data",type:"tensor"},{start:1,name:"dataSplits",type:"tensor"}],attrs:[{tfName:"separator",name:"separator",type:"string"},{tfName:"ngram_widths",name:"nGramWidths",type:"number[]"},{tfName:"left_pad",name:"leftPad",type:"string"},{tfName:"right_pad",name:"rightPad",type:"string"},{tfName:"pad_width",name:"padWidth",type:"number"},{tfName:"preserve_short_sequences",name:"preserveShortSequences",type:"bool"}],outputs:["ngrams","ngrams_splits"]},{tfOpName:"StringSplit",category:"string",inputs:[{start:0,name:"input",type:"tensor"},{start:1,name:"delimiter",type:"tensor"}],attrs:[{tfName:"skip_empty",name:"skipEmpty",type:"bool"}],outputs:["indices","values","shape"]},{tfOpName:"StringToHashBucketFast",category:"string",inputs:[{start:0,name:"input",type:"tensor"}],attrs:[{tfName:"num_buckets",name:"numBuckets",type:"number"}]}];var Kd={};Ft(Kd,{json:()=>cP});var cP=[{tfOpName:"Cast",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"SrcT",name:"sdtype",type:"dtype",notSupported:!0},{tfName:"DstT",name:"dtype",type:"dtype"}]},{tfOpName:"ExpandDims",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"axis",type:"number"}]},{tfOpName:"MirrorPad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"mode",name:"mode",type:"string"}]},{tfOpName:"Pad",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"}],attrs:[{tfName:"constant_value",name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"PadV2",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"padding",type:"number[]"},{start:2,name:"constantValue",type:"number",defaultValue:0}]},{tfOpName:"Reshape",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}]},{tfOpName:"Squeeze",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"axis",tfDeprecatedName:"squeeze_dims",name:"axis",type:"number[]"}]},{tfOpName:"SpaceToBatchND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"paddings",type:"number[]"}]},{tfOpName:"BatchToSpaceND",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"blockShape",type:"number[]"},{start:2,name:"crops",type:"number[]"}]},{tfOpName:"DepthToSpace",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"}],attrs:[{tfName:"block_size",name:"blockSize",type:"number"},{tfName:"data_format",name:"dataFormat",type:"string"}]},{tfOpName:"BroadcastTo",category:"transformation",inputs:[{start:0,name:"x",type:"tensor"},{start:1,name:"shape",type:"number[]"}],attrs:[]},{tfOpName:"BroadcastArgs",category:"transformation",inputs:[{start:0,name:"s0",type:"tensor"},{start:1,name:"s1",type:"tensor"}],attrs:[]}];var wc=class{static get Instance(){return this._instance||(this._instance=new this)}constructor(){let t=[$d,Rd,Fd,Ad,_d,Dd,Od,Pd,Ld,Bd,Md,Vd,Ud,zd,Wd,Gd,Hd,qd,Kd],e=[].concat(...t.map(o=>o.json));this.opMappers=e.reduce((o,n)=>(o[n.tfOpName]=n,o),{})}transformGraph(t,e={}){let o=t.node,n=[],s=[],a=[],i=o.reduce((g,h)=>(g[h.name]=this.mapNode(h),h.op.startsWith("Placeholder")?n.push(g[h.name]):h.op==="Const"?s.push(g[h.name]):(h.input==null||h.input.length===0)&&a.push(g[h.name]),g),{}),c=[],u=[],l={},p={};e!=null&&(l=this.mapSignatureEntries(e.inputs),p=this.mapSignatureEntries(e.outputs));let m=Object.keys(i);m.forEach(g=>{let h=i[g];h.inputNames.forEach((x,b)=>{let[S,,w]=tr(x),N=i[S];if(N.outputs!=null){let $=N.outputs.indexOf(w);if($!==-1){let R=`${S}:${$}`;h.inputNames[b]=R}}h.inputs.push(N),N.children.push(h)})}),Object.keys(p).length===0?m.forEach(g=>{let h=i[g];h.children.length===0&&u.push(h)}):Object.keys(p).forEach(g=>{let[h]=tr(g),x=i[h];x!=null&&(x.signatureKey=p[g],u.push(x))}),Object.keys(l).length>0?Object.keys(l).forEach(g=>{let[h]=tr(g),x=i[h];x&&(x.signatureKey=l[g],c.push(x))}):c=n;let f={};t.library!=null&&t.library.function!=null&&(f=t.library.function.reduce((g,h)=>(g[h.signature.name]=this.mapFunction(h),g),{}));let d={nodes:i,inputs:c,outputs:u,weights:s,placeholders:n,signature:e,functions:f};return a.length>0&&(d.initNodes=a),d}mapSignatureEntries(t){return Object.keys(t||{}).reduce((e,o)=>(e[t[o].name]=o,e),{})}mapNode(t){let e=El(t.op)||this.opMappers[t.op]||{};t.attr==null&&(t.attr={});let o={name:t.name,op:t.op,category:e.category,inputNames:(t.input||[]).map(n=>n.startsWith("^")?n.slice(1):n),inputs:[],children:[],inputParams:{},attrParams:{},rawAttrs:t.attr,outputs:e.outputs};return e.inputs!=null&&(o.inputParams=e.inputs.reduce((n,s)=>(n[s.name]={type:s.type,inputIndexStart:s.start,inputIndexEnd:s.end},n),{})),e.attrs!=null&&(o.attrParams=e.attrs.reduce((n,s)=>{let a=s.type,i;switch(s.type){case"string":i=Rl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Rl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"string[]":i=Ll(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Ll(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number":i=Al(t.attr,s.tfName,s.defaultValue||0),i===void 0&&s.tfDeprecatedName&&(i=Al(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"number[]":i=Pl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Pl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool":i=Fl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Fl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"bool[]":i=Ml(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Ml(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape":i=Ol(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Ol(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"shape[]":i=Bl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Bl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype":i=_l(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=_l(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"dtype[]":i=Dl(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=Dl(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"func":i=TC(t.attr,s.tfName,s.defaultValue),i===void 0&&s.tfDeprecatedName&&(i=TC(t.attr,s.tfDeprecatedName,s.defaultValue));break;case"tensor":case"tensors":break;default:throw new Error(`Unsupported param type: ${s.type} for op: ${t.op}`)}return n[s.name]={value:i,type:a},n},{})),o}mapFunction(t){let e=t.nodeDef,o=[],n=[],s={};e!=null&&(s=e.reduce((p,m)=>(p[m.name]=this.mapNode(m),m.op==="Const"&&n.push(p[m.name]),p),{}));let a=[],i=[];t.signature.inputArg.forEach(p=>{let[m]=tr(p.name),f={name:m,op:"Placeholder",inputs:[],inputNames:[],category:"graph",inputParams:{},attrParams:{dtype:{value:jd(p.type),type:"dtype"}},children:[]};f.signatureKey=p.name,a.push(f),s[m]=f}),Object.keys(s).forEach(p=>{let m=s[p];m.inputNames.forEach((f,d)=>{let[g,,h]=tr(f),x=s[g];if(x.outputs!=null){let b=x.outputs.indexOf(h);if(b!==-1){let S=`${g}:${b}`;m.inputNames[d]=S}}m.inputs.push(x),x.children.push(m)})});let u=t.ret;t.signature.outputArg.forEach(p=>{let[m,f]=tr(u[p.name]),d=s[m];d!=null&&(d.defaultOutput=f,i.push(d))});let l=this.mapArgsToSignature(t);return{nodes:s,inputs:a,outputs:i,weights:n,placeholders:o,signature:l}}mapArgsToSignature(t){return{methodName:t.signature.name,inputs:t.signature.inputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o),e),{}),outputs:t.signature.outputArg.reduce((e,o)=>(e[o.name]=this.mapArgToTensorInfo(o,t.ret),e),{})}}mapArgToTensorInfo(t,e){let o=t.name;return e!=null&&(o=e[o]),{name:o,dtype:t.type}}};function uP(r){let t=_().global;if(typeof t.atob<"u")return t.atob(r);if(typeof Buffer<"u")return new Buffer(r,"base64").toString();throw new Error("Unable to decode base64 in this environment. Missing built-in atob() or Buffer()")}function SC(r,t){let e=Array.isArray(r)?String.fromCharCode.apply(null,r):uP(r);return t?e:e.toLowerCase()}function Rl(r,t,e,o=!1){let n=r[t];return n!=null?SC(n.s,o):e}function Fl(r,t,e){let o=r[t];return o?o.b:e}function Al(r,t,e){let o=r[t]||{},n=o.i!=null?o.i:o.f!=null?o.f:e;return typeof n=="number"?n:parseInt(n,10)}function jd(r){switch(typeof r=="string"&&(r=We[r]),r){case We.DT_FLOAT:case We.DT_HALF:return"float32";case We.DT_INT32:case We.DT_INT64:case We.DT_INT8:case We.DT_UINT8:return"int32";case We.DT_BOOL:return"bool";case We.DT_DOUBLE:return"float32";case We.DT_STRING:return"string";default:return null}}function TC(r,t,e){let o=r[t];return o&&o.func?o.func.name:e}function _l(r,t,e){let o=r[t];return o&&o.type?jd(o.type):e}function Dl(r,t,e){let o=r[t];return o&&o.list&&o.list.type?o.list.type.map(n=>jd(n)):e}function wC(r){if(!r.unknownRank)return r.dim!=null?r.dim.map(t=>typeof t.size=="number"?t.size:parseInt(t.size,10)):[]}function Ol(r,t,e){let o=r[t];return o&&o.shape?wC(o.shape):e}function Pl(r,t,e){let o=r[t];return o?((o.list.f&&o.list.f.length?o.list.f:o.list.i)||[]).map(n=>typeof n=="number"?n:parseInt(n,10)):e}function Ll(r,t,e,o=!1){let n=r[t];return n&&n.list&&n.list.s?n.list.s.map(s=>SC(s,o)):e}function Bl(r,t,e){let o=r[t];return o&&o.list&&o.list.shape?o.list.shape.map(n=>wC(n)):e}function Ml(r,t,e){let o=r[t];return o&&o.list&&o.list.b?o.list.b:e}var Vl=class{constructor(t,e,o){this.node=t,this.tensorMap=e,this.context=o,this.inputs=[],this.attrs={},this.inputs=t.inputNames.map(n=>this.getInput(n)),t.rawAttrs!=null&&(this.attrs=Object.keys(t.rawAttrs).reduce((n,s)=>(n[s]=this.getAttr(s),n),{}))}getInput(t){return re(t,this.tensorMap,this.context)}getAttr(t,e){let o=this.node.rawAttrs[t];if(o.tensor!=null)return re(t,this.tensorMap,this.context);if(o.i!=null||o.f!=null)return Al(this.node.rawAttrs,t,e);if(o.s!=null)return Rl(this.node.rawAttrs,t,e);if(o.b!=null)return Fl(this.node.rawAttrs,t,e);if(o.shape!=null)return Ol(this.node.rawAttrs,t,e);if(o.type!=null)return _l(this.node.rawAttrs,t,e);if(o.list!=null){if(o.list.i!=null||o.list.f!=null)return Pl(this.node.rawAttrs,t,e);if(o.list.s!=null)return Ll(this.node.rawAttrs,t,e);if(o.list.shape!=null)return Bl(this.node.rawAttrs,t,e);if(o.list.b!=null)return Ml(this.node.rawAttrs,t,e);if(o.list.type!=null)return Dl(this.node.rawAttrs,t,e)}return e}};var It={};Ft(It,{OP_SCOPE_SUFFIX:()=>qf,abs:()=>he,acos:()=>ly,acosh:()=>py,add:()=>Et,addN:()=>my,all:()=>fy,any:()=>dy,argMax:()=>hy,argMin:()=>gy,asin:()=>xy,asinh:()=>yy,atan:()=>by,atan2:()=>Cy,atanh:()=>Ty,avgPool:()=>Pu,avgPool3d:()=>Iy,basicLSTMCell:()=>vy,batchNorm:()=>go,batchNorm2d:()=>ky,batchNorm3d:()=>Ey,batchNorm4d:()=>$y,batchToSpaceND:()=>Lu,bincount:()=>Bu,booleanMaskAsync:()=>S_,broadcastArgs:()=>Ry,broadcastTo:()=>xo,buffer:()=>tt,cast:()=>kt,ceil:()=>Fy,clipByValue:()=>Ay,clone:()=>De,complex:()=>Ne,concat:()=>_t,concat1d:()=>_y,concat2d:()=>Dy,concat3d:()=>Oy,concat4d:()=>Py,conv1d:()=>Ly,conv2d:()=>bo,conv2dTranspose:()=>By,conv3d:()=>My,conv3dTranspose:()=>Uy,cos:()=>zy,cosh:()=>Wy,cosineWindow:()=>Tc,cumprod:()=>Gy,cumsum:()=>Hy,denseBincount:()=>qy,depthToSpace:()=>Ky,depthwiseConv2d:()=>ui,diag:()=>jy,dilation2d:()=>Xy,div:()=>Ht,divNoNan:()=>Yy,dot:()=>Zy,dropout:()=>__,einsum:()=>Qy,elu:()=>Uu,enclosingPowerOfTwo:()=>Sd,equal:()=>Vu,erf:()=>Jy,euclideanNorm:()=>rb,exp:()=>Ze,expandDims:()=>Hr,expm1:()=>ob,eye:()=>Hu,fft:()=>fi,fill:()=>yo,floor:()=>qu,floorDiv:()=>Au,fused:()=>wd,gather:()=>Ku,gatherND:()=>F_,greater:()=>Hn,greaterEqual:()=>ju,ifft:()=>Yn,imag:()=>ho,image:()=>OD,inTopKAsync:()=>O_,irfft:()=>xl,isFinite:()=>nb,isInf:()=>sb,isNaN:()=>ab,leakyRelu:()=>Xu,less:()=>ib,lessEqual:()=>mi,linalg:()=>PD,linspace:()=>cb,localResponseNormalization:()=>ub,log:()=>qr,log1p:()=>Zu,logSigmoid:()=>lb,logSoftmax:()=>pb,logSumExp:()=>Ju,logicalAnd:()=>qn,logicalNot:()=>tl,logicalOr:()=>el,logicalXor:()=>mb,losses:()=>LD,lowerBound:()=>fb,matMul:()=>St,max:()=>Er,maxPool:()=>ol,maxPool3d:()=>db,maxPoolWithArgmax:()=>hb,maximum:()=>gb,mean:()=>Kn,meshgrid:()=>xb,min:()=>pc,minimum:()=>nl,mirrorPad:()=>yb,mod:()=>bb,moments:()=>Cb,movingAverage:()=>I_,mul:()=>at,multiRNNCell:()=>Tb,multinomial:()=>Sb,neg:()=>Te,norm:()=>Gn,notEqual:()=>sl,oneHot:()=>jx,ones:()=>$r,onesLike:()=>wb,op:()=>I,outerProduct:()=>Ib,pad:()=>Rr,pad1d:()=>vb,pad2d:()=>Nb,pad3d:()=>kb,pad4d:()=>Eb,pool:()=>$b,pow:()=>pi,prelu:()=>il,print:()=>Iu,prod:()=>Rb,raggedGather:()=>Fb,raggedTensorToTensor:()=>Ab,rand:()=>_b,randomGamma:()=>Yb,randomNormal:()=>ml,randomStandardNormal:()=>Zb,randomUniform:()=>fl,range:()=>So,real:()=>Wr,reciprocal:()=>Qb,relu:()=>wo,relu6:()=>dl,reshape:()=>P,reverse:()=>Ue,reverse1d:()=>Jb,reverse2d:()=>t0,reverse3d:()=>e0,reverse4d:()=>r0,rfft:()=>di,round:()=>hl,rsqrt:()=>o0,scalar:()=>lt,scatterND:()=>N_,searchSorted:()=>xc,selu:()=>n0,separableConv2d:()=>s0,setdiff1dAsync:()=>a0,sigmoid:()=>kr,sign:()=>i0,signal:()=>DD,sin:()=>c0,sinh:()=>u0,slice:()=>gt,slice1d:()=>l0,slice2d:()=>p0,slice3d:()=>m0,slice4d:()=>f0,softmax:()=>d0,softplus:()=>Qu,spaceToBatchND:()=>al,sparse:()=>BD,sparseToDense:()=>$_,spectral:()=>_D,split:()=>Kr,sqrt:()=>fc,square:()=>Co,squaredDifference:()=>yl,squeeze:()=>Io,stack:()=>Se,step:()=>bl,stridedSlice:()=>h0,string:()=>MD,sub:()=>pt,sum:()=>wt,tan:()=>g0,tanh:()=>ic,tensor:()=>le,tensor1d:()=>xe,tensor2d:()=>vo,tensor3d:()=>Jx,tensor4d:()=>x0,tensor5d:()=>y0,tensor6d:()=>b0,tile:()=>To,topk:()=>C0,transpose:()=>Ru,truncatedNormal:()=>T0,unique:()=>S0,unsortedSegmentSum:()=>w0,unstack:()=>ze,upperBound:()=>I0,variable:()=>v0,where:()=>hr,whereAsync:()=>Tl,zeros:()=>Qe,zerosLike:()=>li});var IC=(r,t,e,o=It)=>{switch(r.op){case"BiasAdd":case"AddV2":case"Add":return[o.add(C("a",r,t,e),C("b",r,t,e))];case"AddN":return[o.addN(C("tensors",r,t,e))];case"FloorMod":case"Mod":return[o.mod(C("a",r,t,e),C("b",r,t,e))];case"Mul":return[o.mul(C("a",r,t,e),C("b",r,t,e))];case"RealDiv":case"Div":return[o.div(C("a",r,t,e),C("b",r,t,e))];case"DivNoNan":return[o.divNoNan(C("a",r,t,e),C("b",r,t,e))];case"FloorDiv":return[o.floorDiv(C("a",r,t,e),C("b",r,t,e))];case"Sub":return[o.sub(C("a",r,t,e),C("b",r,t,e))];case"Minimum":return[o.minimum(C("a",r,t,e),C("b",r,t,e))];case"Maximum":return[o.maximum(C("a",r,t,e),C("b",r,t,e))];case"Pow":return[o.pow(C("a",r,t,e),C("b",r,t,e))];case"SquaredDifference":return[o.squaredDifference(C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var vC=(r,t,e,o=It)=>{switch(r.op){case"Abs":case"ComplexAbs":return[o.abs(C("x",r,t,e))];case"Acos":return[o.acos(C("x",r,t,e))];case"Acosh":return[o.acosh(C("x",r,t,e))];case"Asin":return[o.asin(C("x",r,t,e))];case"Asinh":return[o.asinh(C("x",r,t,e))];case"Atan":return[o.atan(C("x",r,t,e))];case"Atan2":return[o.atan2(C("x",r,t,e),C("y",r,t,e))];case"Atanh":return[o.atanh(C("x",r,t,e))];case"Ceil":return[o.ceil(C("x",r,t,e))];case"Complex":return[o.complex(C("real",r,t,e),C("imag",r,t,e))];case"Cos":return[o.cos(C("x",r,t,e))];case"Cosh":return[o.cosh(C("x",r,t,e))];case"Elu":return[o.elu(C("x",r,t,e))];case"Erf":return[o.erf(C("x",r,t,e))];case"Exp":return[o.exp(C("x",r,t,e))];case"Expm1":return[o.expm1(C("x",r,t,e))];case"Floor":return[o.floor(C("x",r,t,e))];case"Log":return[o.log(C("x",r,t,e))];case"Log1p":return[o.log1p(C("x",r,t,e))];case"Imag":return[o.imag(C("x",r,t,e))];case"Neg":return[o.neg(C("x",r,t,e))];case"Reciprocal":return[o.reciprocal(C("x",r,t,e))];case"Real":return[o.real(C("x",r,t,e))];case"Relu":return[o.relu(C("x",r,t,e))];case"Round":return[o.round(C("x",r,t,e))];case"Selu":return[o.selu(C("x",r,t,e))];case"Sigmoid":return[o.sigmoid(C("x",r,t,e))];case"Sin":return[o.sin(C("x",r,t,e))];case"Sign":return[o.sign(C("x",r,t,e))];case"Sinh":return[o.sinh(C("x",r,t,e))];case"Softplus":return[o.softplus(C("x",r,t,e))];case"Sqrt":return[o.sqrt(C("x",r,t,e))];case"Square":return[o.square(C("x",r,t,e))];case"Tanh":return[o.tanh(C("x",r,t,e))];case"Tan":return[o.tan(C("x",r,t,e))];case"ClipByValue":return[o.clipByValue(C("x",r,t,e),C("clipValueMin",r,t,e),C("clipValueMax",r,t,e))];case"Relu6":return[o.relu6(C("x",r,t,e))];case"Rsqrt":return[o.rsqrt(re(r.inputNames[0],t,e))];case"Prod":return[o.prod(C("x",r,t,e),C("axes",r,t,e))];case"LeakyRelu":return[o.leakyRelu(C("x",r,t,e),C("alpha",r,t,e))];case"Prelu":return[o.prelu(C("x",r,t,e),C("alpha",r,t,e))];case"IsNan":return[o.isNaN(re(r.inputNames[0],t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Oe(r,t,e=""){if(!(typeof r=="number"||typeof t=="number")){y.assert(r.length===t.length,()=>e+` Shapes ${r} and ${t} must match`);for(let o=0;o<r.length;o++){let n=r[o],s=t[o];y.assert(n<0||s<0||n===s,()=>e+` Shapes ${r} and ${t} must match`)}}}function NC(r){return!(typeof r=="number"||r.some(t=>t<0))}function hi(r,t,e){let o=Ul(r,e),n=!NC(o);if(n&&t.length===0)throw new Error(`Tried to calculate elements of an empty list with non-fully-defined elementShape: ${o}`);if(n&&t.forEach(s=>{o=Ul(s.shape,o)}),!NC(o))throw new Error(`Non-fully-defined elementShape: ${o}`);return o}function Ul(r,t){if(typeof r=="number")return t;if(typeof t=="number")return r;if(r.length!==t.length)throw new Error(`Incompatible ranks during merge: ${r} vs. ${t}`);let e=[];for(let o=0;o<r.length;++o){let n=r[o],s=t[o];if(n>=0&&s>=0&&n!==s)throw new Error(`Incompatible shape during merge: ${r} vs. ${t}`);e[o]=n>=0?n:s}return e}var zl=class{constructor(t,e,o,n,s,a,i){this.name=t,this.dtype=e,this.maxSize=o,this.elementShape=n,this.identicalElementShapes=s,this.dynamicSize=a,this.clearAfterRead=i,this.tensors=[],this.closed_=!1,this.idTensor=lt(0),dr(this.idTensor)}get id(){return this.idTensor.id}get closed(){return this.closed_}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.tensor.id))&&e.tensor.dispose()}),this.tensors=[],this.closed_=!0,this.idTensor.dispose()}size(){return this.tensors.length}read(t){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||t>=this.size())throw new Error(`Tried to read from index ${t}, but array size is: ${this.size()}`);let e=this.tensors[t];if(e.cleared)throw new Error(`TensorArray ${this.name}: Could not read index ${t} twice because it was cleared after a previous read (perhaps try setting clear_after_read = false?).`);return this.clearAfterRead&&(e.cleared=!0),e.read=!0,e.tensor}readMany(t){return t.map(e=>this.read(e))}write(t,e){if(this.closed_)throw new Error(`TensorArray ${this.name} has already been closed.`);if(t<0||!this.dynamicSize&&t>=this.maxSize)throw new Error(`Tried to write to index ${t}, but array is not resizeable and size is: ${this.maxSize}`);let o=this.tensors[t]||{};if(e.dtype!==this.dtype)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t},
          because the value dtype is ${e.dtype}, but TensorArray dtype is ${this.dtype}.`);if(this.size()===0&&(this.elementShape==null||this.elementShape.length===0)&&(this.elementShape=e.shape),Oe(this.elementShape,e.shape,`TensorArray ${this.name}: Could not write to TensorArray index ${t}.`),o.read)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been read.`);if(o.written)throw new Error(`TensorArray ${this.name}: Could not write to TensorArray index ${t}, because it has already been written.`);o.tensor=e,dr(e),o.written=!0,this.tensors[t]=o}writeMany(t,e){if(t.length!==e.length)throw new Error(`TensorArray ${this.name}: could not write multiple tensors,because the index size: ${t.length} is not the same as tensors size: ${e.length}.`);t.forEach((o,n)=>this.write(o,e[n]))}gather(t,e){if(e&&e!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but gather requested dtype ${e}`);if(t)t=t.slice(0,this.size());else{t=[];for(let n=0;n<this.size();n++)t.push(n)}if(t.length===0)return le([],[0].concat(this.elementShape));let o=this.readMany(t);return Oe(this.elementShape,o[0].shape,"TensorArray shape mismatch: "),Se(o,0)}concat(t){if(t&&t!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but concat requested dtype ${t}`);if(this.size()===0)return le([],[0].concat(this.elementShape));let e=[];for(let n=0;n<this.size();n++)e.push(n);let o=this.readMany(e);return Oe(this.elementShape,o[0].shape,`TensorArray shape mismatch: tensor array shape (${this.elementShape}) vs first tensor shape (${o[0].shape})`),_t(o,0)}scatter(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);if(t.length!==e.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${e.shape[0]}`);let o=Math.max(...t);if(!this.dynamicSize&&o>=this.maxSize)throw new Error(`Max index must be < array size (${o}  vs. ${this.maxSize})`);this.writeMany(t,ze(e,0))}split(t,e){if(e.dtype!==this.dtype)throw new Error(`TensorArray dtype is ${this.dtype} but tensor has dtype ${e.dtype}`);let o=0,n=t.map(c=>(o+=c,o));if(o!==e.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${e.shape}`);if(!this.dynamicSize&&t.length!==this.maxSize)throw new Error(`TensorArray's size is not equal to the size of lengths (${this.maxSize} vs. ${t.length}), and the TensorArray is not marked as dynamically resizeable`);let s=o===0?0:e.size/o,a=[];Xt(()=>{e=P(e,[1,o,s]);for(let c=0;c<t.length;++c){let l=[0,c===0?0:n[c-1],0],p=[1,t[c],s];a[c]=P(gt(e,l,p),this.elementShape)}return a});let i=[];for(let c=0;c<t.length;c++)i[c]=c;this.writeMany(i,a)}};var gi=class r{constructor(t,e,o,n=-1){this.tensors=t,this.elementShape=e,this.elementDtype=o,t?.forEach(s=>{if(o!==s.dtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${s.dtype}`);Oe(e,s.shape,"TensorList shape mismatch: "),dr(s)}),this.idTensor=lt(0),this.maxNumElements=n,dr(this.idTensor)}get id(){return this.idTensor.id}copy(){return new r([...this.tensors],this.elementShape,this.elementDtype)}clearAndClose(t){this.tensors.forEach(e=>{(t==null||!t.has(e.id))&&e.dispose()}),this.tensors.length=0,this.idTensor.dispose()}size(){return this.tensors.length}stack(t,e,o=-1){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(o!==-1&&this.tensors.length!==o)throw new Error(`Operation expected a list with ${o} elements but got a list with ${this.tensors.length} elements.`);Oe(t,this.elementShape,"TensorList shape mismatch: ");let n=hi(this.elementShape,this.tensors,t);return Xt(()=>{let s=this.tensors.map(a=>P(a,n));return Se(s,0)})}popBack(t,e){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);if(this.size()===0)throw new Error("Trying to pop from an empty list.");let o=hi(this.elementShape,this.tensors,t),n=this.tensors.pop();return n.kept=!1,Oe(n.shape,t,"TensorList shape mismatch: "),P(n,o)}pushBack(t){if(t.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${t.dtype}, but list elements ${this.elementDtype}`);if(Oe(t.shape,this.elementShape,"TensorList shape mismatch: "),this.maxNumElements===this.size())throw new Error("Trying to push element into a full list.");dr(t),this.tensors.push(t)}resize(t){if(t<0)throw new Error(`TensorListResize expects size to be non-negative. Got: ${t}`);if(this.maxNumElements!==-1&&t>this.maxNumElements)throw new Error(`TensorListResize input size ${t} is greater maxNumElement ${this.maxNumElements}.`);let e=new r([],this.elementShape,this.elementDtype,this.maxNumElements);e.tensors.length=t;for(let o=0;o<Math.min(this.tensors.length,t);++o)e.tensors[o]=this.tensors[o];return e}getItem(t,e,o){if(o!==this.elementDtype)throw new Error(`Invalid data types; op elements ${o}, but list elements ${this.elementDtype}`);if(t<0||t>this.tensors.length)throw new Error(`Trying to access element ${t} in a list with ${this.tensors.length} elements.`);if(this.tensors[t]==null)throw new Error(`element at index ${t} is null.`);Oe(this.tensors[t].shape,e,"TensorList shape mismatch: ");let n=hi(this.elementShape,this.tensors,e);return P(this.tensors[t],n)}setItem(t,e){if(e.dtype!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e.dtype}, but list elements ${this.elementDtype}`);if(t<0||this.maxNumElements!==-1&&t>=this.maxNumElements)throw new Error(`Trying to set element ${t} in a list with max ${this.maxNumElements} elements.`);Oe(this.elementShape,e.shape,"TensorList shape mismatch: "),dr(e),this.tensors[t]!=null&&(this.tensors[t].kept=!1),this.tensors[t]=e}gather(t,e,o){if(e!==this.elementDtype)throw new Error(`Invalid data types; op elements ${e}, but list elements ${this.elementDtype}`);Oe(this.elementShape,o,"TensorList shape mismatch: "),t=t.slice(0,this.size());let n=hi(this.elementShape,this.tensors,o);return t.length===0?le([],[0].concat(n)):Xt(()=>{let s=t.map(a=>P(this.tensors[a],n));return Se(s,0)})}concat(t,e){if(t&&t!==this.elementDtype)throw new Error(`TensorList dtype is ${this.elementDtype} but concat requested dtype ${t}`);Oe(this.elementShape,e,"TensorList shape mismatch: ");let o=hi(this.elementShape,this.tensors,e);return this.size()===0?le([],[0].concat(o)):Xt(()=>{let n=this.tensors.map(s=>P(s,o));return _t(n,0)})}};function kC(r,t,e){let o=r.dtype;if(r.shape.length<1)throw new Error(`Tensor must be at least a vector, but saw shape: ${r.shape}`);if(r.dtype!==e)throw new Error(`Invalid data types; op elements ${r.dtype}, but list elements ${e}`);let n=r.shape.slice(1);Oe(n,t,"TensorList shape mismatch: ");let s=ze(r);return new gi(s,t,o)}function EC(r,t,e,o){return new gi([],r,t,o)}function $C(r,t,e,o){if(t.length!==r.shape[0])throw new Error(`Expected len(indices) == tensor.shape[0], but saw: ${t.length} vs. ${r.shape[0]}`);let n=Math.max(...t);if(o!=null&&o!==-1&&n>=o)throw new Error(`Max index must be < array size (${n}  vs. ${o})`);let s=new gi([],e,r.dtype,o),a=ze(r,0);return t.forEach((i,c)=>{s.setItem(i,a[c])}),s}function RC(r,t,e){let o=0,n=t.map(l=>(o+=l,o));if(o!==r.shape[0])throw new Error(`Expected sum of lengths to be equal to
          tensor.shape[0], but sum of lengths is
        ${o}, and tensor's shape is: ${r.shape}`);let s=r.shape.slice(1),a=Ul(s,e),i=o===0?0:r.size/o,c=Xt(()=>{let l=[];r=P(r,[1,o,i]);for(let p=0;p<t.length;++p){let f=[0,p===0?0:n[p-1],0],d=[1,t[p],i];l[p]=P(gt(r,f,d),a)}return r.dispose(),l}),u=new gi([],e,r.dtype,t.length);for(let l=0;l<c.length;l++)u.setItem(l,c[l]);return u}var FC=async(r,t,e)=>{switch(r.op){case"If":case"StatelessIf":{let o=C("thenBranch",r,t,e),n=C("elseBranch",r,t,e),s=C("cond",r,t,e),a=C("args",r,t,e);return(await s.data())[0]?e.functionMap[o].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap):e.functionMap[n].executeFunctionAsync(a,e.tensorArrayMap,e.tensorListMap)}case"While":case"StatelessWhile":{let o=C("body",r,t,e),n=C("cond",r,t,e),s=C("args",r,t,e),a=await e.functionMap[n].executeFunctionAsync(s,e.tensorArrayMap,e.tensorListMap),i=s.map(l=>l.id),c=await a[0].data();a.forEach(l=>{!l.kept&&i.indexOf(l.id)===-1&&l.dispose()});let u=s;for(;c[0];){let l=u;u=await e.functionMap[o].executeFunctionAsync(u,e.tensorArrayMap,e.tensorListMap);let p=u.map(f=>f.id);l.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&p.indexOf(f.id)===-1&&f.dispose()});let m=await e.functionMap[n].executeFunctionAsync(u,e.tensorArrayMap,e.tensorListMap);c=await m[0].data(),m.forEach(f=>{!f.kept&&i.indexOf(f.id)===-1&&p.indexOf(f.id)===-1&&f.dispose()})}return u}case"LoopCond":{let o=C("pred",r,t,e);return[gr(o)]}case"Switch":{let o=C("pred",r,t,e),n=C("data",r,t,e);return n.kept||(n=gr(n)),(await o.data())[0]?[void 0,n]:[n,void 0]}case"Merge":{let o=r.inputNames.find(n=>re(n,t,e)!==void 0);if(o){let n=re(o,t,e);return[gr(n)]}return}case"Enter":{let o=C("frameName",r,t,e),n=C("tensor",r,t,e);return e.enterFrame(o),[gr(n)]}case"Exit":{let o=C("tensor",r,t,e);return e.exitFrame(),[gr(o)]}case"NextIteration":{let o=C("tensor",r,t,e);return e.nextIteration(),[gr(o)]}case"TensorArrayV3":{let o=C("size",r,t,e),n=C("dtype",r,t,e),s=C("elementShape",r,t,e),a=C("dynamicSize",r,t,e),i=C("clearAfterRead",r,t,e),c=C("identicalElementShapes",r,t,e),u=C("name",r,t,e),l=new zl(u,n,o,s,c,a,i);return e.addTensorArray(l),[l.idTensor,lt(1)]}case"TensorArrayWriteV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.write(n,s),[a.idTensor]}case"TensorArrayReadV3":{let o=C("tensorArrayId",r,t,e),n=C("index",r,t,e);return[e.getTensorArray(o.id).read(n)]}case"TensorArrayGatherV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("dtype",r,t,e);return[e.getTensorArray(o.id).gather(n,s)]}case"TensorArrayScatterV3":{let o=C("tensorArrayId",r,t,e),n=C("indices",r,t,e),s=C("tensor",r,t,e),a=e.getTensorArray(o.id);return a.scatter(n,s),[a.idTensor]}case"TensorArrayConcatV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id),s=C("dtype",r,t,e);return[n.concat(s)]}case"TensorArraySplitV3":{let o=C("tensorArrayId",r,t,e),n=C("tensor",r,t,e),s=C("lengths",r,t,e),a=e.getTensorArray(o.id);return a.split(s,n),[a.idTensor]}case"TensorArraySizeV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return[lt(n.size(),"int32")]}case"TensorArrayCloseV3":{let o=C("tensorArrayId",r,t,e),n=e.getTensorArray(o.id);return n.clearAndClose(),[n.idTensor]}case"TensorListSetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("tensor",r,t,e),a=e.getTensorList(o.id);return a.setItem(n,s),[a.idTensor]}case"TensorListGetItem":{let o=C("tensorListId",r,t,e),n=C("index",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).getItem(n,s,a)]}case"TensorListScatterV2":case"TensorListScatter":{let o=C("indices",r,t,e),n=C("tensor",r,t,e),s=C("elementShape",r,t,e),a=C("numElements",r,t,e),i=$C(n,o,s,a);return e.addTensorList(i),[i.idTensor]}case"TensorListReserve":case"EmptyTensorList":{let o=C("elementShape",r,t,e),n=C("elementDType",r,t,e),s;r.op==="TensorListReserve"?s="numElements":s="maxNumElements";let a=C(s,r,t,e),i=r.op==="TensorListReserve"?-1:a,c=EC(o,n,a,i);return e.addTensorList(c),[c.idTensor]}case"TensorListGather":{let o=C("tensorListId",r,t,e),n=C("indices",r,t,e),s=C("elementShape",r,t,e),a=C("elementDType",r,t,e);return[e.getTensorList(o.id).gather(n,a,s)]}case"TensorListStack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=C("numElements",r,t,e);return[e.getTensorList(o.id).stack(n,s,a)]}case"TensorListFromTensor":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e),a=kC(o,n,s);return e.addTensorList(a),[a.idTensor]}case"TensorListConcat":case"TensorListConcatV2":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id),s=C("dtype",r,t,e),a=C("elementShape",r,t,e);return[n.concat(s,a)]}case"TensorListPushBack":{let o=C("tensorListId",r,t,e),n=C("tensor",r,t,e),s=e.getTensorList(o.id);return s.pushBack(n),[s.idTensor]}case"TensorListPopBack":{let o=C("tensorListId",r,t,e),n=C("elementShape",r,t,e),s=C("elementDType",r,t,e);return[e.getTensorList(o.id).popBack(n,s)]}case"TensorListSplit":{let o=C("tensor",r,t,e),n=C("elementShape",r,t,e),s=C("lengths",r,t,e),a=RC(o,s,n);return e.addTensorList(a),[a.idTensor]}case"TensorListLength":{let o=C("tensorListId",r,t,e),n=e.getTensorList(o.id);return[lt(n.size(),"int32")]}case"TensorListResize":{let o=C("tensorListId",r,t,e),n=C("size",r,t,e),a=e.getTensorList(o.id).resize(n);return e.addTensorList(a),[a.idTensor]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};function AC(r,t,e){let[o,n]=C("fusedOps",r,t,e),s=o==="biasadd",a=!s,i=n==="prelu",c=o==="fusedbatchnorm",u=C("numArgs",r,t,e);if(s){if(i&&u!==2)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&s&&u!==1)throw new Error("FusedConv2d and DepthwiseConv2d with BiasAdd must have one extra argument: bias.")}if(c)throw new Error("FusedConv2d and DepthwiseConv2d with FusedBatchNorm is not supported");let l=C("strides",r,t,e),p=Sc(r,t,e),m=C("dataFormat",r,t,e).toUpperCase(),f=C("dilations",r,t,e),[d,g]=C("args",r,t,e);a&&(g=d,d=void 0);let h=C("leakyreluAlpha",r,t,e);return{stride:l,pad:p,dataFormat:m,dilations:f,biasArg:d,preluArg:g,activationFunc:n,leakyreluAlpha:h}}var _C=(r,t,e,o=It)=>{switch(r.op){case"Conv1D":{let n=C("stride",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilation",r,t,e);return[o.conv1d(C("x",r,t,e),C("filter",r,t,e),n,s,a,i)]}case"Conv2D":{let n=C("strides",r,t,e),s=Sc(r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv2d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,a,[i[1],i[2]])]}case"_FusedConv2D":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:c,preluArg:u,activationFunc:l,leakyreluAlpha:p}=AC(r,t,e);return[o.fused.conv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:c,activation:l,preluActivationWeights:u,leakyreluAlpha:p})]}case"FusedDepthwiseConv2dNative":{let{stride:n,pad:s,dataFormat:a,dilations:i,biasArg:c,preluArg:u,activationFunc:l,leakyreluAlpha:p}=AC(r,t,e);return[o.fused.depthwiseConv2d({x:C("x",r,t,e),filter:C("filter",r,t,e),strides:[n[1],n[2]],pad:s,dataFormat:a,dilations:[i[1],i[2]],bias:c,activation:l,preluActivationWeights:u,leakyreluAlpha:p})]}case"Conv2DBackpropInput":case"Conv2dTranspose":{let n=C("outputShape",r,t,e),s=C("strides",r,t,e),a=Sc(r,t,e);return[o.conv2dTranspose(C("x",r,t,e),C("filter",r,t,e),n,[s[1],s[2]],a)]}case"DepthwiseConv2dNative":case"DepthwiseConv2d":{let n=C("strides",r,t,e),s=Sc(r,t,e),a=C("dilations",r,t,e),i=C("dataFormat",r,t,e).toUpperCase();return[o.depthwiseConv2d(C("input",r,t,e),C("filter",r,t,e),[n[1],n[2]],s,i,[a[1],a[2]])]}case"Conv3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dataFormat",r,t,e).toUpperCase(),i=C("dilations",r,t,e);return[o.conv3d(C("x",r,t,e),C("filter",r,t,e),[n[1],n[2],n[3]],s,a,[i[1],i[2],i[3]])]}case"AvgPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPool":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s)]}case"MaxPoolWithArgmax":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e),i=C("includeBatchInIndex",r,t,e),{result:c,indexes:u}=o.maxPoolWithArgmax(C("x",r,t,e),[a[1],a[2]],[n[1],n[2]],s,i);return[c,u]}case"AvgPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.avgPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"MaxPool3D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("kernelSize",r,t,e);return[o.maxPool3d(C("x",r,t,e),[a[1],a[2],a[3]],[n[1],n[2],n[3]],s)]}case"Dilation2D":{let n=C("strides",r,t,e),s=C("pad",r,t,e),a=C("dilations",r,t,e),i=n[1],c=n[2],u=a[1],l=a[2];return[o.dilation2d(C("x",r,t,e),C("filter",r,t,e),[i,c],s,[u,l],"NHWC")]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var DC=(r,t,e,o=It)=>{switch(r.op){case"Fill":{let n=C("shape",r,t,e),s=C("dtype",r,t,e),a=C("value",r,t,e);return[o.fill(n,a,s)]}case"LinSpace":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("num",r,t,e);return[o.linspace(n,s,a)]}case"Multinomial":{let n=C("logits",r,t,e),s=C("numSamples",r,t,e),a=C("seed",r,t,e);return[o.multinomial(n,s,a)]}case"OneHot":{let n=C("indices",r,t,e),s=C("depth",r,t,e),a=C("onValue",r,t,e),i=C("offValue",r,t,e),c=C("dtype",r,t,e);return[o.oneHot(n,s,a,i,c)]}case"Ones":return[o.ones(C("shape",r,t,e),C("dtype",r,t,e))];case"OnesLike":return[o.onesLike(C("x",r,t,e))];case"RandomStandardNormal":return[o.randomStandardNormal(C("shape",r,t,e),C("dtype",r,t,e),C("seed",r,t,e))];case"RandomUniform":return[o.randomUniform(C("shape",r,t,e),C("minval",r,t,e),C("maxval",r,t,e),C("dtype",r,t,e))];case"Range":{let n=C("start",r,t,e),s=C("stop",r,t,e),a=C("step",r,t,e);return[o.range(n,s,a,C("dtype",r,t,e))]}case"TruncatedNormal":{let n=C("shape",r,t,e),s=C("mean",r,t,e),a=C("stdDev",r,t,e),i=C("seed",r,t,e);return[o.truncatedNormal(n,s,a,C("dtype",r,t,e),i)]}case"Zeros":return[o.zeros(C("shape",r,t,e),C("dtype",r,t,e))];case"ZerosLike":return[o.zerosLike(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Xd(r,t,e){let o=C("boxes",r,t,e),n=C("scores",r,t,e),s=C("maxOutputSize",r,t,e),a=C("iouThreshold",r,t,e),i=C("scoreThreshold",r,t,e),c=C("softNmsSigma",r,t,e);return{boxes:o,scores:n,maxOutputSize:s,iouThreshold:a,scoreThreshold:i,softNmsSigma:c}}var OC=async(r,t,e,o,n=It)=>{switch(r.op){case"NonMaxSuppressionV5":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:c,scoreThreshold:u,softNmsSigma:l}=Xd(r,t,e),p=await n.image.nonMaxSuppressionWithScoreAsync(s,a,i,c,u,l);return[p.selectedIndices,p.selectedScores]}case"NonMaxSuppressionV4":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:c,scoreThreshold:u}=Xd(r,t,e),l=C("padToMaxOutputSize",r,t,e),p=await n.image.nonMaxSuppressionPaddedAsync(s,a,i,c,u,l);return[p.selectedIndices,p.validOutputs]}case"NonMaxSuppressionV3":case"NonMaxSuppressionV2":{let{boxes:s,scores:a,maxOutputSize:i,iouThreshold:c,scoreThreshold:u}=Xd(r,t,e);return[await n.image.nonMaxSuppressionAsync(s,a,i,c,u)]}case"Where":{let s=n.cast(C("condition",r,t,e),"bool"),a=[await n.whereAsync(s)];return s.dispose(),a}case"ListDiff":return n.setdiff1dAsync(C("x",r,t,e),C("y",r,t,e));default:throw TypeError(`Node type ${r.op} is not implemented`)}};var PC=(r,t,e,o=It)=>{switch(r.op){case"LowerBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.lowerBound(n,s)]}case"TopKV2":{let n=C("x",r,t,e),s=C("k",r,t,e),a=C("sorted",r,t,e),i=o.topk(n,s,a);return[i.values,i.indices]}case"UpperBound":{let n=C("sortedSequence",r,t,e),s=C("values",r,t,e);return[o.upperBound(n,s)]}case"Unique":{let n=C("x",r,t,e),s=o.unique(n);return[s.values,s.indices]}case"UniqueV2":{let n=C("x",r,t,e),s=C("axis",r,t,e),a=o.unique(n,s);return[a.values,a.indices]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var LC=(r,t,e,o=It)=>{switch(r.op){case"Const":return t[r.name];case"PlaceholderWithDefault":let n=C("default",r,t,e);return[re(r.name,t,e)||n];case"Placeholder":return[re(r.name,t,e)];case"Identity":case"StopGradient":case"FakeQuantWithMinMaxVars":{let l=C("x",r,t,e);return[gr(l)]}case"IdentityN":return C("x",r,t,e).map(l=>gr(l));case"Snapshot":let s=C("x",r,t,e);return[gr(s)];case"Shape":return[o.tensor1d(C("x",r,t,e).shape,"int32")];case"ShapeN":return C("x",r,t,e).map(l=>o.tensor1d(l.shape));case"Size":return[o.scalar(C("x",r,t,e).size,"int32")];case"Rank":return[o.scalar(C("x",r,t,e).rank,"int32")];case"NoOp":return[o.scalar(1)];case"Print":let a=C("x",r,t,e),i=C("data",r,t,e),c=C("message",r,t,e),u=C("summarize",r,t,e);console.warn("The graph has a tf.print() operation,usually used for debugging, which slows down performance."),console.log(c);for(let l=0;l<i.length;l++)console.log(Array.prototype.slice.call(i[l].dataSync()).slice(0,u));return[a];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var Wl=class{constructor(t,e){this.keyDType=t,this.valueDType=e,this.handle=lt(0),this.tensorMap=new Map,dr(this.handle)}get id(){return this.handle.id}clearAndClose(){this.tensorMap.forEach(t=>t.dispose()),this.tensorMap.clear(),this.handle.dispose()}size(){return this.tensorMap.size}tensorSize(){return lt(this.size(),"int32")}async import(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return this.tensorMap.forEach(n=>n.dispose()),this.tensorMap.clear(),Xt(()=>{let n=ze(e),s=o.length,a=n.length;y.assert(s===a,()=>`The number of elements doesn't match, keys has ${s} elements, the values has ${a} elements.`);for(let i=0;i<s;i++){let c=o[i],u=n[i];dr(u),this.tensorMap.set(c,u)}return this.handle})}async find(t,e){this.checkKeyAndValueTensor(t,e);let o=await t.data();return Xt(()=>{let n=[];for(let s=0;s<o.length;s++){let a=o[s],i=this.findWithDefault(a,e);n.push(i)}return Se(n)})}findWithDefault(t,e){let o=this.tensorMap.get(t);return o??e}checkKeyAndValueTensor(t,e){if(t.dtype!==this.keyDType)throw new Error(`Expect key dtype ${this.keyDType}, but got ${t.dtype}`);if(e.dtype!==this.valueDType)throw new Error(`Expect value dtype ${this.valueDType}, but got ${e.dtype}`)}};var BC=async(r,t,e,o)=>{switch(r.op){case"HashTable":case"HashTableV2":{let n=C("keyDType",r,t,e),s=C("valueDType",r,t,e),a=new Wl(n,s);return o.addHashTable(r.name,a),[a.handle]}case"LookupTableImport":case"LookupTableImportV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("values",r,t,e);return[await o.getHashTableById(n.id).import(s,a)]}case"LookupTableFind":case"LookupTableFindV2":{let n=C("tableHandle",r,t,e,o),s=C("keys",r,t,e),a=C("defaultValue",r,t,e);return[await o.getHashTableById(n.id).find(s,a)]}case"LookupTableSize":case"LookupTableSizeV2":{let n=C("tableHandle",r,t,e,o);return[o.getHashTableById(n.id).tensorSize()]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var MC=(r,t,e,o=It)=>{switch(r.op){case"ResizeBilinear":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeBilinear(n,[s[0],s[1]],a,i)]}case"ResizeNearestNeighbor":{let n=C("images",r,t,e),s=C("size",r,t,e),a=C("alignCorners",r,t,e),i=C("halfPixelCenters",r,t,e);return[o.image.resizeNearestNeighbor(n,[s[0],s[1]],a,i)]}case"CropAndResize":{let n=C("image",r,t,e),s=C("boxes",r,t,e),a=C("boxInd",r,t,e),i=C("cropSize",r,t,e),c=C("method",r,t,e),u=C("extrapolationValue",r,t,e);return[o.image.cropAndResize(n,s,a,i,c,u)]}case"ImageProjectiveTransformV3":{let n=C("images",r,t,e),s=C("transforms",r,t,e),a=C("outputShape",r,t,e),i=C("fillValue",r,t,e),c=C("interpolation",r,t,e),u=C("fillMode",r,t,e);return[o.image.transform(n,s,c.toLowerCase(),u.toLowerCase(),i,a)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var VC=(r,t,e,o=It)=>{switch(r.op){case"Equal":return[o.equal(C("a",r,t,e),C("b",r,t,e))];case"NotEqual":return[o.notEqual(C("a",r,t,e),C("b",r,t,e))];case"Greater":return[o.greater(C("a",r,t,e),C("b",r,t,e))];case"GreaterEqual":return[o.greaterEqual(C("a",r,t,e),C("b",r,t,e))];case"Less":return[o.less(C("a",r,t,e),C("b",r,t,e))];case"LessEqual":return[o.lessEqual(C("a",r,t,e),C("b",r,t,e))];case"LogicalAnd":return[o.logicalAnd(C("a",r,t,e),C("b",r,t,e))];case"LogicalNot":return[o.logicalNot(C("a",r,t,e))];case"LogicalOr":return[o.logicalOr(C("a",r,t,e),C("b",r,t,e))];case"Select":case"SelectV2":return[o.where(C("condition",r,t,e),C("a",r,t,e),C("b",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var UC=(r,t,e,o=It)=>{switch(r.op){case"BatchMatMul":case"BatchMatMulV2":case"MatMul":return[o.matMul(C("a",r,t,e),C("b",r,t,e),C("transposeA",r,t,e),C("transposeB",r,t,e))];case"Einsum":return[o.einsum(C("equation",r,t,e),...C("tensors",r,t,e))];case"Transpose":return[o.transpose(C("x",r,t,e),C("perm",r,t,e))];case"_FusedMatMul":let[n,s]=C("fusedOps",r,t,e),a=n==="biasadd",i=s==="prelu",c=C("numArgs",r,t,e),u=C("leakyreluAlpha",r,t,e);if(a){if(i&&c!==2)throw new Error("Fused MatMul with BiasAdd and Prelu must have two extra arguments: bias and alpha.");if(!i&&c!==1)throw new Error("Fused MatMul with BiasAdd must have one extra argument: bias.")}let[l,p]=C("args",r,t,e);return[o.fused.matMul({a:C("a",r,t,e),b:C("b",r,t,e),transposeA:C("transposeA",r,t,e),transposeB:C("transposeB",r,t,e),bias:l,activation:s,preluActivationWeights:p,leakyreluAlpha:u})];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var zC=(r,t,e,o=It)=>{switch(r.op){case"EuclideanNorm":return[o.euclideanNorm(C("x",r,t,e),C("axis",r,t,e),C("keepDims",r,t,e))];case"FusedBatchNorm":case"FusedBatchNormV2":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"FusedBatchNormV3":return[o.batchNorm(C("x",r,t,e),C("mean",r,t,e),C("variance",r,t,e),C("offset",r,t,e),C("scale",r,t,e),C("epsilon",r,t,e))];case"LRN":return[o.localResponseNormalization(C("x",r,t,e),C("radius",r,t,e),C("bias",r,t,e),C("alpha",r,t,e),C("beta",r,t,e))];case"Softmax":return[o.softmax(C("x",r,t,e))];case"LogSoftmax":return[o.logSoftmax(C("x",r,t,e))];case"SparseToDense":return[o.sparseToDense(C("sparseIndices",r,t,e),C("outputShape",r,t,e),C("sparseValues",r,t,e),C("defaultValue",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var WC=(r,t,e,o=It)=>{switch(r.op){case"Max":{let i=C("axis",r,t,e),c=C("keepDims",r,t,e);return[o.max(C("x",r,t,e),i,c)]}case"Mean":{let i=C("axis",r,t,e),c=C("keepDims",r,t,e);return[o.mean(C("x",r,t,e),i,c)]}case"Min":{let i=C("axis",r,t,e),c=C("keepDims",r,t,e);return[o.min(C("x",r,t,e),i,c)]}case"Sum":{let i=C("axis",r,t,e),c=C("keepDims",r,t,e);return[o.sum(C("x",r,t,e),i,c)]}case"All":{let i=C("axis",r,t,e),c=C("keepDims",r,t,e);return[o.all(C("x",r,t,e),i,c)]}case"Any":{let i=C("axis",r,t,e),c=C("keepDims",r,t,e);return[o.any(C("x",r,t,e),i,c)]}case"ArgMax":{let i=C("axis",r,t,e);return[o.argMax(C("x",r,t,e),i)]}case"ArgMin":{let i=C("axis",r,t,e);return[o.argMin(C("x",r,t,e),i)]}case"Prod":{let i=C("axis",r,t,e),c=C("keepDims",r,t,e);return[o.prod(C("x",r,t,e),i,c)]}case"Cumprod":{let i=C("axis",r,t,e),c=C("exclusive",r,t,e),u=C("reverse",r,t,e);return[o.cumprod(C("x",r,t,e),i,c,u)]}case"Cumsum":{let i=C("axis",r,t,e),c=C("exclusive",r,t,e),u=C("reverse",r,t,e);return[o.cumsum(C("x",r,t,e),i,c,u)]}case"Bincount":let n=C("x",r,t,e),s=C("weights",r,t,e),a=C("size",r,t,e);return[o.bincount(n,s,a)];case"DenseBincount":{let i=C("x",r,t,e),c=C("weights",r,t,e),u=C("size",r,t,e),l=C("binaryOutput",r,t,e);return[o.denseBincount(i,c,u,l)]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var GC=(r,t,e,o=It)=>{switch(r.op){case"ConcatV2":case"Concat":{let n=C("n",r,t,e),s=C("axis",r,t,e),a=C("tensors",r,t,e);return a=a.slice(0,n),[o.concat(a,s)]}case"Gather":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gather(n,o.cast(s,"int32"),0)]}case"GatherV2":{let n=C("axis",r,t,e),s=C("batchDims",r,t,e),a=C("x",r,t,e),i=C("indices",r,t,e);return[o.gather(a,o.cast(i,"int32"),n,s)]}case"Reverse":{let n=C("dims",r,t,e),s=[];for(let i=0;i<n.length;i++)n[i]&&s.push(i);let a=C("x",r,t,e);return[o.reverse(a,s)]}case"ReverseV2":{let n=C("axis",r,t,e),s=C("x",r,t,e);return[o.reverse(s,n)]}case"Slice":{let n=C("begin",r,t,e),s=C("size",r,t,e);return[o.slice(C("x",r,t,e),n,s)]}case"StridedSlice":{let n=C("begin",r,t,e),s=C("end",r,t,e),a=C("strides",r,t,e),i=C("beginMask",r,t,e),c=C("endMask",r,t,e),u=C("ellipsisMask",r,t,e),l=C("newAxisMask",r,t,e),p=C("shrinkAxisMask",r,t,e),m=C("x",r,t,e);return[o.stridedSlice(m,n,s,a,i,c,u,l,p)]}case"Pack":return Xt(()=>{let n=C("axis",r,t,e),s=C("tensors",r,t,e),a=s[0].shape,i=o.squeeze(s[0]).shape,c=s.map(u=>{let l=y.arraysEqual(u.shape,a);if(!l&&!y.arraysEqual(o.squeeze(u).shape,i))throw new Error("the input tensors shape does not match");return l?u:o.reshape(u,a)});return[o.stack(c,n)]});case"Unpack":{let n=C("axis",r,t,e),s=C("tensor",r,t,e);return o.unstack(s,n)}case"Tile":{let n=C("reps",r,t,e);return[o.tile(C("x",r,t,e),n)]}case"Split":case"SplitV":{let n=C("axis",r,t,e),s=C("numOrSizeSplits",r,t,e),a=C("x",r,t,e);return o.split(a,s,n)}case"ScatterNd":{let n=C("indices",r,t,e),s=C("values",r,t,e),a=C("shape",r,t,e);return[o.scatterND(n,s,a)]}case"GatherNd":{let n=C("x",r,t,e),s=C("indices",r,t,e);return[o.gatherND(n,s)]}case"SparseToDense":{let n=C("sparseIndices",r,t,e),s=C("outputShape",r,t,e),a=C("sparseValues",r,t,e),i=C("defaultValue",r,t,e);return[o.sparseToDense(n,a,s,a.dtype===i.dtype?i:o.cast(i,a.dtype))]}default:throw TypeError(`Node type ${r.op} is not implemented`)}};var HC=(r,t,e,o=It)=>{switch(r.op){case"SparseFillEmptyRows":{let{outputIndices:n,outputValues:s,emptyRowIndicator:a,reverseIndexMap:i}=o.sparse.sparseFillEmptyRows(C("indices",r,t,e),C("values",r,t,e),C("denseShape",r,t,e),C("defaultValue",r,t,e));return[n,s,a,i]}case"SparseReshape":{let{outputIndices:n,outputShape:s}=o.sparse.sparseReshape(C("inputIndices",r,t,e),C("inputShape",r,t,e),C("newShape",r,t,e));return[n,s]}case"SparseSegmentMean":return[o.sparse.sparseSegmentMean(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];case"SparseSegmentSum":return[o.sparse.sparseSegmentSum(C("data",r,t,e),C("indices",r,t,e),C("segmentIds",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var qC=(r,t,e,o=It)=>{switch(r.op){case"FFT":return[o.fft(C("x",r,t,e))];case"IFFT":return[o.ifft(C("x",r,t,e))];case"RFFT":return[o.rfft(C("x",r,t,e))];case"IRFFT":return[o.irfft(C("x",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var KC=(r,t,e,o=It)=>{switch(r.op){case"StringNGrams":{let{nGrams:n,nGramsSplits:s}=o.string.stringNGrams(C("data",r,t,e),C("dataSplits",r,t,e),C("separator",r,t,e),C("nGramWidths",r,t,e),C("leftPad",r,t,e),C("rightPad",r,t,e),C("padWidth",r,t,e),C("preserveShortSequences",r,t,e));return[n,s]}case"StringSplit":{let{indices:n,values:s,shape:a}=o.string.stringSplit(C("input",r,t,e),C("delimiter",r,t,e),C("skipEmpty",r,t,e));return[n,s,a]}case"StringToHashBucketFast":return[o.string.stringToHashBucketFast(C("input",r,t,e),C("numBuckets",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};var jC=(r,t,e,o=It)=>{switch(r.op){case"Cast":return[o.cast(C("x",r,t,e),C("dtype",r,t,e))];case"ExpandDims":{let n=C("axis",r,t,e);return[o.expandDims(C("x",r,t,e),n)]}case"Squeeze":{let n=C("axis",r,t,e);return[o.squeeze(C("x",r,t,e),n)]}case"Reshape":return[o.reshape(C("x",r,t,e),C("shape",r,t,e))];case"MirrorPad":return[o.mirrorPad(C("x",r,t,e),C("padding",r,t,e),C("mode",r,t,e))];case"PadV2":case"Pad":return[o.pad(C("x",r,t,e),C("padding",r,t,e),C("constantValue",r,t,e))];case"SpaceToBatchND":{let n=C("blockShape",r,t,e),s=C("paddings",r,t,e);return[o.spaceToBatchND(C("x",r,t,e),n,s)]}case"BatchToSpaceND":{let n=C("blockShape",r,t,e),s=C("crops",r,t,e);return[o.batchToSpaceND(C("x",r,t,e),n,s)]}case"DepthToSpace":{let n=C("blockSize",r,t,e),s=C("dataFormat",r,t,e).toUpperCase();return[o.depthToSpace(C("x",r,t,e),n,s)]}case"BroadcastTo":return[o.broadcastTo(C("x",r,t,e),C("shape",r,t,e))];case"BroadcastArgs":return[o.broadcastArgs(C("s0",r,t,e),C("s1",r,t,e))];default:throw TypeError(`Node type ${r.op} is not implemented`)}};function Yd(r,t,e,o,n=Xt){let s=((a,i,c)=>{switch(a.category){case"arithmetic":return n(()=>IC(a,i,c));case"basic_math":return n(()=>vC(a,i,c));case"control":return FC(a,i,c);case"convolution":return n(()=>_C(a,i,c));case"creation":return n(()=>DC(a,i,c));case"dynamic":return OC(a,i,c);case"evaluation":return n(()=>PC(a,i,c));case"image":return n(()=>MC(a,i,c));case"graph":return n(()=>LC(a,i,c));case"logical":return n(()=>VC(a,i,c));case"matrices":return n(()=>UC(a,i,c));case"normalization":return n(()=>zC(a,i,c));case"reduction":return n(()=>WC(a,i,c));case"slice_join":return n(()=>GC(a,i,c));case"sparse":return n(()=>HC(a,i,c));case"spectral":return n(()=>qC(a,i,c));case"string":return n(()=>KC(a,i,c));case"transformation":return n(()=>jC(a,i,c));case"hash_table":return BC(a,i,c,o);case"custom":let u=El(a.op);if(u&&u.customExecutor)return u.customExecutor(new Vl(a,i,c));throw TypeError(`Custom op ${a.op} is not registered.`);default:throw TypeError(`Unknown op '${a.op}'. File an issue at https://github.com/tensorflow/tfjs/issues so we can add it, or register a custom execution with tf.registerOp()`)}})(r,t,e);return y.isPromise(s)?s.then(a=>[].concat(a)):[].concat(s)}var Ic=class{constructor(t={},e={},o={},n={}){this.weightMap=t,this.tensorArrayMap=e,this.tensorListMap=o,this.functionMap=n,this.rootContext={id:0,frameName:"",iterationId:0},this.contexts=[this.rootContext],this.lastId=0,this.generateCurrentContextIds()}newFrame(t,e){return{id:t,frameName:e,iterationId:0}}set currentContext(t){this.contexts!==t&&(this.contexts=t,this.generateCurrentContextIds())}get currentContext(){return this.contexts}get currentContextId(){return this._currentContextIds[0]}get currentContextIds(){return this._currentContextIds}generateCurrentContextIds(){let t=[];for(let e=0;e<this.contexts.length-1;e++){let o=this.contexts.slice(0,this.contexts.length-e);t.push(this.contextIdforContexts(o))}t.push(""),this._currentContextIds=t}contextIdforContexts(t){return t?t.map(e=>e.id===0&&e.iterationId===0?"":`${e.frameName}-${e.iterationId}`).join("/"):""}enterFrame(t){this.contexts&&(this.lastId++,this.contexts=this.contexts.slice(),this.contexts.push(this.newFrame(this.lastId,t)),this._currentContextIds.unshift(this.contextIdforContexts(this.contexts)))}exitFrame(){if(this.contexts&&this.contexts.length>1)this.contexts=this.contexts.slice(),this.contexts.splice(-1),this.currentContextIds.shift();else throw new Error("Cannot exit frame, the context is empty")}nextIteration(){if(this.contexts&&this.contexts.length>0){this.contexts=this.contexts.slice(),this.lastId++;let t=Object.assign({},this.contexts[this.contexts.length-1]);t.iterationId+=1,t.id=this.lastId,this.contexts.splice(-1,1,t),this._currentContextIds.splice(0,1,this.contextIdforContexts(this.contexts))}else throw new Error("Cannot increase frame iteration, the context is empty")}getWeight(t){return this.weightMap[t]}addTensorArray(t){this.tensorArrayMap[t.id]=t}getTensorArray(t){return this.tensorArrayMap[t]}addTensorList(t){this.tensorListMap[t.id]=t}getTensorList(t){return this.tensorListMap[t]}dispose(t){for(let e in this.tensorArrayMap)this.tensorArrayMap[e].clearAndClose(t);for(let e in this.tensorListMap)this.tensorListMap[e].clearAndClose(t)}};function Zd(r,t,e,o){let n=new Set,s=[],a=null,i=null,c=new Set,u=Object.keys(r).map(m=>we(m)[0]),l=[];o!=null&&(l=o.map(m=>we(m.name)[0]));let p=[...t];for(;p.length>0;){let m=p.pop();if((Qd(m)||AP(m)||_P(m))&&a==null&&(a=m,i=a.children.map(f=>f.name).filter(f=>n.has(f))),n.add(m.name),e[m.name]==null&&u.indexOf(m.name)===-1&&l.indexOf(m.name)===-1){if(m.inputs.length===0){s.push(m.name);continue}m.inputs.forEach(f=>{c.has(f.name)||(c.add(f.name),p.push(f))})}}return{inputs:r,outputs:t,usedNodes:n,missingInputs:s,dynamicNode:a,syncInputs:i}}function XC(r,t,e){let{usedNodes:o,inputs:n}=e,s=[],a=Object.keys(n).map(l=>we(l)[0]).map(l=>r.nodes[l]),i=r.initNodes;a.forEach(l=>{o.has(l.name)&&s.push(l)}),r.weights.forEach(l=>{o.has(l.name)&&s.push(l)}),i?.forEach(l=>{o.has(l.name)&&s.push(l)});let c=new Set,u=[];for(;s.length>0;){let l=s.pop();c.add(l.name),t[l.name]||u.push(l),l.children.forEach(p=>{!c.has(p.name)&&o.has(p.name)&&p.inputs.every(m=>c.has(m.name))&&s.push(p)})}return u}var $P=["Switch","Merge","Enter","Exit","NextIteration","StatelessIf","StatelessWhile","if","While"],RP=["NonMaxSuppressionV2","NonMaxSuppressionV3","NonMaxSuppressionV5","Where"],FP=["HashTable","HashTableV2","LookupTableImport","LookupTableImportV2","LookupTableFind","LookupTableFindV2","LookupTableSize","LookupTableSizeV2"];function Qd(r){return $P.indexOf(r.op)>=0}function AP(r){return RP.indexOf(r.op)>=0}function _P(r){return FP.indexOf(r.op)>=0}var vc=class r{constructor(t,e){this.graph=t,this.parent=e,this.compiledMap=new Map,this._weightMap={},this.SEPERATOR=",",this._functions={},this._functionExecutorMap={},this.intermediateTensors={},this.keepTensorForDebug=!1,this._outputs=t.outputs,this._inputs=t.inputs,this._initNodes=t.initNodes,this._signature=t.signature,this._functions=t.functions,t.functions!=null&&Object.keys(t.functions).forEach(o=>{this._functionExecutorMap[o]=new r(t.functions[o],this)})}get weightIds(){return this.parent?this.parent.weightIds:this._weightIds}get functionExecutorMap(){return this.parent?this.parent.functionExecutorMap:this._functionExecutorMap}get weightMap(){return this.parent?this.parent.weightMap:this._weightMap}set weightMap(t){let e=Object.keys(t).map(o=>t[o].map(n=>n.id));this._weightIds=[].concat(...e),this._weightMap=t}set resourceManager(t){this._resourceManager=t}get inputs(){return this._inputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get outputs(){return this._outputs.map(t=>({name:t.name,shape:t.attrParams.shape?t.attrParams.shape.value:void 0,dtype:t.attrParams.dtype?t.attrParams.dtype.value:void 0}))}get inputNodes(){return this._inputs.map(t=>t.signatureKey||t.name)}get outputNodes(){return this._outputs.map(t=>{let e=t.signatureKey||t.name;return t.defaultOutput?`${e}:${t.defaultOutput}`:e})}get functions(){return Object.keys(this._functions).reduce((t,e)=>(t[e]=this._functions[e].signature,t),{})}getCompilationKey(t,e){let o=t.map(s=>s.name).sort(),n=e.map(s=>s.name).sort();return o.join(this.SEPERATOR)+"--"+n.join(this.SEPERATOR)}compile(t,e){let o=Zd(t,e,this.weightMap,this._initNodes),{missingInputs:n,dynamicNode:s,syncInputs:a}=o;if(s!=null)throw new Error(`This execution contains the node '${s.name}', which has the dynamic op '${s.op}'. Please use model.executeAsync() instead. Alternatively, to avoid the dynamic ops, specify the inputs [${a}]`);if(n.length>0){let i=e.map(u=>u.name),c=Object.keys(t);throw new Error(`Cannot compute the outputs [${i}] from the provided inputs [${c}]. Missing the following inputs: [${n}]`)}return XC(this.graph,this.weightMap,o)}execute(t,e){t=this.mapInputs(t);let o=Object.keys(t).sort();this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e);let n=o.map(p=>this.graph.nodes[we(p)[0]]),s=e.map(p=>we(p)[0]),a=s.map(p=>this.graph.nodes[p]);this.resetIntermediateTensors(),a.length===0&&(a=this._outputs);let i=this.getCompilationKey(n,a),c=this.compiledMap.get(i);c==null&&(c=this.compile(t,a),this.compiledMap.set(i,c));let u={},l={};return Xt(()=>{let p=new Ic(this.weightMap,u,l,this.functionExecutorMap),m=Object.assign({},this.weightMap);Object.keys(t).forEach(g=>{let[h,x]=we(g),b=[];b[x]=t[g],m[h]=b});let f=this.getFrozenTensorIds(m),d={};for(let g=0;g<c.length;g++){let h=c[g];if(!m[h.name]){let x=Yd(h,m,p,this._resourceManager);if(y.isPromise(x))throw new Error(`The execution of the op '${h.op}' returned a promise. Please use model.executeAsync() instead.`);m[h.name]=x,this.checkTensorForDisposal(h.name,h,m,p,f,s,d)}}return this.parent==null&&p.dispose(f),e.map(g=>re(g,m,p))})}getFrozenTensorIds(t){let e=[].concat.apply([],Object.keys(t).map(o=>t[o]).map(o=>o.map(n=>n.id)));return new Set(e)}checkTensorForDisposal(t,e,o,n,s,a,i){e.category==="control"||a.indexOf(t)!==-1||(o[t].forEach(c=>{c!=null&&(i[c.id]=(i[c.id]||0)+e.children.length)}),e.inputs.forEach(c=>{if(c.category!=="control"){let u=CC(c.name,o,n);u?.forEach(l=>{if(l&&!l.kept&&!s.has(l.id)){let p=i[l.id];if(p===1){if(!this.keepTensorForDebug)l.dispose();else{let[m,f]=tr(e.name,n);this.intermediateTensors[m]?this.intermediateTensors[m][f]=l:(this.intermediateTensors[m]=[],this.intermediateTensors[m][f]=l)}delete i[l.id]}else p!=null&&i[l.id]--}})}}))}async executeAsync(t,e){return this._executeAsync(t,e)}disposeIntermediateTensors(){this.intermediateTensors&&(Object.keys(this.intermediateTensors).forEach(t=>this.intermediateTensors[t].forEach(e=>e.dispose())),this.disposeTensorsMap())}disposeTensorsMap(){this.tensorsMap&&Object.keys(this.tensorsMap).forEach(t=>{this.tensorsMap[t].forEach(o=>{o&&!o.kept&&!o.isDisposed&&!this.keepIds.has(o.id)&&o.dispose()})})}getIntermediateTensors(){return this.tensorsMap}resetIntermediateTensors(){for(let t in this.intermediateTensors)this.intermediateTensors[t].forEach(e=>e.dispose()),delete this.intermediateTensors[t]}async _executeAsync(t,e,o=!1,n={},s={}){o||(t=this.mapInputs(t),this.checkInputs(t),this.checkInputShapeAndType(t),e=this.mapOutputs(e),this.checkOutputs(e));try{this.keepTensorForDebug=_().getBool("KEEP_INTERMEDIATE_TENSORS")}catch(l){console.warn(l.message)}this.resetIntermediateTensors();let a=new Ic(this.weightMap,n,s,this.functionExecutorMap);this.tensorsMap=await this.executeWithControlFlow(t,a,e,o);let i=e.map(l=>re(l,this.tensorsMap,a)),c=i.map(l=>l.id),u=Object.keys(t).map(l=>t[l].id);return this.keepIds=new Set([...c,...u,...this.weightIds]),this.keepTensorForDebug||this.disposeTensorsMap(),this.parent==null&&a.dispose(this.keepIds),i}async executeFunctionAsync(t,e,o){let n=t.reduce((s,a,i)=>(s[this.inputs[i].name]=a,s),{});return this._executeAsync(n,this.outputNodes,!0,e,o)}async executeWithControlFlow(t,e,o,n){let s=Object.keys(t),a=s.map(S=>this.graph.nodes[we(S)[0]]),i=o.map(S=>we(S)[0]),c=i.map(S=>this.graph.nodes[S]);c.length===0&&(c=this._outputs);let{usedNodes:u,missingInputs:l,dynamicNode:p,syncInputs:m}=Zd(t,c,this.weightMap,this._initNodes),f=[...a,...this.graph.weights,...this._initNodes||[]].map(S=>({node:S,contexts:e.currentContext})),d=Object.assign({},this.weightMap);Object.keys(t).forEach(S=>{let[w,N]=we(S),$=[];$[N]=t[S],d[w]=$});let g={},h=this.getFrozenTensorIds(d),x={};for(;f.length>0;){let S=this.processStack(a,f,e,d,x,h,i,g,u);await Promise.all(S)}p==null&&!n&&console.warn("This model execution did not contain any nodes with control flow or dynamic output shapes. You can use model.execute() instead.");let b=c.filter(S=>!Qd(S)&&!re(S.name,d,e)).map(S=>S.name);if(b.length>0){let S="";throw p!=null&&(S=`Alternatively, to avoid the dynamic ops, use model.execute() and specify the inputs [${m}]`),new Error(`Cannot compute the outputs [${b}] from the provided inputs [${s}]. Consider providing the following inputs: [${l}]. ${S}`)}return d}processStack(t,e,o,n,s,a,i,c,u){let l=[];for(;e.length>0;){let p=e.pop();o.currentContext=p.contexts;let m="";if(p.node.op==="Enter"&&C("isConstant",p.node,n,o)&&([m]=tr(p.node.name,o)),n[p.node.name]==null){let f=Yd(p.node,n,o,this._resourceManager);m||([m]=tr(p.node.name,o));let d=o.currentContext;y.isPromise(f)?l.push(f.then(g=>(n[m]=g,o.currentContext=d,this.checkTensorForDisposal(m,p.node,n,o,a,i,c),this.processChildNodes(p.node,e,o,n,s,u),g))):(n[m]=f,this.checkTensorForDisposal(m,p.node,n,o,a,i,c),this.processChildNodes(p.node,e,o,n,s,u))}else this.processChildNodes(p.node,e,o,n,s,u)}return l}processChildNodes(t,e,o,n,s,a){t.children.forEach(i=>{let[c]=tr(i.name,o);s[c]||!a.has(i.name)||(i.op==="Merge"?i.inputNames.some(u=>!!re(u,n,o))&&(s[c]=!0,e.push({contexts:o.currentContext,node:i})):i.inputNames.every(u=>!!re(u,n,o))&&(s[c]=!0,e.push({contexts:o.currentContext,node:i})))})}dispose(){Object.keys(this.weightMap).forEach(t=>this.weightMap[t].forEach(e=>e.dispose()))}checkInputShapeAndType(t){Object.keys(t).forEach(e=>{let o=t[e],[n]=we(e),s=this.graph.nodes[n];if(s.attrParams.shape&&s.attrParams.shape.value){let a=s.attrParams.shape.value,i=a.length===o.shape.length&&o.shape.every((c,u)=>a[u]===-1||a[u]===c);y.assert(i,()=>`The shape of dict['${s.name}'] provided in model.execute(dict) must be [${a}], but was [${o.shape}]`)}s.attrParams.dtype&&s.attrParams.dtype.value&&y.assert(o.dtype===s.attrParams.dtype.value,()=>`The dtype of dict['${s.name}'] provided in model.execute(dict) must be ${s.attrParams.dtype.value}, but was ${o.dtype}`)})}mapInputs(t){let e={};for(let o in t)if(this._signature!=null&&this._signature.inputs!=null&&this._signature.inputs[o]!=null){let n=this._signature.inputs[o];e[n.name]=t[o]}else e[o]=t[o];return e}checkInputs(t){let e=Object.keys(t).filter(o=>{let[n]=we(o);return this.graph.nodes[n]==null});if(e.length>0)throw new Error(`The dict provided in model.execute(dict) has keys: [${e}] that are not part of graph`)}mapOutputs(t){return t.map(e=>this._signature!=null&&this._signature.outputs!=null&&this._signature.outputs[e]!=null?this._signature.outputs[e].name:e,{})}checkOutputs(t){t.forEach(e=>{let[o]=we(e);if(!this.graph.nodes[o])throw new Error(`The output '${e}' is not found in the graph`)})}};var Gl=class{constructor(t={},e={}){this.hashTableNameToHandle=t,this.hashTableMap=e}addHashTable(t,e){this.hashTableNameToHandle[t]=e.handle,this.hashTableMap[e.id]=e}getHashTableHandleByName(t){return this.hashTableNameToHandle[t]}getHashTableById(t){return this.hashTableMap[t]}dispose(){for(let t in this.hashTableMap)this.hashTableMap[t].clearAndClose(),delete this.hashTableMap[t];for(let t in this.hashTableNameToHandle)this.hashTableNameToHandle[t].dispose(),delete this.hashTableNameToHandle[t]}};var DP="?tfjs-format=file",OP="model.json",Hl=class{constructor(t,e={},o=sc){this.modelUrl=t,this.loadOptions=e,this.version="n/a",this.io=o,e==null&&(this.loadOptions={}),this.resourceManager=new Gl}get modelVersion(){return this.version}get inputNodes(){return this.executor.inputNodes}get outputNodes(){return this.executor.outputNodes}get inputs(){return this.executor.inputs}get outputs(){return this.executor.outputs}get weights(){return this.executor.weightMap}get metadata(){return this.artifacts.userDefinedMetadata}get modelSignature(){return this.signature}get modelStructuredOutputKeys(){return this.structuredOutputKeys}findIOHandler(){let t=this.modelUrl;if(t.load!=null)this.handler=t;else if(this.loadOptions.requestInit!=null)this.handler=this.io.browserHTTPRequest(t,this.loadOptions);else{let e=this.io.getLoadHandlers(t,this.loadOptions);if(e.length===0)e.push(this.io.browserHTTPRequest(t,this.loadOptions));else if(e.length>1)throw new Error(`Found more than one (${e.length}) load handlers for URL '${[t]}'`);this.handler=e[0]}}load(){if(this.findIOHandler(),this.handler.load==null)throw new Error("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let t=this.handler.load();return y.isPromise(t)?t.then(e=>this.loadSync(e)):this.loadSync(t)}loadSync(t){this.artifacts=t;let e=this.artifacts.modelTopology,o=this.artifacts.signature;if(this.artifacts.userDefinedMetadata!=null){let s=this.artifacts.userDefinedMetadata;s.signature!=null&&(o=s.signature),s.structuredOutputKeys!=null&&(this.structuredOutputKeys=s.structuredOutputKeys)}this.signature=o,this.version=`${e.versions.producer}.${e.versions.minConsumer}`;let n=this.io.decodeWeights(this.artifacts.weightData,this.artifacts.weightSpecs);if(this.executor=new vc(wc.Instance.transformGraph(e,this.signature)),this.executor.weightMap=this.convertTensorMapToTensorsMap(n),this.executor.resourceManager=this.resourceManager,t.modelInitializer!=null&&t.modelInitializer.node!=null){let s=wc.Instance.transformGraph(t.modelInitializer);this.initializer=new vc(s),this.initializer.weightMap=this.executor.weightMap,this.initializer.resourceManager=this.resourceManager,this.initializer.executeAsync({},[])}return!0}async save(t,e){if(typeof t=="string"){let o=this.io.getSaveHandlers(t);if(o.length===0)throw new Error(`Cannot find any save handlers for URL '${t}'`);if(o.length>1)throw new Error(`Found more than one (${o.length}) save handlers for URL '${t}'`);t=o[0]}if(t.save==null)throw new Error("GraphModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");return t.save(this.artifacts)}predict(t,e){let o=this.execute(t,this.outputNodes);if(this.structuredOutputKeys){let n=o instanceof Bt?[o]:o,s={};return n.forEach((a,i)=>s[this.structuredOutputKeys[i]]=a),s}return o}normalizeInputs(t){if(!(t instanceof Bt)&&!Array.isArray(t))return t;if(t=Array.isArray(t)?t:[t],t.length!==this.inputNodes.length)throw new Error(`Input tensor count mismatch,the graph model has ${this.inputNodes.length} placeholders, while there are ${t.length} input tensors.`);return this.inputNodes.reduce((e,o,n)=>(e[o]=t[n],e),{})}normalizeOutputs(t){return t=t||this.outputNodes,Array.isArray(t)?t:[t]}execute(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=this.executor.execute(t,e);return o.length>1?o:o[0]}async executeAsync(t,e){t=this.normalizeInputs(t),e=this.normalizeOutputs(e);let o=await this.executor.executeAsync(t,e);return o.length>1?o:o[0]}getIntermediateTensors(){return this.executor.getIntermediateTensors()}disposeIntermediateTensors(){this.executor.disposeIntermediateTensors()}convertTensorMapToTensorsMap(t){return Object.keys(t).reduce((e,o)=>(e[o]=[t[o]],e),{})}dispose(){this.executor.dispose(),this.initializer&&this.initializer.dispose(),this.resourceManager.dispose()}};async function Jd(r,t={},e=sc){if(r==null)throw new Error("modelUrl in loadGraphModel() cannot be null. Please provide a url or an IOHandler that loads the model");t==null&&(t={}),t.fromTFHub&&typeof r=="string"&&(r=PP(r));let o=new Hl(r,t,e);return await o.load(),o}function PP(r){return r.endsWith("/")||(r=r+"/"),`${r}${OP}${DP}`}var es={},ql={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function YC(r,t){es[r]=t}function Pe(r,t){if(!(r in es)||t!=null){let o=BP(r,t);if(o!==null)es[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=es[r];return e==null||e.isContextLost()?(delete es[r],Pe(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),es[r])}function LP(r){if(typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function BP(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??LP(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete es[r]},!1),_().getBool("SOFTWARE_WEBGL_ENABLED")&&(ql.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",ql)||e.getContext("experimental-webgl",ql):e.getContext("webgl2",ql)}var No;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(No||(No={}));var fe;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(fe||(fe={}));var ie;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(ie||(ie={}));function rs(r,t){return[t,r]}function ZC(r,t){return r*t}function Nc(r){let t=y.sizeFromShape(r),e=Math.ceil(t/4);return y.sizeToSquarishShape(e)}function Ar(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function QC(r,t){let[e,o]=Ar(r,t);return e*o*4}function kc(r,t){let e=r,o,n,s,a,i,c,u,l,p,m;return _().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,a=e.RGBA32F,i=e.RED,u=4,l=1,p=e.HALF_FLOAT,m=e.FLOAT,c=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,a=e.RGBA,i=r.RGBA,u=4,l=4,p=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,c=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:a,textureFormatFloat:i,downloadTextureFormat:c,downloadUnpackNumChannels:u,defaultNumChannels:l,textureTypeHalfFloat:p,textureTypeFloat:m}}function ot(r,t){let e=t();return _().getBool("DEBUG")&&MP(r),e}function MP(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+zP(r,t))}var VP=596e-10,UP=65504;function JC(r){return!!(_().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||VP<Math.abs(r)&&Math.abs(r)<UP)}function zP(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function Ec(r,t){return jr(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function tT(r,t){let e=jr(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(ot(r,()=>r.shaderSource(e,t)),ot(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function eT(r,t){let e=jr(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(ot(r,()=>r.shaderSource(e,t)),ot(r,()=>r.compileShader(e)),_().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw nh(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var WP=/ERROR: [0-9]+:([0-9]+):/g;function nh(r,t){let e=WP.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,a=n.map((p,m)=>y.rightPad((m+1).toString(),s)+p),i=0;for(let p=0;p<a.length;p++)i=Math.max(a[p].length,i);let c=a.slice(0,o-1),u=a.slice(o-1,o),l=a.slice(o);console.log(c.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${y.rightPad(u[0],i)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(l.join(`
`))}function rT(r){return jr(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function oT(r,t){if(ot(r,()=>r.linkProgram(t)),!_().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function jl(r,t){if(ot(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function nT(r,t){let e=jr(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return ot(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),ot(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function sT(r,t){let e=jr(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return ot(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),ot(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function aT(r){return jr(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function iT(r,t){let e=_().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function cT(r){return jr(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function sh(r,t,e,o,n,s,a){let i=r.getAttribLocation(t,e);return i===-1?!1:(ot(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),ot(r,()=>r.vertexAttribPointer(i,n,r.FLOAT,!1,s,a)),ot(r,()=>r.enableVertexAttribArray(i)),!0)}function GP(r,t,e){qP(r,e),ot(r,()=>r.activeTexture(r.TEXTURE0+e)),ot(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function uT(r,t,e){return jr(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function lT(r,t,e){return r.getUniformLocation(t,e)}function pT(r,t,e,o){ot(r,()=>GP(r,t,o)),ot(r,()=>r.uniform1i(e,o))}function Xl(r,t,e){ot(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),ot(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function ah(r,t){ot(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),ot(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function $c(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+HP(r,t))}function HP(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function jr(r,t,e){let o=ot(r,()=>t());if(o==null)throw new Error(e);return o}function qP(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function ko(r,t=2){return y.sizeFromShape(r.slice(0,r.length-t))}function Eo(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function Yl(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[ko(r),...Eo(r)]),t}function mT(r,t=!1){let e=_().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=_().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&_().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((i,c)=>c>=r.length-2?y.nearestLargerEven(r[c]):r[c]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=y.squeezeShape(r).newShape);let n=y.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let a=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||a)if(t){let i=ko(r),c=2,u=2;r.length&&([c,u]=Eo(r)),n=i*(c/2)*(u/2),s=y.sizeToSquarishShape(n).map(l=>l*2)}else s=y.sizeToSquarishShape(n);return s}function Kl(r){return r%2===0}function os(r,t){if(r=r.slice(-2),t=t.slice(-2),y.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r.slice(-1)[0],o=t.slice(-1)[0];if(e===o||Kl(e)&&Kl(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&Kl(r[0])&&Kl(t[0])}var eh,rh;function fT(r){if(eh==null){let t=Pe(r);eh=t.getParameter(t.MAX_TEXTURE_SIZE)}return eh}function dT(r){if(rh==null){let t=Pe(r);rh=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,rh)}function hT(r){if(r===0)return 0;let t,e=Pe(r);return Ge(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:Ge(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function Ge(r,t){return r.getExtension(t)!=null}function ih(r){try{if(Pe(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function gT(r){if(r===0)return!1;let t=Pe(r);if(r===1){if(!Ge(t,"OES_texture_float"))return!1}else if(!Ge(t,"EXT_color_buffer_float"))return!1;return oh(t)}function xT(r){if(r===0)return!1;let t=Pe(r);if(r===1){if(!Ge(t,"OES_texture_float")||!Ge(t,"WEBGL_color_buffer_float"))return!1}else{if(Ge(t,"EXT_color_buffer_float"))return oh(t);let o="EXT_color_buffer_half_float";if(Ge(t,o)){let n=t.getExtension(o);return KP(t,n)}return!1}return oh(t)}function oh(r){let t=kc(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),a}function KP(r,t){let e=kc(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let a=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,a),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(a),i}function yT(r){return r!==2?!1:Pe(r).fenceSync!=null}function _r(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var st=_();st.registerFlag("HAS_WEBGL",()=>st.getNumber("WEBGL_VERSION")>0);st.registerFlag("WEBGL_VERSION",()=>ih(2)?2:ih(1)?1:0);st.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);st.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>st.get("WEBGL_VERSION")===2);st.registerFlag("WEBGL_CPU_FORWARD",()=>!0);st.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);st.registerFlag("WEBGL_PACK",()=>st.getBool("HAS_WEBGL"));st.registerFlag("WEBGL_PACK_NORMALIZATION",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_CLIP",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_PACK_REDUCE",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_LAZILY_UNPACK",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_CONV_IM2COL",()=>st.getBool("WEBGL_PACK"));st.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>fT(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>dT(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=st.getNumber("WEBGL_VERSION");return r===0?0:hT(r)});st.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>st.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!mo.isMobile());st.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>gT(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>st.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:st.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));st.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>xT(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_FENCE_API_ENABLED",()=>yT(st.getNumber("WEBGL_VERSION")));st.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>st.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);st.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});st.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>mo.isMobile()?1:-1,r=>{if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});st.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);st.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);st.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);st.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);st.registerFlag("WEBGL_EXP_CONV",()=>!1);st.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>st.getBool("IS_TEST"));st.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);st.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);st.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);function Mt(){let r,t,e,o,n,s,a,i,c,u;return _().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",a="out vec4 outputColor;",i=_().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",c="",u=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",a="",i=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,c=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,u=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:a,defineSpecialNaN:i,defineSpecialInf:c,defineRound:u}}function xr(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / ${n}`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${a}; ${i};`}).join("")}function ns(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let a=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,i=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${a}; ${i};`}).join("")}function jP(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function bT(r,t,e="index"){let o=r.map((s,a)=>a),n=jP(o,t);return n.map((s,a)=>{let i=`int ${r[a]} = ${e} / ${n[a]}`,c=a===n.length-1?`int ${r[a+1]} = ${e} - ${r[a]} * ${n[a]}`:`index -= ${r[a]} * ${n[a]}`;return`${i}; ${c};`}).join("")}function xi(r){let t=y.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function yi(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var Ql=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:CT}=v;function TT(r,t,e){let o=[];if(r.forEach(f=>{let d=y.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:g}=Jl(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>XP(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),a=t.texShape,i=Mt(),c=QP(i),u,l,p=eL(i);return t.isPacked?(u=YP(t.logicalShape,a,e.enableShapeUniforms),l=tL(i)):(u=ZP(t.logicalShape,a,e.enableShapeUniforms),l=JP(i)),e.packedInputs&&(p+=sL),[p,c,l,n,u,s,e.userCode].join(`
`)}function Ci(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return xL(r,t);case 1:return bL(r,t);case 2:return TL(r,t);case 3:return wL(r,t);case 4:return vL(r,t);case 5:return NL(r);case 6:return kL(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function ST(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return gL(r);case 1:return yL(r,t);case 2:return CL(r,t);case 3:return SL(r,t);default:return IL(r,t)}}function XP(r,t,e=!1,o){let n="";e?n+=ST(r,o):n+=Ci(r,o);let s=r.shapeInfo.logicalShape,a=t.logicalShape;return s.length<=a.length&&(e?n+=EL(r,t):n+=$L(r,t)),n}function YP(r,t,e){switch(r.length){case 0:return wT();case 1:return aL(r,t,e);case 2:return dL(r,t,e);case 3:return cL(r,t,e);default:return lL(r,t,e)}}function ZP(r,t,e){switch(r.length){case 0:return wT();case 1:return iL(r,t,e);case 2:return hL(r,t,e);case 3:return uL(r,t,e);case 4:return pL(r,t,e);case 5:return mL(r,t);case 6:return fL(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function QP(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function JP(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function tL(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function eL(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${rL}
    ${oL}
    ${nL}
  `}var rL=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,oL=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,nL=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,sL=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function wT(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function aL(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function iL(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function cL(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function uL(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${ns(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=xr(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function lL(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),a=s,i="",c="b, r, c";for(let u=2;u<r.length-1;u++)a*=r[r.length-u-1],i=`
      int b${u} = index / ${a};
      index -= b${u} * ${a};
    `+i,c=`b${u}, `+c;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${i}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${c});
    }
  `}function pL(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${ns(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=xr(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function mL(r,t){let e=xr(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function fL(r,t){let e=xr(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function dL(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(y.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function hL(r,t,e){return y.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function ss(r){return`offset${r}`}function gL(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=Mt();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function xL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=ss(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${a});
      return sampleTexture(${e}, uv);
    }
  `;let[i,c]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${i}, ${c}, ${a});
      return sampleTexture(${e}, uv);
    }
  `}function yL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=Mt();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let a=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${a[0]}, ${a[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function bL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Ti(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],a=n[1];if(a===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=ss(e);return a===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${i}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${i}) + 0.5) / ${a}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${i});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${a}, index + ${i});
      return sampleTexture(${e}, uv);
    }
  `}function CL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=s[0],i=s[1],c=Mt();if(s!=null&&y.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${c.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${i}.0, ${a}.0);

        return ${c.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${c.texture2D}(${o}, uv);
    }
  `;let u=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],l=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${l}, ${u[0]}, ${u[1]}, row, col);
      return ${c.texture2D}(${o}, uv);
    }
  `}function TL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&y.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:a,keptDims:i}=y.squeezeShape(e),c=a;if(c.length<e.length){let m=Si(r,c),f=["row","col"];return`
      ${Ci(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${wi(f,i)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Ti(r)}
      }
    `;let u=s[0],l=s[1],p=ss(o);return l===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${u}.0);
      return sampleTexture(${o}, uv);
    }
  `:u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${l}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${p};
    vec2 uv = uvFromFlat(${u}, ${l}, index);
    return sampleTexture(${o}, uv);
  }
`}function SL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,a=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],d=Si(r,m),g=["b","row","col"];return`
        ${ST(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${wi(g,f)});
        }
      `}let i=Mt();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `;let c=a[0],u=a[1],l=Math.ceil(e[2]/2),p=l*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${c}, ${u}, ${p}, ${l}, b, row, col);
      return ${i.texture2D}(${o}, uv);
    }
  `}function wL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],a=e[2],{newShape:i,keptDims:c}=y.squeezeShape(e),u=i;if(u.length<e.length){let g=Si(r,u),h=["row","col","depth"];return`
        ${Ci(g,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${wi(h,c)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${a}, 1)));
        ${Ti(r)}
      }
    `;let l=r.shapeInfo.texShape,p=l[0],m=l[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${a}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${m}.0, ${p}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===a&&f==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${p}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=ss(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${a} + depth + ${d};
        vec2 uv = uvFromFlat(${p}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function IL(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=Mt();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,a=s.length,i=r.shapeInfo.texShape,c=[Math.ceil(i[0]/2),Math.ceil(i[1]/2)],u=c[0],l=c[1],p=Math.ceil(s[a-1]/2),m=p*Math.ceil(s[a-2]/2),f="int b, int row, int col",d=`b * ${m} + (row / 2) * ${p} + (col / 2)`;for(let g=2;g<a-1;g++)f=`int b${g}, `+f,m*=s[a-g-1],d=`b${g} * ${m} + `+d;return`
    vec4 ${o}(${f}) {
      int index = ${d};
      int texR = index / ${l};
      int texC = index - texR * ${l};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${l}, ${u});
      return ${n.texture2D}(${e}, uv);
    }
  `}function vL(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],a=e[2]*s,i=e[1]*a,{newShape:c,keptDims:u}=y.squeezeShape(e);if(c.length<e.length){let b=Si(r,c),S=["row","col","depth","depth2"];return`
      ${Ci(b,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${wi(S,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${i}, ${a}, ${s}, 1)));
        ${Ti(r)}
      }
    `;let l=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1],d=`int stride2 = ${o}Shape[3];`,g=`int stride1 = ${o}Shape[2] * stride2;`,h=`int stride0 = ${o}Shape[1] * stride1;`;if(f===i&&l==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${g}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${a}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&l==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=ss(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${g}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function NL(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,a=t[2]*s,i=t[1]*a,{newShape:c,keptDims:u}=y.squeezeShape(t);if(c.length<t.length){let g=Si(r,c),h=["row","col","depth","depth2","depth3"];return`
      ${Ci(g)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${wi(h,u)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${i}, ${a}, ${s}, ${n})) +
          depth3;
        ${Ti(r)}
      }
    `;let l=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1];if(f===i&&l==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${a}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&l==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=ss(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${i} + col * ${a} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function kL(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=y.squeezeShape(t);if(n.length<t.length){let h=Si(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Ci(h)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${wi(x,s)});
      }
    `}let a=t[5],i=t[4]*a,c=t[3]*i,u=t[2]*c,l=t[1]*u;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${l}, ${u}, ${c}, ${i})) +
          dot(
            vec2(depth3, depth4),
            vec2(${a}, 1)));
        ${Ti(r)}
      }
    `;let p=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],d=m[1];if(d===l&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${u}, ${c}, ${i}, ${a})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===a&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let g=ss(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${l} + col * ${u} + depth * ${c} +
          depth2 * ${i} + depth3 * ${a} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Ti(r){let t=r.name,e=y.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function EL(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,a=t.logicalShape.length,i=CT(r.shapeInfo.logicalShape,t.logicalShape),c=mt(a),u=a-s,l,p=["x","y","z","w","u","v"];s===0?l="":a<2&&i.length>=1?l="coords = 0;":l=i.map(b=>`coords.${p[b+u]} = 0;`).join(`
`);let m="";a<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((b,S)=>`coords.${p[S+u]}`).join(", ");let f="return outputValue;",g=y.sizeFromShape(r.shapeInfo.logicalShape)===1,x=y.sizeFromShape(t.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)a===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(i.length){let b=s-2,S=s-1;i.indexOf(b)>-1&&i.indexOf(S)>-1?f="return vec4(outputValue.x);":i.indexOf(b)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":i.indexOf(S)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${c} coords = getOutputCoords();
      ${l}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function $L(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,a=r.shapeInfo.texShape,i=r.shapeInfo.logicalShape.length,c=t.logicalShape.length;if(!r.shapeInfo.isUniform&&i===c&&r.shapeInfo.flatOffset==null&&y.arraysEqual(a,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let u=mt(c),l=CT(r.shapeInfo.logicalShape,t.logicalShape),p=c-i,m,f=["x","y","z","w","u","v"];i===0?m="":c<2&&l.length>=1?m="coords = 0;":m=l.map(g=>`coords.${f[g+p]} = 0;`).join(`
`);let d="";return c<2&&i>0?d="coords":d=r.shapeInfo.logicalShape.map((g,h)=>`coords.${f[h+p]}`).join(", "),`
    float ${n}() {
      ${u} coords = getOutputCoords();
      ${m}
      return get${o}(${d});
    }
  `}function mt(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function Jl(r,t,e){let{newShape:o,keptDims:n}=y.squeezeShape(t),s=t.length,a=r&&s===3&&t[0]===1,i=a?t.slice(1):o,c=!r&&s>1&&!y.arraysEqual(t,e)&&o.length<s||a;return{useSqueezeShape:c,uniformShape:c?i:t,keptDims:n}}function Si(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function wi(r,t){return t.map(e=>r[e]).join(", ")}function vT(r,t,e,o){let n=e.map((l,p)=>{let m={logicalShape:l.shape,texShape:l.isUniform?null:l.texData.texShape,isUniform:l.isUniform,isPacked:l.isUniform?!1:l.texData.isPacked,flatOffset:null};return l.texData!=null&&l.texData.slice!=null&&l.texData.slice.flatOffset>0&&(m.flatOffset=l.texData.slice.flatOffset),{name:t.variableNames[p],shapeInfo:m}}),s=n.map(l=>l.shapeInfo),a={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},i=TT(n,a,t),c=eT(r.gl,i),u=r.createProgram(c);return _().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:c,source:i,webGLProgram:u,inShapeInfos:s,outShapeInfo:a,uniformLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,inShapesLocations:null,inTexShapesLocations:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:Object.assign({program:t,fragmentShader:c,source:i,webGLProgram:u,inShapeInfos:s,outShapeInfo:a},ch(r,t,u))}function ch(r,t,e){let o={},n={},s={},a=[],i,c,u,l=null,p=null;p=r.getUniformLocation(e,"NAN",!1),_().getNumber("WEBGL_VERSION")===1&&(l=r.getUniformLocation(e,"INFINITY",!1));let m=!1;for(let f=0;f<t.variableNames.length;f++){let d=t.variableNames[f];o[d]=r.getUniformLocation(e,d,m),o[`offset${d}`]=r.getUniformLocation(e,`offset${d}`,m),t.enableShapeUniforms&&(n[`${d}Shape`]=r.getUniformLocation(e,`${d}Shape`,m),s[`${d}TexShape`]=r.getUniformLocation(e,`${d}TexShape`,m))}return t.enableShapeUniforms&&(i=r.getUniformLocation(e,"outShape",m),u=r.getUniformLocation(e,"outShapeStrides",m),c=r.getUniformLocation(e,"outTexShape",m)),t.customUniforms&&t.customUniforms.forEach((f,d)=>{a[d]=r.getUniformLocation(e,f.name,m)}),{uniformLocations:o,customUniformLocations:a,infLoc:l,nanLoc:p,inShapesLocations:n,inTexShapesLocations:s,outShapeLocation:i,outShapeStridesLocation:u,outTexShapeLocation:c}}function IT(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],a=s.shape;if(!y.arraysEqual(n,a))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${a} must match`);if(e.isUniform&&s.isUniform)return;let i=e.texShape,c=s.isUniform?null:s.texData.texShape;if(!y.arraysEqual(i,c))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${i} and ${c} must match`)})}function NT(r,t,e,o,n){t.program.enableShapeUniforms||(IT(t.inShapeInfos,e),IT([t.outShapeInfo],[o]));let s=o.texData.texture,a=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,a[0],a[1]):r.setOutputMatrixTexture(s.texture,a[0],a[1]),r.setProgram(t.webGLProgram),_().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN),e.forEach((c,u)=>{let l=t.program.variableNames[u],p=t.uniformLocations[l],m=t.uniformLocations[`offset${l}`],f=t.inShapesLocations[`${l}Shape`],d=t.inTexShapesLocations[`${l}TexShape`];if(f){let{uniformShape:g}=Jl(t.program.packedInputs,c.shape,c.texData.texShape);switch(g.length){case 1:r.gl.uniform1iv(f,new Int32Array(g));break;case 2:r.gl.uniform2iv(f,new Int32Array(g));break;case 3:r.gl.uniform3iv(f,new Int32Array(g));break;case 4:r.gl.uniform4iv(f,new Int32Array(g));break;default:break}}if(d&&r.gl.uniform2i(d,c.texData.texShape[0],c.texData.texShape[1]),p!=null){if(c.isUniform){if(y.sizeFromShape(c.shape)<2)r.gl.uniform1f(p,c.uniformValues[0]);else{let g=c.uniformValues;g instanceof Float32Array||(g=new Float32Array(g)),r.gl.uniform1fv(p,g)}return}c.texData.slice!=null&&m!=null&&r.gl.uniform1i(m,c.texData.slice.flatOffset),r.setInputMatrixTexture(c.texData.texture.texture,p,u)}});let i=t.outShapeLocation;if(i)switch(o.shape.length){case 1:r.gl.uniform1iv(i,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(i,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(i,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(i,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let c=y.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(c));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(c));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(c));break;default:break}}t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n&&t.program.customUniforms.forEach((c,u)=>{let l=t.customUniformLocations[u],p=n[u];if(c.type==="float")r.gl.uniform1fv(l,p);else if(c.type==="vec2")r.gl.uniform2fv(l,p);else if(c.type==="vec3")r.gl.uniform3fv(l,p);else if(c.type==="vec4")r.gl.uniform4fv(l,p);else if(c.type==="int")r.gl.uniform1iv(l,p);else if(c.type==="ivec2")r.gl.uniform2iv(l,p);else if(c.type==="ivec3")r.gl.uniform3iv(l,p);else if(c.type==="ivec4")r.gl.uniform4iv(l,p);else throw Error(`uniform type ${c.type} is not supported yet.`)}),r.executeProgram()}function kT(r,t,e){let o="";t.concat(e).forEach(a=>{let i=a.texData!=null&&a.texData.slice!=null&&a.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!a.isUniform){let c=a.texData.texShape,{useSqueezeShape:u,uniformShape:l,keptDims:p}=Jl(r.packedInputs,a.shape,c),m="",f="",d="";if(l.length===1&&r.packedInputs){let N=[Math.ceil(c[0]/2),Math.ceil(c[1]/2)];m=`${N[0]>1}_${N[1]>1}`}else if(l.length===2&&!r.packedInputs)f=`${l[0]>1}_${l[1]>1}`;else if(l.length>2&&!r.packedInputs){let N=y.computeStrides(l);d=`${N[0]===c[1]}_${N[N.length-1]===c[1]}`}let g=a.shape.length,h=l.length===2&&y.arraysEqual(a.shape,c),x=y.sizeFromShape(a.shape)===1,b=v.getBroadcastDims(a.shape,e.shape),S=!r.packedInputs&&g===e.shape.length&&y.arraysEqual(c,e.texData.texShape),w=r.packedInputs||l.length>2?"":`${c[0]>1}_${c[1]>1}`;o+=`${g}_${S}_${u?p:""}_${l.length}_${x}_${b}_${h}_${m}_${f}_${d}_${w}_${i}`}else{let c=a.isUniform?"uniform":a.texData.texShape;o+=`${a.shape}_${c}_${i}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${_().getNumber("WEBGL_VERSION")}`,s}function $t(r){return _().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var tp=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=No.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Mt();this.outputShape=t,this.enableShapeUniforms=$t(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ns(["r","c","d"],t):xr(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var ep=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=No.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=Mt();this.outputShape=t,this.enableShapeUniforms=$t(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ns(["r","c","d"],t):xr(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var rp=class{constructor(t){this.variableNames=["A"],this.outTexUsage=fe.DOWNLOAD;let e=Mt();this.outputShape=t,this.userCode=`
      ${Ql}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var op=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=fe.DOWNLOAD;let e=Mt();this.outputShape=t,this.userCode=`
      ${Ql}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var np=class{constructor(t,e=!1){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Mt();this.outputShape=t,this.enableShapeUniforms=$t(this.outputShape.length);let n="result";e&&(n="floor(result * 255. + 0.5)"),this.userCode=`
      ${this.enableShapeUniforms?yi():xi(t)}

      void main() {
        ivec3 coords = getOutputCoords();

        int flatIndex = getFlatIndex(coords);
        int offset = imod(flatIndex, 4);

        flatIndex = idiv(flatIndex, 4, 1.);

        int r = flatIndex / texShape[1];
        int c = imod(flatIndex, texShape[1]);
        vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
        vec4 values = ${o.texture2D}(A, uv);

        float result;

        if(offset == 0) {
          result = values[0];
        } else if(offset == 1) {
          result = values[1];
        } else if(offset == 2) {
          result = values[2];
        } else {
          result = values[3];
        }

        ${o.output} = vec4(${n}, 0., 0., 0.);
      }
    `}};var sp=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Mt();this.outputShape=t,this.enableShapeUniforms=$t(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let a=0;a<=1;a++)for(let i=0;i<=1;i++){let c=a*2+i;n+=`
          localCoords = coords;
          if(localCoords[2] + ${i} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${i};
          if (localCoords[1] + ${a} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${a};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${c}] = values[0];
            } else if (offset == 1) {
              result[${c}] = values[1];
            } else if (offset == 2) {
              result[${c}] = values[2];
            } else {
              result[${c}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?yi():xi(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function ET(r){let t=Mt(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return tT(r,e)}function $T(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return nT(r,t)}function RT(r){let t=new Uint16Array([0,1,2,2,1,3]);return sT(r,t)}function Rc(r,t,e,o,n,s){iT(t,e);let a=aT(r),i=r.TEXTURE_2D;return ot(r,()=>r.bindTexture(i,a)),ot(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),ot(r,()=>r.texParameteri(i,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),ot(r,()=>r.texParameteri(i,r.TEXTURE_MIN_FILTER,r.NEAREST)),ot(r,()=>r.texParameteri(i,r.TEXTURE_MAG_FILTER,r.NEAREST)),_().getNumber("WEBGL_VERSION")===1?ot(r,()=>r.texImage2D(i,0,o,t,e,0,n,s,null)):ot(r,()=>r.texStorage2D(i,1,o,t,e)),ot(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:a,texShape:[e,t]}}function uh(r){return r.internalFormatFloat}function FT(r,t,e,o){let[n,s]=rs(t,e);return Rc(r,n,s,uh(o),o.textureFormatFloat,r.FLOAT)}function lh(r){return r.internalFormatHalfFloat}function AT(r,t,e,o){let[n,s]=rs(t,e);return Rc(r,n,s,lh(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function ph(r){return r.downloadTextureFormat}function _T(r,t,e,o){let[n,s]=rs(t,e);return Rc(r,n,s,ph(o),r.RGBA,r.UNSIGNED_BYTE)}function mh(r){return r.internalFormatPackedFloat}function DT(r,t,e,o){let[n,s]=Ar(t,e);return Rc(r,n,s,mh(o),r.RGBA,r.FLOAT)}function fh(r){return r.internalFormatPackedHalfFloat}function OT(r,t,e,o){let[n,s]=Ar(t,e);return Rc(r,n,s,fh(o),r.RGBA,o.textureTypeHalfFloat)}function PT(r,t,e){return ot(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),sh(r,t,"clipSpacePos",e,3,20,0)&&sh(r,t,"uv",e,2,20,12)}function LT(r,t,e,o,n,s){ot(r,()=>r.bindTexture(r.TEXTURE_2D,t));let a,i,c;n instanceof Uint8Array?(a=new Uint8Array(e*o*4),i=r.UNSIGNED_BYTE,c=r.RGBA):(a=new Float32Array(e*o*4),i=r.FLOAT,c=s.internalFormatPackedFloat),a.set(n),_().getNumber("WEBGL_VERSION")===2?ot(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,i,a)):ot(r,()=>r.texImage2D(r.TEXTURE_2D,0,c,e,o,0,r.RGBA,i,a)),ot(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function BT(r,t,e){ot(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?_().getNumber("WEBGL_VERSION")===2?ot(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):ot(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):_().getNumber("WEBGL_VERSION")===2?ot(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):ot(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),ot(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function MT(r,t,e,o){let n=r.createBuffer();ot(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let i=4*4*t*e;return ot(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,i,r.STREAM_READ)),ot(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),ot(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function VT(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function UT(r,t,e,o){let[n,s]=rs(t,e),a=4,i=new Uint8Array(ZC(t*e,a));return ot(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,i)),new Float32Array(i.buffer)}function zT(r,t,e,o,n,s,a,i){let c=r,u=new Float32Array(QC(s,a));return c.bindBuffer(c.PIXEL_PACK_BUFFER,t),c.getBufferSubData(c.PIXEL_PACK_BUFFER,0,u),c.bindBuffer(c.PIXEL_PACK_BUFFER,null),u}function WT(r,t,e){let o=new Float32Array(t*e*4);return ot(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var Ii=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.vertexAttrsAreBound=!1,this.itemsToPoll=[];let e=_().getNumber("WEBGL_VERSION");t!=null?(this.gl=t,YC(e,t)):this.gl=Pe(e);let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),_().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",a="OES_texture_half_float";if(this.textureFloatExtension=Ec(this.gl,s),Ge(this.gl,a))this.textureHalfFloatExtension=Ec(this.gl,a);else if(_().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Ge(this.gl,n))this.colorBufferHalfFloatExtension=Ec(this.gl,n);else if(_().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Ge(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Ge(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=$T(this.gl),this.indexBuffer=RT(this.gl),this.framebuffer=cT(this.gl),this.textureConfig=kc(this.gl,this.textureHalfFloatExtension)}get debug(){return _().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;ot(t,()=>t.finish()),ot(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),ot(t,()=>t.deleteFramebuffer(this.framebuffer)),ot(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),ot(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),ot(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),FT(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),AT(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),_T(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),BT(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),LT(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),OT(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),DT(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(ah(this.gl,this.framebuffer),this.outputTexture=null),ot(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>UT(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,a){return zT(this.gl,t,e,o,n,s,a,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return VT(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=MT(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(_().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let a=n.clientWaitSync(s,0,0);return a===n.ALREADY_SIGNALED||a===n.CONDITION_SATISFIED},e=s}else _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>WT(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=ET(e));let o=rT(e);return ot(e,()=>e.attachShader(o,this.vertexShader)),ot(e,()=>e.attachShader(o,t)),oT(e,o),this.debug&&jl(e,o),this.vertexAttrsAreBound||(this.setProgram(o),this.vertexAttrsAreBound=PT(e,this.program,this.vertexBuffer)),o}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&ot(this.gl,()=>this.gl.deleteProgram(t))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&jl(this.gl,this.program),ot(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?uT(this.gl,t,e):lT(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),ot(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),pT(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=Ar(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&jl(this.gl,this.program),$c(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;this.debug&&this.debugValidate(),ot(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),ot(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Ec(this.gl,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await y.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=_L(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in _().platform&&(o=_().platform.setTimeoutCustom.bind(_().platform)),y.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),Xl(this.gl,t,this.framebuffer),this.debug&&$c(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(Xl(this.gl,this.outputTexture,this.framebuffer),this.debug&&$c(this.gl)):ah(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;Xl(n,t,this.framebuffer),this.debug&&$c(n),this.outputTexture=t,ot(n,()=>n.viewport(0,0,e,o)),ot(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),ot(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function _L(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var Uh={};Ft(Uh,{addImpl:()=>gh,bincountImpl:()=>ki,bincountReduceImpl:()=>ap,castImpl:()=>hh,ceilImpl:()=>xh,concatImpl:()=>ip,equalImpl:()=>yh,expImpl:()=>Ch,expm1Impl:()=>Sh,floorImpl:()=>wh,gatherNdImpl:()=>cp,gatherV2Impl:()=>up,greaterEqualImpl:()=>vh,greaterImpl:()=>Ih,lessEqualImpl:()=>kh,lessImpl:()=>Nh,linSpaceImpl:()=>lp,logImpl:()=>Eh,maxImpl:()=>pp,maximumImpl:()=>$h,minimumImpl:()=>Rh,multiplyImpl:()=>Fc,negImpl:()=>Fh,notEqualImpl:()=>Ah,prodImpl:()=>_h,raggedGatherImpl:()=>mp,raggedTensorToTensorImpl:()=>fp,rangeImpl:()=>dp,rsqrtImpl:()=>Oh,scatterImpl:()=>Xr,sigmoidImpl:()=>xS,simpleAbsImpl:()=>dh,sliceImpl:()=>Lh,sparseFillEmptyRowsImpl:()=>hp,sparseReshapeImpl:()=>gp,sparseSegmentReductionImpl:()=>$i,sqrtImpl:()=>CS,squaredDifferenceImpl:()=>Bh,stridedSliceImpl:()=>xp,stringNGramsImpl:()=>yp,stringSplitImpl:()=>bp,stringToHashBucketFastImpl:()=>Cp,subImpl:()=>Vh,tileImpl:()=>Tp,topKImpl:()=>Sp,transposeImpl:()=>Ei,uniqueImpl:()=>wp});function z(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function dh(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var DL=r=>{let{x:t}=r.inputs,e=r.backend;z(t,"abs");let o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=dh(n),e.makeOutput(o,t.shape,t.dtype)},GT={kernelName:"Abs",backendName:"cpu",kernelFunc:DL};function xt(r){return(t,e,o,n,s)=>{let a=v.assertAndGetBroadcastShape(t,e),i=a.length,c=y.computeStrides(a),u=y.sizeFromShape(a),l=y.getTypedArrayFromDType(s,u),p=t.length,m=e.length,f=y.computeStrides(t),d=y.computeStrides(e),g=v.getBroadcastDims(t,a),h=v.getBroadcastDims(e,a);if(g.length+h.length===0)for(let x=0;x<l.length;++x)l[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<l.length;++x){let b=y.indexToLoc(x,i,c),S=b.slice(-p);g.forEach(R=>S[R]=0);let w=y.locToIndex(S,p,f),N=b.slice(-m);h.forEach(R=>N[R]=0);let $=y.locToIndex(N,m,d);l[x]=r(o[w],n[$])}return[l,a]}}function oe(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=e.makeTensorInfo(o.shape,"complex64"),c=e.data.get(i.dataId);return c.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",a)},i}var HT={kernelName:Rs,backendName:"cpu",kernelFunc:oe};function vi(r,t,e="float32"){if(e==="complex64"){let n=vi(r,t,"float32"),s=vi(r,t,"float32");return oe({inputs:{real:n,imag:s},backend:r})}let o=y.makeZerosTypedArray(y.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function de(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var qT={kernelName:io,backendName:"cpu",kernelFunc:de};function er(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var KT={kernelName:wa,backendName:"cpu",kernelFunc:er};function hh(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=y.toTypedArray([0],e),[s,a]=xt((i,c)=>i!==c?1:0)(t,[],r,n,"bool");return[a,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function rr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return de({inputs:{x:n},backend:e});let l=vi(e,n.shape,n.dtype),p=rr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=oe({inputs:{real:p,imag:l},backend:e});return e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(p),m}if(n.dtype==="complex64"){let l=er({inputs:{input:n},backend:e}),p=rr({inputs:{x:l},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(l),p}if(!y.hasEncodingLoss(n.dtype,s)){let l=de({inputs:{x:n},backend:e});return{dataId:l.dataId,shape:l.shape,dtype:s}}let a=e.data.get(n.dataId).values,[i,c,u]=hh(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,c,u)}var jT={kernelName:ao,backendName:"cpu",kernelFunc:rr};function Ct(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a,b:i}=n,c=s;z([a,i],r);let u=c.data.get(a.dataId).values,l=c.data.get(i.dataId).values,p=a.dtype==="string"?v.fromUint8ToStringArray(u):u,m=a.dtype==="string"?v.fromUint8ToStringArray(l):l,f=o||a.dtype,[d,g]=t(a.shape,i.shape,p,m,f);return c.makeTensorInfo(g,f,d)}:({inputs:n,backend:s})=>{let{a,b:i}=n,c=s;if(a.dtype==="complex64"||i.dtype==="complex64"){let u=rr({inputs:{x:a},backend:c,attrs:{dtype:"complex64"}}),l=c.data.get(u.dataId),p=l.complexTensorInfos.real,m=l.complexTensorInfos.imag,f=c.data.get(p.dataId).values,d=c.data.get(m.dataId).values,g=rr({inputs:{x:i},backend:c,attrs:{dtype:"complex64"}}),h=c.data.get(g.dataId),x=h.complexTensorInfos.real,b=h.complexTensorInfos.imag,S=c.data.get(x.dataId).values,w=c.data.get(b.dataId).values,[N,$,R]=e(a.shape,i.shape,f,d,S,w),F=c.makeTensorInfo(R,"float32",N),A=c.makeTensorInfo(R,"float32",$),D=oe({inputs:{real:F,imag:A},backend:c});return c.disposeIntermediateTensorInfo(u),c.disposeIntermediateTensorInfo(g),c.disposeIntermediateTensorInfo(F),c.disposeIntermediateTensorInfo(A),D}else{let u=c.data.get(a.dataId).values,l=c.data.get(i.dataId).values,p=o||a.dtype,[m,f]=t(a.shape,i.shape,u,l,p);return c.makeTensorInfo(f,p,m)}}}function Ni(r){return(t,e,o,n,s,a)=>{let i=v.assertAndGetBroadcastShape(t,e),c=y.sizeFromShape(i),u=i.length,l=y.computeStrides(i),p=y.getTypedArrayFromDType("float32",c),m=y.getTypedArrayFromDType("float32",c),f=v.getBroadcastDims(t,i),d=v.getBroadcastDims(e,i),g=v.mergeRealAndImagArrays(o,n),h=v.mergeRealAndImagArrays(s,a),x=t.length,b=y.computeStrides(t),S=e.length,w=y.computeStrides(e);if(f.length+d.length===0)for(let N=0;N<p.length;N++){let $=N%g.length,R=N%h.length,F=r(g[$*2],g[$*2+1],h[R*2],h[R*2+1]);p[N]=F.real,m[N]=F.imag}else for(let N=0;N<p.length;N++){let $=y.indexToLoc(N,u,l),R=$.slice(-x);f.forEach(L=>R[L]=0);let F=y.locToIndex(R,x,b),A=$.slice(-S);d.forEach(L=>A[L]=0);let D=y.locToIndex(A,S,w),O=r(g[F*2],g[F*2+1],h[D*2],h[D*2+1]);p[N]=O.real,m[N]=O.imag}return[p,m,i]}}var gh=xt(((r,t)=>r+t)),OL=Ni(((r,t,e,o)=>({real:r+e,imag:t+o}))),Dr=Ct("Add",gh,OL),XT={kernelName:"Add",backendName:"cpu",kernelFunc:Dr};function ki(r,t,e,o,n){let s=y.sizeFromShape(o),a=y.makeZerosTypedArray(n,e);for(let i=0;i<r.length;i++){let c=r[i];if(c<0)throw new Error("Input x must be non-negative!");c>=n||(s>0?a[c]+=t[i]:a[c]+=1)}return a}function ap(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],a=tt([n,e],t.dtype);for(let i=0;i<n;i++)for(let c=0;c<s;c++){let u=r.get(i,c);if(u<0)throw new Error("Input x must be non-negative!");u>=e||(o?a.set(1,i,u):t.size>0?a.set(a.get(i,u)+t.get(i,c),i,u):a.set(a.get(i,u)+1,i,u))}return a}function Ie(r){return(t,e,o)=>{let n=y.getTypedArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function it(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(z(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,c=i.data.get(a.dataId).values,u=y.sizeFromShape(a.shape),l=e||a.dtype,p=y.getArrayFromDType(l,u);for(let m=0;m<u;++m)p[m]=t(c[m],n);return i.makeTensorInfo(a.shape,l,p)}}function or(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:a}=o;if(z(a,r),a.dtype==="string"||e==="string")throw new Error("unaryKernelFunc does not support string input/output");let i=s,c=i.data.get(a.dataId).values,u=e||a.dtype,l=t(c,u,n);return i.makeTensorInfo(a.shape,u,l)}}var xh=Ie(r=>Math.ceil(r)),PL=or(Ho,xh),YT={kernelName:Ho,backendName:"cpu",kernelFunc:PL};function ip(r,t,e,o){let n=y.getArrayFromDType(e,y.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(a=>{let i=y.sizeFromShape(a.shape);n.set(a.vals,s),s+=i})}else{let s=0;r.forEach(a=>{let i=e==="string"?v.fromUint8ToStringArray(a.vals):a.vals,c=0;for(let u=0;u<a.shape[0];++u){let l=u*t[1]+s;for(let p=0;p<a.shape[1];++p)n[l+p]=i[c++]}s+=a.shape[1]})}return n}var yh=xt((r,t)=>r===t?1:0),bh=Ct(Xo,yh,null,"bool"),ZT={kernelName:Xo,backendName:"cpu",kernelFunc:bh};var Ch=Ie(r=>Math.exp(r)),Th=or("Exp",Ch,"float32"),QT={kernelName:"Exp",backendName:"cpu",kernelFunc:Th};var Sh=Ie(r=>Math.expm1(r)),LL=or(Yo,Sh),JT={kernelName:Yo,backendName:"cpu",kernelFunc:LL};var wh=Ie(r=>Math.floor(r)),BL=or(Zo,wh),tS={kernelName:Zo,backendName:"cpu",kernelFunc:BL};function cp(r,t,e,o,n,s,a,i,c){let u=tt([o,s],e);for(let l=0;l<o;l++){let p=[],m=0;for(let f=0;f<n;f++){let d=r[l*n+f];m+=d*a[f],p.push(d)}if(m<0||m>=c/s)throw new Error(`Invalid indices: ${p} does not index into ${i}`);for(let f=0;f<s;f++)u.values[l*s+f]=t.get(...t.indexToLoc(m*s+f))}return u}function up(r,t,e){let o=tt(e,r.dtype);for(let n=0;n<o.size;++n){let a=o.indexToLoc(n).slice(),i=a[0],c=a[2],u=t.locToIndex([i,c]);a[2]=t.values[u];let l=r.locToIndex(a);0<=l&&l<r.values.length&&(o.values[n]=r.values[l])}return o}var Ih=xt((r,t)=>r>t?1:0),ML=Ct(Jo,Ih,null,"bool"),eS={kernelName:Jo,backendName:"cpu",kernelFunc:ML};var vh=xt((r,t)=>r>=t?1:0),VL=Ct(tn,vh,null,"bool"),rS={kernelName:tn,backendName:"cpu",kernelFunc:VL};var Nh=xt((r,t)=>r<t?1:0),UL=Ct(nn,Nh,null,"bool"),oS={kernelName:nn,backendName:"cpu",kernelFunc:UL};var kh=xt((r,t)=>r<=t?1:0),zL=Ct(sn,kh,null,"bool"),nS={kernelName:sn,backendName:"cpu",kernelFunc:zL};function lp(r,t,e){let o=(t-r)/(e-1),n=y.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var Eh=Ie(r=>Math.log(r)),WL=or("Log",Eh),sS={kernelName:"Log",backendName:"cpu",kernelFunc:WL};function pp(r,t,e,o){let n=y.getTypedArrayFromDType(o,y.sizeFromShape(e));for(let s=0;s<n.length;++s){let a=s*t,i=r[a];for(let c=0;c<t;++c){let u=r[a+c];(Number.isNaN(u)||u>i)&&(i=u)}n[s]=i}return n}var $h=xt(((r,t)=>Math.max(r,t))),GL=Ct(pn,$h),aS={kernelName:pn,backendName:"cpu",kernelFunc:GL};var Rh=xt(((r,t)=>Math.min(r,t))),HL=Ct(mn,Rh),iS={kernelName:mn,backendName:"cpu",kernelFunc:HL};var Fc=xt(((r,t)=>r*t)),qL=Ni(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),as=Ct(fn,Fc,qL),cS={kernelName:fn,backendName:"cpu",kernelFunc:as};function Fh(r,t,e){let o=y.createScalarValue(-1,e);return Fc([],t,o,r,e)}function KL(r){let{inputs:t,backend:e}=r,{x:o}=t;z(o,"neg");let n=e.data.get(o.dataId).values,[s,a]=Fh(n,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,s)}var uS={kernelName:"Neg",backendName:"cpu",kernelFunc:KL};var Ah=xt(((r,t)=>r!==t?1:0)),jL=Ct(dn,Ah,null,"bool"),lS={kernelName:dn,backendName:"cpu",kernelFunc:jL};function Ei(r,t,e,o,n){let s=t.length,a=y.sizeFromShape(t),i=y.computeStrides(t),c=y.computeStrides(n),u=y.getTypedArrayFromDType(e,y.sizeFromShape(n));for(let l=0;l<a;++l){let p=y.indexToLoc(l,s,i),m=new Array(p.length);for(let d=0;d<m.length;d++)m[d]=p[o[d]];let f=y.locToIndex(m,s,c);u[f]=r[l]}return u}function Vt(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;z(n,"transpose");let a=n.shape.length,i=new Array(a);for(let p=0;p<i.length;p++)i[p]=n.shape[s[p]];let c=o.data.get(n.dataId).values,u=Ei(c,n.shape,n.dtype,s,i);return{dataId:o.write(u,i,n.dtype),shape:i,dtype:n.dtype}}var pS={kernelName:uo,backendName:"cpu",kernelFunc:Vt};function _h(r,t,e,o){let[n,s]=v.computeOutAndReduceShapes(r,o),a=Qt(t,"int32"),i=y.makeZerosTypedArray(y.sizeFromShape(n),a),c=y.sizeFromShape(s);for(let u=0;u<i.length;++u){let l=u*c,p=1;for(let m=0;m<c;++m)p*=e[l+m];i[u]=p}return{outVals:i,outShape:n,outDtype:a}}function XL(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"prod");let i=n.shape.length,c=y.parseAxisParam(s,n.shape),u=v.getAxesPermutation(c,i),l=c,p=n,m=[];u!=null&&(p=Vt({inputs:{x:n},backend:e,attrs:{perm:u}}),m.push(p),l=v.getInnerMostAxes(l.length,i));let f=e.data.get(p.dataId).values,{outVals:d,outShape:g,outDtype:h}=_h(p.shape,p.dtype,f,l),x=g;return a&&(x=v.expandShapeToKeepDim(g,c)),m.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.makeTensorInfo(x,h,d)}var mS={kernelName:ba,backendName:"cpu",kernelFunc:XL};function YL(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=y.indexToLoc(n,t.length,y.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function ZL(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function QL(r,t,e,o){let n=[],s=0,a=t.length-1+e.length,i=new Array(a).fill(null).map(()=>[0]);ZL(e,o);let c=1;for(let u=0;u<t.length-1;++u){c*=t[u];let l=t[u+1];for(let p=1;p<c+1;++p)i[u].push(p*l)}for(let u=0;u<r.length;++u){let l=r[u],p=r[u]+1;for(let m=0;m<e.length;++m){let f=e[m],d=m+t.length-1;if(d>=0){let g=i[d],h=g[g.length-1]-f[l];for(let x=l;x<p;++x)i[d].push(f[x+1]+h)}l=f[l],p=f[p]}p!==l&&(n.push([l,p]),s+=p-l)}return{outSplits:i,valueSlices:n,numValues:s}}function JL(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=y.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,a)=>n[a]=s)}return t}function fS(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function t3(r,t,e,o,n,s){let a=fS(t,2)[1],i=fS(s,2)[1],c=0;for(let u of e)for(let l=u[0];l<u[1];++l){for(let p=0;p<o;++p)n[c*i+p]=r[l*a+p];++c}}function e3(r,t,e,o,n){let s=t.slice();s[0]=n;let a=y.getArrayFromDType(e,y.sizeFromShape(s)),i=r.length,c=i===0?0:i/t[0];return t3(r,t,o,c,a,s),[a,s]}function mp(r,t,e,o,n,s,a,i){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let c=t[0][0]-1;if(YL(s,a,c),o.length===0)throw new Error("params.rank must be nonzero");let u=o[0],{outSplits:l,valueSlices:p,numValues:m}=QL(s,a,r,u),f=JL(l),d=e3(e,o,n,p,m);return[f,d[0],d[1]]}var nr=v.RowPartitionType,Dh=class r{constructor(t,e,o,n,s,a,i,c,u,l){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=a,this.defaultValueShape=i,this.rowPartitionValues=c,this.rowPartitionValuesShapes=u,this.rowPartitionTypes=v.getRowPartitionTypesHelper(l),this.raggedRank=v.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===nr.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===nr.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case nr.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case nr.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${nr[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let a=1;a<e;++a){let i=t[a];i!==n&&(n=i,s=Math.max(a-o,s),o=a)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return hS(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;v.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),a=v.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);a[0]<0&&(a[0]=t);for(let i=1;i<=this.raggedRank;++i)a[i]<0&&(a[i]=this.getMaxWidth(i));return a}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],a=0;for(let i=0;i<n;++i,a+=e)s.push(a);for(let i=n;i<t;++i)s.push(-1);return y.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,a=[];for(let i=0;i<s-1;++i){let c=t[i+1]-t[i],u=Math.min(n,c),l=e[i];l===-1&&(u=0);for(let p=0;p<u;++p)a.push(l),l+=o;for(let p=0;p<c-u;++p)a.push(-1)}if(s>0&&a.length!==t[s-1])throw new Error("Invalid row split size.");return a}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,a=[];if(s===0)return[];let i=0,c=t[0];if(c>=e.length)throw new Error(`Got currentValueRowId=${c}, which is not less than ${e.length}`);let u=e[c];a.push(u);for(let l=1;l<s;++l){let p=t[l];if(p===c)u>=0&&(++i,i<n?u+=o:u=-1);else{if(i=0,c=p,p>=e.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${e.length}`);u=e[p]}a.push(u)}if(a.length!==t.length)throw new Error("Invalid row ids.");return a}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),a=this.getRowPartitionTypeByDimension(t);switch(a){case nr.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case nr.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${nr[a]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case nr.FIRST_DIM_SIZE:return t[0];case nr.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case nr.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${nr[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let c=n.length-2;c>=0;--c)n[c]=n[c+1]*o[c+1];let s=hS(o,!1),a=y.getArrayFromDType(this.valuesDType,y.sizeFromShape(s));if(n[0]*o[0]>0){let c=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let u=1;u<=this.raggedRank;++u)c=this.calculateOutputIndex(u-1,c,n[u],o[u]);this.setOutput(this.raggedRank,c,a,s)}return[s,a]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,a=o,i=n.slice();i=i.slice(t+1);let c=y.sizeFromShape(i),u=e.length,l=this.defaultValue;if(l.length!==c&&l.length!==1){let d=this.defaultValueShape;Xt(()=>{let g=P(l,d);l=xo(g,i).dataSync()})}let p=0,m=0,f=0;for(let d=0;d<=u;++d){let g=d<u?e[d]:-1;if(g===f){++f;continue}if(m<f){let h=s.subarray(p*c),x=a.subarray(m*c),b=(f-m)*c;dS(x,h,b)}if(d>=u){let h=o.length;g=Math.floor(h/c)}if(g>f)if(this.defaultValue.length===1)a.subarray(f*c,g*c).fill(this.defaultValue[0]),f=g;else for(;g>f;){let h=a.slice(f*c);dS(h,l,c),++f}g<0?(p=d+1,m=f):(p=d,m=f,f=m+1)}}};function dS(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function hS(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function fp(r,t,e,o,n,s,a,i,c,u){return new Dh(r,t,e,o,n,s,a,i,c,u).compute()}function dp(r,t,e,o){let n=r===t,s=r<t&&e<0,a=t<r&&e>1;if(n||s||a)return y.makeZerosTypedArray(0,o);let i=Math.abs(Math.ceil((t-r)/e)),c=y.makeZerosTypedArray(i,o);t<r&&e===1&&(e=-1),c[0]=r;for(let u=1;u<c.length;u++)c[u]=c[u-1]+e;return c}var Oh=Ie(r=>1/Math.sqrt(r)),r3=or(bn,Oh),gS={kernelName:bn,backendName:"cpu",kernelFunc:r3};function Xr(r,t,e,o,n,s,a,i,c,u){let l=[o/n,n],p=r.values,m=t.values;if(o===0)return tt(e,t.dtype);let f=tt(l,t.dtype);typeof c=="string"||typeof c=="number"?f.values.fill(c):typeof c=="boolean"&&f.values.fill(+c);for(let d=0;d<s;d++){let g=[],h=0;for(let x=0;x<a;x++){let b=p[d*a+x];g.push(b),h+=b*i[x]}if(h<0||h>=o/n)throw new Error(`Invalid indices: ${g} does not index into ${e}`);for(let x=0;x<n;x++)u?f.values[h*n+x]+=m[d*n+x]:f.values[h*n+x]=t.rank===0?m[0]:m[d*n+x]}return f}var xS=Ie(r=>1/(1+Math.exp(-r))),Ph=it(wn,r=>1/(1+Math.exp(-r))),yS={kernelName:wn,backendName:"cpu",kernelFunc:Ph};function Lh(r,t,e,o,n){let s=se.isSliceContinous(o,t,e),a=y.sizeFromShape(e),i=y.computeStrides(o);if(s){let p=se.computeFlatOffset(t,i);return n==="string"?r.slice(p,p+a):r.subarray(p,p+a)}let c=n==="string"?v.fromUint8ToStringArray(r):r,u=tt(o,n,c),l=tt(e,n);for(let p=0;p<l.size;++p){let m=l.indexToLoc(p),f=m.map((d,g)=>d+t[g]);l.set(u.get(...f),...m)}return n==="string"?v.fromStringArrayToUint8(l.values):l.values}function sr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o;z(n,"slice");let[i,c]=se.parseSliceParams(n,s,a);se.assertParamsValid(n,i,c);let u=e.data.get(n.dataId).values,l=Lh(u,i,c,n.shape,n.dtype);return e.makeTensorInfo(c,n.dtype,l)}var bS={kernelName:Fa,backendName:"cpu",kernelFunc:sr};function hp(r,t,e,o,n,s,a){let i=t[0],c=s[0],u=new Array(c),l=new Array(i),p=t[1];if(c===0){if(i!==0)throw new Error(v.getSparseFillEmptyRowsIndicesDenseShapeMismatch(i));let h=y.getArrayFromDType(e,0),x=y.getArrayFromDType(n,0);return[h,[0,p],x,u,l]}let m=!0,f=0,d=new Array(c).fill(0);for(let h=0;h<i;++h){let x=r[h*p];if(x<0)throw new Error(v.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,x));if(x>=c)throw new Error(v.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,x,c));++d[x],m=m&&x>=f,f=x}let g=!0;for(let h=0;h<c;++h){let x=d[h]===0;u[h]=x,g=g&&!x,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(g&&m){let h=r,x=o;for(let b=0;b<i;++b)l[b]=b;return[h,[i,p],x,u,l]}else{let h=d[c-1],x=y.getArrayFromDType(e,h*p),b=y.getArrayFromDType(n,h),S=new Array(c).fill(0);for(let w=0;w<i;++w){let N=r[w*p],$=S[N],R=(N===0?0:d[N-1])+$;S[N]++;for(let F=0;F<p;++F)x[R*p+F]=r[w*p+F];b[R]=o[w],l[w]=R}for(let w=0;w<c;++w)if(S[w]===0){let $=w===0?0:d[w-1];x[$*p+0]=w;for(let R=1;R<p;++R)x[$*p+R]=0;b[$]=a}return[x,[h,p],b,u,l]}}function gp(r,t,e,o,n){let s=y.sizeFromShape(o),a=t[0],i=n.length,c=[],u=1,l=-1;for(let h=0;h<i;++h){let x=n[h];if(x===-1){if(l!==-1)throw new Error(v.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(l,h));l=h,c.push(1)}else{if(x<0)throw new Error(v.getSparseReshapeNegativeOutputDimErrorMessage(h,x));u*=x,c.push(x)}}if(l!==-1){if(u<=0)throw new Error(v.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/u);if(u*h!==s)throw new Error(v.getSparseReshapeInputOutputMultipleErrorMessage(o,c));c[l]=h}if(y.sizeFromShape(c)!==s)throw new Error(v.getSparseReshapeInputOutputMismatchErrorMessage(o,c));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let h=m-2;h>=0;--h)f[h]=f[h+1]*o[h+1]}let d=[];if(i>0){d[i-1]=1;for(let h=i-2;h>=0;--h)d[h]=d[h+1]*c[h+1]}let g=y.getArrayFromDType(e,a*i);for(let h=0;h<a;++h){let x=0;for(let b=0;b<m;++b)x+=r[h*m+b]*f[b];for(let b=0;b<i;++b)g[h*i+b]=Math.trunc(x/d[b]),x%=d[b]}return[g,[a,i],c]}function $i(r,t,e,o,n,s=!1,a=0){let i=o.length,c=[t[0],r.length/t[0]],u=c[1],p=i>0?n[i-1]+1:0;if(p<0)throw new Error(v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=p;let f=m.reduce((S,w)=>S*w,1),d=y.getArrayFromDType(e,f);if(i===0)return p>0&&d.fill(a),[d,m];if(p<=0)throw new Error(v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,h=1,x=0,b=n[g];for(;;){let S=0;if(h<i){if(S=n[h],b===S){++h;continue}if(b>=S)throw new Error(v.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(b<0||b>=p)throw new Error(v.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(b,p));b>x&&d.fill(a,x*u,b*u);for(let w=g;w<h;++w){let N=o[w];if(N<0||N>=c[0])throw new Error(v.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(w,o[w],c[0]));for(let $=0;$<u;$++)d[b*u+$]+=r[N*u+$]}if(s)for(let w=0;w<u;w++)d[b*u+w]/=h-g;if(g=h,++h,x=b+1,b=S,h>i)break}return x<p&&d.fill(a,x*u,p*u),[d,m]}var CS=Ie(r=>Math.sqrt(r)),o3=it(vn,r=>Math.sqrt(r)),TS={kernelName:vn,backendName:"cpu",kernelFunc:o3};var Bh=xt(((r,t)=>{let e=r-t;return e*e})),n3=Ct(Nn,Bh),SS={kernelName:Nn,backendName:"cpu",kernelFunc:n3};function xp(r,t,e,o){let n=tt(r,t.dtype);for(let s=0;s<n.size;s++){let a=n.indexToLoc(s),i=new Array(a.length);for(let c=0;c<i.length;c++)i[c]=a[c]*e[c]+o[c];n.set(t.get(...i),...a)}return n}var Mh=class{constructor(t,e,o,n,s,a){this.separator=y.encodeString(t),this.nGramWidths=e,this.leftPad=y.encodeString(o),this.rightPad=y.encodeString(n),this.padWidth=s,this.preserveShort=a}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,a){for(let i=0;i<s;++i){let c=this.getPadWidth(a),u=Math.max(0,c-i),l=Math.max(0,c-(s-(i+1))),p=a-(u+l),m=e+(u>0?0:i-c),f=0;f+=u*this.leftPad.length;for(let b=0;b<p;++b)f+=t[m+b].length;f+=l*this.rightPad.length;let d=u+l+p-1;f+=d*this.separator.length,o[n+i]=new Uint8Array(f);let g=o[n+i],h=0,x=b=>b.forEach(S=>g[h++]=S);for(let b=0;b<u;++b)x(this.leftPad),x(this.separator);for(let b=0;b<p-1;++b)x(t[m+b]),x(this.separator);if(p>0){x(t[m+p-1]);for(let b=0;b<l;++b)x(this.separator),x(this.rightPad)}else{for(let b=0;b<l-1;++b)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let c=e[0];if(c!==0)throw new Error(`First split value must be 0, got ${c}`);for(let u=1;u<n;++u){let l=e[u]>=c;if(l=l&&e[u]<=o,!l)throw new Error(`Invalid split value ${e[u]}, must be in [${c}, ${o}]`);c=e[u]}if(c!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${c}`)}let s=n-1,a=y.getArrayFromDType("int32",n);if(o===0||n===0){let c=new Array(o);for(let u=0;u<=s;++u)a[u]=0;return[c,a]}a[0]=0;for(let c=1;c<=s;++c){let u=e[c]-e[c-1],l=0;this.nGramWidths.forEach(p=>{l+=this.getNumNGrams(u,p)}),this.preserveShort&&u>0&&l===0&&(l=1),a[c]=a[c-1]+l}let i=new Array(a[s]);for(let c=0;c<s;++c){let u=e[c],l=a[c];if(this.nGramWidths.forEach(p=>{let m=e[c+1]-e[c],f=this.getNumNGrams(m,p);this.createNGrams(t,u,i,l,f,p),l+=f}),this.preserveShort&&l===a[c]){let p=e[c+1]-e[c];if(p===0)continue;let m=p+2*this.padWidth;this.createNGrams(t,u,i,l,1,m)}}return[i,a]}};function yp(r,t,e,o,n,s,a,i){return new Mh(e,o,n,s,a,i).compute(r,t)}function s3(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],a=r.indexOf(s);for(;a!==-1;){let i=r.subarray(0,a);(!e||i.length!==0)&&o.push(i),r=r.subarray(a+1),a=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let a=r.subarray(n,s);(!e||a.length!==0)&&o.push(a),n=s+1}}function bp(r,t,e){let o=r.length,n=[],s=0,a=0,i=new Array(o);for(let m=0;m<o;++m){let f=n.length;s3(r[m],t,e,n);let d=n.length-f;i[m]=d,s+=d,a=Math.max(a,d)}let c=y.getArrayFromDType("int32",s*2),u=new Array(s),l=[o,a],p=0;for(let m=0;m<o;++m)for(let f=0;f<i[m];++f)c[p*2]=m,c[p*2+1]=f,u[p]=n[p],++p;return[c,u,l]}function Cp(r,t){let e=y.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=y.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var Vh=xt(((r,t)=>r-t)),a3=Ni(((r,t,e,o)=>({real:r-e,imag:t-o}))),Ac=Ct("Sub",Vh,a3),wS={kernelName:"Sub",backendName:"cpu",kernelFunc:Ac};function Tp(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=tt(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),a=new Array(r.rank);for(let c=0;c<a.length;c++)a[c]=s[c]%r.shape[c];let i=r.locToIndex(a);o.values[n]=r.values[i]}return o}var _c=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function IS(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let i=o-e+1,c=t-e+1,u=Math.log(i),l=.5*Math.exp(2*u/3),p=.5*Math.sqrt(u*l*(i-l)/i)*Math.sign(c-i/2),m=Math.max(e,Math.floor(t-c*l/i+p)),f=Math.min(o,Math.floor(t+(i-c)*l/i+p));IS(r,t,m,f)}let n=r[t],s=e,a=o;for(y.swap(r,e,t),_c(r[o],n)>0&&y.swap(r,e,o);s<a;){for(y.swap(r,s,a),s++,a--;_c(r[s],n)<0;)s=s+1;for(;_c(r[a],n)>0;)a=a-1}_c(r[e],n)===0?y.swap(r,e,a):(a=a+1,y.swap(r,a,o)),a<=t&&(e=a+1),t<=a&&(o=a-1)}}function Sp(r,t,e,o,n){let s=t[t.length-1],[a,i]=[r.length/s,s],c=y.getTypedArrayFromDType(e,a*o),u=y.getTypedArrayFromDType("int32",a*o);for(let p=0;p<a;p++){let m=p*i,f=r.subarray(m,m+i),d=new Array(f.length);f.forEach((b,S)=>d[S]={value:b,index:S}),o<d.length&&(IS(d,o),d=d.slice(0,o)),n&&d.sort(_c);let g=p*o,h=c.subarray(g,g+o),x=u.subarray(g,g+o);for(let b=0;b<o;b++)h[b]=d[b].value,x[b]=d[b].index}let l=t.slice();return l[l.length-1]=o,[tt(l,e,c),tt(l,"int32",u)]}function wp(r,t,e,o){let n=y.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let a={},i=new Int32Array(e[n]),c=new Nt(s,o,r),u=[],l=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let g;if(l)g=r[d].toString();else{let h=[];for(let x=0;x<s[0];x++)for(let b=0;b<s[2];b++)h.push(c.get(x,d,b));g=h.join(",")}if(a[g]!==void 0)i[d]=a[g];else{let h=Object.keys(a).length;a[g]=h,i[d]=h,u.push(d)}}let p=s.slice();p[1]=Object.keys(a).length;let m=new Nt(p,o);u.forEach((d,g)=>{for(let h=0;h<s[0];h++)for(let x=0;x<s[2];x++)m.set(c.get(h,d,x),h,g,x)});let f=e.slice();return f[n]=p[1],{outputValues:m.values,outputShape:f,indices:i}}var{addImpl:vS,bincountImpl:Ip,bincountReduceImpl:NS,castImpl:kS,ceilImpl:ES,concatImpl:$S,equalImpl:RS,expImpl:FS,expm1Impl:AS,floorImpl:_S,gatherNdImpl:DS,gatherV2Impl:OS,greaterImpl:PS,greaterEqualImpl:LS,lessImpl:BS,lessEqualImpl:MS,linSpaceImpl:VS,logImpl:US,maxImpl:zS,maximumImpl:WS,minimumImpl:GS,multiplyImpl:HS,negImpl:qS,notEqualImpl:KS,prodImpl:jS,raggedGatherImpl:XS,raggedTensorToTensorImpl:YS,rangeImpl:ZS,rsqrtImpl:QS,scatterImpl:JS,sigmoidImpl:tw,simpleAbsImpl:vp,sliceImpl:ew,sparseFillEmptyRowsImpl:rw,sparseReshapeImpl:ow,sparseSegmentReductionImpl:Np,sqrtImpl:nw,stridedSliceImpl:sw,stringNGramsImpl:aw,stringSplitImpl:iw,stringToHashBucketFastImpl:cw,subImpl:uw,tileImpl:lw,topKImpl:pw,transposeImpl:is,uniqueImpl:mw}=Uh;function zh(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function qt(r,t){return t===1?[r]:zh(r,t)}function fw(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var kp=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=$t(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=qt("rc",this.rank),o=mt(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),a=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${a}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let a=2;a<this.rank;a++)s=`${t[t.length-1-a]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var Ri=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=$t(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${i3(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?yi():xi(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function i3(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?bT(["r","c","d"],"inputShape"):xr(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var Ep=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.logEnabled=!1,this.usedTextures={}}acquireTexture(t,e,o){let n=hw(e,o),s=gw(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let a=dw(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=a,this.log();let c=this.freeTextures[s].shift();return this.usedTextures[s].push(c),c}let i;return n===ie.PACKED_2X2_FLOAT32?i=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===ie.PACKED_2X2_FLOAT16?i=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===ie.UNPACKED_FLOAT32?i=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===ie.UNPACKED_FLOAT16?i=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===ie.PACKED_4X1_UNSIGNED_BYTE&&(i=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(i),this.numUsedTextures++,this._numBytesAllocated+=a,this.log(),i}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=hw(o,n),a=gw(e,s,n);a in this.freeTextures||(this.freeTextures[a]=[]);let i=dw(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),c=_().get("WEBGL_DELETE_TEXTURE_THRESHOLD");c!==-1&&this._numBytesAllocated>c?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=i):(this.freeTextures[a].push(t),this.numFreeTextures++,this._numBytesFree+=i),this.numUsedTextures--;let u=this.usedTextures[a],l=u.indexOf(t);if(l<0)throw new Error("Cannot release a texture that was never provided by this texture manager");u.splice(l,1),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function c3(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function dw(r,t,e,o,n){let s=u3(t,o),a;if(n){let[c,u]=Ar(r[0],r[1]);a=c*u}else{let[c,u]=rs(r[0],r[1]);a=c*u}let i=c3(e,s);return a*i}function u3(r,t){switch(r){case ie.PACKED_2X2_FLOAT32:return mh(t);case ie.PACKED_2X2_FLOAT16:return fh(t);case ie.UNPACKED_FLOAT32:return uh(t);case ie.UNPACKED_FLOAT16:return lh(t);case ie.PACKED_4X1_UNSIGNED_BYTE:return ph(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function l3(r){return _().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?ie.PACKED_2X2_FLOAT32:ie.UNPACKED_FLOAT32:r?ie.PACKED_2X2_FLOAT16:ie.UNPACKED_FLOAT16}function hw(r,t){if(r===fe.UPLOAD)return ie.PACKED_2X2_FLOAT32;if(r===fe.RENDER||r==null)return l3(t);if(r===fe.DOWNLOAD||r===fe.PIXELS)return ie.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function gw(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var ye=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=$t(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},ee="if (isnan(x)) return x;",xw="return x;",Wh="return abs(x);";var yw="return (x >= 0.0) ? x : (exp(x) - 1.0);",bw=ee+`
  return (x < 0.0) ? 0.0 : x;
`,Cw=ee+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,cs="return x;",Tw="return 1.0 / (1.0 + exp(-1.0 * x));";var ww="return x;",Iw=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,vw=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Nw=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,kw="return 1.0 / (1.0 + exp(-1.0 * x));",He=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=$t(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var $p=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=$t(this.outputShape.length);let e=t.length,o=qt("rc",e),n=mt(e),s=fw(e,o),a=o.slice(-2),i=e<=1?"rc":`vec2(${a.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${i}));
      }
    `}};var m3=me.whereImpl,f3=1e-7,d3=1e-4,Rp={};function h3(r){return r in Rp||(Rp[r]={}),Rp[r]}var g3=_().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),x3=600;function y3(){return _().global.screen==null?1024:_().global.screen.height*_().global.screen.width*self.devicePixelRatio*x3/1024/1024}var Dc=class r extends Mr{constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!_().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Ii)e=t;else{let o=Pe(_().getNumber("WEBGL_VERSION"),t);e=new Ii(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Pe(_().getNumber("WEBGL_VERSION"));e=new Ii(o),this.binaryCache=h3(_().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Ep(this.gpgpu),this.numMBBeforeWarning=y3(),this.texData=new Oo(this,Ir())}nextDataId(){return r.nextDataId++}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}write(t,e,o){if((_().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||_().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:fe.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(_().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:fe.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:a,shape:i,isPacked:c}=e;if(a!=null){let m;c?m=new He(i,cs):m=new ye(i,cs);let f=this.runWebGLProgram(m,[{dataId:t,shape:i,dtype:n}],n),d=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let u=this.activeTimers!=null,l;u&&(l=y.now());let p;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);p=v.mergeRealAndImagArrays(m,f)}else p=this.getValuesFromTexture(t);return u&&(this.downloadWaitMs+=y.now()-l),this.convertAndCacheOnCPU(t,p)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(g=>d.push(g))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:a,complexTensorInfos:i,isPacked:c}=e;if(s!=null){let d;c?d=new He(n,cs):d=new ye(n,cs);let g=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:a}],a),h=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),h}if(o!=null)return this.convertAndCacheOnCPU(t);if(_().getBool("DEBUG")&&!_().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&_().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let u=null,l;if(a!=="complex64"&&_().get("WEBGL_BUFFER_SUPPORTED")){l=this.decode(t);let d=this.texData.get(l.dataId);u=this.gpgpu.createBufferFromTexture(d.texture.texture,...Nc(n))}this.pendingRead.set(t,[]),a!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(a==="complex64"){let d=await Promise.all([this.read(i.real.dataId),this.read(i.imag.dataId)]),g=d[0],h=d[1];p=v.mergeRealAndImagArrays(g,h)}else if(u==null)p=this.getValuesFromTexture(t);else{let d=y.sizeFromShape(n);p=this.gpgpu.downloadFloat32MatrixFromBuffer(u,d)}if(l!=null&&this.disposeIntermediateTensorInfo(l),u!=null){let d=this.gpgpu.gl;ot(d,()=>d.deleteBuffer(u))}let m=this.convertAndCacheOnCPU(t,p),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(d=>d(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&Ir().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:a,dtype:i,isPacked:c,texture:u}=o;if(i==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(a!=null){let f;c?f=new He(s,cs):f=new ye(s,cs);let d=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:i}],i),g=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),g}if(u==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let l=this.decode(t,e.customTexShape),p=Ir().makeTensorFromTensorInfo(l),m=this.texData.get(l.dataId);return Object.assign({tensorRef:p},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return tt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return tt(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!JC(o))throw _().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=y.sizeFromShape(e);if(_().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...Nc(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),d}let a=_().getBool("WEBGL_PACK")&&n===!0,i=a?Yl(e):e,c=a?new op(i):new rp(i),u=this.runWebGLProgram(c,[{shape:i,dtype:o,dataId:t}],"float32"),l=this.texData.get(u.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(l.texture.texture,l.texShape[0],l.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(u),p}timerAvailable(){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=y.flatten(this.activeTimers.map(c=>c.query)).filter(c=>c!=null),a=y.flatten(this.activeTimers.map(c=>c.name)).filter(c=>c!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let i={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let c=await Promise.all(s);i.kernelMs=y.sum(c),i.getExtraProfileInfo=()=>c.map((u,l)=>({name:a[l],ms:u})).map(u=>`${u.name}: ${u.ms}`).join(", ")}else i.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,i})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:y.now(),endMs:null}}endTimer(t){return _().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=y.now(),t)}async getQueryTime(t){if(_().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:a,slice:i}=this.texData.get(t),c=i&&i.origDataId||t,u=this.dataRefCount.get(c);u>1?this.dataRefCount.set(c,u-1):(this.dataRefCount.delete(c),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,a)));let l=this.texData.get(t);l.texture=null,l.texShape=null,l.isPacked=!1,l.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=g3){return _().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&y.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){v.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return m3(t.shape,e)}packedUnaryOp(t,e,o){let n=new He(t.shape,e),s=this.compileAndRun(n,[t],o);return Ir().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=vp(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(_().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,Wh,t.dtype);let e=new ye(t.shape,Wh),o=this.compileAndRun(e,[t]);return Ir().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return Ir().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new $p(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new kp(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[ko(t.shape),...Eo(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[ko(e),...Eo(e)],a=new Ri(s,o),i=!0,c=[o],u=this.runWebGLProgram(a,[n],t.dtype,c,i);return{dataId:u.dataId,shape:e,dtype:u.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:a}=o;if(e!=null){let m=y.sizeFromShape(s),f=e[0]*e[1]*4;y.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let i=Yl(s),c;n?c=new ep(i):c=new tp(i);let u=!0,l=[e??Nc(i)],p=this.runWebGLProgram(c,[{shape:i,dtype:a,dataId:t}],a,l,u,e);return{dtype:a,shape:s,dataId:p.dataId}}runWebGLProgram(t,e,o,n,s=!1,a){let i=this.makeTensorInfo(t.outputShape,o),c=this.texData.get(i.dataId);if(t.packedOutput&&(c.isPacked=!0),t.outPackingScheme===No.DENSE){let x=a??Nc(t.outputShape);c.texShape=x.map(b=>b*2)}if(t.outTexUsage!=null&&(c.usage=t.outTexUsage),y.sizeFromShape(i.shape)===0)return c.values=y.getTypedArrayFromDType(i.dtype,0),i;let u=[],l=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let b=this.texData.get(x.dataId);if(b.texture==null){if(!t.packedInputs&&y.sizeFromShape(x.shape)<=_().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:b.values};t.packedInputs&&(b.isPacked=!0,b.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!b.isPacked!=!!t.packedInputs)x=b.isPacked?this.unpackTensor(x):this.packTensor(x),u.push(x),b=this.texData.get(x.dataId);else if(b.isPacked&&!os(b.shape,x.shape)){let S=x,w=x.shape;x.shape=b.shape,x=this.packedReshape(x,w),u.push(x),b=this.texData.get(x.dataId),S.shape=w}return{shape:x.shape,texData:b,isUniform:!1}});this.uploadToGPU(i.dataId);let p={shape:i.shape,texData:c,isUniform:!1},m=kT(t,l,p),f=this.getAndSaveBinary(m,()=>vT(this.gpgpu,t,l,p)),d=this.activeTimers!=null,g;d&&(g=this.startTimer()),_().get("ENGINE_COMPILE_ONLY")||NT(this.gpgpu,f,l,p,n),u.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(g=this.endTimer(g),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(g)}));let h=_().get("WEBGL_FLUSH_THRESHOLD");if(h>0){let x=y.now();x-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!_().getBool("WEBGL_LAZILY_UNPACK")&&c.isPacked&&s===!1){let x=this.unpackTensor(i);return this.disposeIntermediateTensorInfo(i),x}return i}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(_().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=Xt(()=>{if(!_().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=_().getBool("DEBUG");_().set("DEBUG",!1);let e=this.abs(lt(1e-8)).dataSync()[0];if(_().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?f3:d3}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:a,usage:i,isPacked:c}=e;if(a!=null)return;let u=this.activeTimers!=null,l;u&&(l=y.now());let p=e.texShape;if(p==null&&(p=mT(o,c),e.texShape=p),s!=null){let m=Yl(o),f,d=p[1],g=p[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(c||!h)&&([d,g]=Ar(p[0],p[1])),c?f=new sp(m,h):f=new np(m,h);let x=h?[g,d]:p,b=this.makeTensorInfo(x,n),S=this.texData.get(b.dataId);h?S.usage=fe.PIXELS:S.usage=fe.UPLOAD,S.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(b.dataId),d,g,s);let w=[[g,d]],$=this.runWebGLProgram(f,[b],n,w,!0),R=this.texData.get($.dataId);e.texShape=R.texShape,e.isPacked=R.isPacked,e.usage=R.usage,_().get("ENGINE_COMPILE_ONLY")?this.disposeData($.dataId):(e.texture=R.texture,e.values=null,this.texData.delete($.dataId)),this.disposeIntermediateTensorInfo(b),u&&(this.uploadWaitMs+=y.now()-l)}else{let m=this.acquireTexture(p,i,n,c);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return this.releaseGPUData(t),e!=null&&(o.values=b3(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*y.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await vd(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(nh(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let[,t]of Object.entries(this.binaryCache)){let{uniformLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,inShapesLocations:a,inTexShapesLocations:i,outShapeLocation:c,outShapeStridesLocation:u,outTexShapeLocation:l}=ch(this.gpgpu,t.program,t.webGLProgram);t.uniformLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.inShapesLocations=a,t.inTexShapesLocations=i,t.outShapeLocation=c,t.outShapeStridesLocation=u,t.outTexShapeLocation=l}}};Dc.nextDataId=0;function b3(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}mo.isBrowser()&&Eu("webgl",()=>new Dc,2);var Fi=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var qe=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=v.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=$t(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var Or=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var ar=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=v.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=$t(s);let a="";if(n)if(s===0||y.sizeFromShape(this.outputShape)===1)a=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(a=`
          ${mt(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?a+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:a+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let c=qt("coords",s);this.enableShapeUniforms?a+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:a+=`
            bool nextRowOutOfBounds =
              (${c[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${c[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${a}

        setOutput(result);
      }
    `}};function Kt(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var Ew={kernelName:io,backendName:"webgl",kernelFunc:Kt};function Ee(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),a=e.texData.get(s.dataId),i=Kt({inputs:{x:o},backend:e}),c=Kt({inputs:{x:n},backend:e});return a.complexTensorInfos={real:i,imag:c},s}var $w={kernelName:Rs,backendName:"webgl",kernelFunc:Ee};var Gh="return (a < 0.) ? b * a : a;",Hh=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function C3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,a=e.makeTensorInfo([],"float32",y.createScalarValue(s,"float32")),i=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new ar(Hh,n.shape,a.shape):new qe(Gh,n.shape,a.shape),c=e.runWebGLProgram(i,[n,a],"float32");return e.disposeIntermediateTensorInfo(a),c}var Rw={kernelName:oa,backendName:"webgl",kernelFunc:C3};var qh="return (a < 0.) ? b * a : a;",Kh=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function T3(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new ar(Kh,o.shape,n.shape):new qe(qh,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var Fw={kernelName:ya,backendName:"webgl",kernelFunc:T3};var ir="if (isnan(x)) return x;";function rt({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:a}=n,i=s,c=o||a.dtype;if(i.shouldExecuteOnCPU([a])&&e!=null){let p=i.texData.get(a.dataId),m=e(p.values,c);return i.makeTensorInfo(a.shape,c,m)}let u=_().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,l;return u?l=new He(a.shape,t):l=new ye(a.shape,r),i.runWebGLProgram(l,[a],c)}}function vt({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:a,backend:i})=>{let{a:c,b:u}=a,l=i;if(o&&c.dtype==="complex64"){let d=l.texData.get(c.dataId),g=l.texData.get(u.dataId),[h,x]=[[d.complexTensorInfos.real,g.complexTensorInfos.real],[d.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(S=>{let[w,N]=S,$={dataId:w.dataId,dtype:w.dtype,shape:c.shape},R={dataId:N.dataId,dtype:N.dtype,shape:u.shape},F=new qe(r,c.shape,u.shape);return l.runWebGLProgram(F,[$,R],Qt(w.dtype,N.dtype))}),b=Ee({inputs:{real:h,imag:x},backend:l});return l.disposeIntermediateTensorInfo(h),l.disposeIntermediateTensorInfo(x),b}let p=s||Qt(c.dtype,u.dtype);if((c.dtype==="string"||u.dtype==="string"||l.shouldExecuteOnCPU([c,u]))&&n!=null){let d=l.texData.get(c.dataId).values,g=l.texData.get(u.dataId).values,h=c.dtype==="string"?v.fromUint8ToStringArray(d):d,x=c.dtype==="string"?v.fromUint8ToStringArray(g):g,[b,S]=n(c.shape,u.shape,h,x,p),w=l.makeTensorInfo(S,p),N=l.texData.get(w.dataId);return N.values=b,w}let m=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new ar(t,c.shape,u.shape,e):f=new qe(r,c.shape,u.shape),l.runWebGLProgram(f,[c,u],p)}}function Yr(r,t=!1){if(r==="linear")return t?ww:xw;if(r==="relu")return t?vw:bw;if(r==="elu")return t?Iw:yw;if(r==="relu6")return t?Nw:Cw;if(r==="prelu")return t?Kh:qh;if(r==="leakyrelu")return t?Hh:Gh;if(r==="sigmoid")return t?kw:Tw;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var Ai=class{constructor(t,e,o,n=!1,s=!1,a=!1,i=null,c=!1,u=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=$t(this.outputShape.length);let l=n?t[1]:t[2],p=Math.ceil(l/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",x="";i&&(c?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${i}
        }`:u?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${i}
        }`:h=`vec4 activation(vec4 x) {
          ${i}
        }`,x="result = activation(result);");let b=a?"result += getBiasAtOutCoords();":"";a&&this.variableNames.push("bias"),c&&this.variableNames.push("preluActivationWeights"),u&&this.variableNames.push("leakyreluAlpha");let S="rc.x",w="rc.x";t[0]<e[0]?S=`int(min(float(rc.x), ${t[0]-1}.))`:e[0]<t[0]&&(w=`int(min(float(rc.x), ${e[0]-1}.))`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        for (int i = 0; i < ${p}; i++) {
          int batchA = ${S};
          int batchB = ${w};
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${g[0]});
          result += (${d[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${b}

        ${x}

        setOutput(result);
      }
    `}};var jh={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Oc=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=v.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var Aw="return a * b;";function Pc(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=v.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let i=e.texData.get(o.dataId),c=e.texData.get(n.dataId),u=new Oc(jh.REAL,o.shape,n.shape),l=new Oc(jh.IMAG,o.shape,n.shape),p=[{dataId:i.complexTensorInfos.real.dataId,dtype:i.complexTensorInfos.real.dtype,shape:o.shape},{dataId:i.complexTensorInfos.imag.dataId,dtype:i.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:c.complexTensorInfos.real.dataId,dtype:c.complexTensorInfos.real.dtype,shape:n.shape},{dataId:c.complexTensorInfos.imag.dataId,dtype:c.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(u,p,"float32"),f=e.runWebGLProgram(l,p,"float32"),d=Ee({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}if(e.shouldExecuteOnCPU([o,n])){let i=e.texData.get(o.dataId),c=e.texData.get(n.dataId),[u,l]=HS(o.shape,n.shape,i.values,c.values,s),p=e.makeTensorInfo(l,s),m=e.texData.get(p.dataId);return m.values=u,p}let a;return _().getBool("WEBGL_PACK_BINARY_OPERATIONS")?a=new ar(Aw,o.shape,n.shape):a=new qe(Aw,o.shape,n.shape),e.runWebGLProgram(a,[o,n],s)}var _w={kernelName:fn,backendName:"webgl",kernelFunc:Pc};function Dw(r,t,e){let o=[ko(r.shape),...Eo(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[ko(t),...Eo(t)],a=new Ri(s,o),i=!0,c=[o],u=e.runWebGLProgram(a,[n],r.dtype,c,i);return{dataId:u.dataId,shape:t,dtype:u.dtype}}function q(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=e,i=y.sizeFromShape(n.shape),c=y.inferFromImplicitShape(s,i),u=y.sizeFromShape(c);y.assert(i===u,()=>`The new shape (${c}) has ${u} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`);let l=a.texData.get(n.dataId);return l.isPacked&&!os(n.shape,c)&&!(l.texture!==null&&os(l.shape,c))?Dw(n,c,a):(a.incRef(n.dataId),{dataId:n.dataId,shape:c,dtype:n.dtype})}var Ow={kernelName:Ia,backendName:"webgl",kernelFunc:q};var Lc=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i=Math.floor(o/4)*4,c=o%4,u="sumValue += dot(values, ones);";if(e!=null){let p=1/e;u=`sumValue += dot(values * ${y.isInt(p)?p.toPrecision(2):p}, ones);`}let l="";s%o>0&&(l=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${l}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${i}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${u}
        }

        int inIdx = inOffset + ${i};
        if (${c===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${u}
        } else if (${c===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${u}
        } else if (${c===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${u}
        }
        setOutput(sumValue);
      }
    `}};var Fp=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:a}=t;this.outputShape=[n,a];let i="0.0",c="";e==="prod"?i="1.0":e==="min"?(i="1.0 / 1e-20",c="min"):e==="max"&&(i="-1.0 / 1e-20",c="max");let u=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?u="sumValue":e==="prod"?u="prodValue":e==="all"?u="allValue":e==="any"&&(u="anyValue");let l=Math.floor(o/4)*4,p=o%4,m=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${c}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${c}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,f="vec4";e==="all"?(i="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(i="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${i};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${i});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${l}; i += 4) {
          int inIdx = inOffset + i;
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${l};
        if (${p===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${u});
      }
    `}};function w3(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=v.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function Le(r,t,e,o){let n=w3(r.shape),s=r;for(let a=0;a<n.length;a++){let{inSize:i,windowSize:c,outSize:u}=n[a],l,p;e==="mean"?l=a===0?new Lc({windowSize:c,inSize:i,batchSize:r.shape[0],outSize:u},i):new Lc({windowSize:c,inSize:i,batchSize:r.shape[0],outSize:u}):l=new Fp({windowSize:c,inSize:i,batchSize:r.shape[0],outSize:u},e),p=s,s=o.runWebGLProgram(l,[s],t),p.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(p)}return s}var Ap=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[e[a]];this.outputShape=o,this.rank=o.length;let n=mt(this.rank),s=I3(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function I3(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var _p=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let l=0;l<o.length;l++)o[l]=t[e[l]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=mt(this.rank),s=zh("rc",this.rank),a=new Array(this.rank);for(let l=0;l<e.length;l++)a[e[l]]=s[l];let i=`vec2(${a.slice(-2).join()})`,c=`++${s[this.rank-1]} < ${o[this.rank-1]}`,u=`getChannel(getA(${a.join()}), ${i})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${u};
      if(${c}) {
        result[1] = ${u};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${u};
        if(${c}) {
          result[3] = ${u};
        }
      }
      setOutput(result);
    }
    `}};function $o(r,t,e){let o=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new _p(r.shape,t):new Ap(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function Pw(r,t,e,o){let n=t,s=r.shape.length,a=y.parseAxisParam(n,r.shape),i=a,c=v.getAxesPermutation(i,s),u=c!=null,l=r;u&&(l=$o(r,c,o),i=v.getInnerMostAxes(i.length,s)),v.assertAxesAreInnerMostDims("sum",i,s);let[p,m]=v.computeOutAndReduceShapes(l.shape,i),f=p;e&&(f=v.expandShapeToKeepDim(p,a));let d=y.sizeFromShape(m),h=y.sizeFromShape(r.shape)/d,x=q({inputs:{x:l},attrs:{shape:[h,d]},backend:o}),b=Ln(r.dtype),S=Le(x,b,"sum",o),w=q({inputs:{x:S},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(S),u&&o.disposeIntermediateTensorInfo(l),w}function us(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;return Pw(n,s,a,e)}var Lw={kernelName:"Sum",backendName:"webgl",kernelFunc:us};function Dt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,a=e,i=n.shape.length,c=new Array(i);for(let l=0;l<c.length;l++)c[l]=n.shape[s[l]];let u;if(a.shouldExecuteOnCPU([n])){let p=a.texData.get(n.dataId).values,m=is(p,n.shape,n.dtype,s,c);u=a.makeTensorInfo(c,n.dtype);let f=a.texData.get(u.dataId);f.values=m}else u=$o(n,s,a);return u}var Bw={kernelName:uo,backendName:"webgl",kernelFunc:Dt};var Xh=1e3;function ls({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:a=null,leakyreluAlpha:i=0,activation:c=null}){let u=r.shape.length,l=t.shape.length,p=e?r.shape[u-2]:r.shape[u-1],m=o?t.shape[l-1]:t.shape[l-2],f=e?r.shape[u-1]:r.shape[u-2],d=o?t.shape[l-2]:t.shape[l-1],g=r.shape.slice(0,-2),h=t.shape.slice(0,-2),x=y.sizeFromShape(g),b=y.sizeFromShape(h),w=vr.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,d]);y.assert(p===m,()=>`Error in matMul: inner shapes (${p}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let N=e?[x,p,f]:[x,f,p],$=o?[b,d,m]:[b,m,d],R=q({inputs:{x:r},backend:n,attrs:{shape:N}}),F=q({inputs:{x:t},backend:n,attrs:{shape:$}}),A=[R,F],D=Math.max(x,b),O=e?R.shape[1]:R.shape[2],L=s!=null,B=a!=null,V=c==="leakyrelu",M=c!=null?Yr(c,!0):null,W=L||B||V||M!=null,G;if((f===1||d===1)&&O>Xh&&W===!1){let H=R,K=F;e&&(H=Dt({inputs:{x:R},backend:n,attrs:{perm:[0,2,1]}}),A.push(H)),o&&(K=Dt({inputs:{x:F},backend:n,attrs:{perm:[0,2,1]}}),A.push(K));let j=d!==1,Z=d===1,X=H;j&&(X=q({inputs:{x:H},backend:n,attrs:{shape:[D,O,1]}}),A.push(X));let J=d===1?2:1,Y=K;Z&&(Y=q({inputs:{x:K},backend:n,attrs:{shape:[D,1,O]}}),A.push(Y));let et=Pc({inputs:{a:X,b:Y},backend:n});G=us({inputs:{x:et},backend:n,attrs:{axis:J,keepDims:!0}}),A.push(et)}else{let H=Qt(r.dtype,t.dtype),K=new Ai(N,$,[D,f,d],e,o,L,M,B,V),j=[R,F];if(s!=null&&j.push(s),B&&j.push(a),V){let Z=n.makeTensorInfo([],"float32",y.createScalarValue(i,"float32"));j.push(Z),A.push(Z)}G=n.runWebGLProgram(K,j,H)}let U=q({inputs:{x:G},backend:n,attrs:{shape:w}});A.push(G);for(let H of A)n.disposeIntermediateTensorInfo(H);return U}function v3(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:c,transposeB:u,activation:l,leakyreluAlpha:p}=o;return ls({a:n,b:s,transposeA:c,transposeB:u,backend:e,bias:a,preluActivationWeights:i,leakyreluAlpha:p,activation:l})}var Mw={kernelName:$n,backendName:"webgl",kernelFunc:v3};var Vw="return abs(x);";function N3(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),a=vp(s.values);return e.makeTensorInfo(o.shape,o.dtype,a)}let n;return _().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new He(o.shape,Vw):n=new ye(o.shape,Vw),e.runWebGLProgram(n,[o],o.dtype)}var Uw={kernelName:"Abs",backendName:"webgl",kernelFunc:N3};var k3=ee+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,E3=rt({opSnippet:k3}),zw={kernelName:Bo,backendName:"webgl",kernelFunc:E3};var $3=ee+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,R3=rt({opSnippet:$3}),Ww={kernelName:Mo,backendName:"webgl",kernelFunc:R3};var Gw="return a + b;",F3=vt({opSnippet:Gw,packedOpSnippet:Gw,supportsComplex:!0,cpuKernelImpl:vS}),Hw={kernelName:"Add",backendName:"webgl",kernelFunc:F3};var Dp=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Op=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,a)=>`T${a}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function Pp(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return Kt({inputs:{x:o[0]},backend:e});if(o.length>_().get("WEBGL_MAX_TEXTURES_IN_SHADER")){let c=Math.floor(o.length/2),u=Pp({inputs:o.slice(0,c),backend:e}),l=Pp({inputs:o.slice(c),backend:e});return Pp({inputs:[u,l],backend:e})}let n=o.map(c=>c.dtype).reduce((c,u)=>Qt(c,u)),s=o.map(c=>c.shape),i=_().getBool("WEBGL_PACK")?new Op(o[0].shape,s):new Dp(o[0].shape,s);return e.runWebGLProgram(i,o,n)}var qw={kernelName:Ts,backendName:"webgl",kernelFunc:Pp};function A3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),u=c,l=v.getAxesPermutation(u,i),p=n;l!=null&&(p=Dt({inputs:{x:n},backend:e,attrs:{perm:l}}),u=v.getInnerMostAxes(u.length,i)),v.assertAxesAreInnerMostDims("all",u,i);let[m,f]=v.computeOutAndReduceShapes(p.shape,u),d=y.sizeFromShape(f),g=q({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),h=Le(g,g.dtype,"all",e),x;if(a){let b=v.expandShapeToKeepDim(m,c);x=q({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=q({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),l!=null&&e.disposeIntermediateTensorInfo(p),x}var Kw={kernelName:"All",backendName:"webgl",kernelFunc:A3};function _3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),u=c,l=v.getAxesPermutation(u,i),p=n;l!=null&&(p=Dt({inputs:{x:n},backend:e,attrs:{perm:l}}),u=v.getInnerMostAxes(u.length,i)),v.assertAxesAreInnerMostDims("any",u,i);let[m,f]=v.computeOutAndReduceShapes(p.shape,u),d=y.sizeFromShape(f),g=q({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),h=Le(g,g.dtype,"any",e),x;if(a){let b=v.expandShapeToKeepDim(m,c);x=q({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=q({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),l!=null&&e.disposeIntermediateTensorInfo(p),x}var jw={kernelName:"Any",backendName:"webgl",kernelFunc:_3};var Lp=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:a}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,a];let i=e==="max"?">":"<",c=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${c};
          float candidate = getA(batch, inIdx);
          if (candidate ${i} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Bp=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,y.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],a=Math.ceil(s/e);this.outputShape=t.slice(0,-1),a>1&&this.outputShape.push(a),n||this.variableNames.push("bestIndicesA");let i=this.outputShape,c=i.length,u=mt(c),l=qt("coords",c),p,m;if(a===1){m=c+1;let F=mt(m);p=`
        ${F} sourceLocR = ${F}(${l.join()}, 0);
        ++${l[c-1]};
        ${F} sourceLocG = ${F}(${l.join()}, 0);
        ++${l[c-2]};
        ${F} sourceLocA = ${F}(${l.join()}, 0);
        --${l[c-1]};
        ${F} sourceLocB = ${F}(${l.join()}, 0);
        --${l[c-2]};`}else m=c,p=`
        ${u} sourceLocR = coords;
        ++${l[c-1]};
        ${u} sourceLocG = coords;
        ++${l[c-2]};
        ${u} sourceLocA = coords;
        --${l[c-1]};
        ${u} sourceLocB = coords;
        --${l[c-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),d="."+f[m-1],g=f.map(F=>"int "+F),h=qt("sourceLocR",m-1).concat("inIdx.r"),x=qt("sourceLocG",m-1).concat("inIdx.g"),b=qt("sourceLocB",m-1).concat("inIdx.b"),S=qt("sourceLocA",m-1).concat("inIdx.a"),w=o==="max"?"greaterThan":"lessThan",N=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${S.join()})));`,$=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${b.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${S.join()}) : 0.)`,R=n?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${R}
      void main() {
        ${u} coords = getOutputCoords();
        bool hasNextCol = ${l[c-1]} < ${i[c-1]-1};
        bool hasNextRow = ${l[c-2]} < ${i[c-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${$};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${N}
          vec4 candidate = ${$};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${w}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function Xw(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let a=v.computeOptimalWindowSize(s),i={windowSize:a,inSize:s,batchSize:n,outSize:Math.ceil(s/a)},c=new Lp(i,e,o==null),u=[t];o!=null&&u.push(o);let l=r.runWebGLProgram(c,u,"int32");if(l.shape[1]===1)return l;let p=Xw(r,t,e,l);return r.disposeIntermediateTensorInfo(l),p}function Yw(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],a=v.computeOptimalWindowSize(s),i=new Bp(n,a,e,o==null),c=o==null?[t]:[t,o],u=r.runWebGLProgram(i,c,"int32");if(u.shape.length===t.shape.length){let l=Yw(r,t,e,u);return r.disposeIntermediateTensorInfo(u),l}return u}function Mp(r,t,e,o){let n=[e];if(v.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!_().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],a=r.texData.get(t.dataId),i=a!==null&&a.isPacked,c=t;i&&(c=r.unpackTensor(t),s.push(c));let[u,l]=v.computeOutAndReduceShapes(c.shape,n),p=y.sizeFromShape(l),m=q({inputs:{x:c},backend:r,attrs:{shape:[-1,p]}});s.push(m);let f=Xw(r,m,o);s.push(f);let d=q({inputs:{x:f},backend:r,attrs:{shape:u}});return s.forEach(g=>r.disposeIntermediateTensorInfo(g)),d}return Yw(r,t,o)}function D3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),c=n,u=[];i!=null&&(c=Dt({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(c),a=v.getInnerMostAxes(a.length,c.shape.length)),v.assertAxesAreInnerMostDims("argMax",[a[0]],c.shape.length);let l=Mp(e,c,a[0],"max");return u.forEach(p=>e.disposeIntermediateTensorInfo(p)),l}var Zw={kernelName:Ss,backendName:"webgl",kernelFunc:D3};function O3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),c=n,u=[];i!=null&&(c=Dt({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(c),a=v.getInnerMostAxes(a.length,c.shape.length)),v.assertAxesAreInnerMostDims("argMin",[a[0]],c.shape.length);let l=Mp(e,c,a[0],"min");return u.forEach(p=>e.disposeIntermediateTensorInfo(p)),l}var Qw={kernelName:ws,backendName:"webgl",kernelFunc:O3};var P3=ee+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,L3=rt({opSnippet:P3}),Jw={kernelName:Vo,backendName:"webgl",kernelFunc:L3};var B3=ee+"return log(x + sqrt(x * x + 1.0));",M3=rt({opSnippet:B3}),tI={kernelName:Uo,backendName:"webgl",kernelFunc:M3};var V3=ee+`
  return atan(x);
`,U3=rt({opSnippet:V3}),eI={kernelName:zo,backendName:"webgl",kernelFunc:U3};var z3=Fi+`
  return atan(a, b);
`,W3=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Or+`
  return result;
`,G3=vt({opSnippet:z3,packedOpSnippet:W3}),rI={kernelName:Go,backendName:"webgl",kernelFunc:G3};var H3=ee+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,q3=rt({opSnippet:H3}),oI={kernelName:Wo,backendName:"webgl",kernelFunc:q3};var yr=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideHeight,c=t.strideWidth,u=t.dilationHeight,l=t.dilationWidth,p=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let g=e==="avg",h=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,b="0.0";if(g||(b="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${i}, ${c});
        const ivec2 pads = ivec2(${f}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${u}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m};
                wC += ${l}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?h:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let S="max",w=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(w="avgValue / count");let N=Math.floor(a/4)*4,$=a%4,R=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${S}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${i}, ${c});
      const ivec2 pads = ivec2(${f}, ${d});
      const float initializationValue = ${b};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${b});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${u}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${N}; wC += 4) {
            int xC = xCCorner + wC * ${l};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              getValue(batch, xR, xC + 2 * ${l}, d),
              getValue(batch, xR, xC + 3 * ${l}, d)
            );

            ${R}
          }

          int xC = xCCorner + ${N};
          if (${$===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${R}
          } else if (${$===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              initializationValue,
              initializationValue
            );

            ${R}
          } else if (${$===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${l}, d),
              getValue(batch, xR, xC + 2 * ${l}, d),
              initializationValue
            );

            ${R}
          }
        }
        setOutput(${w});
      }
    `}},Ro=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let a=t.filterWidth,i=t.strideDepth,c=t.strideHeight,u=t.strideWidth,l=t.dilationDepth,p=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,d=t.effectiveFilterHeight,g=t.effectiveFilterWidth,h=t.padInfo.front,x=t.padInfo.top,b=t.padInfo.left;this.outputShape=t.outShape;let S=e==="avg",w="0.0";if(S||(w="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${i}, ${c}, ${u});
        const ivec3 pads = ivec3(${h}, ${x}, ${b});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${f};
              wD += ${l}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let N="max",$=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&($="avgValue / count");let R=Math.floor(a/4)*4,F=a%4,A=`
      if (${S}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${N}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${i}, ${c}, ${u});
      const ivec3 pads = ivec3(${h}, ${x}, ${b});
      const float initializationValue = ${w};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${w});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${f};
            wD += ${l}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${R}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${A}
            }

            int xC = xCCorner + ${R};
            if (${F===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${A}
            } else if (${F===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${A}
            } else if (${F===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${A}
            }
          }
          setOutput(${$});
        }
      }
    `}};function K3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;_r(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,u=1;y.assert(v.eitherStridesOrDilationsAreOne(a,u),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let l=v.computePool2DInfo(n.shape,s,a,u,i,c);if(l.filterWidth===1&&l.filterHeight===1&&y.arraysEqual(l.inShape,l.outShape))return Kt({inputs:{x:n},backend:e});let p=new yr(l,"avg",!1);return e.runWebGLProgram(p,[n],"float32")}var nI={kernelName:Is,backendName:"webgl",kernelFunc:K3};function j3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:c,dataFormat:u}=o,l=[1,1,1],p=v.computePool3DInfo(n.shape,s,a,l,i,c,u),m=new Ro(p,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var sI={kernelName:vs,backendName:"webgl",kernelFunc:j3};var Vp=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dilationHeight,i=t.dilationWidth,c=t.effectiveFilterHeight,u=t.effectiveFilterWidth,l=c-1-t.padInfo.top,p=u-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${l}, ${p});
      const float avgMultiplier = float(${m});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${c};
            wR += ${a}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${u};
            wC+= ${i}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},Up=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,c=t.dilationDepth,u=t.dilationHeight,l=t.dilationWidth,p=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,d=p-1-t.padInfo.front,g=m-1-t.padInfo.top,h=f-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${g}, ${h});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${c}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${m};
              wR += ${u}) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
                wC += ${l}) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function X3(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:c,pad:u,dimRoundingMode:l}=o,p=[1,1,1],m=v.computePool3DInfo(a.shape,i,c,p,u,l),f=new Up(m);return e.runWebGLProgram(f,[n],a.dtype)}var aI={kernelName:tu,backendName:"webgl",kernelFunc:X3};function Y3(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;_r([n,s],"avgPoolGrad");let{filterSize:i,strides:c,pad:u}=o,l=v.computePool2DInfo(a.shape,i,c,1,u),p=new Vp(l);return e.runWebGLProgram(p,[n],a.dtype)}var iI={kernelName:Jc,backendName:"webgl",kernelFunc:Y3};function Z3(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;return ls({a:n,b:s,transposeA:a,transposeB:i,backend:e})}var cI={kernelName:Ns,backendName:"webgl",kernelFunc:Z3};var zp=class{constructor(t,e,o,n,s,a){this.outputShape=[],this.variableNames=["x","mean","variance"],v.assertAndGetBroadcastShape(t,e),v.assertAndGetBroadcastShape(t,o);let i="0.0";n!=null&&(v.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let c="1.0";s!=null&&(v.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${i};
        float scale = ${c};
        float inv = scale * inversesqrt(variance + float(${a}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var Wp=class{constructor(t,e,o,n,s,a){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],v.assertAndGetBroadcastShape(t,e),v.assertAndGetBroadcastShape(t,o);let i="vec4(0.0)";n!=null&&(v.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),i="getOffsetAtOutCoords()");let c="vec4(1.0)";s!=null&&(v.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),c="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${i};
        vec4 scale = ${c};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${a}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var Q3=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:a,scale:i}=r;y.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:c}=e;c==null&&(c=.001);let u=[o,n,s],l=null;a!=null&&(l=a.shape,u.push(a));let p=null;i!=null&&(p=i.shape,u.push(i));let m=_().getBool("WEBGL_PACK_NORMALIZATION")?new Wp(o.shape,n.shape,s.shape,l,p,c):new zp(o.shape,n.shape,s.shape,l,p,c);return t.runWebGLProgram(m,u,u[0].dtype)},uI={kernelName:Qs,backendName:"webgl",kernelFunc:Q3};var Gp=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=mt(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=J3(this.rank),n,s=t.map((a,i)=>`sourceLoc.${Yh[i]} = start[${i}] + coords.${Yh[i]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},Yh=["x","y","z","w","u","v"];function J3(r){if(r===1)return"sourceLoc";if(r<=6)return Yh.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Hp=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=mt(this.rank),o=qt("coords",this.rank),n=qt("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,a=`getChannel(getSource(${n.join()}), ${s})`,i=`
      result.x = ${a};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${a};
        --${n[this.rank-1]};
      }
    `,c=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${a};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${a};
        }
      }
    `,u=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((l,p)=>`start[${p}]`).join()});`:t.map((l,p)=>`${n[p]} = ${o[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${u}
        vec4 result = vec4(0.);
        ${i}
        ${c}
        setOutput(result);
      }
    `}};function tB(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),a=o.texData.get(s.dataId);Object.assign(a,n),a.refCount=1,a.shape=e,a.dtype=r.dtype;let i=se.computeFlatOffset(t,y.computeStrides(r.shape));n.slice&&(i+=n.slice.flatOffset),a.slice={flatOffset:i,origDataId:n.slice&&n.slice.origDataId||r.dataId};let c=o.dataRefCount.get(a.slice.origDataId)||1;return o.dataRefCount.set(a.slice.origDataId,c+1),s}function br(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:a}=o,[i,c]=se.parseSliceParams(n,s,a);if(se.assertParamsValid(n,i,c),y.sizeFromShape(c)===0)return e.makeTensorInfo(c,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let p=e.texData.get(n.dataId),m=ew(p.values,i,c,n.shape,n.dtype);return e.makeTensorInfo(c,n.dtype,m)}let{isPacked:u}=e.texData.get(n.dataId),l=se.isSliceContinous(n.shape,i,c);if(u||!l){let p=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Hp(c):new Gp(c),m=[i];return e.runWebGLProgram(p,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),tB(n,i,c,e)}var lI={kernelName:Fa,backendName:"webgl",kernelFunc:br};var eB=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;y.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((b,S)=>b*S),c=v.getReshaped(n.shape,s,i),u=v.getPermuted(c.length,s.length),l=v.getReshapedPermuted(n.shape,s,i),p=v.getSliceBeginCoords(a,s.length),m=v.getSliceSize(l,a,s.length),f=[],d=q({inputs:{x:n},backend:e,attrs:{shape:c}}),g=Dt({inputs:{x:d},backend:e,attrs:{perm:u}}),h=q({inputs:{x:g},backend:e,attrs:{shape:l}}),x=br({inputs:{x:h},backend:e,attrs:{begin:p,size:m}});return f.push(d),f.push(g),f.push(h),f.forEach(b=>e.disposeIntermediateTensorInfo(b)),x},pI={kernelName:ks,backendName:"webgl",kernelFunc:eB};function rB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.readSync(n.dataId),c=e.readSync(s.dataId),u=Ip(i,c,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}var mI={kernelName:Es,backendName:"webgl",kernelFunc:rB};function oB(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),a=e.readSync(n.dataId),i=v.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var fI={kernelName:$s,backendName:"webgl",kernelFunc:oB};var nB="return float(a != b);",Zh=vt({opSnippet:nB,cpuKernelImpl:KS,dtype:"bool"}),dI={kernelName:dn,backendName:"webgl",kernelFunc:Zh};function Zr(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return Kt({inputs:{x:n.complexTensorInfos.real},backend:e})}var hI={kernelName:wa,backendName:"webgl",kernelFunc:Zr};var sB="return float(int(x));";function gI(r,t){let e=new ye(r.shape,sB),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function Qh(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return Kt({inputs:{x:n},backend:e});let a=Qe(n.shape),i=Qh({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),c=Ee({inputs:{real:i,imag:a},backend:e});return a.dispose(),e.disposeIntermediateTensorInfo(i),c}if(n.dtype==="complex64"){let a=Zr({inputs:{input:n},backend:e}),i=Qh({inputs:{x:a},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(a),i}if(!y.hasEncodingLoss(n.dtype,s)){let a=Kt({inputs:{x:n},backend:e});return{dataId:a.dataId,shape:a.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let a=e.texData.get(n.dataId).values,[i,c,u]=kS(a,n.shape,n.dtype,s);return e.makeTensorInfo(i,c,u)}if(s==="int32")return gI(n,e);if(s==="bool"){let a=e.makeTensorInfo([],"bool",y.getTypedArrayFromDType("bool",1)),c=Zh({inputs:{a:n,b:a},backend:e});return e.disposeIntermediateTensorInfo(a),c}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var xI={kernelName:ao,backendName:"webgl",kernelFunc:Qh};var yI="return ceil(x);",aB=rt({opSnippet:yI,packedOpSnippet:yI,cpuKernelImpl:ES}),bI={kernelName:Ho,backendName:"webgl",kernelFunc:aB};var qp=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var Kp=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function iB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:a}=o,i;_().getBool("WEBGL_PACK_CLIP")?i=new Kp(n.shape):i=new qp(n.shape);let c=[[s],[a]];return e.runWebGLProgram(i,[n],n.dtype,c)}var CI={kernelName:qo,backendName:"webgl",kernelFunc:iB};var jp=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function TI(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function cB(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new jp(o.shape),a=[TI(o,n.complexTensorInfos.real),TI(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,a,a[0].dtype)}var SI={kernelName:Fs,backendName:"webgl",kernelFunc:cB};var Xp=class{constructor(t){this.outputShape=[],this.outputShape=v.computeOutShape(t,1),this.variableNames=t.map((a,i)=>`T${i}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let a=1;a<e.length;a++)e[a]=e[a-1]+t[a][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let a=1;a<e.length;a++){let i=e[a-1];o.push(`else if (yC < ${e[a]}) setOutput(getT${a}(yR, yC-${i}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var Zp=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=v.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=mt(n),a=qt("coords",n),i=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((g,h)=>`T${h}`);let c=new Array(t.length-1);c[0]=t[0][e];for(let g=1;g<c.length;g++)c[g]=c[g-1]+t[g][e];let u=i[e],l=i.slice(-2),p=i.join(),m=`if (${u} < ${c[0]}) {
        return getChannel(
            getT0(${p}), vec2(${l.join()}));
        }`;for(let g=1;g<c.length;g++){let h=c[g-1];m+=`
        if (${u} < ${c[g]}  && ${u} >= ${c[g-1]}) {
          return getChannel(
            getT${g}(${Yp(i,u,h)}),
            vec2(${Yp(l,u,h)}));
        }`}let f=c.length,d=c[c.length-1];m+=`
        return getChannel(
          getT${f}(${Yp(i,u,d)}),
          vec2(${Yp(l,u,d)}));`,this.userCode=`
      float getValue(${i.map(g=>"int "+g)}) {
        ${m}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${a}), 0., 0., 0.);

        ${a[n-1]} = ${a[n-1]} + 1;
        if (${a[n-1]} < ${o[n-1]}) {
          result.g = getValue(${a});
        }

        ${a[n-2]} = ${a[n-2]} + 1;
        if (${a[n-2]} < ${o[n-2]}) {
          result.a = getValue(${a});
        }

        ${a[n-1]} = ${a[n-1]} - 1;
        if (${a[n-2]} < ${o[n-2]} &&
            ${a[n-1]} < ${o[n-1]}) {
          result.b = getValue(${a});
        }
        setOutput(result);
      }
    `}};function Yp(r,t,e){let o=r.indexOf(t);return r.map((s,a)=>a===o?`${s} - ${e}`:s).join()}function ps(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return Kt({inputs:{x:n.complexTensorInfos.imag},backend:e})}var wI={kernelName:ra,backendName:"webgl",kernelFunc:ps};function _i(r,t,e){let o=r[0].dtype;if(o==="complex64"){let p=r.map(h=>Zr({inputs:{input:h},backend:e})),m=r.map(h=>ps({inputs:{input:h},backend:e})),f=_i(p,t,e),d=_i(m,t,e),g=Ee({inputs:{real:f,imag:d},backend:e});return p.forEach(h=>e.disposeIntermediateTensorInfo(h)),m.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),g}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let p=r.map(b=>{let w=[-1,y.sizeFromShape(b.shape.slice(t))];return q({inputs:{x:b},backend:e,attrs:{shape:w}})}),m=p.map(b=>({vals:e.readSync(b.dataId),shape:b.shape})),f=v.computeOutShape(p.map(b=>b.shape),1),d=p[0].shape[0]===1,g=$S(m,f,o,d),h=v.computeOutShape(r.map(b=>b.shape),t),x=e.makeTensorInfo(h,o,g);return p.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}let s=_().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(r.length>s){let p=[];for(let f=0;f<r.length;f+=s){let d=r.slice(f,f+s);p.push(_i(d,t,e))}let m=_i(p,t,e);for(let f of p)e.disposeIntermediateTensorInfo(f);return m}if(_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&r[0].shape.length>1){let p=new Zp(r.map(m=>m.shape),t);return e.runWebGLProgram(p,r,o)}let{tensors2D:a,outShape:i}=uB(r,t,e),c=new Xp(a.map(p=>p.shape)),u=e.runWebGLProgram(c,a,o);a.forEach(p=>e.disposeIntermediateTensorInfo(p));let l=q({inputs:{x:u},attrs:{shape:i},backend:e});return e.disposeIntermediateTensorInfo(u),l}function uB(r,t,e){let o=v.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>q({inputs:{x:s},attrs:{shape:[-1,y.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function Jh(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(u=>u.shape);v.assertParamsConsistent(a,s);let i=v.computeOutShape(t.map(u=>u.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let c=t.filter(u=>y.sizeFromShape(u.shape)>0);return c.length===1?Kt({inputs:{x:c[0]},backend:e}):_i(c,s,e)}var II={kernelName:As,backendName:"webgl",kernelFunc:Jh};var Di=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let a=t.padInfo.top,i=t.padInfo.left,c=t.strideHeight,u=t.strideWidth,l=t.dilationHeight,p=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4,h=t.dataFormat==="channelsLast",x=h?1:2,b=h?2:3,S=h?3:1,w="",N="";o&&(n?w=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?w=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:w=`
          float activation(float x) {
            ${o}
          }
        `,N="result = activation(result);");let $=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${w}

      const ivec2 strides = ivec2(${c}, ${u});
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${S}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${b}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${l};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${g===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${$}
        ${N}
        setOutput(result);
      }
    `}},Qp=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,c=t.dilationDepth,u=t.dilationHeight,l=t.dilationWidth,p=t.filterDepth,m=t.filterHeight,f=t.filterWidth,d=Math.floor(t.inChannels/4)*4,g=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${a}, ${i});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${c};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${u};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${l};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var Oi=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=$t(this.outputShape.length);let a=t.padInfo.left,i=t.strideWidth,c=t.dilationWidth,u=t.filterHeight,l=t.filterWidth,p=l,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<l;h++)m+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;m+=`
     for (int r = 0; r < ${u}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let h=0;h<l;h++)m+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(p+1)/2;h++){let x=h*2;if(m+=`
           xC = xCCorner + ${x*c};
           `,i===1){if(x<l&&(a%2===1?(m+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,c===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<l)){let b=a%2===0?y.nearestLargerEven(c):c;c%2===0&&a%2===1||c%2!==0&&a%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${b};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,c>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):b===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${b};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<l&&(a%2===1?(m+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<l&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<l&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<l&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<l&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",d="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${m}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${g}
         ${d}
         setOutput(result);
       }
     `}};var Jp=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=$t(this.outputShape.length);let{dataFormat:o}=e,n=Mt(),s=o==="channelsLast",a=s?1:2,i=s?2:3,c=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,u="";for(let l=0;l<=1;l++)for(let p=0;p<=1;p++)u+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${l};

          ${c}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${a}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${i}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${l*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${l*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${u}

        ${n.output} = result;
      }
    `}};function tm(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function em({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let c=r.shape,u=o.texData.get(r.dataId),l=e.inChannels,p=c[0]*c[1]*c[2],m=e.outChannels,f=e.dataFormat==="channelsLast",d=!1,g=!1,h,x=[];if(s!=null){let w=tm(s.shape,f);w!=null&&(s=q({inputs:{x:s},backend:o,attrs:{shape:w}}),x.push(s))}if(n!=null){let w=tm(n.shape,f);w!=null&&(n=q({inputs:{x:n},backend:o,attrs:{shape:w}}),x.push(n))}if(!((p===1||m===1)&&l>Xh)&&u.isPacked&&f&&u.texture!=null&&c[2]%2!==0&&y.arraysEqual(u.shape.slice(-3),c.slice(-3))){let w=c[0]*c[1]*(c[2]+1),N={dataId:r.dataId,shape:[1,w,e.inChannels],dtype:r.dtype},$=u.shape;u.shape=u.shape.slice(),u.shape[u.shape.length-2]++,y.assert(os(u.shape,N.shape),()=>`packed reshape ${u.shape} to ${N.shape} isn't free`);let R=q({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(R);let F=ls({a:N,b:R,backend:o,transposeA:d,transposeB:g,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a}),A=o.texData.get(F.dataId);y.assert(A.isPacked,()=>"batchMatMul result is expected to be packed"),u.shape=$,A.shape=e.outShape,h=Kt({inputs:{x:F},backend:o}),h.shape=e.outShape,x.push(F)}else{let w=e.outHeight*e.outWidth,N=q({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,w,e.inChannels]:[e.batchSize,e.inChannels,w]}}),$=q({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),R=ls({a:f?N:$,b:f?$:N,transposeA:!f,transposeB:g,backend:o,bias:n,activation:i,preluActivationWeights:s,leakyreluAlpha:a});h=q({inputs:{x:R},backend:o,attrs:{shape:e.outShape}}),x.push(N),x.push($),x.push(R)}for(let w of x)o.disposeIntermediateTensorInfo(w);return h}function rm({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:a=0,activation:i=null}){let{filterWidth:c,filterHeight:u,inChannels:l,outWidth:p,outHeight:m,dataFormat:f}=e,d=f==="channelsLast",g=c*u*l,h=m*p,x=[e.batchSize,g,h],b=!0,S=!1,w=[];if(s!=null){let U=tm(s.shape,d);U!=null&&(s=q({inputs:{x:s},backend:o,attrs:{shape:U}}),w.push(s))}if(n!=null){let U=tm(n.shape,d);U!=null&&(n=q({inputs:{x:n},backend:o,attrs:{shape:U}}),w.push(n))}let N=q({inputs:{x:t},backend:o,attrs:{shape:[1,g,y.sizeFromShape(t.shape)/g]}});w.push(N);let $=new Jp(x,e),R=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],F=o.runWebGLProgram($,[r],"float32",R),A=q({inputs:{x:F},backend:o,attrs:{shape:x}});w.push(F),w.push(A);let D=n!=null,O=s!=null,L=i==="leakyrelu",B=i?Yr(i,!0):null,V=new Ai(d?A.shape:N.shape,d?N.shape:A.shape,d?[e.batchSize,h,e.outChannels]:[e.batchSize,e.outChannels,h],b,S,D,B,O,L),M=d?[A,N]:[N,A];if(n&&M.push(n),O&&M.push(s),L){let U=o.makeTensorInfo([],"float32",y.createScalarValue(a,"float32"));M.push(U),w.push(U)}let W=o.runWebGLProgram(V,M,"float32"),G=q({inputs:{x:W},backend:o,attrs:{shape:e.outShape}});w.push(W);for(let U of w)o.disposeIntermediateTensorInfo(U);return G}function lB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:c,dilations:u,dimRoundingMode:l}=o,p=v.convertConv2DDataFormat(c),m=v.computeConv2DInfo(n.shape,s.shape,a,u,i,l,!1,p),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=em({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&p==="channelsLast"&&_().getBool("WEBGL_EXP_CONV")){let g=new Oi(m),h=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(g,[n,s],"float32",h)}else if(_().getBool("WEBGL_CONV_IM2COL"))f=rm({x:n,filter:s,convInfo:m,backend:e});else{let g=new Di(m);f=e.runWebGLProgram(g,[n,s],"float32")}let d=q({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),d}var vI={kernelName:_s,backendName:"webgl",kernelFunc:lB};var om=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              if (${a}) {
                float dyValue = getDy(b, yR, yC, d2);
                float xValue = getX(b, xR, xC, d1);
                dotProd += (xValue * dyValue);
              } else {
                float dyValue = getDy(b, d2, yR, yC);
                float xValue = getX(b, d1, xR, xC);
                dotProd += (xValue * dyValue);
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},nm=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=t.dataFormat==="channelsLast",i=e-1-t.padInfo.top,c=o-1-t.padInfo.left,u=a?1:2,l=a?2:3,p=a?3:1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${u}], coords[${l}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${a}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},sm=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,a=t.padInfo.top,i=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${a};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${i};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},am=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,a=t.strideHeight,i=t.strideWidth,c=e-1-t.padInfo.front,u=o-1-t.padInfo.top,l=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${c}, ${u}, ${l});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${a}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${i}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function pB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:c,dimRoundingMode:u,filterShape:l}=o,p=v.convertConv2DDataFormat(c),m=v.computeConv2DInfo(n.shape,l,a,1,i,u,!1,p),f=new om(m);return e.runWebGLProgram(f,[n,s],"float32")}var NI={kernelName:Ds,backendName:"webgl",kernelFunc:pB};function mB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:c,dataFormat:u,dimRoundingMode:l}=o,p=v.convertConv2DDataFormat(u),m=v.computeConv2DInfo(a,s.shape,i,1,c,l,!1,p),f=new nm(m);return e.runWebGLProgram(f,[n,s],"float32")}var kI={kernelName:Os,backendName:"webgl",kernelFunc:mB};function fB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c}=o,u=v.computeConv3DInfo(n.shape,s.shape,a,c,i),l=new Qp(u);return e.runWebGLProgram(l,[n,s],"float32")}var EI={kernelName:Ps,backendName:"webgl",kernelFunc:fB};function dB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:c}=o,u=v.computeConv3DInfo(n.shape,c,a,1,i),l=new sm(u);return e.runWebGLProgram(l,[n,s],"float32")}var $I={kernelName:eu,backendName:"webgl",kernelFunc:dB};function hB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:c}=o,u=v.computeConv3DInfo(c,s.shape,i,1,a),l=new am(u);return e.runWebGLProgram(l,[n,s],"float32")}var RI={kernelName:Ls,backendName:"webgl",kernelFunc:hB};var gB=ir+`
  return cos(x);
`,xB=rt({opSnippet:gB}),FI={kernelName:"Cos",backendName:"webgl",kernelFunc:xB};var yB=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,bB=rt({opSnippet:yB}),AI={kernelName:Ko,backendName:"webgl",kernelFunc:bB};var im=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[a,i,c,u]=t,[l]=e,[p,m]=o;this.outputShape=[l,p,m,u];let f=n==="bilinear"?1:0,[d,g]=[`${i-1}.0`,`${c-1}.0`],[h,x,b]=p>1?[`${(i-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[S,w,N]=m>1?[`${(c-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${S});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${a}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${w};

        float in_y = ${b};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${N};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var CB=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:c,extrapolationValue:u}=o,l=new im(n.shape,s.shape,i,c,u);return e.runWebGLProgram(l,[n,s,a],"float32")},_I={kernelName:Vs,backendName:"webgl",kernelFunc:CB};var ms;(function(r){r.Prod="*",r.Sum="+"})(ms||(ms={}));var Bc=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,a=this.op===ms.Prod?"1.0":"0.0",i=o?a:`getX(${DI(s,"coords",this.op)})`,c=this.outputShape[this.outputShape.length-1],u="",l="";o?(u=n?`end != ${c-1}`:"end != 0",l=n?"end + 1":"end - 1"):(u=n?`end + pow2 < ${c}`:"end >= pow2",l=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${mt(s)} coords = getOutputCoords();
        int end = ${OI(s,"coords",this.op)};
        float val = ${i};
        int pow2 = int(pow(2.0, index));
        if (${u}) {
          int idx = ${l};
          ${OI(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${DI(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function DI(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function OI(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function cm(r,t,e,o,n,s){let a=t.shape.length,i=v.getAxesPermutation([o],a),c=t;i!=null&&(c=Dt({inputs:{x:t},backend:e,attrs:{perm:i}}));let u=v.getInnerMostAxes(1,a)[0];if(u!==a-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let l=c.shape[u],p=Kt({inputs:{x:c},backend:e});for(let m=0;m<=Math.ceil(Math.log2(l))-1;m++){let f=new Bc(r,c.shape,!1,s),d=[[m]],g=p;p=e.runWebGLProgram(f,[p],p.dtype,d),e.disposeIntermediateTensorInfo(g)}if(n){let m=new Bc(r,c.shape,n,s),f=p;p=e.runWebGLProgram(m,[p],p.dtype),e.disposeIntermediateTensorInfo(f)}if(i!=null){let m=v.getUndoAxesPermutation(i),f=Dt({inputs:{x:p},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(c),f}return p}function TB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return cm(ms.Prod,n,e,s,a,i)}var PI={kernelName:Bs,backendName:"webgl",kernelFunc:TB};function SB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;return cm(ms.Sum,n,e,s,a,i)}var LI={kernelName:Ms,backendName:"webgl",kernelFunc:SB};function wB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let c=e.readSync(n.dataId),u=e.readSync(s.dataId),l=Ip(c,u,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}else if(n.shape.length===2){let c=e.bufferSync(n),u=e.bufferSync(s),l=NS(c,u,a,i);return e.makeTensorInfo(l.shape,s.dtype,l.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var BI={kernelName:Us,backendName:"webgl",kernelFunc:wB};var um=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function IB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o,i=n.shape[0],c=a==="NHWC"?n.shape[1]:n.shape[2],u=a==="NHWC"?n.shape[2]:n.shape[3],l=a==="NHWC"?n.shape[3]:n.shape[1],p=c*s,m=u*s,f=l/(s*s),d=a==="NHWC"?[i,p,m,f]:[i,f,p,m],g=new um(d,s,a);return e.runWebGLProgram(g,[n],n.dtype)}var MI={kernelName:zs,backendName:"webgl",kernelFunc:IB};var Pi=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=$t(this.outputShape.length);let a=t.filterHeight,i=t.filterWidth,c=t.outChannels/t.inChannels,u="",l="";o&&(n?u=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?u=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:u=`
          float activation(float x) {
            ${o}
          }
        `,l="result = activation(result);");let p=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${u}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${c};
        int q = d2 - d1 * ${c};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${a}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${i}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${l}
        setOutput(result);
      }
    `}};var Li=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=$t(this.outputShape.length);let a=t.outChannels/t.inChannels,i=t.padInfo.left,c=t.strideWidth,u=t.dilationWidth,l=t.filterHeight,p=t.filterWidth,m=p,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${l}; r++) {
      `;for(let x=0;x<p;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
          xC = xCCorner + ${b*u};
          `,c===1){if(b<p&&(i%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }
              `,u===1&&b>0?f+=`
                xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                  } else {
                    xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xC${b} = xTexelC${b};
                `,b+1<p)){let S=i%2===0?y.nearestLargerEven(u):u;u%2===0&&i%2===1||u%2!==0&&i%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${S};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                    xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${b+1}.zw = vec2(0.0);
                    }
                    xTexelC${b+1}Ready = 1;
                  }
                  `,u>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                    } else {
                     xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                    }
                    `:f+=`
                    xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                    `):S===1?f+=`
                    xC${b+1} = xTexelC${b};
                    `:f+=`
                    xCOffset = xC + ${S};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                      xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${b+1}.zw = vec2(0.0);
                      }
                      xTexelC${b+1}Ready = 1;
                    }

                    xC${b+1} = xTexelC${b+1};
                    `}}else b<p&&(i%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.0);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
              `,b+1<p&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(
                  xTexelC${b}.xy, xTexelC${b+1}.xy);
              `,b+1<p&&(f+=`
                  xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                `)));b<p&&(f+=`
            wTexel = getW(r, ${b}, d1, q);
            dotProd += xC${b} * vec4(wTexel.xz, wTexel.xz);
          `,b+1<p&&(f+=`
              wTexel = getW(r, ${b+1}, d1, q);
              dotProd += xC${b+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let d="",g="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,g="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${a};
        int q = d2 - d1 * ${a};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${g}
        setOutput(result);
      }
    `}};function vB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c,dimRoundingMode:u}=o,l=c;l==null&&(l=[1,1]),y.assert(v.eitherStridesOrDilationsAreOne(a,l),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${l}'`);let p=v.computeConv2DInfo(n.shape,s.shape,a,l,i,u,!0),m;_().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?m=new Li(p):m=new Pi(p);let f=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var VI={kernelName:Ws,backendName:"webgl",kernelFunc:vB};var lm=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,a=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${a} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},pm=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,a=e-1-t.padInfo.top,i=o-1-t.padInfo.left,c=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${i});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${c}; dm++) {
              int d2 = d1 * ${c} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function NB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:u,filterShape:l}=o,p=v.computeConv2DInfo(n.shape,l,a,i,c,u,!0),m=new lm(p);return e.runWebGLProgram(m,[n,s],"float32")}var UI={kernelName:Gs,backendName:"webgl",kernelFunc:NB};function kB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:u,inputShape:l}=o,p=v.computeConv2DInfo(l,s.shape,a,i,c,u,!0),m=new pm(p);return e.runWebGLProgram(m,[n,s],"float32")}var zI={kernelName:Hs,backendName:"webgl",kernelFunc:kB};var mm=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function EB(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=y.sizeFromShape(o.shape),a=q({inputs:{x:o},backend:e,attrs:{shape:[s]}}),i=new mm(s),c=e.runWebGLProgram(i,[a],a.dtype),u=q({inputs:{x:c},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(c),u}var WI={kernelName:qs,backendName:"webgl",kernelFunc:EB};var fm=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:a,filterHeight:i,filterWidth:c,dilationHeight:u,dilationWidth:l}=t,{top:p,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${a});
      const ivec2 pads = ivec2(${p}, ${m});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${i}; h++) {
          int hIn = hBeg + h * ${u};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${c}; w++) {
              int wIn = wBeg + w * ${l};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function $B(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c}=o,u=v.computeDilation2DInfo(n.shape,s.shape,a,i,"NHWC",c),l,p=new fm(u);l=e.runWebGLProgram(p,[n,s],"float32");let m=q({inputs:{x:l},backend:e,attrs:{shape:u.outShape}});return e.disposeIntermediateTensorInfo(l),m}var GI={kernelName:Ks,backendName:"webgl",kernelFunc:$B};function RB(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:c}=v.decodeEinsumEquation(n,s.length);v.checkEinsumDimSizes(a.length,c,s);let{path:u,steps:l}=v.getEinsumComputePath(i,c),p=l.length,m=null,f=a.length,d=[];for(let g=0;g<p;++g){for(let h of l[g]){let{permutationIndices:x,expandDims:b}=v.getEinsumPermutation(f,c[h]),S;v.isIdentityPermutation(x)?S=s[h]:(S=Dt({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(S));let w=S.shape.slice();for(let N=0;N<b.length;++N)w.splice(b[N],0,1);y.arraysEqual(S.shape,w)||(S=q({inputs:{x:S},backend:e,attrs:{shape:w}}),d.push(S)),m===null?m=S:(m=Pc({inputs:{a:S,b:m},backend:e}),d.push(m))}g<p-1&&(u[g]>=0&&(m=us({inputs:{x:m},backend:e,attrs:{axis:u[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var HI={kernelName:js,backendName:"webgl",kernelFunc:RB};var FB="return (x >= 0.0) ? x : (exp(x) - 1.0);",AB=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,_B=rt({opSnippet:FB,packedOpSnippet:AB}),qI={kernelName:"Elu",backendName:"webgl",kernelFunc:_B};var DB="return (b >= 1.0) ? a : a * (b + 1.0);",OB=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,PB=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=_().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new ar(OB,o.shape,n.shape):new qe(DB,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},KI={kernelName:ru,backendName:"webgl",kernelFunc:PB};var LB=`
  return vec4(equal(a, b));
`,BB="return float(a == b);",MB=vt({opSnippet:BB,packedOpSnippet:LB,dtype:"bool",cpuKernelImpl:RS}),jI={kernelName:Xo,backendName:"webgl",kernelFunc:MB};var VB=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${v.ERF_P};
  float a1 = ${v.ERF_A1};
  float a2 = ${v.ERF_A2};
  float a3 = ${v.ERF_A3};
  float a4 = ${v.ERF_A4};
  float a5 = ${v.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,UB=rt({opSnippet:VB}),XI={kernelName:"Erf",backendName:"webgl",kernelFunc:UB};var zB=ir+`
  return exp(x);
`,WB=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,tg=rt({opSnippet:zB,packedOpSnippet:WB,cpuKernelImpl:FS,dtype:"float32"}),YI={kernelName:"Exp",backendName:"webgl",kernelFunc:tg};function dm(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,a=s.shape.length,i=s.shape.slice(),c=n;return n<0&&(y.assert(-(a+1)<=n,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),c=a+n+1),i.splice(c,0,1),q({inputs:{x:s},backend:o,attrs:{shape:i}})}var ZI={kernelName:Xs,backendName:"webgl",kernelFunc:dm};var QI="return exp(x) - 1.0;",GB=rt({opSnippet:QI,packedOpSnippet:QI,cpuKernelImpl:AS}),JI={kernelName:Yo,backendName:"webgl",kernelFunc:GB};var Mc=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,a=o?`${n}.0`:"1.0",i;if(t==="real")i="return real * expR - imag * expI;";else if(t==="imag")i="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${i}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${a};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function hm(r,t,e){let o=e.texData.get(r.dataId),n=y.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],a=n/s,i=q({inputs:{x:r},backend:e,attrs:{shape:[a,s]}}),c=i.shape,u=new Mc("real",c,t),l=new Mc("imag",c,t),p=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:c},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:c}],m=e.runWebGLProgram(u,p,"float32"),f=e.runWebGLProgram(l,p,"float32"),d=Ee({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let g=q({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(d),g}function HB(r){let{inputs:t,backend:e}=r,{input:o}=t;return hm(o,!1,e)}var tv={kernelName:"FFT",backendName:"webgl",kernelFunc:HB};var gm=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Qr(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||y.inferDtype(n),s==="string"){let a=y.getArrayFromDType(s,y.sizeFromShape(o));return a.fill(n),t.makeTensorInfo(o,s,a)}else{let a=new gm(o,n),i=[[n]];return t.runWebGLProgram(a,[],s,i)}}var ev={kernelName:Ys,backendName:"webgl",kernelFunc:Qr};var xm=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var rv={kernelName:Zs,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new xm(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var ov="return floor(x);",qB=rt({opSnippet:ov,packedOpSnippet:ov,cpuKernelImpl:_S}),nv={kernelName:Zo,backendName:"webgl",kernelFunc:qB};var KB=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,jB=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,XB=vt({opSnippet:KB,packedOpSnippet:jB,dtype:"int32"}),sv={kernelName:Qo,backendName:"webgl",kernelFunc:XB};var ym=class{constructor(t){this.variableNames=["A"];let e=Mt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var bm=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=Mt(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var av={kernelName:Gg,backendName:"webgl",kernelFunc:YB},Bi,eg=_().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function YB(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,a=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,i=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[c,u]=a?[n.videoWidth,n.videoHeight]:[n.width,n.height],l=[u,c],p=[u,c,s];if(i||a){let g=_().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(Bi==null||g!==eg)&&(eg=g,Bi=document.createElement("canvas").getContext("2d",{willReadFrequently:eg})),Bi.canvas.width=c,Bi.canvas.height=u,Bi.drawImage(n,0,0,c,u),n=Bi.canvas}let m=e.makeTensorInfo(l,"int32");e.texData.get(m.dataId).usage=fe.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=_().getBool("WEBGL_PACK")?new bm(p):new ym(p),d=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),d}function ZB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:u,dataFormat:l,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=v.convertConv2DDataFormat(l),h=v.computeConv2DInfo(n.shape,s.shape,c,p,u,m,!1,g),x,b=[],S=a!=null,w=i!=null,N=f==="leakyrelu",$=()=>{let F=[n,s],A=(D,O)=>{if(O==="NCHW"&&D.shape.length===1&&D.shape[0]!==1){let L=q({inputs:{x:D},backend:e,attrs:{shape:[D.shape[0],1,1]}});return b.push(L),L}return D};if(S&&F.push(A(a,l)),w&&F.push(A(i,l)),N){let D=e.makeTensorInfo([],"float32",y.createScalarValue(d,"float32"));F.push(D),b.push(D)}return F};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))x=em({x:n,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else if(h.strideWidth<=2&&g==="channelsLast"&&_().getBool("WEBGL_EXP_CONV")){let F=f?Yr(f,!0):null,A=new Oi(h,S,F,w,N),D=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],O=$();x=e.runWebGLProgram(A,O,"float32",D)}else if(_().getBool("WEBGL_CONV_IM2COL"))x=rm({x:n,filter:s,convInfo:h,backend:e,bias:a,activation:f,preluActivationWeights:i,leakyreluAlpha:d});else{let F=f?Yr(f,!1):null,A=new Di(h,S,F,w,N),D=$();x=e.runWebGLProgram(A,D,"float32")}let R=q({inputs:{x},backend:e,attrs:{shape:h.outShape}});return b.push(x),b.forEach(F=>e.disposeIntermediateTensorInfo(F)),R}var iv={kernelName:Rn,backendName:"webgl",kernelFunc:ZB};function QB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:u,dilations:l,dimRoundingMode:p,activation:m,leakyreluAlpha:f}=o,d=[],g=l;g==null&&(g=[1,1]),y.assert(v.eitherStridesOrDilationsAreOne(c,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${c} and dilations '${g}'`);let h=v.computeConv2DInfo(n.shape,s.shape,c,g,u,p,!0),x=_().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,b=m?Yr(m,x):null,S=[n,s],w=a!=null,N=i!=null,$=m==="leakyrelu";if(w&&S.push(a),N&&S.push(i),$){let D=e.makeTensorInfo([],"float32",y.createScalarValue(f,"float32"));S.push(D),d.push(D)}let R;x?R=new Li(h,w,b,N,$):R=new Pi(h,w,b,N,$);let F=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],A=e.runWebGLProgram(R,S,"float32",F);return d.forEach(D=>e.disposeIntermediateTensorInfo(D)),A}var cv={kernelName:Fn,backendName:"webgl",kernelFunc:QB};var Cm=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=mt(o.length),a=`
    int index;`;for(let i=0;i<this.sliceDim;i++)a+=`
          index = round(getIndices(coords[0], ${i}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[i]};
          flattenIndex += index * ${this.strides[i]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${a}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function JB(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,a=s[s.length-1],i=y.sizeFromShape(o.shape),[c,u,l,p]=v.prepareAndValidate(o,n),m=q({inputs:{x:n},backend:e,attrs:{shape:[u,a]}}),f=q({inputs:{x:o},backend:e,attrs:{shape:[y.sizeFromShape(o.shape)/l,l]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),b=e.bufferSync(o),S=DS(x,b,o.dtype,u,a,l,p,o.shape,i);return e.makeTensorInfo(c,o.dtype,S.values)}let d=new Cm(a,p,[u,l],o.shape),g=e.runWebGLProgram(d,[f,m],f.dtype),h=q({inputs:{x:g},backend:e,attrs:{shape:c}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(g),h}var uv={kernelName:ta,backendName:"webgl",kernelFunc:JB};var Tm=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=mt(this.rank),n=tM(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function tM(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function rg(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o,c=y.parseAxisParam(a,n.shape)[0];if(_().get("DEBUG")){let b=e.readSync(s.dataId),S=n.shape[c];for(let w=0;w<b.length;++w){let N=b[w];y.assert(N<=S-1&&N>=0,()=>`GatherV2: the index value ${N} is not in [0, ${S-1}]`)}}let u=v.segment_util.collectGatherOpShapeInfo(n,s,c,i),l=y.sizeFromShape(s.shape),p=[],m=q({inputs:{x:n},backend:e,attrs:{shape:[u.batchSize,u.outerSize,u.dimSize,u.sliceSize]}}),f=q({inputs:{x:s},backend:e,attrs:{shape:[u.batchSize,l/u.batchSize]}});p.push(m),p.push(f);let d=[u.batchSize,u.outerSize,l/u.batchSize,u.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let b=e.bufferSync(f),S=e.bufferSync(m),w=OS(S,b,d);return p.forEach(N=>e.disposeIntermediateTensorInfo(N)),e.makeTensorInfo(u.outputShape,w.dtype,w.values)}let g=new Tm(m.shape,d),h=e.runWebGLProgram(g,[m,f],m.dtype);p.push(h);let x=q({inputs:{x:h},backend:e,attrs:{shape:u.outputShape}});return p.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}var lv={kernelName:Js,backendName:"webgl",kernelFunc:rg};var eM="return float(a > b);",rM=`
  return vec4(greaterThan(a, b));
`,oM=vt({opSnippet:eM,packedOpSnippet:rM,cpuKernelImpl:PS,dtype:"bool"}),pv={kernelName:Jo,backendName:"webgl",kernelFunc:oM};var nM="return float(a >= b);",sM=`
  return vec4(greaterThanEqual(a, b));
`,aM=vt({opSnippet:nM,packedOpSnippet:sM,dtype:"bool",cpuKernelImpl:LS}),mv={kernelName:tn,backendName:"webgl",kernelFunc:aM};function iM(r){let{inputs:t,backend:e}=r,{input:o}=t;return hm(o,!0,e)}var fv={kernelName:ea,backendName:"webgl",kernelFunc:iM};var cM="return float(!isnan(x) && !isinf(x));",uM=rt({opSnippet:cM,dtype:"bool"}),dv={kernelName:en,backendName:"webgl",kernelFunc:uM};var lM="return float(isinf(x));",pM=rt({opSnippet:lM,dtype:"bool"}),hv={kernelName:rn,backendName:"webgl",kernelFunc:pM};var mM="return float(isnan(x));",fM=rt({opSnippet:mM,dtype:"bool"}),gv={kernelName:on,backendName:"webgl",kernelFunc:fM};var dM="return float(a < b);",hM=`
  return vec4(lessThan(a, b));
`,gM=vt({opSnippet:dM,packedOpSnippet:hM,cpuKernelImpl:BS,dtype:"bool"}),xv={kernelName:nn,backendName:"webgl",kernelFunc:gM};var xM="return float(a <= b);",yM=`
  return vec4(lessThanEqual(a, b));
`,bM=vt({opSnippet:xM,packedOpSnippet:yM,cpuKernelImpl:MS,dtype:"bool"}),yv={kernelName:sn,backendName:"webgl",kernelFunc:bM};function CM(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=VS(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var bv={kernelName:na,backendName:"webgl",kernelFunc:CM};var TM=ir+`
  return x < 0.0 ? 0./0. : log(x);
`,SM=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,wM=rt({opSnippet:TM,packedOpSnippet:SM,cpuKernelImpl:US}),Cv={kernelName:"Log",backendName:"webgl",kernelFunc:wM};var IM=ir+`
  return log(1.0 + x);
`,vM=rt({opSnippet:IM}),Tv={kernelName:an,backendName:"webgl",kernelFunc:vM};var NM="return float(a >= 1.0 && b >= 1.0);",kM=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,EM=vt({opSnippet:NM,packedOpSnippet:kM,dtype:"bool"}),Sv={kernelName:cn,backendName:"webgl",kernelFunc:EM};var $M="return float(!(x >= 1.0));",RM=rt({opSnippet:$M}),wv={kernelName:un,backendName:"webgl",kernelFunc:RM};var FM="return float(a >= 1.0 || b >= 1.0);",AM=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,_M=vt({opSnippet:FM,packedOpSnippet:AM,dtype:"bool"}),Iv={kernelName:ln,backendName:"webgl",kernelFunc:_M};var Sm=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let a=e,i=t[3]-1;this.outputShape=t;let c,u=`float(${o}) + float(${n}) * sum`;s===.5?c=`inversesqrt(${u})`:s===1?c=`1.0/(${u})`:c=`exp(log(${u}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${a}; j <= ${a}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${i}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${c};
        setOutput(val);
      }
    `}};var wm=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let a=e,i=t[3]-1;this.outputShape=t;let c,u=`float(${o}) + float(${n}) * sum`;s===.5?c=`inversesqrt(${u})`:s===1?c=`1.0/(${u})`:c=`exp(log(${u}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${a};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${a}; j <= ${a}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${i}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${c};
        setOutput(result);
      }
    `}};var DM=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:c}=o,u=_().getBool("WEBGL_PACK_NORMALIZATION")?new wm(n.shape,s,a,i,c):new Sm(n.shape,s,a,i,c);return e.runWebGLProgram(u,[n],n.dtype)},vv={kernelName:"LRN",backendName:"webgl",kernelFunc:DM};var Im=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b ,r ,c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var OM=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:c,alpha:u,beta:l}=o,p=new Im(n.shape,i,c,u,l);return e.runWebGLProgram(p,[n,s,a],n.dtype)},Nv={kernelName:ou,backendName:"webgl",kernelFunc:OM};function kv(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=q({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),c=Le(i,r.dtype,"max",o),u=q({inputs:{x:c},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(c),u}function og(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),u=c,l=v.getAxesPermutation(u,i),p=l!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(p){if(m){let S=e.texData.get(f.dataId).values,w=new Array(i);for(let R=0;R<w.length;R++)w[R]=n.shape[l[R]];let N=is(S,n.shape,n.dtype,l,w);f=e.makeTensorInfo(w,n.dtype);let $=e.texData.get(f.dataId);$.values=N}else f=$o(n,l,e);u=v.getInnerMostAxes(u.length,i)}v.assertAxesAreInnerMostDims("max",u,i);let[d,g]=v.computeOutAndReduceShapes(f.shape,u),h=d;a&&(h=v.expandShapeToKeepDim(d,c));let x;if(m){let S=e.texData.get(f.dataId).values,w=zS(S,y.sizeFromShape(g),h,n.dtype);x=e.makeTensorInfo(h,n.dtype);let N=e.texData.get(x.dataId);N.values=w}else x=kv(f,g,h,e);return p&&e.disposeIntermediateTensorInfo(f),x}var Ev={kernelName:"Max",backendName:"webgl",kernelFunc:og};var PM=Fi+`
  return max(a, b);
`,LM=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Or+`
  return result;
`,BM=vt({opSnippet:PM,packedOpSnippet:LM,cpuKernelImpl:WS}),$v={kernelName:pn,backendName:"webgl",kernelFunc:BM};function MM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;_r(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,u=1;y.assert(v.eitherStridesOrDilationsAreOne(a,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let l=v.computePool2DInfo(n.shape,s,a,u,i,c);if(l.filterWidth===1&&l.filterHeight===1&&y.arraysEqual(l.inShape,l.outShape))return Kt({inputs:{x:n},backend:e});let p=new yr(l,"max",!1);return e.runWebGLProgram(p,[n],n.dtype)}var Rv={kernelName:sa,backendName:"webgl",kernelFunc:MM};function VM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dataFormat:c,dimRoundingMode:u}=o,l=[1,1,1],p=v.computePool3DInfo(n.shape,s,a,l,i,u,c),m=new Ro(p,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var Fv={kernelName:aa,backendName:"webgl",kernelFunc:VM};var vm=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,a=t.effectiveFilterWidth,i=s-1-t.padInfo.top,c=a-1-t.padInfo.left,u=s*a-1;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${c});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${a}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${u} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${a} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Nm=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,a=t.dilationHeight,i=t.dilationWidth,c=t.effectiveFilterDepth,u=t.effectiveFilterHeight,l=t.effectiveFilterWidth,p=c-1-t.padInfo.front,m=u-1-t.padInfo.top,f=l-1-t.padInfo.left,d=c*u*l-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${f});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${c};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${u};
              wR += ${a}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${l};
                wC += ${i}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${u} * ${l} +
                  wR * ${l} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function UM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s,{filterSize:i,strides:c,pad:u,dimRoundingMode:l}=o,p=[1,1,1],m=v.computePool3DInfo(a.shape,i,c,p,u,l),f=new Ro(m,"max",!0),d=e.runWebGLProgram(f,[a],a.dtype),g=new Nm(m),h=e.runWebGLProgram(g,[n,d],a.dtype);return e.disposeIntermediateTensorInfo(d),h}var Av={kernelName:su,backendName:"webgl",kernelFunc:UM};function zM(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;_r([s,a],"maxPoolGrad");let{filterSize:c,strides:u,pad:l,dimRoundingMode:p}=o,m=v.computePool2DInfo(i.shape,c,u,1,l,p),f=!0,d=new yr(m,"max",f),g=e.runWebGLProgram(d,[i],i.dtype),h=new vm(m),x=e.runWebGLProgram(h,[n,g],i.dtype);return e.disposeIntermediateTensorInfo(g),x}var _v={kernelName:nu,backendName:"webgl",kernelFunc:zM};function Dv(r,t,e,o){let n=new yr(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new yr(e,"max",!0,!0,t);let a=o.runWebGLProgram(n,[r],"float32");return[s,a]}var Ov={kernelName:ia,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,c=e;y.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let u=[1,1];y.assert(v.eitherStridesOrDilationsAreOne(s,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${u}'`);let l=v.computePool2DInfo(o.shape,n,s,u,a),[p,m]=Dv(o,i,l,c);return[p,m]}};function Pv(r,t,e,o){let n=y.sizeFromShape(t),a=y.sizeFromShape(r.shape)/n,i=q({inputs:{x:r},attrs:{shape:[a,n]},backend:o}),c=Le(i,"float32","mean",o),u=q({inputs:{x:c},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(i),o.disposeIntermediateTensorInfo(c),u}var Lv={kernelName:ca,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,a=e,i=o.shape.length,c=y.parseAxisParam(s,o.shape),u=c,l=v.getAxesPermutation(u,i),p=l!=null,m=a.shouldExecuteOnCPU([o]),f=[],d=o;if(p){if(m){let w=a.texData.get(d.dataId).values,N=new Array(i);for(let F=0;F<N.length;F++)N[F]=o.shape[l[F]];let $=is(w,o.shape,o.dtype,l,N);d=a.makeTensorInfo(N,o.dtype);let R=a.texData.get(d.dataId);R.values=$}else d=$o(o,l,a);f.push(d),u=v.getInnerMostAxes(u.length,i)}v.assertAxesAreInnerMostDims("sum",u,i);let[g,h]=v.computeOutAndReduceShapes(d.shape,u),x=g;n&&(x=v.expandShapeToKeepDim(g,c));let b=Pv(d,h,x,a);for(let S of f)a.disposeIntermediateTensorInfo(S);return b}};function WM(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=y.parseAxisParam(s,n.shape),u=c,l=v.getAxesPermutation(u,i),p=n;l!=null&&(p=Dt({inputs:{x:n},backend:e,attrs:{perm:l}}),u=v.getInnerMostAxes(u.length,n.shape.length)),v.assertAxesAreInnerMostDims("min",u,i);let[m,f]=v.computeOutAndReduceShapes(p.shape,u),d=y.sizeFromShape(f),g=q({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),h=Le(g,g.dtype,"min",e),x;if(a){let b=v.expandShapeToKeepDim(m,c);x=q({inputs:{x:h},backend:e,attrs:{shape:b}})}else x=q({inputs:{x:h},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(h),l!=null&&e.disposeIntermediateTensorInfo(p),x}var Bv={kernelName:"Min",backendName:"webgl",kernelFunc:WM};var GM=Fi+`
  return min(a, b);
`,HM=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Or+`
  return result;
`,qM=vt({opSnippet:GM,packedOpSnippet:HM,cpuKernelImpl:GS}),Mv={kernelName:mn,backendName:"webgl",kernelFunc:qM};var km=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((l,p)=>l[0]+t[p]+l[1]);let n=t.length,s=mt(n),a=e.map(l=>l[0]).join(","),i=e.map((l,p)=>l[0]+t[p]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),u=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${u};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${u};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${u};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${u};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${c}));
      }
    `}};var Em=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,g)=>d[0]+t[g]+d[1]);let n=t.length,s=mt(n),a=e.map(d=>d[0]).join(","),i=e.map((d,g)=>d[0]+t[g]).join(","),c=qt("rc",n),u=qt("source",n),l=`${c[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${u.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${u.join()}), ${p});
        ${c[n-1]} += 1;
        if(${l}) {
          ${d}
          result[1] = getChannel(getX(${u.join()}), ${p});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${u.join()}), ${p});
        ${c[n-1]} += 1;
        if(${l}) {
          ${d}
          result[1] = getChannel(getX(${u.join()}), ${p});
        }
        rc = outputLoc;
        ${c[n-2]} += 1;
        if(${c[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${u.join()}), ${p});
          ${c[n-1]} += 1;
          if(${l}) {
            ${d}
            result[3] = getChannel(getX(${u.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var KM=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,a=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Em(o.shape,n,s):new km(o.shape,n,s);return t.runWebGLProgram(a,[o],o.dtype)},Vv={kernelName:ua,backendName:"webgl",kernelFunc:KM};var jM=`if (b == 0.0) return NAN;
  return mod(a, b);`,XM=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Or+`
  return result;
`,YM=vt({opSnippet:jM,packedOpSnippet:XM}),Uv={kernelName:"Mod",backendName:"webgl",kernelFunc:YM};var $m=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var ZM=`
if (a == b) {
  return 1.0;
};
return a / b;`,QM=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,ng=vt({opSnippet:ZM,packedOpSnippet:QM,checkOutOfBounds:!0}),zv={kernelName:jo,backendName:"webgl",kernelFunc:ng};var Wv="return a - b;",sg=vt({opSnippet:Wv,packedOpSnippet:Wv,supportsComplex:!0,cpuKernelImpl:uw}),Gv={kernelName:"Sub",backendName:"webgl",kernelFunc:sg};function ag(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=y.parseAxisParam([s],n.shape),i=og({inputs:{x:n},backend:e,attrs:{reductionIndices:a,keepDims:!1}}),c=v.expandShapeToKeepDim(i.shape,a),u=q({inputs:{x:i},backend:e,attrs:{shape:c}}),l=sg({inputs:{a:n,b:u},backend:e}),p=tg({inputs:{x:l},backend:e}),m=us({inputs:{x:p},backend:e,attrs:{axis:a,keepDims:!1}}),f=q({inputs:{x:m},backend:e,attrs:{shape:c}}),d=ng({inputs:{a:p,b:f},backend:e});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),d}var Hv={kernelName:Da,backendName:"webgl",kernelFunc:ag};function JM(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o,c=i?n:ag({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),u=c.shape[0],l=c.shape[1],p=new $m(u,l,s),m=[[a]],f=e.runWebGLProgram(p,[c],"int32",m);return i||e.disposeIntermediateTensorInfo(c),f}var qv={kernelName:la,backendName:"webgl",kernelFunc:JM};var tV=ee+`
  return -x;
`,eV=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function rV(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[a,i]=qS(s.values,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,a)}let n;return _().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new He(o.shape,eV):n=new ye(o.shape,tV),e.runWebGLProgram(n,[o],o.dtype)}var Kv={kernelName:"Neg",backendName:"webgl",kernelFunc:rV};var oV=me.nonMaxSuppressionV3Impl;function nV(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c}=o,u=e.readSync(n.dataId),l=e.readSync(s.dataId),{selectedIndices:p}=oV(u,l,a,i,c);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var jv={kernelName:pa,backendName:"webgl",kernelFunc:nV};var sV=me.nonMaxSuppressionV4Impl;function aV(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,padToMaxOutputSize:u}=o,l=e.readSync(n.dataId),p=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=sV(l,p,a,i,c,u);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var Xv={kernelName:ma,backendName:"webgl",kernelFunc:aV};var iV=me.nonMaxSuppressionV5Impl;function cV(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,softNmsSigma:u}=o,l=e.readSync(n.dataId),p=e.readSync(s.dataId),m=a,f=i,d=c,g=u,{selectedIndices:h,selectedScores:x}=iV(l,p,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var Yv={kernelName:fa,backendName:"webgl",kernelFunc:cV};var Rm=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var uV=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:c}=o,u=y.sizeFromShape(n.shape),l=new Rm(u,a,i,c),p=q({inputs:{x:n},backend:e,attrs:{shape:[u]}}),m=e.runWebGLProgram(l,[p],s);e.disposeIntermediateTensorInfo(p);let f=[...n.shape,a],d=q({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),d},Zv={kernelName:ha,backendName:"webgl",kernelFunc:uV};function Vc(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=Zr({inputs:{input:o},backend:e}),s=Vc({inputs:{x:n},backend:e}),a=ps({inputs:{input:o},backend:e}),i=Vc({inputs:{x:a},backend:e}),c=Ee({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return Qr({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var Qv={kernelName:Xa,backendName:"webgl",kernelFunc:Vc};function Jv(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=Zr({inputs:{input:o},backend:e}),s=Jv({inputs:{x:n},backend:e}),a=ps({inputs:{input:o},backend:e}),i=Vc({inputs:{x:a},backend:e}),c=Ee({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return Qr({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var t1={kernelName:da,backendName:"webgl",kernelFunc:Jv};function lV(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return dm({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(l=>{y.assertShapesMatch(s,l.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===l.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],c=t.map(l=>{let p=dm({inputs:{input:l},backend:e,attrs:{dim:n}});return i.push(p),p}),u=Jh({inputs:c,backend:e,attrs:{axis:n}});return i.forEach(l=>e.disposeIntermediateTensorInfo(l)),u}var e1={kernelName:ga,backendName:"webgl",kernelFunc:lV};var Fm=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((u,l)=>u[0]+t[l]+u[1]);let n=t.length,s=mt(n),a=e.map(u=>u[0]).join(","),i=e.map((u,l)=>u[0]+t[l]).join(","),c=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${a};
        int end = ${i};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${a});
      ${s} end = ${s}(${i});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${c}));
        }
      }
    `}};var Am=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((g,h)=>g[0]+t[h]+g[1]);let n=t.length,s=mt(n),a=e.map(g=>g[0]).join(","),i=e.map((g,h)=>g[0]+t[h]).join(","),c=qt("rc",n),u=qt("source",n),l=`${c[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${u.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${c[n-1]} += 1;
       if(${l}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${c[n-2]} += 1;
       if(${c[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${c[n-1]} += 1;
         if(${l}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let g=0,h=n===1?2:4;g<h;g++)d+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${u.join()}), ${p});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${a});
      const ${s} end = ${s}(${i});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var ig=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;if(y.sizeFromShape(n.shape)===0){let u=s.map((l,p)=>l[0]+n.shape[p]+l[1]);return Qr({backend:e,attrs:{shape:u,value:a,dtype:n.dtype}})}let i=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Am(n.shape,s,a):new Fm(n.shape,s,a),c=[[a]];return e.runWebGLProgram(i,[n],n.dtype,c)},r1={kernelName:xa,backendName:"webgl",kernelFunc:ig};var pV=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,mV=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+Or+`
  return result;
`,fV=vt({opSnippet:pV,packedOpSnippet:mV}),o1={kernelName:"Pow",backendName:"webgl",kernelFunc:fV};function dV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=n.shape.length,c=[],u=y.parseAxisParam(s,n.shape),l=u,p=v.getAxesPermutation(l,i),m=n;p!=null&&(m=Dt({inputs:{x:n},backend:e,attrs:{perm:p}}),l=v.getInnerMostAxes(l.length,i),c.push(m)),v.assertAxesAreInnerMostDims("prod",l,i);let f;if(e.shouldExecuteOnCPU([m])){let d=e.texData.get(m.dataId).values,{outVals:g,outShape:h,outDtype:x}=jS(m.shape,m.dtype,d,l);f=e.makeTensorInfo(h,x,g)}else{let[d,g]=v.computeOutAndReduceShapes(m.shape,l),h=y.sizeFromShape(g),x=q({inputs:{x:m},backend:e,attrs:{shape:[-1,h]}}),b=Ln(n.dtype),S=Le(x,b,"prod",e);f=q({inputs:{x:S},backend:e,attrs:{shape:d}}),c.push(x),c.push(S)}if(a){c.push(f);let d=v.expandShapeToKeepDim(f.shape,u);f=q({inputs:{x:f},backend:e,attrs:{shape:d}})}return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var n1={kernelName:ba,backendName:"webgl",kernelFunc:dV};function hV(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,c=n.map(x=>e.readSync(x.dataId)),u=n.map(x=>x.shape),l=e.readSync(s.dataId),p=e.readSync(a.dataId),[m,f,d]=XS(c,u,l,s.shape,s.dtype,p,a.shape,i),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var s1={kernelName:Ca,backendName:"webgl",kernelFunc:hV};function gV(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:c}=o,u=e.readSync(n.dataId),l=e.readSync(s.dataId),p=e.readSync(a.dataId),m=i.map(h=>e.readSync(h.dataId)),f=i.map(h=>h.shape),[d,g]=YS(u,n.shape,l,s.shape,s.dtype,p,a.shape,m,f,c);return e.makeTensorInfo(d,s.dtype,g)}var a1={kernelName:Ta,backendName:"webgl",kernelFunc:gV};var cg=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:a}=e,i=ZS(o,n,s,a);return t.makeTensorInfo([i.length],a,i)},i1={kernelName:Sa,backendName:"webgl",kernelFunc:cg};var xV="return 1.0 / x;",yV=rt({opSnippet:xV}),c1={kernelName:hn,backendName:"webgl",kernelFunc:yV};var bV=ee+`
  return (x < 0.0) ? 0.0 : x;
`,CV=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,TV=rt({opSnippet:bV,packedOpSnippet:CV}),u1={kernelName:gn,backendName:"webgl",kernelFunc:TV};var SV=ee+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,wV=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,IV=rt({opSnippet:SV,packedOpSnippet:wV}),l1={kernelName:xn,backendName:"webgl",kernelFunc:IV};var _m=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,c,u]=t;this.outputShape=[a,e,o,u];let l=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${l[0]/p[0]},
          ${l[1]/p[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Dm=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,c,u]=t;this.outputShape=[a,e,o,u];let l=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${l[0]/p[0]},
          ${l[1]/p[1]},
          ${l[1]/p[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${u-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function vV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[c,u]=i,l=_().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Dm(n.shape,c,u,s,a):new _m(n.shape,c,u,s,a);return e.runWebGLProgram(l,[n],"float32")}var p1={kernelName:Na,backendName:"webgl",kernelFunc:vV};var Om=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,c=[o&&a>1?n-1:n,o&&i>1?s-1:s],u=[o&&a>1?a-1:a,o&&i>1?i-1:i],l=c[0]/u[0],p=c[1]/u[1],m=1/l,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${l});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function NV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Om(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var m1={kernelName:iu,backendName:"webgl",kernelFunc:NV};var Pm=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[a,i,c,u]=t;this.outputShape=[a,e,o,u];let l=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${l[0]/p[0]},
          ${l[1]/p[1]});
      const vec2 inputShapeRC = vec2(${i}.0, ${c}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Lm=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[a,i,c,u]=t;this.outputShape=[a,e,o,u];let l=[n&&e>1?i-1:i,n&&o>1?c-1:c],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${l[0]/p[0]},
          ${l[1]/p[1]},
          ${l[1]/p[1]});
      const vec3 inputShapeRC = vec3(${i}.0, ${c}.0,
                                     ${c}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${u-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function kV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o,[c,u]=i,l=_().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Lm(n.shape,c,u,s,a):new Pm(n.shape,c,u,s,a);return e.runWebGLProgram(l,[n],n.dtype)}var f1={kernelName:va,backendName:"webgl",kernelFunc:kV};var Bm=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,a,i]=t,c=[o&&a>1?n-1:n,o&&i>1?s-1:s],u=[o&&a>1?a-1:a,o&&i>1?i-1:i],l=c[0]/u[0],p=c[1]/u[1],m=1/l,f=1/p,d=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${l});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${d});
        const int winWidth = int(${g});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${a}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${i}) {
              continue;
            }

            float sourceFracRow =
              float(${c[0]}) *
                (float(dyR) / float(${u[0]}));

            float sourceFracCol =
                float(${c[1]}) *
                  (float(dyC) / float(${u[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function EV(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o,i=new Bm(s.shape,n.shape,a);return e.runWebGLProgram(i,[s],s.dtype)}var d1={kernelName:au,backendName:"webgl",kernelFunc:EV};var Mm=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=i=>e.indexOf(i)!==-1&&t[i]!==1?`${t[i]} - coords[${i}] - 1`:`coords[${i}]`,s=t.map((i,c)=>n(c)).join(","),a=mt(o);this.userCode=`
      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var Vm=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=qt("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,a=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,i=mt(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${i} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${c(n.slice())};
          if(${s}){
            result.g = ${u(n.slice())};
          }
          if(${a}) {
            result.b = ${l(n.slice())};
            if(${s}) {
              result.a = ${p(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function c(d){return m(d)}function u(d){return d[o-1]="("+d[o-1]+" + 1)",m(d)}function l(d){return d[o-2]="("+d[o-2]+" + 1)",m(d)}function p(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",m(d)}function m(d){let g=t.map((b,S)=>f(S,d)),h=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${x}))`}function f(d,g){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${g[d]} - 1`:`${g[d]}`}}};function $V(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return Kt({inputs:{x:n},backend:e});let c=_().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Vm(n.shape,i):new Mm(n.shape,i);return e.runWebGLProgram(c,[n],n.dtype)}var h1={kernelName:ka,backendName:"webgl",kernelFunc:$V};var Um=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var g1={kernelName:Ya,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,c=new Um(o.shape,s),[u,l]=v.getImageCenter(a,o.shape[1],o.shape[2]),p=[[u,l,Math.sin(n),Math.cos(n)]];return i.runWebGLProgram(c,[o],o.dtype,p)}};var RV=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,FV=rt({opSnippet:RV}),x1={kernelName:yn,backendName:"webgl",kernelFunc:FV};var AV="return inversesqrt(x);",_V=rt({opSnippet:AV,cpuKernelImpl:QS}),y1={kernelName:bn,backendName:"webgl",kernelFunc:_V};var Mi=class{constructor(t,e,o,n,s,a,i=!0){this.variableNames=["updates","indices","defaultValue"],this.outputShape=a;let c=mt(s.length),u=mt(a.length),l="";o===1?l="i":o===2&&(l="i, j");let p=`getIndices(${l})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let f=`getUpdates(${m})`,d=e>1?"strides[j]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${p});
              flattenedIndex += index * ${d};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${f};
              found = true;
            }
          }
          setOutput(mix(getDefaultValue(), sum, float(found)));
        }
      `}};function DV(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:c,sliceSize:u,strides:l,outputSize:p}=v.calculateShapes(s,n,a),m=[p/u,u];if(p===0)return e.makeTensorInfo(a,n.dtype);let f=q({inputs:{x:n},backend:e,attrs:{shape:[c,i]}}),d=q({inputs:{x:s},backend:e,attrs:{shape:[c,u]}}),g=e.makeTensorInfo([],"float32",new Float32Array([0])),h=new Mi(c,i,f.shape.length,d.shape.length,l,m),x=e.runWebGLProgram(h,[d,f,g],d.dtype),b=q({inputs:{x},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(g),b}var b1={kernelName:Ea,backendName:"webgl",kernelFunc:DV};var zm=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",a=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,i=_().getNumber("WEBGL_VERSION")===2?s:a,c=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${i}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${c} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function OV(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=new zm(n.shape[0],n.shape[1],s.shape[1],a),c=[[n.shape[1]]];return e.runWebGLProgram(i,[n,s],"int32",c)}var C1={kernelName:$a,backendName:"webgl",kernelFunc:OV};var Wm=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let i=["resRC.x","resRC.y","resRC.z","resRC.w"],c=[],u=[];for(let l=0;l<e.length;l++)u.push(`${i[l]}`),l<t&&c.push(`${i[l]}`);n=c.join(),s=u.join()}let a=mt(o);this.userCode=`
      void main() {
        ${a} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function PV(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,a=new Wm(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(a,[o,n,s],Qt(n.dtype,s.dtype))}var T1={kernelName:Ra,backendName:"webgl",kernelFunc:PV};var LV=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${v.SELU_SCALEALPHA};
  float scale = ${v.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,BV=rt({opSnippet:LV}),S1={kernelName:Cn,backendName:"webgl",kernelFunc:BV};var MV=ir+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,VV=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,UV=rt({opSnippet:MV,packedOpSnippet:VV,cpuKernelImpl:tw}),w1={kernelName:wn,backendName:"webgl",kernelFunc:UV};var zV=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,WV=rt({opSnippet:zV}),I1={kernelName:Sn,backendName:"webgl",kernelFunc:WV};var GV=ir+`
  return sin(x);
`,HV=rt({opSnippet:GV}),v1={kernelName:"Sin",backendName:"webgl",kernelFunc:HV};var qV=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,KV=rt({opSnippet:qV}),N1={kernelName:Tn,backendName:"webgl",kernelFunc:KV};var jV=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,XV=rt({opSnippet:jV}),k1={kernelName:In,backendName:"webgl",kernelFunc:XV};var YV=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;y.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let i=s.reduce((x,b)=>x*b),c=[[0,0]];c.push(...a);for(let x=1+s.length;x<n.shape.length;++x)c.push([0,0]);let u=[],l=ig({inputs:{x:n},backend:e,attrs:{paddings:c,constantValue:0}}),p=v.getReshaped(l.shape,s,i,!1),m=v.getPermuted(p.length,s.length,!1),f=v.getReshapedPermuted(l.shape,s,i,!1),d=q({inputs:{x:l},backend:e,attrs:{shape:p}}),g=Dt({inputs:{x:d},backend:e,attrs:{perm:m}}),h=q({inputs:{x:g},backend:e,attrs:{shape:f}});return u.push(l),u.push(d),u.push(g),u.forEach(x=>e.disposeIntermediateTensorInfo(x)),h},E1={kernelName:Aa,backendName:"webgl",kernelFunc:YV};function ZV(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.readSync(o.dataId),c=e.readSync(n.dataId),u=e.readSync(s.dataId),l=e.readSync(a.dataId)[0],[p,m,f,d,g]=rw(i,o.shape,o.dtype,c,n.dtype,u,l);return[e.makeTensorInfo(m,o.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var $1={kernelName:Oa,backendName:"webgl",kernelFunc:ZV};function QV(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.readSync(n.dataId)),i=e.readSync(o.dataId),c=Array.from(e.readSync(s.dataId)),[u,l,p]=ow(i,o.shape,o.dtype,a,c);return[e.makeTensorInfo(l,o.dtype,u),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var R1={kernelName:Pa,backendName:"webgl",kernelFunc:QV};function JV(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),c=e.readSync(s.dataId),[u,l]=Np(a,o.shape,o.dtype,i,c,!0);return e.makeTensorInfo(l,o.dtype,u)}var F1={kernelName:La,backendName:"webgl",kernelFunc:JV};function tU(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let a=e.readSync(o.dataId),i=e.readSync(n.dataId),c=e.readSync(s.dataId),[u,l]=Np(a,o.shape,o.dtype,i,c);return e.makeTensorInfo(l,o.dtype,u)}var A1={kernelName:Ba,backendName:"webgl",kernelFunc:tU};function eU(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:c,numUpdates:u,sliceSize:l,strides:p,outputSize:m}=v.calculateShapes(s,n,i),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),b=e.bufferSync(s),S=y.decodeString(e.readSync(a.dataId)[0]),w=JS(x,b,i,m,l,u,c,p,S,f);return e.makeTensorInfo(i,w.dtype,w.values)}let d=new Mi(u,c,n.shape.length,s.shape.length,p,[m,1],f),g=e.runWebGLProgram(d,[s,n,a],s.dtype),h=q({inputs:{x:g},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(g),h}var _1={kernelName:Ma,backendName:"webgl",kernelFunc:eU};function rU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],c=v.prepareSplitSize(n,s,i),u=n.shape.length,l=new Array(u).fill(0),p=n.shape.slice();return c.map(m=>{let f=[...p];f[i]=m;let d=br({inputs:{x:n},backend:e,attrs:{begin:l,size:f}});return l[i]+=m,d})}var D1={kernelName:_a,backendName:"webgl",kernelFunc:rU};var O1="return sqrt(x);",oU=rt({opSnippet:O1,packedOpSnippet:O1,cpuKernelImpl:nw}),P1={kernelName:vn,backendName:"webgl",kernelFunc:oU};var nU="return x * x;",sU=rt({opSnippet:nU}),L1={kernelName:cu,backendName:"webgl",kernelFunc:sU};var B1="return (a - b) * (a - b);",aU=vt({opSnippet:B1,packedOpSnippet:B1}),M1={kernelName:Nn,backendName:"webgl",kernelFunc:aU};function iU({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=ee+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new ye(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var V1={kernelName:En,backendName:"webgl",kernelFunc:iU};var Gm=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=mt(o.length),a=mt(o.length),i="";if(n===1)i="coords * strides + begin";else{let c=0;i=o.map((u,l)=>(c++,o.length===1?`coords * strides[${l}] + begin[${l}]`:`coords[${c-1}] * strides[${l}] + begin[${l}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${a} coords = getOutputCoords();
        setOutput(getX(${i}));
      }
    `}};function cU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:c,endMask:u,ellipsisMask:l,newAxisMask:p,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:b,end:S,strides:w}=se.sliceInfo(n.shape,s,a,i,c,u,l,p,m),N;if(g)N=q({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let R=se.computeOutShape(b,S,w),F=br({inputs:{x:n},backend:e,attrs:{begin:b,size:R}});N=q({inputs:{x:F},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(F)}else if(e.shouldExecuteOnCPU([n])){let F=e.readSync(n.dataId),A=tt(n.shape,n.dtype,F),D=sw(f,A,w,b);N=e.makeTensorInfo(d,n.dtype,D.values)}else{let F=new Gm(b,w,f);N=e.runWebGLProgram(F,[n],n.dtype)}let $=q({inputs:{x:N},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo(N),$}var U1={kernelName:Va,backendName:"webgl",kernelFunc:cU};function uU(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:c,preserveShortSequences:u}=o,{data:l,dataSplits:p}=t,m=e.readSync(l.dataId),f=e.readSync(p.dataId),[d,g]=aw(m,f,n,s,a,i,c,u);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",g)]}var z1={kernelName:Ua,backendName:"webgl",kernelFunc:uU};function lU(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.readSync(s.dataId),c=e.readSync(a.dataId)[0],[u,l,p]=iw(i,c,n),m=l.length;return[e.makeTensorInfo([m,2],"int32",u),e.makeTensorInfo([m],"string",l),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var W1={kernelName:za,backendName:"webgl",kernelFunc:lU};function pU(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.readSync(s.dataId),i=cw(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var G1={kernelName:Wa,backendName:"webgl",kernelFunc:pU};var mU="return tan(x);",fU=rt({opSnippet:mU}),H1={kernelName:"Tan",backendName:"webgl",kernelFunc:fU};var dU=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,hU=rt({opSnippet:dU}),q1={kernelName:kn,backendName:"webgl",kernelFunc:hU};var Hm=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let a=0;a<o.length;a++)o[a]=t[a]*e[a];this.outputShape=o,this.rank=o.length;let n=mt(this.rank),s=gU(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function gU(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function ug(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let c=e.readSync(n.dataId),u=n.dtype==="string"?c.map(m=>y.decodeString(m)):c,l=tt(n.shape,n.dtype,u),p=lw(l,s);return e.makeTensorInfo(p.shape,p.dtype,p.values)}let a=new Hm(n.shape,s);return e.runWebGLProgram(a,[n],n.dtype)}var K1={kernelName:co,backendName:"webgl",kernelFunc:ug};var qm=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},Km=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function fs(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function j1(r){let t=1;for(;t<r;)t*=2;return t}function xU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o,i=_().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),c=_().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),u=n.shape,l=u[u.length-1];if(e.shouldExecuteOnCPU([n])||l<i||s>c){let D=e.readSync(n.dataId),[O,L]=pw(D,u,n.dtype,s,a);return[e.makeTensorInfo(O.shape,O.dtype,O.values),e.makeTensorInfo(L.shape,L.dtype,L.values)]}if(s===0)return u[u.length-1]=0,[e.makeTensorInfo(u,n.dtype,[]),e.makeTensorInfo(u,"int32",[])];if(l===1)return[n,Qr({attrs:{shape:u,dtype:"int32",value:0},backend:e})];let p=e.texData.get(n.dataId),m=p!==null&&p.isPacked,f=m?e.unpackTensor(n):n,g=y.sizeFromShape(u)/l,h=q({inputs:{x:f},attrs:{shape:[g,l]},backend:e});m&&fs(e,f);let x=j1(s),b=j1(l),S=null,w=()=>S===null?[h,h]:[h,S],N=(D,O,L)=>{let B=w(),V=new qm(L),W=[[l],[S===null?1:0],[Number.NEGATIVE_INFINITY],[D],[O]],G=S;S=e.runWebGLProgram(V,B,"int32",W),fs(e,G)};for(let D=1;D<x;D*=2){let O=D*2;for(let L=D;L>=1;L/=2)N(O,L,[g,b])}for(let D=b;D>x;D/=2){let O=w(),L=new Km([g,D/2]),V=[[l],[S===null?1:0],[x]],M=S;S=e.runWebGLProgram(L,O,"int32",V),fs(e,M);let W=x/2,G=W*2;for(let U=W;U>=1;U/=2)N(G,U,S.shape)}let $=S;S=br({inputs:{x:S},backend:e,attrs:{begin:0,size:[g,s]}}),fs(e,$);let R=rg({inputs:{x:h,indices:S},backend:e,attrs:{axis:1,batchDims:1}});fs(e,h);let F=u.slice(0,-1);F.push(s),$=S,S=q({inputs:{x:S},attrs:{shape:F},backend:e}),fs(e,$);let A=R;return R=q({inputs:{x:R},attrs:{shape:F},backend:e}),fs(e,A),[R,S]}var X1={kernelName:Ga,backendName:"webgl",kernelFunc:xU};var jm=class{constructor(t,e,o,n,s,a){this.variableNames=["Image","Transforms"],this.outputShape=a;let i=o==="nearest"?1:2,c;switch(n){case"constant":c=1;break;case"reflect":c=2;break;case"wrap":c=3;break;case"nearest":c=4;break;default:c=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${c} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${c} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${i} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function yU(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:c,outputShape:u}=o,[l,p,m,f]=n.shape,[d,g]=u??[p,m],h=[l,d,g,f],x=new jm(p,m,a,i,c,h);return e.runWebGLProgram(x,[n,s],"float32")}var Y1={kernelName:Ha,backendName:"webgl",kernelFunc:yU};function bU(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;_r(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let a=o.readSync(s.dataId),{outputValues:i,outputShape:c,indices:u}=mw(a,n,s.shape,s.dtype);return[o.makeTensorInfo(c,s.dtype,i),o.makeTensorInfo([u.length],"int32",u)]}var Z1={kernelName:qa,backendName:"webgl",kernelFunc:bU};function CU(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n,i=a.shape.length,c=n.shape[s],u=new Array(i-1),l=0;for(let g=0;g<i;g++)g!==s&&(u[l++]=a.shape[g]);let p=[],m=new Array(i).fill(0),f=a.shape.slice();f[s]=1;let d=new Array(c);for(let g=0;g<d.length;g++){m[s]=g;let h=br({inputs:{x:a},backend:e,attrs:{begin:m,size:f}}),x=q({inputs:{x:h},backend:e,attrs:{shape:u}});d[g]=x,p.push(h)}return p.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var Q1={kernelName:Ka,backendName:"webgl",kernelFunc:CU};var Xm=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,a=t.numSegments,i=a*Math.ceil(s/o);this.outputShape=[n,i];let c="0.0",u="sumValue",l=Math.floor(o/4)*4,p=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${c};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${a})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${a})));

        float sumValue = 0.0;

        for (int i = 0; i < ${l}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${m}
        }

        int inIdx = inOffset + ${l};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${m}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${m}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${m}
        }
        setOutput(${u});
      }
    `}};function TU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o,i=n.shape.length,c=[],u=0,l=v.getAxesPermutation([u],i),p=n;l!=null&&(p=Dt({inputs:{x:n},backend:e,attrs:{perm:l}}),c.push(p),u=v.getInnerMostAxes(1,i)[0]);let m=v.segment_util.computeOutShape(p.shape,u,a),f=y.sizeFromShape([p.shape[u]]),d=q({inputs:{x:p},backend:e,attrs:{shape:[-1,f]}});c.push(d);let g=Ln(n.dtype),h=(w,N,$,R,F)=>{let A=w.shape[0],D=w.shape[1],O=v.segment_util.segOpComputeOptimalWindowSize(D,F),L={windowSize:O,inSize:D,batchSize:A,numSegments:F},B=new Xm(L,N),V=e.compileAndRun(B,[w,$],R);if(c.push(V),V.shape[1]===F)return V;let M=cg({backend:e,attrs:{start:0,stop:F,step:1,dtype:"float32"}}),W=ug({inputs:{x:M},backend:e,attrs:{reps:[D/O]}});return c.push(M),c.push(W),h(V,N,W,R,F)},x=h(d,"unsortedSegmentSum",s,g,a),b=q({inputs:{x},backend:e,attrs:{shape:m}}),S=b;if(l!=null){c.push(b);let w=v.getUndoAxesPermutation(l);S=Dt({inputs:{x:S},backend:e,attrs:{perm:w}})}return c.forEach(w=>e.disposeIntermediateTensorInfo(w)),S}var J1={kernelName:ja,backendName:"webgl",kernelFunc:TU};var SU=[Mw,Uw,zw,Ww,Hw,qw,Kw,jw,Zw,Qw,Jw,tI,eI,rI,oI,nI,sI,aI,iI,cI,uI,pI,mI,fI,xI,bI,CI,$w,SI,II,vI,NI,kI,EI,$I,RI,FI,AI,_I,PI,LI,BI,MI,VI,UI,zI,WI,GI,HI,qI,KI,jI,XI,YI,ZI,JI,tv,ev,rv,nv,sv,av,iv,cv,uv,lv,pv,mv,Ew,fv,wI,dv,hv,gv,Rw,xv,yv,bv,Cv,Tv,Sv,wv,Iv,vv,Nv,Ev,$v,Rv,Fv,Av,_v,Ov,Lv,Bv,Mv,Vv,Uv,qv,_w,Kv,jv,Xv,Yv,dI,Zv,t1,e1,r1,o1,Fw,n1,s1,a1,i1,hI,zv,c1,u1,l1,Ow,p1,m1,f1,d1,h1,g1,x1,y1,b1,C1,T1,S1,w1,I1,v1,N1,lI,Hv,k1,E1,$1,R1,F1,A1,_1,D1,P1,L1,M1,V1,U1,z1,W1,G1,Gv,Lw,H1,q1,K1,X1,Y1,Bw,Z1,Q1,J1,Qv];for(let r of SU)lu(r);var wU=me.whereImpl,Uc=class r extends Mr{constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new Oo(this,Ir())}nextDataId(){return r.nextDataId++}write(t,e,o){this.firstUse&&(this.firstUse=!1,_().get("IS_NODE")&&v.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(a=>y.encodeString(a));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return v.mergeRealAndImagArrays(n,s)}return this.data.get(t).values}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return tt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return tt(t.shape,t.dtype,e)}makeOutput(t,e,o){return Ir().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){z([t],"where");let e=this.readSync(t.dataId);return wU(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};Uc.nextDataId=0;Eu("cpu",()=>new Uc,1);var lg=it("Elu",r=>r>=0?r:Math.exp(r)-1),tN={kernelName:"Elu",backendName:"cpu",kernelFunc:lg};function pg(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;z([n],"leakyRelu");let a=y.sizeFromShape(n.shape),i=e.data.get(n.dataId).values,c=y.getTypedArrayFromDType("float32",a);for(let u=0;u<i.length;u++)c[u]=i[u]<0?s*i[u]:i[u];return e.makeTensorInfo(n.shape,"float32",c)}var eN={kernelName:oa,backendName:"cpu",kernelFunc:pg};var IU=xt((r,t)=>r<0?t*r:r);function mg(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;z([o,n],"prelu");let s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,[i,c]=IU(o.shape,n.shape,s,a,"float32");return e.makeTensorInfo(c,"float32",i)}var rN={kernelName:ya,backendName:"cpu",kernelFunc:mg};var fg=it(gn,r=>Math.max(0,r)),oN={kernelName:gn,backendName:"cpu",kernelFunc:fg};var dg=it(xn,r=>Math.min(Math.max(0,r),6)),nN={kernelName:xn,backendName:"cpu",kernelFunc:dg};function ds(r,t,e,o,n){if(e==="linear")return de({inputs:{x:t},backend:r});if(e==="relu")return fg({inputs:{x:t},backend:r});if(e==="elu")return lg({inputs:{x:t},backend:r});if(e==="relu6")return dg({inputs:{x:t},backend:r});if(e==="prelu")return mg({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return pg({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return Ph({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function dt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,a=y.sizeFromShape(n.shape),i=y.inferFromImplicitShape(s,a),c=y.sizeFromShape(i);y.assert(a===c,()=>`The new shape (${i}) has ${c} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let u=e.data.get(n.dataId);if(u.complexTensorInfos!=null){let l=u.complexTensorInfos.real,p=u.complexTensorInfos.imag;l.shape=i,p.shape=i}return{dataId:n.dataId,shape:i,dtype:n.dtype}}var sN={kernelName:Ia,backendName:"cpu",kernelFunc:dt};function hg(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:a,transposeB:i}=o;z([n,s],"matMul");let c=n.shape.length,u=s.shape.length,l=a?n.shape[c-2]:n.shape[c-1],p=i?s.shape[u-1]:s.shape[u-2],m=a?n.shape[c-1]:n.shape[c-2],f=i?s.shape[u-2]:s.shape[u-1],d=n.shape.slice(0,-2),g=s.shape.slice(0,-2),h=y.sizeFromShape(d),x=y.sizeFromShape(g),S=vr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(l===p,()=>`Error in matMul: inner shapes (${l}) and (${p}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${a} and transposeB=${i} must match.`);let w=a?[h,l,m]:[h,m,l],N=i?[x,f,p]:[x,p,f],$=dt({inputs:{x:n},backend:e,attrs:{shape:w}}),R=dt({inputs:{x:s},backend:e,attrs:{shape:N}}),F=a?$.shape[1]:$.shape[2],A=a?$.shape[2]:$.shape[1],D=i?R.shape[1]:R.shape[2],O=Math.max(h,x),L=e.data.get($.dataId).values,B=e.data.get(R.dataId).values,V=y.computeStrides($.shape),M=y.computeStrides(R.shape),[W,G,U]=a?[V[0],1,V[1]]:[V[0],V[1],1],[H,K,j]=i?[1,M[1],M[0]]:[M[1],1,M[0]],Z=A*D,X=tt([O,A,D],$.dtype),J=X.values,Y=e.blockSize;for(let et=0;et<O;et++)for(let nt=0;nt<A;nt+=Y)for(let ct=0;ct<D;ct+=Y)for(let ut=0;ut<F;ut+=Y){let ht=Math.min(nt+Y,A),bt=Math.min(ct+Y,D),Rt=Math.min(ut+Y,F);for(let Ot=nt;Ot<ht;Ot++)for(let Ut=ct;Ut<bt;Ut++){let Gt=0;for(let At=ut;At<Rt;At++){let Zt=Math.min(et,h-1)*W,te=Math.min(et,x-1)*j,Lr=L[Zt+Ot*G+At*U],ue=B[At*H+Ut*K+te];Gt+=Lr*ue}J[et*Z+(Ot*D+Ut)]+=Gt}}return e.disposeIntermediateTensorInfo($),e.disposeIntermediateTensorInfo(R),e.makeTensorInfo(S,X.dtype,X.values)}var aN={kernelName:Ns,backendName:"cpu",kernelFunc:hg};function vU(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:a,preluActivationWeights:i}=t,{transposeA:c,transposeB:u,activation:l,leakyreluAlpha:p}=o,m,f,d,g=[];m=hg({inputs:{a:n,b:s},attrs:{transposeA:c,transposeB:u},backend:e}),a&&(f=Dr({inputs:{a:m,b:a},backend:e}),g.push(m),m=f),l&&(d=ds(e,m,l,i,p),g.push(m),m=d);for(let x of g)e.disposeIntermediateTensorInfo(x);return m}var iN={kernelName:$n,backendName:"cpu",kernelFunc:vU};var NU=it(Bo,r=>Math.acos(r)),cN={kernelName:Bo,backendName:"cpu",kernelFunc:NU};var kU=it(Mo,r=>Math.acosh(r)),uN={kernelName:Mo,backendName:"cpu",kernelFunc:kU};function EU(r){let{inputs:t,backend:e}=r,o=t;z(t,"addN");let n=o.map(i=>e.data.get(i.dataId).values),s=tt(o[0].shape,o[0].dtype),a=s.values;for(let i=0;i<o.length;i++){let c=n[i];for(let u=0;u<a.length;u++)a[u]+=c[u]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var lN={kernelName:Ts,backendName:"cpu",kernelFunc:EU};function $U(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"all");let i=y.parseAxisParam(s,n.shape),c=i,u=v.getAxesPermutation(c,n.shape.length),l=n;u!=null&&(l=Vt({inputs:{x:n},backend:e,attrs:{perm:u}}),c=v.getInnerMostAxes(c.length,n.shape.length)),v.assertAxesAreInnerMostDims("all",c,l.shape.length);let[p,m]=v.computeOutAndReduceShapes(l.shape,c),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(p),l.dtype),g=e.data.get(l.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,S=g[b];for(let w=0;w<f;++w){let N=g[b+w];S=S&&N}d[x]=S}u!=null&&e.disposeIntermediateTensorInfo(l);let h=e.makeTensorInfo(p,l.dtype,d);if(a){let x=v.expandShapeToKeepDim(p,i),b=dt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var pN={kernelName:"All",backendName:"cpu",kernelFunc:$U};function RU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"any");let i=y.parseAxisParam(s,n.shape),c=i,u=v.getAxesPermutation(c,n.shape.length),l=n;u!=null&&(l=Vt({inputs:{x:n},backend:e,attrs:{perm:u}}),c=v.getInnerMostAxes(c.length,n.shape.length)),v.assertAxesAreInnerMostDims("any",c,l.shape.length);let[p,m]=v.computeOutAndReduceShapes(l.shape,c),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(p),l.dtype),g=e.data.get(l.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,S=g[b];for(let w=0;w<f;++w){let N=g[b+w];S=S||N}d[x]=S}u!=null&&e.disposeIntermediateTensorInfo(l);let h=e.makeTensorInfo(p,l.dtype,d);if(a){let x=v.expandShapeToKeepDim(p,i),b=dt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var mN={kernelName:"Any",backendName:"cpu",kernelFunc:RU};function FU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;z(n,"argMax");let a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),c=n,u=[];i!=null&&(c=Vt({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(c),a=v.getInnerMostAxes(a.length,c.shape.length)),a=[a[0]],v.assertAxesAreInnerMostDims("argMax",a,c.shape.length);let[l,p]=v.computeOutAndReduceShapes(c.shape,a),m=y.sizeFromShape(l),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(p),g=e.data.get(c.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,b=g[x],S=0;for(let w=0;w<d;++w){let N=g[x+w];N>b&&(b=N,S=w)}f[h]=S}return u.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(l,"int32",f)}var fN={kernelName:Ss,backendName:"cpu",kernelFunc:FU};function AU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;z(n,"argMin");let a=y.parseAxisParam(s,n.shape),i=v.getAxesPermutation(a,n.shape.length),c=n,u=[];i!=null&&(c=Vt({inputs:{x:n},backend:e,attrs:{perm:i}}),u.push(c),a=v.getInnerMostAxes(a.length,c.shape.length)),a=[a[0]],v.assertAxesAreInnerMostDims("argMin",a,c.shape.length);let[l,p]=v.computeOutAndReduceShapes(c.shape,a),m=y.sizeFromShape(l),f=y.makeZerosTypedArray(m,"int32"),d=y.sizeFromShape(p),g=e.data.get(c.dataId).values;for(let h=0;h<f.length;++h){let x=h*d,b=g[x],S=0;for(let w=0;w<d;++w){let N=g[x+w];N<b&&(b=N,S=w)}f[h]=S}return u.forEach(h=>e.disposeIntermediateTensorInfo(h)),e.makeTensorInfo(l,"int32",f)}var dN={kernelName:ws,backendName:"cpu",kernelFunc:AU};var _U=it(Vo,r=>Math.asin(r)),hN={kernelName:Vo,backendName:"cpu",kernelFunc:_U};var DU=it(Uo,r=>Math.asinh(r)),gN={kernelName:Uo,backendName:"cpu",kernelFunc:DU};var OU=it(zo,r=>Math.atan(r)),xN={kernelName:zo,backendName:"cpu",kernelFunc:OU};var PU=xt((r,t)=>Math.atan2(r,t)),LU=Ct(Go,PU),yN={kernelName:Go,backendName:"cpu",kernelFunc:LU};var BU=it(Wo,r=>Math.atanh(r)),bN={kernelName:Wo,backendName:"cpu",kernelFunc:BU};function Vi(r,t,e,o,n,s){let a=n.strideHeight,i=n.strideWidth,c=n.dilationHeight,u=n.dilationWidth,l=n.effectiveFilterHeight,p=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,g=tt(n.outShape,e),h=g.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],b=n.outShape[2]*n.outShape[3],S=n.outShape[3];for(let w=0;w<n.batchSize;++w){let N=w*x,$=w*o[0];for(let R=0;R<n.inChannels;++R)for(let F=0;F<n.outHeight;++F){let A=F*a-m,D=Math.max(0,A),O=Math.min(n.inHeight,l+A),L=N+F*b;for(let B=0;B<n.outWidth;++B){let V=B*i-f,M=Math.max(0,V),W=Math.min(n.inWidth,p+V),G=d,U=0,H=0;for(let j=D;j<O;j+=c){let Z=$+j*o[1];for(let X=M;X<W;X+=u){let J=Z+X*o[2],Y=r[J+R];s==="max"&&Y>G?G=Y:s==="avg"&&(U+=Y,H++)}if(isNaN(G))break}let K=L+B*S+R;h[K]=s==="avg"?U/H:G}}}return g}function Ym(r,t,e,o,n=!1,s=!1){let a=tt(o.outShape,"int32"),i=o.strideHeight,c=o.strideWidth,u=o.dilationHeight,l=o.dilationWidth,p=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,d=o.padInfo.left,g=tt(t,e,r);for(let h=0;h<o.batchSize;++h)for(let x=0;x<o.inChannels;++x)for(let b=0;b<o.outHeight;++b){let S=b*i-f,w=S;for(;w<0;)w+=u;let N=Math.min(o.inHeight,p+S);for(let $=0;$<o.outWidth;++$){let R=$*c-d,F=R;for(;F<0;)F+=l;let A=Math.min(o.inWidth,m+R),D=Number.NEGATIVE_INFINITY,O=-1;for(let L=w;L<N;L+=u){let B=L-S;for(let V=F;V<A;V+=l){let M=V-R,W=g.get(h,L,V,x);W>D&&(D=W,n?O=s?((h*o.inHeight+L)*o.inWidth+V)*o.inChannels+x:(L*o.inWidth+V)*o.inChannels+x:O=B*m+M)}}a.set(O,h,b,$,x)}}return a}function Zm(r,t,e,o,n,s){let a=n.strideDepth,i=n.strideHeight,c=n.strideWidth,u=n.dilationDepth,l=n.dilationHeight,p=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,d=n.effectiveFilterWidth,g=n.padInfo.front,h=n.padInfo.top,x=n.padInfo.left,b=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,S=tt(n.outShape,e),w=S.values,N=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],$=n.outShape[2]*n.outShape[3]*n.outShape[4],R=n.outShape[3]*n.outShape[4],F=n.outShape[4];for(let A=0;A<n.batchSize;++A){let D=A*N,O=A*o[0];for(let L=0;L<n.inChannels;++L)for(let B=0;B<n.outDepth;++B){let V=B*a-g,M=V;for(;M<0;)M+=u;let W=Math.min(n.inDepth,m+V),G=D+B*$;for(let U=0;U<n.outHeight;++U){let H=U*i-h,K=H;for(;K<0;)K+=l;let j=Math.min(n.inHeight,f+H),Z=G+U*R;for(let X=0;X<n.outWidth;++X){let J=X*c-x,Y=J;for(;Y<0;)Y+=p;let et=Math.min(n.inWidth,d+J),nt=Z+X*F,ct=b,ut=0,ht=0;for(let Rt=M;Rt<W;Rt+=u){let Ot=O+Rt*o[1];for(let Ut=K;Ut<j;Ut+=l){let Gt=Ot+Ut*o[2];for(let At=Y;At<et;At+=p){let Zt=Gt+At*o[3],te=r[Zt+L];if(s==="max"&&te>ct?ct=te:s==="avg"&&(ut+=te,ht++),isNaN(ct))break}if(isNaN(ct))break}if(isNaN(ct))break}let bt=nt+L;w[bt]=s==="avg"?ut/ht:ct}}}}return S}function CN(r,t){let e=tt(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,a=t.dilationDepth,i=t.dilationHeight,c=t.dilationWidth,u=t.effectiveFilterDepth,l=t.effectiveFilterHeight,p=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,d=t.padInfo.left;for(let g=0;g<t.batchSize;++g)for(let h=0;h<t.inChannels;++h)for(let x=0;x<t.outDepth;++x){let b=x*o-m,S=b;for(;S<0;)S+=a;let w=Math.min(t.inDepth,u+b);for(let N=0;N<t.outHeight;++N){let $=N*n-f,R=$;for(;R<0;)R+=i;let F=Math.min(t.inHeight,l+$);for(let A=0;A<t.outWidth;++A){let D=A*s-d,O=D;for(;O<0;)O+=c;let L=Math.min(t.inWidth,p+D),B=Number.NEGATIVE_INFINITY,V=-1;for(let M=S;M<w;M+=a){let W=M-b;for(let G=R;G<F;G+=i){let U=G-$;for(let H=O;H<L;H+=c){let K=H-D,j=r.get(g,M,G,H,h);j>=B&&(B=j,V=W*l*p+U*l+K)}}}e.set(V,g,x,N,A,h)}}}return e}function MU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;z(n,"avgPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,u=1;y.assert(v.eitherStridesOrDilationsAreOne(a,u),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let l=v.computePool2DInfo(n.shape,s,a,u,i,c),p;if(l.filterWidth===1&&l.filterHeight===1&&y.arraysEqual(l.inShape,l.outShape))p=de({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=Vi(m,n.shape,n.dtype,f,l,"avg");p=e.makeTensorInfo(l.outShape,n.dtype,d.values)}return p}var TN={kernelName:Is,backendName:"cpu",kernelFunc:MU};function VU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:c,dataFormat:u}=o;z(n,"avgPool3d");let l=v.computePool3DInfo(n.shape,s,a,1,i,c,u),p=e.data.get(n.dataId).values,m=Zm(p,n.shape,n.dtype,y.computeStrides(n.shape),l,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var SN={kernelName:vs,backendName:"cpu",kernelFunc:VU};function UU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:c,dimRoundingMode:u}=o;z([n,s],"avgPool3DGrad");let l=v.computePool3DInfo(s.shape,a,i,1,c,u),p=l.strideDepth,m=l.strideHeight,f=l.strideWidth,d=l.filterDepth,g=l.filterHeight,h=l.filterWidth,x=l.dilationDepth,b=l.dilationHeight,S=l.dilationWidth,w=l.effectiveFilterDepth,N=l.effectiveFilterHeight,$=l.effectiveFilterWidth,R=w-1-l.padInfo.front,F=$-1-l.padInfo.left,A=N-1-l.padInfo.top,D=tt(s.shape,"float32"),O=1/(d*g*h),L=e.bufferSync(n);for(let B=0;B<l.batchSize;++B)for(let V=0;V<l.inChannels;++V)for(let M=0;M<l.inDepth;++M)for(let W=0;W<l.inHeight;++W)for(let G=0;G<l.inWidth;++G){let U=M-R,H=W-A,K=G-F,j=0;for(let Z=0;Z<w;Z+=x){let X=(U+Z)/p;if(!(X<0||X>=l.outDepth||Math.floor(X)!==X))for(let J=0;J<N;J+=b){let Y=(H+J)/m;if(!(Y<0||Y>=l.outHeight||Math.floor(Y)!==Y))for(let et=0;et<$;et+=S){let nt=(K+et)/f;if(nt<0||nt>=l.outWidth||Math.floor(nt)!==nt)continue;let ct=L.get(B,X,Y,nt,V);j+=ct}}}D.set(j*O,B,M,W,G,V)}return e.makeTensorInfo(D.shape,D.dtype,D.values)}var wN={kernelName:tu,backendName:"cpu",kernelFunc:UU};function zU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,a=s;z([n,s],"avgPoolGrad");let{filterSize:i,strides:c,pad:u}=o,l=v.computePool2DInfo(a.shape,i,c,1,u),p=l.strideHeight,m=l.strideWidth,f=l.filterHeight,d=l.filterWidth,g=l.dilationHeight,h=l.dilationWidth,x=l.effectiveFilterHeight,b=l.effectiveFilterWidth,S=b-1-l.padInfo.left,w=x-1-l.padInfo.top,N=tt(a.shape,"float32"),$=1/(f*d),R=e.data.get(n.dataId).values,F=tt(n.shape,"float32",R);for(let A=0;A<l.batchSize;++A)for(let D=0;D<l.inChannels;++D)for(let O=0;O<l.inHeight;++O)for(let L=0;L<l.inWidth;++L){let B=O-w,V=L-S,M=0;for(let W=0;W<x;W+=g){let G=(B+W)/p;if(!(G<0||G>=l.outHeight||Math.floor(G)!==G))for(let U=0;U<b;U+=h){let H=(V+U)/m;if(H<0||H>=l.outWidth||Math.floor(H)!==H)continue;let K=F.get(A,G,H,D);M+=K}}N.set(M*$,A,O,L,D)}return e.makeTensorInfo(N.shape,N.dtype,N.values)}var IN={kernelName:Jc,backendName:"cpu",kernelFunc:zU};function WU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:a,mean:i,variance:c}=t;y.assert(i.shape.length===c.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(a==null||i.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(s==null||i.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),z([n,i,c,s,a],"batchNorm");let{varianceEpsilon:u}=o;u==null&&(u=.001);let l=e.data.get(n.dataId).values,p=e.data.get(i.dataId).values,m=e.data.get(c.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),d=a?e.data.get(a.dataId).values:new Float32Array([0]),g=new Float32Array(l.length),h=d.length,x=f.length,b=m.length,S=p.length,w=0,N=0,$=0,R=0;for(let F=0;F<l.length;++F)g[F]=d[w++]+(l[F]-p[N++])*f[$++]/Math.sqrt(m[R++]+u),w>=h&&(w=0),N>=S&&(N=0),$>=x&&($=0),R>=b&&(R=0);return e.makeTensorInfo(n.shape,n.dtype,g)}var vN={kernelName:Qs,backendName:"cpu",kernelFunc:WU};function GU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:a}=o;z([n],"batchToSpaceND");let i=s.reduce((x,b)=>x*b),c=v.getReshaped(n.shape,s,i),u=v.getPermuted(c.length,s.length),l=v.getReshapedPermuted(n.shape,s,i),p=v.getSliceBeginCoords(a,s.length),m=v.getSliceSize(l,a,s.length),f=dt({inputs:{x:n},backend:e,attrs:{shape:c}}),d=Vt({inputs:{x:f},backend:e,attrs:{perm:u}}),g=dt({inputs:{x:d},backend:e,attrs:{shape:l}}),h=sr({inputs:{x:g},backend:e,attrs:{begin:p,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var NN={kernelName:ks,backendName:"cpu",kernelFunc:GU};function HU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a}=o,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=ki(i,c,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,u)}var kN={kernelName:Es,backendName:"cpu",kernelFunc:HU};function qU(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,i=v.assertAndGetBroadcastShape(Array.from(s),Array.from(a));return e.makeTensorInfo([i.length],"int32",Int32Array.from(i))}var EN={kernelName:$s,backendName:"cpu",kernelFunc:qU};var KU=it(qo,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),$N={kernelName:qo,backendName:"cpu",kernelFunc:KU};var jU=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,a=n.complexTensorInfos.imag,i=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values;for(let u=0;u<i.length;u++){let l=i[u],p=c[u];o[u]=Math.hypot(l,p)}return e.makeOutput(o,t.shape,"float32")},RN={kernelName:Fs,backendName:"cpu",kernelFunc:jU};function Pr(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var FN={kernelName:ra,backendName:"cpu",kernelFunc:Pr};function Fo(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],a=t.map(g=>g.shape);v.assertParamsConsistent(a,s);let i=v.computeOutShape(t.map(g=>g.shape),s);if(y.sizeFromShape(i)===0)return e.makeTensorInfo(i,t[0].dtype,[]);let c=t.filter(g=>y.sizeFromShape(g.shape)>0);if(c.length===1)return de({inputs:{x:c[0]},backend:e});if(c[0].dtype==="complex64"){let g=c.map(w=>er({inputs:{input:w},backend:e})),h=c.map(w=>Pr({inputs:{input:w},backend:e})),x=Fo({inputs:g,backend:e,attrs:{axis:s}}),b=Fo({inputs:h,backend:e,attrs:{axis:s}}),S=oe({inputs:{real:x,imag:b},backend:e});return g.forEach(w=>e.disposeIntermediateTensorInfo(w)),h.forEach(w=>e.disposeIntermediateTensorInfo(w)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),S}let u=c.map(g=>{let x=[-1,y.sizeFromShape(g.shape.slice(s))];return dt({inputs:{x:g},backend:e,attrs:{shape:x}})}),l=u.map(g=>({vals:e.data.get(g.dataId).values,shape:g.shape}));i=v.computeOutShape(u.map(g=>g.shape),1);let p=u[0].shape[0]===1,m=ip(l,i,t[0].dtype,p),f=v.computeOutShape(c.map(g=>g.shape),s),d=e.makeTensorInfo(f,t[0].dtype,m);return u.forEach(g=>e.disposeIntermediateTensorInfo(g)),d}var AN={kernelName:As,backendName:"cpu",kernelFunc:Fo};function gg(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dataFormat:c,dilations:u,dimRoundingMode:l}=o;z([n,s],"conv2d");let p=v.convertConv2DDataFormat(c),m=v.computeConv2DInfo(n.shape,s.shape,a,u,i,l,!1,p),f=m.filterHeight,d=m.filterWidth,g=m.dilationHeight,h=m.dilationWidth,x=m.padInfo.left,b=m.padInfo.top,S=m.dataFormat==="channelsLast",w=new Nt(m.outShape,n.dtype),N=y.computeStrides(n.shape),$=y.computeStrides(s.shape),R=N[0],F=S?N[1]:N[2],A=S?N[2]:1,D=S?1:N[1],O=w.strides[0],L=S?w.strides[1]:w.strides[2],B=S?w.strides[2]:1,V=S?1:w.strides[1],M=e.data.get(n.dataId).values,W=e.data.get(s.dataId).values,G=w.values;for(let U=0;U<m.batchSize;++U){let H=U*R,K=U*O;for(let j=0;j<m.outHeight;++j){let Z=K+j*L,X=j*m.strideHeight-b;for(let J=0;J<f;++J){let Y=X+J*g;if(Y<0||Y>=m.inHeight)continue;let et=J*$[0],nt=H+Y*F;for(let ct=0;ct<m.outWidth;++ct){let ut=Z+ct*B,ht=ct*m.strideWidth-x;for(let bt=0;bt<d;++bt){let Rt=ht+bt*h;if(Rt<0||Rt>=m.inWidth)continue;let Ot=et+bt*$[1],Ut=nt+Rt*A,Gt=Ot;for(let At=0;At<m.inChannels;++At){let Zt=M[Ut+At*D];for(let te=0;te<m.outChannels;++te)G[ut+te*V]+=Zt*W[Gt+te];Gt+=m.outChannels}}}}}}return e.makeTensorInfo(w.shape,w.dtype,G)}var _N={kernelName:_s,backendName:"cpu",kernelFunc:gg};function XU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,dataFormat:c,dimRoundingMode:u,filterShape:l}=o;z([n,s],"conv2dBackpropFilter");let p=v.convertConv2DDataFormat(c),m=v.computeConv2DInfo(n.shape,l,a,1,i,u,!1,p),{strideHeight:f,strideWidth:d,filterHeight:g,filterWidth:h}=m,x=m.dataFormat==="channelsLast",b=new Nt(m.filterShape,"float32"),S=m.padInfo.left,w=m.padInfo.top,N=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,R=new Nt(n.shape,n.dtype,N),F=new Nt(s.shape,s.dtype,$);for(let A=0;A<g;++A){let D=Math.max(0,Math.ceil((w-A)/f)),O=Math.min(m.outHeight,(m.inHeight+w-A)/f);for(let L=0;L<h;++L){let B=Math.max(0,Math.ceil((S-L)/d)),V=Math.min(m.outWidth,(m.inWidth+S-L)/d);for(let M=0;M<m.inChannels;++M)for(let W=0;W<m.outChannels;++W){let G=0;for(let U=0;U<m.batchSize;++U)for(let H=D;H<O;++H){let K=A+H*f-w;for(let j=B;j<V;++j){let Z=L+j*d-S;x?G+=R.get(U,K,Z,M)*F.get(U,H,j,W):G+=R.get(U,M,K,Z)*F.get(U,W,H,j)}}b.set(G,A,L,M,W)}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var DN={kernelName:Ds,backendName:"cpu",kernelFunc:XU};function YU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:a,strides:i,pad:c,dataFormat:u,dimRoundingMode:l}=o;z([n,s],"conv2dBackpropInput");let p=y.computeStrides(s.shape),m=y.computeStrides(n.shape),f=v.convertConv2DDataFormat(u),d=v.computeConv2DInfo(a,s.shape,i,1,c,l,!1,f),g=new Nt(d.inShape,"float32"),h=g.values,x=e.data.get(n.dataId).values,b=e.data.get(s.dataId).values,[S,w,N]=p,{batchSize:$,filterHeight:R,filterWidth:F,inChannels:A,inHeight:D,inWidth:O,outChannels:L,outHeight:B,outWidth:V,strideHeight:M,strideWidth:W}=d;f=d.dataFormat;let G=R-1-d.padInfo.top,U=F-1-d.padInfo.left,H=f==="channelsLast",K=g.strides[0],j=H?g.strides[1]:g.strides[2],Z=H?g.strides[2]:1,X=H?1:g.strides[1],J=m[0],Y=H?m[1]:m[2],et=H?m[2]:1,nt=H?1:m[1];for(let ct=0;ct<$;++ct)for(let ut=0;ut<A;++ut)for(let ht=0;ht<D;++ht){let bt=ht-G,Rt=Math.max(0,Math.ceil(bt/M)),Ot=Math.min(B,(R+bt)/M);for(let Ut=0;Ut<O;++Ut){let Gt=Ut-U,At=Math.max(0,Math.ceil(Gt/W)),Zt=Math.min(V,(F+Gt)/W),te=0;for(let ue=Rt;ue<Ot;++ue){let to=ue*M-bt;for(let Be=At;Be<Zt;++Be){let Do=Be*W-Gt,lr=J*ct+Y*ue+et*Be,Br=S*(R-1-to)+w*(F-1-Do)+N*ut;for(let eo=0;eo<L;++eo){let ro=x[lr+nt*eo],oo=b[Br+eo];te+=ro*oo}}}let Lr=K*ct+j*ht+Z*Ut+X*ut;h[Lr]=te}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var ON={kernelName:Os,backendName:"cpu",kernelFunc:YU};function ZU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c}=o;z([n,s],"conv3d");let u=v.computeConv3DInfo(n.shape,s.shape,a,c,i),{filterDepth:l,filterHeight:p,filterWidth:m,dilationDepth:f,dilationHeight:d,dilationWidth:g,padInfo:h}=u,x=h.front,b=h.left,S=h.top,w=new Nt(u.outShape,n.dtype),N=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,R=w.values,F=y.computeStrides(n.shape),A=y.computeStrides(s.shape);for(let D=0;D<u.batchSize;++D){let O=D*F[0],L=D*w.strides[0];for(let B=0;B<u.outDepth;++B){let V=L+B*w.strides[1],M=B*u.strideDepth-x;for(let W=0;W<l;++W){let G=M+W*f;if(G<0||G>=u.inDepth)continue;let U=W*A[0],H=O+G*F[1];for(let K=0;K<u.outHeight;++K){let j=V+K*w.strides[2],Z=K*u.strideHeight-S;for(let X=0;X<p;++X){let J=Z+X*d;if(J<0||J>=u.inHeight)continue;let Y=U+X*A[1],et=H+J*F[2];for(let nt=0;nt<u.outWidth;++nt){let ct=j+nt*u.outChannels,ut=nt*u.strideWidth-b;for(let ht=0;ht<m;++ht){let bt=ut+ht*g;if(bt<0||bt>=u.inWidth)continue;let Rt=Y+ht*A[2],Ot=et+bt*u.inChannels,Ut=Rt;for(let Gt=0;Gt<u.inChannels;++Gt){let At=N[Ot+Gt];for(let Zt=0;Zt<u.outChannels;++Zt)R[ct+Zt]+=At*$[Ut+Zt];Ut+=u.outChannels}}}}}}}}return e.makeTensorInfo(w.shape,w.dtype,w.values)}var PN={kernelName:Ps,backendName:"cpu",kernelFunc:ZU};function QU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,pad:i,filterShape:c}=o;z([n,s],"conv3dBackpropFilterV2");let u=y.computeStrides(n.shape),l=y.computeStrides(s.shape),p=v.computeConv3DInfo(n.shape,c,a,1,i),m=p.strideDepth,f=p.strideHeight,d=p.strideWidth,g=p.filterDepth,h=p.filterHeight,x=p.filterWidth,b=new Nt(p.filterShape,"float32"),S=b.values,[w,N,$,R]=b.strides,F=e.data.get(s.dataId).values,[A,D,O,L]=l,B=e.data.get(n.dataId).values,[V,M,W,G]=u,U=p.padInfo.front,H=p.padInfo.left,K=p.padInfo.top;for(let j=0;j<g;++j){let Z=Math.max(0,Math.ceil((U-j)/m)),X=Math.min(p.outDepth,(p.inDepth+U-j)/m),J=j*w;for(let Y=0;Y<h;++Y){let et=Math.max(0,Math.ceil((K-Y)/f)),nt=Math.min(p.outHeight,(p.inHeight+K-Y)/f),ct=Y*N+J;for(let ut=0;ut<x;++ut){let ht=Math.max(0,Math.ceil((H-ut)/d)),bt=Math.min(p.outWidth,(p.inWidth+H-ut)/d),Rt=ut*$+ct;for(let Ot=0;Ot<p.inChannels;++Ot){let Ut=Ot*R+Rt;for(let Gt=0;Gt<p.outChannels;++Gt){let At=0;for(let Zt=0;Zt<p.batchSize;++Zt){let te=Zt*V,Lr=Zt*A;for(let ue=Z;ue<X;++ue){let Be=(j+ue*m-U)*M+te,Do=ue*D+Lr;for(let lr=et;lr<nt;++lr){let eo=(Y+lr*f-K)*W+Be,ro=lr*O+Do;for(let oo=ht;oo<bt;++oo){let df=(ut+oo*d-H)*G+eo,hf=oo*L+ro;At+=B[df+Ot]*F[hf+Gt]}}}}S[Ut+Gt]=At}}}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var LN={kernelName:eu,backendName:"cpu",kernelFunc:QU};function JU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:a,strides:i,inputShape:c}=o;z([n],"conv3dBackpropInputV2");let u=y.computeStrides(n.shape),l=y.computeStrides(s.shape),p=v.computeConv3DInfo(c,s.shape,i,1,a),m=new Nt(p.inShape,"float32"),f=m.values,[d,g,h,x]=m.strides,b=e.data.get(n.dataId).values,[S,w,N,$]=u,R=e.data.get(s.dataId).values,[F,A,D,O]=l,{batchSize:L,filterDepth:B,filterHeight:V,filterWidth:M,inChannels:W,inDepth:G,inHeight:U,inWidth:H,outChannels:K,outDepth:j,outHeight:Z,outWidth:X,strideDepth:J,strideHeight:Y,strideWidth:et}=p,nt=B-1-p.padInfo.front,ct=V-1-p.padInfo.top,ut=M-1-p.padInfo.left;for(let ht=0;ht<L;++ht)for(let bt=0;bt<W;++bt)for(let Rt=0;Rt<G;++Rt){let Ot=Rt-nt,Ut=Math.max(0,Math.ceil(Ot/J)),Gt=Math.min(j,(B+Ot)/J);for(let At=0;At<U;++At){let Zt=At-ct,te=Math.max(0,Math.ceil(Zt/Y)),Lr=Math.min(Z,(V+Zt)/Y);for(let ue=0;ue<H;++ue){let to=ue-ut,Be=Math.max(0,Math.ceil(to/et)),Do=Math.min(X,(M+to)/et),lr=0;for(let Br=Ut;Br<Gt;++Br){let eo=Br*J-Ot;for(let ro=te;ro<Lr;++ro){let oo=ro*Y-Zt;for(let Hi=Be;Hi<Do;++Hi){let df=Hi*et-to,hf=S*ht+w*Br+N*ro+$*Hi,a$=F*(B-1-eo)+A*(V-1-oo)+D*(M-1-df)+O*bt;for(let jc=0;jc<K;++jc){let i$=b[hf+jc],c$=R[a$+jc];lr+=i$*c$}}}}f[d*ht+g*Rt+h*At+x*ue+bt]=lr}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var BN={kernelName:Ls,backendName:"cpu",kernelFunc:JU};var t4=it("Cos",r=>Math.cos(r)),MN={kernelName:"Cos",backendName:"cpu",kernelFunc:t4};var e4=it(Ko,r=>Math.cosh(r)),VN={kernelName:Ko,backendName:"cpu",kernelFunc:e4};function r4(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:a}=t,{cropSize:i,method:c,extrapolationValue:u}=o,[l,p,m,f]=n.shape,d=s.shape[0],[g,h]=i,x=tt([d,g,h,f],"float32"),b=e.data.get(s.dataId).values,S=e.data.get(a.dataId).values,w=e.data.get(n.dataId).values,N=y.computeStrides(n.shape),$=y.computeStrides(x.shape);for(let R=0;R<d;R++){let F=R*4,A=b[F],D=b[F+1],O=b[F+2],L=b[F+3],B=S[R];if(B>=l)continue;let V=g>1?(O-A)*(p-1)/(g-1):0,M=h>1?(L-D)*(m-1)/(h-1):0;for(let W=0;W<g;W++){let G=g>1?A*(p-1)+W*V:.5*(A+O)*(p-1);if(G<0||G>p-1){for(let U=0;U<h;U++)for(let H=0;H<f;H++){let K=H+U*$[2]+W*$[1]+R*$[0];x.values[K]=u}continue}if(c==="bilinear"){let U=Math.floor(G),H=Math.ceil(G),K=G-U;for(let j=0;j<h;j++){let Z=h>1?D*(m-1)+j*M:.5*(D+L)*(m-1);if(Z<0||Z>m-1){for(let et=0;et<f;et++){let nt=et+j*$[2]+W*$[1]+R*$[0];x.values[nt]=u}continue}let X=Math.floor(Z),J=Math.ceil(Z),Y=Z-X;for(let et=0;et<f;et++){let nt=et+X*N[2]+U*N[1]+B*N[0],ct=w[nt];nt=et+J*N[2]+U*N[1]+B*N[0];let ut=w[nt];nt=et+X*N[2]+H*N[1]+B*N[0];let ht=w[nt];nt=et+J*N[2]+H*N[1]+B*N[0];let bt=w[nt],Rt=ct+(ut-ct)*Y,Ot=ht+(bt-ht)*Y;nt=et+j*$[2]+W*$[1]+R*$[0],x.values[nt]=Rt+(Ot-Rt)*K}}}else for(let U=0;U<h;++U){let H=h>1?D*(m-1)+U*M:.5*(D+L)*(m-1);if(H<0||H>m-1){for(let Z=0;Z<f;Z++){let X=Z+U*$[2]+W*$[1]+R*$[0];x.values[X]=u}continue}let K=Math.round(H),j=Math.round(G);for(let Z=0;Z<f;Z++){let X=Z+K*N[2]+j*N[1]+B*N[0],J=Z+U*$[2]+W*$[1]+R*$[0];x.values[J]=w[X]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var UN={kernelName:Vs,backendName:"cpu",kernelFunc:r4};function o4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;z(n,"cumprod");let c=v.getAxesPermutation([s],n.shape.length),u=n;c!=null&&(u=Vt({inputs:{x:n},backend:e,attrs:{perm:c}}));let l=v.getInnerMostAxes(1,n.shape.length)[0];if(l!==u.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${l}`);let p=Qt(u.dtype,"int32"),m=y.makeOnesTypedArray(y.sizeFromShape(u.shape),p),f=e.data.get(u.dataId).values,d=u.shape[u.shape.length-1],g=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let S=g(x,b);if(b===0)m[S]=a?1:f[S];else{let w=g(x,b-1);m[S]=a?f[w]*m[w]:f[S]*m[w]}}let h=e.makeTensorInfo(u.shape,p,m);if(c!=null){let x=v.getUndoAxesPermutation(c),b=Vt({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(u),b}return h}var zN={kernelName:Bs,backendName:"cpu",kernelFunc:o4};function n4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:a,reverse:i}=o;z(n,"cumsum");let c=v.getAxesPermutation([s],n.shape.length),u=n;c!=null&&(u=Vt({inputs:{x:n},backend:e,attrs:{perm:c}}));let l=v.getInnerMostAxes(1,n.shape.length)[0];if(l!==u.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${u.shape.length-1} but got axis=${l}`);let p=Qt(u.dtype,"int32"),m=y.makeZerosTypedArray(y.sizeFromShape(u.shape),p),f=e.data.get(u.dataId).values,d=u.shape[u.shape.length-1],g=i?(x,b)=>x+d-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=d)for(let b=0;b<d;b++){let S=g(x,b);if(b===0)m[S]=a?0:f[S];else{let w=g(x,b-1);m[S]=a?f[w]+m[w]:f[S]+m[w]}}let h=e.makeTensorInfo(u.shape,p,m);if(c!=null){let x=v.getUndoAxesPermutation(c),b=Vt({inputs:{x:h},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(u),b}return h}var WN={kernelName:Ms,backendName:"cpu",kernelFunc:n4};function s4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:a,binaryOutput:i}=o;if(n.shape.length===1){let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,l=ki(c,u,s.dtype,s.shape,a);return e.makeTensorInfo([a],s.dtype,l)}else if(n.shape.length===2){let c=e.bufferSync(n),u=e.bufferSync(s),l=ap(c,u,a,i);return e.makeTensorInfo(l.shape,s.dtype,l.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var GN={kernelName:Us,backendName:"cpu",kernelFunc:s4};function a4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:a}=o;y.assert(a==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${a}`);let i=n.shape[0],c=n.shape[1],u=n.shape[2],l=n.shape[3],p=c*s,m=u*s,f=l/(s*s),d=e.data.get(n.dataId).values,g=new Float32Array(i*p*m*f),h=0;for(let x=0;x<i;++x)for(let b=0;b<p;++b){let S=Math.floor(b/s),w=b%s;for(let N=0;N<m;++N){let $=Math.floor(N/s),R=N%s,F=(w*s+R)*f;for(let A=0;A<f;++A){let O=A+F+l*($+u*(S+c*x));g[h++]=d[O]}}}return e.makeTensorInfo([i,p,m,f],n.dtype,g)}var HN={kernelName:zs,backendName:"cpu",kernelFunc:a4};function xg(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:a,pad:i,dilations:c,dimRoundingMode:u}=o;z([n,s],"depthwiseConv2DNative");let l=y.computeStrides(n.shape),p=y.computeStrides(s.shape),m=c;m==null&&(m=[1,1]),y.assert(v.eitherStridesOrDilationsAreOne(a,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${a} and dilations '${m}'`);let f=v.computeConv2DInfo(n.shape,s.shape,a,m,i,u,!0),{filterHeight:d,filterWidth:g,dilationHeight:h,dilationWidth:x,padInfo:b}=f,S=b.left,w=b.top,N=f.outChannels/f.inChannels,$=new Nt(f.outShape,n.dtype),R=e.data.get(n.dataId).values,F=e.data.get(s.dataId).values,A=$.values;for(let D=0;D<f.batchSize;++D){let O=D*l[0],L=D*$.strides[0];for(let B=0;B<f.outHeight;++B){let V=L+B*$.strides[1],M=B*f.strideHeight-w;for(let W=0;W<d;++W){let G=M+W*h;if(G<0||G>=f.inHeight)continue;let U=W*p[0],H=O+G*l[1];for(let K=0;K<f.outWidth;++K){let j=V+K*$.strides[2],Z=K*f.strideWidth-S;for(let X=0;X<g;++X){let J=Z+X*x;if(J<0||J>=f.inWidth)continue;let Y=U+X*p[1],et=H+J*f.inChannels,nt=j,ct=Y;for(let ut=0;ut<f.inChannels;++ut){let ht=R[et+ut];for(let bt=0;bt<N;++bt)A[nt+bt]+=ht*F[ct+bt];nt+=N,ct+=N}}}}}}return e.makeTensorInfo($.shape,$.dtype,$.values)}var qN={kernelName:Ws,backendName:"cpu",kernelFunc:xg};function i4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:u,filterShape:l}=o;z([n,s],"depthwiseConv2dNativeBackpropFilter");let p=v.computeConv2DInfo(n.shape,l,a,i,c,u,!0),{strideHeight:m,strideWidth:f,filterHeight:d,filterWidth:g}=p,h=new Nt(p.filterShape,"float32"),x=p.padInfo.left,b=p.padInfo.top,S=p.outChannels/p.inChannels,w=e.data.get(n.dataId).values,N=new Nt(n.shape,n.dtype,w),$=e.data.get(s.dataId).values,R=new Nt(s.shape,s.dtype,$);for(let F=0;F<d;++F){let A=Math.max(0,Math.ceil((b-F)/m)),D=Math.min(p.outHeight,(p.inHeight+b-F)/m);for(let O=0;O<g;++O){let L=Math.max(0,Math.ceil((x-O)/f)),B=Math.min(p.outWidth,(p.inWidth+x-O)/f);for(let V=0;V<p.outChannels;++V){let M=Math.trunc(V/S),W=V%S,G=0;for(let U=0;U<p.batchSize;++U)for(let H=A;H<D;++H){let K=F+H*m-b;for(let j=L;j<B;++j){let Z=O+j*f-x;G+=N.get(U,K,Z,M)*R.get(U,H,j,V)}}h.set(G,F,O,M,W)}}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var KN={kernelName:Gs,backendName:"cpu",kernelFunc:i4};function c4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:a,dilations:i,pad:c,dimRoundingMode:u,inputShape:l}=o;z([n,s],"depthwiseConv2DNativeBackpropInput");let p=y.computeStrides(n.shape),m=y.computeStrides(s.shape),f=v.computeConv2DInfo(l,s.shape,a,i,c,u,!0),d=new Nt(f.inShape,"float32"),g=d.values,[h,x,b]=d.strides,S=e.data.get(n.dataId).values,[w,N,$]=p,R=e.data.get(s.dataId).values,[F,A,D]=m,{batchSize:O,filterHeight:L,filterWidth:B,inChannels:V,inHeight:M,inWidth:W,outChannels:G,outHeight:U,outWidth:H,strideHeight:K,strideWidth:j}=f,Z=L-1-f.padInfo.top,X=B-1-f.padInfo.left,J=G/V;for(let Y=0;Y<O;++Y)for(let et=0;et<V;++et)for(let nt=0;nt<M;++nt){let ct=nt-Z,ut=Math.max(0,Math.ceil(ct/K)),ht=Math.min(U,(L+ct)/K);for(let bt=0;bt<W;++bt){let Rt=bt-X,Ot=Math.max(0,Math.ceil(Rt/j)),Ut=Math.min(H,(B+Rt)/j),Gt=0;for(let At=ut;At<ht;++At){let Zt=At*K-ct;for(let te=Ot;te<Ut;++te){let Lr=te*j-Rt,ue=w*Y+N*At+$*te,to=F*(L-1-Zt)+A*(B-1-Lr)+D*et;for(let Be=0;Be<J;++Be){let Do=et*J+Be,lr=S[ue+Do],Br=R[to+Be];Gt+=lr*Br}}}g[h*Y+x*nt+b*bt+et]=Gt}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var jN={kernelName:Hs,backendName:"cpu",kernelFunc:c4};function u4(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,a=tt([n,n],o.dtype),i=a.values;for(let u=0;u<s.length;u++)i[u*n+u]=s[u];let c=[...o.shape,...o.shape];return e.makeTensorInfo(c,a.dtype,a.values)}var XN={kernelName:qs,backendName:"cpu",kernelFunc:u4};var YN={kernelName:Ks,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:a,dilations:i}=e,c=t,u=c.data.get(o.dataId).values,l=o.shape.length,p=c.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:d,inWidth:g,inChannels:h,outHeight:x,outWidth:b,padInfo:S,strideHeight:w,strideWidth:N,filterHeight:$,filterWidth:R,dilationHeight:F,dilationWidth:A,outShape:D}=v.computeDilation2DInfo(o.shape,n.shape,s,a,"NHWC",i),O=y.sizeFromShape(D),L=D.length,B=y.getArrayFromDType(o.dtype,O);for(let M=0;M<f;++M)for(let W=0;W<x;++W){let G=W*w-S.top;for(let U=0;U<b;++U){let H=U*N-S.left;for(let K=0;K<h;++K){let j=Number.MIN_SAFE_INTEGER;for(let X=0;X<$;++X){let J=G+X*F;if(J>=0&&J<d)for(let Y=0;Y<R;++Y){let et=H+Y*A;if(et>=0&&et<g){let nt=y.locToIndex([M,J,et,K],l,y.computeStrides(o.shape)),ct=y.locToIndex([X,Y,K],m,y.computeStrides(n.shape)),ut=u[nt]+p[ct];ut>j&&(j=ut)}}}let Z=y.locToIndex([M,W,U,K],L,y.computeStrides(D));B[Z]=j}}}return{dataId:c.write(y.toTypedArray(B,o.dtype),D,o.dtype),shape:D,dtype:o.dtype}}};var ZN={kernelName:kf,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:c}=e,u=t,l=y.toNestedArray(o.shape,u.data.get(o.dataId).values),p=y.toNestedArray(n.shape,u.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:b,strideHeight:S,strideWidth:w,filterHeight:N,filterWidth:$,dilationHeight:R,dilationWidth:F,outShape:A}=v.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",c);y.assert(s.rank===A.length,()=>`Error in ${kf}, dy must have the same rank as output ${A.length}, but got ${s.rank}`);let D=y.toNestedArray(A,u.data.get(s.dataId).values),O=y.makeZerosNestedTypedArray(n.shape,n.dtype);for(let B=0;B<m;++B)for(let V=0;V<h;++V){let M=V*S-b.top;for(let W=0;W<x;++W){let G=W*w-b.left;for(let U=0;U<g;++U){let H=Number.MIN_SAFE_INTEGER,K=0,j=0;for(let Z=0;Z<N;++Z){let X=M+Z*R;if(X>=0&&X<f)for(let J=0;J<$;++J){let Y=G+J*F;if(Y>=0&&Y<d){let et=l[B][X][Y][U]+p[Z][J][U];et>H&&(H=et,K=Z,j=J)}}}O[K][j][U]+=D[B][V][W][U]}}}return{dataId:u.write(y.toTypedArray(O,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var QN={kernelName:Nf,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:a,pad:i,dilations:c}=e,u=t,l=y.toNestedArray(o.shape,u.data.get(o.dataId).values),p=y.toNestedArray(n.shape,u.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:d,inChannels:g,outHeight:h,outWidth:x,padInfo:b,strideHeight:S,strideWidth:w,filterHeight:N,filterWidth:$,dilationHeight:R,dilationWidth:F,outShape:A}=v.computeDilation2DInfo(o.shape,n.shape,a,i,"NHWC",c);y.assert(s.rank===A.length,()=>`Error in ${Nf}, dy must have the same rank as output ${A.length}, but got ${s.rank}`);let D=y.toNestedArray(A,u.data.get(s.dataId).values),O=y.makeZerosNestedTypedArray(o.shape,o.dtype);for(let B=0;B<m;++B)for(let V=0;V<h;++V){let M=V*S-b.top;for(let W=0;W<x;++W){let G=W*w-b.left;for(let U=0;U<g;++U){let H=Number.MIN_SAFE_INTEGER,K=M<0?0:M,j=G<0?0:G;for(let Z=0;Z<N;++Z){let X=M+Z*R;if(X>=0&&X<f)for(let J=0;J<$;++J){let Y=G+J*F;if(Y>=0&&Y<d){let et=l[B][X][Y][U]+p[Z][J][U];et>H&&(H=et,K=X,j=Y)}}}O[B][K][j][U]+=D[B][V][W][U]}}}return{dataId:u.write(y.toTypedArray(O,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function Jr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"sum");let i;n.dtype==="bool"?i=rr({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):i=de({inputs:{x:n},backend:e});let c=i.shape.length,u=y.parseAxisParam(s,i.shape),l=v.getAxesPermutation(u,c),p=u,m=i;l!=null&&(m=Vt({inputs:{x:i},backend:e,attrs:{perm:l}}),p=v.getInnerMostAxes(p.length,c)),v.assertAxesAreInnerMostDims("sum",p,m.shape.length);let[f,d]=v.computeOutAndReduceShapes(m.shape,p),g=v.upcastType(m.dtype,"int32"),h=vi(e,f,g),x=y.sizeFromShape(d),b=e.data.get(h.dataId).values,S=e.data.get(m.dataId).values;for(let w=0;w<b.length;++w){let N=w*x,$=0;for(let R=0;R<x;++R)$+=S[N+R];b[w]=$}if(a){let w=v.expandShapeToKeepDim(h.shape,u),N=h;h=dt({inputs:{x:h},backend:e,attrs:{shape:w}}),e.disposeIntermediateTensorInfo(N)}return e.disposeIntermediateTensorInfo(i),l!=null&&e.disposeIntermediateTensorInfo(m),h}var JN={kernelName:"Sum",backendName:"cpu",kernelFunc:Jr};function l4(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:a,summedDims:i,idDims:c}=v.decodeEinsumEquation(n,s.length);v.checkEinsumDimSizes(a.length,c,s);let{path:u,steps:l}=v.getEinsumComputePath(i,c),p=l.length,m=null,f=a.length,d=[];for(let g=0;g<p;++g){for(let h of l[g]){let{permutationIndices:x,expandDims:b}=v.getEinsumPermutation(f,c[h]),S;v.isIdentityPermutation(x)?S=s[h]:(S=Vt({inputs:{x:s[h]},backend:e,attrs:{perm:x}}),d.push(S));let w=S.shape.slice();for(let N=0;N<b.length;++N)w.splice(b[N],0,1);y.arraysEqual(S.shape,w)||(S=dt({inputs:{x:S},backend:e,attrs:{shape:w}}),d.push(S)),m===null?m=S:(m=as({inputs:{a:S,b:m},backend:e}),d.push(m))}g<p-1&&(u[g]>=0&&(m=Jr({inputs:{x:m},backend:e,attrs:{axis:u[g]-(a.length-f),keepDims:!1}}),d.push(m)),f--)}for(let g of d)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var tk={kernelName:js,backendName:"cpu",kernelFunc:l4};function p4(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;z([o,n],"eluGrad");let s=new Float32Array(y.sizeFromShape(n.shape)),a=e.data.get(n.dataId).values,i=e.data.get(o.dataId).values;for(let c=0;c<a.length;++c){let u=a[c];u>=1?s[c]=i[c]:s[c]=i[c]*(u+1)}return e.makeTensorInfo(n.shape,"float32",s)}var ek={kernelName:ru,backendName:"cpu",kernelFunc:p4};var m4=v.ERF_P,f4=v.ERF_A1,d4=v.ERF_A2,h4=v.ERF_A3,g4=v.ERF_A4,x4=v.ERF_A5,y4=it("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+m4*e);return t*(1-((((x4*o+g4)*o+h4)*o+d4)*o+f4)*o*Math.exp(-e*e))}),rk={kernelName:"Erf",backendName:"cpu",kernelFunc:y4};function Ui(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,a=n.shape.length,i=n.shape.slice(),c=s;return s<0&&(y.assert(-(a+1)<=s,()=>`Axis must be in the interval [${-(a+1)}, ${a}]`),c=a+s+1),i.splice(c,0,1),dt({inputs:{x:n},backend:e,attrs:{shape:i}})}var ok={kernelName:Xs,backendName:"cpu",kernelFunc:Ui};var b4=xt((r,t)=>r/t),zc=Ct(jo,b4),Wc={kernelName:jo,backendName:"cpu",kernelFunc:zc};function Qm(r,t,e){let o=r.shape,n=o[0],s=o[1],a=e.data.get(r.dataId),i=a.complexTensorInfos.real,c=a.complexTensorInfos.imag,u=[n,s],l=y.sizeFromShape(u),p=y.getTypedArrayFromDType("float32",l),m=y.getTypedArrayFromDType("float32",l);for(let h=0;h<n;h++){let x=sr({inputs:{x:i},backend:e,attrs:{begin:[h,0],size:[1,s]}}),b=sr({inputs:{x:c},backend:e,attrs:{begin:[h,0],size:[1,s]}}),S=oe({inputs:{real:x,imag:b},backend:e}),{real:w,imag:N}=C4(S,t,e),$=v.mergeRealAndImagArrays(w,N);for(let R=0;R<s;R++){let F=v.getComplexWithIndex($,R);p[h*s+R]=F.real,m[h*s+R]=F.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),e.disposeIntermediateTensorInfo(S)}let f=e.makeTensorInfo(u,"float32",p),d=e.makeTensorInfo(u,"float32",m),g=oe({inputs:{real:f,imag:d},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),g}function C4(r,t,e){let o=y.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,a=e.data.get(n.complexTensorInfos.imag.dataId).values;if(T4(o)){let i=yg(s,a,o,t,e),c=[r.shape[0],r.shape[1]];if(t){let u=e.makeTensorInfo(c,"float32",i.real),l=e.makeTensorInfo(c,"float32",i.imag),p=e.makeTensorInfo([],"float32",y.createScalarValue(o,"float32")),m=de({inputs:{x:p},backend:e}),f=Wc.kernelFunc({inputs:{a:u,b:p},backend:e}),d=Wc.kernelFunc({inputs:{a:l,b:m},backend:e}),g=e.data.get(f.dataId).values,h=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(l),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),{real:g,imag:h}}return i}else{let i=v.mergeRealAndImagArrays(s,a),c=S4(i,o,t);return v.splitRealAndImagArrays(c)}}function T4(r){return(r&r-1)===0}function yg(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=v.mergeRealAndImagArrays(r,t),a=e/2,i=v.complexWithEvenIndex(s),c=i.real,u=i.imag,l=[c.length],p=n.makeTensorInfo(l,"float32",c),m=n.makeTensorInfo(l,"float32",u),f=oe({inputs:{real:p,imag:m},backend:n}),d=v.complexWithOddIndex(s),g=d.real,h=d.imag,x=[g.length],b=n.makeTensorInfo(x,"float32",g),S=n.makeTensorInfo(x,"float32",h),w=oe({inputs:{real:b,imag:S},backend:n}),N=yg(c,u,a,o,n),$=N.real,R=N.imag,F=[$.length],A=n.makeTensorInfo(F,"float32",$),D=n.makeTensorInfo(F,"float32",R),O=oe({inputs:{real:A,imag:D},backend:n}),L=yg(g,h,a,o,n),B=L.real,V=L.imag,M=[B.length],W=n.makeTensorInfo(M,"float32",B),G=n.makeTensorInfo(M,"float32",V),U=oe({inputs:{real:W,imag:G},backend:n}),H=v.exponents(e,o),K=[H.real.length],j=n.makeTensorInfo(K,"float32",H.real),Z=n.makeTensorInfo(K,"float32",H.imag),X=oe({inputs:{real:j,imag:Z},backend:n}),J=as({inputs:{a:X,b:U},backend:n}),Y=Dr({inputs:{a:O,b:J},backend:n}),et=Ac({inputs:{a:O,b:J},backend:n}),nt=er({inputs:{input:Y},backend:n}),ct=er({inputs:{input:et},backend:n}),ut=Pr({inputs:{input:Y},backend:n}),ht=Pr({inputs:{input:et},backend:n}),bt=Fo({inputs:[nt,ct],backend:n,attrs:{axis:0}}),Rt=Fo({inputs:[ut,ht],backend:n,attrs:{axis:0}}),Ot=n.data.get(bt.dataId).values,Ut=n.data.get(Rt.dataId).values;return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(S),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(A),n.disposeIntermediateTensorInfo(D),n.disposeIntermediateTensorInfo(O),n.disposeIntermediateTensorInfo(W),n.disposeIntermediateTensorInfo(G),n.disposeIntermediateTensorInfo(U),n.disposeIntermediateTensorInfo(j),n.disposeIntermediateTensorInfo(Z),n.disposeIntermediateTensorInfo(X),n.disposeIntermediateTensorInfo(J),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(et),n.disposeIntermediateTensorInfo(nt),n.disposeIntermediateTensorInfo(ut),n.disposeIntermediateTensorInfo(ct),n.disposeIntermediateTensorInfo(ht),n.disposeIntermediateTensorInfo(bt),n.disposeIntermediateTensorInfo(Rt),{real:Ot,imag:Ut}}function S4(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,a=0;for(let i=0;i<t;i++){let c=v.exponent(n*i,t,e),u=v.getComplexWithIndex(r,i);s+=u.real*c.real-u.imag*c.imag,a+=u.real*c.imag+u.imag*c.real}e&&(s/=t,a/=t),v.assignToTypedArray(o,s,a,n)}return o}function w4(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=dt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),c=Qm(i,!1,e),u=dt({inputs:{x:c},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(c),u}var nk={kernelName:"FFT",backendName:"cpu",kernelFunc:w4};function Gc(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,a=s||y.inferDtype(n),i=y.getArrayFromDType(a,y.sizeFromShape(o));return I4(i,n,a),t.makeTensorInfo(o,a,i)}var sk={kernelName:Ys,backendName:"cpu",kernelFunc:Gc};function I4(r,t,e){r.fill(t)}var ak={kernelName:Zs,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[a,i,c,u]=o.shape,l=n.data.get(o.dataId).values;for(let m=0;m<a;m++){let f=m*c*i*u;for(let d=0;d<i;d++){let g=d*(c*u);for(let h=0;h<c;h++){let x=h*u;for(let b=0;b<u;b++){let S=Math.round(c-h-1),w=f+g+x+b,N=l[w];if(S>=0&&S<c){let $=S*u,R=f+g+$+b;N=l[R]}s[w]=N}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var v4=xt((r,t)=>Math.floor(r/t)),N4=Ct(Qo,v4,null,"int32"),ik={kernelName:Qo,backendName:"cpu",kernelFunc:N4};function k4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:u,dataFormat:l,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=gg({inputs:{x:n,filter:s},backend:e,attrs:{strides:c,pad:u,dataFormat:l,dilations:p,dimRoundingMode:m}});if(a){let h=g;if(l==="NCHW"&&a.shape.length===1&&a.shape[0]!==1){let x=dt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});g=Dr({inputs:{a:g,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else g=Dr({inputs:{a:g,b:a},backend:e});e.disposeIntermediateTensorInfo(h)}if(f){let h=g;if(l==="NCHW"&&f==="prelu"&&i.shape.length===1&&i.shape[0]!==1){let x=dt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});g=ds(e,g,f,x,d),e.disposeIntermediateTensorInfo(x)}else g=ds(e,g,f,i,d);e.disposeIntermediateTensorInfo(h)}return g}var ck={kernelName:Rn,backendName:"cpu",kernelFunc:k4};function E4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:a,preluActivationWeights:i}=t,{strides:c,pad:u,dataFormat:l,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:d}=o,g=xg({inputs:{x:n,filter:s},backend:e,attrs:{strides:c,pad:u,dataFormat:l,dilations:p,dimRoundingMode:m}});if(a){let h=g;g=Dr({inputs:{a:g,b:a},backend:e}),e.disposeIntermediateTensorInfo(h)}if(f){let h=g;g=ds(e,g,f,i,d),e.disposeIntermediateTensorInfo(h)}return g}var uk={kernelName:Fn,backendName:"cpu",kernelFunc:E4};function $4(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=y.sizeFromShape(o.shape),a=n.shape,i=a[a.length-1],[c,u,l,p]=v.prepareAndValidate(o,n);if(u===0)return e.makeTensorInfo(c,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),d=cp(m,f,o.dtype,u,i,l,p,o.shape,s);return e.makeTensorInfo(c,o.dtype,d.values)}var lk={kernelName:ta,backendName:"cpu",kernelFunc:$4};function R4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:a,batchDims:i}=o;z([n,s],"gatherV2");let c=y.parseAxisParam(a,n.shape)[0],u=e.data.get(s.dataId).values,l=n.shape[c];for(let w=0;w<u.length;++w){let N=u[w];y.assert(N<=l-1&&N>=0,()=>`GatherV2: the index value ${N} is not in [0, ${l-1}]`)}let p=i;i==null&&(p=0);let m=y.sizeFromShape(s.shape),f=v.segment_util.collectGatherOpShapeInfo(n,s,c,p),d=dt({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),g=dt({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),h=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(g),b=e.bufferSync(d),S=up(b,x,h);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),e.makeTensorInfo(f.outputShape,S.dtype,S.values)}var pk={kernelName:Js,backendName:"cpu",kernelFunc:R4};function F4(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],a=n/s,i=dt({inputs:{x:o},backend:e,attrs:{shape:[a,s]}}),c=Qm(i,!0,e),u=dt({inputs:{x:c},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(c),u}var mk={kernelName:ea,backendName:"cpu",kernelFunc:F4};var A4=it(en,r=>Number.isFinite(r)?1:0,"bool"),fk={kernelName:en,backendName:"cpu",kernelFunc:A4};var _4=it(rn,r=>Math.abs(r)===1/0?1:0,"bool"),dk={kernelName:rn,backendName:"cpu",kernelFunc:_4};var D4=it(on,r=>Number.isNaN(r)?1:0,"bool"),hk={kernelName:on,backendName:"cpu",kernelFunc:D4};function O4(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,a=lp(o,n,s);return t.makeTensorInfo([a.length],"float32",a)}var gk={kernelName:na,backendName:"cpu",kernelFunc:O4};var P4=it(an,r=>Math.log1p(r)),xk={kernelName:an,backendName:"cpu",kernelFunc:P4};var L4=xt((r,t)=>r&&t),B4=Ct(cn,L4,null,"bool"),yk={kernelName:cn,backendName:"cpu",kernelFunc:B4};var M4=it(un,r=>r?0:1,"bool"),bk={kernelName:un,backendName:"cpu",kernelFunc:M4};var V4=xt((r,t)=>r||t),U4=Ct(ln,V4,null,"bool"),Ck={kernelName:ln,backendName:"cpu",kernelFunc:U4};function z4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:a,alpha:i,beta:c}=o;z(n,"LRN");let u=n.shape[3],l=u-1,p=e.data.get(n.dataId).values,m=y.sizeFromShape(n.shape),f=new Float32Array(m);function d(g){let h=g%u,x=g-h+Math.max(0,h-s),b=g-h+Math.min(h+s,l),S=0;for(;x<=b;x++){let w=p[x];S+=w*w}return S}for(let g=0;g<m;g++){let h=d(g),x=p[g]*Math.pow(a+i*h,-c);f[g]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var Tk={kernelName:"LRN",backendName:"cpu",kernelFunc:z4};function W4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:a}=t,{depthRadius:i,bias:c,alpha:u,beta:l}=o;z(a,"LRNGrad");let p=y.sizeFromShape(a.shape),m=a.shape[3],f=e.data.get(a.dataId).values,d=e.data.get(n.dataId).values,g=e.data.get(s.dataId).values,h=new Float32Array(p),x=p;for(let b=0;b<x;b++){let S=b%m,w=b-S+Math.max(0,S-i),N=b-S+Math.min(m,S+i+1),$=0;for(let R=w;R<N;R++)$+=Math.pow(d[R],2);$=u*$+c;for(let R=w;R<N;R++){let F=-2*u*l*d[R]*g[b]/$;b===R&&(F+=Math.pow($,-l)),F*=f[b],h[R]+=F}}return e.makeTensorInfo(a.shape,n.dtype,h)}var Sk={kernelName:ou,backendName:"cpu",kernelFunc:W4};function bg(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:a}=o,i=e,c=n.shape,u=c.length,l=y.parseAxisParam(s,c),p=l,m=v.getAxesPermutation(p,u),f=i.data.get(n.dataId).values;if(m!=null){let w=new Array(u);for(let N=0;N<w.length;N++)w[N]=c[m[N]];f=Ei(f,c,n.dtype,m,w),p=v.getInnerMostAxes(p.length,u),c=w}z(n,"max"),v.assertAxesAreInnerMostDims("max",p,u);let[d,g]=v.computeOutAndReduceShapes(c,p),h=y.sizeFromShape(g),x=pp(f,h,d,n.dtype),b=i.write(x,d,n.dtype),S=d;return a&&(S=v.expandShapeToKeepDim(d,l)),{dataId:b,shape:S,dtype:n.dtype}}var wk={kernelName:"Max",backendName:"cpu",kernelFunc:bg};function G4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;z(n,"maxPool");let{filterSize:s,strides:a,pad:i,dimRoundingMode:c}=o,u=1;y.assert(v.eitherStridesOrDilationsAreOne(a,u),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${a} and dilations '${u}'`);let l=v.computePool2DInfo(n.shape,s,a,u,i,c),p;if(l.filterWidth===1&&l.filterHeight===1&&y.arraysEqual(l.inShape,l.outShape))p=de({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),d=Vi(m,n.shape,n.dtype,f,l,"max");p=e.makeTensorInfo(l.outShape,n.dtype,d.values)}return p}var Ik={kernelName:sa,backendName:"cpu",kernelFunc:G4};function H4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:a,pad:i,dimRoundingMode:c,dataFormat:u}=o;z(n,"maxPool3d");let l=v.computePool3DInfo(n.shape,s,a,1,i,c,u),p=e.data.get(n.dataId).values,m=Zm(p,n.shape,n.dtype,y.computeStrides(n.shape),l,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var vk={kernelName:aa,backendName:"cpu",kernelFunc:H4};function q4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:a,strides:i,pad:c,dimRoundingMode:u}=o;z([n,s],"maxPool3DGrad");let l=v.computePool3DInfo(s.shape,a,i,1,c,u),p=e.bufferSync(s),m=CN(p,l),f=l.strideDepth,d=l.strideHeight,g=l.strideWidth,h=l.dilationDepth,x=l.dilationHeight,b=l.dilationWidth,S=l.effectiveFilterDepth,w=l.effectiveFilterHeight,N=l.effectiveFilterWidth,$=S-1-l.padInfo.front,R=N-1-l.padInfo.left,F=w-1-l.padInfo.top,A=tt(s.shape,"float32"),D=e.bufferSync(n);for(let O=0;O<l.batchSize;++O)for(let L=0;L<l.inChannels;++L)for(let B=0;B<l.inDepth;++B)for(let V=0;V<l.inHeight;++V)for(let M=0;M<l.inWidth;++M){let W=B-$,G=V-F,U=M-R,H=0;for(let K=0;K<S;K+=h){let j=(W+K)/f;if(!(j<0||j>=l.outDepth||Math.floor(j)!==j))for(let Z=0;Z<w;Z+=x){let X=(G+Z)/d;if(!(X<0||X>=l.outHeight||Math.floor(X)!==X))for(let J=0;J<N;J+=b){let Y=(U+J)/g;if(Y<0||Y>=l.outWidth||Math.floor(Y)!==Y)continue;let et=S*w*N-1-m.get(O,j,X,Y,L),nt=K*w*N+Z*N+J,ct=et===nt?1:0;if(ct===0)continue;let ut=D.get(O,j,X,Y,L);H+=ut*ct}}}A.set(H,O,B,V,M,L)}return e.makeTensorInfo(A.shape,A.dtype,A.values)}var Nk={kernelName:su,backendName:"cpu",kernelFunc:q4};function K4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:a}=t,i=s;z([s,a],"maxPoolGrad");let{filterSize:c,strides:u,pad:l,dimRoundingMode:p}=o,m=v.computePool2DInfo(i.shape,c,u,1,l,p),f=e.data.get(i.dataId).values,d=tt(m.outShape,i.dtype,Ym(f,i.shape,i.dtype,m).values),g=m.strideHeight,h=m.strideWidth,x=m.dilationHeight,b=m.dilationWidth,S=m.effectiveFilterHeight,w=m.effectiveFilterWidth,N=w-1-m.padInfo.left,$=S-1-m.padInfo.top,R=tt(i.shape,"float32"),F=e.data.get(n.dataId).values,A=tt(n.shape,"float32",F);for(let D=0;D<m.batchSize;++D)for(let O=0;O<m.inChannels;++O)for(let L=0;L<m.inHeight;++L)for(let B=0;B<m.inWidth;++B){let V=L-$,M=B-N,W=0;for(let G=0;G<S;G+=x){let U=(V+G)/g;if(!(U<0||U>=m.outHeight||Math.floor(U)!==U))for(let H=0;H<w;H+=b){let K=(M+H)/h;if(K<0||K>=m.outWidth||Math.floor(K)!==K)continue;let j=S*w-1-d.get(D,U,K,O),Z=G*w+H,X=j===Z?1:0;if(X===0)continue;let J=A.get(D,U,K,O);W+=J*X}}R.set(W,D,L,B,O)}return e.makeTensorInfo(R.shape,R.dtype,R.values)}var kk={kernelName:nu,backendName:"cpu",kernelFunc:K4};function Ek(r,t,e,o,n){let s=y.computeStrides(t),a=Vi(r,t,e,s,n,"max"),i=Ym(r,t,e,n,!0,o);return[a.values,i.values]}var $k={kernelName:ia,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:a,includeBatchInIndex:i}=t,c=e;z(o,"MaxPoolWithArgmax");let u=c.data.get(o.dataId).values,l=v.computePool2DInfo(o.shape,n,s,[1,1],a),[p,m]=Ek(u,o.shape,o.dtype,i,l),f=c.write(p,l.outShape,o.dtype),d=c.write(m,l.outShape,o.dtype);return[{dataId:f,shape:l.outShape,dtype:o.dtype},{dataId:d,shape:l.outShape,dtype:"int32"}]}};function j4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o,i=y.parseAxisParam(s,n.shape),u=v.computeOutAndReduceShapes(n.shape,i)[1],l=y.sizeFromShape(u),p=[],m=e.makeTensorInfo([],"float32",new Float32Array([l]));p.push(m);let f=rr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});p.push(f);let d=zc({inputs:{a:f,b:m},backend:e});p.push(d);let g=Jr({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:a}});return p.forEach(h=>e.disposeIntermediateTensorInfo(h)),g}var Rk={kernelName:ca,backendName:"cpu",kernelFunc:j4};function X4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:a}=o;z(n,"min");let i=y.parseAxisParam(s,n.shape),c=i,u=v.getAxesPermutation(c,n.shape.length),l=n;u!=null&&(l=Vt({inputs:{x:n},backend:e,attrs:{perm:u}}),c=v.getInnerMostAxes(c.length,n.shape.length)),v.assertAxesAreInnerMostDims("min",c,l.shape.length);let[p,m]=v.computeOutAndReduceShapes(l.shape,c),f=y.sizeFromShape(m),d=y.makeZerosTypedArray(y.sizeFromShape(p),l.dtype),g=e.data.get(l.dataId).values;for(let x=0;x<d.length;++x){let b=x*f,S=g[b];for(let w=0;w<f;++w){let N=g[b+w];(Number.isNaN(N)||N<S)&&(S=N)}d[x]=S}u!=null&&e.disposeIntermediateTensorInfo(l);let h=e.makeTensorInfo(p,l.dtype,d);if(a){let x=v.expandShapeToKeepDim(p,i),b=dt({inputs:{x:h},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(h),b}return h}var Fk={kernelName:"Min",backendName:"cpu",kernelFunc:X4};function Y4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:a}=o;z(n,"mirrorPad");let i=s.map((S,w)=>S[0]+n.shape[w]+S[1]),c=s.map(S=>S[0]),u=s.map((S,w)=>S[0]+n.shape[w]),l=a==="reflect"?0:1,p=e.data.get(n.dataId).values,m=n.shape.length,f=y.computeStrides(n.shape),d=y.sizeFromShape(i),g=i.length,h=y.computeStrides(i),x=y.getTypedArrayFromDType(n.dtype,d);for(let S=0;S<d;S++){let w=y.indexToLoc(S,g,h);for(let $=0;$<g;$++)w[$]<c[$]?w[$]=c[$]*2-w[$]-l:w[$]>=u[$]&&(w[$]=(u[$]-1)*2-w[$]+l);w=w.map(($,R)=>$-c[R]);let N=y.locToIndex(w,m,f);x[S]=p[N]}return{dataId:e.write(x,i,n.dtype),shape:i,dtype:n.dtype}}var Ak={kernelName:ua,backendName:"cpu",kernelFunc:Y4};var Z4=xt(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),Q4=Ct("Mod",Z4),_k={kernelName:"Mod",backendName:"cpu",kernelFunc:Q4};var Ok=Xc(Td());function Cg(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,a=n.shape.length,i=s;if(i===-1&&(i=a-1),i!==a-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${a} and dim was ${i}`);let c=y.parseAxisParam([i],n.shape),u=bg({inputs:{x:n},backend:e,attrs:{reductionIndices:c,keepDims:!1}}),l=v.expandShapeToKeepDim(u.shape,c),p=dt({inputs:{x:u},backend:e,attrs:{shape:l}}),m=Ac({inputs:{a:n,b:p},backend:e}),f=Th({inputs:{x:m},backend:e}),d=Jr({inputs:{x:f},backend:e,attrs:{axis:c,keepDims:!1}}),g=dt({inputs:{x:d},backend:e,attrs:{shape:l}}),h=zc({inputs:{a:f,b:g},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(g),h}var Dk={kernelName:Da,backendName:"cpu",kernelFunc:Cg};function J4(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:a,normalized:i}=o;z(n,"multinomial");let c=i?n:Cg({inputs:{logits:n},backend:e,attrs:{dim:-1}}),u=c.shape[0],l=c.shape[1],p=e.data.get(c.dataId).values,m=[u,s],f=y.makeZerosTypedArray(y.sizeFromShape(m),"int32");for(let d=0;d<u;++d){let g=d*l,h=new Float32Array(l-1);h[0]=p[g];for(let S=1;S<h.length;++S)h[S]=h[S-1]+p[g+S];let x=Ok.alea(a.toString()),b=d*s;for(let S=0;S<s;++S){let w=x();f[b+S]=h.length;for(let N=0;N<h.length;N++)if(w<h[N]){f[b+S]=N;break}}}return i||e.disposeIntermediateTensorInfo(c),e.makeTensorInfo(m,"int32",f)}var Pk={kernelName:la,backendName:"cpu",kernelFunc:J4};var tz=me.nonMaxSuppressionV3Impl;function ez(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c}=o;z(n,"NonMaxSuppression");let u=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,{selectedIndices:p}=tz(u,l,a,i,c);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var Lk={kernelName:pa,backendName:"cpu",kernelFunc:ez};var rz=me.nonMaxSuppressionV4Impl;function oz(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,padToMaxOutputSize:u}=o;z(n,"NonMaxSuppressionPadded");let l=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=rz(l,p,a,i,c,u);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var Bk={kernelName:ma,backendName:"cpu",kernelFunc:oz};var nz=me.nonMaxSuppressionV5Impl;function sz(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:a,iouThreshold:i,scoreThreshold:c,softNmsSigma:u}=o;z(n,"NonMaxSuppressionWithScore");let l=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,m=a,f=i,d=c,g=u,{selectedIndices:h,selectedScores:x}=nz(l,p,m,f,d,g);return[e.makeTensorInfo([h.length],"int32",new Int32Array(h)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var Mk={kernelName:fa,backendName:"cpu",kernelFunc:sz};function az(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:a,onValue:i,offValue:c}=o;z(n,"oneHot");let u=y.sizeFromShape(n.shape),l=new Float32Array(u*a);l.fill(c);let p=e.data.get(n.dataId).values;for(let m=0;m<u;++m)p[m]>=0&&p[m]<a&&(l[m*a+p[m]]=i);return e.makeTensorInfo([...n.shape,a],s,l)}var Vk={kernelName:ha,backendName:"cpu",kernelFunc:az};function Hc(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=er({inputs:{input:o},backend:e}),s=Hc({inputs:{x:n},backend:e}),a=Pr({inputs:{input:o},backend:e}),i=Hc({inputs:{x:a},backend:e}),c=oe({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return Gc({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var Uk={kernelName:Xa,backendName:"cpu",kernelFunc:Hc};function zk(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=er({inputs:{input:o},backend:e}),s=zk({inputs:{x:n},backend:e}),a=Pr({inputs:{input:o},backend:e}),i=Hc({inputs:{x:a},backend:e}),c=oe({inputs:{real:s,imag:i},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(i),c}else return Gc({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var Wk={kernelName:da,backendName:"cpu",kernelFunc:zk};function Tg(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Ui({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,a=t[0].dtype;t.forEach(l=>{y.assertShapesMatch(s,l.shape,"All tensors passed to stack must have matching shapes"),y.assert(a===l.dtype,()=>"All tensors passed to stack must have matching dtypes")});let i=[],c=t.map(l=>{let p=Ui({inputs:{input:l},backend:e,attrs:{dim:n}});return i.push(p),p}),u=Fo({inputs:c,backend:e,attrs:{axis:n}});return i.forEach(l=>e.disposeIntermediateTensorInfo(l)),u}var Gk={kernelName:ga,backendName:"cpu",kernelFunc:Tg};function iz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:a}=o;z(n,"pad");let i=s.map((b,S)=>b[0]+n.shape[S]+b[1]),c=s.map(b=>b[0]),u=e.data.get(n.dataId).values,l=y.sizeFromShape(n.shape),p=n.shape.length,m=y.computeStrides(n.shape),f=y.sizeFromShape(i),d=i.length,g=y.computeStrides(i),h=y.getTypedArrayFromDType(n.dtype,f);a!==0&&h.fill(a);for(let b=0;b<l;b++){let w=y.indexToLoc(b,p,m).map(($,R)=>$+c[R]),N=y.locToIndex(w,d,g);h[N]=u[b]}return{dataId:e.write(h,i,n.dtype),shape:i,dtype:n.dtype}}var Jm={kernelName:xa,backendName:"cpu",kernelFunc:iz};var cz=xt((r,t)=>Math.pow(r,t)),uz=Ct("Pow",cz),Hk={kernelName:"Pow",backendName:"cpu",kernelFunc:uz};function lz(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:a}=t,{outputRaggedRank:i}=o,c=n.map(x=>e.data.get(x.dataId).values),u=n.map(x=>x.shape),l=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values,[m,f,d]=mp(c,u,l,s.shape,s.dtype,p,a.shape,i),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),h=e.makeTensorInfo(d,s.dtype,f);return g.concat([h])}var qk={kernelName:Ca,backendName:"cpu",kernelFunc:lz};function pz(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:a,rowPartitionTensors:i}=t,{rowPartitionTypes:c}=o,u=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,p=e.data.get(a.dataId).values,m=i.map(h=>e.data.get(h.dataId).values),f=i.map(h=>h.shape),[d,g]=fp(u,n.shape,l,s.shape,s.dtype,p,a.shape,m,f,c);return e.makeTensorInfo(d,s.dtype,g)}var Kk={kernelName:Ta,backendName:"cpu",kernelFunc:pz};function mz(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:a}=e,i=dp(o,n,a,s);return t.makeTensorInfo([i.length],s,i)}var jk={kernelName:Sa,backendName:"cpu",kernelFunc:mz};var fz=it(hn,r=>1/r),Xk={kernelName:hn,backendName:"cpu",kernelFunc:fz};function dz(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;z(n,"resizeBilinear");let c=y.computeStrides(n.shape),[u,l]=i,[p,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(y.sizeFromShape([p,u,l,d])),x=[s&&u>1?m-1:m,s&&l>1?f-1:f],b=[s&&u>1?u-1:u,s&&l>1?l-1:l],S=0,w=x[0]/b[0],N=x[1]/b[1];for(let $=0;$<p;$++)for(let R=0;R<u;R++){let F;a?F=w*(R+.5)-.5:F=w*R;let A=Math.max(0,Math.floor(F)),D=F-A,O=Math.min(m-1,Math.ceil(F)),L=$*c[0]+A*c[1],B=$*c[0]+O*c[1];for(let V=0;V<l;V++){let M;a?M=N*(V+.5)-.5:M=N*V;let W=Math.max(0,Math.floor(M)),G=M-W,U=Math.min(f-1,Math.ceil(M)),H=L+W*c[2],K=B+W*c[2],j=L+U*c[2],Z=B+U*c[2];for(let X=0;X<d;X++){let J=g[H+X],Y=g[K+X],et=g[j+X],nt=g[Z+X],ct=J+(et-J)*G,ut=Y+(nt-Y)*G,ht=ct+(ut-ct)*D;h[S++]=ht}}}return e.makeTensorInfo([p,u,l,d],"float32",h)}var Yk={kernelName:Na,backendName:"cpu",kernelFunc:dz};function hz(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;z([s,n],"resizeBilinearGrad");let i=y.computeStrides(n.shape),[c,u,l,p]=n.shape,[,m,f]=s.shape,d=new Float32Array(c*u*l*p),g=[a&&m>1?u-1:u,a&&f>1?l-1:l],h=[a&&m>1?m-1:m,a&&f>1?f-1:f],x=g[0]/h[0],b=g[1]/h[1],S=e.data.get(s.dataId).values,w=0;for(let N=0;N<c;N++){let $=N*i[0];for(let R=0;R<m;R++){let F=R*x,A=Math.floor(F),D=Math.min(Math.ceil(F),u-1),O=$+A*i[1],L=$+D*i[1],B=F-A,V=1-B;for(let M=0;M<f;M++){let W=M*b,G=Math.floor(W),U=Math.min(Math.ceil(W),l-1),H=W-G,K=1-H,j=O+G*i[2],Z=O+U*i[2],X=L+G*i[2],J=L+U*i[2],Y=V*K,et=V*H,nt=B*K,ct=B*H;for(let ut=0;ut<p;ut++){let ht=S[w++];d[j+ut]+=ht*Y,d[Z+ut]+=ht*et,d[X+ut]+=ht*nt,d[J+ut]+=ht*ct}}}}return e.makeTensorInfo([c,l,u,p],"float32",d)}var Zk={kernelName:iu,backendName:"cpu",kernelFunc:hz};function gz(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:a,size:i}=o;z(n,"resizeNearestNeighbor");let c=y.computeStrides(n.shape),[u,l]=i,[p,m,f,d]=n.shape,g=e.data.get(n.dataId).values,h=new Float32Array(p*u*l*d),x=[s&&u>1?m-1:m,s&&l>1?f-1:f],b=[s&&u>1?u-1:u,s&&l>1?l-1:l],S=x[0]/b[0],w=x[1]/b[1],N=0;for(let $=0;$<p;$++){let R=$*c[0];for(let F=0;F<u;F++){let A=a?S*(F+.5):S*F,D=Math.min(m-1,s?Math.round(A):Math.floor(A));a&&(D=Math.max(0,D));let O=R+D*c[1];for(let L=0;L<l;L++){let B=a?w*(L+.5):w*L,V=Math.min(f-1,s?Math.round(B):Math.floor(B));a&&(V=Math.max(0,V));let M=O+V*c[2];for(let W=0;W<d;W++){let G=g[M+W];h[N++]=G}}}}return e.makeTensorInfo([p,u,l,d],n.dtype,h)}var Qk={kernelName:va,backendName:"cpu",kernelFunc:gz};function xz(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:a}=o;z([s,n],"resizeNearestNeighborGrad");let i=y.computeStrides(n.shape),c=y.computeStrides(s.shape),[u,l,p,m]=n.shape,[,f,d]=s.shape,g=new Float32Array(u*l*p*m),h=e.data.get(s.dataId).values,x=[a&&f>1?l-1:l,a&&d>1?p-1:p],b=[a&&f>1?f-1:f,a&&d>1?d-1:d],S=x[0]/b[0],w=x[1]/b[1],N=1/S,$=1/w,R=Math.ceil(N)*2+2,F=Math.ceil($)*2+2;for(let A=0;A<u;A++){let D=A*i[0];for(let O=0;O<l;O++){let L=D+O*i[1],B=Math.floor(O*N),V=Math.floor(B-R/2);for(let M=0;M<p;M++){let W=L+M*i[2],G=Math.floor(M*$),U=Math.floor(G-F/2);for(let H=0;H<m;H++){let K=0;for(let j=0;j<R;j++){let Z=j+V;if(Z<0||Z>=f)continue;let X=D+Z*c[1],J=Z*S,Y=Math.min(l-1,a?Math.round(J):Math.floor(J));if(O===Y)for(let et=0;et<F;et++){let nt=et+U;if(nt<0||nt>=d)continue;let ct=X+nt*c[2],ut=nt*w,ht=Math.min(p-1,a?Math.round(ut):Math.floor(ut));M===ht&&(K+=h[ct+H])}}g[W+H]=K}}}}return e.makeTensorInfo(n.shape,n.dtype,g)}var Jk={kernelName:au,backendName:"cpu",kernelFunc:xz};function yz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;z(n,"reverse");let a=n.shape.length,i=y.parseAxisParam(s,n.shape);if(a===0)return de({inputs:{x:n},backend:e});let c=new Nt(n.shape,n.dtype),u=e.bufferSync(n);for(let l=0;l<c.size;l++){let p=c.indexToLoc(l),m=p.slice();i.forEach(f=>m[f]=n.shape[f]-1-m[f]),c.set(u.get(...m),...p)}return e.makeTensorInfo(c.shape,c.dtype,c.values)}var tE={kernelName:ka,backendName:"cpu",kernelFunc:yz};var eE={kernelName:Ya,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:a}=t,i=e,c=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[u,l,p,m]=o.shape,[f,d]=v.getImageCenter(a,l,p),g=255,h=Math.sin(n),x=Math.cos(n),b=i.data.get(o.dataId).values;for(let w=0;w<u;w++){let N=w*p*l*m;for(let $=0;$<l;$++){let R=$*(p*m);for(let F=0;F<p;F++){let A=F*m;for(let D=0;D<m;D++){let O=[u,$,F,D],L=O[2],B=O[1],V=(L-f)*x-(B-d)*h,M=(L-f)*h+(B-d)*x;V=Math.round(V+f),M=Math.round(M+d);let W=s;if(typeof s!="number"&&(D===3?W=g:W=s[D]),V>=0&&V<p&&M>=0&&M<l){let U=M*(p*m),H=V*m,K=N+U+H+D;W=b[K]}let G=N+R+A+D;c[G]=W}}}}return{dataId:i.write(c,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var bz=it(yn,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),rE={kernelName:yn,backendName:"cpu",kernelFunc:bz};function Cz(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:a}=o,{sliceRank:i,numUpdates:c,sliceSize:u,strides:l,outputSize:p}=v.calculateShapes(s,n,a),m=!0,f=e.bufferSync(n),d=e.bufferSync(s),g=Xr(f,d,a,p,u,c,i,l,0,m);return e.makeTensorInfo(a,g.dtype,g.values)}var oE={kernelName:Ea,backendName:"cpu",kernelFunc:Cz};function Tz(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function Sz(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function nE(r,t,e,o,n,s){let a=y.getArrayFromDType("int32",e*n);for(let i=0;i<e;++i){let c=r.slice(i*o,(i+1)*o),u=i*n;for(let l=0;l<n;++l)a[u+l]=s==="left"?Tz(c,t[l+u]):Sz(c,t[l+u])}return a}function wz(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:a}=o,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=nE(i,c,n.shape[0],n.shape[1],s.shape[1],a);return e.makeTensorInfo(s.shape,"int32",u)}var sE={kernelName:$a,backendName:"cpu",kernelFunc:wz};function Iz(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;z([o,n,s],"select");let a=o.shape.length,i=e.data.get(o.dataId).values,c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,l=Qt(n.dtype,s.dtype),p=y.makeZerosTypedArray(y.sizeFromShape(n.shape),l),m=0,f=a===0||a>1||n.shape.length===1?1:y.sizeFromShape(n.shape.slice(1));for(let d=0;d<i.length;d++)for(let g=0;g<f;g++)i[d]===1?p[m++]=c[d]:p[m++]=u[d];return e.makeTensorInfo(n.shape,l,p)}var aE={kernelName:Ra,backendName:"cpu",kernelFunc:Iz};var vz=v.SELU_SCALEALPHA,Nz=v.SELU_SCALE,kz=it(Cn,r=>r>=0?Nz*r:vz*(Math.exp(r)-1)),iE={kernelName:Cn,backendName:"cpu",kernelFunc:kz};var Ez=it(Sn,r=>r<0?-1:r>0?1:0),cE={kernelName:Sn,backendName:"cpu",kernelFunc:Ez};var $z=it("Sin",r=>Math.sin(r)),uE={kernelName:"Sin",backendName:"cpu",kernelFunc:$z};var Rz=it(Tn,r=>Math.sinh(r)),lE={kernelName:Tn,backendName:"cpu",kernelFunc:Rz};var Fz=11920928955078125e-23,pE=Math.log(Fz)+2,Az=it(In,r=>{let t=r>-pE,e=r<pE,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),mE={kernelName:In,backendName:"cpu",kernelFunc:Az};function _z(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:a}=o;z([n],"spaceToBatchND");let i=y.sizeFromShape(s),c=[[0,0]];c.push(...a);for(let $=1+s.length;$<n.shape.length;++$)c.push([0,0]);let u=Jm.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:c,constantValue:0}}),l=v.getReshaped(u.shape,s,i,!1),p=v.getPermuted(l.length,s.length,!1),m=v.getReshapedPermuted(u.shape,s,i,!1),g=dt({inputs:{x:u},backend:e,attrs:{shape:l}}),b=Vt({inputs:{x:g},backend:e,attrs:{perm:p}}),N=dt({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(b),N}var fE={kernelName:Aa,backendName:"cpu",kernelFunc:_z};function Dz(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:a}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(a.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${a.shape}`);let i=e.data.get(o.dataId).values,c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,l=e.data.get(a.dataId).values[0],[p,m,f,d,g]=hp(i,o.shape,o.dtype,c,n.dtype,u,l);return[e.makeTensorInfo(m,o.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var dE={kernelName:Oa,backendName:"cpu",kernelFunc:Dz};function Oz(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let a=Array.from(e.data.get(n.dataId).values),i=e.data.get(o.dataId).values,c=Array.from(e.data.get(s.dataId).values),[u,l,p]=gp(i,o.shape,o.dtype,a,c);return[e.makeTensorInfo(l,o.dtype,u),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var hE={kernelName:Pa,backendName:"cpu",kernelFunc:Oz};function Pz(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[u,l]=$i(a,o.shape,o.dtype,i,c,!0);return e.makeTensorInfo(l,o.dtype,u)}var gE={kernelName:La,backendName:"cpu",kernelFunc:Pz};function Lz(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let a=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,[u,l]=$i(a,o.shape,o.dtype,i,c);return e.makeTensorInfo(l,o.dtype,u)}var xE={kernelName:Ba,backendName:"cpu",kernelFunc:Lz};function Bz(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:a}=t,{outputShape:i}=o,{sliceRank:c,numUpdates:u,sliceSize:l,strides:p,outputSize:m}=v.calculateShapes(s,n,i),f=!1,d=e.bufferSync(n),g;switch(s.dtype){case"bool":{let h=e.bufferSync(s),x=!!e.data.get(a.dataId).values[0];g=Xr(d,h,i,m,l,u,c,p,x,f);break}case"float32":{let h=e.bufferSync(s),x=e.data.get(a.dataId).values[0];g=Xr(d,h,i,m,l,u,c,p,x,f);break}case"int32":{let h=e.bufferSync(s),x=e.data.get(a.dataId).values[0];g=Xr(d,h,i,m,l,u,c,p,x,f);break}case"string":{let h=e.bufferSync(s),x=y.decodeString(e.data.get(a.dataId).values[0]);g=Xr(d,h,i,m,l,u,c,p,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(i,g.dtype,g.values)}var yE={kernelName:Ma,backendName:"cpu",kernelFunc:Bz};function Mz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:a}=o,i=y.parseAxisParam(a,n.shape)[0],c=v.prepareSplitSize(n,s,i),u=new Array(n.shape.length).fill(0),l=n.shape.slice();return c.map(p=>{let m=[...l];m[i]=p;let f=sr({inputs:{x:n},backend:e,attrs:{begin:u,size:m}});return u[i]+=p,f})}var bE={kernelName:_a,backendName:"cpu",kernelFunc:Mz};var CE={kernelName:cu,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;z(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let i=0;i<n.length;++i){let c=n[i];s[i]=c*c}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var Vz=it(En,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),TE={kernelName:En,backendName:"cpu",kernelFunc:Vz};function Uz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:a,strides:i,beginMask:c,endMask:u,ellipsisMask:l,newAxisMask:p,shrinkAxisMask:m}=o;z(n,"stridedSlice");let{finalShapeSparse:f,finalShape:d,isIdentity:g,sliceDim0:h,isSimpleSlice:x,begin:b,end:S,strides:w}=se.sliceInfo(n.shape,s,a,i,c,u,l,p,m),N;if(g)N=dt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(h||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let $=se.computeOutShape(b,S,w),R=sr({inputs:{x:n},backend:e,attrs:{begin:b,size:$}});N=dt({inputs:{x:R},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(R)}else{let $=e.bufferSync(n),R=xp(f,$,w,b);N=e.makeTensorInfo(d,R.dtype,R.values)}return N}var SE={kernelName:Va,backendName:"cpu",kernelFunc:Uz};function zz(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:a,rightPad:i,padWidth:c,preserveShortSequences:u}=o,{data:l,dataSplits:p}=t,m=e.data.get(l.dataId).values,f=e.data.get(p.dataId).values,[d,g]=yp(m,f,n,s,a,i,c,u);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",g)]}var wE={kernelName:Ua,backendName:"cpu",kernelFunc:zz};function Wz(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:a}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(a.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${a.shape}`);let i=e.data.get(s.dataId).values,c=e.data.get(a.dataId).values[0],[u,l,p]=bp(i,c,n),m=l.length;return[e.makeTensorInfo([m,2],"int32",u),e.makeTensorInfo([m],"string",l),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var IE={kernelName:za,backendName:"cpu",kernelFunc:Wz};function Gz(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let a=e.data.get(s.dataId).values,i=Cp(a,n);return e.makeTensorInfo(s.shape,"int32",i)}var vE={kernelName:Wa,backendName:"cpu",kernelFunc:Gz};var Hz=it("Tan",r=>Math.tan(r)),NE={kernelName:"Tan",backendName:"cpu",kernelFunc:Hz};var qz=it(kn,r=>Math.tanh(r)),kE={kernelName:kn,backendName:"cpu",kernelFunc:qz};function Kz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;z(n,"tile");let a=Tp(e.bufferSync(n),s);return e.makeTensorInfo(a.shape,a.dtype,a.values)}var EE={kernelName:co,backendName:"cpu",kernelFunc:Kz};function jz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:a}=o;z(n,"topk");let i=e.data.get(n.dataId).values,[c,u]=Sp(i,n.shape,n.dtype,s,a);return[e.makeTensorInfo(c.shape,c.dtype,c.values),e.makeTensorInfo(u.shape,u.dtype,u.values)]}var $E={kernelName:Ga,backendName:"cpu",kernelFunc:jz};function Xz(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:a,fillMode:i,fillValue:c,outputShape:u}=e,[l,p,m,f]=n.shape,[d,g]=u??[p,m],h=[l,d,g,f],x=y.computeStrides(n.shape),b=x[0],S=x[1],w=x[2],N=y.computeStrides(h),$=N[0],R=N[1],F=N[2],A=y.getTypedArrayFromDType(n.dtype,y.sizeFromShape(h));A.fill(c);let D=o.data.get(n.dataId).values,O=o.data.get(s.dataId).values;for(let B=0;B<l;++B){let V=s.shape[0]===1?O:O.subarray(B*8,B*8+8);for(let M=0;M<d;++M)for(let W=0;W<g;++W)for(let G=0;G<f;++G){let U,H=V[6]*W+V[7]*M+1;if(H===0)continue;let K=(V[0]*W+V[1]*M+V[2])/H,j=(V[3]*W+V[4]*M+V[5])/H,Z=RE(K,m,i),X=RE(j,p,i);switch(a){case"nearest":U=tW(D,p,m,b,S,w,B,X,Z,G,c);break;case"bilinear":U=eW(D,p,m,b,S,w,B,X,Z,G,c);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${a}`)}let J=B*$+M*R+W*F+G;A[J]=U}return o.makeTensorInfo(h,n.dtype,A)}return{dataId:o.write(A,h,n.dtype),shape:n.shape,dtype:n.dtype}}var FE={kernelName:Ha,backendName:"cpu",kernelFunc:Xz};function RE(r,t,e){switch(e){case"reflect":return Yz(r,t);case"wrap":return Zz(r,t);case"nearest":return Jz(r,t);default:return Qz(r,t)}}function Yz(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return y.clamp(0,e,t-1)}function Zz(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return y.clamp(0,e,t-1)}function Qz(r,t){return r}function Jz(r,t){return y.clamp(0,r,t-1)}function qc(r,t,e,o,n,s,a,i,c,u,l){let p=a*o+i*n+c*s+u;return 0<=i&&i<t&&0<=c&&c<e?r[p]:l}function tW(r,t,e,o,n,s,a,i,c,u,l){let p=Math.round(i),m=Math.round(c);return qc(r,t,e,o,n,s,a,p,m,u,l)}function eW(r,t,e,o,n,s,a,i,c,u,l){let p=Math.floor(i),m=Math.floor(c),f=p+1,d=m+1,g=(d-c)*qc(r,t,e,o,n,s,a,p,m,u,l)+(c-m)*qc(r,t,e,o,n,s,a,p,d,u,l),h=(d-c)*qc(r,t,e,o,n,s,a,f,m,u,l)+(c-m)*qc(r,t,e,o,n,s,a,f,d,u,l);return(f-i)*g+(i-p)*h}function rW(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;z(s,"unique");let a=o.data.get(s.dataId).values,{outputValues:i,outputShape:c,indices:u}=wp(a,n,s.shape,s.dtype);return[o.makeTensorInfo(c,s.dtype,i),o.makeTensorInfo([u.length],"int32",u)]}var AE={kernelName:qa,backendName:"cpu",kernelFunc:rW};function oW(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let a=n.shape.length,i=n.shape[s],c=new Array(a-1),u=0;for(let f=0;f<a;f++)f!==s&&(c[u++]=n.shape[f]);let l=new Array(a).fill(0),p=n.shape.slice();p[s]=1;let m=new Array(i);for(let f=0;f<m.length;f++){l[s]=f;let d=sr({inputs:{x:n},backend:e,attrs:{begin:l,size:p}});m[f]=dt({inputs:{x:d},backend:e,attrs:{shape:c}}),e.disposeIntermediateTensorInfo(d)}return m}var _E={kernelName:Ka,backendName:"cpu",kernelFunc:oW};function nW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:a}=o;z(n,"unsortedSegmentSum");let i=n.shape.length,c=s.shape.length,u=[],l=[],p=i-c,m=s;for(let d=0;d<p;++d){let g=Ui({inputs:{input:m},backend:e,attrs:{dim:d+1}});m=g,l.push(g)}for(let d=0;d<a;++d){let g=y.createScalarValue(d,"int32"),h=e.makeTensorInfo([],"int32",g),x=bh({inputs:{a:h,b:m},backend:e}),b=rr({inputs:{x},backend:e,attrs:{dtype:"float32"}}),S=as({inputs:{a:b,b:n},backend:e}),w=Jr({inputs:{x:S},backend:e,attrs:{axis:0,keepDims:!1}});u.push(w),l.push(h),l.push(x),l.push(b),l.push(S),l.push(w)}let f=Tg({inputs:u,backend:e,attrs:{axis:0}});return l.forEach(d=>e.disposeIntermediateTensorInfo(d)),f}var DE={kernelName:ja,backendName:"cpu",kernelFunc:nW};var sW=[iN,GT,cN,uN,XT,lN,pN,mN,fN,dN,hN,gN,xN,yN,bN,TN,SN,wN,IN,aN,vN,NN,kN,EN,jT,YT,$N,HT,RN,AN,_N,DN,ON,PN,LN,BN,MN,VN,UN,zN,WN,GN,HN,qN,KN,jN,XN,YN,ZN,QN,tk,tN,ek,ZT,rk,QT,ok,JT,nk,sk,ak,tS,ik,ck,uk,lk,pk,eS,rS,qT,mk,FN,fk,dk,hk,eN,oS,nS,gk,sS,xk,yk,bk,Ck,Tk,Sk,wk,aS,Ik,vk,Nk,kk,$k,Rk,Fk,iS,Ak,_k,Pk,cS,uS,Lk,Bk,Mk,lS,Vk,Wk,Gk,Jm,Hk,rN,mS,qk,Kk,jk,KT,Wc,Xk,oN,nN,sN,Yk,Zk,Qk,Jk,tE,eE,rE,gS,oE,sE,aE,iE,yS,cE,uE,lE,bS,Dk,mE,fE,dE,hE,gE,xE,yE,bE,TS,CE,SS,TE,SE,wE,IE,vE,wS,JN,NE,kE,EE,$E,FE,pS,AE,_E,DE,Uk];for(let r of sW)lu(r);var JW=Xc(JE()),pf=21,mf=22050,e$=2,Kc=256,tG=Math.floor(mf/Kc),r$=tG*e$,eG=mf*e$-Kc,rG=Kc/mf*(r$-eG/Kc)+.0018,_g=87,oG=3;var nG=88,KYt=nG*oG,t$=r=>12*(Math.log2(r)-Math.log2(440))+69;var Dg=r=>r*Kc/mf-rG*Math.floor(r/r$);function sG(r){return r.length===0?null:r.reduce((t,e,o)=>r[t]>e?t:o,-1)}function aG(r,t){let e=[],o=[];for(let n=0;n<r.length;n++)for(let s=0;s<r[n].length;s++)r[n][s]>t&&(e.push(n),o.push(s));return[e,o]}function iG(r){let[t,e,o]=r.reduce((a,i)=>{let[c,u,l]=i.reduce((p,m)=>[p[0]+m,p[1]+m*m,p[2]+1],[0,0,0]);return[a[0]+c,a[1]+u,a[2]+l]},[0,0,0]),n=t/o,s=Math.sqrt(1/(o-1)*(e-t*t/o));return[n,s]}function Og(r){return r.reduce((t,e)=>Math.max(t,...e),0)}function cG(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.min(t[o][n],r[e][o][n]);return t}function uG(r,t=1){let e=[];for(let o=0;o<r[0].length;++o)for(let n=0;n<r.length;++n){let s=!0;for(let a=Math.max(0,n-t);s&&a<=Math.min(r.length-1,n+t);++a)a!==n&&(s=s&&r[n][o]>r[a][o]);s&&e.push([n,o])}return e}function lG(r){let t=r[0].map(e=>e.slice());for(let e=1;e<r.length;++e)for(let o=0;o<r[0].length;++o)for(let n=0;n<r[0][0].length;++n)t[o][n]=Math.max(t[o][n],r[e][o][n]);return t}function pG(r){return r!==null}function mG(r,t,e,o){if(e){let n=t$(e)-pf;for(let s=0;s<r.length;s++)r[s].fill(0,n);for(let s=0;s<t.length;s++)t[s].fill(0,n)}if(o){let n=t$(o)-pf;for(let s=0;s<r.length;s++)r[s].fill(0,0,n);for(let s=0;s<t.length;s++)t[s].fill(0,0,n)}}function fG(r,t,e=2){let o=Array.from(Array(e).keys()).map(i=>i+1).map(i=>{let c=Array(i).fill(Array(t[0].length).fill(0)).concat(t),u=c.slice(i),l=c.slice(0,-i);if(u.length!==l.length)throw new Error(`nPlus length !== minusN length: ${u.length} !== ${l.length}`);return u.map((p,m)=>p.map((f,d)=>f-l[m][d]))}),n=cG(o);n=n.map(i=>i.map(c=>Math.max(c,0))),n=n.map((i,c)=>c<e?i.fill(0):i);let s=Og(r),a=Og(n);return n=n.map(i=>i.map(c=>s*c/a)),lG([r,n])}function o$(r,t,e=.5,o=.3,n=5,s=!0,a=null,i=null,c=!0,u=11){let l=o;if(l===null){let[b,S]=iG(r);l=b+S}let p=r.length;mG(t,r,a,i);let m=t;s&&(m=fG(t,r));let f=m.map(b=>b.map(()=>0));uG(m).forEach(([b,S])=>{f[b][S]=m[b][S]});let[d,g]=aG(f,e);d.reverse(),g.reverse();let h=r.map(b=>b.slice()),x=d.map((b,S)=>{let w=g[S];if(b>=p-1)return null;let N=b+1,$=0;for(;N<p-1&&$<u;)h[N][w]<l?$+=1:$=0,N+=1;if(N-=$,N-b<=n)return null;for(let F=b;F<N;++F)h[F][w]=0,w<_g&&(h[F][w+1]=0),w>0&&(h[F][w-1]=0);let R=r.slice(b,N).reduce((F,A)=>F+A[w],0)/(N-b);return{startFrame:b,durationFrames:N-b,pitchMidi:w+pf,amplitude:R}}).filter(pG);if(c===!0)for(;Og(h)>l;){let[b,S]=h.reduce((A,D,O)=>{let L=sG(D);return D[L]>h[A[0]][A[1]]?[O,L]:A},[0,0]);h[b][S]=0;let w=b+1,N=0;for(;w<p-1&&N<u;)h[w][S]<l?N+=1:N=0,h[w][S]=0,S<_g&&(h[w][S+1]=0),S>0&&(h[w][S-1]=0),w+=1;let $=w-1-N;for(w=b-1,N=0;w>0&&N<u;)h[w][S]<l?N+=1:N=0,h[w][S]=0,S<_g&&(h[w][S+1]=0),S>0&&(h[w][S-1]=0),w-=1;let R=w+1+N;if(R<0)throw new Error(`iStart is not positive! value: ${R}`);if($>=p)throw new Error(`iEnd is past end of times. (iEnd, times.length): (${$}, ${p})`);let F=r.slice(R,$).reduce((A,D)=>A+D[S],0)/($-R);$-R<=n||x.push({startFrame:R,durationFrames:$-R,pitchMidi:S+pf,amplitude:F})}return x}var n$=r=>r.map(t=>({pitchMidi:t.pitchMidi,amplitude:t.amplitude,pitchBends:t.pitchBends,startTimeSeconds:Dg(t.startFrame),durationSeconds:Dg(t.startFrame+t.durationFrames)-Dg(t.startFrame)}));var ff=22050*2-256,Pg=30*256,s$=ff-Pg,Lg=null;async function dG(){if(Lg)return;let r=!1;try{r=await cd("webgl")}catch{}r||await cd("cpu"),await Yx(),Lg=await Jd(new URL("model.json",self.location.href).href)}self.onmessage=async({data:r})=>{try{await dG();let t=r.audio,e=Math.floor(t.length*86/22050),o=Math.ceil((t.length+Pg/2)/s$),n=[],s=[];for(let i=0;i<o&&n.length<e;i++){let c=new Float32Array(ff),u=i*s$-Pg/2;for(let f=Math.max(0,-u);f<ff&&u+f<t.length;f++)c[f]=t[u+f];let l=Xt(()=>Lg.execute(le(c,[1,ff,1]),["Identity_1","Identity_2"]).map(f=>Io(gt(f,[0,15,0],[1,f.shape[1]-30,-1]),[0]))),[p,m]=await Promise.all(l.map(f=>f.array()));l.forEach(f=>f.dispose()),n.push(...p),s.push(...m),self.postMessage({progress:(i+1)/o})}n.length=Math.min(n.length,e),s.length=n.length;let a=n$(o$(n,s,r.onset,r.frame,r.min));self.postMessage({notes:a.map(i=>({t:i.startTimeSeconds,d:i.durationSeconds,midi:i.pitchMidi,a:i.amplitude})),backend:Zx()})}catch(t){self.postMessage({error:String(t&&t.message||t)})}};self.addEventListener("unhandledrejection",r=>self.postMessage({error:String(r.reason&&r.reason.message||r.reason)}));})();
