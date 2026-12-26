var rd=()=>{};var od=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let i=n.charCodeAt(r);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},jm=function(n){let e=[],t=0,r=0;for(;t<n.length;){let i=n[t++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){let s=n[t++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){let s=n[t++],a=n[t++],c=n[t++],u=((i&7)<<18|(s&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let s=n[t++],a=n[t++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|a&63)}}return e.join("")},ad={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<n.length;i+=3){let s=n[i],a=i+1<n.length,c=a?n[i+1]:0,u=i+2<n.length,h=u?n[i+2]:0,m=s>>2,g=(s&3)<<4|c>>4,b=(c&15)<<2|h>>6,P=h&63;u||(P=64,a||(b=64)),r.push(t[m],t[g],t[b],t[P])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(od(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):jm(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<n.length;){let s=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let h=i<n.length?t[n.charAt(i)]:64;++i;let g=i<n.length?t[n.charAt(i)]:64;if(++i,s==null||c==null||h==null||g==null)throw new Fo;let b=s<<2|c>>4;if(r.push(b),h!==64){let P=c<<4&240|h>>2;if(r.push(P),g!==64){let x=h<<6&192|g;r.push(x)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Fo=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},qm=function(n){let e=od(n);return ad.encodeByteArray(e,!0)},cr=function(n){return qm(n).replace(/\./g,"")},wi=function(n){try{return ad.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function cd(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var zm=()=>cd().__FIREBASE_DEFAULTS__,Gm=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Hm=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&wi(n[1]);return e&&JSON.parse(e)},Ii=()=>{try{return rd()||zm()||Gm()||Hm()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Uo=n=>{var e,t;return(t=(e=Ii())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},ld=n=>{let e=Uo(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},Bo=()=>{var n;return(n=Ii())===null||n===void 0?void 0:n.config},jo=n=>{var e;return(e=Ii())===null||e===void 0?void 0:e[`_${n}`]};var bi=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function yt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ei(n){return(await fetch(n,{credentials:"include"})).ok}function ud(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",i=n.iat||0,s=n.sub||n.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},n);return[cr(JSON.stringify(t)),cr(JSON.stringify(a)),""].join(".")}var ar={};function Km(){let n={prod:[],emulator:[]};for(let e of Object.keys(ar))ar[e]?n.emulator.push(e):n.prod.push(e);return n}function Wm(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var id=!1;function Ti(n,e){if(typeof window>"u"||typeof document>"u"||!yt(window.location.host)||ar[n]===e||ar[n]||id)return;ar[n]=e;function t(b){return`__firebase__banner__${b}`}let r="__firebase__banner",s=Km().prod.length>0;function a(){let b=document.getElementById(r);b&&b.remove()}function c(b){b.style.display="flex",b.style.background="#7faaf0",b.style.position="fixed",b.style.bottom="5px",b.style.left="5px",b.style.padding=".5em",b.style.borderRadius="5px",b.style.alignItems="center"}function u(b,P){b.setAttribute("width","24"),b.setAttribute("id",P),b.setAttribute("height","24"),b.setAttribute("viewBox","0 0 24 24"),b.setAttribute("fill","none"),b.style.marginLeft="-6px"}function h(){let b=document.createElement("span");return b.style.cursor="pointer",b.style.marginLeft="16px",b.style.fontSize="24px",b.innerHTML=" &times;",b.onclick=()=>{id=!0,a()},b}function m(b,P){b.setAttribute("id",P),b.innerText="Learn more",b.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",b.setAttribute("target","__blank"),b.style.paddingLeft="5px",b.style.textDecoration="underline"}function g(){let b=Wm(r),P=t("text"),x=document.getElementById(P)||document.createElement("span"),F=t("learnmore"),O=document.getElementById(F)||document.createElement("a"),Y=t("preprendIcon"),z=document.getElementById(Y)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(b.created){let K=b.element;c(K),m(O,F);let te=h();u(z,Y),K.append(z,x,O,te),document.body.appendChild(K)}s?(x.innerText="Preview backend disconnected.",z.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(z.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,x.innerText="Preview backend running in this workspace."),x.setAttribute("id",P)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}function me(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function dd(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(me())}function Qm(){var n;let e=(n=Ii())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function hd(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function fd(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function pd(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function md(){let n=me();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function gd(){return!Qm()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function qo(){try{return typeof indexedDB=="object"}catch{return!1}}function yd(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(t){e(t)}})}var Ym="FirebaseError",xe=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Ym,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,nt.prototype.create)}},nt=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},i=`${this.service}/${e}`,s=this.errors[e],a=s?Jm(s,r):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new xe(i,c,r)}};function Jm(n,e){return n.replace(Xm,(t,r)=>{let i=e[r];return i!=null?String(i):`<${r}?>`})}var Xm=/\{\$([^}]+)}/g;function vd(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function He(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let i of t){if(!r.includes(i))return!1;let s=n[i],a=e[i];if(sd(s)&&sd(a)){if(!He(s,a))return!1}else if(s!==a)return!1}for(let i of r)if(!t.includes(i))return!1;return!0}function sd(n){return n!==null&&typeof n=="object"}function on(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function an(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function cn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function _d(n,e){let t=new $o(n,e);return t.subscribe.bind(t)}var $o=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let i;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Zm(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:r},i.next===void 0&&(i.next=Mo),i.error===void 0&&(i.error=Mo),i.complete===void 0&&(i.complete=Mo);let s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Zm(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Mo(){}var yw=14400*1e3;function Ae(n){return n&&n._delegate?n._delegate:n}var Le=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Lt="[DEFAULT]";var zo=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new bi;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(tg(e))try{this.getOrInitializeService({instanceIdentifier:Lt})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=Lt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Lt){return this.instances.has(e)}getOptions(e=Lt){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[s,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(s);r===c&&a.resolve(i)}return i}onInit(e,t){var r;let i=this.normalizeInstanceIdentifier(t),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);let a=this.instances.get(i);return a&&e(a,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let i of r)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:eg(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Lt){return this.component?this.component.multipleInstances?e:Lt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function eg(n){return n===Lt?void 0:n}function tg(n){return n.instantiationMode==="EAGER"}var Ai=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new zo(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var ng=[],G;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(G||(G={}));var rg={debug:G.DEBUG,verbose:G.VERBOSE,info:G.INFO,warn:G.WARN,error:G.ERROR,silent:G.SILENT},ig=G.INFO,sg={[G.DEBUG]:"log",[G.VERBOSE]:"log",[G.INFO]:"info",[G.WARN]:"warn",[G.ERROR]:"error"},og=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),i=sg[e];if(i)console[i](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},vt=class{constructor(e){this.name=e,this._logLevel=ig,this._logHandler=og,this._userLogHandler=null,ng.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in G))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?rg[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,G.DEBUG,...e),this._logHandler(this,G.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,G.VERBOSE,...e),this._logHandler(this,G.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,G.INFO,...e),this._logHandler(this,G.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,G.WARN,...e),this._logHandler(this,G.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,G.ERROR,...e),this._logHandler(this,G.ERROR,...e)}};var ag=(n,e)=>e.some(t=>n instanceof t),bd,wd;function cg(){return bd||(bd=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function lg(){return wd||(wd=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Id=new WeakMap,Ho=new WeakMap,Ed=new WeakMap,Go=new WeakMap,Wo=new WeakMap;function ug(n){let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("success",s),n.removeEventListener("error",a)},s=()=>{t(Ke(n.result)),i()},a=()=>{r(n.error),i()};n.addEventListener("success",s),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Id.set(t,n)}).catch(()=>{}),Wo.set(e,n),e}function dg(n){if(Ho.has(n))return;let e=new Promise((t,r)=>{let i=()=>{n.removeEventListener("complete",s),n.removeEventListener("error",a),n.removeEventListener("abort",a)},s=()=>{t(),i()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",s),n.addEventListener("error",a),n.addEventListener("abort",a)});Ho.set(n,e)}var Ko={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Ho.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Ed.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ke(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Td(n){Ko=n(Ko)}function hg(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Si(this),e,...t);return Ed.set(r,e.sort?e.sort():[e]),Ke(r)}:lg().includes(n)?function(...e){return n.apply(Si(this),e),Ke(Id.get(this))}:function(...e){return Ke(n.apply(Si(this),e))}}function fg(n){return typeof n=="function"?hg(n):(n instanceof IDBTransaction&&dg(n),ag(n,cg())?new Proxy(n,Ko):n)}function Ke(n){if(n instanceof IDBRequest)return ug(n);if(Go.has(n))return Go.get(n);let e=fg(n);return e!==n&&(Go.set(n,e),Wo.set(e,n)),e}var Si=n=>Wo.get(n);function Sd(n,e,{blocked:t,upgrade:r,blocking:i,terminated:s}={}){let a=indexedDB.open(n,e),c=Ke(a);return r&&a.addEventListener("upgradeneeded",u=>{r(Ke(a.result),u.oldVersion,u.newVersion,Ke(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",h=>i(h.oldVersion,h.newVersion,h))}).catch(()=>{}),c}var pg=["get","getKey","getAll","getAllKeys","count"],mg=["put","add","delete","clear"],Qo=new Map;function Ad(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Qo.get(e))return Qo.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,i=mg.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(i||pg.includes(t)))return;let s=async function(a,...c){let u=this.transaction(a,i?"readwrite":"readonly"),h=u.store;return r&&(h=h.index(c.shift())),(await Promise.all([h[t](...c),i&&u.done]))[0]};return Qo.set(e,s),s}Td(n=>({...n,get:(e,t,r)=>Ad(e,t)||n.get(e,t,r),has:(e,t)=>!!Ad(e,t)||n.has(e,t)}));var Jo=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(gg(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function gg(n){let e=n.getComponent();return e?.type==="VERSION"}var Xo="@firebase/app",Pd="0.13.2";var rt=new vt("@firebase/app"),yg="@firebase/app-compat",vg="@firebase/analytics-compat",_g="@firebase/analytics",bg="@firebase/app-check-compat",wg="@firebase/app-check",Ig="@firebase/auth",Eg="@firebase/auth-compat",Tg="@firebase/database",Ag="@firebase/data-connect",Sg="@firebase/database-compat",Pg="@firebase/functions",kg="@firebase/functions-compat",Rg="@firebase/installations",Cg="@firebase/installations-compat",Ng="@firebase/messaging",Dg="@firebase/messaging-compat",xg="@firebase/performance",Og="@firebase/performance-compat",Vg="@firebase/remote-config",Lg="@firebase/remote-config-compat",Mg="@firebase/storage",Fg="@firebase/storage-compat",$g="@firebase/firestore",Ug="@firebase/ai",Bg="@firebase/firestore-compat",jg="firebase",qg="11.10.0";var Zo="[DEFAULT]",zg={[Xo]:"fire-core",[yg]:"fire-core-compat",[_g]:"fire-analytics",[vg]:"fire-analytics-compat",[wg]:"fire-app-check",[bg]:"fire-app-check-compat",[Ig]:"fire-auth",[Eg]:"fire-auth-compat",[Tg]:"fire-rtdb",[Ag]:"fire-data-connect",[Sg]:"fire-rtdb-compat",[Pg]:"fire-fn",[kg]:"fire-fn-compat",[Rg]:"fire-iid",[Cg]:"fire-iid-compat",[Ng]:"fire-fcm",[Dg]:"fire-fcm-compat",[xg]:"fire-perf",[Og]:"fire-perf-compat",[Vg]:"fire-rc",[Lg]:"fire-rc-compat",[Mg]:"fire-gcs",[Fg]:"fire-gcs-compat",[$g]:"fire-fst",[Bg]:"fire-fst-compat",[Ug]:"fire-vertex","fire-js":"fire-js",[jg]:"fire-js-all"};var Pi=new Map,Gg=new Map,ea=new Map;function kd(n,e){try{n.container.addComponent(e)}catch(t){rt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function bt(n){let e=n.name;if(ea.has(e))return rt.debug(`There were multiple attempts to register component ${e}.`),!1;ea.set(e,n);for(let t of Pi.values())kd(t,n);for(let t of Gg.values())kd(t,n);return!0}function ur(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Oe(n){return n==null?!1:n.settings!==void 0}var Hg={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},_t=new nt("app","Firebase",Hg);var ta=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Le("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw _t.create("app-deleted",{appName:this._name})}};var wt=qg;function ia(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:Zo,automaticDataCollectionEnabled:!0},e),i=r.name;if(typeof i!="string"||!i)throw _t.create("bad-app-name",{appName:String(i)});if(t||(t=Bo()),!t)throw _t.create("no-options");let s=Pi.get(i);if(s){if(He(t,s.options)&&He(r,s.config))return s;throw _t.create("duplicate-app",{appName:i})}let a=new Ai(i);for(let u of ea.values())a.addComponent(u);let c=new ta(t,r,a);return Pi.set(i,c),c}function ki(n=Zo){let e=Pi.get(n);if(!e&&n===Zo&&Bo())return ia();if(!e)throw _t.create("no-app",{appName:n});return e}function Be(n,e,t){var r;let i=(r=zg[n])!==null&&r!==void 0?r:n;t&&(i+=`-${t}`);let s=i.match(/\s|\//),a=e.match(/\s|\//);if(s||a){let c=[`Unable to register library "${i}" with version "${e}":`];s&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),rt.warn(c.join(" "));return}bt(new Le(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var Kg="firebase-heartbeat-database",Wg=1,lr="firebase-heartbeat-store",Yo=null;function Dd(){return Yo||(Yo=Sd(Kg,Wg,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(lr)}catch(t){console.warn(t)}}}}).catch(n=>{throw _t.create("idb-open",{originalErrorMessage:n.message})})),Yo}async function Qg(n){try{let t=(await Dd()).transaction(lr),r=await t.objectStore(lr).get(xd(n));return await t.done,r}catch(e){if(e instanceof xe)rt.warn(e.message);else{let t=_t.create("idb-get",{originalErrorMessage:e?.message});rt.warn(t.message)}}}async function Rd(n,e){try{let r=(await Dd()).transaction(lr,"readwrite");await r.objectStore(lr).put(e,xd(n)),await r.done}catch(t){if(t instanceof xe)rt.warn(t.message);else{let r=_t.create("idb-set",{originalErrorMessage:t?.message});rt.warn(r.message)}}}function xd(n){return`${n.name}!${n.options.appId}`}var Yg=1024,Jg=30,na=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new ra(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Cd();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(a=>a.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats.length>Jg){let a=Zg(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){rt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Cd(),{heartbeatsToSend:r,unsentEntries:i}=Xg(this._heartbeatsCache.heartbeats),s=cr(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(t){return rt.warn(t),""}}};function Cd(){return new Date().toISOString().substring(0,10)}function Xg(n,e=Yg){let t=[],r=n.slice();for(let i of n){let s=t.find(a=>a.agent===i.agent);if(s){if(s.dates.push(i.date),Nd(t)>e){s.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Nd(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var ra=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return qo()?yd().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Qg(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Rd(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Rd(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Nd(n){return cr(JSON.stringify({version:2,heartbeats:n})).length}function Zg(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}function ey(n){bt(new Le("platform-logger",e=>new Jo(e),"PRIVATE")),bt(new Le("heartbeat",e=>new na(e),"PRIVATE")),Be(Xo,Pd,n),Be(Xo,Pd,"esm2017"),Be("fire-js","")}ey("");var ty="firebase",ny="11.10.0";Be(ty,ny,"app");function Ri(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(n);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(n,r[i])&&(t[r[i]]=n[r[i]]);return t}function Xd(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Zd=Xd,eh=new nt("auth","Firebase",Xd());var Li=new vt("@firebase/auth");function ry(n,...e){Li.logLevel<=G.WARN&&Li.warn(`Auth (${wt}): ${n}`,...e)}function Ni(n,...e){Li.logLevel<=G.ERROR&&Li.error(`Auth (${wt}): ${n}`,...e)}function Me(n,...e){throw Ra(n,...e)}function je(n,...e){return Ra(n,...e)}function ka(n,e,t){let r=Object.assign(Object.assign({},Zd()),{[e]:t});return new nt("auth","Firebase",r).create(e,{appName:n.name})}function Mt(n){return ka(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function iy(n,e,t){let r=t;if(!(e instanceof r))throw r.name!==e.constructor.name&&Me(n,"argument-error"),ka(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Ra(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return eh.create(n,...e)}function M(n,e,...t){if(!n)throw Ra(e,...t)}function We(n){let e="INTERNAL ASSERTION FAILED: "+n;throw Ni(e),new Error(e)}function st(n,e){n||We(e)}function ua(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function sy(){return Od()==="http:"||Od()==="https:"}function Od(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function oy(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(sy()||fd()||"connection"in navigator)?navigator.onLine:!0}function ay(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Ft=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,st(t>e,"Short delay should be less than long delay!"),this.isMobile=dd()||pd()}get(){return oy()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function Ca(n,e){st(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var Mi=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;We("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;We("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;We("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var cy={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var ly=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],uy=new Ft(3e4,6e4);function ge(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Se(n,e,t,r,i={}){return th(n,i,async()=>{let s={},a={};r&&(e==="GET"?a=r:s={body:JSON.stringify(r)});let c=on(Object.assign({key:n.config.apiKey},a)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let h=Object.assign({method:e,headers:u},s);return hd()||(h.referrerPolicy="no-referrer"),n.emulatorConfig&&yt(n.emulatorConfig.host)&&(h.credentials="include"),Mi.fetch()(await nh(n,n.config.apiHost,t,c),h)})}async function th(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},cy),e);try{let i=new da(n),s=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await s.json();if("needConfirmation"in a)throw hr(n,"account-exists-with-different-credential",a);if(s.ok&&!("errorMessage"in a))return a;{let c=s.ok?a.errorMessage:a.error.message,[u,h]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw hr(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw hr(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw hr(n,"user-disabled",a);let m=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(h)throw ka(n,m,h);Me(n,m)}}catch(i){if(i instanceof xe)throw i;Me(n,"network-request-failed",{message:String(i)})}}async function zt(n,e,t,r,i={}){let s=await Se(n,e,t,r,i);return"mfaPendingCredential"in s&&Me(n,"multi-factor-auth-required",{_serverResponse:s}),s}async function nh(n,e,t,r){let i=`${e}${t}?${r}`,s=n,a=s.config.emulator?Ca(n.config,i):`${n.config.apiScheme}://${i}`;return ly.includes(t)&&(await s._persistenceManagerAvailable,s._getPersistenceType()==="COOKIE")?s._getPersistence()._getFinalTarget(a).toString():a}function dy(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var da=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(je(this.auth,"network-request-failed")),uy.get())})}};function hr(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let i=je(n,e,r);return i.customData._tokenResponse=t,i}function Vd(n){return n!==void 0&&n.enterprise!==void 0}var Fi=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return dy(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function rh(n,e){return Se(n,"GET","/v2/recaptchaConfig",ge(n,e))}async function hy(n,e){return Se(n,"POST","/v1/accounts:delete",e)}async function $i(n,e){return Se(n,"POST","/v1/accounts:lookup",e)}function fr(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function ih(n,e=!1){let t=Ae(n),r=await t.getIdToken(e),i=Na(r);M(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let s=typeof i.firebase=="object"?i.firebase:void 0,a=s?.sign_in_provider;return{claims:i,token:r,authTime:fr(sa(i.auth_time)),issuedAtTime:fr(sa(i.iat)),expirationTime:fr(sa(i.exp)),signInProvider:a||null,signInSecondFactor:s?.sign_in_second_factor||null}}function sa(n){return Number(n)*1e3}function Na(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Ni("JWT malformed, contained fewer than 3 sections"),null;try{let i=wi(t);return i?JSON.parse(i):(Ni("Failed to decode base64 JWT payload"),null)}catch(i){return Ni("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Ld(n){let e=Na(n);return M(e,"internal-error"),M(typeof e.exp<"u","internal-error"),M(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function yr(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof xe&&fy(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function fy({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var ha=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var vr=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=fr(this.lastLoginAt),this.creationTime=fr(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function Ui(n){var e;let t=n.auth,r=await n.getIdToken(),i=await yr(n,$i(t,{idToken:r}));M(i?.users.length,t,"internal-error");let s=i.users[0];n._notifyReloadListener(s);let a=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?oh(s.providerUserInfo):[],c=py(n.providerData,a),u=n.isAnonymous,h=!(n.email&&s.passwordHash)&&!c?.length,m=u?h:!1,g={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new vr(s.createdAt,s.lastLoginAt),isAnonymous:m};Object.assign(n,g)}async function sh(n){let e=Ae(n);await Ui(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function py(n,e){return[...n.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function oh(n){return n.map(e=>{var{providerId:t}=e,r=Ri(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function my(n,e){let t=await th(n,{},async()=>{let r=on({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=n.config,a=await nh(n,i,"/v1/token",`key=${s}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&yt(n.emulatorConfig.host)&&(u.credentials="include"),Mi.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function gy(n,e){return Se(n,"POST","/v2/accounts:revokeToken",ge(n,e))}var pr=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){M(e.idToken,"internal-error"),M(typeof e.idToken<"u","internal-error"),M(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Ld(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){M(e.length!==0,"internal-error");let t=Ld(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(M(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:i,expiresIn:s}=await my(e,t);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:i,expirationTime:s}=t,a=new n;return r&&(M(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),i&&(M(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),s&&(M(typeof s=="number","internal-error",{appName:e}),a.expirationTime=s),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return We("not implemented")}};function It(n,e){M(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Et=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:i}=e,s=Ri(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new ha(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new vr(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){let t=await yr(this,this.stsTokenManager.getToken(this.auth,e));return M(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return ih(this,e)}reload(){return sh(this)}_assign(e){this!==e&&(M(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){M(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Ui(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Oe(this.auth.app))return Promise.reject(Mt(this.auth));let e=await this.getIdToken();return await yr(this,hy(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,i,s,a,c,u,h,m;let g=(r=t.displayName)!==null&&r!==void 0?r:void 0,b=(i=t.email)!==null&&i!==void 0?i:void 0,P=(s=t.phoneNumber)!==null&&s!==void 0?s:void 0,x=(a=t.photoURL)!==null&&a!==void 0?a:void 0,F=(c=t.tenantId)!==null&&c!==void 0?c:void 0,O=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,Y=(h=t.createdAt)!==null&&h!==void 0?h:void 0,z=(m=t.lastLoginAt)!==null&&m!==void 0?m:void 0,{uid:K,emailVerified:te,isAnonymous:Re,providerData:ee,stsTokenManager:I}=t;M(K&&I,e,"internal-error");let y=pr.fromJSON(this.name,I);M(typeof K=="string",e,"internal-error"),It(g,e.name),It(b,e.name),M(typeof te=="boolean",e,"internal-error"),M(typeof Re=="boolean",e,"internal-error"),It(P,e.name),It(x,e.name),It(F,e.name),It(O,e.name),It(Y,e.name),It(z,e.name);let _=new n({uid:K,auth:e,email:b,emailVerified:te,displayName:g,isAnonymous:Re,photoURL:x,phoneNumber:P,tenantId:F,stsTokenManager:y,createdAt:Y,lastLoginAt:z});return ee&&Array.isArray(ee)&&(_.providerData=ee.map(w=>Object.assign({},w))),O&&(_._redirectEventId=O),_}static async _fromIdTokenResponse(e,t,r=!1){let i=new pr;i.updateFromServerResponse(t);let s=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await Ui(s),s}static async _fromGetAccountInfoResponse(e,t,r){let i=t.users[0];M(i.localId!==void 0,"internal-error");let s=i.providerUserInfo!==void 0?oh(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!s?.length,c=new pr;c.updateFromIdToken(r);let u=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),h={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new vr(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!s?.length};return Object.assign(u,h),u}};var Md=new Map;function it(n){st(n instanceof Function,"Expected a class definition");let e=Md.get(n);return e?(st(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Md.set(n,e),e)}var Bi=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Bi.type="NONE";var fa=Bi;function Di(n,e,t){return`firebase:${n}:${e}:${t}`}var ji=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:i,name:s}=this.auth;this.fullUserKey=Di(this.userKey,i.apiKey,s),this.fullPersistenceKey=Di("persistence",i.apiKey,s),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await $i(this.auth,{idToken:e}).catch(()=>{});return t?Et._fromGetAccountInfoResponse(this.auth,t,e):null}return Et._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(it(fa),e,r);let i=(await Promise.all(t.map(async h=>{if(await h._isAvailable())return h}))).filter(h=>h),s=i[0]||it(fa),a=Di(r,e.config.apiKey,e.name),c=null;for(let h of t)try{let m=await h._get(a);if(m){let g;if(typeof m=="string"){let b=await $i(e,{idToken:m}).catch(()=>{});if(!b)break;g=await Et._fromGetAccountInfoResponse(e,b,m)}else g=Et._fromJSON(e,m);h!==s&&(c=g),s=h;break}}catch{}let u=i.filter(h=>h._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new n(s,e,r):(s=u[0],c&&await s._set(a,c.toJSON()),await Promise.all(t.map(async h=>{if(h!==s)try{await h._remove(a)}catch{}})),new n(s,e,r))}};function Fd(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(uh(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(ah(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(hh(e))return"Blackberry";if(fh(e))return"Webos";if(ch(e))return"Safari";if((e.includes("chrome/")||lh(e))&&!e.includes("edge/"))return"Chrome";if(dh(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function ah(n=me()){return/firefox\//i.test(n)}function ch(n=me()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function lh(n=me()){return/crios\//i.test(n)}function uh(n=me()){return/iemobile/i.test(n)}function dh(n=me()){return/android/i.test(n)}function hh(n=me()){return/blackberry/i.test(n)}function fh(n=me()){return/webos/i.test(n)}function Da(n=me()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function yy(n=me()){var e;return Da(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function vy(){return md()&&document.documentMode===10}function ph(n=me()){return Da(n)||dh(n)||fh(n)||hh(n)||/windows phone/i.test(n)||uh(n)}function mh(n,e=[]){let t;switch(n){case"Browser":t=Fd(me());break;case"Worker":t=`${Fd(me())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${wt}/${r}`}var pa=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=s=>new Promise((a,c)=>{try{let u=e(s);a(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};async function _y(n,e={}){return Se(n,"GET","/v2/passwordPolicy",ge(n,e))}var by=6,ma=class{constructor(e){var t,r,i,s;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:by,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,i,s,a,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(r=u.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(a=u.containsNumericCharacter)!==null&&a!==void 0?a:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}};var ga=class{constructor(e,t,r,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new qi(this),this.idTokenSubscription=new qi(this),this.beforeStateQueue=new pa(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=eh,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(s=>this._resolvePersistenceManagerAvailable=s)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=it(t)),this._initializationPromise=this.queue(async()=>{var r,i,s;if(!this._deleted&&(this.persistenceManager=await ji.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await $i(this,{idToken:e}),r=await Et._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Oe(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i?._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===c)&&u?.user&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return M(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Ui(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=ay()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Oe(this.app))return Promise.reject(Mt(this));let t=e?Ae(e):null;return t&&M(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&M(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Oe(this.app)?Promise.reject(Mt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Oe(this.app)?Promise.reject(Mt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(it(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await _y(this),t=new ma(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new nt("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await gy(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&it(e)||this._popupRedirectResolver;M(t,this,"argument-error"),this.redirectPersistenceManager=await ji.create(this,[it(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,i){if(this._deleted)return()=>{};let s=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(M(c,this,"internal-error"),c.then(()=>{a||s(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,i);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return M(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=mh(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Oe(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&ry(`Error while retrieving App Check token: ${t.error}`),t?.token}};function Gt(n){return Ae(n)}var qi=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=_d(t=>this.observer=t)}get next(){return M(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var as={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function wy(n){as=n}function gh(n){return as.loadJS(n)}function Iy(){return as.recaptchaEnterpriseScript}function Ey(){return as.gapiScript}function yh(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var ya=class{constructor(){this.enterprise=new va}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},va=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Ty="recaptcha-enterprise",mr="NO_RECAPTCHA",zi=class{constructor(e){this.type=Ty,this.auth=Gt(e)}async verify(e="verify",t=!1){async function r(s){if(!t){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(a,c)=>{rh(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let h=new Fi(u);return s.tenantId==null?s._agentRecaptchaConfig=h:s._tenantRecaptchaConfigs[s.tenantId]=h,a(h.siteKey)}}).catch(u=>{c(u)})})}function i(s,a,c){let u=window.grecaptcha;Vd(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(h=>{a(h)}).catch(()=>{a(mr)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new ya().execute("siteKey",{action:"verify"}):new Promise((s,a)=>{r(this.auth).then(c=>{if(!t&&Vd(window.grecaptcha))i(c,s,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Iy();u.length!==0&&(u+=c),gh(u).then(()=>{i(c,s,a)}).catch(h=>{a(h)})}}).catch(c=>{a(c)})})}};async function dr(n,e,t,r=!1,i=!1){let s=new zi(n),a;if(i)a=mr;else try{a=await s.verify(t)}catch{a=await s.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,h=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:h,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function gr(n,e,t,r,i){var s,a;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((s=n._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await dr(n,e,t,t==="getOobCode");return r(n,c)}else return r(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let u=await dr(n,e,t,t==="getOobCode");return r(n,u)}else return Promise.reject(c)});else if(i==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let c=await dr(n,e,t);return r(n,c).catch(async u=>{var h;if(((h=n._getRecaptchaConfig())===null||h===void 0?void 0:h.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let m=await dr(n,e,t,!1,!0);return r(n,m)}return Promise.reject(u)})}else{let c=await dr(n,e,t,!1,!0);return r(n,c)}else return Promise.reject(i+" provider is not supported.")}async function Ay(n){let e=Gt(n),t=await rh(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new Fi(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new zi(e).verify()}function vh(n,e){let t=ur(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),s=t.getOptions();if(He(s,e??{}))return i;Me(i,"already-initialized")}return t.initialize({options:e})}function Sy(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(it);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function _h(n,e,t){let r=Gt(n);M(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let i=!!t?.disableWarnings,s=bh(e),{host:a,port:c}=Py(e),u=c===null?"":`:${c}`,h={url:`${s}//${a}${u}/`},m=Object.freeze({host:a,port:c,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!r._canInitEmulator){M(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),M(He(h,r.config.emulator)&&He(m,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=h,r.emulatorConfig=m,r.settings.appVerificationDisabledForTesting=!0,yt(a)?(Ei(`${s}//${a}${u}`),Ti("Auth",!0)):i||ky()}function bh(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function Py(n){let e=bh(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){let s=i[1];return{host:s,port:$d(r.substr(s.length+1))}}else{let[s,a]=r.split(":");return{host:s,port:$d(a)}}}function $d(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function ky(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var $t=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return We("not implemented")}_getIdTokenResponse(e){return We("not implemented")}_linkToIdToken(e,t){return We("not implemented")}_getReauthenticationResolver(e){return We("not implemented")}};async function Ry(n,e){return Se(n,"POST","/v1/accounts:signUp",e)}async function Cy(n,e){return zt(n,"POST","/v1/accounts:signInWithPassword",ge(n,e))}async function Ny(n,e){return zt(n,"POST","/v1/accounts:signInWithEmailLink",ge(n,e))}async function Dy(n,e){return zt(n,"POST","/v1/accounts:signInWithEmailLink",ge(n,e))}var _r=class n extends $t{constructor(e,t,r,i=null){super("password",r),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return gr(e,t,"signInWithPassword",Cy,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Ny(e,{email:this._email,oobCode:this._password});default:Me(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return gr(e,r,"signUpPassword",Ry,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Dy(e,{idToken:t,email:this._email,oobCode:this._password});default:Me(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function ln(n,e){return zt(n,"POST","/v1/accounts:signInWithIdp",ge(n,e))}var xy="http://localhost",Ut=class n extends $t{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Me("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=t,s=Ri(t,["providerId","signInMethod"]);if(!r||!i)return null;let a=new n(r,i);return a.idToken=s.idToken||void 0,a.accessToken=s.accessToken||void 0,a.secret=s.secret,a.nonce=s.nonce,a.pendingToken=s.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return ln(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,ln(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,ln(e,t)}buildRequest(){let e={requestUri:xy,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=on(t)}return e}};async function Ud(n,e){return Se(n,"POST","/v1/accounts:sendVerificationCode",ge(n,e))}async function Oy(n,e){return zt(n,"POST","/v1/accounts:signInWithPhoneNumber",ge(n,e))}async function Vy(n,e){let t=await zt(n,"POST","/v1/accounts:signInWithPhoneNumber",ge(n,e));if(t.temporaryProof)throw hr(n,"account-exists-with-different-credential",t);return t}var Ly={USER_NOT_FOUND:"user-not-found"};async function My(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return zt(n,"POST","/v1/accounts:signInWithPhoneNumber",ge(n,t),Ly)}var br=class n extends $t{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Oy(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Vy(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return My(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s}=e;return!r&&!t&&!i&&!s?null:new n({verificationId:t,verificationCode:r,phoneNumber:i,temporaryProof:s})}};function Fy(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function $y(n){let e=an(cn(n)).link,t=e?an(cn(e)).deep_link_id:null,r=an(cn(n)).deep_link_id;return(r?an(cn(r)).link:null)||r||t||e||n}var Gi=class n{constructor(e){var t,r,i,s,a,c;let u=an(cn(e)),h=(t=u.apiKey)!==null&&t!==void 0?t:null,m=(r=u.oobCode)!==null&&r!==void 0?r:null,g=Fy((i=u.mode)!==null&&i!==void 0?i:null);M(h&&m&&g,"argument-error"),this.apiKey=h,this.operation=g,this.code=m,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(a=u.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=$y(e);try{return new n(t)}catch{return null}}};var un=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return _r._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=Gi.parseLink(t);return M(r,"argument-error"),_r._fromEmailAndCode(e,r.code,r.tenantId)}};un.PROVIDER_ID="password";un.EMAIL_PASSWORD_SIGN_IN_METHOD="password";un.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var wr=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var Bt=class extends wr{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Ir=class n extends Bt{constructor(){super("facebook.com")}static credential(e){return Ut._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ir.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ir.PROVIDER_ID="facebook.com";var jt=class n extends Bt{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ut._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};jt.GOOGLE_SIGN_IN_METHOD="google.com";jt.PROVIDER_ID="google.com";var Er=class n extends Bt{constructor(){super("github.com")}static credential(e){return Ut._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Er.GITHUB_SIGN_IN_METHOD="github.com";Er.PROVIDER_ID="github.com";var Tr=class n extends Bt{constructor(){super("twitter.com")}static credential(e,t){return Ut._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};Tr.TWITTER_SIGN_IN_METHOD="twitter.com";Tr.PROVIDER_ID="twitter.com";var Ar=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,i=!1){let s=await Et._fromIdTokenResponse(e,r,i),a=Bd(r);return new n({user:s,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let i=Bd(r);return new n({user:e,providerId:i,_tokenResponse:r,operationType:t})}};function Bd(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var _a=class n extends xe{constructor(e,t,r,i){var s;super(t.code,t.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,i){return new n(e,t,r,i)}};function wh(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?_a._fromErrorAndOperation(n,s,e,r):s})}async function Uy(n,e,t=!1){let r=await yr(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Ar._forOperation(n,"link",r)}async function By(n,e,t=!1){let{auth:r}=n;if(Oe(r.app))return Promise.reject(Mt(r));let i="reauthenticate";try{let s=await yr(n,wh(r,i,e,n),t);M(s.idToken,r,"internal-error");let a=Na(s.idToken);M(a,r,"internal-error");let{sub:c}=a;return M(n.uid===c,r,"user-mismatch"),Ar._forOperation(n,i,s)}catch(s){throw s?.code==="auth/user-not-found"&&Me(r,"user-mismatch"),s}}async function jy(n,e,t=!1){if(Oe(n.app))return Promise.reject(Mt(n));let r="signIn",i=await wh(n,r,e),s=await Ar._fromIdTokenResponse(n,r,i);return t||await n._updateCurrentUser(s.user),s}function Ih(n,e,t,r){return Ae(n).onIdTokenChanged(e,t,r)}function Eh(n,e,t){return Ae(n).beforeAuthStateChanged(e,t)}function cs(n,e,t,r){return Ae(n).onAuthStateChanged(e,t,r)}function xa(n){return Ae(n).signOut()}function jd(n,e){return Se(n,"POST","/v2/accounts/mfaEnrollment:start",ge(n,e))}function qy(n,e){return Se(n,"POST","/v2/accounts/mfaEnrollment:finalize",ge(n,e))}function zy(n,e){return Se(n,"POST","/v2/accounts/mfaEnrollment:start",ge(n,e))}function Gy(n,e){return Se(n,"POST","/v2/accounts/mfaEnrollment:finalize",ge(n,e))}var Hi="__sak";var Ki=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Hi,"1"),this.storage.removeItem(Hi),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var Hy=1e3,Ky=10,Wi=class extends Ki{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=ph(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),i=this.localCache[t];r!==i&&e(t,i,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},s=this.storage.getItem(r);vy()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Ky):i()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},Hy)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Wi.type="LOCAL";var Th=Wi;var Wy=1e3;function oa(n){var e,t;let r=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${r}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function aa(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var ba=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=aa(e);if(window.cookieStore){let r=await window.cookieStore.get(t);return r?.value}return oa(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=aa(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=aa(e);if(window.cookieStore){let c=(h=>{let m=h.changed.find(b=>b.name===r);m&&t(m.value),h.deleted.find(b=>b.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let i=oa(r),s=setInterval(()=>{let c=oa(r);c!==i&&(t(c),i=c)},Wy),a=()=>clearInterval(s);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};ba.type="COOKIE";var Qi=class extends Ki{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Qi.type="SESSION";var Oa=Qi;function Qy(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Yi=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:i,data:s}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:i});let c=Array.from(a).map(async h=>h(t.origin,s)),u=await Qy(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Yi.receivers=[];function Va(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var wa=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,a;return new Promise((c,u)=>{let h=Va("",20);i.port1.start();let m=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:i,onMessage(g){let b=g;if(b.data.eventId===h)switch(b.data.status){case"ack":clearTimeout(m),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),c(b.data.response);break;default:clearTimeout(m),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:h,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function Qe(){return window}function Yy(n){Qe().location.href=n}function Ah(){return typeof Qe().WorkerGlobalScope<"u"&&typeof Qe().importScripts=="function"}async function Jy(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Xy(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Zy(){return Ah()?self:null}var Sh="firebaseLocalStorageDb",ev=1,Ji="firebaseLocalStorage",Ph="fbase_key",qt=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function ls(n,e){return n.transaction([Ji],e?"readwrite":"readonly").objectStore(Ji)}function tv(){let n=indexedDB.deleteDatabase(Sh);return new qt(n).toPromise()}function Ia(){let n=indexedDB.open(Sh,ev);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(Ji,{keyPath:Ph})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(Ji)?e(r):(r.close(),await tv(),e(await Ia()))})})}async function qd(n,e,t){let r=ls(n,!0).put({[Ph]:e,value:t});return new qt(r).toPromise()}async function nv(n,e){let t=ls(n,!1).get(e),r=await new qt(t).toPromise();return r===void 0?null:r.value}function zd(n,e){let t=ls(n,!0).delete(e);return new qt(t).toPromise()}var rv=800,iv=3,Xi=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ia(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>iv)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Ah()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Yi._getInstance(Zy()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Jy(),!this.activeServiceWorker)return;this.sender=new wa(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Xy()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Ia();return await qd(e,Hi,"1"),await zd(e,Hi),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>qd(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>nv(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>zd(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let s=ls(i,!1).getAll();return new qt(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let i of Array.from(r))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),rv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Xi.type="LOCAL";var kh=Xi;function Gd(n,e){return Se(n,"POST","/v2/accounts/mfaSignIn:start",ge(n,e))}function sv(n,e){return Se(n,"POST","/v2/accounts/mfaSignIn:finalize",ge(n,e))}function ov(n,e){return Se(n,"POST","/v2/accounts/mfaSignIn:finalize",ge(n,e))}var Gw=yh("rcb"),Hw=new Ft(3e4,6e4);var xi="recaptcha";async function av(n,e,t){var r;if(!n._getRecaptchaConfig())try{await Ay(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let s=i.session;if("phoneNumber"in i){M(s.type==="enroll",n,"internal-error");let a={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await gr(n,a,"mfaSmsEnrollment",async(m,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===mr){M(t?.type===xi,m,"argument-error");let b=await ca(m,g,t);return jd(m,b)}return jd(m,g)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).phoneSessionInfo.sessionInfo}else{M(s.type==="signin",n,"internal-error");let a=((r=i.multiFactorHint)===null||r===void 0?void 0:r.uid)||i.multiFactorUid;M(a,n,"missing-multi-factor-info");let c={mfaPendingCredential:s.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await gr(n,c,"mfaSmsSignIn",async(g,b)=>{if(b.phoneSignInInfo.captchaResponse===mr){M(t?.type===xi,g,"argument-error");let P=await ca(g,b,t);return Gd(g,P)}return Gd(g,b)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let s={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await gr(n,s,"sendVerificationCode",async(h,m)=>{if(m.captchaResponse===mr){M(t?.type===xi,h,"argument-error");let g=await ca(h,m,t);return Ud(h,g)}return Ud(h,m)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).sessionInfo}}finally{t?._reset()}}async function ca(n,e,t){M(t.type===xi,n,"argument-error");let r=await t.verify();M(typeof r=="string",n,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let s=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,u=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:u}}),i}else if("phoneSignInInfo"in i){let s=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:s,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:r}),i}var Sr=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=Gt(e)}verifyPhoneNumber(e,t){return av(this.auth,e,Ae(t))}static credential(e,t){return br._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?br._fromTokenResponse(t,r):null}};Sr.PROVIDER_ID="phone";Sr.PHONE_SIGN_IN_METHOD="phone";function Rh(n,e){return e?it(e):(M(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var Pr=class extends $t{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ln(e,this._buildIdpRequest())}_linkToIdToken(e,t){return ln(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return ln(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function cv(n){return jy(n.auth,new Pr(n),n.bypassAuthState)}function lv(n){let{auth:e,user:t}=n;return M(t,e,"internal-error"),By(t,new Pr(n),n.bypassAuthState)}async function uv(n){let{auth:e,user:t}=n;return M(t,e,"internal-error"),Uy(t,new Pr(n),n.bypassAuthState)}var Zi=class{constructor(e,t,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:i,tenantId:s,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(h){this.reject(h)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return cv;case"linkViaPopup":case"linkViaRedirect":return uv;case"reauthViaPopup":case"reauthViaRedirect":return lv;default:Me(this.auth,"internal-error")}}resolve(e){st(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){st(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var dv=new Ft(2e3,1e4);async function La(n,e,t){if(Oe(n.app))return Promise.reject(je(n,"operation-not-supported-in-this-environment"));let r=Gt(n);iy(n,e,wr);let i=Rh(r,t);return new es(r,"signInViaPopup",e,i).executeNotNull()}var es=class n extends Zi{constructor(e,t,r,i,s){super(e,t,i,s),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return M(e,this.auth,"internal-error"),e}async onExecution(){st(this.filter.length===1,"Popup operations only handle one event");let e=Va();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(je(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(je(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(je(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,dv.get())};e()}};es.currentPopupAction=null;var hv="pendingRedirect",Oi=new Map,Ea=class extends Zi{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Oi.get(this.auth._key());if(!e){try{let r=await fv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Oi.set(this.auth._key(),e)}return this.bypassAuthState||Oi.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function fv(n,e){let t=gv(e),r=mv(n);if(!await r._isAvailable())return!1;let i=await r._get(t)==="true";return await r._remove(t),i}function pv(n,e){Oi.set(n._key(),e)}function mv(n){return it(n._redirectPersistence)}function gv(n){return Di(hv,n.config.apiKey,n.name)}async function yv(n,e,t=!1){if(Oe(n.app))return Promise.reject(Mt(n));let r=Gt(n),i=Rh(r,e),a=await new Ea(r,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}var vv=600*1e3,Ta=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!_v(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!Ch(e)){let i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(je(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=vv&&this.cachedEventUids.clear(),this.cachedEventUids.has(Hd(e))}saveEventToCache(e){this.cachedEventUids.add(Hd(e)),this.lastProcessedEventTime=Date.now()}};function Hd(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Ch({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function _v(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ch(n);default:return!1}}async function bv(n,e={}){return Se(n,"GET","/v1/projects",e)}var wv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Iv=/^https?/;async function Ev(n){if(n.config.emulator)return;let{authorizedDomains:e}=await bv(n);for(let t of e)try{if(Tv(t))return}catch{}Me(n,"unauthorized-domain")}function Tv(n){let e=ua(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!Iv.test(t))return!1;if(wv.test(n))return r===n;let i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}var Av=new Ft(3e4,6e4);function Kd(){let n=Qe().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Sv(n){return new Promise((e,t)=>{var r,i,s;function a(){Kd(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Kd(),t(je(n,"network-request-failed"))},timeout:Av.get()})}if(!((i=(r=Qe().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=Qe().gapi)===null||s===void 0)&&s.load)a();else{let c=yh("iframefcb");return Qe()[c]=()=>{gapi.load?a():t(je(n,"network-request-failed"))},gh(`${Ey()}?onload=${c}`).catch(u=>t(u))}}).catch(e=>{throw Vi=null,e})}var Vi=null;function Pv(n){return Vi=Vi||Sv(n),Vi}var kv=new Ft(5e3,15e3),Rv="__/auth/iframe",Cv="emulator/auth/iframe",Nv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Dv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function xv(n){let e=n.config;M(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?Ca(e,Cv):`https://${n.config.authDomain}/${Rv}`,r={apiKey:e.apiKey,appName:n.name,v:wt},i=Dv.get(n.config.apiHost);i&&(r.eid=i);let s=n._getFrameworks();return s.length&&(r.fw=s.join(",")),`${t}?${on(r).slice(1)}`}async function Ov(n){let e=await Pv(n),t=Qe().gapi;return M(t,n,"internal-error"),e.open({where:document.body,url:xv(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Nv,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});let a=je(n,"network-request-failed"),c=Qe().setTimeout(()=>{s(a)},kv.get());function u(){Qe().clearTimeout(c),i(r)}r.ping(u).then(u,()=>{s(a)})}))}var Vv={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Lv=500,Mv=600,Fv="_blank",$v="http://localhost",ts=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function Uv(n,e,t,r=Lv,i=Mv){let s=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString(),c="",u=Object.assign(Object.assign({},Vv),{width:r.toString(),height:i.toString(),top:s,left:a}),h=me().toLowerCase();t&&(c=lh(h)?Fv:t),ah(h)&&(e=e||$v,u.scrollbars="yes");let m=Object.entries(u).reduce((b,[P,x])=>`${b}${P}=${x},`,"");if(yy(h)&&c!=="_self")return Bv(e||"",c),new ts(null);let g=window.open(e||"",c,m);M(g,n,"popup-blocked");try{g.focus()}catch{}return new ts(g)}function Bv(n,e){let t=document.createElement("a");t.href=n,t.target=e;let r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}var jv="__/auth/handler",qv="emulator/auth/handler",zv=encodeURIComponent("fac");async function Wd(n,e,t,r,i,s){M(n.config.authDomain,n,"auth-domain-config-required"),M(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:wt,eventId:i};if(e instanceof wr){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",vd(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[m,g]of Object.entries(s||{}))a[m]=g}if(e instanceof Bt){let m=e.getScopes().filter(g=>g!=="");m.length>0&&(a.scopes=m.join(","))}n.tenantId&&(a.tid=n.tenantId);let c=a;for(let m of Object.keys(c))c[m]===void 0&&delete c[m];let u=await n._getAppCheckToken(),h=u?`#${zv}=${encodeURIComponent(u)}`:"";return`${Gv(n)}?${on(c).slice(1)}${h}`}function Gv({config:n}){return n.emulator?Ca(n,qv):`https://${n.authDomain}/${jv}`}var la="webStorageSupport",Aa=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Oa,this._completeRedirectFn=yv,this._overrideRedirectResult=pv}async _openPopup(e,t,r,i){var s;st((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");let a=await Wd(e,t,r,ua(),i);return Uv(e,a,Va())}async _openRedirect(e,t,r,i){await this._originValidation(e);let s=await Wd(e,t,r,ua(),i);return Yy(s),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:s}=this.eventManagers[t];return i?Promise.resolve(i):(st(s,"If manager is not set, promise should be"),s)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await Ov(e),r=new Ta(e);return t.register("authEvent",i=>(M(i?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(la,{type:la},i=>{var s;let a=(s=i?.[0])===null||s===void 0?void 0:s[la];a!==void 0&&t(!!a),Me(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Ev(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return ph()||ch()||Da()}},Nh=Aa,ns=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return We("unexpected MultiFactorSessionType")}}},Sa=class n extends ns{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return qy(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return sv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},rs=class{constructor(){}static assertion(e){return Sa._fromCredential(e)}};rs.FACTOR_ID="phone";var is=class{static assertionForEnrollment(e,t){return ss._fromSecret(e,t)}static assertionForSignIn(e,t){return ss._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;M(typeof((t=r.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await zy(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return os._fromStartTotpMfaEnrollmentResponse(i,r.user.auth)}};is.FACTOR_ID="totp";var ss=class n extends ns{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return M(typeof this.secret<"u",e,"argument-error"),Gy(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){M(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return ov(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},os=class n{constructor(e,t,r,i,s,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=s}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let i=!1;return(Ci(e)||Ci(t))&&(i=!0),i&&(Ci(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),Ci(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function Ci(n){return typeof n>"u"||n?.length===0}var Qd="@firebase/auth",Yd="1.10.8";var Pa=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){M(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Hv(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Kv(n){bt(new Le("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;M(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:mh(n)},h=new ga(r,i,s,u);return Sy(h,t),h},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),bt(new Le("auth-internal",e=>{let t=Gt(e.getProvider("auth").getImmediate());return(r=>new Pa(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Be(Qd,Yd,Hv(n)),Be(Qd,Yd,"esm2017")}var Wv=300,Qv=jo("authIdTokenMaxAge")||Wv,Jd=null,Yv=n=>async e=>{let t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>Qv)return;let i=t?.token;Jd!==i&&(Jd=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Ma(n=ki()){let e=ur(n,"auth");if(e.isInitialized())return e.getImmediate();let t=vh(n,{popupRedirectResolver:Nh,persistence:[kh,Th,Oa]}),r=jo("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){let s=new URL(r,location.origin);if(location.origin===s.origin){let a=Yv(s.toString());Eh(t,a,()=>a(t.currentUser)),Ih(t,c=>a(c))}}let i=Uo("auth");return i&&_h(t,`http://${i}`),t}function Jv(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}wy({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=i=>{let s=je("internal-error");s.customData=i,t(s)},r.type="text/javascript",r.charset="UTF-8",Jv().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Kv("Browser");var Dh=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},xh={};var ot,Fa;(function(){var n;function e(I,y){function _(){}_.prototype=y.prototype,I.D=y.prototype,I.prototype=new _,I.prototype.constructor=I,I.C=function(w,E,A){for(var v=Array(arguments.length-2),Ze=2;Ze<arguments.length;Ze++)v[Ze-2]=arguments[Ze];return y.prototype[E].apply(w,v)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(I,y,_){_||(_=0);var w=Array(16);if(typeof y=="string")for(var E=0;16>E;++E)w[E]=y.charCodeAt(_++)|y.charCodeAt(_++)<<8|y.charCodeAt(_++)<<16|y.charCodeAt(_++)<<24;else for(E=0;16>E;++E)w[E]=y[_++]|y[_++]<<8|y[_++]<<16|y[_++]<<24;y=I.g[0],_=I.g[1],E=I.g[2];var A=I.g[3],v=y+(A^_&(E^A))+w[0]+3614090360&4294967295;y=_+(v<<7&4294967295|v>>>25),v=A+(E^y&(_^E))+w[1]+3905402710&4294967295,A=y+(v<<12&4294967295|v>>>20),v=E+(_^A&(y^_))+w[2]+606105819&4294967295,E=A+(v<<17&4294967295|v>>>15),v=_+(y^E&(A^y))+w[3]+3250441966&4294967295,_=E+(v<<22&4294967295|v>>>10),v=y+(A^_&(E^A))+w[4]+4118548399&4294967295,y=_+(v<<7&4294967295|v>>>25),v=A+(E^y&(_^E))+w[5]+1200080426&4294967295,A=y+(v<<12&4294967295|v>>>20),v=E+(_^A&(y^_))+w[6]+2821735955&4294967295,E=A+(v<<17&4294967295|v>>>15),v=_+(y^E&(A^y))+w[7]+4249261313&4294967295,_=E+(v<<22&4294967295|v>>>10),v=y+(A^_&(E^A))+w[8]+1770035416&4294967295,y=_+(v<<7&4294967295|v>>>25),v=A+(E^y&(_^E))+w[9]+2336552879&4294967295,A=y+(v<<12&4294967295|v>>>20),v=E+(_^A&(y^_))+w[10]+4294925233&4294967295,E=A+(v<<17&4294967295|v>>>15),v=_+(y^E&(A^y))+w[11]+2304563134&4294967295,_=E+(v<<22&4294967295|v>>>10),v=y+(A^_&(E^A))+w[12]+1804603682&4294967295,y=_+(v<<7&4294967295|v>>>25),v=A+(E^y&(_^E))+w[13]+4254626195&4294967295,A=y+(v<<12&4294967295|v>>>20),v=E+(_^A&(y^_))+w[14]+2792965006&4294967295,E=A+(v<<17&4294967295|v>>>15),v=_+(y^E&(A^y))+w[15]+1236535329&4294967295,_=E+(v<<22&4294967295|v>>>10),v=y+(E^A&(_^E))+w[1]+4129170786&4294967295,y=_+(v<<5&4294967295|v>>>27),v=A+(_^E&(y^_))+w[6]+3225465664&4294967295,A=y+(v<<9&4294967295|v>>>23),v=E+(y^_&(A^y))+w[11]+643717713&4294967295,E=A+(v<<14&4294967295|v>>>18),v=_+(A^y&(E^A))+w[0]+3921069994&4294967295,_=E+(v<<20&4294967295|v>>>12),v=y+(E^A&(_^E))+w[5]+3593408605&4294967295,y=_+(v<<5&4294967295|v>>>27),v=A+(_^E&(y^_))+w[10]+38016083&4294967295,A=y+(v<<9&4294967295|v>>>23),v=E+(y^_&(A^y))+w[15]+3634488961&4294967295,E=A+(v<<14&4294967295|v>>>18),v=_+(A^y&(E^A))+w[4]+3889429448&4294967295,_=E+(v<<20&4294967295|v>>>12),v=y+(E^A&(_^E))+w[9]+568446438&4294967295,y=_+(v<<5&4294967295|v>>>27),v=A+(_^E&(y^_))+w[14]+3275163606&4294967295,A=y+(v<<9&4294967295|v>>>23),v=E+(y^_&(A^y))+w[3]+4107603335&4294967295,E=A+(v<<14&4294967295|v>>>18),v=_+(A^y&(E^A))+w[8]+1163531501&4294967295,_=E+(v<<20&4294967295|v>>>12),v=y+(E^A&(_^E))+w[13]+2850285829&4294967295,y=_+(v<<5&4294967295|v>>>27),v=A+(_^E&(y^_))+w[2]+4243563512&4294967295,A=y+(v<<9&4294967295|v>>>23),v=E+(y^_&(A^y))+w[7]+1735328473&4294967295,E=A+(v<<14&4294967295|v>>>18),v=_+(A^y&(E^A))+w[12]+2368359562&4294967295,_=E+(v<<20&4294967295|v>>>12),v=y+(_^E^A)+w[5]+4294588738&4294967295,y=_+(v<<4&4294967295|v>>>28),v=A+(y^_^E)+w[8]+2272392833&4294967295,A=y+(v<<11&4294967295|v>>>21),v=E+(A^y^_)+w[11]+1839030562&4294967295,E=A+(v<<16&4294967295|v>>>16),v=_+(E^A^y)+w[14]+4259657740&4294967295,_=E+(v<<23&4294967295|v>>>9),v=y+(_^E^A)+w[1]+2763975236&4294967295,y=_+(v<<4&4294967295|v>>>28),v=A+(y^_^E)+w[4]+1272893353&4294967295,A=y+(v<<11&4294967295|v>>>21),v=E+(A^y^_)+w[7]+4139469664&4294967295,E=A+(v<<16&4294967295|v>>>16),v=_+(E^A^y)+w[10]+3200236656&4294967295,_=E+(v<<23&4294967295|v>>>9),v=y+(_^E^A)+w[13]+681279174&4294967295,y=_+(v<<4&4294967295|v>>>28),v=A+(y^_^E)+w[0]+3936430074&4294967295,A=y+(v<<11&4294967295|v>>>21),v=E+(A^y^_)+w[3]+3572445317&4294967295,E=A+(v<<16&4294967295|v>>>16),v=_+(E^A^y)+w[6]+76029189&4294967295,_=E+(v<<23&4294967295|v>>>9),v=y+(_^E^A)+w[9]+3654602809&4294967295,y=_+(v<<4&4294967295|v>>>28),v=A+(y^_^E)+w[12]+3873151461&4294967295,A=y+(v<<11&4294967295|v>>>21),v=E+(A^y^_)+w[15]+530742520&4294967295,E=A+(v<<16&4294967295|v>>>16),v=_+(E^A^y)+w[2]+3299628645&4294967295,_=E+(v<<23&4294967295|v>>>9),v=y+(E^(_|~A))+w[0]+4096336452&4294967295,y=_+(v<<6&4294967295|v>>>26),v=A+(_^(y|~E))+w[7]+1126891415&4294967295,A=y+(v<<10&4294967295|v>>>22),v=E+(y^(A|~_))+w[14]+2878612391&4294967295,E=A+(v<<15&4294967295|v>>>17),v=_+(A^(E|~y))+w[5]+4237533241&4294967295,_=E+(v<<21&4294967295|v>>>11),v=y+(E^(_|~A))+w[12]+1700485571&4294967295,y=_+(v<<6&4294967295|v>>>26),v=A+(_^(y|~E))+w[3]+2399980690&4294967295,A=y+(v<<10&4294967295|v>>>22),v=E+(y^(A|~_))+w[10]+4293915773&4294967295,E=A+(v<<15&4294967295|v>>>17),v=_+(A^(E|~y))+w[1]+2240044497&4294967295,_=E+(v<<21&4294967295|v>>>11),v=y+(E^(_|~A))+w[8]+1873313359&4294967295,y=_+(v<<6&4294967295|v>>>26),v=A+(_^(y|~E))+w[15]+4264355552&4294967295,A=y+(v<<10&4294967295|v>>>22),v=E+(y^(A|~_))+w[6]+2734768916&4294967295,E=A+(v<<15&4294967295|v>>>17),v=_+(A^(E|~y))+w[13]+1309151649&4294967295,_=E+(v<<21&4294967295|v>>>11),v=y+(E^(_|~A))+w[4]+4149444226&4294967295,y=_+(v<<6&4294967295|v>>>26),v=A+(_^(y|~E))+w[11]+3174756917&4294967295,A=y+(v<<10&4294967295|v>>>22),v=E+(y^(A|~_))+w[2]+718787259&4294967295,E=A+(v<<15&4294967295|v>>>17),v=_+(A^(E|~y))+w[9]+3951481745&4294967295,I.g[0]=I.g[0]+y&4294967295,I.g[1]=I.g[1]+(E+(v<<21&4294967295|v>>>11))&4294967295,I.g[2]=I.g[2]+E&4294967295,I.g[3]=I.g[3]+A&4294967295}r.prototype.u=function(I,y){y===void 0&&(y=I.length);for(var _=y-this.blockSize,w=this.B,E=this.h,A=0;A<y;){if(E==0)for(;A<=_;)i(this,I,A),A+=this.blockSize;if(typeof I=="string"){for(;A<y;)if(w[E++]=I.charCodeAt(A++),E==this.blockSize){i(this,w),E=0;break}}else for(;A<y;)if(w[E++]=I[A++],E==this.blockSize){i(this,w),E=0;break}}this.h=E,this.o+=y},r.prototype.v=function(){var I=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);I[0]=128;for(var y=1;y<I.length-8;++y)I[y]=0;var _=8*this.o;for(y=I.length-8;y<I.length;++y)I[y]=_&255,_/=256;for(this.u(I),I=Array(16),y=_=0;4>y;++y)for(var w=0;32>w;w+=8)I[_++]=this.g[y]>>>w&255;return I};function s(I,y){var _=c;return Object.prototype.hasOwnProperty.call(_,I)?_[I]:_[I]=y(I)}function a(I,y){this.h=y;for(var _=[],w=!0,E=I.length-1;0<=E;E--){var A=I[E]|0;w&&A==y||(_[E]=A,w=!1)}this.g=_}var c={};function u(I){return-128<=I&&128>I?s(I,function(y){return new a([y|0],0>y?-1:0)}):new a([I|0],0>I?-1:0)}function h(I){if(isNaN(I)||!isFinite(I))return g;if(0>I)return O(h(-I));for(var y=[],_=1,w=0;I>=_;w++)y[w]=I/_|0,_*=4294967296;return new a(y,0)}function m(I,y){if(I.length==0)throw Error("number format error: empty string");if(y=y||10,2>y||36<y)throw Error("radix out of range: "+y);if(I.charAt(0)=="-")return O(m(I.substring(1),y));if(0<=I.indexOf("-"))throw Error('number format error: interior "-" character');for(var _=h(Math.pow(y,8)),w=g,E=0;E<I.length;E+=8){var A=Math.min(8,I.length-E),v=parseInt(I.substring(E,E+A),y);8>A?(A=h(Math.pow(y,A)),w=w.j(A).add(h(v))):(w=w.j(_),w=w.add(h(v)))}return w}var g=u(0),b=u(1),P=u(16777216);n=a.prototype,n.m=function(){if(F(this))return-O(this).m();for(var I=0,y=1,_=0;_<this.g.length;_++){var w=this.i(_);I+=(0<=w?w:4294967296+w)*y,y*=4294967296}return I},n.toString=function(I){if(I=I||10,2>I||36<I)throw Error("radix out of range: "+I);if(x(this))return"0";if(F(this))return"-"+O(this).toString(I);for(var y=h(Math.pow(I,6)),_=this,w="";;){var E=te(_,y).g;_=Y(_,E.j(y));var A=((0<_.g.length?_.g[0]:_.h)>>>0).toString(I);if(_=E,x(_))return A+w;for(;6>A.length;)A="0"+A;w=A+w}},n.i=function(I){return 0>I?0:I<this.g.length?this.g[I]:this.h};function x(I){if(I.h!=0)return!1;for(var y=0;y<I.g.length;y++)if(I.g[y]!=0)return!1;return!0}function F(I){return I.h==-1}n.l=function(I){return I=Y(this,I),F(I)?-1:x(I)?0:1};function O(I){for(var y=I.g.length,_=[],w=0;w<y;w++)_[w]=~I.g[w];return new a(_,~I.h).add(b)}n.abs=function(){return F(this)?O(this):this},n.add=function(I){for(var y=Math.max(this.g.length,I.g.length),_=[],w=0,E=0;E<=y;E++){var A=w+(this.i(E)&65535)+(I.i(E)&65535),v=(A>>>16)+(this.i(E)>>>16)+(I.i(E)>>>16);w=v>>>16,A&=65535,v&=65535,_[E]=v<<16|A}return new a(_,_[_.length-1]&-2147483648?-1:0)};function Y(I,y){return I.add(O(y))}n.j=function(I){if(x(this)||x(I))return g;if(F(this))return F(I)?O(this).j(O(I)):O(O(this).j(I));if(F(I))return O(this.j(O(I)));if(0>this.l(P)&&0>I.l(P))return h(this.m()*I.m());for(var y=this.g.length+I.g.length,_=[],w=0;w<2*y;w++)_[w]=0;for(w=0;w<this.g.length;w++)for(var E=0;E<I.g.length;E++){var A=this.i(w)>>>16,v=this.i(w)&65535,Ze=I.i(E)>>>16,jn=I.i(E)&65535;_[2*w+2*E]+=v*jn,z(_,2*w+2*E),_[2*w+2*E+1]+=A*jn,z(_,2*w+2*E+1),_[2*w+2*E+1]+=v*Ze,z(_,2*w+2*E+1),_[2*w+2*E+2]+=A*Ze,z(_,2*w+2*E+2)}for(w=0;w<y;w++)_[w]=_[2*w+1]<<16|_[2*w];for(w=y;w<2*y;w++)_[w]=0;return new a(_,0)};function z(I,y){for(;(I[y]&65535)!=I[y];)I[y+1]+=I[y]>>>16,I[y]&=65535,y++}function K(I,y){this.g=I,this.h=y}function te(I,y){if(x(y))throw Error("division by zero");if(x(I))return new K(g,g);if(F(I))return y=te(O(I),y),new K(O(y.g),O(y.h));if(F(y))return y=te(I,O(y)),new K(O(y.g),y.h);if(30<I.g.length){if(F(I)||F(y))throw Error("slowDivide_ only works with positive integers.");for(var _=b,w=y;0>=w.l(I);)_=Re(_),w=Re(w);var E=ee(_,1),A=ee(w,1);for(w=ee(w,2),_=ee(_,2);!x(w);){var v=A.add(w);0>=v.l(I)&&(E=E.add(_),A=v),w=ee(w,1),_=ee(_,1)}return y=Y(I,E.j(y)),new K(E,y)}for(E=g;0<=I.l(y);){for(_=Math.max(1,Math.floor(I.m()/y.m())),w=Math.ceil(Math.log(_)/Math.LN2),w=48>=w?1:Math.pow(2,w-48),A=h(_),v=A.j(y);F(v)||0<v.l(I);)_-=w,A=h(_),v=A.j(y);x(A)&&(A=b),E=E.add(A),I=Y(I,v)}return new K(E,I)}n.A=function(I){return te(this,I).h},n.and=function(I){for(var y=Math.max(this.g.length,I.g.length),_=[],w=0;w<y;w++)_[w]=this.i(w)&I.i(w);return new a(_,this.h&I.h)},n.or=function(I){for(var y=Math.max(this.g.length,I.g.length),_=[],w=0;w<y;w++)_[w]=this.i(w)|I.i(w);return new a(_,this.h|I.h)},n.xor=function(I){for(var y=Math.max(this.g.length,I.g.length),_=[],w=0;w<y;w++)_[w]=this.i(w)^I.i(w);return new a(_,this.h^I.h)};function Re(I){for(var y=I.g.length+1,_=[],w=0;w<y;w++)_[w]=I.i(w)<<1|I.i(w-1)>>>31;return new a(_,I.h)}function ee(I,y){var _=y>>5;y%=32;for(var w=I.g.length-_,E=[],A=0;A<w;A++)E[A]=0<y?I.i(A+_)>>>y|I.i(A+_+1)<<32-y:I.i(A+_);return new a(E,I.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Fa=xh.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=h,a.fromString=m,ot=xh.Integer=a}).apply(typeof Dh<"u"?Dh:typeof self<"u"?self:typeof window<"u"?window:{});var us=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},at={};var $a,Xv,dn,Ua,kr,ds,Ba,ja,qa;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,l,d){return o==Array.prototype||o==Object.prototype||(o[l]=d.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof us=="object"&&us];for(var l=0;l<o.length;++l){var d=o[l];if(d&&d.Math==Math)return d}throw Error("Cannot find global object")}var r=t(this);function i(o,l){if(l)e:{var d=r;o=o.split(".");for(var p=0;p<o.length-1;p++){var T=o[p];if(!(T in d))break e;d=d[T]}o=o[o.length-1],p=d[o],l=l(p),l!=p&&l!=null&&e(d,o,{configurable:!0,writable:!0,value:l})}}function s(o,l){o instanceof String&&(o+="");var d=0,p=!1,T={next:function(){if(!p&&d<o.length){var S=d++;return{value:l(S,o[S]),done:!1}}return p=!0,{done:!0,value:void 0}}};return T[Symbol.iterator]=function(){return T},T}i("Array.prototype.values",function(o){return o||function(){return s(this,function(l,d){return d})}});var a=a||{},c=this||self;function u(o){var l=typeof o;return l=l!="object"?l:o?Array.isArray(o)?"array":l:"null",l=="array"||l=="object"&&typeof o.length=="number"}function h(o){var l=typeof o;return l=="object"&&o!=null||l=="function"}function m(o,l,d){return o.call.apply(o.bind,arguments)}function g(o,l,d){if(!o)throw Error();if(2<arguments.length){var p=Array.prototype.slice.call(arguments,2);return function(){var T=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(T,p),o.apply(l,T)}}return function(){return o.apply(l,arguments)}}function b(o,l,d){return b=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?m:g,b.apply(null,arguments)}function P(o,l){var d=Array.prototype.slice.call(arguments,1);return function(){var p=d.slice();return p.push.apply(p,arguments),o.apply(this,p)}}function x(o,l){function d(){}d.prototype=l.prototype,o.aa=l.prototype,o.prototype=new d,o.prototype.constructor=o,o.Qb=function(p,T,S){for(var N=Array(arguments.length-2),ne=2;ne<arguments.length;ne++)N[ne-2]=arguments[ne];return l.prototype[T].apply(p,N)}}function F(o){let l=o.length;if(0<l){let d=Array(l);for(let p=0;p<l;p++)d[p]=o[p];return d}return[]}function O(o,l){for(let d=1;d<arguments.length;d++){let p=arguments[d];if(u(p)){let T=o.length||0,S=p.length||0;o.length=T+S;for(let N=0;N<S;N++)o[T+N]=p[N]}else o.push(p)}}class Y{constructor(l,d){this.i=l,this.j=d,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function z(o){return/^[\s\xa0]*$/.test(o)}function K(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function te(o){return te[" "](o),o}te[" "]=function(){};var Re=K().indexOf("Gecko")!=-1&&!(K().toLowerCase().indexOf("webkit")!=-1&&K().indexOf("Edge")==-1)&&!(K().indexOf("Trident")!=-1||K().indexOf("MSIE")!=-1)&&K().indexOf("Edge")==-1;function ee(o,l,d){for(let p in o)l.call(d,o[p],p,o)}function I(o,l){for(let d in o)l.call(void 0,o[d],d,o)}function y(o){let l={};for(let d in o)l[d]=o[d];return l}let _="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function w(o,l){let d,p;for(let T=1;T<arguments.length;T++){p=arguments[T];for(d in p)o[d]=p[d];for(let S=0;S<_.length;S++)d=_[S],Object.prototype.hasOwnProperty.call(p,d)&&(o[d]=p[d])}}function E(o){var l=1;o=o.split(":");let d=[];for(;0<l&&o.length;)d.push(o.shift()),l--;return o.length&&d.push(o.join(":")),d}function A(o){c.setTimeout(()=>{throw o},0)}function v(){var o=ho;let l=null;return o.g&&(l=o.g,o.g=o.g.next,o.g||(o.h=null),l.next=null),l}class Ze{constructor(){this.h=this.g=null}add(l,d){let p=jn.get();p.set(l,d),this.h?this.h.next=p:this.g=p,this.h=p}}var jn=new Y(()=>new cm,o=>o.reset());class cm{constructor(){this.next=this.g=this.h=null}set(l,d){this.h=l,this.g=d,this.next=null}reset(){this.next=this.g=this.h=null}}let qn,zn=!1,ho=new Ze,nu=()=>{let o=c.Promise.resolve(void 0);qn=()=>{o.then(lm)}};var lm=()=>{for(var o;o=v();){try{o.h.call(o.g)}catch(d){A(d)}var l=jn;l.j(o),100>l.h&&(l.h++,o.next=l.g,l.g=o)}zn=!1};function ft(){this.s=this.s,this.C=this.C}ft.prototype.s=!1,ft.prototype.ma=function(){this.s||(this.s=!0,this.N())},ft.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function we(o,l){this.type=o,this.g=this.target=l,this.defaultPrevented=!1}we.prototype.h=function(){this.defaultPrevented=!0};var um=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,l=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let d=()=>{};c.addEventListener("test",d,l),c.removeEventListener("test",d,l)}catch{}return o})();function Gn(o,l){if(we.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var d=this.type=o.type,p=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=l,l=o.relatedTarget){if(Re){e:{try{te(l.nodeName);var T=!0;break e}catch{}T=!1}T||(l=null)}}else d=="mouseover"?l=o.fromElement:d=="mouseout"&&(l=o.toElement);this.relatedTarget=l,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:dm[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&Gn.aa.h.call(this)}}x(Gn,we);var dm={2:"touch",3:"pen",4:"mouse"};Gn.prototype.h=function(){Gn.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var Hn="closure_listenable_"+(1e6*Math.random()|0),hm=0;function fm(o,l,d,p,T){this.listener=o,this.proxy=null,this.src=l,this.type=d,this.capture=!!p,this.ha=T,this.key=++hm,this.da=this.fa=!1}function ri(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function ii(o){this.src=o,this.g={},this.h=0}ii.prototype.add=function(o,l,d,p,T){var S=o.toString();o=this.g[S],o||(o=this.g[S]=[],this.h++);var N=po(o,l,p,T);return-1<N?(l=o[N],d||(l.fa=!1)):(l=new fm(l,this.src,S,!!p,T),l.fa=d,o.push(l)),l};function fo(o,l){var d=l.type;if(d in o.g){var p=o.g[d],T=Array.prototype.indexOf.call(p,l,void 0),S;(S=0<=T)&&Array.prototype.splice.call(p,T,1),S&&(ri(l),o.g[d].length==0&&(delete o.g[d],o.h--))}}function po(o,l,d,p){for(var T=0;T<o.length;++T){var S=o[T];if(!S.da&&S.listener==l&&S.capture==!!d&&S.ha==p)return T}return-1}var mo="closure_lm_"+(1e6*Math.random()|0),go={};function ru(o,l,d,p,T){if(p&&p.once)return su(o,l,d,p,T);if(Array.isArray(l)){for(var S=0;S<l.length;S++)ru(o,l[S],d,p,T);return null}return d=bo(d),o&&o[Hn]?o.K(l,d,h(p)?!!p.capture:!!p,T):iu(o,l,d,!1,p,T)}function iu(o,l,d,p,T,S){if(!l)throw Error("Invalid event type");var N=h(T)?!!T.capture:!!T,ne=vo(o);if(ne||(o[mo]=ne=new ii(o)),d=ne.add(l,d,p,N,S),d.proxy)return d;if(p=pm(),d.proxy=p,p.src=o,p.listener=d,o.addEventListener)um||(T=N),T===void 0&&(T=!1),o.addEventListener(l.toString(),p,T);else if(o.attachEvent)o.attachEvent(au(l.toString()),p);else if(o.addListener&&o.removeListener)o.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return d}function pm(){function o(d){return l.call(o.src,o.listener,d)}let l=mm;return o}function su(o,l,d,p,T){if(Array.isArray(l)){for(var S=0;S<l.length;S++)su(o,l[S],d,p,T);return null}return d=bo(d),o&&o[Hn]?o.L(l,d,h(p)?!!p.capture:!!p,T):iu(o,l,d,!0,p,T)}function ou(o,l,d,p,T){if(Array.isArray(l))for(var S=0;S<l.length;S++)ou(o,l[S],d,p,T);else p=h(p)?!!p.capture:!!p,d=bo(d),o&&o[Hn]?(o=o.i,l=String(l).toString(),l in o.g&&(S=o.g[l],d=po(S,d,p,T),-1<d&&(ri(S[d]),Array.prototype.splice.call(S,d,1),S.length==0&&(delete o.g[l],o.h--)))):o&&(o=vo(o))&&(l=o.g[l.toString()],o=-1,l&&(o=po(l,d,p,T)),(d=-1<o?l[o]:null)&&yo(d))}function yo(o){if(typeof o!="number"&&o&&!o.da){var l=o.src;if(l&&l[Hn])fo(l.i,o);else{var d=o.type,p=o.proxy;l.removeEventListener?l.removeEventListener(d,p,o.capture):l.detachEvent?l.detachEvent(au(d),p):l.addListener&&l.removeListener&&l.removeListener(p),(d=vo(l))?(fo(d,o),d.h==0&&(d.src=null,l[mo]=null)):ri(o)}}}function au(o){return o in go?go[o]:go[o]="on"+o}function mm(o,l){if(o.da)o=!0;else{l=new Gn(l,this);var d=o.listener,p=o.ha||o.src;o.fa&&yo(o),o=d.call(p,l)}return o}function vo(o){return o=o[mo],o instanceof ii?o:null}var _o="__closure_events_fn_"+(1e9*Math.random()>>>0);function bo(o){return typeof o=="function"?o:(o[_o]||(o[_o]=function(l){return o.handleEvent(l)}),o[_o])}function Ie(){ft.call(this),this.i=new ii(this),this.M=this,this.F=null}x(Ie,ft),Ie.prototype[Hn]=!0,Ie.prototype.removeEventListener=function(o,l,d,p){ou(this,o,l,d,p)};function Ce(o,l){var d,p=o.F;if(p)for(d=[];p;p=p.F)d.push(p);if(o=o.M,p=l.type||l,typeof l=="string")l=new we(l,o);else if(l instanceof we)l.target=l.target||o;else{var T=l;l=new we(p,o),w(l,T)}if(T=!0,d)for(var S=d.length-1;0<=S;S--){var N=l.g=d[S];T=si(N,p,!0,l)&&T}if(N=l.g=o,T=si(N,p,!0,l)&&T,T=si(N,p,!1,l)&&T,d)for(S=0;S<d.length;S++)N=l.g=d[S],T=si(N,p,!1,l)&&T}Ie.prototype.N=function(){if(Ie.aa.N.call(this),this.i){var o=this.i,l;for(l in o.g){for(var d=o.g[l],p=0;p<d.length;p++)ri(d[p]);delete o.g[l],o.h--}}this.F=null},Ie.prototype.K=function(o,l,d,p){return this.i.add(String(o),l,!1,d,p)},Ie.prototype.L=function(o,l,d,p){return this.i.add(String(o),l,!0,d,p)};function si(o,l,d,p){if(l=o.i.g[String(l)],!l)return!0;l=l.concat();for(var T=!0,S=0;S<l.length;++S){var N=l[S];if(N&&!N.da&&N.capture==d){var ne=N.listener,_e=N.ha||N.src;N.fa&&fo(o.i,N),T=ne.call(_e,p)!==!1&&T}}return T&&!p.defaultPrevented}function cu(o,l,d){if(typeof o=="function")d&&(o=b(o,d));else if(o&&typeof o.handleEvent=="function")o=b(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(o,l||0)}function lu(o){o.g=cu(()=>{o.g=null,o.i&&(o.i=!1,lu(o))},o.l);let l=o.h;o.h=null,o.m.apply(null,l)}class gm extends ft{constructor(l,d){super(),this.m=l,this.l=d,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:lu(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Kn(o){ft.call(this),this.h=o,this.g={}}x(Kn,ft);var uu=[];function du(o){ee(o.g,function(l,d){this.g.hasOwnProperty(d)&&yo(l)},o),o.g={}}Kn.prototype.N=function(){Kn.aa.N.call(this),du(this)},Kn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var wo=c.JSON.stringify,ym=c.JSON.parse,vm=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function Io(){}Io.prototype.h=null;function hu(o){return o.h||(o.h=o.i())}function fu(){}var Wn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Eo(){we.call(this,"d")}x(Eo,we);function To(){we.call(this,"c")}x(To,we);var Dt={},pu=null;function oi(){return pu=pu||new Ie}Dt.La="serverreachability";function mu(o){we.call(this,Dt.La,o)}x(mu,we);function Qn(o){let l=oi();Ce(l,new mu(l))}Dt.STAT_EVENT="statevent";function gu(o,l){we.call(this,Dt.STAT_EVENT,o),this.stat=l}x(gu,we);function Ne(o){let l=oi();Ce(l,new gu(l,o))}Dt.Ma="timingevent";function yu(o,l){we.call(this,Dt.Ma,o),this.size=l}x(yu,we);function Yn(o,l){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},l)}function Jn(){this.g=!0}Jn.prototype.xa=function(){this.g=!1};function _m(o,l,d,p,T,S){o.info(function(){if(o.g)if(S)for(var N="",ne=S.split("&"),_e=0;_e<ne.length;_e++){var X=ne[_e].split("=");if(1<X.length){var Ee=X[0];X=X[1];var Te=Ee.split("_");N=2<=Te.length&&Te[1]=="type"?N+(Ee+"="+X+"&"):N+(Ee+"=redacted&")}}else N=null;else N=S;return"XMLHTTP REQ ("+p+") [attempt "+T+"]: "+l+`
`+d+`
`+N})}function bm(o,l,d,p,T,S,N){o.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+T+"]: "+l+`
`+d+`
`+S+" "+N})}function tn(o,l,d,p){o.info(function(){return"XMLHTTP TEXT ("+l+"): "+Im(o,d)+(p?" "+p:"")})}function wm(o,l){o.info(function(){return"TIMEOUT: "+l})}Jn.prototype.info=function(){};function Im(o,l){if(!o.g)return l;if(!l)return null;try{var d=JSON.parse(l);if(d){for(o=0;o<d.length;o++)if(Array.isArray(d[o])){var p=d[o];if(!(2>p.length)){var T=p[1];if(Array.isArray(T)&&!(1>T.length)){var S=T[0];if(S!="noop"&&S!="stop"&&S!="close")for(var N=1;N<T.length;N++)T[N]=""}}}}return wo(d)}catch{return l}}var ai={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},vu={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ao;function ci(){}x(ci,Io),ci.prototype.g=function(){return new XMLHttpRequest},ci.prototype.i=function(){return{}},Ao=new ci;function pt(o,l,d,p){this.j=o,this.i=l,this.l=d,this.R=p||1,this.U=new Kn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new _u}function _u(){this.i=null,this.g="",this.h=!1}var bu={},So={};function Po(o,l,d){o.L=1,o.v=hi(et(l)),o.m=d,o.P=!0,wu(o,null)}function wu(o,l){o.F=Date.now(),li(o),o.A=et(o.v);var d=o.A,p=o.R;Array.isArray(p)||(p=[String(p)]),Vu(d.i,"t",p),o.C=0,d=o.j.J,o.h=new _u,o.g=Zu(o.j,d?l:null,!o.m),0<o.O&&(o.M=new gm(b(o.Y,o,o.g),o.O)),l=o.U,d=o.g,p=o.ca;var T="readystatechange";Array.isArray(T)||(T&&(uu[0]=T.toString()),T=uu);for(var S=0;S<T.length;S++){var N=ru(d,T[S],p||l.handleEvent,!1,l.h||l);if(!N)break;l.g[N.key]=N}l=o.H?y(o.H):{},o.m?(o.u||(o.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,l)):(o.u="GET",o.g.ea(o.A,o.u,null,l)),Qn(),_m(o.i,o.u,o.A,o.l,o.R,o.m)}pt.prototype.ca=function(o){o=o.target;let l=this.M;l&&tt(o)==3?l.j():this.Y(o)},pt.prototype.Y=function(o){try{if(o==this.g)e:{let Te=tt(this.g);var l=this.g.Ba();let sn=this.g.Z();if(!(3>Te)&&(Te!=3||this.g&&(this.h.h||this.g.oa()||ju(this.g)))){this.J||Te!=4||l==7||(l==8||0>=sn?Qn(3):Qn(2)),ko(this);var d=this.g.Z();this.X=d;t:if(Iu(this)){var p=ju(this.g);o="";var T=p.length,S=tt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){xt(this),Xn(this);var N="";break t}this.h.i=new c.TextDecoder}for(l=0;l<T;l++)this.h.h=!0,o+=this.h.i.decode(p[l],{stream:!(S&&l==T-1)});p.length=0,this.h.g+=o,this.C=0,N=this.h.g}else N=this.g.oa();if(this.o=d==200,bm(this.i,this.u,this.A,this.l,this.R,Te,d),this.o){if(this.T&&!this.K){t:{if(this.g){var ne,_e=this.g;if((ne=_e.g?_e.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!z(ne)){var X=ne;break t}}X=null}if(d=X)tn(this.i,this.l,d,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ro(this,d);else{this.o=!1,this.s=3,Ne(12),xt(this),Xn(this);break e}}if(this.P){d=!0;let Ue;for(;!this.J&&this.C<N.length;)if(Ue=Em(this,N),Ue==So){Te==4&&(this.s=4,Ne(14),d=!1),tn(this.i,this.l,null,"[Incomplete Response]");break}else if(Ue==bu){this.s=4,Ne(15),tn(this.i,this.l,N,"[Invalid Chunk]"),d=!1;break}else tn(this.i,this.l,Ue,null),Ro(this,Ue);if(Iu(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Te!=4||N.length!=0||this.h.h||(this.s=1,Ne(16),d=!1),this.o=this.o&&d,!d)tn(this.i,this.l,N,"[Invalid Chunked Response]"),xt(this),Xn(this);else if(0<N.length&&!this.W){this.W=!0;var Ee=this.j;Ee.g==this&&Ee.ba&&!Ee.M&&(Ee.j.info("Great, no buffering proxy detected. Bytes received: "+N.length),Vo(Ee),Ee.M=!0,Ne(11))}}else tn(this.i,this.l,N,null),Ro(this,N);Te==4&&xt(this),this.o&&!this.J&&(Te==4?Qu(this.j,this):(this.o=!1,li(this)))}else Um(this.g),d==400&&0<N.indexOf("Unknown SID")?(this.s=3,Ne(12)):(this.s=0,Ne(13)),xt(this),Xn(this)}}}catch{}finally{}};function Iu(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Em(o,l){var d=o.C,p=l.indexOf(`
`,d);return p==-1?So:(d=Number(l.substring(d,p)),isNaN(d)?bu:(p+=1,p+d>l.length?So:(l=l.slice(p,p+d),o.C=p+d,l)))}pt.prototype.cancel=function(){this.J=!0,xt(this)};function li(o){o.S=Date.now()+o.I,Eu(o,o.I)}function Eu(o,l){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Yn(b(o.ba,o),l)}function ko(o){o.B&&(c.clearTimeout(o.B),o.B=null)}pt.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(wm(this.i,this.A),this.L!=2&&(Qn(),Ne(17)),xt(this),this.s=2,Xn(this)):Eu(this,this.S-o)};function Xn(o){o.j.G==0||o.J||Qu(o.j,o)}function xt(o){ko(o);var l=o.M;l&&typeof l.ma=="function"&&l.ma(),o.M=null,du(o.U),o.g&&(l=o.g,o.g=null,l.abort(),l.ma())}function Ro(o,l){try{var d=o.j;if(d.G!=0&&(d.g==o||Co(d.h,o))){if(!o.K&&Co(d.h,o)&&d.G==3){try{var p=d.Da.g.parse(l)}catch{p=null}if(Array.isArray(p)&&p.length==3){var T=p;if(T[0]==0){e:if(!d.u){if(d.g)if(d.g.F+3e3<o.F)yi(d),mi(d);else break e;Oo(d),Ne(18)}}else d.za=T[1],0<d.za-d.T&&37500>T[2]&&d.F&&d.v==0&&!d.C&&(d.C=Yn(b(d.Za,d),6e3));if(1>=Su(d.h)&&d.ca){try{d.ca()}catch{}d.ca=void 0}}else Vt(d,11)}else if((o.K||d.g==o)&&yi(d),!z(l))for(T=d.Da.g.parse(l),l=0;l<T.length;l++){let X=T[l];if(d.T=X[0],X=X[1],d.G==2)if(X[0]=="c"){d.K=X[1],d.ia=X[2];let Ee=X[3];Ee!=null&&(d.la=Ee,d.j.info("VER="+d.la));let Te=X[4];Te!=null&&(d.Aa=Te,d.j.info("SVER="+d.Aa));let sn=X[5];sn!=null&&typeof sn=="number"&&0<sn&&(p=1.5*sn,d.L=p,d.j.info("backChannelRequestTimeoutMs_="+p)),p=d;let Ue=o.g;if(Ue){let _i=Ue.g?Ue.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(_i){var S=p.h;S.g||_i.indexOf("spdy")==-1&&_i.indexOf("quic")==-1&&_i.indexOf("h2")==-1||(S.j=S.l,S.g=new Set,S.h&&(No(S,S.h),S.h=null))}if(p.D){let Lo=Ue.g?Ue.g.getResponseHeader("X-HTTP-Session-Id"):null;Lo&&(p.ya=Lo,re(p.I,p.D,Lo))}}d.G=3,d.l&&d.l.ua(),d.ba&&(d.R=Date.now()-o.F,d.j.info("Handshake RTT: "+d.R+"ms")),p=d;var N=o;if(p.qa=Xu(p,p.J?p.ia:null,p.W),N.K){Pu(p.h,N);var ne=N,_e=p.L;_e&&(ne.I=_e),ne.B&&(ko(ne),li(ne)),p.g=N}else Ku(p);0<d.i.length&&gi(d)}else X[0]!="stop"&&X[0]!="close"||Vt(d,7);else d.G==3&&(X[0]=="stop"||X[0]=="close"?X[0]=="stop"?Vt(d,7):xo(d):X[0]!="noop"&&d.l&&d.l.ta(X),d.v=0)}}Qn(4)}catch{}}var Tm=class{constructor(o,l){this.g=o,this.map=l}};function Tu(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Au(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Su(o){return o.h?1:o.g?o.g.size:0}function Co(o,l){return o.h?o.h==l:o.g?o.g.has(l):!1}function No(o,l){o.g?o.g.add(l):o.h=l}function Pu(o,l){o.h&&o.h==l?o.h=null:o.g&&o.g.has(l)&&o.g.delete(l)}Tu.prototype.cancel=function(){if(this.i=ku(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function ku(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let l=o.i;for(let d of o.g.values())l=l.concat(d.D);return l}return F(o.i)}function Am(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(u(o)){for(var l=[],d=o.length,p=0;p<d;p++)l.push(o[p]);return l}l=[],d=0;for(p in o)l[d++]=o[p];return l}function Sm(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(u(o)||typeof o=="string"){var l=[];o=o.length;for(var d=0;d<o;d++)l.push(d);return l}l=[],d=0;for(let p in o)l[d++]=p;return l}}}function Ru(o,l){if(o.forEach&&typeof o.forEach=="function")o.forEach(l,void 0);else if(u(o)||typeof o=="string")Array.prototype.forEach.call(o,l,void 0);else for(var d=Sm(o),p=Am(o),T=p.length,S=0;S<T;S++)l.call(void 0,p[S],d&&d[S],o)}var Cu=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Pm(o,l){if(o){o=o.split("&");for(var d=0;d<o.length;d++){var p=o[d].indexOf("="),T=null;if(0<=p){var S=o[d].substring(0,p);T=o[d].substring(p+1)}else S=o[d];l(S,T?decodeURIComponent(T.replace(/\+/g," ")):"")}}}function Ot(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Ot){this.h=o.h,ui(this,o.j),this.o=o.o,this.g=o.g,di(this,o.s),this.l=o.l;var l=o.i,d=new tr;d.i=l.i,l.g&&(d.g=new Map(l.g),d.h=l.h),Nu(this,d),this.m=o.m}else o&&(l=String(o).match(Cu))?(this.h=!1,ui(this,l[1]||"",!0),this.o=Zn(l[2]||""),this.g=Zn(l[3]||"",!0),di(this,l[4]),this.l=Zn(l[5]||"",!0),Nu(this,l[6]||"",!0),this.m=Zn(l[7]||"")):(this.h=!1,this.i=new tr(null,this.h))}Ot.prototype.toString=function(){var o=[],l=this.j;l&&o.push(er(l,Du,!0),":");var d=this.g;return(d||l=="file")&&(o.push("//"),(l=this.o)&&o.push(er(l,Du,!0),"@"),o.push(encodeURIComponent(String(d)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),d=this.s,d!=null&&o.push(":",String(d))),(d=this.l)&&(this.g&&d.charAt(0)!="/"&&o.push("/"),o.push(er(d,d.charAt(0)=="/"?Cm:Rm,!0))),(d=this.i.toString())&&o.push("?",d),(d=this.m)&&o.push("#",er(d,Dm)),o.join("")};function et(o){return new Ot(o)}function ui(o,l,d){o.j=d?Zn(l,!0):l,o.j&&(o.j=o.j.replace(/:$/,""))}function di(o,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);o.s=l}else o.s=null}function Nu(o,l,d){l instanceof tr?(o.i=l,xm(o.i,o.h)):(d||(l=er(l,Nm)),o.i=new tr(l,o.h))}function re(o,l,d){o.i.set(l,d)}function hi(o){return re(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Zn(o,l){return o?l?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function er(o,l,d){return typeof o=="string"?(o=encodeURI(o).replace(l,km),d&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function km(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Du=/[#\/\?@]/g,Rm=/[#\?:]/g,Cm=/[#\?]/g,Nm=/[#\?@]/g,Dm=/#/g;function tr(o,l){this.h=this.g=null,this.i=o||null,this.j=!!l}function mt(o){o.g||(o.g=new Map,o.h=0,o.i&&Pm(o.i,function(l,d){o.add(decodeURIComponent(l.replace(/\+/g," ")),d)}))}n=tr.prototype,n.add=function(o,l){mt(this),this.i=null,o=nn(this,o);var d=this.g.get(o);return d||this.g.set(o,d=[]),d.push(l),this.h+=1,this};function xu(o,l){mt(o),l=nn(o,l),o.g.has(l)&&(o.i=null,o.h-=o.g.get(l).length,o.g.delete(l))}function Ou(o,l){return mt(o),l=nn(o,l),o.g.has(l)}n.forEach=function(o,l){mt(this),this.g.forEach(function(d,p){d.forEach(function(T){o.call(l,T,p,this)},this)},this)},n.na=function(){mt(this);let o=Array.from(this.g.values()),l=Array.from(this.g.keys()),d=[];for(let p=0;p<l.length;p++){let T=o[p];for(let S=0;S<T.length;S++)d.push(l[p])}return d},n.V=function(o){mt(this);let l=[];if(typeof o=="string")Ou(this,o)&&(l=l.concat(this.g.get(nn(this,o))));else{o=Array.from(this.g.values());for(let d=0;d<o.length;d++)l=l.concat(o[d])}return l},n.set=function(o,l){return mt(this),this.i=null,o=nn(this,o),Ou(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[l]),this.h+=1,this},n.get=function(o,l){return o?(o=this.V(o),0<o.length?String(o[0]):l):l};function Vu(o,l,d){xu(o,l),0<d.length&&(o.i=null,o.g.set(nn(o,l),F(d)),o.h+=d.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],l=Array.from(this.g.keys());for(var d=0;d<l.length;d++){var p=l[d];let S=encodeURIComponent(String(p)),N=this.V(p);for(p=0;p<N.length;p++){var T=S;N[p]!==""&&(T+="="+encodeURIComponent(String(N[p]))),o.push(T)}}return this.i=o.join("&")};function nn(o,l){return l=String(l),o.j&&(l=l.toLowerCase()),l}function xm(o,l){l&&!o.j&&(mt(o),o.i=null,o.g.forEach(function(d,p){var T=p.toLowerCase();p!=T&&(xu(this,p),Vu(this,T,d))},o)),o.j=l}function Om(o,l){let d=new Jn;if(c.Image){let p=new Image;p.onload=P(gt,d,"TestLoadImage: loaded",!0,l,p),p.onerror=P(gt,d,"TestLoadImage: error",!1,l,p),p.onabort=P(gt,d,"TestLoadImage: abort",!1,l,p),p.ontimeout=P(gt,d,"TestLoadImage: timeout",!1,l,p),c.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=o}else l(!1)}function Vm(o,l){let d=new Jn,p=new AbortController,T=setTimeout(()=>{p.abort(),gt(d,"TestPingServer: timeout",!1,l)},1e4);fetch(o,{signal:p.signal}).then(S=>{clearTimeout(T),S.ok?gt(d,"TestPingServer: ok",!0,l):gt(d,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(T),gt(d,"TestPingServer: error",!1,l)})}function gt(o,l,d,p,T){try{T&&(T.onload=null,T.onerror=null,T.onabort=null,T.ontimeout=null),p(d)}catch{}}function Lm(){this.g=new vm}function Mm(o,l,d){let p=d||"";try{Ru(o,function(T,S){let N=T;h(T)&&(N=wo(T)),l.push(p+S+"="+encodeURIComponent(N))})}catch(T){throw l.push(p+"type="+encodeURIComponent("_badmap")),T}}function nr(o){this.l=o.Ub||null,this.j=o.eb||!1}x(nr,Io),nr.prototype.g=function(){return new fi(this.l,this.j)},nr.prototype.i=(function(o){return function(){return o}})({});function fi(o,l){Ie.call(this),this.D=o,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}x(fi,Ie),n=fi.prototype,n.open=function(o,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=l,this.readyState=1,ir(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(l.body=o),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,rr(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,ir(this)),this.g&&(this.readyState=3,ir(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Lu(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Lu(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var l=o.value?o.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!o.done}))&&(this.response=this.responseText+=l)}o.done?rr(this):ir(this),this.readyState==3&&Lu(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,rr(this))},n.Qa=function(o){this.g&&(this.response=o,rr(this))},n.ga=function(){this.g&&rr(this)};function rr(o){o.readyState=4,o.l=null,o.j=null,o.v=null,ir(o)}n.setRequestHeader=function(o,l){this.u.append(o,l)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],l=this.h.entries();for(var d=l.next();!d.done;)d=d.value,o.push(d[0]+": "+d[1]),d=l.next();return o.join(`\r
`)};function ir(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(fi.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Mu(o){let l="";return ee(o,function(d,p){l+=p,l+=":",l+=d,l+=`\r
`}),l}function Do(o,l,d){e:{for(p in d){var p=!1;break e}p=!0}p||(d=Mu(d),typeof o=="string"?d!=null&&encodeURIComponent(String(d)):re(o,l,d))}function ae(o){Ie.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}x(ae,Ie);var Fm=/^https?$/i,$m=["POST","PUT"];n=ae.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,l,d,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);l=l?l.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ao.g(),this.v=this.o?hu(this.o):hu(Ao),this.g.onreadystatechange=b(this.Ea,this);try{this.B=!0,this.g.open(l,String(o),!0),this.B=!1}catch(S){Fu(this,S);return}if(o=d||"",d=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var T in p)d.set(T,p[T]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(let S of p.keys())d.set(S,p.get(S));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(d.keys()).find(S=>S.toLowerCase()=="content-type"),T=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call($m,l,void 0))||p||T||d.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[S,N]of d)this.g.setRequestHeader(S,N);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Bu(this),this.u=!0,this.g.send(o),this.u=!1}catch(S){Fu(this,S)}};function Fu(o,l){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=l,o.m=5,$u(o),pi(o)}function $u(o){o.A||(o.A=!0,Ce(o,"complete"),Ce(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Ce(this,"complete"),Ce(this,"abort"),pi(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),pi(this,!0)),ae.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Uu(this):this.bb())},n.bb=function(){Uu(this)};function Uu(o){if(o.h&&typeof a<"u"&&(!o.v[1]||tt(o)!=4||o.Z()!=2)){if(o.u&&tt(o)==4)cu(o.Ea,0,o);else if(Ce(o,"readystatechange"),tt(o)==4){o.h=!1;try{let N=o.Z();e:switch(N){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var d;if(!(d=l)){var p;if(p=N===0){var T=String(o.D).match(Cu)[1]||null;!T&&c.self&&c.self.location&&(T=c.self.location.protocol.slice(0,-1)),p=!Fm.test(T?T.toLowerCase():"")}d=p}if(d)Ce(o,"complete"),Ce(o,"success");else{o.m=6;try{var S=2<tt(o)?o.g.statusText:""}catch{S=""}o.l=S+" ["+o.Z()+"]",$u(o)}}finally{pi(o)}}}}function pi(o,l){if(o.g){Bu(o);let d=o.g,p=o.v[0]?()=>{}:null;o.g=null,o.v=null,l||Ce(o,"ready");try{d.onreadystatechange=p}catch{}}}function Bu(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function tt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<tt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var l=this.g.responseText;return o&&l.indexOf(o)==0&&(l=l.substring(o.length)),ym(l)}};function ju(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Um(o){let l={};o=(o.g&&2<=tt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<o.length;p++){if(z(o[p]))continue;var d=E(o[p]);let T=d[0];if(d=d[1],typeof d!="string")continue;d=d.trim();let S=l[T]||[];l[T]=S,S.push(d)}I(l,function(p){return p.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function sr(o,l,d){return d&&d.internalChannelParams&&d.internalChannelParams[o]||l}function qu(o){this.Aa=0,this.i=[],this.j=new Jn,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=sr("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=sr("baseRetryDelayMs",5e3,o),this.cb=sr("retryDelaySeedMs",1e4,o),this.Wa=sr("forwardChannelMaxRetries",2,o),this.wa=sr("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Tu(o&&o.concurrentRequestLimit),this.Da=new Lm,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=qu.prototype,n.la=8,n.G=1,n.connect=function(o,l,d,p){Ne(0),this.W=o,this.H=l||{},d&&p!==void 0&&(this.H.OSID=d,this.H.OAID=p),this.F=this.X,this.I=Xu(this,null,this.W),gi(this)};function xo(o){if(zu(o),o.G==3){var l=o.U++,d=et(o.I);if(re(d,"SID",o.K),re(d,"RID",l),re(d,"TYPE","terminate"),or(o,d),l=new pt(o,o.j,l),l.L=2,l.v=hi(et(d)),d=!1,c.navigator&&c.navigator.sendBeacon)try{d=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!d&&c.Image&&(new Image().src=l.v,d=!0),d||(l.g=Zu(l.j,null),l.g.ea(l.v)),l.F=Date.now(),li(l)}Ju(o)}function mi(o){o.g&&(Vo(o),o.g.cancel(),o.g=null)}function zu(o){mi(o),o.u&&(c.clearTimeout(o.u),o.u=null),yi(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function gi(o){if(!Au(o.h)&&!o.s){o.s=!0;var l=o.Ga;qn||nu(),zn||(qn(),zn=!0),ho.add(l,o),o.B=0}}function Bm(o,l){return Su(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=l.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Yn(b(o.Ga,o,l),Yu(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let T=new pt(this,this.j,o),S=this.o;if(this.S&&(S?(S=y(S),w(S,this.S)):S=this.S),this.m!==null||this.O||(T.H=S,S=null),this.P)e:{for(var l=0,d=0;d<this.i.length;d++){t:{var p=this.i[d];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(l+=p,4096<l){l=d;break e}if(l===4096||d===this.i.length-1){l=d+1;break e}}l=1e3}else l=1e3;l=Hu(this,T,l),d=et(this.I),re(d,"RID",o),re(d,"CVER",22),this.D&&re(d,"X-HTTP-Session-Id",this.D),or(this,d),S&&(this.O?l="headers="+encodeURIComponent(String(Mu(S)))+"&"+l:this.m&&Do(d,this.m,S)),No(this.h,T),this.Ua&&re(d,"TYPE","init"),this.P?(re(d,"$req",l),re(d,"SID","null"),T.T=!0,Po(T,d,null)):Po(T,d,l),this.G=2}}else this.G==3&&(o?Gu(this,o):this.i.length==0||Au(this.h)||Gu(this))};function Gu(o,l){var d;l?d=l.l:d=o.U++;let p=et(o.I);re(p,"SID",o.K),re(p,"RID",d),re(p,"AID",o.T),or(o,p),o.m&&o.o&&Do(p,o.m,o.o),d=new pt(o,o.j,d,o.B+1),o.m===null&&(d.H=o.o),l&&(o.i=l.D.concat(o.i)),l=Hu(o,d,1e3),d.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),No(o.h,d),Po(d,p,l)}function or(o,l){o.H&&ee(o.H,function(d,p){re(l,p,d)}),o.l&&Ru({},function(d,p){re(l,p,d)})}function Hu(o,l,d){d=Math.min(o.i.length,d);var p=o.l?b(o.l.Na,o.l,o):null;e:{var T=o.i;let S=-1;for(;;){let N=["count="+d];S==-1?0<d?(S=T[0].g,N.push("ofs="+S)):S=0:N.push("ofs="+S);let ne=!0;for(let _e=0;_e<d;_e++){let X=T[_e].g,Ee=T[_e].map;if(X-=S,0>X)S=Math.max(0,T[_e].g-100),ne=!1;else try{Mm(Ee,N,"req"+X+"_")}catch{p&&p(Ee)}}if(ne){p=N.join("&");break e}}}return o=o.i.splice(0,d),l.D=o,p}function Ku(o){if(!o.g&&!o.u){o.Y=1;var l=o.Fa;qn||nu(),zn||(qn(),zn=!0),ho.add(l,o),o.v=0}}function Oo(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Yn(b(o.Fa,o),Yu(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,Wu(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Yn(b(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Ne(10),mi(this),Wu(this))};function Vo(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function Wu(o){o.g=new pt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var l=et(o.qa);re(l,"RID","rpc"),re(l,"SID",o.K),re(l,"AID",o.T),re(l,"CI",o.F?"0":"1"),!o.F&&o.ja&&re(l,"TO",o.ja),re(l,"TYPE","xmlhttp"),or(o,l),o.m&&o.o&&Do(l,o.m,o.o),o.L&&(o.g.I=o.L);var d=o.g;o=o.ia,d.L=1,d.v=hi(et(l)),d.m=null,d.P=!0,wu(d,o)}n.Za=function(){this.C!=null&&(this.C=null,mi(this),Oo(this),Ne(19))};function yi(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function Qu(o,l){var d=null;if(o.g==l){yi(o),Vo(o),o.g=null;var p=2}else if(Co(o.h,l))d=l.D,Pu(o.h,l),p=1;else return;if(o.G!=0){if(l.o)if(p==1){d=l.m?l.m.length:0,l=Date.now()-l.F;var T=o.B;p=oi(),Ce(p,new yu(p,d)),gi(o)}else Ku(o);else if(T=l.s,T==3||T==0&&0<l.X||!(p==1&&Bm(o,l)||p==2&&Oo(o)))switch(d&&0<d.length&&(l=o.h,l.i=l.i.concat(d)),T){case 1:Vt(o,5);break;case 4:Vt(o,10);break;case 3:Vt(o,6);break;default:Vt(o,2)}}}function Yu(o,l){let d=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(d*=2),d*l}function Vt(o,l){if(o.j.info("Error code "+l),l==2){var d=b(o.fb,o),p=o.Xa;let T=!p;p=new Ot(p||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||ui(p,"https"),hi(p),T?Om(p.toString(),d):Vm(p.toString(),d)}else Ne(2);o.G=0,o.l&&o.l.sa(l),Ju(o),zu(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Ne(2)):(this.j.info("Failed to ping google.com"),Ne(1))};function Ju(o){if(o.G=0,o.ka=[],o.l){let l=ku(o.h);(l.length!=0||o.i.length!=0)&&(O(o.ka,l),O(o.ka,o.i),o.h.i.length=0,F(o.i),o.i.length=0),o.l.ra()}}function Xu(o,l,d){var p=d instanceof Ot?et(d):new Ot(d);if(p.g!="")l&&(p.g=l+"."+p.g),di(p,p.s);else{var T=c.location;p=T.protocol,l=l?l+"."+T.hostname:T.hostname,T=+T.port;var S=new Ot(null);p&&ui(S,p),l&&(S.g=l),T&&di(S,T),d&&(S.l=d),p=S}return d=o.D,l=o.ya,d&&l&&re(p,d,l),re(p,"VER",o.la),or(o,p),p}function Zu(o,l,d){if(l&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=o.Ca&&!o.pa?new ae(new nr({eb:d})):new ae(o.pa),l.Ha(o.J),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function ed(){}n=ed.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function vi(){}vi.prototype.g=function(o,l){return new De(o,l)};function De(o,l){Ie.call(this),this.g=new qu(l),this.l=o,this.h=l&&l.messageUrlParams||null,o=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(o?o["X-WebChannel-Content-Type"]=l.messageContentType:o={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(o?o["X-WebChannel-Client-Profile"]=l.va:o={"X-WebChannel-Client-Profile":l.va}),this.g.S=o,(o=l&&l.Sb)&&!z(o)&&(this.g.m=o),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!z(l)&&(this.g.D=l,o=this.h,o!==null&&l in o&&(o=this.h,l in o&&delete o[l])),this.j=new rn(this)}x(De,Ie),De.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},De.prototype.close=function(){xo(this.g)},De.prototype.o=function(o){var l=this.g;if(typeof o=="string"){var d={};d.__data__=o,o=d}else this.u&&(d={},d.__data__=wo(o),o=d);l.i.push(new Tm(l.Ya++,o)),l.G==3&&gi(l)},De.prototype.N=function(){this.g.l=null,delete this.j,xo(this.g),delete this.g,De.aa.N.call(this)};function td(o){Eo.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var l=o.__sm__;if(l){e:{for(let d in l){o=d;break e}o=void 0}(this.i=o)&&(o=this.i,l=l!==null&&o in l?l[o]:void 0),this.data=l}else this.data=o}x(td,Eo);function nd(){To.call(this),this.status=1}x(nd,To);function rn(o){this.g=o}x(rn,ed),rn.prototype.ua=function(){Ce(this.g,"a")},rn.prototype.ta=function(o){Ce(this.g,new td(o))},rn.prototype.sa=function(o){Ce(this.g,new nd)},rn.prototype.ra=function(){Ce(this.g,"b")},vi.prototype.createWebChannel=vi.prototype.g,De.prototype.send=De.prototype.o,De.prototype.open=De.prototype.m,De.prototype.close=De.prototype.close,qa=at.createWebChannelTransport=function(){return new vi},ja=at.getStatEventTarget=function(){return oi()},Ba=at.Event=Dt,ds=at.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ai.NO_ERROR=0,ai.TIMEOUT=8,ai.HTTP_ERROR=6,kr=at.ErrorCode=ai,vu.COMPLETE="complete",Ua=at.EventType=vu,fu.EventType=Wn,Wn.OPEN="a",Wn.CLOSE="b",Wn.ERROR="c",Wn.MESSAGE="d",Ie.prototype.listen=Ie.prototype.K,dn=at.WebChannel=fu,Xv=at.FetchXmlHttpFactory=nr,ae.prototype.listenOnce=ae.prototype.L,ae.prototype.getLastError=ae.prototype.Ka,ae.prototype.getLastErrorCode=ae.prototype.Ba,ae.prototype.getStatus=ae.prototype.Z,ae.prototype.getResponseJson=ae.prototype.Oa,ae.prototype.getResponseText=ae.prototype.oa,ae.prototype.send=ae.prototype.ea,ae.prototype.setWithCredentials=ae.prototype.Ha,$a=at.XhrIo=ae}).apply(typeof us<"u"?us:typeof self<"u"?self:typeof window<"u"?window:{});var Oh="@firebase/firestore",Vh="4.8.0";var ye=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};ye.UNAUTHENTICATED=new ye(null),ye.GOOGLE_CREDENTIALS=new ye("google-credentials-uid"),ye.FIRST_PARTY=new ye("first-party-uid"),ye.MOCK_USER=new ye("mock-user");var Mn="11.10.0";var Jt=new vt("@firebase/firestore");function hn(){return Jt.logLevel}function V(n,...e){if(Jt.logLevel<=G.DEBUG){let t=e.map(Cl);Jt.debug(`Firestore (${Mn}): ${n}`,...t)}}function lt(n,...e){if(Jt.logLevel<=G.ERROR){let t=e.map(Cl);Jt.error(`Firestore (${Mn}): ${n}`,...t)}}function kt(n,...e){if(Jt.logLevel<=G.WARN){let t=e.map(Cl);Jt.warn(`Firestore (${Mn}): ${n}`,...t)}}function Cl(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function B(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,Rf(n,r,t)}function Rf(n,e,t){let r=`FIRESTORE (${Mn}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw lt(r),new Error(r)}function oe(n,e,t,r){let i="Unexpected state";typeof t=="string"?i=t:r=t,n||Rf(e,i,r)}function Q(n,e){return n}var C={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},L=class extends xe{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var Tt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var vs=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Qa=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(ye.UNAUTHENTICATED)))}shutdown(){}},Ya=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Ja=class{constructor(e){this.t=e,this.currentUser=ye.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){oe(this.o===void 0,42304);let r=this.i,i=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),s=new Tt;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new Tt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let u=s;e.enqueueRetryable((async()=>{await u.promise,await i(this.currentUser)}))},c=u=>{V("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(V("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new Tt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(V("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(oe(typeof r.accessToken=="string",31837,{l:r}),new vs(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return oe(e===null||typeof e=="string",2055,{h:e}),new ye(e)}},Xa=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=ye.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Za=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new Xa(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(ye.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},_s=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},ec=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Oe(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){oe(this.o===void 0,3512);let r=s=>{s.error!=null&&V("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);let a=s.token!==this.m;return this.m=s.token,V("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable((()=>r(s)))};let i=s=>{V("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((s=>i(s))),setTimeout((()=>{if(!this.appCheck){let s=this.V.getImmediate({optional:!0});s?i(s):V("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new _s(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(oe(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new _s(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Zv(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}function Cf(){return new TextEncoder}var bs=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let i=Zv(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<t&&(r+=e.charAt(i[s]%62))}return r}};function H(n,e){return n<e?-1:n>e?1:0}function tc(n,e){let t=0;for(;t<n.length&&t<e.length;){let r=n.codePointAt(t),i=e.codePointAt(t);if(r!==i){if(r<128&&i<128)return H(r,i);{let s=Cf(),a=e_(s.encode(Lh(n,t)),s.encode(Lh(e,t)));return a!==0?a:H(r,i)}}t+=r>65535?2:1}return H(n.length,e.length)}function Lh(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function e_(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return H(n[t],e[t]);return H(n.length,e.length)}function In(n,e,t){return n.length===e.length&&n.every(((r,i)=>t(r,e[i])))}var Mh="__name__",ws=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&B(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&B(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let i=0;i<r;i++){let s=n.compareSegments(e.get(i),t.get(i));if(s!==0)return s}return H(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),i=n.isNumericId(t);return r&&!i?-1:!r&&i?1:r&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):tc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return ot.fromString(e.substring(4,e.length-2))}},ce=class n extends ws{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new L(C.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},t_=/^[_a-zA-Z][_a-zA-Z0-9]*$/,$e=class n extends ws{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return t_.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Mh}static keyField(){return new n([Mh])}static fromServerFormat(e){let t=[],r="",i=0,s=()=>{if(r.length===0)throw new L(C.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new L(C.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new L(C.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(r+=c,i++):(s(),i++)}if(s(),a)throw new L(C.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var U=class n{constructor(e){this.path=e}static fromPath(e){return new n(ce.fromString(e))}static fromName(e){return new n(ce.fromString(e).popFirst(5))}static empty(){return new n(ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ce(e.slice()))}};function n_(n,e,t){if(!t)throw new L(C.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function r_(n,e,t,r){if(e===!0&&r===!0)throw new L(C.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Fh(n){if(U.isDocumentKey(n))throw new L(C.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Nf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ws(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":B(12329,{type:typeof n})}function ms(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new L(C.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Ws(n);throw new L(C.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function fe(n,e){let t={typeString:n};return e&&(t.value=e),t}function Jr(n,e){if(!Nf(n))throw new L(C.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let i=e[r].typeString,s="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(i&&typeof a!==i){t=`JSON field '${r}' must be a ${i}.`;break}if(s!==void 0&&a!==s.value){t=`Expected '${r}' field to equal '${s.value}'`;break}}if(t)throw new L(C.INVALID_ARGUMENT,t);return!0}var $h=-62135596800,Uh=1e6,pe=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Uh);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new L(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new L(C.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<$h)throw new L(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new L(C.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Uh}_compareTo(e){return this.seconds===e.seconds?H(this.nanoseconds,e.nanoseconds):H(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Jr(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-$h;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};pe._jsonSchemaVersion="firestore/timestamp/1.0",pe._jsonSchema={type:fe("string",pe._jsonSchemaVersion),seconds:fe("number"),nanoseconds:fe("number")};var j=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new pe(0,0))}static max(){return new n(new pe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var Vr=-1,nc=class{constructor(e,t,r,i){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=i}};nc.UNKNOWN_ID=-1;function i_(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,i=j.fromTimestamp(r===1e9?new pe(t+1,0):new pe(t,r));return new Xt(i,U.empty(),e)}function s_(n){return new Xt(n.readTime,n.key,Vr)}var Xt=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(j.min(),U.empty(),Vr)}static max(){return new n(j.max(),U.empty(),Vr)}};function o_(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=U.comparator(n.documentKey,e.documentKey),t!==0?t:H(n.largestBatchId,e.largestBatchId))}var a_="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",rc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function Qs(n){if(n.code!==C.FAILED_PRECONDITION||n.message!==a_)throw n;V("LocalStore","Unexpectedly lost primary lease")}var R=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&B(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(t,s).next(r,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let i=0,s=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++s,a&&s===i&&t()}),(u=>r(u)))})),a=!0,s===i&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((i=>i?n.resolve(i):r()));return t}static forEach(e,t){let r=[];return e.forEach(((i,s)=>{r.push(t.call(this,i,s))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,i)=>{let s=e.length,a=new Array(s),c=0;for(let u=0;u<s;u++){let h=u;t(e[h]).next((m=>{a[h]=m,++c,c===s&&r(a)}),(m=>i(m)))}}))}static doWhile(e,t){return new n(((r,i)=>{let s=()=>{e()===!0?t().next((()=>{s()}),i):r()};s()}))}};function c_(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Fn(n){return n.name==="IndexedDbTransactionError"}var En=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};En.ue=-1;var l_=-1;function Ys(n){return n==null}function Lr(n){return n===0&&1/n==-1/0}function u_(n){return typeof n=="number"&&Number.isInteger(n)&&!Lr(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var Df="";function d_(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Bh(e)),e=h_(n.get(t),e);return Bh(e)}function h_(n,e){let t=e,r=n.length;for(let i=0;i<r;i++){let s=n.charAt(i);switch(s){case"\0":t+="";break;case Df:t+="";break;default:t+=s}}return t}function Bh(n){return n+Df+""}var f_="remoteDocuments",xf="owner";var Of="mutationQueues";var Vf="mutations";var Lf="documentMutations",p_="remoteDocumentsV14";var Mf="remoteDocumentGlobal";var Ff="targets";var $f="targetDocuments";var Uf="targetGlobal",Bf="collectionParents";var jf="clientMetadata";var qf="bundles";var zf="namedQueries";var m_="indexConfiguration";var g_="indexState";var y_="indexEntries";var Gf="documentOverlays";var v_="globals";var __=[Of,Vf,Lf,f_,Ff,xf,Uf,$f,jf,Mf,Bf,qf,zf],mE=[...__,Gf],b_=[Of,Vf,Lf,p_,Ff,xf,Uf,$f,jf,Mf,Bf,qf,zf,Gf],w_=b_,I_=[...w_,m_,g_,y_];var gE=[...I_,v_];function jh(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function $n(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Hf(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var le=class n{constructor(e,t){this.comparator=e,this.root=t||Ye.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ye.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ye.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let i=this.comparator(e,r.key);if(i===0)return t+r.left.size;i<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new gn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new gn(this.root,e,this.comparator,!1)}getReverseIterator(){return new gn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new gn(this.root,e,this.comparator,!0)}},gn=class{constructor(e,t,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=t?r(e.key,t):1,t&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},Ye=class n{constructor(e,t,r,i,s){this.key=e,this.value=t,this.color=r??n.RED,this.left=i??n.EMPTY,this.right=s??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,i,s){return new n(e??this.key,t??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let i=this,s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,t,r),null):s===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw B(43730,{key:this.key,value:this.value});if(this.right.isRed())throw B(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw B(27949);return e+(this.isRed()?0:1)}};Ye.EMPTY=null,Ye.RED=!0,Ye.BLACK=!1;Ye.EMPTY=new class{constructor(){this.size=0}get key(){throw B(57766)}get value(){throw B(16141)}get color(){throw B(16727)}get left(){throw B(29726)}get right(){throw B(36894)}copy(e,t,r,i,s){return this}insert(e,t,r){return new Ye(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var ve=class n{constructor(e){this.comparator=e,this.data=new le(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Is(this.data.getIterator())}getIteratorFrom(e){return new Is(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Is=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var Ht=class n{constructor(e){this.fields=e,e.sort($e.comparator)}static empty(){return new n([])}unionWith(e){let t=new ve($e.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return In(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};var Es=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var ke=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new Es("Invalid base64 string: "+s):s}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let s="";for(let a=0;a<i.length;++a)s+=String.fromCharCode(i[a]);return s})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let i=0;i<t.length;i++)r[i]=t.charCodeAt(i);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return H(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};ke.EMPTY_BYTE_STRING=new ke("");var E_=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function ut(n){if(oe(!!n,39018),typeof n=="string"){let e=0,t=E_.exec(n);if(oe(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:se(n.seconds),nanos:se(n.nanos)}}function se(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function dt(n){return typeof n=="string"?ke.fromBase64String(n):ke.fromUint8Array(n)}var Kf="server_timestamp",Wf="__type__",Qf="__previous_value__",Yf="__local_write_time__";function Nl(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Wf])===null||t===void 0?void 0:t.stringValue)===Kf}function Js(n){let e=n.mapValue.fields[Qf];return Nl(e)?Js(e):e}function Mr(n){let e=ut(n.mapValue.fields[Yf].timestampValue);return new pe(e.seconds,e.nanos)}var ic=class{constructor(e,t,r,i,s,a,c,u,h,m){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=h,this.isUsingEmulator=m}},Ts="(default)",As=class n{constructor(e,t){this.projectId=e,this.database=t||Ts}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Ts}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var Dl="__type__",Jf="__max__",hs={mapValue:{fields:{__type__:{stringValue:Jf}}}},xl="__vector__",Tn="value";function Rt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Nl(n)?4:Zf(n)?9007199254740991:Xf(n)?10:11:B(28295,{value:n})}function Xe(n,e){if(n===e)return!0;let t=Rt(n);if(t!==Rt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Mr(n).isEqual(Mr(e));case 3:return(function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;let a=ut(i.timestampValue),c=ut(s.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,s){return dt(i.bytesValue).isEqual(dt(s.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,s){return se(i.geoPointValue.latitude)===se(s.geoPointValue.latitude)&&se(i.geoPointValue.longitude)===se(s.geoPointValue.longitude)})(n,e);case 2:return(function(i,s){if("integerValue"in i&&"integerValue"in s)return se(i.integerValue)===se(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){let a=se(i.doubleValue),c=se(s.doubleValue);return a===c?Lr(a)===Lr(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return In(n.arrayValue.values||[],e.arrayValue.values||[],Xe);case 10:case 11:return(function(i,s){let a=i.mapValue.fields||{},c=s.mapValue.fields||{};if(jh(a)!==jh(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!Xe(a[u],c[u])))return!1;return!0})(n,e);default:return B(52216,{left:n})}}function Fr(n,e){return(n.values||[]).find((t=>Xe(t,e)))!==void 0}function An(n,e){if(n===e)return 0;let t=Rt(n),r=Rt(e);if(t!==r)return H(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return H(n.booleanValue,e.booleanValue);case 2:return(function(s,a){let c=se(s.integerValue||s.doubleValue),u=se(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return qh(n.timestampValue,e.timestampValue);case 4:return qh(Mr(n),Mr(e));case 5:return tc(n.stringValue,e.stringValue);case 6:return(function(s,a){let c=dt(s),u=dt(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(s,a){let c=s.split("/"),u=a.split("/");for(let h=0;h<c.length&&h<u.length;h++){let m=H(c[h],u[h]);if(m!==0)return m}return H(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(s,a){let c=H(se(s.latitude),se(a.latitude));return c!==0?c:H(se(s.longitude),se(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return zh(n.arrayValue,e.arrayValue);case 10:return(function(s,a){var c,u,h,m;let g=s.fields||{},b=a.fields||{},P=(c=g[Tn])===null||c===void 0?void 0:c.arrayValue,x=(u=b[Tn])===null||u===void 0?void 0:u.arrayValue,F=H(((h=P?.values)===null||h===void 0?void 0:h.length)||0,((m=x?.values)===null||m===void 0?void 0:m.length)||0);return F!==0?F:zh(P,x)})(n.mapValue,e.mapValue);case 11:return(function(s,a){if(s===hs.mapValue&&a===hs.mapValue)return 0;if(s===hs.mapValue)return 1;if(a===hs.mapValue)return-1;let c=s.fields||{},u=Object.keys(c),h=a.fields||{},m=Object.keys(h);u.sort(),m.sort();for(let g=0;g<u.length&&g<m.length;++g){let b=tc(u[g],m[g]);if(b!==0)return b;let P=An(c[u[g]],h[m[g]]);if(P!==0)return P}return H(u.length,m.length)})(n.mapValue,e.mapValue);default:throw B(23264,{le:t})}}function qh(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return H(n,e);let t=ut(n),r=ut(e),i=H(t.seconds,r.seconds);return i!==0?i:H(t.nanos,r.nanos)}function zh(n,e){let t=n.values||[],r=e.values||[];for(let i=0;i<t.length&&i<r.length;++i){let s=An(t[i],r[i]);if(s)return s}return H(t.length,r.length)}function Sn(n){return sc(n)}function sc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=ut(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return dt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return U.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",i=!0;for(let s of t.values||[])i?i=!1:r+=",",r+=sc(s);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),i="{",s=!0;for(let a of r)s?s=!1:i+=",",i+=`${a}:${sc(t.fields[a])}`;return i+"}"})(n.mapValue):B(61005,{value:n})}function gs(n){switch(Rt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Js(n);return e?16+gs(e):16;case 5:return 2*n.stringValue.length;case 6:return dt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((i,s)=>i+gs(s)),0)})(n.arrayValue);case 10:case 11:return(function(r){let i=0;return $n(r.fields,((s,a)=>{i+=s.length+gs(a)})),i})(n.mapValue);default:throw B(13486,{value:n})}}function Gh(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function oc(n){return!!n&&"integerValue"in n}function Ol(n){return!!n&&"arrayValue"in n}function Hh(n){return!!n&&"nullValue"in n}function Kh(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function za(n){return!!n&&"mapValue"in n}function Xf(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Dl])===null||t===void 0?void 0:t.stringValue)===xl}function Cr(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return $n(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=Cr(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Cr(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Zf(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Jf}var vE={mapValue:{fields:{[Dl]:{stringValue:xl},[Tn]:{arrayValue:{}}}}};var ct=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!za(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Cr(t)}setAll(e){let t=$e.emptyPath(),r={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,i),r={},i=[],t=c.popLast()}a?r[c.lastSegment()]=Cr(a):i.push(c.lastSegment())}));let s=this.getFieldsMap(t);this.applyChanges(s,r,i)}delete(e){let t=this.field(e.popLast());za(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Xe(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=t.mapValue.fields[e.get(r)];za(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,r){$n(t,((i,s)=>e[i]=s));for(let i of r)delete e[i]}clone(){return new n(Cr(this.value))}};var qe=class n{constructor(e,t,r,i,s,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=i,this.createTime=s,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,j.min(),j.min(),j.min(),ct.empty(),0)}static newFoundDocument(e,t,r,i){return new n(e,1,t,j.min(),r,i,0)}static newNoDocument(e,t){return new n(e,2,t,j.min(),j.min(),ct.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,j.min(),j.min(),ct.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(j.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=ct.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=ct.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=j.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Pn=class{constructor(e,t){this.position=e,this.inclusive=t}};function Wh(n,e,t){let r=0;for(let i=0;i<n.position.length;i++){let s=e[i],a=n.position[i];if(s.field.isKeyField()?r=U.comparator(U.fromName(a.referenceValue),t.key):r=An(a,t.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Qh(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Xe(n.position[t],e.position[t]))return!1;return!0}var kn=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function T_(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var Ss=class{},he=class n extends Ss{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new cc(e,t,r):t==="array-contains"?new dc(e,r):t==="in"?new hc(e,r):t==="not-in"?new fc(e,r):t==="array-contains-any"?new pc(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new lc(e,r):new uc(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(An(t,this.value)):t!==null&&Rt(this.value)===Rt(t)&&this.matchesComparison(An(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return B(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},ze=class n extends Ss{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return ep(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function ep(n){return n.op==="and"}function tp(n){return A_(n)&&ep(n)}function A_(n){for(let e of n.filters)if(e instanceof ze)return!1;return!0}function ac(n){if(n instanceof he)return n.field.canonicalString()+n.op.toString()+Sn(n.value);if(tp(n))return n.filters.map((e=>ac(e))).join(",");{let e=n.filters.map((t=>ac(t))).join(",");return`${n.op}(${e})`}}function np(n,e){return n instanceof he?(function(r,i){return i instanceof he&&r.op===i.op&&r.field.isEqual(i.field)&&Xe(r.value,i.value)})(n,e):n instanceof ze?(function(r,i){return i instanceof ze&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce(((s,a,c)=>s&&np(a,i.filters[c])),!0):!1})(n,e):void B(19439)}function rp(n){return n instanceof he?(function(t){return`${t.field.canonicalString()} ${t.op} ${Sn(t.value)}`})(n):n instanceof ze?(function(t){return t.op.toString()+" {"+t.getFilters().map(rp).join(" ,")+"}"})(n):"Filter"}var cc=class extends he{constructor(e,t,r){super(e,t,r),this.key=U.fromName(r.referenceValue)}matches(e){let t=U.comparator(e.key,this.key);return this.matchesComparison(t)}},lc=class extends he{constructor(e,t){super(e,"in",t),this.keys=ip("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},uc=class extends he{constructor(e,t){super(e,"not-in",t),this.keys=ip("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function ip(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>U.fromName(r.referenceValue)))}var dc=class extends he{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Ol(t)&&Fr(t.arrayValue,this.value)}},hc=class extends he{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Fr(this.value.arrayValue,t)}},fc=class extends he{constructor(e,t){super(e,"not-in",t)}matches(e){if(Fr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Fr(this.value.arrayValue,t)}},pc=class extends he{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Ol(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>Fr(this.value.arrayValue,r)))}};var mc=class{constructor(e,t=null,r=[],i=[],s=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=a,this.endAt=c,this.Pe=null}};function Yh(n,e=null,t=[],r=[],i=null,s=null,a=null){return new mc(n,e,t,r,i,s,a)}function Vl(n){let e=Q(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>ac(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(s){return s.field.canonicalString()+s.dir})(r))).join(","),Ys(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Sn(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Sn(r))).join(",")),e.Pe=t}return e.Pe}function Ll(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!T_(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!np(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Qh(n.startAt,e.startAt)&&Qh(n.endAt,e.endAt)}function gc(n){return U.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var Zt=class{constructor(e,t=null,r=[],i=[],s=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=a,this.startAt=c,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function S_(n,e,t,r,i,s,a,c){return new Zt(n,e,t,r,i,s,a,c)}function Ml(n){return new Zt(n)}function Jh(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function sp(n){return n.collectionGroup!==null}function Nr(n){let e=Q(n);if(e.Te===null){e.Te=[];let t=new Set;for(let s of e.explicitOrderBy)e.Te.push(s),t.add(s.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new ve($e.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((h=>{h.isInequality()&&(c=c.add(h.field))}))})),c})(e).forEach((s=>{t.has(s.canonicalString())||s.isKeyField()||e.Te.push(new kn(s,r))})),t.has($e.keyField().canonicalString())||e.Te.push(new kn($e.keyField(),r))}return e.Te}function Je(n){let e=Q(n);return e.Ie||(e.Ie=P_(e,Nr(n))),e.Ie}function P_(n,e){if(n.limitType==="F")return Yh(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let s=i.dir==="desc"?"asc":"desc";return new kn(i.field,s)}));let t=n.endAt?new Pn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Pn(n.startAt.position,n.startAt.inclusive):null;return Yh(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function yc(n,e){let t=n.filters.concat([e]);return new Zt(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function vc(n,e,t){return new Zt(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Xs(n,e){return Ll(Je(n),Je(e))&&n.limitType===e.limitType}function op(n){return`${Vl(Je(n))}|lt:${n.limitType}`}function fn(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((i=>rp(i))).join(", ")}]`),Ys(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((i=>Sn(i))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((i=>Sn(i))).join(",")),`Target(${r})`})(Je(n))}; limitType=${n.limitType})`}function Zs(n,e){return e.isFoundDocument()&&(function(r,i){let s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):U.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)})(n,e)&&(function(r,i){for(let s of Nr(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0})(n,e)&&(function(r,i){for(let s of r.filters)if(!s.matches(i))return!1;return!0})(n,e)&&(function(r,i){return!(r.startAt&&!(function(a,c,u){let h=Wh(a,c,u);return a.inclusive?h<=0:h<0})(r.startAt,Nr(r),i)||r.endAt&&!(function(a,c,u){let h=Wh(a,c,u);return a.inclusive?h>=0:h>0})(r.endAt,Nr(r),i))})(n,e)}function k_(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function ap(n){return(e,t)=>{let r=!1;for(let i of Nr(n)){let s=R_(i,e,t);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function R_(n,e,t){let r=n.field.isKeyField()?U.comparator(e.key,t.key):(function(s,a,c){let u=a.data.field(s),h=c.data.field(s);return u!==null&&h!==null?An(u,h):B(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return B(19790,{direction:n.dir})}}var ht=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[t]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){$n(this.inner,((t,r)=>{for(let[i,s]of r)e(i,s)}))}isEmpty(){return Hf(this.inner)}size(){return this.innerSize}};var C_=new le(U.comparator);function Ct(){return C_}var cp=new le(U.comparator);function Rr(...n){let e=cp;for(let t of n)e=e.insert(t.key,t);return e}function N_(n){let e=cp;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function Kt(){return Dr()}function lp(){return Dr()}function Dr(){return new ht((n=>n.toString()),((n,e)=>n.isEqual(e)))}var _E=new le(U.comparator),D_=new ve(U.comparator);function J(...n){let e=D_;for(let t of n)e=e.add(t);return e}var x_=new ve(H);function O_(){return x_}function Fl(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Lr(e)?"-0":e}}function up(n){return{integerValue:""+n}}function V_(n,e){return u_(e)?up(e):Fl(n,e)}var Rn=class{constructor(){this._=void 0}};function L_(n,e,t){return n instanceof $r?(function(i,s){let a={fields:{[Wf]:{stringValue:Kf},[Yf]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&Nl(s)&&(s=Js(s)),s&&(a.fields[Qf]=s),{mapValue:a}})(t,e):n instanceof Cn?dp(n,e):n instanceof Nn?hp(n,e):(function(i,s){let a=F_(i,s),c=Xh(a)+Xh(i.Ee);return oc(a)&&oc(i.Ee)?up(c):Fl(i.serializer,c)})(n,e)}function M_(n,e,t){return n instanceof Cn?dp(n,e):n instanceof Nn?hp(n,e):t}function F_(n,e){return n instanceof Ur?(function(r){return oc(r)||(function(s){return!!s&&"doubleValue"in s})(r)})(e)?e:{integerValue:0}:null}var $r=class extends Rn{},Cn=class extends Rn{constructor(e){super(),this.elements=e}};function dp(n,e){let t=fp(e);for(let r of n.elements)t.some((i=>Xe(i,r)))||t.push(r);return{arrayValue:{values:t}}}var Nn=class extends Rn{constructor(e){super(),this.elements=e}};function hp(n,e){let t=fp(e);for(let r of n.elements)t=t.filter((i=>!Xe(i,r)));return{arrayValue:{values:t}}}var Ur=class extends Rn{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function Xh(n){return se(n.integerValue||n.doubleValue)}function fp(n){return Ol(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function $_(n,e){return n.field.isEqual(e.field)&&(function(r,i){return r instanceof Cn&&i instanceof Cn||r instanceof Nn&&i instanceof Nn?In(r.elements,i.elements,Xe):r instanceof Ur&&i instanceof Ur?Xe(r.Ee,i.Ee):r instanceof $r&&i instanceof $r})(n.transform,e.transform)}var xr=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function ys(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Br=class{};function pp(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new _c(n.key,xr.none()):new jr(n.key,n.data,xr.none());{let t=n.data,r=ct.empty(),i=new ve($e.comparator);for(let s of e.fields)if(!i.has(s)){let a=t.field(s);a===null&&s.length>1&&(s=s.popLast(),a=t.field(s)),a===null?r.delete(s):r.set(s,a),i=i.add(s)}return new Dn(n.key,r,new Ht(i.toArray()),xr.none())}}function U_(n,e,t){n instanceof jr?(function(i,s,a){let c=i.value.clone(),u=ef(i.fieldTransforms,s,a.transformResults);c.setAll(u),s.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof Dn?(function(i,s,a){if(!ys(i.precondition,s))return void s.convertToUnknownDocument(a.version);let c=ef(i.fieldTransforms,s,a.transformResults),u=s.data;u.setAll(mp(i)),u.setAll(c),s.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(i,s,a){s.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function Or(n,e,t,r){return n instanceof jr?(function(s,a,c,u){if(!ys(s.precondition,a))return c;let h=s.value.clone(),m=tf(s.fieldTransforms,u,a);return h.setAll(m),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),null})(n,e,t,r):n instanceof Dn?(function(s,a,c,u){if(!ys(s.precondition,a))return c;let h=tf(s.fieldTransforms,u,a),m=a.data;return m.setAll(mp(s)),m.setAll(h),a.convertToFoundDocument(a.version,m).setHasLocalMutations(),c===null?null:c.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map((g=>g.field)))})(n,e,t,r):(function(s,a,c){return ys(s.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function Zh(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&In(r,i,((s,a)=>$_(s,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var jr=class extends Br{constructor(e,t,r,i=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},Dn=class extends Br{constructor(e,t,r,i,s=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}};function mp(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function ef(n,e,t){let r=new Map;oe(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){let s=n[i],a=s.transform,c=e.data.field(s.field);r.set(s.field,M_(a,c,t[i]))}return r}function tf(n,e,t){let r=new Map;for(let i of n){let s=i.transform,a=t.data.field(i.field);r.set(i.field,L_(s,a,e))}return r}var _c=class extends Br{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}};var bc=class{constructor(e,t,r,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let s=this.mutations[i];s.key.isEqual(e.key)&&U_(s,e,r[i])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=Or(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=Or(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=lp();return this.mutations.forEach((i=>{let s=e.get(i.key),a=s.overlayedDocument,c=this.applyToLocalView(a,s.mutatedFields);c=t.has(i.key)?null:c;let u=pp(a,c);u!==null&&r.set(i.key,u),a.isValidDocument()||a.convertToNoDocument(j.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),J())}isEqual(e){return this.batchId===e.batchId&&In(this.mutations,e.mutations,((t,r)=>Zh(t,r)))&&In(this.baseMutations,e.baseMutations,((t,r)=>Zh(t,r)))}};var wc=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Ic=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var ue,W;function gp(n){if(n===void 0)return lt("GRPC error has no .code"),C.UNKNOWN;switch(n){case ue.OK:return C.OK;case ue.CANCELLED:return C.CANCELLED;case ue.UNKNOWN:return C.UNKNOWN;case ue.DEADLINE_EXCEEDED:return C.DEADLINE_EXCEEDED;case ue.RESOURCE_EXHAUSTED:return C.RESOURCE_EXHAUSTED;case ue.INTERNAL:return C.INTERNAL;case ue.UNAVAILABLE:return C.UNAVAILABLE;case ue.UNAUTHENTICATED:return C.UNAUTHENTICATED;case ue.INVALID_ARGUMENT:return C.INVALID_ARGUMENT;case ue.NOT_FOUND:return C.NOT_FOUND;case ue.ALREADY_EXISTS:return C.ALREADY_EXISTS;case ue.PERMISSION_DENIED:return C.PERMISSION_DENIED;case ue.FAILED_PRECONDITION:return C.FAILED_PRECONDITION;case ue.ABORTED:return C.ABORTED;case ue.OUT_OF_RANGE:return C.OUT_OF_RANGE;case ue.UNIMPLEMENTED:return C.UNIMPLEMENTED;case ue.DATA_LOSS:return C.DATA_LOSS;default:return B(39323,{code:n})}}(W=ue||(ue={}))[W.OK=0]="OK",W[W.CANCELLED=1]="CANCELLED",W[W.UNKNOWN=2]="UNKNOWN",W[W.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",W[W.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",W[W.NOT_FOUND=5]="NOT_FOUND",W[W.ALREADY_EXISTS=6]="ALREADY_EXISTS",W[W.PERMISSION_DENIED=7]="PERMISSION_DENIED",W[W.UNAUTHENTICATED=16]="UNAUTHENTICATED",W[W.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",W[W.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",W[W.ABORTED=10]="ABORTED",W[W.OUT_OF_RANGE=11]="OUT_OF_RANGE",W[W.UNIMPLEMENTED=12]="UNIMPLEMENTED",W[W.INTERNAL=13]="INTERNAL",W[W.UNAVAILABLE=14]="UNAVAILABLE",W[W.DATA_LOSS=15]="DATA_LOSS";var nf=null;var B_=new ot([4294967295,4294967295],0);function rf(n){let e=Cf().encode(n),t=new Fa;return t.update(e),new Uint8Array(t.digest())}function sf(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new ot([t,r],0),new ot([i,s],0)]}var Ec=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Wt(`Invalid padding: ${t}`);if(r<0)throw new Wt(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Wt(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Wt(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=ot.fromNumber(this.fe)}pe(e,t,r){let i=e.add(t.multiply(ot.fromNumber(r)));return i.compare(B_)===1&&(i=new ot([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=rf(e),[r,i]=sf(t);for(let s=0;s<this.hashCount;s++){let a=this.pe(r,i,s);if(!this.ye(a))return!1}return!0}static create(e,t,r){let i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),a=new n(s,i,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;let t=rf(e),[r,i]=sf(t);for(let s=0;s<this.hashCount;s++){let a=this.pe(r,i,s);this.we(a)}}we(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},Wt=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Ps=class n{constructor(e,t,r,i,s){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let i=new Map;return i.set(e,qr.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(j.min(),i,new le(H),Ct(),J())}},qr=class n{constructor(e,t,r,i,s){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,J(),J(),J())}};var yn=class{constructor(e,t,r,i){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=i}},ks=class{constructor(e,t){this.targetId=e,this.De=t}},Rs=class{constructor(e,t,r=ke.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=i}},Cs=class{constructor(){this.ve=0,this.Ce=of(),this.Fe=ke.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=J(),t=J(),r=J();return this.Ce.forEach(((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:r=r.add(i);break;default:B(38017,{changeType:s})}})),new qr(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=of()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,oe(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},Tc=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=Ct(),this.je=fs(),this.Je=fs(),this.He=new le(H)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:B(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,i)=>{this.nt(i)&&t(i)}))}it(e){let t=e.targetId,r=e.De.count,i=this.st(t);if(i){let s=i.target;if(gc(s))if(r===0){let a=new U(s.path);this.Xe(t,a,qe.newNoDocument(a,j.min()))}else oe(r===1,20013,{expectedCount:r});else{let a=this.ot(t);if(a!==r){let c=this._t(e),u=c?this.ut(c,e,a):1;if(u!==0){this.rt(t);let h=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,h)}nf?.ct((function(m,g,b,P,x){var F,O,Y,z,K,te;let Re={localCacheCount:m,existenceFilterCount:g.count,databaseId:b.database,projectId:b.projectId},ee=g.unchangedNames;return ee&&(Re.bloomFilter={applied:x===0,hashCount:(F=ee?.hashCount)!==null&&F!==void 0?F:0,bitmapLength:(z=(Y=(O=ee?.bits)===null||O===void 0?void 0:O.bitmap)===null||Y===void 0?void 0:Y.length)!==null&&z!==void 0?z:0,padding:(te=(K=ee?.bits)===null||K===void 0?void 0:K.padding)!==null&&te!==void 0?te:0,mightContain:I=>{var y;return(y=P?.mightContain(I))!==null&&y!==void 0&&y}}),Re})(a,e.De,this.We.lt(),c,u))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=t,a,c;try{a=dt(r).toUint8Array()}catch(u){if(u instanceof Es)return kt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Ec(a,i,s)}catch(u){return kt(u instanceof Wt?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.fe===0?null:c}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){let r=this.We.getRemoteKeysForTarget(t),i=0;return r.forEach((s=>{let a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${s.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,s,null),i++)})),i}Pt(e){let t=new Map;this.Ge.forEach(((s,a)=>{let c=this.st(a);if(c){if(s.current&&gc(c.target)){let u=new U(c.target.path);this.Tt(u).has(a)||this.It(a,u)||this.Xe(a,u,qe.newNoDocument(u,e))}s.Ne&&(t.set(a,s.Le()),s.ke())}}));let r=J();this.Je.forEach(((s,a)=>{let c=!0;a.forEachWhile((u=>{let h=this.st(u);return!h||h.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(s))})),this.ze.forEach(((s,a)=>a.setReadTime(e)));let i=new Ps(e,t,this.He,this.ze,r);return this.ze=Ct(),this.je=fs(),this.Je=fs(),this.He=new le(H),i}Ze(e,t){if(!this.nt(e))return;let r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Cs,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new ve(H),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new ve(H),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||V("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Cs),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function fs(){return new le(U.comparator)}function of(){return new le(U.comparator)}var j_={asc:"ASCENDING",desc:"DESCENDING"},q_={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},z_={and:"AND",or:"OR"},Ac=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Sc(n,e){return n.useProto3Json||Ys(e)?e:{value:e}}function Pc(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function yp(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function vn(n){return oe(!!n,49232),j.fromTimestamp((function(t){let r=ut(t);return new pe(r.seconds,r.nanos)})(n))}function vp(n,e){return kc(n,e).canonicalString()}function kc(n,e){let t=(function(i){return new ce(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function _p(n){let e=ce.fromString(n);return oe(Tp(e),10190,{key:e.toString()}),e}function Ga(n,e){let t=_p(e);if(t.get(1)!==n.databaseId.projectId)throw new L(C.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new L(C.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new U(wp(t))}function bp(n,e){return vp(n.databaseId,e)}function G_(n){let e=_p(n);return e.length===4?ce.emptyPath():wp(e)}function af(n){return new ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function wp(n){return oe(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function H_(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(h){return h==="NO_CHANGE"?0:h==="ADD"?1:h==="REMOVE"?2:h==="CURRENT"?3:h==="RESET"?4:B(39313,{state:h})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=(function(h,m){return h.useProto3Json?(oe(m===void 0||typeof m=="string",58123),ke.fromBase64String(m||"")):(oe(m===void 0||m instanceof Buffer||m instanceof Uint8Array,16193),ke.fromUint8Array(m||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(h){let m=h.code===void 0?C.UNKNOWN:gp(h.code);return new L(m,h.message||"")})(a);t=new Rs(r,i,s,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let i=Ga(n,r.document.name),s=vn(r.document.updateTime),a=r.document.createTime?vn(r.document.createTime):j.min(),c=new ct({mapValue:{fields:r.document.fields}}),u=qe.newFoundDocument(i,s,a,c),h=r.targetIds||[],m=r.removedTargetIds||[];t=new yn(h,m,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let i=Ga(n,r.document),s=r.readTime?vn(r.readTime):j.min(),a=qe.newNoDocument(i,s),c=r.removedTargetIds||[];t=new yn([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let i=Ga(n,r.document),s=r.removedTargetIds||[];t=new yn([],s,i,null)}else{if(!("filter"in e))return B(11601,{At:e});{e.filter;let r=e.filter;r.targetId;let{count:i=0,unchangedNames:s}=r,a=new Ic(i,s),c=r.targetId;t=new ks(c,a)}}return t}function K_(n,e){return{documents:[bp(n,e.path)]}}function W_(n,e){let t={structuredQuery:{}},r=e.path,i;e.collectionGroup!==null?(i=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=bp(n,i);let s=(function(h){if(h.length!==0)return Ep(ze.create(h,"and"))})(e.filters);s&&(t.structuredQuery.where=s);let a=(function(h){if(h.length!==0)return h.map((m=>(function(b){return{field:pn(b.field),direction:J_(b.dir)}})(m)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=Sc(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(h){return{before:h.inclusive,values:h.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(h){return{before:!h.inclusive,values:h.position}})(e.endAt)),{Vt:t,parent:i}}function Q_(n){let e=G_(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,i=null;if(r>0){oe(r===1,65062);let m=t.from[0];m.allDescendants?i=m.collectionId:e=e.child(m.collectionId)}let s=[];t.where&&(s=(function(g){let b=Ip(g);return b instanceof ze&&tp(b)?b.getFilters():[b]})(t.where));let a=[];t.orderBy&&(a=(function(g){return g.map((b=>(function(x){return new kn(mn(x.field),(function(O){switch(O){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(x.direction))})(b)))})(t.orderBy));let c=null;t.limit&&(c=(function(g){let b;return b=typeof g=="object"?g.value:g,Ys(b)?null:b})(t.limit));let u=null;t.startAt&&(u=(function(g){let b=!!g.before,P=g.values||[];return new Pn(P,b)})(t.startAt));let h=null;return t.endAt&&(h=(function(g){let b=!g.before,P=g.values||[];return new Pn(P,b)})(t.endAt)),S_(e,i,a,s,c,"F",u,h)}function Y_(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return B(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Ip(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=mn(t.unaryFilter.field);return he.create(r,"==",{doubleValue:NaN});case"IS_NULL":let i=mn(t.unaryFilter.field);return he.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let s=mn(t.unaryFilter.field);return he.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=mn(t.unaryFilter.field);return he.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return B(61313);default:return B(60726)}})(n):n.fieldFilter!==void 0?(function(t){return he.create(mn(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return B(58110);default:return B(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return ze.create(t.compositeFilter.filters.map((r=>Ip(r))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return B(1026)}})(t.compositeFilter.op))})(n):B(30097,{filter:n})}function J_(n){return j_[n]}function X_(n){return q_[n]}function Z_(n){return z_[n]}function pn(n){return{fieldPath:n.canonicalString()}}function mn(n){return $e.fromServerFormat(n.fieldPath)}function Ep(n){return n instanceof he?(function(t){if(t.op==="=="){if(Kh(t.value))return{unaryFilter:{field:pn(t.field),op:"IS_NAN"}};if(Hh(t.value))return{unaryFilter:{field:pn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Kh(t.value))return{unaryFilter:{field:pn(t.field),op:"IS_NOT_NAN"}};if(Hh(t.value))return{unaryFilter:{field:pn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:pn(t.field),op:X_(t.op),value:t.value}}})(n):n instanceof ze?(function(t){let r=t.getFilters().map((i=>Ep(i)));return r.length===1?r[0]:{compositeFilter:{op:Z_(t.op),filters:r}}})(n):B(54877,{filter:n})}function Tp(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var zr=class n{constructor(e,t,r,i,s=j.min(),a=j.min(),c=ke.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var Rc=class{constructor(e){this.gt=e}};function eb(n){let e=Q_({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?vc(e,e.limit,"L"):e}var Ns=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(se(e.integerValue));else if("doubleValue"in e){let r=se(e.doubleValue);isNaN(r)?this.Ct(t,13):(this.Ct(t,15),Lr(r)?t.Ft(0):t.Ft(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ct(t,20),typeof r=="string"&&(r=ut(r)),t.Mt(`${r.seconds||""}`),t.Ft(r.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(dt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ct(t,45),t.Ft(r.latitude||0),t.Ft(r.longitude||0)}else"mapValue"in e?Zf(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):Xf(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):B(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let r=e.fields||{};this.Ct(t,55);for(let i of Object.keys(r))this.xt(i,t),this.Dt(r[i],t)}Lt(e,t){var r,i;let s=e.fields||{};this.Ct(t,53);let a=Tn,c=((i=(r=s[a].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(se(c)),this.xt(a,t),this.Dt(s[a],t)}qt(e,t){let r=e.values||[];this.Ct(t,50);for(let i of r)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),U.fromName(e).path.forEach((r=>{this.Ct(t,60),this.$t(r,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};Ns.Ut=new Ns;var Cc=class{constructor(){this.Dn=new Nc}addToCollectionParentIndex(e,t){return this.Dn.add(t),R.resolve()}getCollectionParents(e,t){return R.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return R.resolve()}deleteFieldIndex(e,t){return R.resolve()}deleteAllFieldIndexes(e){return R.resolve()}createTargetIndexes(e,t){return R.resolve()}getDocumentsMatchingTarget(e,t){return R.resolve(null)}getIndexType(e,t){return R.resolve(0)}getFieldIndexes(e,t){return R.resolve([])}getNextCollectionGroupToUpdate(e){return R.resolve(null)}getMinOffset(e,t){return R.resolve(Xt.min())}getMinOffsetFromCollectionGroup(e,t){return R.resolve(Xt.min())}updateCollectionGroup(e,t,r){return R.resolve()}updateIndexEntries(e,t){return R.resolve()}},Nc=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t]||new ve(ce.comparator),s=!i.has(r);return this.index[t]=i.add(r),s}has(e){let t=e.lastSegment(),r=e.popLast(),i=this.index[t];return i&&i.has(r)}getEntries(e){return(this.index[e]||new ve(ce.comparator)).toArray()}};var bE=new Uint8Array(0);var cf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Ap=41943040,Fe=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};Fe.DEFAULT_COLLECTION_PERCENTILE=10,Fe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Fe.DEFAULT=new Fe(Ap,Fe.DEFAULT_COLLECTION_PERCENTILE,Fe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Fe.DISABLED=new Fe(-1,0,0);var Gr=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var lf="LruGarbageCollector",tb=1048576;function uf([n,e],[t,r]){let i=H(n,t);return i===0?H(e,r):i}var Dc=class{constructor(e){this.Tr=e,this.buffer=new ve(uf),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();uf(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},xc=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){V(lf,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Fn(t)?V(lf,"Ignoring IndexedDB error during garbage collection: ",t):await Qs(t)}await this.Rr(3e5)}))}},Oc=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return R.resolve(En.ue);let r=new Dc(t);return this.Vr.forEachTarget(e,(i=>r.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>r.Er(i))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(V("LruGarbageCollector","Garbage collection skipped; disabled"),R.resolve(cf)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(V("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),cf):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,i,s,a,c,u,h,m=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(V("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),i=this.params.maximumSequenceNumbersToCollect):i=g,a=Date.now(),this.nthSequenceNumber(e,i)))).next((g=>(r=g,c=Date.now(),this.removeTargets(e,r,t)))).next((g=>(s=g,u=Date.now(),this.removeOrphanedDocuments(e,r)))).next((g=>(h=Date.now(),hn()<=G.DEBUG&&V("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-m}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${s} targets in `+(u-c)+`ms
	Removed ${g} documents in `+(h-u)+`ms
Total Duration: ${h-m}ms`),R.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:s,documentsRemoved:g}))))}};function nb(n,e){return new Oc(n,e)}var Vc=class{constructor(){this.changes=new ht((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,qe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?R.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var Lc=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Mc=class{constructor(e,t,r,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(r=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(r!==null&&Or(r.mutation,i,Ht.empty(),pe.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,J()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=J()){let i=Kt();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,r).next((s=>{let a=Rr();return s.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=Kt();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,J())))}populateOverlays(e,t,r){let i=[];return r.forEach((s=>{t.has(s)||i.push(s)})),this.documentOverlayCache.getOverlays(e,i).next((s=>{s.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,i){let s=Ct(),a=Dr(),c=(function(){return Dr()})();return t.forEach(((u,h)=>{let m=r.get(h.key);i.has(h.key)&&(m===void 0||m.mutation instanceof Dn)?s=s.insert(h.key,h):m!==void 0?(a.set(h.key,m.mutation.getFieldMask()),Or(m.mutation,h,m.mutation.getFieldMask(),pe.now())):a.set(h.key,Ht.empty())})),this.recalculateAndSaveOverlays(e,s).next((u=>(u.forEach(((h,m)=>a.set(h,m))),t.forEach(((h,m)=>{var g;return c.set(h,new Lc(m,(g=a.get(h))!==null&&g!==void 0?g:null))})),c)))}recalculateAndSaveOverlays(e,t){let r=Dr(),i=new le(((a,c)=>a-c)),s=J();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let h=t.get(u);if(h===null)return;let m=r.get(u)||Ht.empty();m=c.applyToLocalView(h,m),r.set(u,m);let g=(i.get(c.batchId)||J()).add(u);i=i.insert(c.batchId,g)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),h=u.key,m=u.value,g=lp();m.forEach((b=>{if(!s.has(b)){let P=pp(t.get(b),r.get(b));P!==null&&g.set(b,P),s=s.add(b)}})),a.push(this.documentOverlayCache.saveOverlays(e,h,g))}return R.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,i){return(function(a){return U.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):sp(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,i):this.getDocumentsMatchingCollectionQuery(e,t,r,i)}getNextDocuments(e,t,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,i).next((s=>{let a=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,i-s.size):R.resolve(Kt()),c=Vr,u=s;return a.next((h=>R.forEach(h,((m,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),s.get(m)?R.resolve():this.remoteDocumentCache.getEntry(e,m).next((b=>{u=u.insert(m,b)}))))).next((()=>this.populateOverlays(e,h,s))).next((()=>this.computeViews(e,u,h,J()))).next((m=>({batchId:c,changes:N_(m)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new U(t)).next((r=>{let i=Rr();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,i){let s=t.collectionGroup,a=Rr();return this.indexManager.getCollectionParents(e,s).next((c=>R.forEach(c,(u=>{let h=(function(g,b){return new Zt(b,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,h,r,i).next((m=>{m.forEach(((g,b)=>{a=a.insert(g,b)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(s=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,s,i)))).next((a=>{s.forEach(((u,h)=>{let m=h.getKey();a.get(m)===null&&(a=a.insert(m,qe.newInvalidDocument(m)))}));let c=Rr();return a.forEach(((u,h)=>{let m=s.get(u);m!==void 0&&Or(m.mutation,h,Ht.empty(),pe.now()),Zs(t,h)&&(c=c.insert(u,h))})),c}))}};var Fc=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return R.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:vn(i.createTime)}})(t)),R.resolve()}getNamedQuery(e,t){return R.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:eb(i.bundledQuery),readTime:vn(i.readTime)}})(t)),R.resolve()}};var $c=class{constructor(){this.overlays=new le(U.comparator),this.kr=new Map}getOverlay(e,t){return R.resolve(this.overlays.get(t))}getOverlays(e,t){let r=Kt();return R.forEach(t,(i=>this.getOverlay(e,i).next((s=>{s!==null&&r.set(i,s)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((i,s)=>{this.wt(e,t,s)})),R.resolve()}removeOverlaysForBatchId(e,t,r){let i=this.kr.get(r);return i!==void 0&&(i.forEach((s=>this.overlays=this.overlays.remove(s))),this.kr.delete(r)),R.resolve()}getOverlaysForCollection(e,t,r){let i=Kt(),s=t.length+1,a=new U(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,h=u.getKey();if(!t.isPrefixOf(h.path))break;h.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return R.resolve(i)}getOverlaysForCollectionGroup(e,t,r,i){let s=new le(((h,m)=>h-m)),a=this.overlays.getIterator();for(;a.hasNext();){let h=a.getNext().value;if(h.getKey().getCollectionGroup()===t&&h.largestBatchId>r){let m=s.get(h.largestBatchId);m===null&&(m=Kt(),s=s.insert(h.largestBatchId,m)),m.set(h.getKey(),h)}}let c=Kt(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((h,m)=>c.set(h,m))),!(c.size()>=i)););return R.resolve(c)}wt(e,t,r){let i=this.overlays.get(r.key);if(i!==null){let a=this.kr.get(i.largestBatchId).delete(r.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new wc(t,r));let s=this.kr.get(t);s===void 0&&(s=J(),this.kr.set(t,s)),this.kr.set(t,s.add(r.key))}};var Uc=class{constructor(){this.sessionToken=ke.EMPTY_BYTE_STRING}getSessionToken(e){return R.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,R.resolve()}};var Hr=class{constructor(){this.qr=new ve(de.Qr),this.$r=new ve(de.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let r=new de(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new de(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){let t=new U(new ce([])),r=new de(t,e),i=new de(t,e+1),s=[];return this.$r.forEachInRange([r,i],(a=>{this.Wr(a),s.push(a.key)})),s}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new U(new ce([])),r=new de(t,e),i=new de(t,e+1),s=J();return this.$r.forEachInRange([r,i],(a=>{s=s.add(a.key)})),s}containsKey(e){let t=new de(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},de=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return U.comparator(e.key,t.key)||H(e.Hr,t.Hr)}static Ur(e,t){return H(e.Hr,t.Hr)||U.comparator(e.key,t.key)}};var Bc=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new ve(de.Qr)}checkEmpty(e){return R.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,i){let s=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new bc(s,t,r,i);this.mutationQueue.push(a);for(let c of i)this.Yr=this.Yr.add(new de(c.key,s)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return R.resolve(a)}lookupMutationBatch(e,t){return R.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,i=this.Xr(r),s=i<0?0:i;return R.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return R.resolve(this.mutationQueue.length===0?l_:this.er-1)}getAllMutationBatches(e){return R.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new de(t,0),i=new de(t,Number.POSITIVE_INFINITY),s=[];return this.Yr.forEachInRange([r,i],(a=>{let c=this.Zr(a.Hr);s.push(c)})),R.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new ve(H);return t.forEach((i=>{let s=new de(i,0),a=new de(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([s,a],(c=>{r=r.add(c.Hr)}))})),R.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,i=r.length+1,s=r;U.isDocumentKey(s)||(s=s.child(""));let a=new de(new U(s),0),c=new ve(H);return this.Yr.forEachWhile((u=>{let h=u.key.path;return!!r.isPrefixOf(h)&&(h.length===i&&(c=c.add(u.Hr)),!0)}),a),R.resolve(this.ei(c))}ei(e){let t=[];return e.forEach((r=>{let i=this.Zr(r);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){oe(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return R.forEach(t.mutations,(i=>{let s=new de(i.key,t.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){let r=new de(t,0),i=this.Yr.firstAfterOrEqual(r);return R.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,R.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var jc=class{constructor(e){this.ni=e,this.docs=(function(){return new le(U.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,i=this.docs.get(r),s=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return R.resolve(r?r.document.mutableCopy():qe.newInvalidDocument(t))}getEntries(e,t){let r=Ct();return t.forEach((i=>{let s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():qe.newInvalidDocument(i))})),R.resolve(r)}getDocumentsMatchingQuery(e,t,r,i){let s=Ct(),a=t.path,c=new U(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:h,value:{document:m}}=u.getNext();if(!a.isPrefixOf(h.path))break;h.path.length>a.length+1||o_(s_(m),r)<=0||(i.has(m.key)||Zs(t,m))&&(s=s.insert(m.key,m.mutableCopy()))}return R.resolve(s)}getAllFromCollectionGroup(e,t,r,i){B(9500)}ri(e,t){return R.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new qc(this)}getSize(e){return R.resolve(this.size)}},qc=class extends Vc{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((r,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(r)})),R.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var zc=class{constructor(e){this.persistence=e,this.ii=new ht((t=>Vl(t)),Ll),this.lastRemoteSnapshotVersion=j.min(),this.highestTargetId=0,this.si=0,this.oi=new Hr,this.targetCount=0,this._i=Gr.ar()}forEachTarget(e,t){return this.ii.forEach(((r,i)=>t(i))),R.resolve()}getLastRemoteSnapshotVersion(e){return R.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return R.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),R.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),R.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new Gr(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,R.resolve()}updateTargetData(e,t){return this.hr(t),R.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,R.resolve()}removeTargets(e,t,r){let i=0,s=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.ii.delete(a),s.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),R.waitFor(s).next((()=>i))}getTargetCount(e){return R.resolve(this.targetCount)}getTargetData(e,t){let r=this.ii.get(t)||null;return R.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),R.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);let i=this.persistence.referenceDelegate,s=[];return i&&t.forEach((a=>{s.push(i.markPotentiallyOrphaned(e,a))})),R.waitFor(s)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),R.resolve()}getMatchingKeysForTargetId(e,t){let r=this.oi.Jr(t);return R.resolve(r)}containsKey(e,t){return R.resolve(this.oi.containsKey(t))}};var Ds=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new En(0),this.ci=!1,this.ci=!0,this.li=new Uc,this.referenceDelegate=e(this),this.hi=new zc(this),this.indexManager=new Cc,this.remoteDocumentCache=(function(i){return new jc(i)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new Rc(t),this.Ti=new Fc(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new $c,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new Bc(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){V("MemoryPersistence","Starting transaction:",e);let i=new Gc(this.ui.next());return this.referenceDelegate.Ii(),r(i).next((s=>this.referenceDelegate.di(i).next((()=>s)))).toPromise().then((s=>(i.raiseOnCommittedEvent(),s)))}Ei(e,t){return R.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}},Gc=class extends rc{constructor(e){super(),this.currentSequenceNumber=e}},Hc=class n{constructor(e){this.persistence=e,this.Ai=new Hr,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw B(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),R.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),R.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),R.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((s=>this.mi.add(s.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return R.forEach(this.mi,(r=>{let i=U.fromPath(r);return this.fi(e,i).next((s=>{s||t.removeEntry(i,j.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return R.or([()=>R.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},xs=class n{constructor(e,t){this.persistence=e,this.gi=new ht((r=>d_(r.path)),((r,i)=>r.isEqual(i))),this.garbageCollector=nb(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return R.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((i=>r+i))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return R.forEach(this.gi,((r,i)=>this.Sr(e,r,i).next((s=>s?R.resolve():t(i)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,i=this.persistence.getRemoteDocumentCache(),s=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(r++,s.removeEntry(a,j.min()))})))).next((()=>s.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),R.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),R.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),R.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),R.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=gs(e.data.value)),t}Sr(e,t,r){return R.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return R.resolve(i!==void 0&&i>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Kc=class n{constructor(e,t,r,i){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=i}static Es(e,t){let r=J(),i=J();for(let s of t.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new n(e,t.fromCache,r,i)}};var Wc=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Qc=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return gd()?8:c_(me())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,i){let s={result:null};return this.ps(e,t).next((a=>{s.result=a})).next((()=>{if(!s.result)return this.ys(e,t,i,r).next((a=>{s.result=a}))})).next((()=>{if(s.result)return;let a=new Wc;return this.ws(e,t,a).next((c=>{if(s.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>s.result))}Ss(e,t,r,i){return r.documentReadCount<this.Vs?(hn()<=G.DEBUG&&V("QueryEngine","SDK will not create cache indexes for query:",fn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),R.resolve()):(hn()<=G.DEBUG&&V("QueryEngine","Query:",fn(t),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.fs*i?(hn()<=G.DEBUG&&V("QueryEngine","The SDK decides to create cache indexes for query:",fn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Je(t))):R.resolve())}ps(e,t){if(Jh(t))return R.resolve(null);let r=Je(t);return this.indexManager.getIndexType(e,r).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=vc(t,null,"F"),r=Je(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((s=>{let a=J(...s);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((u=>{let h=this.bs(t,c);return this.Ds(t,h,a,u.readTime)?this.ps(e,vc(t,null,"F")):this.vs(e,h,t,u)}))))})))))}ys(e,t,r,i){return Jh(t)||i.isEqual(j.min())?R.resolve(null):this.gs.getDocuments(e,r).next((s=>{let a=this.bs(t,s);return this.Ds(t,a,r,i)?R.resolve(null):(hn()<=G.DEBUG&&V("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),fn(t)),this.vs(e,a,t,i_(i,Vr)).next((c=>c)))}))}bs(e,t){let r=new ve(ap(e));return t.forEach(((i,s)=>{Zs(e,s)&&(r=r.add(s))})),r}Ds(e,t,r,i){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let s=e.limitType==="F"?t.last():t.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}ws(e,t,r){return hn()<=G.DEBUG&&V("QueryEngine","Using full collection scan to execute query:",fn(t)),this.gs.getDocumentsMatchingQuery(e,t,Xt.min(),r)}vs(e,t,r,i){return this.gs.getDocumentsMatchingQuery(e,r,i).next((s=>(t.forEach((a=>{s=s.insert(a.key,a)})),s)))}};var $l="LocalStore",rb=3e8,Yc=class{constructor(e,t,r,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new le(H),this.Ms=new ht((s=>Vl(s)),Ll),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Mc(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function ib(n,e,t,r){return new Yc(n,e,t,r)}async function Sp(n,e){let t=Q(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let i;return t.mutationQueue.getAllMutationBatches(r).next((s=>(i=s,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((s=>{let a=[],c=[],u=J();for(let h of i){a.push(h.batchId);for(let m of h.mutations)u=u.add(m.key)}for(let h of s){c.push(h.batchId);for(let m of h.mutations)u=u.add(m.key)}return t.localDocuments.getDocuments(r,u).next((h=>({Bs:h,removedBatchIds:a,addedBatchIds:c})))}))}))}function Pp(n){let e=Q(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function sb(n,e){let t=Q(n),r=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(s=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let c=[];e.targetChanges.forEach(((m,g)=>{let b=i.get(g);if(!b)return;c.push(t.hi.removeMatchingKeys(s,m.removedDocuments,g).next((()=>t.hi.addMatchingKeys(s,m.addedDocuments,g))));let P=b.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(g)!==null?P=P.withResumeToken(ke.EMPTY_BYTE_STRING,j.min()).withLastLimboFreeSnapshotVersion(j.min()):m.resumeToken.approximateByteSize()>0&&(P=P.withResumeToken(m.resumeToken,r)),i=i.insert(g,P),(function(F,O,Y){return F.resumeToken.approximateByteSize()===0||O.snapshotVersion.toMicroseconds()-F.snapshotVersion.toMicroseconds()>=rb?!0:Y.addedDocuments.size+Y.modifiedDocuments.size+Y.removedDocuments.size>0})(b,P,m)&&c.push(t.hi.updateTargetData(s,P))}));let u=Ct(),h=J();if(e.documentUpdates.forEach((m=>{e.resolvedLimboDocuments.has(m)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(s,m))})),c.push(ob(s,a,e.documentUpdates).next((m=>{u=m.Ls,h=m.ks}))),!r.isEqual(j.min())){let m=t.hi.getLastRemoteSnapshotVersion(s).next((g=>t.hi.setTargetsMetadata(s,s.currentSequenceNumber,r)));c.push(m)}return R.waitFor(c).next((()=>a.apply(s))).next((()=>t.localDocuments.getLocalViewOfDocuments(s,u,h))).next((()=>u))})).then((s=>(t.Fs=i,s)))}function ob(n,e,t){let r=J(),i=J();return t.forEach((s=>r=r.add(s))),e.getEntries(n,r).next((s=>{let a=Ct();return t.forEach(((c,u)=>{let h=s.get(c);u.isFoundDocument()!==h.isFoundDocument()&&(i=i.add(c)),u.isNoDocument()&&u.version.isEqual(j.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!h.isValidDocument()||u.version.compareTo(h.version)>0||u.version.compareTo(h.version)===0&&h.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):V($l,"Ignoring outdated watch update for ",c,". Current version:",h.version," Watch version:",u.version)})),{Ls:a,ks:i}}))}function ab(n,e){let t=Q(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let i;return t.hi.getTargetData(r,e).next((s=>s?(i=s,R.resolve(i)):t.hi.allocateTargetId(r).next((a=>(i=new zr(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,i).next((()=>i)))))))})).then((r=>{let i=t.Fs.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function Jc(n,e,t){let r=Q(n),i=r.Fs.get(e),s=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",s,(a=>r.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!Fn(a))throw a;V($l,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(i.target)}function df(n,e,t){let r=Q(n),i=j.min(),s=J();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,h,m){let g=Q(u),b=g.Ms.get(m);return b!==void 0?R.resolve(g.Fs.get(b)):g.hi.getTargetData(h,m)})(r,a,Je(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{s=u}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?i:j.min(),t?s:J()))).next((c=>(cb(r,k_(e),c),{documents:c,qs:s})))))}function cb(n,e,t){let r=n.xs.get(e)||j.min();t.forEach(((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)})),n.xs.set(e,r)}var Os=class{constructor(){this.activeTargetIds=O_()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Xc=class{constructor(){this.Fo=new Os,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new Os,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Zc=class{xo(e){}shutdown(){}};var hf="ConnectivityMonitor",Vs=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){V(hf,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){V(hf,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var ps=null;function el(){return ps===null?ps=(function(){return 268435456+Math.round(2147483648*Math.random())})():ps++,"0x"+ps.toString(16)}var Ha="RestConnection",lb={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},tl=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${i}`,this.Ko=this.databaseId.database===Ts?`project_id=${r}`:`project_id=${r}&database_id=${i}`}Wo(e,t,r,i,s){let a=el(),c=this.Go(e,t.toUriEncodedString());V(Ha,`Sending RPC '${e}' ${a}:`,c,r);let u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,i,s);let{host:h}=new URL(c),m=yt(h);return this.jo(e,c,u,r,m).then((g=>(V(Ha,`Received RPC '${e}' ${a}: `,g),g)),(g=>{throw kt(Ha,`RPC '${e}' ${a} failed with error: `,g,"url: ",c,"request:",r),g}))}Jo(e,t,r,i,s,a){return this.Wo(e,t,r,i,s)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+Mn})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,s)=>e[s]=i)),r&&r.headers.forEach(((i,s)=>e[s]=i))}Go(e,t){let r=lb[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}};var nl=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var Pe="WebChannelConnection",rl=class extends tl{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,i,s){let a=el();return new Promise(((c,u)=>{let h=new $a;h.setWithCredentials(!0),h.listenOnce(Ua.COMPLETE,(()=>{try{switch(h.getLastErrorCode()){case kr.NO_ERROR:let g=h.getResponseJson();V(Pe,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),c(g);break;case kr.TIMEOUT:V(Pe,`RPC '${e}' ${a} timed out`),u(new L(C.DEADLINE_EXCEEDED,"Request time out"));break;case kr.HTTP_ERROR:let b=h.getStatus();if(V(Pe,`RPC '${e}' ${a} failed with status:`,b,"response text:",h.getResponseText()),b>0){let P=h.getResponseJson();Array.isArray(P)&&(P=P[0]);let x=P?.error;if(x&&x.status&&x.message){let F=(function(Y){let z=Y.toLowerCase().replace(/_/g,"-");return Object.values(C).indexOf(z)>=0?z:C.UNKNOWN})(x.status);u(new L(F,x.message))}else u(new L(C.UNKNOWN,"Server responded with status "+h.getStatus()))}else u(new L(C.UNAVAILABLE,"Connection failed."));break;default:B(9055,{c_:e,streamId:a,l_:h.getLastErrorCode(),h_:h.getLastError()})}}finally{V(Pe,`RPC '${e}' ${a} completed.`)}}));let m=JSON.stringify(i);V(Pe,`RPC '${e}' ${a} sending request:`,i),h.send(t,"POST",m,r,15)}))}P_(e,t,r){let i=el(),s=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=qa(),c=ja(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},h=this.longPollingOptions.timeoutSeconds;h!==void 0&&(u.longPollingTimeout=Math.round(1e3*h)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let m=s.join("");V(Pe,`Creating RPC '${e}' stream ${i}: ${m}`,u);let g=a.createWebChannel(m,u);this.T_(g);let b=!1,P=!1,x=new nl({Ho:O=>{P?V(Pe,`Not sending because RPC '${e}' stream ${i} is closed:`,O):(b||(V(Pe,`Opening RPC '${e}' stream ${i} transport.`),g.open(),b=!0),V(Pe,`RPC '${e}' stream ${i} sending:`,O),g.send(O))},Yo:()=>g.close()}),F=(O,Y,z)=>{O.listen(Y,(K=>{try{z(K)}catch(te){setTimeout((()=>{throw te}),0)}}))};return F(g,dn.EventType.OPEN,(()=>{P||(V(Pe,`RPC '${e}' stream ${i} transport opened.`),x.s_())})),F(g,dn.EventType.CLOSE,(()=>{P||(P=!0,V(Pe,`RPC '${e}' stream ${i} transport closed`),x.__(),this.I_(g))})),F(g,dn.EventType.ERROR,(O=>{P||(P=!0,kt(Pe,`RPC '${e}' stream ${i} transport errored. Name:`,O.name,"Message:",O.message),x.__(new L(C.UNAVAILABLE,"The operation could not be completed")))})),F(g,dn.EventType.MESSAGE,(O=>{var Y;if(!P){let z=O.data[0];oe(!!z,16349);let K=z,te=K?.error||((Y=K[0])===null||Y===void 0?void 0:Y.error);if(te){V(Pe,`RPC '${e}' stream ${i} received error:`,te);let Re=te.status,ee=(function(_){let w=ue[_];if(w!==void 0)return gp(w)})(Re),I=te.message;ee===void 0&&(ee=C.INTERNAL,I="Unknown error status: "+Re+" with message "+te.message),P=!0,x.__(new L(ee,I)),g.close()}else V(Pe,`RPC '${e}' stream ${i} received:`,z),x.a_(z)}})),F(c,Ba.STAT_EVENT,(O=>{O.stat===ds.PROXY?V(Pe,`RPC '${e}' stream ${i} detected buffering proxy`):O.stat===ds.NOPROXY&&V(Pe,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{x.o_()}),0),x}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function Ka(){return typeof document<"u"?document:null}function eo(n){return new Ac(n,!0)}var Ls=class{constructor(e,t,r=1e3,i=1.5,s=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=i,this.A_=s,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-r);i>0&&V("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var ff="PersistentStream",il=class{constructor(e,t,r,i,s,a,c,u){this.Fi=e,this.w_=r,this.S_=i,this.connection=s,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Ls(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===C.RESOURCE_EXHAUSTED?(lt(t.toString()),lt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===C.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,i])=>{this.b_===t&&this.W_(r,i)}),(r=>{e((()=>{let i=new L(C.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(i)}))}))}W_(e,t){let r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{r((()=>this.G_(i)))})),this.stream.onMessage((i=>{r((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return V(ff,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(V(ff,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},sl=class extends il{constructor(e,t,r,i,s,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,i,a),this.serializer=s}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=H_(this.serializer,e),r=(function(s){if(!("targetChange"in s))return j.min();let a=s.targetChange;return a.targetIds&&a.targetIds.length?j.min():a.readTime?vn(a.readTime):j.min()})(e);return this.listener.J_(t,r)}H_(e){let t={};t.database=af(this.serializer),t.addTarget=(function(s,a){let c,u=a.target;if(c=gc(u)?{documents:K_(s,u)}:{query:W_(s,u).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=yp(s,a.resumeToken);let h=Sc(s,a.expectedCount);h!==null&&(c.expectedCount=h)}else if(a.snapshotVersion.compareTo(j.min())>0){c.readTime=Pc(s,a.snapshotVersion.toTimestamp());let h=Sc(s,a.expectedCount);h!==null&&(c.expectedCount=h)}return c})(this.serializer,e);let r=Y_(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){let t={};t.database=af(this.serializer),t.removeTarget=e,this.k_(t)}};var ol=class{},al=class extends ol{constructor(e,t,r,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new L(C.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([s,a])=>this.connection.Wo(e,kc(t,r),i,s,a))).catch((s=>{throw s.name==="FirebaseError"?(s.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new L(C.UNKNOWN,s.toString())}))}Jo(e,t,r,i,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,kc(t,r),i,a,c,s))).catch((a=>{throw a.name==="FirebaseError"?(a.code===C.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new L(C.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},cl=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(lt(t),this._a=!1):V("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var xn="RemoteStore",ll=class{constructor(e,t,r,i,s){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=s,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{Zr(this)&&(V(xn,"Restarting streams for network reachability change."),await(async function(u){let h=Q(u);h.Ia.add(4),await Xr(h),h.Aa.set("Unknown"),h.Ia.delete(4),await to(h)})(this))}))})),this.Aa=new cl(r,i)}};async function to(n){if(Zr(n))for(let e of n.da)await e(!0)}async function Xr(n){for(let e of n.da)await e(!1)}function kp(n,e){let t=Q(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),ql(t)?jl(t):Un(t).x_()&&Bl(t,e))}function Ul(n,e){let t=Q(n),r=Un(t);t.Ta.delete(e),r.x_()&&Rp(t,e),t.Ta.size===0&&(r.x_()?r.B_():Zr(t)&&t.Aa.set("Unknown"))}function Bl(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(j.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Un(n).H_(e)}function Rp(n,e){n.Ra.$e(e),Un(n).Y_(e)}function jl(n){n.Ra=new Tc({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),Un(n).start(),n.Aa.aa()}function ql(n){return Zr(n)&&!Un(n).M_()&&n.Ta.size>0}function Zr(n){return Q(n).Ia.size===0}function Cp(n){n.Ra=void 0}async function ub(n){n.Aa.set("Online")}async function db(n){n.Ta.forEach(((e,t)=>{Bl(n,e)}))}async function hb(n,e){Cp(n),ql(n)?(n.Aa.la(e),jl(n)):n.Aa.set("Unknown")}async function fb(n,e,t){if(n.Aa.set("Online"),e instanceof Rs&&e.state===2&&e.cause)try{await(async function(i,s){let a=s.cause;for(let c of s.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ta.delete(c),i.Ra.removeTarget(c))})(n,e)}catch(r){V(xn,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await pf(n,r)}else if(e instanceof yn?n.Ra.Ye(e):e instanceof ks?n.Ra.it(e):n.Ra.et(e),!t.isEqual(j.min()))try{let r=await Pp(n.localStore);t.compareTo(r)>=0&&await(function(s,a){let c=s.Ra.Pt(a);return c.targetChanges.forEach(((u,h)=>{if(u.resumeToken.approximateByteSize()>0){let m=s.Ta.get(h);m&&s.Ta.set(h,m.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,h)=>{let m=s.Ta.get(u);if(!m)return;s.Ta.set(u,m.withResumeToken(ke.EMPTY_BYTE_STRING,m.snapshotVersion)),Rp(s,u);let g=new zr(m.target,u,h,m.sequenceNumber);Bl(s,g)})),s.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){V(xn,"Failed to raise snapshot:",r),await pf(n,r)}}async function pf(n,e,t){if(!Fn(e))throw e;n.Ia.add(1),await Xr(n),n.Aa.set("Offline"),t||(t=()=>Pp(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{V(xn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await to(n)}))}async function mf(n,e){let t=Q(n);t.asyncQueue.verifyOperationInProgress(),V(xn,"RemoteStore received new credentials");let r=Zr(t);t.Ia.add(3),await Xr(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await to(t)}async function pb(n,e){let t=Q(n);e?(t.Ia.delete(2),await to(t)):e||(t.Ia.add(2),await Xr(t),t.Aa.set("Unknown"))}function Un(n){return n.Va||(n.Va=(function(t,r,i){let s=Q(t);return s.ia(),new sl(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)})(n.datastore,n.asyncQueue,{Zo:ub.bind(null,n),e_:db.bind(null,n),n_:hb.bind(null,n),J_:fb.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),ql(n)?jl(n):n.Aa.set("Unknown")):(await n.Va.stop(),Cp(n))}))),n.Va}var ul=class n{constructor(e,t,r,i,s){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new Tt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,i,s){let a=Date.now()+r,c=new n(e,t,a,i,s);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new L(C.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Np(n,e){if(lt("AsyncQueue",`${e}: ${n}`),Fn(n))return new L(C.UNAVAILABLE,`${e}: ${n}`);throw n}var Ms=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||U.comparator(t.key,r.key):(t,r)=>U.comparator(t.key,r.key),this.keyedMap=Rr(),this.sortedSet=new le(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var Fs=class{constructor(){this.fa=new le(U.comparator)}track(e){let t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):B(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}},On=class n{constructor(e,t,r,i,s,a,c,u,h){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=h}static fromInitialDocuments(e,t,r,i,s){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,Ms.emptySet(t),a,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Xs(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==r[i].type||!t[i].doc.isEqual(r[i].doc))return!1;return!0}};var dl=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},hl=class{constructor(){this.queries=gf(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){let i=Q(t),s=i.queries;i.queries=gf(),s.forEach(((a,c)=>{for(let u of c.wa)u.onError(r)}))})(this,new L(C.ABORTED,"Firestore shutting down"))}};function gf(){return new ht((n=>op(n)),Xs)}async function mb(n,e){let t=Q(n),r=3,i=e.query,s=t.queries.get(i);s?!s.Sa()&&e.ba()&&(r=2):(s=new dl,r=e.ba()?0:1);try{switch(r){case 0:s.ya=await t.onListen(i,!0);break;case 1:s.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Np(a,`Initialization of query '${fn(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,s),s.wa.push(e),e.va(t.onlineState),s.ya&&e.Ca(s.ya)&&zl(t)}async function gb(n,e){let t=Q(n),r=e.query,i=3,s=t.queries.get(r);if(s){let a=s.wa.indexOf(e);a>=0&&(s.wa.splice(a,1),s.wa.length===0?i=e.ba()?0:1:!s.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function yb(n,e){let t=Q(n),r=!1;for(let i of e){let s=i.query,a=t.queries.get(s);if(a){for(let c of a.wa)c.Ca(i)&&(r=!0);a.ya=i}}r&&zl(t)}function vb(n,e,t){let r=Q(n),i=r.queries.get(e);if(i)for(let s of i.wa)s.onError(t);r.queries.delete(e)}function zl(n){n.Da.forEach((e=>{e.next()}))}var fl,yf;(yf=fl||(fl={})).Fa="default",yf.Cache="cache";var pl=class{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){let r=[];for(let i of e.docChanges)i.type!==3&&r.push(i);e=new On(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=On.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==fl.Cache}};var $s=class{constructor(e){this.key=e}},Us=class{constructor(e){this.key=e}},ml=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=J(),this.mutatedKeys=J(),this.Xa=ap(e),this.eu=new Ms(this.Xa)}get tu(){return this.Ha}nu(e,t){let r=t?t.ru:new Fs,i=t?t.eu:this.eu,s=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,h=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((m,g)=>{let b=i.get(m),P=Zs(this.query,g)?g:null,x=!!b&&this.mutatedKeys.has(b.key),F=!!P&&(P.hasLocalMutations||this.mutatedKeys.has(P.key)&&P.hasCommittedMutations),O=!1;b&&P?b.data.isEqual(P.data)?x!==F&&(r.track({type:3,doc:P}),O=!0):this.iu(b,P)||(r.track({type:2,doc:P}),O=!0,(u&&this.Xa(P,u)>0||h&&this.Xa(P,h)<0)&&(c=!0)):!b&&P?(r.track({type:0,doc:P}),O=!0):b&&!P&&(r.track({type:1,doc:b}),O=!0,(u||h)&&(c=!0)),O&&(P?(a=a.add(P),s=F?s.add(m):s.delete(m)):(a=a.delete(m),s=s.delete(m)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let m=this.query.limitType==="F"?a.last():a.first();a=a.delete(m.key),s=s.delete(m.key),r.track({type:1,doc:m})}return{eu:a,ru:r,Ds:c,mutatedKeys:s}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,i){let s=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort(((m,g)=>(function(P,x){let F=O=>{switch(O){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return B(20277,{At:O})}};return F(P)-F(x)})(m.type,g.type)||this.Xa(m.doc,g.doc))),this.su(r),i=i!=null&&i;let c=t&&!i?this.ou():[],u=this.Za.size===0&&this.current&&!i?1:0,h=u!==this.Ya;return this.Ya=u,a.length!==0||h?{snapshot:new On(this.query,e.eu,s,a,e.mutatedKeys,u===0,h,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Fs,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=J(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));let t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new Us(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new $s(r))})),t}uu(e){this.Ha=e.qs,this.Za=J();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return On.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Gl="SyncEngine",gl=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},yl=class{constructor(e){this.key=e,this.lu=!1}},vl=class{constructor(e,t,r,i,s,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new ht((c=>op(c)),Xs),this.Tu=new Map,this.Iu=new Set,this.du=new le(U.comparator),this.Eu=new Map,this.Au=new Hr,this.Ru={},this.Vu=new Map,this.mu=Gr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function _b(n,e,t=!0){let r=Lp(n),i,s=r.Pu.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.cu()):i=await Dp(r,e,t,!0),i}async function bb(n,e){let t=Lp(n);await Dp(t,e,!0,!1)}async function Dp(n,e,t,r){let i=await ab(n.localStore,Je(e)),s=i.targetId,a=n.sharedClientState.addLocalQueryTarget(s,t),c;return r&&(c=await wb(n,e,s,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&kp(n.remoteStore,i),c}async function wb(n,e,t,r,i){n.gu=(g,b,P)=>(async function(F,O,Y,z){let K=O.view.nu(Y);K.Ds&&(K=await df(F.localStore,O.query,!1).then((({documents:I})=>O.view.nu(I,K))));let te=z&&z.targetChanges.get(O.targetId),Re=z&&z.targetMismatches.get(O.targetId)!=null,ee=O.view.applyChanges(K,F.isPrimaryClient,te,Re);return _f(F,O.targetId,ee._u),ee.snapshot})(n,g,b,P);let s=await df(n.localStore,e,!0),a=new ml(e,s.qs),c=a.nu(s.documents),u=qr.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",i),h=a.applyChanges(c,n.isPrimaryClient,u);_f(n,t,h._u);let m=new gl(e,t,a);return n.Pu.set(e,m),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),h.snapshot}async function Ib(n,e,t){let r=Q(n),i=r.Pu.get(e),s=r.Tu.get(i.targetId);if(s.length>1)return r.Tu.set(i.targetId,s.filter((a=>!Xs(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Jc(r.localStore,i.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(i.targetId),t&&Ul(r.remoteStore,i.targetId),_l(r,i.targetId)})).catch(Qs)):(_l(r,i.targetId),await Jc(r.localStore,i.targetId,!0))}async function Eb(n,e){let t=Q(n),r=t.Pu.get(e),i=t.Tu.get(r.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Ul(t.remoteStore,r.targetId))}async function xp(n,e){let t=Q(n);try{let r=await sb(t.localStore,e);e.targetChanges.forEach(((i,s)=>{let a=t.Eu.get(s);a&&(oe(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?oe(a.lu,14607):i.removedDocuments.size>0&&(oe(a.lu,42227),a.lu=!1))})),await Vp(t,r,e)}catch(r){await Qs(r)}}function vf(n,e,t){let r=Q(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let i=[];r.Pu.forEach(((s,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let u=Q(a);u.onlineState=c;let h=!1;u.queries.forEach(((m,g)=>{for(let b of g.wa)b.va(c)&&(h=!0)})),h&&zl(u)})(r.eventManager,e),i.length&&r.hu.J_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function Tb(n,e,t){let r=Q(n);r.sharedClientState.updateQueryState(e,"rejected",t);let i=r.Eu.get(e),s=i&&i.key;if(s){let a=new le(U.comparator);a=a.insert(s,qe.newNoDocument(s,j.min()));let c=J().add(s),u=new Ps(j.min(),new Map,new le(H),a,c);await xp(r,u),r.du=r.du.remove(s),r.Eu.delete(e),Hl(r)}else await Jc(r.localStore,e,!1).then((()=>_l(r,e,t))).catch(Qs)}function _l(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||Op(n,r)}))}function Op(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Ul(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Hl(n))}function _f(n,e,t){for(let r of t)r instanceof $s?(n.Au.addReference(r.key,e),Ab(n,r)):r instanceof Us?(V(Gl,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||Op(n,r.key)):B(19791,{yu:r})}function Ab(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(V(Gl,"New document in limbo: "+t),n.Iu.add(r),Hl(n))}function Hl(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new U(ce.fromString(e)),r=n.mu.next();n.Eu.set(r,new yl(t)),n.du=n.du.insert(t,r),kp(n.remoteStore,new zr(Je(Ml(t.path)),r,"TargetPurposeLimboResolution",En.ue))}}async function Vp(n,e,t){let r=Q(n),i=[],s=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((c,u)=>{a.push(r.gu(u,e,t).then((h=>{var m;if((h||t)&&r.isPrimaryClient){let g=h?!h.fromCache:(m=t?.targetChanges.get(u.targetId))===null||m===void 0?void 0:m.current;r.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(h){i.push(h);let g=Kc.Es(u.targetId,h);s.push(g)}})))})),await Promise.all(a),r.hu.J_(i),await(async function(u,h){let m=Q(u);try{await m.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>R.forEach(h,(b=>R.forEach(b.Is,(P=>m.persistence.referenceDelegate.addReference(g,b.targetId,P))).next((()=>R.forEach(b.ds,(P=>m.persistence.referenceDelegate.removeReference(g,b.targetId,P)))))))))}catch(g){if(!Fn(g))throw g;V($l,"Failed to update sequence numbers: "+g)}for(let g of h){let b=g.targetId;if(!g.fromCache){let P=m.Fs.get(b),x=P.snapshotVersion,F=P.withLastLimboFreeSnapshotVersion(x);m.Fs=m.Fs.insert(b,F)}}})(r.localStore,s))}async function Sb(n,e){let t=Q(n);if(!t.currentUser.isEqual(e)){V(Gl,"User change. New user:",e.toKey());let r=await Sp(t.localStore,e);t.currentUser=e,(function(s,a){s.Vu.forEach((c=>{c.forEach((u=>{u.reject(new L(C.CANCELLED,a))}))})),s.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Vp(t,r.Bs)}}function Pb(n,e){let t=Q(n),r=t.Eu.get(e);if(r&&r.lu)return J().add(r.key);{let i=J(),s=t.Tu.get(e);if(!s)return i;for(let a of s){let c=t.Pu.get(a);i=i.unionWith(c.view.tu)}return i}}function Lp(n){let e=Q(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=xp.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Pb.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Tb.bind(null,e),e.hu.J_=yb.bind(null,e.eventManager),e.hu.pu=vb.bind(null,e.eventManager),e}var Vn=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=eo(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return ib(this.persistence,new Qc,e.initialUser,this.serializer)}Du(e){return new Ds(Hc.Vi,this.serializer)}bu(e){return new Xc}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};Vn.provider={build:()=>new Vn};var bl=class extends Vn{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){oe(this.persistence.referenceDelegate instanceof xs,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new xc(r,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?Fe.withCacheSize(this.cacheSizeBytes):Fe.DEFAULT;return new Ds((r=>xs.Vi(r,t)),this.serializer)}};var Kr=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>vf(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=Sb.bind(null,this.syncEngine),await pb(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new hl})()}createDatastore(e){let t=eo(e.databaseInfo.databaseId),r=(function(s){return new rl(s)})(e.databaseInfo);return(function(s,a,c,u){return new al(s,a,c,u)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,i,s,a,c){return new ll(r,i,s,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>vf(this.syncEngine,t,0)),(function(){return Vs.C()?new Vs:new Zc})())}createSyncEngine(e,t){return(function(i,s,a,c,u,h,m){let g=new vl(i,s,a,c,u,h);return m&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){let s=Q(i);V(xn,"RemoteStore shutting down."),s.Ia.add(5),await Xr(s),s.Ea.shutdown(),s.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Kr.provider={build:()=>new Kr};var wl=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):lt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var Nt="FirestoreClient",Il=class{constructor(e,t,r,i,s){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=i,this.user=ye.UNAUTHENTICATED,this.clientId=bs.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,(async a=>{V(Nt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(V(Nt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new Tt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=Np(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function Wa(n,e){n.asyncQueue.verifyOperationInProgress(),V(Nt,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async i=>{r.isEqual(i)||(await Sp(e.localStore,i),r=i)})),e.persistence.setDatabaseDeletedListener((()=>{kt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{V("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{kt("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function bf(n,e){n.asyncQueue.verifyOperationInProgress();let t=await kb(n);V(Nt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>mf(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,i)=>mf(e.remoteStore,i))),n._onlineComponents=e}async function kb(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){V(Nt,"Using user provided OfflineComponentProvider");try{await Wa(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===C.FAILED_PRECONDITION||i.code===C.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;kt("Error using user provided cache. Falling back to memory cache: "+t),await Wa(n,new Vn)}}else V(Nt,"Using default OfflineComponentProvider"),await Wa(n,new bl(void 0));return n._offlineComponents}async function Rb(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(V(Nt,"Using user provided OnlineComponentProvider"),await bf(n,n._uninitializedComponentsProvider._online)):(V(Nt,"Using default OnlineComponentProvider"),await bf(n,new Kr))),n._onlineComponents}async function wf(n){let e=await Rb(n),t=e.eventManager;return t.onListen=_b.bind(null,e.syncEngine),t.onUnlisten=Ib.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=bb.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Eb.bind(null,e.syncEngine),t}function Mp(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var If=new Map;var Fp="firestore.googleapis.com",Ef=!0,Bs=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new L(C.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Fp,this.ssl=Ef}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Ef;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Ap;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<tb)throw new L(C.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}r_("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Mp((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new L(C.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,i){return r.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},Wr=class{constructor(e,t,r,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Bs({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new L(C.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new L(C.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Bs(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new Qa;switch(r.type){case"firstParty":return new Za(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new L(C.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=If.get(t);r&&(V("ComponentProvider","Removing Datastore"),If.delete(t),r.terminate())})(this),Promise.resolve()}};function Cb(n,e,t,r={}){var i;n=ms(n,Wr);let s=yt(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;s&&(Ei(`https://${u}`),Ti("Firestore",!0)),a.host!==Fp&&a.host!==u&&kt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let h=Object.assign(Object.assign({},a),{host:u,ssl:s,emulatorOptions:r});if(!He(h,c)&&(n._setSettings(h),r.mockUserToken)){let m,g;if(typeof r.mockUserToken=="string")m=r.mockUserToken,g=ye.MOCK_USER;else{m=ud(r.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let b=r.mockUserToken.sub||r.mockUserToken.user_id;if(!b)throw new L(C.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new ye(b)}n._authCredentials=new Ya(new vs(m,g))}}var Ln=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ve=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new _n(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(Jr(t,n._jsonSchema))return new n(e,r||null,new U(ce.fromString(t.referencePath)))}};Ve._jsonSchemaVersion="firestore/documentReference/1.0",Ve._jsonSchema={type:fe("string",Ve._jsonSchemaVersion),referencePath:fe("string")};var _n=class n extends Ln{constructor(e,t,r){super(e,t,Ml(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ve(this.firestore,null,new U(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function no(n,e,...t){if(n=Ae(n),n_("collection","path",e),n instanceof Wr){let r=ce.fromString(e,...t);return Fh(r),new _n(n,null,r)}{if(!(n instanceof Ve||n instanceof _n))throw new L(C.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(ce.fromString(e,...t));return Fh(r),new _n(n.firestore,null,r)}}var Tf="AsyncQueue",js=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Ls(this,"async_queue_retry"),this.oc=()=>{let r=Ka();r&&V(Tf,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;let t=Ka();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=Ka();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new Tt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!Fn(e))throw e;V(Tf,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,lt("INTERNAL UNHANDLED ERROR: ",Af(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=ul.createAndSchedule(this,e,t,r,(s=>this.lc(s)));return this.ec.push(i),i}ac(){this.tc&&B(47125,{hc:Af(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function Af(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function Sf(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let i=t;for(let s of r)if(s in i&&typeof i[s]=="function")return!0;return!1})(n,["next","error","complete"])}var Qr=class extends Wr{constructor(e,t,r,i){super(e,t,r,i),this.type="firestore",this._queue=new js,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new js(e),this._firestoreClient=void 0,await e}}};function $p(n,e){let t=typeof n=="object"?n:ki(),r=typeof n=="string"?n:e||Ts,i=ur(t,"firestore").getImmediate({identifier:r});if(!i._initialized){let s=ld("firestore");s&&Cb(i,...s)}return i}function Nb(n){if(n._terminated)throw new L(C.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||Db(n),n._firestoreClient}function Db(n){var e,t,r;let i=n._freezeSettings(),s=(function(c,u,h,m){return new ic(c,u,h,m.host,m.ssl,m.experimentalForceLongPolling,m.experimentalAutoDetectLongPolling,Mp(m.experimentalLongPollingOptions),m.useFetchStreams,m.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new Il(n._authCredentials,n._appCheckCredentials,n._queue,s,n._componentsProvider&&(function(c){let u=c?._online.build();return{_offline:c?._offline.build(u),_online:u}})(n._componentsProvider))}var At=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(ke.fromBase64String(e))}catch(t){throw new L(C.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(ke.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Jr(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};At._jsonSchemaVersion="firestore/bytes/1.0",At._jsonSchema={type:fe("string",At._jsonSchemaVersion),bytes:fe("string")};var qs=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new L(C.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new $e(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var zs=class{constructor(e){this._methodName=e}};var St=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new L(C.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new L(C.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return H(this._lat,e._lat)||H(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Jr(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};St._jsonSchemaVersion="firestore/geoPoint/1.0",St._jsonSchema={type:fe("string",St._jsonSchemaVersion),latitude:fe("number"),longitude:fe("number")};var Pt=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Jr(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new L(C.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Pt._jsonSchemaVersion="firestore/vectorValue/1.0",Pt._jsonSchema={type:fe("string",Pt._jsonSchemaVersion),vectorValues:fe("object")};var xb=/^__.*__$/;function Up(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw B(40011,{Ec:n})}}var El=class n{constructor(e,t,r,i,s,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.Ac(),this.fieldTransforms=s||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.fc(e),i}gc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:r,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Al(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Up(this.Ec)&&xb.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},Tl=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||eo(e)}Dc(e,t,r,i=!1){return new El({Ec:e,methodName:t,bc:r,path:$e.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Ob(n){let e=n._freezeSettings(),t=eo(n._databaseId);return new Tl(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Vb(n,e,t,r=!1){return Kl(t,n.Dc(r?4:3,e))}function Kl(n,e){if(Bp(n=Ae(n)))return Mb("Unsupported field value:",e,n),Lb(n,e);if(n instanceof zs)return(function(r,i){if(!Up(i.Ec))throw i.wc(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${r._methodName}() is not currently supported inside arrays`);let s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,i){let s=[],a=0;for(let c of r){let u=Kl(c,i.yc(a));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),a++}return{arrayValue:{values:s}}})(n,e)}return(function(r,i){if((r=Ae(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return V_(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let s=pe.fromDate(r);return{timestampValue:Pc(i.serializer,s)}}if(r instanceof pe){let s=new pe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Pc(i.serializer,s)}}if(r instanceof St)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof At)return{bytesValue:yp(i.serializer,r._byteString)};if(r instanceof Ve){let s=i.databaseId,a=r.firestore._databaseId;if(!a.isEqual(s))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:vp(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof Pt)return(function(a,c){return{mapValue:{fields:{[Dl]:{stringValue:xl},[Tn]:{arrayValue:{values:a.toArray().map((h=>{if(typeof h!="number")throw c.wc("VectorValues must only contain numeric values.");return Fl(c.serializer,h)}))}}}}}})(r,i);throw i.wc(`Unsupported field value: ${Ws(r)}`)})(n,e)}function Lb(n,e){let t={};return Hf(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):$n(n,((r,i)=>{let s=Kl(i,e.Vc(r));s!=null&&(t[r]=s)})),{mapValue:{fields:t}}}function Bp(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof pe||n instanceof St||n instanceof At||n instanceof Ve||n instanceof zs||n instanceof Pt)}function Mb(n,e,t){if(!Bp(t)||!Nf(t)){let r=Ws(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}var Fb=new RegExp("[~\\*/\\[\\]]");function $b(n,e,t){if(e.search(Fb)>=0)throw Al(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new qs(...e.split("."))._internalPath}catch{throw Al(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Al(n,e,t,r,i){let s=r&&!r.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(s||a)&&(u+=" (found",s&&(u+=` in field ${r}`),a&&(u+=` in document ${i}`),u+=")"),new L(C.INVALID_ARGUMENT,c+n+u)}var Gs=class{constructor(e,t,r,i,s){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Ve(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Sl(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Wl("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Sl=class extends Gs{data(){return super.data()}};function Wl(n,e){return typeof e=="string"?$b(n,e):e instanceof qs?e._internalPath:e._delegate._internalPath}function Ub(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new L(C.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Yr=class{},Pl=class extends Yr{};function ro(n,e,...t){let r=[];e instanceof Yr&&r.push(e),r=r.concat(t),(function(s){let a=s.filter((u=>u instanceof kl)).length,c=s.filter((u=>u instanceof Hs)).length;if(a>1||a>0&&c>0)throw new L(C.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let i of r)n=i._apply(n);return n}var Hs=class n extends Pl{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return jp(e._query,t),new Ln(e.firestore,e.converter,yc(e._query,t))}_parse(e){let t=Ob(e.firestore);return(function(s,a,c,u,h,m,g){let b;if(h.isKeyField()){if(m==="array-contains"||m==="array-contains-any")throw new L(C.INVALID_ARGUMENT,`Invalid Query. You can't perform '${m}' queries on documentId().`);if(m==="in"||m==="not-in"){kf(g,m);let x=[];for(let F of g)x.push(Pf(u,s,F));b={arrayValue:{values:x}}}else b=Pf(u,s,g)}else m!=="in"&&m!=="not-in"&&m!=="array-contains-any"||kf(g,m),b=Vb(c,a,g,m==="in"||m==="not-in");return he.create(h,m,b)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function io(n,e,t){let r=e,i=Wl("where",n);return Hs._create(i,r,t)}var kl=class n extends Yr{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:ze.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,s){let a=i,c=s.getFlattenedFilters();for(let u of c)jp(a,u),a=yc(a,u)})(e._query,t),new Ln(e.firestore,e.converter,yc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function Pf(n,e,t){if(typeof(t=Ae(t))=="string"){if(t==="")throw new L(C.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!sp(e)&&t.indexOf("/")!==-1)throw new L(C.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(ce.fromString(t));if(!U.isDocumentKey(r))throw new L(C.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Gh(n,new U(r))}if(t instanceof Ve)return Gh(n,t._key);throw new L(C.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ws(t)}.`)}function kf(n,e){if(!Array.isArray(n)||n.length===0)throw new L(C.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function jp(n,e){let t=(function(i,s){for(let a of i)for(let c of a.getFlattenedFilters())if(s.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new L(C.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new L(C.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Rl=class{convertValue(e,t="none"){switch(Rt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return se(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(dt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw B(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return $n(e,((i,s)=>{r[i]=this.convertValue(s,t)})),r}convertVectorValue(e){var t,r,i;let s=(i=(r=(t=e.fields)===null||t===void 0?void 0:t[Tn].arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map((a=>se(a.doubleValue)));return new Pt(s)}convertGeoPoint(e){return new St(se(e.latitude),se(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Js(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Mr(e));default:return null}}convertTimestamp(e){let t=ut(e);return new pe(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=ce.fromString(e);oe(Tp(r),9688,{name:e});let i=new As(r.get(1),r.get(3)),s=new U(r.popFirst(5));return i.isEqual(t)||lt(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),s}};var Qt=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},Yt=class n extends Gs{constructor(e,t,r,i,s,a){super(e,t,r,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new bn(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Wl("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new L(C.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Yt._jsonSchemaVersion="firestore/documentSnapshot/1.0",Yt._jsonSchema={type:fe("string",Yt._jsonSchemaVersion),bundleSource:fe("string","DocumentSnapshot"),bundleName:fe("string"),bundle:fe("string")};var bn=class extends Yt{data(e={}){return super.data(e)}},wn=class n{constructor(e,t,r,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new Qt(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new bn(this._firestore,this._userDataWriter,r.key,r,new Qt(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new L(C.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,s){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let u=new bn(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Qt(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>s||c.type!==3)).map((c=>{let u=new bn(i._firestore,i._userDataWriter,c.doc.key,c.doc,new Qt(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),h=-1,m=-1;return c.type!==0&&(h=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),m=a.indexOf(c.doc.key)),{type:Bb(c.type),doc:u,oldIndex:h,newIndex:m}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new L(C.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=bs.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],i=[];return this.docs.forEach((s=>{s._document!==null&&(t.push(s._document),r.push(this._userDataWriter.convertObjectMap(s._document.data.value.mapValue.fields,"previous")),i.push(s.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function Bb(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return B(61501,{type:n})}}wn._jsonSchemaVersion="firestore/querySnapshot/1.0",wn._jsonSchema={type:fe("string",wn._jsonSchemaVersion),bundleSource:fe("string","QuerySnapshot"),bundleName:fe("string"),bundle:fe("string")};var Ks=class extends Rl{constructor(e){super(),this.firestore=e}convertBytes(e){return new At(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ve(this.firestore,null,t)}};function so(n,...e){var t,r,i;n=Ae(n);let s={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||Sf(e[a])||(s=e[a++]);let c={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(Sf(e[a])){let g=e[a];e[a]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[a+1]=(r=g.error)===null||r===void 0?void 0:r.bind(g),e[a+2]=(i=g.complete)===null||i===void 0?void 0:i.bind(g)}let u,h,m;if(n instanceof Ve)h=ms(n.firestore,Qr),m=Ml(n._key.path),u={next:g=>{e[a]&&e[a](jb(h,n,g))},error:e[a+1],complete:e[a+2]};else{let g=ms(n,Ln);h=ms(g.firestore,Qr),m=g._query;let b=new Ks(h);u={next:P=>{e[a]&&e[a](new wn(h,b,g,P))},error:e[a+1],complete:e[a+2]},Ub(n._query)}return(function(b,P,x,F){let O=new wl(F),Y=new pl(P,O,x);return b.asyncQueue.enqueueAndForget((async()=>mb(await wf(b),Y))),()=>{O.Ou(),b.asyncQueue.enqueueAndForget((async()=>gb(await wf(b),Y)))}})(Nb(h),m,c,u)}function jb(n,e,t){let r=t.docs.get(e._key),i=new Ks(n);return new Yt(n,i,e._key,r,new Qt(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(i){Mn=i})(wt),bt(new Le("firestore",((r,{instanceIdentifier:i,options:s})=>{let a=r.getProvider("app").getImmediate(),c=new Qr(new Ja(r.getProvider("auth-internal")),new ec(a,r.getProvider("app-check-internal")),(function(h,m){if(!Object.prototype.hasOwnProperty.apply(h.options,["projectId"]))throw new L(C.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new As(h.options.projectId,m)})(a,i),a);return s=Object.assign({useFetchStreams:t},s),c._setSettings(s),c}),"PUBLIC").setMultipleInstances(!0)),Be(Oh,Vh,e),Be(Oh,Vh,"esm2017")})();var Ql={apiKey:"AIzaSyDS1Jo3VRGo-js56h7QO-YiKOZw8vx4eSM",appId:"1:883093285619:web:0932cc1fd4548ffb726586",authDomain:"praxis-catfish-68spf.firebaseapp.com",messagingSenderId:"883093285619",projectId:"praxis-catfish-68spf",projectNumber:"883093285619",storageBucket:"praxis-catfish-68spf.firebasestorage.app",version:"2",firestoreDatabaseId:"freshmandi-db"};function qp(){let n=new URL(window.location.href);return n.hostname==="127.0.0.1"&&(n.hostname="localhost"),n}if(typeof window<"u"&&window.location.hostname==="127.0.0.1"){let n=new URL(window.location.href);n.hostname="localhost",window.location.replace(n.toString())}var zp=ia(Ql),Ge=Ma(zp),Yl=$p(zp,Ql.firestoreDatabaseId),Gp=new jt;Gp.setCustomParameters({prompt:"select_account"});var Jl={CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"};function Xl(n,e,t){let r=Ge.currentUser,i={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:r?.uid??null,email:r?.email??null,emailVerified:r?.emailVerified??null,isAnonymous:r?.isAnonymous??null,tenantId:r?.tenantId??null,providerInfo:r?.providerData?.map(s=>({providerId:s.providerId,email:s.email}))||[]}};return console.error("Firestore Error: ",JSON.stringify(i)),i}async function Hp(){return La(Ge,Gp)}async function Kp(){return xa(Ge)}function Wp({state:n,esc:e,formatINR:t,ICONS:r}){let i=n.mandi,s=i.states||[],a=i.locations[i.state]||{districts:{}},c=Object.keys(a.districts||{}),u=a.districts&&a.districts[i.district]||[],h=(i.rates||[]).filter(g=>{if(i.category!=="all"&&g.category!==i.category)return!1;let b=(i.search||"").trim().toLowerCase();return b?g.commodityName.toLowerCase().includes(b)||(g.hindiName||"").toLowerCase().includes(b):!0}),m=(i.rates||[]).filter(g=>g.isLiveUpdated).length;return`
    <section class="container">
      <div class="page-header">
        <div>
          <h1>All-India Daily Mandi Prices</h1>
          <p>Select any State, District &amp; APMC Mandi across all <strong>${s.length||36} Indian States &amp; UTs</strong>. Update today\u2019s live wholesale rates anytime.</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" data-nav="trade">${r.handshake}<span>Farmer\u2013Dealer Deals</span></button>
          <button class="btn btn-outline btn-sm" data-nav="home">${r.home}<span>Home</span></button>
        </div>
      </div>

      <div class="mandi-hero-bar">
        <div class="location-grid">
          <div class="form-field">
            <label for="mandi-state-select">State / Union Territory (${s.length||36})</label>
            <select id="mandi-state-select">
              ${s.map(g=>`<option value="${e(g)}" ${i.state===g?"selected":""}>${e(g)}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="mandi-district-select">District (${c.length})</label>
            <select id="mandi-district-select">
              ${c.map(g=>`<option value="${e(g)}" ${i.district===g?"selected":""}>${e(g)}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="mandi-yard-select">Mandi / Market Yard</label>
            <select id="mandi-yard-select">
              ${u.map(g=>`<option value="${e(g)}" ${i.mandi===g?"selected":""}>${e(g)}</option>`).join("")}
            </select>
          </div>
          <div class="form-field">
            <label for="mandi-search-input">Filter Vegetable / Fruit</label>
            <input id="mandi-search-input" type="search" placeholder="Tomato, Onion, Mango\u2026" value="${e(i.search)}" />
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-top:16px;padding-top:14px;border-top:1px solid var(--line);">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="status-pill">${r.pin} ${e(i.mandi)}, ${e(i.district)}</span>
            <span class="status-pill ${m>0?"paid":"amber"}">${m>0?`${m} Live Updated Today`:"Reference Market Rates"}</span>
          </div>
          <div class="filter-chips">
            <button class="chip ${i.category==="all"?"active":""}" data-mandi-cat="all">All (${(i.rates||[]).length})</button>
            <button class="chip ${i.category==="vegetable"?"active":""}" data-mandi-cat="vegetable">Vegetables</button>
            <button class="chip ${i.category==="fruit"?"active":""}" data-mandi-cat="fruit">Fruits</button>
          </div>
        </div>
      </div>

      ${i.loading?`<div class="empty-state"><h3>Fetching mandi rates\u2026</h3><p>Loading daily wholesale prices for ${e(i.mandi)}.</p></div>`:`<div class="card data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Commodity</th>
                    <th>Min (\u20B9/Qtl)</th>
                    <th>Modal (\u20B9/Qtl)</th>
                    <th>Max (\u20B9/Qtl)</th>
                    <th>Per Kg Rate</th>
                    <th>Trend</th>
                    <th>Updated By</th>
                    <th style="text-align:right;">Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${h.map(g=>{let b=g.changePct>0?"up":g.changePct<0?"down":"flat",P=g.changePct>0?"\u2191":g.changePct<0?"\u2193":"\u2192";return`
                        <tr>
                          <td>
                            <div style="display:flex;align-items:center;gap:10px;">
                              <img src="${e(g.image)}" alt="${e(g.commodityName)}" style="width:40px;height:40px;border-radius:8px;object-fit:cover;" />
                              <div>
                                <strong>${e(g.commodityName)}</strong>
                                <div style="font-size:0.74rem;color:var(--ink-muted);">${e(g.hindiName||"")}</div>
                              </div>
                            </div>
                          </td>
                          <td class="mono-id">${t(g.minPrice)}</td>
                          <td class="mono-id" style="color:var(--forest);font-size:0.9rem;">${t(g.modalPrice)}</td>
                          <td class="mono-id">${t(g.maxPrice)}</td>
                          <td><strong>${t(g.modalPerKg)}/kg</strong></td>
                          <td><span class="trend-pill ${b}">${P} ${Math.abs(g.changePct||0)}%</span></td>
                          <td style="font-size:0.78rem;color:var(--ink-secondary);">
                            ${g.isLiveUpdated?`<strong style="color:var(--success);">${e(g.updatedByName)}</strong>`:e(g.updatedByName)}
                            <div style="font-size:0.7rem;color:var(--ink-muted);">${e(g.updatedByRole)}</div>
                          </td>
                          <td style="text-align:right;">
                            <button class="btn btn-outline btn-sm" data-edit-mandi="${e(g.commodityId)}">Update Rate</button>
                          </td>
                        </tr>`}).join("")}
                </tbody>
              </table>
            </div>`}
    </section>
  `}function Qp({state:n,esc:e,formatINR:t,formatTime:r,ICONS:i}){let s=n.trade,a=n.mandi.states||[],c=(s.listings||[]).filter(h=>!(s.roleFilter!=="all"&&h.role!==s.roleFilter||s.stateFilter!=="all"&&h.state!==s.stateFilter||s.commodityFilter!=="all"&&h.commodityId!==s.commodityFilter)),u=(s.deals||[]).filter(h=>h.status==="proposed"&&h.counterpartyId===n.user?.uid||h.status==="accepted"&&h.paymentStatus!=="paid").length;return`
    <section class="container">
      <div class="page-header">
        <div>
          <h1>Farmer &amp; Dealer Connect</h1>
          <p>Share fresh vegetable &amp; fruit lots, compare with live mandi rates, negotiate deals, get instant alerts &amp; settle securely.</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button class="btn btn-primary btn-sm" id="btn-open-post-listing">+ Post Produce / Requirement</button>
          <button class="btn btn-outline btn-sm" data-nav="mandi">${i.chart}<span>Mandi Prices</span></button>
        </div>
      </div>

      <div class="tab-bar">
        <button class="tab-btn ${s.tab==="board"?"active":""}" data-trade-tab="board">Contact Board (${s.listings.length})</button>
        <button class="tab-btn ${s.tab==="deals"?"active":""}" data-trade-tab="deals">My Deals &amp; Payments (${(s.deals||[]).length})${u?` \u2022 ${u} action`:""}</button>
      </div>

      ${s.tab==="board"?`
            <div class="catalog-toolbar">
              <div class="filter-chips">
                <button class="chip ${s.roleFilter==="all"?"active":""}" data-trade-role="all">All Contacts</button>
                <button class="chip ${s.roleFilter==="farmer"?"active":""}" data-trade-role="farmer">Farmers Selling</button>
                <button class="chip ${s.roleFilter==="dealer"?"active":""}" data-trade-role="dealer">Dealers Buying</button>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <select class="sort-select" id="trade-state-filter">
                  <option value="all">All States</option>
                  ${a.map(h=>`<option value="${e(h)}" ${s.stateFilter===h?"selected":""}>${e(h)}</option>`).join("")}
                </select>
                <select class="sort-select" id="trade-commodity-filter">
                  <option value="all">All Produce</option>
                  ${(n.mandi.commodities||[]).map(h=>`<option value="${e(h.id)}" ${s.commodityFilter===h.id?"selected":""}>${e(h.name)}</option>`).join("")}
                </select>
              </div>
            </div>

            ${s.loading?'<div class="empty-state"><h3>Loading verified farmer &amp; dealer listings\u2026</h3></div>':c.length===0?'<div class="empty-state"><h3>No listings match these filters</h3><p>Be the first farmer or dealer to post in this state!</p><button class="btn btn-primary btn-sm" id="btn-empty-post-listing">Post Listing</button></div>':`<div class="trade-grid">
                    ${c.map(h=>{let m=n.user&&h.ownerId===n.user.uid,g=h.marketModalPerKg?Number((h.pricePerKg-h.marketModalPerKg).toFixed(2)):0;return`
                          <article class="trader-card">
                            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                              <span class="role-badge ${e(h.role)}">${h.role==="farmer"?"Farmer \u2022 Selling":"Dealer \u2022 Buying"}</span>
                              <span class="status-pill">${e(h.qualityGrade||"Grade A")}</span>
                            </div>
                            <div class="trader-head">
                              <img src="${e(h.image||"/images/hero.jpg")}" alt="${e(h.commodityName)}" />
                              <div style="min-width:0;">
                                <strong style="display:block;font-size:1.02rem;">${e(h.commodityName)}</strong>
                                <div style="font-size:0.8rem;color:var(--ink-secondary);">${e(h.contactName)}</div>
                                <div style="font-size:0.74rem;color:var(--ink-muted);display:flex;align-items:center;gap:4px;">${i.pin} ${e(h.district)}, ${e(h.state)}</div>
                              </div>
                            </div>
                            <div class="trader-stats">
                              <div><strong>${h.quantityKg} kg</strong><span>Quantity</span></div>
                              <div><strong style="color:var(--forest);">\u20B9${h.pricePerKg}/kg</strong><span>Offer Rate</span></div>
                              <div><strong>\u20B9${h.marketModalPerKg}/kg</strong><span>Mandi Rate</span></div>
                            </div>
                            <div style="font-size:0.78rem;color:var(--ink-secondary);display:flex;justify-content:space-between;align-items:center;gap:8px;">
                              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${e(h.mandi)}</span>
                              <span class="trend-pill ${g<=0?"up":"down"}">${g===0?"At Mandi":g<0?`\u20B9${Math.abs(g)} below`:`\u20B9${g} above`}</span>
                            </div>
                            ${h.notes?`<p style="margin:0;font-size:0.82rem;color:var(--ink-secondary);line-height:1.45;">${e(h.notes)}</p>`:""}
                            <div style="margin-top:auto;padding-top:10px;border-top:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                              <span style="font-size:0.8rem;font-weight:700;display:inline-flex;align-items:center;gap:5px;color:var(--ink);">
                                ${i.phone} ${e(h.phone)}
                              </span>
                              ${m?`<button class="btn btn-danger-outline btn-sm" data-del-listing="${e(h.id)}">Remove</button>`:`<button class="btn btn-primary btn-sm" data-open-deal="${e(h.id)}">Make a Deal</button>`}
                            </div>
                          </article>`}).join("")}
                  </div>`}
          `:n.user?(s.deals||[]).length===0?'<div class="empty-state"><h3>No deals yet</h3><p>Browse the Farmer &amp; Dealer contact board and propose your first mandi-rate deal.</p><button class="btn btn-primary btn-sm" data-trade-tab="board">Open Contact Board</button></div>':(s.deals||[]).map(h=>{let m=h.status==="proposed"&&h.counterpartyId===n.user.uid,g=h.status==="accepted"&&h.paymentStatus!=="paid";return`
                  <article class="order-card">
                    <div class="order-card-head">
                      <div>
                        <span class="mono-id">${e(h.id)}</span> \xB7 <strong>${e(h.commodityName)}</strong> (${h.quantityKg} kg @ \u20B9${h.offeredPricePerKg}/kg)
                        <div style="font-size:0.78rem;color:var(--ink-muted);">
                          ${e(h.initiatorName)} (${e(h.initiatorRole)}) \u21C4 ${e(h.counterpartyName)} (${e(h.counterpartyRole)}) \xB7 ${e(h.mandi)}, ${e(h.state)}
                        </div>
                      </div>
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                        <span class="status-pill ${h.status==="settled"?"paid":h.status==="accepted"?"":h.status==="rejected"?"err":"amber"}">${e(h.status.toUpperCase())}</span>
                        <strong>${t(h.totalAmount)}</strong>
                      </div>
                    </div>
                    ${h.message?`<p style="font-size:0.84rem;color:var(--ink-secondary);margin:10px 0;">\u201C${e(h.message)}\u201D</p>`:""}
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-top:10px;">
                      <span style="font-size:0.76rem;color:var(--ink-muted);">
                        ${h.transactionId?`Settled Ref: ${e(h.transactionId)} (${e(h.maskedPayment)})`:`Created ${e(r(h.createdAt))} \xB7 Mandi ref \u20B9${h.marketModalPerKg||h.offeredPricePerKg}/kg`}
                      </span>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        ${m?`<button class="btn btn-primary btn-sm" data-deal-respond="${e(h.id)}" data-action="accept">Accept Deal</button>
                               <button class="btn btn-danger-outline btn-sm" data-deal-respond="${e(h.id)}" data-action="reject">Decline</button>`:""}
                        ${g?`<button class="btn btn-accent btn-sm" data-open-pay-deal="${e(h.id)}">Pay Securely \u2022 ${t(h.totalAmount)}</button>`:""}
                      </div>
                    </div>
                  </article>`}).join(""):'<div class="empty-state"><h3>Sign in to view your deals &amp; payments</h3><p>Manage incoming offers, notifications, and secure settlement receipts.</p><button class="btn btn-primary" data-nav="login">Login with Google</button></div>'}
    </section>
  `}function Yp({state:n,esc:e,formatINR:t,ICONS:r}){let i=n.mandi,s=n.trade,a=i.states||[],c="";if(i.editingRate){let u=i.editingRate;c+=`
      <div class="overlay-backdrop center" id="mandi-edit-backdrop">
        <div class="modal-card" role="dialog" aria-label="Update Daily Mandi Rate">
          <button class="modal-close" id="btn-close-mandi-edit">${r.x}</button>
          <h2 style="font-family:var(--font-display);margin:0 0 4px;">Update Today\u2019s Mandi Rate</h2>
          <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 18px;">
            <strong>${e(u.commodityName)}</strong> \xB7 ${e(i.mandi)}, ${e(i.district)}, ${e(i.state)}
          </p>
          <form id="form-update-mandi" class="form-grid">
            <div class="form-field">
              <label for="mp-min">Min Price (\u20B9/Quintal)</label>
              <input id="mp-min" type="number" min="1" required value="${e(u.minPrice)}" />
            </div>
            <div class="form-field">
              <label for="mp-modal">Modal Price (\u20B9/Quintal)</label>
              <input id="mp-modal" type="number" min="1" required value="${e(u.modalPrice)}" />
            </div>
            <div class="form-field">
              <label for="mp-max">Max Price (\u20B9/Quintal)</label>
              <input id="mp-max" type="number" min="1" required value="${e(u.maxPrice)}" />
            </div>
            <div class="form-field">
              <label for="mp-role">Updating As</label>
              <select id="mp-role">
                <option value="Farmer">Farmer</option>
                <option value="Dealer">Dealer</option>
                <option value="Mandi Reporter">Mandi Reporter</option>
              </select>
            </div>
            <div class="form-field full">
              <span style="font-size:0.78rem;color:var(--ink-muted);">1 Quintal = 100 kg. Rule: Min \u2264 Modal \u2264 Max. Updating saves live for this mandi &amp; sends a confirmation notification.</span>
            </div>
            <div class="form-field full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btn-cancel-mandi-edit">Cancel</button>
              <button type="submit" class="btn btn-primary btn-sm">Save Today\u2019s Price</button>
            </div>
          </form>
        </div>
      </div>
    `}if(s.postOpen){let u=i.state||a[0]||"Maharashtra",h=Object.keys(i.locations[u]&&i.locations[u].districts||{}),m=h[0]||"",g=i.locations[u]&&i.locations[u].districts&&i.locations[u].districts[m]||[];c+=`
      <div class="overlay-backdrop center" id="post-listing-backdrop">
        <div class="modal-card" role="dialog" aria-label="Post Produce Listing">
          <button class="modal-close" id="btn-close-post-listing">${r.x}</button>
          <h2 style="font-family:var(--font-display);margin:0 0 4px;">Post Farmer / Dealer Contact</h2>
          <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 18px;">Share your vegetable or fruit lot so dealers &amp; farmers can make fair deals based on today\u2019s mandi price.</p>
          <form id="form-post-listing" class="form-grid">
            <div class="form-field">
              <label for="pl-role">I am a</label>
              <select id="pl-role">
                <option value="farmer">Farmer (Selling Produce)</option>
                <option value="dealer">Dealer (Buying Bulk)</option>
              </select>
            </div>
            <div class="form-field">
              <label for="pl-commodity">Vegetable / Fruit</label>
              <select id="pl-commodity">
                ${(i.commodities||[]).map(b=>`<option value="${e(b.id)}">${e(b.name)} (${e(b.hindiName)})</option>`).join("")}
              </select>
            </div>
            <div class="form-field">
              <label for="pl-name">Contact Name</label>
              <input id="pl-name" type="text" required value="${e(n.profile?.displayName||n.user?.displayName||"")}" />
            </div>
            <div class="form-field">
              <label for="pl-phone">Mobile Number</label>
              <input id="pl-phone" type="tel" required placeholder="9876543210" value="${e(n.profile?.phone||"")}" />
            </div>
            <div class="form-field">
              <label for="pl-state">State / UT</label>
              <select id="pl-state">
                ${a.map(b=>`<option value="${e(b)}" ${b===u?"selected":""}>${e(b)}</option>`).join("")}
              </select>
            </div>
            <div class="form-field">
              <label for="pl-district">District</label>
              <select id="pl-district">
                ${h.map(b=>`<option value="${e(b)}">${e(b)}</option>`).join("")}
              </select>
            </div>
            <div class="form-field full">
              <label for="pl-mandi">Mandi / Market Yard</label>
              <select id="pl-mandi">
                ${g.map(b=>`<option value="${e(b)}">${e(b)}</option>`).join("")}
              </select>
            </div>
            <div class="form-field">
              <label for="pl-qty">Quantity (kg)</label>
              <input id="pl-qty" type="number" min="10" required value="250" />
            </div>
            <div class="form-field">
              <label for="pl-price">Expected Rate (\u20B9/kg)</label>
              <input id="pl-price" type="number" step="0.5" min="1" required value="26" />
            </div>
            <div class="form-field">
              <label for="pl-grade">Quality Grade</label>
              <select id="pl-grade">
                <option value="Grade A">Grade A</option>
                <option value="Organic Premium">Organic Premium</option>
                <option value="Export Quality">Export Quality</option>
                <option value="Grade B">Grade B</option>
              </select>
            </div>
            <div class="form-field full">
              <label for="pl-notes">Notes (harvest date, packing, pickup)</label>
              <textarea id="pl-notes" placeholder="Fresh morning harvest, crates available at mandi gate."></textarea>
            </div>
            <div class="form-field full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btn-cancel-post-listing">Cancel</button>
              <button type="submit" class="btn btn-primary btn-sm">Publish Listing</button>
            </div>
          </form>
        </div>
      </div>
    `}if(s.dealListing){let u=s.dealListing,h=Math.min(100,u.quantityKg);c+=`
      <div class="overlay-backdrop center" id="deal-modal-backdrop">
        <div class="modal-card" role="dialog" aria-label="Propose Deal">
          <button class="modal-close" id="btn-close-deal-modal">${r.x}</button>
          <h2 style="font-family:var(--font-display);margin:0 0 4px;">Make a Market-Rate Deal</h2>
          <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 16px;">
            With <strong>${e(u.contactName)}</strong> \xB7 ${e(u.commodityName)} (${e(u.mandi)})
          </p>
          <div style="background:var(--sage-soft);padding:10px 14px;border-radius:var(--radius-sm);font-size:0.82rem;color:var(--forest);margin-bottom:16px;">
            Asking: <strong>\u20B9${u.pricePerKg}/kg</strong> \xB7 Today\u2019s Mandi Modal Rate: <strong>\u20B9${u.marketModalPerKg}/kg</strong> \xB7 Available: <strong>${u.quantityKg} kg</strong>
          </div>
          <form id="form-propose-deal" class="form-grid">
            <div class="form-field">
              <label for="dl-qty">Deal Quantity (kg)</label>
              <input id="dl-qty" type="number" min="5" max="${u.quantityKg}" required value="${h}" />
            </div>
            <div class="form-field">
              <label for="dl-price">Your Offer Price (\u20B9/kg)</label>
              <input id="dl-price" type="number" step="0.5" min="1" required value="${u.pricePerKg}" />
            </div>
            <div class="form-field full">
              <label for="dl-message">Message to ${u.role==="farmer"?"Farmer":"Dealer"}</label>
              <textarea id="dl-message" placeholder="Ready for immediate pickup at mandi with instant UPI/bank settlement."></textarea>
            </div>
            <div class="form-field full" style="background:var(--surface-soft);padding:12px;border-radius:var(--radius-sm);">
              <div style="display:flex;justify-content:space-between;font-size:0.9rem;">
                <span>Estimated Deal Value</span>
                <strong id="dl-estimate">${t(h*u.pricePerKg)}</strong>
              </div>
              <span style="font-size:0.74rem;color:var(--ink-muted);">Both parties immediately receive a notification once the deal is placed.</span>
            </div>
            <div class="form-field full" style="flex-direction:row;justify-content:flex-end;gap:10px;">
              <button type="button" class="btn btn-outline btn-sm" id="btn-cancel-deal-modal">Cancel</button>
              <button type="submit" class="btn btn-primary btn-sm">Send Deal Offer</button>
            </div>
          </form>
        </div>
      </div>
    `}if(s.payDeal){let u=s.payDeal;c+=`
      <div class="overlay-backdrop center" id="pay-deal-backdrop">
        <div class="modal-card" role="dialog" aria-label="Secure Deal Payment">
          <button class="modal-close" id="btn-close-pay-deal">${r.x}</button>
          <h2 style="font-family:var(--font-display);margin:0 0 4px;">Secure Deal Settlement</h2>
          <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0 0 16px;">
            Deal <span class="mono-id">${e(u.id)}</span> \xB7 ${u.quantityKg} kg ${e(u.commodityName)} @ \u20B9${u.offeredPricePerKg}/kg = <strong>${t(u.totalAmount)}</strong>
          </p>
          <div class="payment-methods">
            <button type="button" class="pay-option ${s.payMethod==="upi"?"active":""}" data-deal-pay-method="upi">
              ${r.smartphone}<div><strong>UPI</strong><span>Instant Settlement</span></div>
            </button>
            <button type="button" class="pay-option ${s.payMethod==="card"?"active":""}" data-deal-pay-method="card">
              ${r.card}<div><strong>Card</strong><span>Visa / RuPay</span></div>
            </button>
            <button type="button" class="pay-option ${s.payMethod==="netbanking"?"active":""}" data-deal-pay-method="netbanking">
              ${r.bank}<div><strong>Net Banking</strong><span>NEFT / IMPS</span></div>
            </button>
            <button type="button" class="pay-option ${s.payMethod==="cod"?"active":""}" data-deal-pay-method="cod">
              ${r.cash}<div><strong>Pay at Mandi</strong><span>Weighing Settlement</span></div>
            </button>
          </div>
          ${s.payMethod==="upi"?`<div class="form-field"><label for="dp-upi">UPI ID</label><input id="dp-upi" type="text" placeholder="dealer@okaxis" value="${e(s.payUpi)}" /></div>`:s.payMethod==="card"?`<div class="form-grid">
                  <div class="form-field full"><label for="dp-card-num">Card Number (only last 4 stored)</label><input id="dp-card-num" type="text" maxlength="19" placeholder="4532 1122 3344 5566" value="${e(s.payCardNum)}" /></div>
                  <div class="form-field"><label for="dp-card-exp">Expiry (MM/YY)</label><input id="dp-card-exp" type="text" maxlength="5" placeholder="08/29" value="${e(s.payCardExp)}" /></div>
                  <div class="form-field"><label for="dp-card-cvv">CVV</label><input id="dp-card-cvv" type="password" maxlength="4" placeholder="123" value="${e(s.payCardCvv)}" /></div>
                </div>`:s.payMethod==="netbanking"?`<div class="form-field"><label for="dp-bank">Select Bank</label><select id="dp-bank">${["HDFC Bank","ICICI Bank","State Bank of India","Axis Bank","Punjab National Bank"].map(h=>`<option value="${e(h)}" ${s.payBank===h?"selected":""}>${e(h)}</option>`).join("")}</select></div>`:`<div class="alert-banner success">Confirm weighing at ${e(u.mandi)} before paying ${t(u.totalAmount)}.</div>`}
          ${s.payError?`<div class="alert-banner error">${e(s.payError)}</div>`:""}
          <button class="btn btn-primary btn-block" id="btn-submit-deal-pay" style="margin-top:16px;" ${s.payProcessing?"disabled":""}>
            ${s.payProcessing?"Verifying settlement\u2026":`Settle ${t(u.totalAmount)} Securely`}
          </button>
        </div>
      </div>
    `}return c}function Jp({p:n,qtyCount:e,esc:t,formatINR:r,ICONS:i}){let s=Array.isArray(n.varieties)?n.varieties.length:0,a=s?Math.min(...n.varieties.map(h=>Number(h.price))):Number(n.price),c=s?Math.max(...n.varieties.map(h=>Number(h.mrp||h.price))):Number(n.mrp||n.price),u=c>a?Math.round((c-a)/c*100):0;return`
    <article class="product-card" data-open-product="${t(n.id)}" style="cursor:pointer;">
      <div class="product-media">
        <img src="${t(n.image)}" alt="${t(n.name)}" loading="lazy" />
        <div class="product-tag-row">
          <span class="tag-pill">${s>1?`${s} Varieties`:t(n.badge||"Fresh")}</span>
          ${u>0?`<span class="tag-pill discount">Up to ${u}% OFF</span>`:""}
        </div>
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>${t(n.categoryLabel)}</span>
          <span class="rating-pill">${i.star} ${Number(n.rating||4.7).toFixed(1)}</span>
        </div>
        <h3 class="product-title">${t(n.name)}</h3>
        <div class="product-sub">${t(n.unit)} \xB7 ${n.isOrganic?"Organic options":"Farm fresh"}</div>
        <div class="product-footer">
          <div class="price-stack">
            <span class="price-now">${s>1?`From ${r(a)}`:r(a)}</span>
          </div>
          <button type="button" class="add-btn" data-open-product="${t(n.id)}">
            ${e>0?`${e} in Bag`:s>1?"Choose Variety":"+ Add"}
          </button>
        </div>
      </div>
    </article>
  `}function Xp({state:n,esc:e,formatINR:t,ICONS:r}){let i=n.selectedProduct;if(!i)return"";let s=Array.isArray(i.varieties)&&i.varieties.length?i.varieties:[{varietyId:"",name:i.name,origin:i.origin,tasteNote:i.description,unit:i.unit,price:i.price,mrp:i.mrp,isOrganic:i.isOrganic,badge:i.badge}],a=(c,u)=>{let h=n.cart.find(m=>m.productId===c&&(m.varietyId||"")===(u||""));return h?h.qty:0};return`
    <div class="overlay-backdrop center" id="product-backdrop">
      <div class="modal-card variety-modal" role="dialog" aria-label="${e(i.name)} Varieties">
        <button class="modal-close" id="btn-modal-close" aria-label="Close modal">${r.x}</button>
        <div class="variety-head">
          <img src="${e(i.image)}" alt="${e(i.name)}" />
          <div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="status-pill">${i.group==="fruit"?"Fresh Fruit":"Fresh Vegetable"}</span>
              <span class="status-pill amber">${s.length} Varieties Available</span>
            </div>
            <h2 style="font-family:var(--font-display);font-size:1.65rem;margin:0 0 4px;">${e(i.name)}</h2>
            <p style="font-size:0.86rem;color:var(--ink-secondary);margin:0;">${e(i.description)}</p>
            <div style="font-size:0.78rem;color:var(--forest);margin-top:8px;"><strong>Nutrition:</strong> ${e(i.nutrition||"Fresh vitamins & minerals")}</div>
          </div>
        </div>

        <h3 style="font-size:0.92rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted);margin:18px 0 10px;">Select Variety</h3>
        <div class="variety-list">
          ${s.map(c=>{let u=a(i.id,c.varietyId),h=c.mrp>c.price?Math.round((c.mrp-c.price)/c.mrp*100):0;return`
                <div class="variety-row">
                  <div class="variety-thumb-wrap">
                    <img class="variety-thumb" src="${e(c.image||i.image)}" alt="${e(c.name)}" loading="lazy" onerror="this.onerror=null;this.src='${e(i.image)}';" />
                  </div>
                  <div class="variety-info">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                      <strong style="font-size:0.94rem;">${e(c.name)}</strong>
                      ${c.isOrganic?'<span class="tag-pill" style="font-size:0.64rem;padding:2px 7px;background:var(--sage-soft);">Organic</span>':""}
                      ${c.badge?`<span class="status-pill" style="font-size:0.66rem;padding:2px 7px;">${e(c.badge)}</span>`:""}
                    </div>
                    <div style="font-size:0.78rem;color:var(--ink-secondary);margin-top:2px;">${e(c.tasteNote)}</div>
                    <div style="font-size:0.73rem;color:var(--ink-muted);margin-top:2px;">${e(c.origin)} \xB7 ${e(c.unit)}</div>
                  </div>
                  <div class="variety-price-col">
                    <div class="price-stack">
                      <span class="price-now" style="font-size:1.05rem;">${t(c.price)}</span>
                      ${c.mrp>c.price?`<span class="price-mrp" style="font-size:0.76rem;">${t(c.mrp)}</span>`:""}
                    </div>
                    ${h>0?`<span style="font-size:0.68rem;color:var(--accent);font-weight:700;">Save ${h}%</span>`:""}
                    ${u===0?`<button type="button" class="add-btn" data-add-var="${e(i.id)}|${e(c.varietyId)}">+ Add</button>`:`<div class="qty-stepper" style="height:34px;">
                            <button type="button" data-dec-var="${e(i.id)}|${e(c.varietyId)}" style="height:34px;width:28px;">\u2212</button>
                            <span>${u}</span>
                            <button type="button" data-add-var="${e(i.id)}|${e(c.varietyId)}" style="height:34px;width:28px;">+</button>
                          </div>`}
                  </div>
                </div>`}).join("")}
        </div>
        <div style="margin-top:18px;display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-modal-done">Continue Browsing</button>
          <button type="button" class="btn btn-primary btn-sm" id="btn-modal-open-cart">View Basket</button>
        </div>
      </div>
    </div>
  `}function Zp({o:n,esc:e,formatINR:t,formatTime:r,ICONS:i}){let s=["Confirmed","Packed","Picked Up","Out for Delivery","Delivered"],a=n.status==="Cancelled",c=s.indexOf(n.status),u=!a&&c>=0&&c<s.length-1,h=!a&&["Confirmed","Packed"].includes(n.status),m=n.paymentStatus==="paid"?"Paid":n.paymentStatus==="refund_initiated"?"Refund Initiated":n.paymentStatus==="cancelled"?"Cancelled":"Pay on Delivery";return`
    <section class="container" style="padding-top:24px;">
      <div class="card" style="max-width:860px;margin:0 auto;">
        <div style="text-align:center;margin-bottom:20px;">
          <div style="width:58px;height:58px;border-radius:50%;background:${a?"var(--danger-soft)":"var(--success-soft)"};color:${a?"var(--danger)":"var(--success)"};display:grid;place-items:center;margin:0 auto 12px;">
            ${a?i.x:i.check}
          </div>
          <h1 style="font-family:var(--font-display);font-size:1.95rem;margin:0 0 6px;">${a?"Order Cancelled":`Order ${e(n.status)}!`}</h1>
          <p style="color:var(--ink-secondary);margin:0;">
            ${a?"Your cancellation & refund update has been logged.":"Live tracking, delivery partner details, invoice & support are all right here."}
          </p>
        </div>

        <div class="order-meta-strip">
          <div><div class="meta-lbl">ORDER ID</div><div class="mono-id">${e(n.id)}</div></div>
          <div><div class="meta-lbl">PAYMENT REF</div><div class="mono-id">${e(n.transactionId)}</div></div>
          <div><div class="meta-lbl">STATUS</div><span class="status-pill ${n.paymentStatus==="paid"?"paid":a?"err":"amber"}">${e(m)}</span></div>
          ${n.deliveryOtp&&!a?`<div><div class="meta-lbl">DELIVERY OTP</div><div class="mono-id" style="color:var(--forest);font-size:1.05rem;">${e(n.deliveryOtp)}</div></div>`:""}
        </div>

        ${a?`<div class="alert-banner error" style="margin:14px 0;">Cancelled Reason: ${e(n.cancelReason||"Cancelled by customer")}. ${n.paymentStatus==="refund_initiated"?`Refund of ${t(n.total)} initiated (3\u20135 business days).`:""}</div>`:`<div class="track-stepper five">
                ${s.map((g,b)=>`<div class="track-step ${b<c?"done":b===c?"current":""}">${g}</div>`).join("")}
              </div>`}

        ${n.deliveryPartner&&!a?`<div class="partner-card">
                <div>
                  <strong style="display:block;">Delivery Partner: ${e(n.deliveryPartner.name)}</strong>
                  <span style="font-size:0.8rem;color:var(--ink-secondary);">${e(n.deliveryPartner.vehicle)} \xB7 Contact: ${e(n.deliveryPartner.phone)} \xB7 Slot: ${e(n.deliverySlot)}</span>
                </div>
                <span class="status-pill">Share OTP ${e(n.deliveryOtp||"\u2014")}</span>
              </div>`:""}

        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:18px 0;" class="no-print">
          ${u?`<button class="btn btn-primary btn-sm" data-advance-order="${e(n.id)}">Update Status \u2192 ${e(s[c+1])}</button>`:""}
          <button class="btn btn-outline btn-sm" data-reorder-order="${e(n.id)}">Reorder All Items</button>
          <button class="btn btn-outline btn-sm" onclick="window.print()">Print Invoice</button>
          ${h?`<button class="btn btn-danger-outline btn-sm" data-cancel-order="${e(n.id)}">Cancel Order</button>`:""}
        </div>

        <h3 style="font-size:0.98rem;margin:18px 0 8px;">Itemized Tax Invoice</h3>
        <div class="data-table-wrap">
          <table class="data-table">
            <thead><tr><th>Item &amp; Variety</th><th>Unit</th><th>Qty</th><th>Rate</th><th style="text-align:right;">Total</th></tr></thead>
            <tbody>
              ${(n.items||[]).map(g=>`<tr>
                    <td><strong>${e(g.name)}</strong></td>
                    <td>${e(g.unit||"")}</td>
                    <td>${g.qty}</td>
                    <td>${t(g.price)}</td>
                    <td style="text-align:right;">${t(g.lineTotal||g.price*g.qty)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div style="max-width:310px;margin-left:auto;margin-top:12px;">
          <div class="summary-row"><span>Subtotal</span><span>${t(n.subtotal)}</span></div>
          ${n.discount>0?`<div class="summary-row savings"><span>Discount</span><span>\u2212${t(n.discount)}</span></div>`:""}
          <div class="summary-row"><span>Delivery</span><span>${n.deliveryFee===0?"FREE":t(n.deliveryFee)}</span></div>
          <div class="summary-row total"><span>Total Paid</span><span>${t(n.total)}</span></div>
        </div>

        ${Array.isArray(n.statusHistory)&&n.statusHistory.length>0?`<div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--line);">
                <h3 style="font-size:0.94rem;margin:0 0 10px;">Timeline History</h3>
                <div class="timeline-list">
                  ${n.statusHistory.map(g=>`<div class="timeline-row">
                        <strong>${e(g.status)}</strong>
                        <span>${e(g.note||"")}</span>
                        <time>${e(r(g.at))}</time>
                      </div>`).join("")}
                </div>
              </div>`:""}

        <div class="post-order-grid no-print">
          <div class="card" style="box-shadow:none;background:var(--surface-soft);">
            <h3 style="font-size:0.96rem;margin:0 0 8px;">Rate Your Order</h3>
            ${n.rating?`<div class="status-pill paid">Rated ${n.rating}/5 \u2605</div><p style="font-size:0.82rem;color:var(--ink-secondary);margin:8px 0 0;">${e(n.reviewComment||"Thank you for rating!")}</p>`:`<form id="form-order-review" data-order-id="${e(n.id)}" style="display:grid;gap:8px;">
                    <select id="rv-stars" style="height:38px;border-radius:8px;border:1px solid var(--line-strong);padding:0 10px;background:#fff;">
                      <option value="5">5 Stars \u2014 Super Fresh</option>
                      <option value="4">4 Stars \u2014 Good Quality</option>
                      <option value="3">3 Stars \u2014 Average</option>
                      <option value="2">2 Stars \u2014 Below Expected</option>
                      <option value="1">1 Star \u2014 Issue with Quality</option>
                    </select>
                    <input id="rv-comment" type="text" placeholder="Share feedback on freshness or delivery\u2026" style="height:38px;border-radius:8px;border:1px solid var(--line-strong);padding:0 10px;background:#fff;" />
                    <button type="submit" class="btn btn-primary btn-sm">Submit Review</button>
                  </form>`}
          </div>

          <div class="card" style="box-shadow:none;background:var(--surface-soft);">
            <h3 style="font-size:0.96rem;margin:0 0 8px;">Need Help?</h3>
            <form id="form-order-support" data-order-id="${e(n.id)}" style="display:grid;gap:8px;">
              <input id="sup-issue" type="text" placeholder="Missing item, damaged pack, refund help\u2026" style="height:38px;border-radius:8px;border:1px solid var(--line-strong);padding:0 10px;background:#fff;" required />
              <button type="submit" class="btn btn-outline btn-sm">Raise Support Ticket</button>
            </form>
            ${Array.isArray(n.supportTickets)&&n.supportTickets.length>0?`<div style="margin-top:10px;display:grid;gap:6px;">
                    ${n.supportTickets.map(g=>`<div style="font-size:0.76rem;background:#fff;border:1px solid var(--line);border-radius:8px;padding:7px 10px;"><strong>${e(g.id)}</strong> (${e(g.status)}): ${e(g.issue)}</div>`).join("")}
                  </div>`:""}
          </div>
        </div>

        <div style="margin-top:22px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap;" class="no-print">
          <button class="btn btn-primary" data-nav="home">Continue Shopping</button>
          <button class="btn btn-outline" data-nav="profile" data-tab="orders">All Orders</button>
          <button class="btn btn-outline" data-nav="notifications">Notifications</button>
        </div>
      </div>
    </section>
  `}function em({state:n,esc:e,formatINR:t,formatTime:r}){let i=n.admin;return i?`
    <div style="display:grid;gap:18px;">
      <div class="alert-banner ${i.emailConfigured?"success":""}">
        <strong>Owner Login Email Alert: ${e(i.adminEmail)}</strong>
        <span>
          ${i.emailConfigured?"Real email notifications are ACTIVE via Resend for every user login.":"In-app Admin Login Alerts are LIVE! To send real emails directly to your Gmail inbox, add the RESEND_API_KEY environment variable on your server."}
        </span>
      </div>

      <div class="stat-mini-grid" style="grid-template-columns:repeat(3,1fr);">
        <div class="stat-mini"><strong>${i.counts.users}</strong><span>Real Registered Users</span></div>
        <div class="stat-mini"><strong>${i.counts.logins}</strong><span>Login Events Logged</span></div>
        <div class="stat-mini"><strong>${i.counts.orders}</strong><span>Total Store Orders</span></div>
      </div>

      <div class="card data-table-wrap">
        <h3 style="margin:0 0 12px;">Recent Login Alerts</h3>
        <table class="data-table">
          <thead><tr><th>User</th><th>Email</th><th>Type</th><th>Email Alert</th><th>Time</th></tr></thead>
          <tbody>
            ${(i.loginLogs||[]).map(s=>`<tr>
                  <td><strong>${e(s.displayName)}</strong></td>
                  <td>${e(s.email)}</td>
                  <td><span class="status-pill ${s.isNewUser?"paid":""}">${s.isNewUser?"New Signup":"Login"}</span></td>
                  <td>${e(s.emailStatus)}</td>
                  <td>${e(r(s.loginAt))}</td>
                </tr>`).join("")}
          </tbody>
        </table>
      </div>

      <div class="card data-table-wrap">
        <h3 style="margin:0 0 12px;">Registered Users</h3>
        <table class="data-table">
          <thead><tr><th>Name</th><th>Email</th><th>City</th><th>Logins</th><th>Last Active</th></tr></thead>
          <tbody>
            ${(i.users||[]).map(s=>`<tr>
                  <td><strong>${e(s.displayName)}</strong></td>
                  <td>${e(s.email)}</td>
                  <td>${e(s.city||"\u2014")}</td>
                  <td>${Number(s.loginCount||1)}</td>
                  <td>${e(r(s.lastLoginAt||s.createdAt))}</td>
                </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `:'<div class="empty-state"><h3>Loading admin login alerts &amp; real users\u2026</h3></div>'}var $={leaf:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',home:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',search:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',bell:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',bag:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',user:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',logout:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>',login:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>',star:'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',truck:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',shield:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>',spark:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',check:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',x:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',card:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>',smartphone:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',bank:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>',cash:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>',trash:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',code:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',google:'<svg width="19" height="19" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.4H12v4.6h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A11.9 11.9 0 0 0 12 0 12 12 0 0 0 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/></svg>',package:'<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',tag:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>',chart:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" x2="12" y1="20" y2="10"/><line x1="18" x2="18" y1="20" y2="4"/><line x1="6" x2="6" y1="20" y2="16"/></svg>',handshake:'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/></svg>',phone:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',pin:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>'},ti=["Morning (7:00 \u2013 10:00 AM)","Midday (12:00 \u2013 3:00 PM)","Evening (5:00 \u2013 8:00 PM)"],tm=["Confirmed","Packed","Picked Up","Out for Delivery","Delivered"],f={route:"home",authReady:!1,user:null,profile:null,isAdmin:!1,admin:null,gatewayMode:"gateway_test",authError:null,showOpenInBrowser:!1,pendingAction:null,categories:[],products:[],loadingProducts:!0,search:"",groupFilter:"all",category:"all",organicOnly:!1,sort:"featured",cart:[],cartOpen:!1,promoCode:"",promoError:"",notifications:[],notifFilter:"all",notifOpen:!1,accountMenuOpen:!1,orders:[],payments:[],activeReceipt:null,profileTab:"details",selectedProduct:null,mandi:{loaded:!1,loading:!1,states:[],locations:{},commodities:[],state:"Maharashtra",district:"Nashik",mandi:"Lasalgaon Onion APMC",category:"all",search:"",rates:[],editingRate:null},trade:{tab:"board",roleFilter:"all",stateFilter:"all",commodityFilter:"all",listings:[],deals:[],loading:!1,postOpen:!1,dealListing:null,payDeal:null,payMethod:"upi",payUpi:"",payCardNum:"",payCardExp:"",payCardCvv:"",payBank:"HDFC Bank",payError:"",payProcessing:!1},checkout:{name:"",phone:"",street:"",city:"",pincode:"",slot:ti[0],method:"upi",upiId:"",cardNumber:"",cardExpiry:"",cardCvv:"",cardBrand:"Visa",bank:"HDFC Bank",processing:!1,error:""},apiLab:{loading:!1,results:[],selected:null}},oo=null,ao=null,Zl=null;function k(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ie(n){return"\u20B9"+Math.round(Number(n||0)).toLocaleString("en-IN")}function ni(n){if(!n)return"";let e=new Date(n);return Number.isNaN(e.getTime())?"":e.toLocaleString("en-IN",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}function q(n,e="ok"){let t=document.getElementById("toast-root");if(!t)return;let r=document.createElement("div");r.className=`toast ${e==="error"?"error":""}`,r.textContent=n,t.appendChild(r),setTimeout(()=>{r.style.opacity="0",r.style.transition="opacity 0.2s",setTimeout(()=>r.remove(),220)},3e3)}async function Z(n,e={}){let t={"Content-Type":"application/json",...e.headers||{}};if(Ge.currentUser){let c=await Ge.currentUser.getIdToken();t.Authorization=`Bearer ${c}`}let r=performance.now(),i=await fetch(n,{...e,headers:t}),s=Math.round(performance.now()-r),a={};try{a=await i.json()}catch{a={}}return{ok:i.ok,status:i.status,latency:s,data:a}}function uo(){let n=f.cart.reduce((c,u)=>c+Number(u.price)*Number(u.qty),0),e=0,t=f.promoCode.trim().toUpperCase();t==="FRESH10"&&n>=150?e=Math.min(Math.round(n*.1),150):t==="MANDI50"&&n>=299&&(e=50);let r=Math.max(0,n-e),i=r===0||r>=299?0:29,s=r+i,a=f.cart.reduce((c,u)=>c+Number(u.qty),0);return{subtotal:n,discount:e,deliveryFee:i,total:s,itemCount:a,validPromo:e>0?t:""}}function tu(){oo&&(oo(),oo=null),ao&&(ao(),ao=null),Zl&&(Zl(),Zl=null)}function zb(n){tu();let e=ro(no(Yl,"notifications"),io("ownerId","==",n.uid));oo=so(e,r=>{f.notifications=r.docs.map(i=>({id:i.id,...i.data()})).sort((i,s)=>String(s.createdAt).localeCompare(String(i.createdAt))),D()},r=>Xl(r,Jl.LIST,"notifications"));let t=ro(no(Yl,"orders"),io("ownerId","==",n.uid));ao=so(t,r=>{if(f.orders=r.docs.map(i=>({id:i.id,...i.data()})).sort((i,s)=>String(s.createdAt).localeCompare(String(i.createdAt))),f.activeReceipt){let i=f.orders.find(s=>s.id===f.activeReceipt.id);i&&(f.activeReceipt=i)}D()},r=>Xl(r,Jl.LIST,"orders"))}async function Gb(){f.loadingProducts=!0;try{let[n,e,t]=await Promise.all([Z("/api/categories"),Z("/api/products"),Z("/api/payments/config")]);n.ok&&n.data.categories&&(f.categories=n.data.categories),e.ok&&e.data.products&&(f.products=e.data.products),t.ok&&t.data.mode&&(f.gatewayMode=t.data.mode)}catch{q("Could not load today\u2019s catalog. Please retry.","error")}finally{f.loadingProducts=!1,D()}}async function im(){if(!f.isAdmin||!Ge.currentUser)return;let n=await Z("/api/admin/overview");n.ok&&(f.admin=n.data,D())}async function sm(){if(!Ge.currentUser)return;let n=await Z("/api/auth/verify",{method:"POST"});n.ok&&n.data.profile&&(f.profile=n.data.profile,f.isAdmin=!!n.data.isAdmin,eu());let[e,t]=await Promise.all([Z("/api/cart"),Z("/api/payments")]);e.ok&&Array.isArray(e.data.items)&&(f.cart=e.data.items),t.ok&&Array.isArray(t.data.payments)&&(f.payments=t.data.payments),f.isAdmin&&im(),D()}function eu(){let n=f.profile||{};f.checkout.name=f.checkout.name||n.displayName||f.user?.displayName||"",f.checkout.phone=f.checkout.phone||n.phone||"",f.checkout.street=f.checkout.street||n.address||"",f.checkout.city=f.checkout.city||n.city||"",f.checkout.pincode=f.checkout.pincode||n.pincode||"",f.checkout.slot=n.preferredSlot||f.checkout.slot||ti[0]}var nm=null;function Hb(){Ge.currentUser&&(clearTimeout(nm),nm=setTimeout(async()=>{try{await Z("/api/cart",{method:"PUT",body:JSON.stringify({items:f.cart})})}catch{}},220))}async function Kb(n=null){f.authError=null,f.showOpenInBrowser=!1;let e=window.self!==window.top;try{let t=await Hp();if(q(`Welcome, ${t.user.displayName||"Customer"}!`),await sm(),f.pendingAction){let r=f.pendingAction;f.pendingAction=null,await r()}else n?be(n):f.route==="login"&&be("home")}catch(t){let r=t?.code||"";r==="auth/unauthorized-domain"?(f.showOpenInBrowser=!0,f.authError=`This domain (${window.location.hostname}) is not authorized for Google Sign-In yet. Add it in Firebase Console \u2192 Authentication \u2192 Settings \u2192 Authorized domains, OR sign in directly on the official FreshMandi URL below.`):e||["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(r)?(f.showOpenInBrowser=!0,f.authError="Google Sign-In popup was blocked or closed. Please allow popups or open in a new browser tab."):f.authError=t?.message||"Sign-in could not be completed. Please try again.",q("Sign-in needs attention.","error"),D()}}async function Wb(){try{tu(),await Kp(),f.user=null,f.profile=null,f.cart=[],f.notifications=[],f.orders=[],f.payments=[],f.activeReceipt=null,f.cartOpen=!1,f.notifOpen=!1,f.accountMenuOpen=!1,q("You have been logged out safely."),be("home")}catch{q("Could not log out right now.","error")}}function be(n){f.route=n,f.notifOpen=!1,f.accountMenuOpen=!1,n==="checkout"&&!f.user&&(f.route="login",f.pendingAction=()=>be("checkout")),(n==="profile"||n==="notifications")&&!f.user&&(f.route="login",f.pendingAction=()=>be(n)),window.location.hash!==`#${f.route}`&&history.replaceState(null,"",`#${f.route}`),f.route==="mandi"?co():f.route==="trade"&&co(!1).then(()=>en()),window.scrollTo({top:0,behavior:"smooth"}),D()}async function co(n=!0){if(!f.mandi.loaded){f.mandi.loading=!0;let e=await Z("/api/mandi/locations");if(e.ok&&e.data.states){f.mandi.states=e.data.states,f.mandi.locations=e.data.locations||{},f.mandi.commodities=e.data.commodities||[],f.mandi.loaded=!0,f.mandi.locations[f.mandi.state]||(f.mandi.state=e.data.states[0]);let t=Object.keys(f.mandi.locations[f.mandi.state]?.districts||{});t.includes(f.mandi.district)||(f.mandi.district=t[0]);let r=f.mandi.locations[f.mandi.state]?.districts?.[f.mandi.district]||[];r.includes(f.mandi.mandi)||(f.mandi.mandi=r[0])}f.mandi.loading=!1}n&&await ei()}async function ei(){f.mandi.loading=!0,D();let n=new URLSearchParams({state:f.mandi.state,district:f.mandi.district,mandi:f.mandi.mandi}),e=await Z(`/api/mandi/prices?${n.toString()}`);f.mandi.loading=!1,e.ok&&Array.isArray(e.data.rates)?f.mandi.rates=e.data.rates:q(e.data.error||"Could not load mandi rates.","error"),D()}async function en(){f.trade.loading=!0,D();let n=await Z("/api/trade/listings");if(f.trade.loading=!1,n.ok&&Array.isArray(n.data.listings)&&(f.trade.listings=n.data.listings),Ge.currentUser){let e=await Z("/api/deals");e.ok&&Array.isArray(e.data.deals)&&(f.trade.deals=e.data.deals)}D()}function Bn(n,e=1,t=""){if(!f.user){f.pendingAction=()=>Bn(n,e,t),q("Please sign in with Google to add items to your basket."),be("login");return}let r=f.products.find(m=>m.id===n);if(!r)return;let i=t&&Array.isArray(r.varieties)?r.varieties.find(m=>m.varietyId===t):null,s=i?i.varietyId:"",a=i?`${r.name} \u2014 ${i.name}`:r.name,c=i?i.unit:r.unit,u=Number(i?i.price:r.price),h=f.cart.findIndex(m=>m.productId===n&&(m.varietyId||"")===s);if(h===-1&&e>0)f.cart.push({productId:r.id,varietyId:s,name:a,unit:c,price:u,image:i&&i.image?i.image:r.image,qty:e}),q(`${a} added to basket`);else if(h!==-1){let m=f.cart[h].qty+e;m<=0?f.cart.splice(h,1):m<=25&&(f.cart[h].qty=m)}Hb(),D()}function Qb(n){return f.cart.filter(e=>e.productId===n).reduce((e,t)=>e+Number(t.qty||0),0)}function Yb(){let n=[...f.products];f.groupFilter!=="all"&&(n=n.filter(t=>t.group===f.groupFilter)),f.category!=="all"&&(n=n.filter(t=>t.category===f.category)),f.organicOnly&&(n=n.filter(t=>!!t.isOrganic));let e=f.search.trim().toLowerCase();return e&&(n=n.filter(t=>{let r=Array.isArray(t.varieties)?t.varieties.some(i=>String(i.name||"").toLowerCase().includes(e)||String(i.origin||"").toLowerCase().includes(e)):!1;return t.name.toLowerCase().includes(e)||(t.categoryLabel||"").toLowerCase().includes(e)||(t.origin||"").toLowerCase().includes(e)||r})),f.sort==="price_asc"?n.sort((t,r)=>t.price-r.price):Jb(f.sort)?n.sort((t,r)=>r.price-t.price):f.sort==="rating"?n.sort((t,r)=>(r.rating||0)-(t.rating||0)):n.sort((t,r)=>+!!r.isFeatured-+!!t.isFeatured||t.name.localeCompare(r.name)),n}function Jb(n){return n==="price_desc"}function Xb(){let n=f.notifications.filter(s=>!s.isRead).length,e=uo(),t=(f.profile?.displayName||f.user?.displayName||f.user?.email||"U")[0].toUpperCase(),r=f.profile?.photoURL||f.user?.photoURL||"",i=(f.profile?.displayName||f.user?.displayName||"Account").split(" ")[0];return`
    <div class="promo-bar">
      Morning harvest delivered in <strong>same-day slots</strong> \xB7 Free delivery above <strong>\u20B9299</strong> \xB7 Use code <strong>MANDI50</strong> for \u20B950 off
    </div>
    <header class="navbar">
      <div class="container nav-inner">
        <button class="brand" data-nav="home" aria-label="FreshMandi Home">
          <span class="brand-mark">${$.leaf}</span>
          <span class="brand-text">
            <span class="brand-name">FreshMandi</span>
            <span class="brand-tag">Farm to Table</span>
          </span>
        </button>

        <form class="nav-search" id="nav-search-form">
          ${$.search}
          <input id="nav-search-input" type="search" placeholder="Search tomato, cabbage, brinjal, mango, apple\u2026" value="${k(f.search)}" aria-label="Search vegetables and fruits" />
        </form>

        <nav class="nav-links" aria-label="Primary Navigation">
          <button class="nav-btn hide-mobile ${f.route==="home"?"active":""}" data-nav="home" id="btn-nav-home">
            ${$.home}<span>Home</span>
          </button>
          <button class="nav-btn hide-mobile ${f.route==="mandi"?"active":""}" data-nav="mandi" id="btn-nav-mandi">
            ${$.chart}<span>Mandi Bhav</span>
          </button>
          <button class="nav-btn hide-mobile ${f.route==="trade"?"active":""}" data-nav="trade" id="btn-nav-trade">
            ${$.handshake}<span>Farmer\u2013Dealer</span>
          </button>

          <div class="notif-wrap">
            <button class="nav-icon-btn" id="btn-notif-toggle" aria-label="Notifications">
              ${$.bell}
              ${n>0?`<span class="nav-badge">${n>9?"9+":n}</span>`:""}
            </button>
            ${f.notifOpen?`<div class="dropdown-panel">
                    <div class="dropdown-head">
                      <strong>Notifications ${n>0?`(${n})`:""}</strong>
                      ${n>0?'<button class="btn btn-ghost btn-sm" id="btn-read-all-dd">Mark all read</button>':""}
                    </div>
                    <div class="dropdown-list">
                      ${f.user?f.notifications.length===0?'<div style="padding:20px;text-align:center;color:var(--ink-muted);font-size:0.86rem;">No notifications yet.</div>':f.notifications.slice(0,5).map(s=>`
                            <button class="dropdown-item ${s.isRead?"":"unread"}" data-read-notif="${k(s.id)}">
                              <span class="notif-icon ${k(s.type)}" style="width:32px;height:32px;">${om(s.type)}</span>
                              <span style="flex:1;min-width:0;">
                                <strong style="display:block;font-size:0.82rem;margin-bottom:2px;">${k(s.title)}</strong>
                                <span style="display:block;font-size:0.76rem;color:var(--ink-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${k(s.message)}</span>
                              </span>
                            </button>`).join(""):`<div style="padding:20px;text-align:center;color:var(--ink-secondary);font-size:0.86rem;">
                              Sign in to receive live order &amp; delivery updates.
                              <div style="margin-top:12px;"><button class="btn btn-primary btn-sm" data-nav="login">Login</button></div>
                            </div>`}
                    </div>
                    <div class="dropdown-foot">
                      <button class="btn btn-ghost btn-sm btn-block" data-nav="notifications">View all notifications</button>
                    </div>
                  </div>`:""}
          </div>

          ${f.user?`<div class="account-wrap hide-mobile">
                  <button class="avatar-chip" id="btn-account-toggle" aria-label="Account menu">
                    ${r?`<img src="${k(r)}" alt="${k(i)}" referrerpolicy="no-referrer" />`:`<span class="avatar-fallback">${k(t)}</span>`}
                    <span>${k(i)}</span>
                  </button>
                  ${f.accountMenuOpen?`<div class="dropdown-panel narrow">
                          <div class="dropdown-head" style="flex-direction:column;align-items:flex-start;gap:2px;">
                            <strong>${k(f.profile?.displayName||f.user.displayName||"Customer")}</strong>
                            <span style="font-size:0.74rem;color:var(--ink-muted);word-break:break-all;">${k(f.user.email||"")}</span>
                          </div>
                          <button class="menu-item" data-nav="profile" data-tab="details">${$.user}<span>My Profile</span></button>
                          <button class="menu-item" data-nav="profile" data-tab="orders">${$.package}<span>My Orders</span></button>
                          <button class="menu-item" data-nav="notifications">${$.bell}<span>Notifications ${n?`(${n})`:""}</span></button>
                          <button class="menu-item" data-nav="api">${$.code}<span>API Tester</span></button>
                          <div class="menu-divider"></div>
                          <button class="menu-item danger" id="btn-logout-menu">${$.logout}<span>Logout</span></button>
                        </div>`:""}
                </div>`:`<button class="nav-btn hide-mobile ${f.route==="login"?"active":""}" data-nav="login" id="btn-nav-login">
                  ${$.login}<span>Login</span>
                </button>`}

          <button class="cart-btn" id="btn-cart-toggle" aria-label="Open Basket">
            ${$.bag}
            <span class="hide-mobile">Basket</span>
            <span class="cart-count-pill">${e.itemCount}</span>
          </button>
        </nav>
      </div>
    </header>
  `}function om(n){return n==="offer"?$.tag:n==="payment"?$.card:n==="delivery"?$.truck:n==="deal"?$.handshake:n==="mandi"?$.chart:$.package}function Zb(){let n=Yb(),e=n.filter(a=>a.group==="vegetable"),t=n.filter(a=>a.group==="fruit"),r=f.products.filter(a=>a.group==="vegetable").length||15,i=f.products.filter(a=>a.group==="fruit").length||15,s=f.categories.length?f.categories:[{id:"all",label:"All Produce",image:"/images/hero.jpg"}];return`
    <section class="hero-section">
      <div class="container">
        <div class="mobile-search-bar">
          ${$.search}
          <input id="mobile-search-input" type="search" placeholder="Search tomato, cabbage, mango, variety\u2026" value="${k(f.search)}" aria-label="Search produce" />
        </div>

        <div class="hero-grid">
          <div>
            <p class="hero-eyebrow">Harvested daily \xB7 Direct from partner farms</p>
            <h1 class="hero-title">Fresh vegetables &amp; orchard fruits, with every variety.</h1>
            <p class="hero-subtitle">Explore separate sections for Fresh Vegetables and Fresh Fruits. Click any item \u2014 like Mango, Apple, Tomato, or Brinjal \u2014 to compare and pick from authentic farm varieties.</p>
            <div class="hero-actions">
              <button class="btn btn-primary" data-jump-group="vegetable">Browse Vegetables (${r})</button>
              <button class="btn btn-accent" data-jump-group="fruit">Browse Fruits (${i})</button>
            </div>
            <div class="hero-metrics">
              <div class="hero-metric">
                <strong>${f.products.length||30}</strong>
                <span>Produce items</span>
              </div>
              <div class="hero-metric">
                <strong>100+</strong>
                <span>Farm varieties</span>
              </div>
              <div class="hero-metric">
                <strong>Free</strong>
                <span>Delivery over \u20B9299</span>
              </div>
            </div>
          </div>

          <div class="hero-media">
            <img src="/images/hero.jpg" alt="Baskets of farm-fresh vegetables and seasonal fruits" />
            <div class="hero-float-card">
              <div>
                <strong>Today\u2019s Freshness Drop</strong>
                <span>Alphonso Mango, Green Peas, Cabbage &amp; Crisp Apples</span>
              </div>
              <span class="hero-float-pill">Up to 25% off</span>
            </div>
          </div>
        </div>

        <div class="trust-strip">
          <div class="trust-card">
            <span class="trust-icon">${$.truck}</span>
            <div><strong>Same-Day Delivery</strong><span>Morning, midday &amp; evening slots</span></div>
          </div>
          <div class="trust-card">
            <span class="trust-icon">${$.leaf}</span>
            <div><strong>Rich Varieties</strong><span>Pick exact type, grade &amp; pack</span></div>
          </div>
          <div class="trust-card">
            <span class="trust-icon">${$.shield}</span>
            <div><strong>Online Gateway</strong><span>UPI, Card, Net Banking, Wallet &amp; COD</span></div>
          </div>
          <div class="trust-card">
            <span class="trust-icon">${$.spark}</span>
            <div><strong>Live Fulfillment</strong><span>5-step tracking, OTP &amp; easy cancel</span></div>
          </div>
        </div>

        <div class="section-head">
          <div>
            <h2>Shop by category</h2>
            <p>Separate categories for fresh vegetables and seasonal fruits.</p>
          </div>
        </div>
        <div class="category-grid">
          ${s.map(a=>`
            <button class="category-card ${f.category===a.id?"active":""}" data-category="${k(a.id)}">
              <img src="${k(a.image)}" alt="${k(a.label)}" loading="lazy" />
              <span>${k(a.label)}</span>
            </button>`).join("")}
        </div>

        <div id="catalog-anchor" class="catalog-toolbar">
          <div class="filter-chips">
            <button class="chip ${f.groupFilter==="all"&&f.category==="all"&&!f.organicOnly?"active":""}" data-group="all">All (${f.products.length})</button>
            <button class="chip ${f.groupFilter==="vegetable"?"active":""}" data-group="vegetable">Vegetables (${r})</button>
            <button class="chip ${f.groupFilter==="fruit"?"active":""}" data-group="fruit">Fruits (${i})</button>
            <button class="chip ${f.organicOnly?"active":""}" id="btn-organic-toggle">Organic Options</button>
          </div>
          <select class="sort-select" id="select-sort" aria-label="Sort produce">
            <option value="featured" ${f.sort==="featured"?"selected":""}>Sort: Featured</option>
            <option value="price_asc" ${f.sort==="price_asc"?"selected":""}>Price: Low to High</option>
            <option value="price_desc" ${f.sort==="price_desc"?"selected":""}>Price: High to Low</option>
            <option value="rating" ${f.sort==="rating"?"selected":""}>Highest Rated</option>
          </select>
        </div>

        ${f.loadingProducts?'<div class="empty-state"><h3>Loading morning harvest\u2026</h3><p>Fetching fresh varieties and prices.</p></div>':n.length===0?'<div class="empty-state"><h3>No matching produce found</h3><p>Try searching for \u201Ccabbage\u201D, \u201Cbrinjal\u201D, \u201Cpeas\u201D, \u201Cmango\u201D, or \u201Calphonso\u201D.</p><button class="btn btn-primary btn-sm" id="btn-reset-filters-empty">Show all produce</button></div>':`
              ${e.length>0?`<div id="section-vegetables" class="split-section-head">
                      <h2>Fresh Vegetables (${e.length})</h2>
                      <span style="font-size:0.82rem;color:var(--ink-muted);">Click any vegetable to see all varieties</span>
                    </div>
                    <div class="product-grid">${e.map(rm).join("")}</div>`:""}
              ${t.length>0?`<div id="section-fruits" class="split-section-head">
                      <h2>Fresh Fruits (${t.length})</h2>
                      <span style="font-size:0.82rem;color:var(--ink-muted);">Click any fruit to see all varieties</span>
                    </div>
                    <div class="product-grid">${t.map(rm).join("")}</div>`:""}
            `}

        <div class="harvest-banner">
          <div>
            <h3>Fresh savings on your first basket</h3>
            <p>Enjoy flat \u20B950 off on orders above \u20B9299 with code <strong>MANDI50</strong>, or 10% off up to \u20B9150 with <strong>FRESH10</strong>. Verified securely at checkout.</p>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;">
            <span class="coupon-pill">MANDI50</span>
            <button class="btn btn-accent" id="btn-banner-cart">View Basket</button>
          </div>
        </div>
      </div>
    </section>
  `}function rm(n){return Jp({p:n,qtyCount:Qb(n.id),esc:k,formatINR:ie,ICONS:$})}function ew(){let n=qp().toString(),e="https://freshmandi-883093285619.asia-south1.run.app/#login";return f.user?`
      <section class="auth-page">
        <div class="container">
          <div class="card" style="max-width:520px;margin:0 auto;text-align:center;padding:38px;">
            <div class="profile-avatar">${k((f.user.displayName||"U")[0].toUpperCase())}</div>
            <h1 style="font-family:var(--font-display);margin:0 0 6px;">You\u2019re signed in</h1>
            <p style="color:var(--ink-secondary);margin:0 0 22px;">${k(f.user.email||"")}</p>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
              <button class="btn btn-primary" data-nav="home">Go to Home</button>
              <button class="btn btn-outline" data-nav="profile">My Profile</button>
              <button class="btn btn-danger-outline" id="btn-logout-login">Logout</button>
            </div>
          </div>
        </div>
      </section>
    `:`
    <section class="auth-page">
      <div class="container">
        <div class="auth-grid">
          <div class="auth-visual">
            <img src="/images/cat_berries.jpg" alt="Fresh oranges, strawberries and green grapes" />
            <div class="auth-visual-overlay">
              <h2>Freshness delivered to your kitchen daily.</h2>
              <p>Sign in once to save addresses, pay online securely, and get live order updates.</p>
            </div>
          </div>
          <div class="auth-panel">
            <h1>Welcome to FreshMandi</h1>
            <p class="lead">Sign in securely with your real Google account to manage your basket, checkout, delivery tracking, and profile.</p>

            <button class="google-btn" id="btn-google-signin">
              ${$.google}
              <span>Sign in with Google</span>
            </button>

            ${f.authError?`<div class="alert-banner error">
                    <span>${k(f.authError)}</span>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;">
                      <a class="btn btn-primary btn-sm" href="${e}" target="_blank" rel="noopener noreferrer">Open Official Live App (Login Ready)</a>
                      ${f.showOpenInBrowser?`<a class="btn btn-outline btn-sm" href="${k(n)}" target="_blank" rel="noopener noreferrer">Open Current Tab Directly</a>`:""}
                    </div>
                  </div>`:window.self!==window.top?`<div class="alert-banner">
                    <span>Previewing inside an embedded frame? Open directly in your browser to sign in:</span>
                    <a class="btn btn-outline btn-sm" href="${k(n)}" target="_blank" rel="noopener noreferrer">Open in Browser to Sign In</a>
                  </div>`:""}

            <div class="auth-perks">
              <div class="auth-perk">${$.check}<span>Save your delivery address &amp; preferred time slot</span></div>
              <div class="auth-perk">${$.check}<span>Online Payment Gateway: UPI, Card, Net Banking, Wallet &amp; COD</span></div>
              <div class="auth-perk">${$.check}<span>Real-time order updates, OTP &amp; easy cancellation</span></div>
              <div class="auth-perk">${$.check}<span>Owner login alerts &amp; verified customer profiles</span></div>
            </div>

            <div style="margin-top:24px;">
              <button class="btn btn-ghost btn-sm" data-nav="home">${$.home}<span>Back to Home</span></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function tw(){let n=uo();if(f.cart.length===0)return`
      <section class="container" style="padding:36px 0;">
        <div class="empty-state">
          <h3>Your basket is empty</h3>
          <p>Add fresh vegetables and fruits before proceeding to payment.</p>
          <button class="btn btn-primary" data-nav="home">Browse Produce</button>
        </div>
      </section>
    `;let e=f.checkout;return`
    <section class="container">
      <div class="page-header">
        <div>
          <h1>Checkout &amp; Payment</h1>
          <p>Confirm your doorstep address and choose your preferred payment method.</p>
        </div>
        <button class="btn btn-outline btn-sm" data-nav="home">${$.home}<span>Continue Shopping</span></button>
      </div>

      <div class="checkout-grid">
        <div style="display:grid;gap:20px;">
          <div class="card">
            <h2 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:16px;">1. Delivery Address &amp; Time Slot</h2>
            <div class="form-grid">
              <div class="form-field">
                <label for="co-name">Full Name</label>
                <input id="co-name" type="text" placeholder="Rahul Sharma" value="${k(e.name)}" />
              </div>
              <div class="form-field">
                <label for="co-phone">Mobile Number</label>
                <input id="co-phone" type="tel" placeholder="9876543210" value="${k(e.phone)}" />
              </div>
              <div class="form-field full">
                <label for="co-street">Flat / House / Street &amp; Landmark</label>
                <textarea id="co-street" placeholder="B-204, Green Meadows Apartment, MG Road">${k(e.street)}</textarea>
              </div>
              <div class="form-field">
                <label for="co-city">City</label>
                <input id="co-city" type="text" placeholder="Pune" value="${k(e.city)}" />
              </div>
              <div class="form-field">
                <label for="co-pincode">PIN Code</label>
                <input id="co-pincode" type="text" maxlength="6" placeholder="411001" value="${k(e.pincode)}" />
              </div>
              <div class="form-field full">
                <label for="co-slot">Preferred Delivery Slot</label>
                <select id="co-slot">
                  ${ti.map(t=>`<option value="${k(t)}" ${e.slot===t?"selected":""}>${k(t)}</option>`).join("")}
                </select>
              </div>
            </div>
          </div>

          <div class="card">
            <h2 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:16px;">2. Payment Method</h2>
            <div class="payment-methods">
              <button type="button" class="pay-option ${e.method==="upi"?"active":""}" data-pay-method="upi">
                ${$.smartphone}<div><strong>UPI</strong><span>GPay, PhonePe, Paytm</span></div>
              </button>
              <button type="button" class="pay-option ${e.method==="card"?"active":""}" data-pay-method="card">
                ${$.card}<div><strong>Credit / Debit Card</strong><span>Visa, Mastercard, RuPay</span></div>
              </button>
              <button type="button" class="pay-option ${e.method==="netbanking"?"active":""}" data-pay-method="netbanking">
                ${$.bank}<div><strong>Net Banking</strong><span>All major Indian banks</span></div>
              </button>
              <button type="button" class="pay-option ${e.method==="wallet"?"active":""}" data-pay-method="wallet">
                ${$.spark}<div><strong>Wallets</strong><span>PhonePe / Paytm / Amazon Pay</span></div>
              </button>
              <button type="button" class="pay-option ${e.method==="cod"?"active":""}" data-pay-method="cod">
                ${$.cash}<div><strong>Cash on Delivery</strong><span>Pay cash or UPI at door</span></div>
              </button>
            </div>
            <div style="margin-bottom:14px;font-size:0.78rem;color:var(--ink-muted);">
              Payment Gateway: <strong style="color:var(--forest);">${f.gatewayMode==="razorpay_live"?"Live Razorpay Secured":"Test / Demo Gateway Mode (no real money charged)"}</strong>
            </div>

            ${e.method==="upi"?`<div class="form-field">
                    <label for="pay-upi">Enter UPI ID</label>
                    <input id="pay-upi" type="text" placeholder="yourname@okaxis" value="${k(e.upiId)}" />
                    <span style="font-size:0.76rem;color:var(--ink-muted);">Instant simulated payment verification with receipt ID.</span>
                  </div>`:e.method==="card"?`<div class="form-grid">
                    <div class="form-field full">
                      <label for="pay-card-num">Card Number (only last 4 digits saved)</label>
                      <input id="pay-card-num" type="text" maxlength="19" placeholder="4532 1122 3344 5566" value="${k(e.cardNumber)}" />
                    </div>
                    <div class="form-field">
                      <label for="pay-card-exp">Expiry (MM/YY)</label>
                      <input id="pay-card-exp" type="text" maxlength="5" placeholder="08/29" value="${k(e.cardExpiry)}" />
                    </div>
                    <div class="form-field">
                      <label for="pay-card-cvv">CVV</label>
                      <input id="pay-card-cvv" type="password" maxlength="4" placeholder="123" value="${k(e.cardCvv)}" />
                    </div>
                  </div>`:e.method==="netbanking"?`<div class="form-field">
                    <label for="pay-bank">Select Bank</label>
                    <select id="pay-bank">
                      ${["HDFC Bank","ICICI Bank","State Bank of India","Axis Bank","Kotak Mahindra Bank"].map(t=>`<option value="${k(t)}" ${e.bank===t?"selected":""}>${k(t)}</option>`).join("")}
                    </select>
                  </div>`:`<div class="alert-banner success">You can pay <strong>${ie(n.total)}</strong> via cash or UPI QR when your fresh basket arrives.</div>`}

            ${e.error?`<div class="alert-banner error">${k(e.error)}</div>`:""}
          </div>
        </div>

        <div class="card">
          <h3 style="font-family:var(--font-display);font-size:1.25rem;margin-bottom:14px;">Order Summary (${n.itemCount} items)</h3>
          <div style="max-height:240px;overflow-y:auto;margin-bottom:12px;">
            ${f.cart.map(t=>`
              <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);">
                <img src="${k(t.image)}" alt="${k(t.name)}" style="width:44px;height:44px;border-radius:8px;object-fit:cover;" />
                <div style="flex:1;font-size:0.84rem;">
                  <strong>${k(t.name)}</strong>
                  <div style="color:var(--ink-muted);font-size:0.76rem;">${t.qty} \xD7 ${ie(t.price)}</div>
                </div>
                <strong style="font-size:0.88rem;">${ie(t.qty*t.price)}</strong>
              </div>`).join("")}
          </div>

          <div class="promo-input-row">
            <input id="co-promo-input" type="text" placeholder="FRESH10 / MANDI50" value="${k(f.promoCode)}" />
            <button type="button" class="btn btn-outline btn-sm" id="btn-apply-promo-co">Apply</button>
          </div>
          ${f.promoError?`<div style="font-size:0.76rem;color:var(--danger);margin-bottom:8px;">${k(f.promoError)}</div>`:""}

          <div class="summary-row"><span>Subtotal</span><span>${ie(n.subtotal)}</span></div>
          ${n.discount>0?`<div class="summary-row savings"><span>Promo (${k(n.validPromo)})</span><span>\u2212${ie(n.discount)}</span></div>`:""}
          <div class="summary-row"><span>Delivery Fee</span><span>${n.deliveryFee===0?'<strong style="color:var(--success);">FREE</strong>':ie(n.deliveryFee)}</span></div>
          <div class="summary-row total"><span>Total Payable</span><span>${ie(n.total)}</span></div>

          <button class="btn btn-primary btn-block" id="btn-place-order" style="margin-top:16px;" ${e.processing?"disabled":""}>
            ${e.processing?"Processing payment\u2026":e.method==="cod"?`Place COD Order \u2022 ${ie(n.total)}`:`Pay ${ie(n.total)} Securely`}
          </button>
        </div>
      </div>
    </section>
  `}function nw(){let n=f.activeReceipt||f.orders[0];return n?Zp({o:n,esc:k,formatINR:ie,formatTime:ni,ICONS:$}):'<section class="container" style="padding:36px 0;"><div class="empty-state"><h3>No order selected</h3><button class="btn btn-primary" data-nav="home">Return Home</button></div></section>'}function rw(){let n=f.notifications.filter(t=>!t.isRead).length,e=[...f.notifications];return f.notifFilter==="unread"?e=e.filter(t=>!t.isRead):f.notifFilter==="orders"&&(e=e.filter(t=>["order","delivery","payment"].includes(t.type))),`
    <section class="container">
      <div class="page-header">
        <div>
          <h1>Notifications</h1>
          <p>${n>0?`${n} unread update${n===1?"":"s"} from your orders & offers.`:"You\u2019re all caught up!"}</p>
        </div>
        <div style="display:flex;gap:10px;">
          ${n>0?'<button class="btn btn-outline btn-sm" id="btn-mark-all-read">Mark all read</button>':""}
          <button class="btn btn-primary btn-sm" data-nav="home">${$.home}<span>Home</span></button>
        </div>
      </div>

      <div class="tab-bar">
        <button class="tab-btn ${f.notifFilter==="all"?"active":""}" data-notif-filter="all">All (${f.notifications.length})</button>
        <button class="tab-btn ${f.notifFilter==="unread"?"active":""}" data-notif-filter="unread">Unread (${n})</button>
        <button class="tab-btn ${f.notifFilter==="orders"?"active":""}" data-notif-filter="orders">Orders &amp; Payments</button>
      </div>

      ${e.length===0?'<div class="empty-state"><h3>No notifications here</h3><p>Place an order or check back for seasonal harvest deals.</p><button class="btn btn-primary btn-sm" data-nav="home">Browse Produce</button></div>':e.map(t=>`
            <article class="notif-card ${t.isRead?"":"unread"}">
              <span class="notif-icon ${k(t.type)}">${om(t.type)}</span>
              <div class="notif-content">
                <h4>${k(t.title)} ${t.isRead?"":'<span class="status-pill" style="margin-left:6px;">New</span>'}</h4>
                <p>${k(t.message)}</p>
                <time>${k(ni(t.createdAt))}</time>
              </div>
              <div style="display:flex;gap:6px;flex-shrink:0;">
                ${t.isRead?"":`<button class="btn btn-outline btn-sm" data-read-notif="${k(t.id)}">Mark read</button>`}
                ${t.orderId?`<button class="btn btn-ghost btn-sm" data-view-order="${k(t.orderId)}">Track</button>`:""}
                <button class="btn btn-ghost btn-sm" data-del-notif="${k(t.id)}" aria-label="Delete notification">${$.trash}</button>
              </div>
            </article>`).join("")}
    </section>
  `}function iw(){let n=f.profile||{},e=n.displayName||f.user?.displayName||"Customer",t=n.email||f.user?.email||"",r=n.photoURL||f.user?.photoURL||"",i=f.orders.reduce((s,a)=>s+Number(a.total||0),0);return`
    <section class="container">
      <div class="page-header">
        <div>
          <h1>My Profile</h1>
          <p>Manage your delivery details, track orders, and download payment receipts.</p>
        </div>
        <button class="btn btn-danger-outline btn-sm" id="btn-logout-profile">${$.logout}<span>Logout</span></button>
      </div>

      <div class="profile-grid">
        <aside class="card profile-hero">
          ${r?`<img class="profile-avatar" src="${k(r)}" alt="${k(e)}" referrerpolicy="no-referrer" />`:`<div class="profile-avatar">${k(e[0].toUpperCase())}</div>`}
          <h2 style="font-family:var(--font-display);font-size:1.45rem;margin:0 0 4px;">${k(e)}</h2>
          <p style="font-size:0.84rem;color:var(--ink-muted);margin:0;word-break:break-all;">${k(t)}</p>
          <div class="stat-mini-grid">
            <div class="stat-mini"><strong>${f.orders.length}</strong><span>Orders</span></div>
            <div class="stat-mini"><strong>${ie(i)}</strong><span>Total spent</span></div>
          </div>
          <div style="display:grid;gap:8px;">
            <button class="btn btn-outline btn-sm btn-block" data-nav="notifications">${$.bell}<span>Notifications (${f.notifications.filter(s=>!s.isRead).length} new)</span></button>
            <button class="btn btn-outline btn-sm btn-block" data-nav="api">${$.code}<span>API Tester</span></button>
            <button class="btn btn-primary btn-sm btn-block" data-nav="home">${$.home}<span>Back to Store</span></button>
          </div>
        </aside>

        <div>
          <div class="tab-bar">
            <button class="tab-btn ${f.profileTab==="details"?"active":""}" data-profile-tab="details">Account Details</button>
            <button class="tab-btn ${f.profileTab==="orders"?"active":""}" data-profile-tab="orders">My Orders (${f.orders.length})</button>
            <button class="tab-btn ${f.profileTab==="payments"?"active":""}" data-profile-tab="payments">Payment History (${f.payments.length})</button>
            ${f.isAdmin?`<button class="tab-btn ${f.profileTab==="admin"?"active":""}" data-profile-tab="admin">Owner Login Alerts</button>`:""}
          </div>

          ${f.profileTab==="admin"&&f.isAdmin?em({state:f,esc:k,formatINR:ie,formatTime:ni}):f.profileTab==="details"?`<div class="card">
                  <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:16px;">Personal &amp; Delivery Details</h3>
                  <form id="profile-form" class="form-grid">
                    <div class="form-field">
                      <label for="pf-name">Full Name</label>
                      <input id="pf-name" type="text" required value="${k(e)}" />
                    </div>
                    <div class="form-field">
                      <label for="pf-phone">Mobile Number</label>
                      <input id="pf-phone" type="tel" placeholder="9876543210" value="${k(n.phone||"")}" />
                    </div>
                    <div class="form-field full">
                      <label for="pf-address">Saved Delivery Address</label>
                      <textarea id="pf-address" placeholder="Flat, street, area, landmark">${k(n.address||"")}</textarea>
                    </div>
                    <div class="form-field">
                      <label for="pf-city">City</label>
                      <input id="pf-city" type="text" placeholder="Mumbai" value="${k(n.city||"")}" />
                    </div>
                    <div class="form-field">
                      <label for="pf-pincode">PIN Code</label>
                      <input id="pf-pincode" type="text" maxlength="6" placeholder="400001" value="${k(n.pincode||"")}" />
                    </div>
                    <div class="form-field full">
                      <label for="pf-slot">Preferred Delivery Window</label>
                      <select id="pf-slot">
                        ${ti.map(s=>`<option value="${k(s)}" ${(n.preferredSlot||ti[0])===s?"selected":""}>${k(s)}</option>`).join("")}
                      </select>
                    </div>
                    <div class="form-field full" style="display:flex;flex-direction:row;justify-content:flex-end;margin-top:6px;">
                      <button type="submit" class="btn btn-primary" id="btn-save-profile">Save Profile Changes</button>
                    </div>
                  </form>
                </div>`:f.profileTab==="orders"?f.orders.length===0?'<div class="empty-state"><h3>No orders placed yet</h3><p>When you buy vegetables or fruits, your live order tracking appears here.</p><button class="btn btn-primary btn-sm" data-nav="home">Start Shopping</button></div>':f.orders.map(s=>{let a=tm.indexOf(s.status),c=a>=0&&a<tm.length-1;return`
                        <article class="order-card">
                          <div class="order-card-head">
                            <div>
                              <span class="mono-id">${k(s.id)}</span>
                              <div style="font-size:0.76rem;color:var(--ink-muted);">${k(ni(s.createdAt))} \xB7 ${k(s.deliverySlot)}</div>
                            </div>
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                              <span class="status-pill ${s.status==="Delivered"?"delivered":""}">${k(s.status)}</span>
                              <strong>${ie(s.total)}</strong>
                            </div>
                          </div>
                          <div class="order-items-mini">
                            ${(s.items||[]).map(u=>`<span class="order-item-chip"><img src="${k(u.image)}" alt="" />${u.qty}\xD7 ${k(u.name)}</span>`).join("")}
                          </div>
                          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                            <span style="font-size:0.78rem;color:var(--ink-muted);">Payment: ${k(s.maskedPayment||s.paymentMethod)} (${k(s.paymentStatus)})</span>
                            <div style="display:flex;gap:8px;">
                              ${c?`<button class="btn btn-outline btn-sm" data-advance-order="${k(s.id)}">Next Update \u2192</button>`:""}
                              <button class="btn btn-primary btn-sm" data-view-order="${k(s.id)}">View Receipt</button>
                            </div>
                          </div>
                        </article>`}).join(""):f.payments.length===0?'<div class="empty-state"><h3>No payment receipts yet</h3><p>Your UPI, Card, Net Banking, and COD receipts will appear here.</p></div>':`<div class="card data-table-wrap">
                  <table class="data-table">
                    <thead><tr><th>Transaction ID</th><th>Order ID</th><th>Method</th><th>Status</th><th style="text-align:right;">Amount</th></tr></thead>
                    <tbody>
                      ${f.payments.map(s=>`
                        <tr>
                          <td class="mono-id">${k(s.id)}</td>
                          <td class="mono-id">${k(s.orderId)}</td>
                          <td>${k(s.maskedDetail||s.method)}</td>
                          <td><span class="status-pill ${k(s.status)}">${s.status==="success"?"Paid":"Pending COD"}</span></td>
                          <td style="text-align:right;"><strong>${ie(s.amount)}</strong></td>
                        </tr>`).join("")}
                    </tbody>
                  </table>
                </div>`}
        </div>
      </div>
    </section>
  `}var lo=[{id:"health",method:"GET",path:"/api/health",label:"Service & DB Health Check",auth:!1},{id:"categories",method:"GET",path:"/api/categories",label:"List Produce Categories & Promos",auth:!1},{id:"products",method:"GET",path:"/api/products",label:"Fetch Full Produce Catalog",auth:!1},{id:"products_filter",method:"GET",path:"/api/products?category=fruits&organic=true",label:"Filter Organic Fruits",auth:!1},{id:"product_one",method:"GET",path:"/api/products/mango",label:"Single Product with Varieties",auth:!1},{id:"product_404",method:"GET",path:"/api/products/does-not-exist",label:"404 Error Handling Check",auth:!1},{id:"profile",method:"GET",path:"/api/profile",label:"Get Authenticated Profile",auth:!0},{id:"orders",method:"GET",path:"/api/orders",label:"List Customer Orders",auth:!0},{id:"notifications",method:"GET",path:"/api/notifications",label:"Fetch Notifications & Unread",auth:!0},{id:"payments",method:"GET",path:"/api/payments",label:"List Payment Receipts",auth:!0},{id:"mandi_locations",method:"GET",path:"/api/mandi/locations",label:"All-India 36 States/UTs & Mandis",auth:!1},{id:"mandi_prices",method:"GET",path:"/api/mandi/prices?state=Maharashtra&district=Nashik&mandi=Lasalgaon%20Onion%20APMC",label:"Daily Location Mandi Prices",auth:!1},{id:"trade_listings",method:"GET",path:"/api/trade/listings",label:"Farmer & Dealer Contact Board",auth:!1},{id:"deals",method:"GET",path:"/api/deals",label:"List Farmer\u2013Dealer Deals",auth:!0}];function sw(){let n=f.apiLab.selected;return`
    <section class="container">
      <div class="page-header">
        <div>
          <h1>Live API Testing Console</h1>
          <p>Run real HTTP requests against FreshMandi endpoints and inspect status codes, latency, and JSON responses.</p>
        </div>
        <div style="display:flex;gap:10px;">
          <button class="btn btn-primary btn-sm" id="btn-run-all-api" ${f.apiLab.loading?"disabled":""}>
            ${f.apiLab.loading?"Running suite\u2026":"Run All Tests"}
          </button>
          <button class="btn btn-outline btn-sm" data-nav="home">${$.home}<span>Home</span></button>
        </div>
      </div>

      <div class="api-grid">
        <div>
          ${lo.map(e=>{let t=f.apiLab.results.find(i=>i.id===e.id),r=t?t.status>=200&&t.status<300?"paid":t.status===404||t.status===401?"amber":"err":"";return`
              <button class="api-endpoint-btn" data-run-api="${k(e.id)}">
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px;">
                    <span class="method-tag">${e.method}</span>
                    <strong style="font-size:0.84rem;">${k(e.label)}</strong>
                  </div>
                  <div class="mono-id" style="font-size:0.72rem;color:var(--ink-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${k(e.path)}</div>
                </div>
                ${t?`<span class="status-pill ${r}">${t.status} \xB7 ${t.latency}ms</span>`:`<span style="font-size:0.74rem;color:var(--ink-muted);">${e.auth?"Auth":"Public"}</span>`}
              </button>`}).join("")}
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <strong style="font-size:0.95rem;">${n?`${n.method} ${n.path}`:"Response Inspector"}</strong>
            ${n?`<span class="status-pill ${n.status<300?"paid":n.status<500?"amber":"err"}">HTTP ${n.status} \xB7 ${n.latency} ms</span>`:""}
          </div>
          <pre class="json-viewer">${k(n?JSON.stringify(n.data,null,2):'// Click any endpoint on the left or "Run All Tests" to inspect live JSON responses.')}</pre>
          ${f.user?"":'<p style="font-size:0.8rem;color:var(--ink-muted);margin:10px 0 0;">Tip: Protected routes return <strong>401 Unauthorized</strong> until you sign in on the Login page.</p>'}
        </div>
      </div>
    </section>
  `}function ow(){if(!f.cartOpen)return"";let n=uo();return`
    <div class="overlay-backdrop" id="cart-backdrop">
      <div class="cart-drawer" role="dialog" aria-label="Shopping Basket">
        <div class="drawer-head">
          <h3>Your Basket (${n.itemCount})</h3>
          <button class="nav-icon-btn" id="btn-cart-close" aria-label="Close basket">${$.x}</button>
        </div>
        <div class="drawer-body">
          ${f.cart.length===0?'<div class="empty-state" style="border:none;"><h3>Basket is empty</h3><p>Add fresh vegetables &amp; fruits to get started.</p><button class="btn btn-primary btn-sm" id="btn-cart-browse">Browse Produce</button></div>':f.cart.map(e=>`
                <div class="cart-row">
                  <img src="${k(e.image)}" alt="${k(e.name)}" />
                  <div class="cart-row-info">
                    <strong>${k(e.name)}</strong>
                    <span>${k(e.unit)} \xB7 ${ie(e.price)}</span>
                  </div>
                  <div class="qty-stepper" style="height:32px;">
                    <button data-dec-var="${k(e.productId)}|${k(e.varietyId||"")}" style="height:32px;width:28px;">\u2212</button>
                    <span>${e.qty}</span>
                    <button data-add-var="${k(e.productId)}|${k(e.varietyId||"")}" style="height:32px;width:28px;">+</button>
                  </div>
                </div>`).join("")}
        </div>
        ${f.cart.length>0?`<div class="drawer-foot">
                <div class="summary-row"><span>Subtotal</span><span>${ie(n.subtotal)}</span></div>
                <div class="summary-row"><span>Delivery</span><span>${n.deliveryFee===0?'<strong style="color:var(--success);">FREE</strong>':`${ie(n.deliveryFee)} (Free \u20B9299+)`}</span></div>
                <div class="summary-row total"><span>Total</span><span>${ie(n.total)}</span></div>
                <button class="btn btn-primary btn-block" id="btn-go-checkout" style="margin-top:12px;">Proceed to Payment</button>
              </div>`:""}
      </div>
    </div>
  `}function aw(){return Xp({state:f,esc:k,formatINR:ie,ICONS:$})}function cw(){return`
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              <span class="brand-mark">${$.leaf}</span>
              <strong style="font-family:var(--font-display);font-size:1.3rem;color:var(--forest);">FreshMandi</strong>
            </div>
            <p style="font-size:0.86rem;color:var(--ink-secondary);max-width:34ch;margin:0;">Daily farm-fresh vegetables, leafy greens, and hand-graded seasonal fruits delivered straight to your kitchen.</p>
          </div>
          <div class="footer-col">
            <h4>Shop</h4>
            <button data-category="vegetables">Fresh Vegetables</button>
            <button data-category="greens">Leafy Greens</button>
            <button data-category="fruits">Seasonal Fruits</button>
            <button data-category="berries">Citrus &amp; Berries</button>
          </div>
          <div class="footer-col">
            <h4>Account</h4>
            <button data-nav="home">Home</button>
            <button data-nav="login">Login</button>
            <button data-nav="profile">My Profile</button>
            <button data-nav="notifications">Notifications</button>
          </div>
          <div class="footer-col">
            <h4>Market &amp; Trade</h4>
            <button data-nav="mandi">All-India Mandi Prices</button>
            <button data-nav="trade">Farmer\u2013Dealer Connect</button>
            <button data-nav="api">API Tester</button>
            <a href="mailto:hello@freshmandi.example">hello@freshmandi.example</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>\xA9 2026 FreshMandi. Fresh produce marketplace.</span>
          <span>Free same-day delivery on orders \u20B9299+</span>
        </div>
      </div>
    </footer>
  `}function lw(){let n=f.notifications.filter(t=>!t.isRead).length,e=f.cart.reduce((t,r)=>t+Number(r.qty),0);return`
    <nav class="mobile-nav" aria-label="Mobile Navigation">
      <button class="${f.route==="home"?"active":""}" data-nav="home">${$.home}<span>Home</span></button>
      <button class="${f.route==="mandi"?"active":""}" data-nav="mandi">${$.chart}<span>Mandi</span></button>
      <button class="${f.route==="trade"?"active":""}" data-nav="trade">${$.handshake}<span>Deals</span></button>
      <button class="${f.route==="notifications"?"active":""}" data-nav="notifications">${$.bell}<span>Alerts${n?` (${n})`:""}</span></button>
      <button class="${f.route==="profile"?"active":""}" data-nav="${f.user?"profile":"login"}">${f.user?$.user:$.login}<span>${f.user?"Profile":"Login"}</span></button>
    </nav>
  `}function D(){let n=document.getElementById("app");if(!n)return;let e="";f.route==="mandi"?e=Wp({state:f,esc:k,formatINR:ie,ICONS:$}):f.route==="trade"?e=Qp({state:f,esc:k,formatINR:ie,formatTime:ni,ICONS:$}):f.route==="login"?e=ew():f.route==="checkout"?e=tw():f.route==="receipt"?e=nw():f.route==="notifications"?e=rw():f.route==="profile"?e=iw():f.route==="api"?e=sw():e=Zb(),n.innerHTML=`
    ${Xb()}
    <main class="page-main">${e}</main>
    ${cw()}
    ${lw()}
    ${ow()}
    ${aw()}
    ${Yp({state:f,esc:k,formatINR:ie,ICONS:$})}
  `,uw()}function uw(){document.querySelectorAll("[data-nav]").forEach(r=>{r.addEventListener("click",()=>{let i=r.getAttribute("data-nav"),s=r.getAttribute("data-tab");s&&(f.profileTab=s),f.selectedProduct=null,be(i)})});let n=document.getElementById("nav-search-input"),e=document.getElementById("nav-search-form");n&&n.addEventListener("input",r=>{f.search=r.target.value,f.route!=="home"&&(f.route="home");let i=r.target.selectionStart;D();let s=document.getElementById("nav-search-input");if(s){s.focus();try{s.setSelectionRange(i,i)}catch{}}}),e&&e.addEventListener("submit",r=>{r.preventDefault(),be("home"),setTimeout(()=>document.getElementById("catalog-anchor")?.scrollIntoView({behavior:"smooth"}),60)}),document.getElementById("btn-notif-toggle")?.addEventListener("click",r=>{r.stopPropagation(),f.notifOpen=!f.notifOpen,f.accountMenuOpen=!1,D()}),document.getElementById("btn-account-toggle")?.addEventListener("click",r=>{r.stopPropagation(),f.accountMenuOpen=!f.accountMenuOpen,f.notifOpen=!1,D()}),document.getElementById("btn-cart-toggle")?.addEventListener("click",()=>{f.cartOpen=!0,D()}),document.getElementById("btn-cart-mobile")?.addEventListener("click",()=>{f.cartOpen=!0,D()}),document.getElementById("btn-banner-cart")?.addEventListener("click",()=>{f.cartOpen=!0,D()}),document.getElementById("btn-cart-close")?.addEventListener("click",()=>{f.cartOpen=!1,D()}),document.getElementById("btn-cart-browse")?.addEventListener("click",()=>{f.cartOpen=!1,be("home")}),document.getElementById("cart-backdrop")?.addEventListener("click",r=>{r.target.id==="cart-backdrop"&&(f.cartOpen=!1,D())}),document.getElementById("btn-go-checkout")?.addEventListener("click",()=>{f.cartOpen=!1,eu(),be("checkout")}),document.getElementById("btn-shop-now")?.addEventListener("click",()=>{document.getElementById("catalog-anchor")?.scrollIntoView({behavior:"smooth"})}),document.getElementById("btn-filter-organic")?.addEventListener("click",()=>{f.organicOnly=!0,f.category="all",D(),setTimeout(()=>document.getElementById("catalog-anchor")?.scrollIntoView({behavior:"smooth"}),60)}),document.querySelectorAll("[data-category]").forEach(r=>{r.addEventListener("click",()=>{f.category=r.getAttribute("data-category"),f.route!=="home"?be("home"):D()})}),document.getElementById("btn-organic-toggle")?.addEventListener("click",()=>{f.organicOnly=!f.organicOnly,D()}),document.getElementById("select-sort")?.addEventListener("change",r=>{f.sort=r.target.value,D()}),["btn-reset-filters","btn-reset-filters-empty"].forEach(r=>{document.getElementById(r)?.addEventListener("click",()=>{f.category="all",f.search="",f.organicOnly=!1,f.sort="featured",D()})}),document.querySelectorAll("[data-open-product]").forEach(r=>{r.addEventListener("click",()=>{let i=r.getAttribute("data-open-product");f.selectedProduct=f.products.find(s=>s.id===i)||null,D()})}),document.getElementById("btn-modal-close")?.addEventListener("click",()=>{f.selectedProduct=null,D()}),document.getElementById("product-backdrop")?.addEventListener("click",r=>{r.target.id==="product-backdrop"&&(f.selectedProduct=null,D())}),document.querySelectorAll("[data-add]").forEach(r=>{r.addEventListener("click",()=>Bn(r.getAttribute("data-add"),1))}),document.querySelectorAll("[data-dec]").forEach(r=>{r.addEventListener("click",()=>Bn(r.getAttribute("data-dec"),-1))}),document.getElementById("btn-google-signin")?.addEventListener("click",()=>Kb()),["btn-logout-menu","btn-logout-profile","btn-logout-login","btn-logout-mobile"].forEach(r=>{document.getElementById(r)?.addEventListener("click",Wb)});let t=(r,i)=>{document.getElementById(r)?.addEventListener("input",s=>{f.checkout[i]=s.target.value})};t("co-name","name"),t("co-phone","phone"),t("co-street","street"),t("co-city","city"),t("co-pincode","pincode"),t("pay-upi","upiId"),t("pay-card-num","cardNumber"),t("pay-card-exp","cardExpiry"),t("pay-card-cvv","cardCvv"),document.getElementById("co-slot")?.addEventListener("change",r=>{f.checkout.slot=r.target.value}),document.getElementById("pay-bank")?.addEventListener("change",r=>{f.checkout.bank=r.target.value}),document.querySelectorAll("[data-pay-method]").forEach(r=>{r.addEventListener("click",()=>{f.checkout.method=r.getAttribute("data-pay-method"),f.checkout.error="",D()})}),document.getElementById("btn-apply-promo-co")?.addEventListener("click",()=>{let r=(document.getElementById("co-promo-input")?.value||"").trim().toUpperCase();f.promoCode=r;let i=uo();r?i.discount>0?(f.promoError="",q(`Promo ${r} applied \u2014 saved ${ie(i.discount)}!`)):f.promoError="Try FRESH10 (min \u20B9150) or MANDI50 (min \u20B9299).":f.promoError="",D()}),document.getElementById("btn-place-order")?.addEventListener("click",hw),document.querySelectorAll("[data-view-order]").forEach(r=>{r.addEventListener("click",()=>{let i=r.getAttribute("data-view-order");f.activeReceipt=f.orders.find(s=>s.id===i)||null,f.activeReceipt&&be("receipt")})}),document.querySelectorAll("[data-advance-order]").forEach(r=>{r.addEventListener("click",async()=>{let i=r.getAttribute("data-advance-order"),s=await Z(`/api/orders/${encodeURIComponent(i)}/advance`,{method:"PATCH"});if(s.ok&&s.data.order){f.activeReceipt=s.data.order,q(s.data.message||"Order status updated!");let a=await Z("/api/payments");a.ok&&(f.payments=a.data.payments||[]),D()}else q(s.data.error||"Could not update status.","error")})}),document.querySelectorAll("[data-notif-filter]").forEach(r=>{r.addEventListener("click",()=>{f.notifFilter=r.getAttribute("data-notif-filter"),D()})}),document.querySelectorAll("[data-read-notif]").forEach(r=>{r.addEventListener("click",async()=>{let i=r.getAttribute("data-read-notif");if((await Z(`/api/notifications/${encodeURIComponent(i)}/read`,{method:"PATCH"})).ok){let a=f.notifications.find(c=>c.id===i);a&&(a.isRead=!0),D()}})}),["btn-mark-all-read","btn-read-all-dd"].forEach(r=>{document.getElementById(r)?.addEventListener("click",async()=>{(await Z("/api/notifications/read-all",{method:"PATCH"})).ok&&(f.notifications.forEach(s=>s.isRead=!0),q("All notifications marked read"),D())})}),document.querySelectorAll("[data-del-notif]").forEach(r=>{r.addEventListener("click",async()=>{let i=r.getAttribute("data-del-notif");(await Z(`/api/notifications/${encodeURIComponent(i)}`,{method:"DELETE"})).ok&&(f.notifications=f.notifications.filter(a=>a.id!==i),q("Notification removed"),D())})}),document.querySelectorAll("[data-profile-tab]").forEach(r=>{r.addEventListener("click",()=>{f.profileTab=r.getAttribute("data-profile-tab"),D()})}),document.getElementById("profile-form")?.addEventListener("submit",async r=>{r.preventDefault();let i={displayName:document.getElementById("pf-name").value,phone:document.getElementById("pf-phone").value,address:document.getElementById("pf-address").value,city:document.getElementById("pf-city").value,pincode:document.getElementById("pf-pincode").value,preferredSlot:document.getElementById("pf-slot").value},s=await Z("/api/profile",{method:"PUT",body:JSON.stringify(i)});s.ok&&s.data.profile?(f.profile=s.data.profile,eu(),q("Profile updated successfully!"),D()):q(s.data.error||"Could not update profile.","error")}),document.querySelectorAll("[data-run-api]").forEach(r=>{r.addEventListener("click",()=>am(r.getAttribute("data-run-api")))}),document.getElementById("btn-run-all-api")?.addEventListener("click",fw),dw()}function dw(){let n=f.mandi,e=f.trade;document.querySelectorAll("[data-group]").forEach(s=>{s.addEventListener("click",()=>{f.groupFilter=s.getAttribute("data-group"),f.category="all",D()})}),document.querySelectorAll("[data-jump-group]").forEach(s=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-jump-group");f.groupFilter="all",f.category="all",D(),setTimeout(()=>document.getElementById(a==="fruit"?"section-fruits":"section-vegetables")?.scrollIntoView({behavior:"smooth"}),60)})});let t=document.getElementById("mobile-search-input");t&&t.addEventListener("input",s=>{f.search=s.target.value;let a=s.target.selectionStart;D();let c=document.getElementById("mobile-search-input");if(c){c.focus();try{c.setSelectionRange(a,a)}catch{}}}),document.querySelectorAll("[data-add-var]").forEach(s=>{s.addEventListener("click",()=>{let[a,c]=String(s.getAttribute("data-add-var")||"").split("|");Bn(a,1,c||"")})}),document.querySelectorAll("[data-dec-var]").forEach(s=>{s.addEventListener("click",()=>{let[a,c]=String(s.getAttribute("data-dec-var")||"").split("|");Bn(a,-1,c||"")})}),document.getElementById("btn-modal-done")?.addEventListener("click",()=>{f.selectedProduct=null,D()}),document.getElementById("btn-modal-open-cart")?.addEventListener("click",()=>{f.selectedProduct=null,f.cartOpen=!0,D()}),document.querySelectorAll('[data-profile-tab="admin"]').forEach(s=>{s.addEventListener("click",()=>im())}),document.querySelectorAll("[data-cancel-order]").forEach(s=>{s.addEventListener("click",async()=>{let a=s.getAttribute("data-cancel-order"),c=await Z(`/api/orders/${encodeURIComponent(a)}/cancel`,{method:"PATCH",body:JSON.stringify({reason:"Cancelled by customer before pickup"})});if(!c.ok)return q(c.data.error||"Could not cancel order.","error");f.activeReceipt=c.data.order,q("Order cancelled & notification sent."),D()})}),document.querySelectorAll("[data-reorder-order]").forEach(s=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-reorder-order"),c=f.orders.find(u=>u.id===a)||f.activeReceipt;if(!(!c||!Array.isArray(c.items))){for(let u of c.items)Bn(u.productId,u.qty,u.varietyId||"");f.cartOpen=!0,q("All items added back to your basket!"),D()}})}),document.getElementById("form-order-review")?.addEventListener("submit",async s=>{s.preventDefault();let a=s.currentTarget.getAttribute("data-order-id"),c=Number(document.getElementById("rv-stars").value),u=document.getElementById("rv-comment").value,h=await Z(`/api/orders/${encodeURIComponent(a)}/review`,{method:"POST",body:JSON.stringify({rating:c,comment:u})});if(!h.ok)return q(h.data.error||"Could not save review.","error");f.activeReceipt=h.data.order,q("Thank you for rating your order!"),D()}),document.getElementById("form-order-support")?.addEventListener("submit",async s=>{s.preventDefault();let a=s.currentTarget.getAttribute("data-order-id"),c=document.getElementById("sup-issue").value,u=await Z(`/api/orders/${encodeURIComponent(a)}/support`,{method:"POST",body:JSON.stringify({issue:c})});if(!u.ok)return q(u.data.error||"Could not submit ticket.","error");f.activeReceipt=u.data.order,q("Support ticket created! Check Notifications."),D()}),document.getElementById("mandi-state-select")?.addEventListener("change",s=>{n.state=s.target.value;let a=Object.keys(n.locations[n.state]?.districts||{});n.district=a[0]||"";let c=n.locations[n.state]?.districts?.[n.district]||[];n.mandi=c[0]||"",ei()}),document.getElementById("mandi-district-select")?.addEventListener("change",s=>{n.district=s.target.value;let a=n.locations[n.state]?.districts?.[n.district]||[];n.mandi=a[0]||"",ei()}),document.getElementById("mandi-yard-select")?.addEventListener("change",s=>{n.mandi=s.target.value,ei()});let r=document.getElementById("mandi-search-input");r&&r.addEventListener("input",s=>{n.search=s.target.value;let a=s.target.selectionStart;D();let c=document.getElementById("mandi-search-input");if(c){c.focus();try{c.setSelectionRange(a,a)}catch{}}}),document.querySelectorAll("[data-mandi-cat]").forEach(s=>{s.addEventListener("click",()=>{n.category=s.getAttribute("data-mandi-cat"),D()})}),document.querySelectorAll("[data-edit-mandi]").forEach(s=>{s.addEventListener("click",()=>{if(!f.user)return q("Please sign in with Google to update daily mandi prices."),be("login");let a=s.getAttribute("data-edit-mandi");n.editingRate=n.rates.find(c=>c.commodityId===a)||null,D()})}),["btn-close-mandi-edit","btn-cancel-mandi-edit"].forEach(s=>{document.getElementById(s)?.addEventListener("click",()=>{n.editingRate=null,D()})}),document.getElementById("mandi-edit-backdrop")?.addEventListener("click",s=>{s.target.id==="mandi-edit-backdrop"&&(n.editingRate=null,D())}),document.getElementById("form-update-mandi")?.addEventListener("submit",async s=>{s.preventDefault();let a=await Z("/api/mandi/prices",{method:"PUT",body:JSON.stringify({state:n.state,district:n.district,mandi:n.mandi,commodityId:n.editingRate.commodityId,minPrice:Number(document.getElementById("mp-min").value),modalPrice:Number(document.getElementById("mp-modal").value),maxPrice:Number(document.getElementById("mp-max").value),updatedByRole:document.getElementById("mp-role").value})});if(!a.ok)return q(a.data.error||"Could not update rate.","error");q(a.data.message||"Mandi rate updated!"),n.editingRate=null,await ei()}),document.querySelectorAll("[data-trade-tab]").forEach(s=>{s.addEventListener("click",()=>{e.tab=s.getAttribute("data-trade-tab"),D()})}),document.querySelectorAll("[data-trade-role]").forEach(s=>{s.addEventListener("click",()=>{e.roleFilter=s.getAttribute("data-trade-role"),D()})}),document.getElementById("trade-state-filter")?.addEventListener("change",s=>{e.stateFilter=s.target.value,D()}),document.getElementById("trade-commodity-filter")?.addEventListener("change",s=>{e.commodityFilter=s.target.value,D()}),["btn-open-post-listing","btn-empty-post-listing"].forEach(s=>{document.getElementById(s)?.addEventListener("click",()=>{if(!f.user)return q("Please sign in with Google to post your contact & produce lot."),be("login");e.postOpen=!0,D()})}),["btn-close-post-listing","btn-cancel-post-listing"].forEach(s=>{document.getElementById(s)?.addEventListener("click",()=>{e.postOpen=!1,D()})}),document.getElementById("post-listing-backdrop")?.addEventListener("click",s=>{s.target.id==="post-listing-backdrop"&&(e.postOpen=!1,D())}),document.getElementById("pl-state")?.addEventListener("change",s=>{let a=s.target.value,c=document.getElementById("pl-district"),u=document.getElementById("pl-mandi"),h=Object.keys(n.locations[a]?.districts||{});c.innerHTML=h.map(g=>`<option value="${k(g)}">${k(g)}</option>`).join("");let m=n.locations[a]?.districts?.[h[0]]||[];u.innerHTML=m.map(g=>`<option value="${k(g)}">${k(g)}</option>`).join("")}),document.getElementById("pl-district")?.addEventListener("change",s=>{let a=document.getElementById("pl-state").value,c=document.getElementById("pl-mandi"),u=n.locations[a]?.districts?.[s.target.value]||[];c.innerHTML=u.map(h=>`<option value="${k(h)}">${k(h)}</option>`).join("")}),document.getElementById("form-post-listing")?.addEventListener("submit",async s=>{s.preventDefault();let a=await Z("/api/trade/listings",{method:"POST",body:JSON.stringify({role:document.getElementById("pl-role").value,commodityId:document.getElementById("pl-commodity").value,contactName:document.getElementById("pl-name").value,phone:document.getElementById("pl-phone").value,state:document.getElementById("pl-state").value,district:document.getElementById("pl-district").value,mandi:document.getElementById("pl-mandi").value,quantityKg:Number(document.getElementById("pl-qty").value),pricePerKg:Number(document.getElementById("pl-price").value),qualityGrade:document.getElementById("pl-grade").value,notes:document.getElementById("pl-notes").value})});if(!a.ok)return q(a.data.error||"Could not publish listing.","error");q("Listing published! Notification added."),e.postOpen=!1,await en()}),document.querySelectorAll("[data-del-listing]").forEach(s=>{s.addEventListener("click",async()=>{let a=s.getAttribute("data-del-listing"),c=await Z(`/api/trade/listings/${encodeURIComponent(a)}`,{method:"DELETE"});c.ok?(q("Listing removed"),await en()):q(c.data.error||"Could not delete listing.","error")})}),document.querySelectorAll("[data-open-deal]").forEach(s=>{s.addEventListener("click",()=>{if(!f.user)return q("Please sign in with Google to negotiate a deal."),be("login");let a=s.getAttribute("data-open-deal");e.dealListing=e.listings.find(c=>c.id===a)||null,D()})}),["btn-close-deal-modal","btn-cancel-deal-modal"].forEach(s=>{document.getElementById(s)?.addEventListener("click",()=>{e.dealListing=null,D()})}),document.getElementById("deal-modal-backdrop")?.addEventListener("click",s=>{s.target.id==="deal-modal-backdrop"&&(e.dealListing=null,D())});let i=()=>{let s=Number(document.getElementById("dl-qty")?.value||0),a=Number(document.getElementById("dl-price")?.value||0),c=document.getElementById("dl-estimate");c&&(c.textContent=ie(Math.round(s*a)))};document.getElementById("dl-qty")?.addEventListener("input",i),document.getElementById("dl-price")?.addEventListener("input",i),document.getElementById("form-propose-deal")?.addEventListener("submit",async s=>{s.preventDefault();let a=await Z("/api/deals",{method:"POST",body:JSON.stringify({listingId:e.dealListing.id,quantityKg:Number(document.getElementById("dl-qty").value),offeredPricePerKg:Number(document.getElementById("dl-price").value),message:document.getElementById("dl-message").value})});if(!a.ok)return q(a.data.error||"Could not send deal offer.","error");q(a.data.message||"Deal sent! Both parties notified."),e.dealListing=null,e.tab="deals",await en()}),document.querySelectorAll("[data-deal-respond]").forEach(s=>{s.addEventListener("click",async()=>{let a=s.getAttribute("data-deal-respond"),c=s.getAttribute("data-action"),u=await Z(`/api/deals/${encodeURIComponent(a)}/respond`,{method:"PATCH",body:JSON.stringify({action:c})});if(!u.ok)return q(u.data.error||"Could not respond.","error");q(u.data.message||"Deal updated!"),await en()})}),document.querySelectorAll("[data-open-pay-deal]").forEach(s=>{s.addEventListener("click",()=>{let a=s.getAttribute("data-open-pay-deal");e.payDeal=e.deals.find(c=>c.id===a)||null,e.payError="",D()})}),document.getElementById("btn-close-pay-deal")?.addEventListener("click",()=>{e.payDeal=null,D()}),document.getElementById("pay-deal-backdrop")?.addEventListener("click",s=>{s.target.id==="pay-deal-backdrop"&&(e.payDeal=null,D())}),document.querySelectorAll("[data-deal-pay-method]").forEach(s=>{s.addEventListener("click",()=>{e.payMethod=s.getAttribute("data-deal-pay-method"),e.payError="",D()})}),document.getElementById("dp-upi")?.addEventListener("input",s=>{e.payUpi=s.target.value}),document.getElementById("dp-card-num")?.addEventListener("input",s=>{e.payCardNum=s.target.value}),document.getElementById("dp-card-exp")?.addEventListener("input",s=>{e.payCardExp=s.target.value}),document.getElementById("dp-card-cvv")?.addEventListener("input",s=>{e.payCardCvv=s.target.value}),document.getElementById("dp-bank")?.addEventListener("change",s=>{e.payBank=s.target.value}),document.getElementById("btn-submit-deal-pay")?.addEventListener("click",async()=>{e.payError="";let s={};if(e.payMethod==="upi")s.upiId=e.payUpi;else if(e.payMethod==="card"){let u=e.payCardNum.replace(/\D/g,"");if(u.length<13||u.length>19)return e.payError="Enter a valid 16-digit card number.",D();if(!/^\d{2}\/\d{2}$/.test(e.payCardExp.trim()))return e.payError="Enter expiry as MM/YY.",D();if(e.payCardCvv.replace(/\D/g,"").length<3)return e.payError="Enter valid CVV.",D();s.cardLast4=u.slice(-4),s.cardBrand=u.startsWith("4")?"Visa":u.startsWith("5")?"Mastercard":"RuPay"}else e.payMethod==="netbanking"&&(s.bank=e.payBank);e.payProcessing=!0,D();let a=await Z(`/api/deals/${encodeURIComponent(e.payDeal.id)}/pay`,{method:"POST",body:JSON.stringify({paymentMethod:e.payMethod,paymentDetails:s})});if(e.payProcessing=!1,!a.ok)return e.payError=a.data.error||"Payment failed.",D();q("Deal settled securely! Both parties notified."),e.payDeal=null,e.payCardNum="",e.payCardCvv="";let c=await Z("/api/payments");c.ok&&Array.isArray(c.data.payments)&&(f.payments=c.data.payments),await en()})}async function hw(){let n=f.checkout;n.error="";let e={};if(n.method==="upi")e.upiId=n.upiId;else if(n.method==="card"){let i=n.cardNumber.replace(/\D/g,"");if(i.length<13||i.length>19)return n.error="Please enter a valid 16-digit card number.",D();if(!/^\d{2}\/\d{2}$/.test(n.cardExpiry.trim()))return n.error="Enter expiry date as MM/YY (e.g. 08/29).",D();if(n.cardCvv.replace(/\D/g,"").length<3)return n.error="Enter a valid 3-digit CVV.",D();e.cardLast4=i.slice(-4),e.cardBrand=i.startsWith("4")?"Visa":i.startsWith("5")?"Mastercard":"RuPay"}else n.method==="netbanking"&&(e.bank=n.bank);n.processing=!0,D();let t=await Z("/api/orders/checkout",{method:"POST",body:JSON.stringify({items:f.cart.map(i=>({productId:i.productId,varietyId:i.varietyId||"",qty:i.qty})),promoCode:f.promoCode,paymentMethod:n.method,paymentDetails:e,deliverySlot:n.slot,deliveryAddress:{name:n.name,phone:n.phone,street:n.street,city:n.city,pincode:n.pincode}})});if(n.processing=!1,!t.ok)return n.error=t.data.error||"Checkout failed. Please review your details.",q(n.error,"error"),D();f.cart=[],f.promoCode="",f.activeReceipt=t.data.order,n.cardNumber="",n.cardCvv="",q("Order placed! Receipt sent to Notifications.");let r=await Z("/api/payments");r.ok&&Array.isArray(r.data.payments)&&(f.payments=r.data.payments),be("receipt")}async function am(n){let e=lo.find(s=>s.id===n);if(!e)return;let t=await Z(e.path,{method:e.method}),r={...e,status:t.status,latency:t.latency,data:t.data},i=f.apiLab.results.findIndex(s=>s.id===n);i===-1?f.apiLab.results.push(r):f.apiLab.results[i]=r,f.apiLab.selected=r,D()}async function fw(){f.apiLab.loading=!0,f.apiLab.results=[],D();for(let n of lo)await am(n.id);f.apiLab.loading=!1,q(`Completed ${lo.length} live API checks!`),D()}document.addEventListener("click",n=>{!n.target.closest(".notif-wrap")&&!n.target.closest(".account-wrap")&&(f.notifOpen||f.accountMenuOpen)&&(f.notifOpen=!1,f.accountMenuOpen=!1,D())});function pw(){let n=(window.location.hash||"#home").replace("#","");["home","mandi","trade","login","checkout","receipt","notifications","profile","api"].includes(n)&&(f.route=n)}pw();Gb();f.route==="mandi"&&co();f.route==="trade"&&co(!1).then(()=>en());cs(Ge,async n=>{f.authReady=!0,n?(f.user=n,zb(n),await sm(),f.route==="login"&&!f.pendingAction?be("home"):D()):(tu(),f.user=null,f.profile=null,f.notifications=[],f.orders=[],f.payments=[],f.cart=[],D())});
/*! Bundled license information:

@firebase/util/dist/postinstall.mjs:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/logger/dist/esm/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/index.esm2017.js:
  (**
  * @license
  * Copyright 2020 Google LLC
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *   http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law | agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
